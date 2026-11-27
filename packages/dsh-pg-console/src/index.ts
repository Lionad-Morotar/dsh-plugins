/**
 * Host half: `/pg-console/api` — the connection registry, the probe and the
 * database listing.
 *
 * This half owns every secret the console uses. The browser never receives a
 * password: the registry read masks it, and the only place a stored credential
 * is turned back into a password is the moment a connection is dialled here.
 *
 * The services it needs:
 *
 * - `sessions` and `sessionPersistence` are declared in `inject`. A binding is
 *   keyed by workspace, so resolving one requires the session's directory, and
 *   a host without the session stores should keep this row pending rather than
 *   answer bindings that silently never resolve.
 * - `storageDomain` is NOT declared: it is an optional composition (ticket 04
 *   pins the degradation chain), read with `ctx.get` on every mount so a host
 *   without one falls back to `~/.data` instead of staying pending.
 * - `webServer` is NOT declared either: it arrives after this row activates in
 *   the desktop composition, so it is polled, bounded, exactly like the
 *   testboard and terminal-dock halves do.
 */
import { realpath } from "node:fs/promises";

import type { Context } from "@deepseek-ai/cordis";

import { readEnvCandidates, resolveEnvReference } from "./host/env.ts";
import { createHistoryService } from "./host/history.ts";
import { createIntrospectService } from "./host/introspect.ts";
import { createExecutionService } from "./host/execute.ts";
import { createPerfService } from "./host/perf.ts";
import { listDatabases, probeConnection } from "./host/pg.ts";
import { createPoolRegistry } from "./host/pool.ts";
import { createRegistryService } from "./host/registry.ts";
import { registerPgConsoleRoutes, type PgConsoleRouteDeps, type WebServerFace } from "./host/routes.ts";
import { createSqlSessionRegistry } from "./host/session.ts";
import { createSessionService } from "./host/session-service.ts";
import { createWriteService } from "./host/write.ts";
import { openRegistryStore, type StorageDomainFace } from "./host/storage.ts";
import { HOST_VERSION, PACKAGE_NAME, type ConnectionTarget, type DomainErrorResponse } from "./shared.ts";

export { PACKAGE_NAME };

/** Loader row name; matches `package.json#name` and the patch row id. */
export const name = PACKAGE_NAME;

/** Services the host half needs before a binding can resolve. */
export const inject = ["sessions", "sessionPersistence"];

/** Structural slice of the live session store. */
interface SessionsFace {
  get(id: string): { readonly header?: { readonly cwd?: string } } | undefined;
}

/** Structural slice of the persisted session store. */
interface SessionPersistenceFace {
  stat(id: string): Promise<{ readonly header?: { readonly cwd?: string } } | undefined>;
}

/** Structural slice of the Cordis context this half reads. */
interface HostContext {
  get?(serviceName: string): unknown;
  effect?(setup: () => (() => void | Promise<void>) | Promise<void> | void): void;
}

/** How often to re-read `webServer` while it is still absent, and for how long. */
const WEB_SERVER_POLL_MS = 250;
const WEB_SERVER_WAIT_MS = 15_000;

function readService(ctx: HostContext, serviceName: string): unknown {
  const value = ctx.get?.(serviceName);
  return value === null ? undefined : value;
}

/**
 * Resolve one session id to its canonical workspace path.
 *
 * The live header wins over the persisted one for the same reason the terminal
 * dock gives: a session that is on screen is live, and only a history entry
 * needs the store read from disk. `realpath` makes two spellings of one tree
 * share a binding (ticket 04: bindings are keyed by realpath, not by branch).
 * @param sessionId - the DSH session.
 * @param sessions - live store.
 * @param persistence - persisted store.
 * @returns the canonical path, or undefined when the session is unknown.
 */
export async function sessionWorkspace(
  sessionId: string,
  sessions: SessionsFace | undefined,
  persistence: SessionPersistenceFace | undefined,
): Promise<string | undefined> {
  const live = sessions?.get(sessionId)?.header?.cwd;
  let directory = typeof live === "string" && live !== "" ? live : undefined;
  if (directory === undefined) {
    try {
      const persisted = (await persistence?.stat(sessionId))?.header?.cwd;
      if (typeof persisted === "string" && persisted !== "") directory = persisted;
    } catch {
      // A session being written or rotated is the same outcome as an absent one.
    }
  }
  if (directory === undefined) return undefined;
  try {
    return await realpath(directory);
  } catch {
    return directory;
  }
}

/**
 * Register the routes once `webServer` exists.
 * @param host - the context `apply` received.
 * @param register - mounts the prefix; receives the server it registers on.
 */
function whenWebServer(host: HostContext, register: (webServer: WebServerFace) => void): void {
  const found = (): WebServerFace | undefined => readService(host, "webServer") as WebServerFace | undefined;
  const present = found();
  if (present !== undefined) {
    register(present);
    return;
  }
  const startedAt = Date.now();
  const timer = setInterval(() => {
    const webServer = found();
    if (webServer === undefined) {
      if (Date.now() - startedAt > WEB_SERVER_WAIT_MS) clearInterval(timer);
      return;
    }
    clearInterval(timer);
    register(webServer);
  }, WEB_SERVER_POLL_MS);
}

export function apply(ctx: Context): void {
  const host = ctx as unknown as HostContext;

  whenWebServer(host, webServer => {
    const sessions = readService(host, "sessions") as SessionsFace | undefined;
    const persistence = readService(host, "sessionPersistence") as SessionPersistenceFace | undefined;
    const storageDomain = readService(host, "storageDomain") as StorageDomainFace | undefined;

    void (async () => {
      const opened = await openRegistryStore({ storageDomain });
      const pools = createPoolRegistry();
      let execution: ReturnType<typeof createExecutionService> | undefined;
      // The pre-close hook is ticket 08's addendum: a cursor may hold a
      // gateway-owned transaction on this very connection, so the engine gets
      // to settle its portals before the registry rolls the session back.
      const sqlSessions = createSqlSessionRegistry({
        pools,
        beforeClose: async record => {
          await execution?.releaseSession(record.sqlSessionId);
        },
      });

      const registry = createRegistryService({
        store: opened.store,
        hooks: {
          resolveWorkspace: sessionId => sessionWorkspace(sessionId, sessions, persistence),
          // Deleting an entry must also let go of anything pinned to it: the
          // SQL session holds a connection, and retained rows belong to
          // executions that pointed at the entry.
          releaseEntry: entryId =>
            execution === undefined ? { executions: 0, sqlSessions: 0 } : execution.releaseEntry(entryId),
        },
      });

      const sessionService = createSessionService({
        registry,
        pools,
        sessions: sqlSessions,
        store: opened.store,
      });

      // History lives beside the registry for the same reason: both are domain
      // data the host owns. The entry check reuses the registry so a record can
      // never outlive its entry through this path (the cascade covers deletes).
      const history = createHistoryService({
        store: opened.store,
        entryExists: async entryId => (await registry.entryRecord(entryId)) !== undefined,
        resolveWorkspace: sessionId => sessionWorkspace(sessionId, sessions, persistence),
      });
      // Both the execution engine and the write path resolve entries through the
      // same two functions, so a write batch lands on exactly the connection the
      // REPL grid would have used.
      const entryRecord = async (entryId: string): Promise<{ readonly readOnly: boolean } | undefined> => {
        const entry = await registry.entryRecord(entryId);
        return entry === undefined ? undefined : { readOnly: entry.readOnly };
      };
      const connectionTarget = async (entryId: string): Promise<ConnectionTarget | DomainErrorResponse> => {
        const entry = await registry.entryRecord(entryId);
        if (entry === undefined) {
          return { ok: false, error: { kind: "gateway", code: "entry-not-found", message: `no entry ${entryId}` } };
        }
        const instance = await registry.instanceRecord(entry.instanceId);
        if (instance === undefined) {
          return {
            ok: false,
            error: { kind: "gateway", code: "instance-not-found", message: `no instance ${entry.instanceId}` },
          };
        }
        return await registry.connectionTarget(instance, entry.database);
      };

      execution = createExecutionService({
        pools,
        sessions: sqlSessions,
        deps: {
          history,
          entryRecord,
          // The same service that configures pinned sessions hands the data
          // path the same map, so the grid and the REPL see one role and one
          // search_path (ticket 11 rev3).
          sessionDefaults: sessionService,
          connectionTarget,
          // Every pinned session goes through the session service so its saved
          // defaults are applied (and its degraded flag is honoured) exactly once.
          openSession: (lease, dshSessionId) => sessionService.openFor(lease, dshSessionId),
        },
      });

      const write = createWriteService({
        pools,
        sessions: sqlSessions,
        history,
        deps: {
          entryRecord,
          connectionTarget,
          openSession: (lease, dshSessionId) => sessionService.openFor(lease, dshSessionId),
          // A cursor's gateway-owned transaction is settled before BEGIN; the
          // execution engine owns that bookkeeping (ticket 08's addendum).
          settleCursors: async sqlSessionId => {
            await execution?.releaseSession(sqlSessionId);
          },
          workspaceOf: sessionId => sessionWorkspace(sessionId, sessions, persistence),
        },
      });
      const perf = createPerfService({
        registry,
        pools,
        sessions: sqlSessions,
        sessionDefaults: entryId => sessionService.resolve(entryId),
        workspaceOf: sessionId => sessionWorkspace(sessionId, sessions, persistence),
        history,
      });

      const deps: PgConsoleRouteDeps = {
        registry,
        introspect: createIntrospectService({ registry }),
        perf,
        session: sessionService,
        history,
        envCandidates: readEnvCandidates,
        resolveEnv: resolveEnvReference,
        probe: (target, database, options) => probeConnection(target, database, options),
        listDatabases: (target, options) => listDatabases(target, options),
        execute: request => execution.execute(request),
        fetch: request => execution.fetch(request),
        cell: request => execution.cell(request),
        // The cancel ledger is shared: an execution id belongs to whichever
        // surface is running it, and the client only knows the id.
        cancel: async request => {
          const answer = await execution.cancel(request);
          if (answer.accepted) return answer;
          const perfAnswer = await perf.cancel(request.executionId);
          return perfAnswer.accepted ? perfAnswer : await write.cancel(request);
        },
        release: request => execution.release(request),
        executionExists: executionId =>
          execution.executionExists(executionId) || perf.executionExists(executionId) || write.executionExists(executionId),
        write,
        version: HOST_VERSION,
      };

      const unregister = registerPgConsoleRoutes(webServer, deps);
      host.effect?.(() => async () => {
        unregister();
        await execution?.close();
        await registry.close();
      });
    })();
  });
}

export default { name, inject, apply };
