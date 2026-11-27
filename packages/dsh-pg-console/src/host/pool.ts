/**
 * Connection pools, one per connection entry.
 *
 * Ticket 03 pinned the lifecycle: a bounded `pg.Pool` per entry, idle timeout,
 * a stateless acquire/return path for reads and a pinned client for SQL
 * sessions (the session registry owns the pinning, this module only hands out
 * connections). A pool is kept alive between executions because a REPL run and
 * the next one are the same conversation with the same server.
 *
 * Two host-safety rules live here:
 *
 * - The driver and the cursor module are imported lazily. A host installed
 *   without them answers `driver-unavailable` instead of failing to load the
 *   plugin, which is the same posture the probe established.
 * - Every pool gets an `error` listener before its first connection. An idle
 *   client whose backend dies emits `error` on the pool, and an unhandled one
 *   would take the host process down over a dropped database connection.
 *
 * `readOnly` is applied on connect as `default_transaction_read_only = on`.
 * It is an accident guard, not a security boundary (the GUC is `context=user`,
 * so any session can turn it back off); ticket 11 puts the statement guard on
 * the SQL-session face and the real boundary in a read-only role.
 */
import type { ConnectionTarget } from "../shared.ts";
import { DEFAULT_LOCK_TIMEOUT_MS, DEFAULT_STATEMENT_TIMEOUT_MS } from "../shared.ts";
import { createTypeNames, createTypeParserTable, type BuiltinTypes, type TypeParserFace } from "./serialize.ts";

/** One connection as this module uses it. */
export interface PoolClientFace {
  /** Runs a string (simple protocol), a config object, or a query object such as a cursor. */
  query(config: unknown): Promise<unknown>;
  release(destroy?: boolean): void;
  /** The backend key data a CancelRequest needs. */
  readonly processID?: number;
  readonly secretKey?: number;
  on?(event: string, listener: (value: never) => void): unknown;
  removeListener?(event: string, listener: (value: never) => void): unknown;
}

/** A bare driver connection, used only to send a CancelRequest. */
export interface CancelConnectionFace {
  on(event: string, listener: (...args: never[]) => void): unknown;
  connect(port: number | string, host?: string): void;
  cancel(processID: number, secretKey: number): void;
  end(): void;
}

/** The pool surface the rest of the host half needs. */
export interface PoolFace {
  connect(): Promise<PoolClientFace>;
  end(): Promise<void>;
  readonly totalCount?: number;
  readonly idleCount?: number;
  readonly waitingCount?: number;
  on(event: "error", listener: (error: Error) => void): unknown;
}

/** The driver facts pools need; the probe's narrower face stays as it is. */
export interface PoolDriverFace {
  readonly Pool: new (config: Readonly<Record<string, unknown>>) => PoolFace;
  readonly types?: {
    getTypeParser(oid: number, format?: string): (value: unknown) => unknown;
    /** `pg-types`' builtin table (UPPER name → OID), used to name result columns. */
    readonly builtins?: BuiltinTypes;
  };
  /**
   * `pg.Connection`, used only to open a throwaway socket and send a
   * CancelRequest. Ticket 11's research pinned the mechanism; pg 8.23's own
   * `Client.cancel` is an internal helper with a different signature.
   */
  readonly Connection?: new (config: Readonly<Record<string, unknown>>) => CancelConnectionFace;
}

/** Loader seam for the driver, injectable so tests never need a server. */
export type PoolDriverLoader = () => Promise<PoolDriverFace | undefined>;

/** How many connections one entry may hold at once. */
export const POOL_MAX = 4;

/** How long an unused connection is kept before the pool closes it. */
export const POOL_IDLE_MS = 30_000;

/** How long acquiring a connection may take before the caller is told the pool is dry. */
export const POOL_CONNECT_TIMEOUT_MS = 5_000;

/** One entry's pool plus the target it was built for. */
interface PoolRecord {
  readonly fingerprint: string;
  readonly pool: PoolFace;
}

/** What a caller must know about an entry to get a connection. */
export interface PoolLease {
  readonly entryId: string;
  readonly target: ConnectionTarget;
  readonly readOnly: boolean;
}

/** Counters the status endpoint (and tests) read. */
export interface PoolStats {
  readonly max: number;
  readonly total: number;
  readonly idle: number;
  readonly waiting: number;
}

/** The pool registry face. */
export interface PoolRegistry {
  /** Get a connection for one entry, creating (or rebuilding) its pool as needed. */
  acquire(lease: PoolLease): Promise<PoolClientFace>;
  /**
   * Send a CancelRequest for one running client.
   *
   * Opens a throwaway connection (the protocol's own requirement: the cancel
   * request must not travel on the connection it cancels), writes the backend
   * key data it carries, and closes. `false` when the driver or the client's
   * backend key is unavailable, so the caller can report `accepted:false`
   * rather than claim a request it never sent.
   */
  cancel(lease: PoolLease, client: PoolClientFace): Promise<boolean>;
  /** Close one entry's pool and everything idle in it. */
  release(entryId: string): Promise<void>;
  /** Read one entry's counters without creating a pool. */
  stats(entryId: string): PoolStats;
  /**
   * The OID → type-name table, from the driver when it has been loaded.
   *
   * Synchronous on purpose: it is read while serialising a result that the
   * driver just produced, so the driver is necessarily loaded by then; before
   * that it answers the fallback table. `entryId` selects the names learned
   * from that entry's database: user-defined OIDs are per database, so two
   * entries can disagree about what OID 16384 means.
   */
  typeNames(entryId?: string): ReadonlyMap<number, string>;
  /** Close every pool. */
  closeAll(): Promise<void>;
}

/** A gateway-level refusal the route layer turns into an envelope. */
export class PoolError extends Error {
  readonly code: "driver-unavailable" | "pool-exhausted";
  readonly context?: Readonly<Record<string, string>>;

  constructor(code: PoolError["code"], message: string, context?: Record<string, string>) {
    super(message);
    this.name = "PoolError";
    this.code = code;
    if (context !== undefined) this.context = context;
  }
}

/**
 * Identify the connection a pool was built for.
 *
 * The password is part of the fingerprint. It costs a pool rebuild when an env
 * file's credential rotates, and that is the point: a pool keeps its creation
 * config, so a rotated password that did not change the fingerprint would keep
 * dialling with the old one until something else forced a rebuild. The string
 * is only ever compared in memory and never logged.
 * @param target - the resolved connection fields.
 * @param readOnly - the entry's guard flag, which is applied on connect.
 * @returns the fingerprint string.
 */
export function poolFingerprint(target: ConnectionTarget, readOnly: boolean): string {
  return [target.host, String(target.port), target.user, target.database, target.ssl, target.password, readOnly ? "ro" : "rw"].join("\u0000");
}

/**
 * Build the pool registry.
 * @param options - driver loader and clock, both injectable.
 * @returns the registry.
 */
export function createPoolRegistry(options: { readonly loadDriver?: PoolDriverLoader } = {}): PoolRegistry {
  const pools = new Map<string, PoolRecord>();
  /**
   * User-defined type names per entry, learned once from `pg_type`.
   *
   * The driver only ships `pg_catalog` names, so an extension type (pgvector's
   * `vector`) arrives as an OID and the serialiser would hand the raw text
   * through — a vector then reaches the grid as a string instead of numbers.
   * OIDs for user types are database-local, which is why the cache is keyed by
   * entry rather than kept in one map.
   */
  const typesByEntry = new Map<string, ReadonlyMap<number, string>>();
  let driverPromise: Promise<PoolDriverFace | undefined> | undefined;
  let loadedDriver: PoolDriverFace | undefined;

  const driver = async (): Promise<PoolDriverFace | undefined> => {
    const answer = options.loadDriver !== undefined ? await options.loadDriver() : await (async () => {
      driverPromise ??= (async () => {
        try {
          const specifier = "pg";
          const module = (await import(specifier)) as unknown as PoolDriverFace & { readonly default?: PoolDriverFace };
          return module.default ?? module;
        } catch {
          return undefined;
        }
      })();
      return await driverPromise;
    })();
    if (answer !== undefined) loadedDriver = answer;
    return answer;
  };

  const create = async (lease: PoolLease): Promise<PoolRecord> => {
    const loaded = await driver();
    if (loaded === undefined || typeof loaded.Pool !== "function") {
      throw new PoolError("driver-unavailable", "the pg driver could not be loaded on the host");
    }
    const types: TypeParserFace | undefined =
      loaded.types === undefined ? undefined : createTypeParserTable(loaded.types);
    const pool = new loaded.Pool({
      host: lease.target.host,
      port: lease.target.port,
      user: lease.target.user,
      password: lease.target.password,
      database: lease.target.database,
      ...(lease.target.ssl === "disable" ? { ssl: false } : {}),
      ...(lease.target.ssl === "require" ? { ssl: { rejectUnauthorized: false } } : {}),
      max: POOL_MAX,
      idleTimeoutMillis: POOL_IDLE_MS,
      connectionTimeoutMillis: POOL_CONNECT_TIMEOUT_MS,
      application_name: "dsh-pg-console",
      ...(types === undefined ? {} : { types }),
    });
    // A backend dying under an idle connection emits here; without a listener
    // the host process would exit. The pool discards the dead client itself.
    pool.on("error", () => undefined);
    return { fingerprint: poolFingerprint(lease.target, lease.readOnly), pool };
  };

  /**
   * Put one freshly acquired connection into a known state.
   *
   * `RESET ALL` first: a connection that carried a closed session's applied
   * `search_path` or `SET ROLE` back into the pool must not hand it to the next
   * session — a pool is a set of connections, not of clean ones. The two
   * baseline budgets are then installed so the host's pinned defaults (ticket
   * 08) exist at session scope; a session default or a per-execution option
   * overrides them, and neither has to guess what the connection was left with.
   *
   * Done per acquire rather than in `onConnect` because the pool's connect hook
   * fires outside this package's error handling. A connection that fails this
   * is destroyed rather than returned, so a writable connection can never be
   * handed out under a read-only entry.
   * @param client - the freshly acquired connection.
   * @param lease - the entry it was acquired for.
   */
  const prepareConnection = async (client: PoolClientFace, lease: PoolLease): Promise<void> => {
    const statements = [
      // `RESET ALL` covers the run-time parameters (`search_path`, budgets,
      // `TimeZone`), but the current role is not one of them: it has no
      // `pg_settings` row and needs its own reset.
      "RESET ROLE",
      "RESET ALL",
      `SET statement_timeout = ${String(DEFAULT_STATEMENT_TIMEOUT_MS)}`,
      `SET lock_timeout = ${String(DEFAULT_LOCK_TIMEOUT_MS)}`,
    ];
    if (lease.readOnly) statements.push("SET default_transaction_read_only = on");
    await client.query(statements.join("; "));
  };

  /**
   * Learn one entry's user-defined type names, once.
   *
   * Runs on the first acquired connection of an entry and never blocks that
   * acquisition's caller on a second round trip: the query is one catalogue
   * read and its answer is cached for every later result.
   * @param client - the connection just taken from the pool.
   * @param entryId - the entry the names belong to.
   */
  const learnTypeNames = async (client: PoolClientFace, entryId: string): Promise<void> => {
    if (typesByEntry.has(entryId)) return;
    try {
      const answer = (await client.query({ text: "SELECT oid, typname FROM pg_type", rowMode: "array" })) as {
        readonly rows?: readonly (readonly unknown[])[];
      };
      const names = new Map<number, string>();
      for (const row of answer.rows ?? []) {
        const oid = Number(row[0]);
        const name = row[1];
        if (Number.isFinite(oid) && typeof name === "string" && name !== "") names.set(oid, name);
      }
      typesByEntry.set(entryId, names);
    } catch {
      // A catalogue read that fails leaves the driver's builtin table in
      // place; the result is still readable, just without extension names.
      typesByEntry.set(entryId, new Map());
    }
  };

  return {
    async acquire(lease) {
      const fingerprint = poolFingerprint(lease.target, lease.readOnly);
      const existing = pools.get(lease.entryId);
      let record = existing;
      if (record !== undefined && record.fingerprint !== fingerprint) {
        pools.delete(lease.entryId);
        await record.pool.end().catch(() => undefined);
        record = undefined;
        // The entry now points at another database (or another role): type
        // OIDs are database-local, so the names learned from the old one are
        // wrong here and must be re-read on the next connection.
        typesByEntry.delete(lease.entryId);
      }
      if (record === undefined) {
        record = await create(lease);
        pools.set(lease.entryId, record);
      }
      let client: PoolClientFace;
      try {
        client = await record.pool.connect();
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new PoolError("pool-exhausted", message, { entryId: lease.entryId });
      }
      try {
        await prepareConnection(client, lease);
        await learnTypeNames(client, lease.entryId);
      } catch (error) {
        client.release(true);
        throw error;
      }
      return client;
    },

    async cancel(lease, client) {
      const processID = client.processID;
      const secretKey = client.secretKey;
      if (typeof processID !== "number" || typeof secretKey !== "number") return false;
      const loaded = await driver();
      const Connection = loaded?.Connection;
      if (typeof Connection !== "function") return false;
      try {
        // A CancelRequest is sent on a fresh socket before any startup message;
        // the server answers nothing and closes. TLS is only needed when the
        // server refuses plaintext (`require`).
        const connection = new Connection(lease.target.ssl === "require" ? { ssl: { rejectUnauthorized: false } } : { ssl: false });
        connection.on("error", () => undefined);
        connection.on("connect", () => {
          try {
            connection.cancel(processID, secretKey);
          } catch {
            // Best effort by contract; the execute path reports the outcome.
          }
          // Give the request bytes a tick to leave before closing the socket.
          const timer = setTimeout(() => {
            try {
              connection.end();
            } catch {
              // Already closed.
            }
          }, 50);
          timer.unref?.();
        });
        if (lease.target.host.startsWith("/")) {
          connection.connect(`${lease.target.host}/.s.PGSQL.${String(lease.target.port)}`);
        } else {
          connection.connect(lease.target.port, lease.target.host);
        }
        return true;
      } catch {
        return false;
      }
    },

    async release(entryId) {
      const record = pools.get(entryId);
      if (record === undefined) return;
      pools.delete(entryId);
      typesByEntry.delete(entryId);
      await record.pool.end().catch(() => undefined);
    },

    stats(entryId) {
      const record = pools.get(entryId);
      if (record === undefined) return { max: POOL_MAX, total: 0, idle: 0, waiting: 0 };
      return {
        max: POOL_MAX,
        total: record.pool.totalCount ?? 0,
        idle: record.pool.idleCount ?? 0,
        waiting: record.pool.waitingCount ?? 0,
      };
    },

    typeNames(entryId) {
      const names = new Map(createTypeNames(loadedDriver?.types?.builtins));
      const learned = entryId === undefined ? undefined : typesByEntry.get(entryId);
      if (learned !== undefined) {
        for (const [oid, name] of learned) names.set(oid, name);
      }
      return names;
    },

    async closeAll() {
      const records = [...pools.values()];
      pools.clear();
      typesByEntry.clear();
      await Promise.all(records.map(record => record.pool.end().catch(() => undefined)));
    },
  };
}
