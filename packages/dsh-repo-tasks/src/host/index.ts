/**
 * Host half of dsh-repo-tasks.
 *
 * The assembly wires the four seams the route layer declared (registry,
 * workspace resolution, re-adoption, log reads) to their real host
 * counterparts and mounts the prefix route once the web server exists. The
 * registry owns process lifetime; this file owns nothing but wiring, so
 * unloading the row must leave nothing behind: the route unregister, the
 * web-server poll and the registry's timers and log fds all dispose through
 * the effects registered here.
 *
 * Service strategy, mirrored from the terminal dock: `sessions` and
 * `sessionPersistence` are declared in `inject` because every route resolves
 * a session id to a workspace through them, and a host missing either should
 * keep the row pending rather than answer 404s for every session. `webServer`
 * is deliberately NOT declared: it arrives after this row activates in the
 * desktop composition, and a declaration would keep the plugin pending
 * forever on a host that never provides it. `homePaths` is also soft-probed
 * rather than injected for the same family of reason: older hosts predate the
 * service, and a hard dependency would refuse the whole plugin on them,
 * where falling back to `DSH_HOME` / `~/.dsh` merely stores state in the
 * classic location.
 */
import { createHash } from "node:crypto";
import { homedir } from "node:os";
import path from "node:path";

import { readLogTail } from "./log-reader.ts";
import { createRegistry } from "./registry.ts";
import { defaultIsAlive, reconcileWorkspace } from "./reaper.ts";
import { registerRepoTasksRoutes, type RouteDeps, type WebServerFace } from "./routes.ts";
import { enumerateScripts } from "./scripts.ts";
import { spawnTask } from "./spawn.ts";
import { PACKAGE_NAME } from "../shared.ts";

/**
 * Loader row name; must match the id in `cordis.patch.yml`.
 */
export const name = PACKAGE_NAME;

/**
 * Services the host half hard-depends on; both are session stores the host
 * has provided for longer than any loader row, and without them no route can
 * resolve a workspace. Everything newer (webServer, homePaths) is soft-probed
 * so old hosts keep the row mountable.
 */
export const inject = ["sessions", "sessionPersistence"];

/** Structural slice of the Cordis context this half reads. */
interface HostContext {
  get?(serviceName: string): unknown;
  effect?(setup: () => (() => void | Promise<void>) | Promise<void> | void): void;
}

/** Structural slice of the live sessions store. */
interface SessionsFace {
  get(id: string): { readonly header?: { readonly cwd?: string } } | undefined;
}

/** Structural slice of the persisted session store, for sessions that are not live. */
interface SessionPersistenceFace {
  stat(id: string): Promise<{ readonly header?: { readonly cwd?: string } } | undefined>;
}

/**
 * How often to re-read `webServer` while it is still absent, and how long to
 * keep trying. The desktop web app provides it well inside the first second;
 * the cap exists so a host without one does not poll forever.
 */
const WEB_SERVER_POLL_MS = 250;
const WEB_SERVER_WAIT_MS = 15_000;

/** Read one service, treating null as absent. */
function readService(ctx: HostContext, serviceName: string): unknown {
  const value = ctx.get?.(serviceName);
  return value === null ? undefined : value;
}

/** Whether a value exposes the homePaths method this half reads. */
function asHomePaths(value: unknown): { dshHomePath(): string } | undefined {
  if (value === null || typeof value !== "object") return undefined;
  const candidate = value as { dshHomePath?: unknown };
  return typeof candidate.dshHomePath === "function" ? (candidate as { dshHomePath(): string }) : undefined;
}

/**
 * Resolve the package's data root as `<dshHome>/repo-tasks/`. The dsh home is
 * read off the host's homePaths service when present and falls back to
 * `DSH_HOME` / `~/.dsh`, which keeps old hosts storing state exactly where
 * they always have; the registry hashes workspaces beneath this root, so the
 * directory itself is created lazily by the first task start.
 */
function resolveDataDir(ctx: HostContext): string {
  const fromService = asHomePaths(readService(ctx, "homePaths"))?.dshHomePath();
  const dshHome = typeof fromService === "string" && fromService !== "" ? fromService : process.env.DSH_HOME ?? path.join(homedir(), ".dsh");
  return path.join(dshHome, "repo-tasks");
}

/**
 * Run `register` once `webServer` exists, then stop polling.
 * @param ctx - the host context.
 * @param register - the mount callback.
 * @returns a disposer that cancels the wait.
 */
function whenWebServer(ctx: HostContext, register: (webServer: WebServerFace) => void): () => void {
  const found = (): WebServerFace | undefined => {
    const service = readService(ctx, "webServer");
    if (service === null || typeof service !== "object") return undefined;
    return typeof (service as { register?: unknown }).register === "function" ? (service as WebServerFace) : undefined;
  };
  const immediate = found();
  if (immediate !== undefined) {
    register(immediate);
    return () => {};
  }
  let stopped = false;
  const started = Date.now();
  const timer = setInterval(() => {
    if (stopped) return;
    const webServer = found();
    if (webServer !== undefined) {
      stopped = true;
      clearInterval(timer);
      register(webServer);
      return;
    }
    if (Date.now() - started > WEB_SERVER_WAIT_MS) {
      stopped = true;
      clearInterval(timer);
    }
  }, WEB_SERVER_POLL_MS);
  // A loader row's scope may not keep a Node timer alive by itself.
  timer.unref?.();
  return () => {
    stopped = true;
    clearInterval(timer);
  };
}

/**
 * Mount the repo-tasks routes.
 * @param ctx - the host context, with the services named in {@link inject}.
 * @returns nothing; the routes live as long as the row.
 */
export function apply(ctx: HostContext): void {
  const dataDir = resolveDataDir(ctx);
  const sessions = readService(ctx, "sessions") as SessionsFace | undefined;
  const persistence = readService(ctx, "sessionPersistence") as SessionPersistenceFace | undefined;

  // createRegistry's body is synchronous but its signature is async, and
  // apply stays synchronous for the loader; the proxy defers the await to
  // first use instead of blocking the row mount.
  const registryReady = createRegistry({ dataDir, spawnFn: spawnTask, now: Date.now });
  const registry: RouteDeps["registry"] = {
    start: async (args) => (await registryReady).start(args),
    stop: async (args) => (await registryReady).stop(args),
    list: async (workspace) => (await registryReady).list(workspace),
    get: async (workspace, taskId) => (await registryReady).get(workspace, taskId),
  };

  const resolveWorkspace: RouteDeps["resolveWorkspace"] = async (sessionId) => {
    const live = sessions?.get(sessionId)?.header?.cwd;
    let cwd: string | undefined;
    if (typeof live === "string" && live !== "") {
      cwd = live;
    } else {
      try {
        const persisted = (await persistence?.stat(sessionId))?.header?.cwd;
        if (typeof persisted === "string" && persisted !== "") cwd = persisted;
      } catch {
        // A session being written or rotated is the same outcome as an absent one.
      }
    }
    if (cwd === undefined) return undefined;
    const workspace = path.resolve(cwd);
    const workspaceHash = createHash("sha256").update(workspace).digest("hex").slice(0, 16);
    return { workspace, workspaceHash };
  };

  const deps: RouteDeps = {
    registry,
    enumerateScripts,
    resolveWorkspace,
    reconcile: (workspaceHash) => reconcileWorkspace(dataDir, workspaceHash, { isAlive: defaultIsAlive, now: Date.now }),
    readLog: (workspaceHash, taskId, after) => readLogTail(dataDir, workspaceHash, taskId, after),
  };

  const cancelWait = whenWebServer(ctx, (webServer) => {
    const unregister = registerRepoTasksRoutes(webServer, deps);
    ctx.effect?.(() => unregister);
  });
  ctx.effect?.(() => () => cancelWait());
  ctx.effect?.(() => () => registryReady.then((registry) => registry.dispose()));
}

/**
 * Registration coordinates, useful to host-side diagnostics.
 */
export function describe(): { name: string; slot: string; id: string } {
  return { name, slot: "conversation.session.header.actions", id: "repo-tasks" };
}
