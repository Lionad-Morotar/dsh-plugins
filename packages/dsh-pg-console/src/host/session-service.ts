/**
 * The SQL-session face (ticket 11's E group).
 *
 * One service owns the five endpoints and the one function the execution engine
 * calls when it needs a pinned connection. Keeping both here is what makes the
 * session defaults apply exactly once, on the connection that will run the
 * reader's SQL, and what makes the fail-closed rule enforceable: the engine asks
 * this service for a session and refuses to run when it comes back degraded.
 *
 * Application points (ticket 09 §6, ticket 11 R7):
 *
 * - a new pinned session, right after it is pinned;
 * - an explicit save, to every live session of the entry that is idle (a busy
 *   or in-transaction session is left alone — injecting SET into the reader's
 *   transaction would be hijacking it; the panel is told the defaults apply on
 *   the next open).
 *
 * The stored map is sparse and replaces the previous one; saving `{}` removes
 * it, which makes `entry.searchPath` (the older, per-entry fallback) visible
 * again as the effective `search_path`.
 */
import type {
  AppliedSessionWire,
  DomainErrorResponse,
  FailedGucWire,
  GucMap,
  SessionConfigResponse,
  SessionConfigSaveResponse,
  SqlSessionCloseResponse,
  SqlSessionGetResponse,
  SqlSessionOpenResponse,
  SqlSessionState,
  TransactionStatus,
} from "../shared.ts";
import {
  DEFAULT_LOCK_TIMEOUT_MS,
  DEFAULT_SESSION_IDLE_TTL_MS,
  DEFAULT_STATEMENT_TIMEOUT_MS,
  SESSION_GUC_WHITELIST,
} from "../shared.ts";
import { applySessionDefaults, readEffectiveGucs, resolveDefaults, validateGucs, type SessionDefaultsSeam } from "./guc.ts";
import { PoolError, type PoolClientFace, type PoolLease, type PoolRegistry } from "./pool.ts";
import type { RegistryService } from "./registry.ts";
import type { SqlSessionRecord, SqlSessionRegistry } from "./session.ts";
import type { EntryRecord, RegistryStore } from "./storage.ts";

/** The five endpoints plus the engine's session opener. */
export interface SessionService extends SessionDefaultsSeam {
  /**
   * Reuse or pin the session for (entry, DSH session), applying the saved
   * defaults when the session is new. Returns the record; the caller checks
   * `degraded`.
   */
  openFor(lease: PoolLease, dshSessionId: string): Promise<SqlSessionRecord>;
  open(request: { readonly entryId: string; readonly sessionId: string }): Promise<SqlSessionOpenResponse | DomainErrorResponse>;
  get(sqlSessionId: string): Promise<SqlSessionGetResponse | DomainErrorResponse>;
  close(sqlSessionId: string): Promise<SqlSessionCloseResponse>;
  readConfig(entryId: string): Promise<SessionConfigResponse | DomainErrorResponse>;
  saveConfig(entryId: string, gucs: GucMap): Promise<SessionConfigSaveResponse | DomainErrorResponse>;
}

/** What the service needs from the host half. */
export interface SessionServiceDeps {
  readonly registry: RegistryService;
  readonly pools: PoolRegistry;
  readonly sessions: SqlSessionRegistry;
  readonly store: RegistryStore;
}

function refuse(code: "entry-not-found" | "instance-not-found" | "sql-session-not-found" | "invalid-guc" | "driver-unavailable" | "pool-exhausted", message: string, context?: Record<string, string>): DomainErrorResponse {
  return { ok: false, error: { kind: "gateway", code, message, ...(context === undefined ? {} : { context }) } };
}

function sqlStateOf(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : undefined;
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function domainFailure(error: unknown): DomainErrorResponse {
  if (error instanceof PoolError) return refuse(error.code, error.message, error.context);
  const sqlState = sqlStateOf(error);
  if (sqlState !== undefined) {
    return { ok: false, error: { kind: "pg", sqlState, message: messageOf(error) } };
  }
  return refuse("driver-unavailable", messageOf(error));
}

/** The reader-facing transaction status (a gateway-held cursor transaction reads as idle). */
function readerStatus(sessions: SqlSessionRegistry, record: SqlSessionRecord): TransactionStatus {
  const actual = sessions.transactionStatus(record);
  return actual === "T" && record.gatewayTransaction ? "I" : actual;
}

/**
 * Build the session service.
 * @param deps - registry, pools, registry of pins and the persistence tier.
 * @returns the service.
 */
export function createSessionService(deps: SessionServiceDeps): SessionService {
  const { registry, pools, sessions, store } = deps;

  /** Resolve one entry into the fields a pool acquire needs. */
  const leaseOf = async (entryId: string): Promise<PoolLease | DomainErrorResponse> => {
    const entry = await registry.entryRecord(entryId);
    if (entry === undefined) return refuse("entry-not-found", `no entry ${entryId}`);
    const instance = await registry.instanceRecord(entry.instanceId);
    if (instance === undefined) return refuse("instance-not-found", `no instance ${entry.instanceId}`);
    const target = await registry.connectionTarget(instance, entry.database);
    if ("ok" in target) return target;
    return { entryId, target, readOnly: entry.readOnly };
  };

  /** The sparse defaults that apply to one entry right now. */
  const defaultsFor = async (entry: EntryRecord): Promise<GucMap> => resolveDefaults(entry.searchPath, await store.loadSessionConfig(entry.id));

  /** The connection baseline a cleared timeout default returns to. */
  const baselineOf = (name: string): string | undefined => {
    if (name === "statement_timeout") return String(DEFAULT_STATEMENT_TIMEOUT_MS);
    if (name === "lock_timeout") return String(DEFAULT_LOCK_TIMEOUT_MS);
    return undefined;
  };

  /**
   * Undo the defaults this gateway applied but the new map no longer names.
   *
   * A save replaces the whole map, so a name that disappeared (the reader
   * cleared that row) must stop affecting the live session; leaving it would
   * make the panel say "cleared" while the connection still runs with it. Only
   * a name that is both in `appliedGucs` and still holding the value this
   * gateway wrote is undone: once the reader has `SET` it themselves, the value
   * is their runtime state and the panel must not silently undo it. Timeouts
   * return to the connection baseline rather than the server default, because
   * the baseline is the host's guardrail (ticket 08); `role` gets its own
   * statement since it is not a run-time parameter.
   */
  const resetRemoved = async (record: SqlSessionRecord, defaults: GucMap): Promise<FailedGucWire | undefined> => {
    const owned = SESSION_GUC_WHITELIST.filter(name => record.appliedGucs[name] !== undefined && defaults[name] === undefined);
    if (owned.length === 0) return undefined;
    // The live values are the only way to tell "still the panel's" from "the
    // reader changed it"; without them nothing is undone rather than guessing.
    let current: Record<string, string>;
    try {
      current = await readEffectiveGucs(record.client);
    } catch {
      return undefined;
    }
    for (const name of owned) {
      if (current[name] !== record.appliedGucs[name]) continue;
      try {
        if (name === "role") {
          await record.client.query("RESET ROLE");
          continue;
        }
        const baseline = baselineOf(name);
        if (baseline === undefined) {
          await record.client.query(`RESET ${name}`);
        } else {
          await record.client.query({ text: "SELECT set_config($1, $2, false)", values: [name, baseline] });
        }
      } catch (error) {
        return {
          name,
          ...(sqlStateOf(error) === undefined ? {} : { sqlState: sqlStateOf(error) as string }),
          message: messageOf(error),
        };
      }
    }
    return undefined;
  };

  /** Apply defaults to one session and record the outcome on it. */
  const applyTo = async (record: SqlSessionRecord, defaults: GucMap): Promise<{ ok: boolean; failedGuc?: FailedGucWire }> => {
    const outcome =
      Object.keys(defaults).length === 0 ? { applied: {} as Readonly<Record<string, string>> } : await applySessionDefaults(record.client, defaults);
    const failedGuc = outcome.failedGuc ?? (await resetRemoved(record, defaults));
    record.appliedGucs = outcome.applied;
    if (failedGuc === undefined) {
      record.degraded = undefined;
      return { ok: true };
    }
    record.degraded = { failedGuc };
    return { ok: false, failedGuc };
  };

  /** One in-flight open per (entry, DSH session), so two first calls share it. */
  const pendingOpens = new Map<string, Promise<SqlSessionRecord>>();

  /**
   * Reuse the pinned session or pin one and apply defaults.
   *
   * Only a new session takes defaults: re-applying them every time the panel
   * opens would silently undo a `SET` the reader ran in the console, and
   * ticket 09 keeps runtime state exactly that — runtime.
   *
   * The in-flight map matters because the REPL can execute while the panel's
   * "open" button is pressed: both would find no session, both would wait for a
   * pooled connection, and the entry would end up with two pinned connections
   * and one of them invisible to the panel. Sharing the promise also means the
   * defaults are applied exactly once.
   */
  const openFor = (lease: PoolLease, dshSessionId: string): Promise<SqlSessionRecord> => {
    const existing = sessions.find(lease.entryId, dshSessionId);
    if (existing !== undefined) return Promise.resolve(existing);
    const key = `${lease.entryId}\u0000${dshSessionId}`;
    const inFlight = pendingOpens.get(key);
    if (inFlight !== undefined) return inFlight;
    const pending = (async (): Promise<SqlSessionRecord> => {
      const record = await sessions.ensure(lease, dshSessionId);
      const entry = await registry.entryRecord(lease.entryId);
      await applyTo(record, entry === undefined ? {} : await defaultsFor(entry));
      return record;
    })().finally(() => {
      pendingOpens.delete(key);
    });
    pendingOpens.set(key, pending);
    return pending;
  };

  return {
    openFor,

    async resolve(entryId) {
      const entry = await registry.entryRecord(entryId);
      return entry === undefined ? {} : await defaultsFor(entry);
    },

    apply(client, defaults) {
      return applySessionDefaults(client, defaults);
    },

    async open(request) {
      const lease = await leaseOf(request.entryId);
      if ("ok" in lease) return lease;
      let record: SqlSessionRecord;
      try {
        record = await openFor(lease, request.sessionId);
      } catch (error) {
        return domainFailure(error);
      }
      let gucs: GucMap = record.appliedGucs;
      if (record.degraded === undefined) {
        try {
          gucs = await readEffectiveGucs(record.client);
        } catch {
          // The connection died between pinning and reading; the applied ledger
          // is the honest answer, and the next execution will surface the death.
        }
      }
      return {
        ok: true,
        sqlSessionId: record.sqlSessionId,
        gucs,
        transaction: { status: readerStatus(sessions, record) },
        ...(record.backendPid === undefined ? {} : { backendPid: record.backendPid }),
        ...(record.degraded === undefined ? {} : { degraded: record.degraded }),
      };
    },

    async get(sqlSessionId) {
      const record = sessions.byId(sqlSessionId);
      if (record === undefined) {
        return refuse("sql-session-not-found", `no SQL session ${sqlSessionId}`);
      }
      const status = readerStatus(sessions, record);
      const state: SqlSessionState =
        record.degraded !== undefined
          ? "degraded"
          : status === "E"
            ? "failed-transaction"
            : status === "T"
              ? "in-transaction"
              : record.busy
                ? "active"
                : "idle";
      let gucs: GucMap = record.appliedGucs;
      let stale = true;
      if (!record.busy) {
        try {
          gucs = await readEffectiveGucs(record.client);
          stale = false;
        } catch {
          // Degraded or dead connections keep the ledger; the flag says so.
        }
      }
      return {
        ok: true,
        entryId: record.entryId,
        state,
        gucs,
        ...(stale ? { gucsStale: true } : {}),
        transaction: { status },
        ...(record.backendPid === undefined ? {} : { backendPid: record.backendPid }),
        idleSince: record.lastUsedAt,
        ...(record.degraded === undefined ? {} : { degraded: record.degraded }),
      };
    },

    async close(sqlSessionId) {
      const record = sessions.byId(sqlSessionId);
      if (record === undefined) return { ok: true };
      const open = sessions.transactionStatus(record);
      await sessions.close(sqlSessionId);
      return open === "T" || open === "E" ? { ok: true, rolledBack: true } : { ok: true };
    },

    async readConfig(entryId) {
      const entry = await registry.entryRecord(entryId);
      if (entry === undefined) return refuse("entry-not-found", `no entry ${entryId}`);
      const record = await store.loadSessionConfig(entryId);
      return { ok: true, gucs: record?.gucs ?? {}, storage: store.tier };
    },

    async saveConfig(entryId, gucs) {
      const entry = await registry.entryRecord(entryId);
      if (entry === undefined) return refuse("entry-not-found", `no entry ${entryId}`);
      const lease = await leaseOf(entryId);
      if ("ok" in lease) return lease;

      let client: PoolClientFace;
      try {
        client = await pools.acquire(lease);
      } catch (error) {
        return domainFailure(error);
      }
      try {
        const validation = await validateGucs(client, gucs);
        if (!validation.ok) {
          return refuse("invalid-guc", `${validation.name}: ${validation.reason}`, { name: validation.name, reason: validation.reason });
        }
      } catch (error) {
        return domainFailure(error);
      } finally {
        client.release();
      }

      if (Object.keys(gucs).length === 0) await store.deleteSessionConfig(entryId);
      else await store.putSessionConfig(entryId, { version: 1, gucs });

      const defaults = await defaultsFor(entry);
      const applied: AppliedSessionWire[] = [];
      for (const record of sessions.list(entryId)) {
        if (record.busy || sessions.transactionStatus(record) !== "I") {
          applied.push({
            sqlSessionId: record.sqlSessionId,
            ok: false,
            failedGuc: {
              name: "*",
              message: "the session is busy or in a transaction; the saved defaults apply when it is reopened",
            },
          });
          continue;
        }
        const outcome = await applyTo(record, defaults);
        applied.push({
          sqlSessionId: record.sqlSessionId,
          ok: outcome.ok,
          ...(outcome.failedGuc === undefined ? {} : { failedGuc: outcome.failedGuc }),
        });
      }
      return { ok: true, storage: store.tier, applied };
    },
  };
}

/** The default idle TTL, re-exported so tests and docs read one number. */
export const SESSION_IDLE_TTL_MS = DEFAULT_SESSION_IDLE_TTL_MS;
