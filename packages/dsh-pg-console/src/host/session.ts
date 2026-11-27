/**
 * SQL sessions: the pinned backend connection a console conversation runs on.
 *
 * A session is keyed by (connection entry × DSH session), so one chat session
 * talking to one database keeps its `BEGIN`, its `SET`s and its temporary
 * tables for as long as the tab is in use. The pin is a connection checked out
 * of the entry's pool and held until the session closes; returning it to the
 * pool mid-conversation would put the next statement on a different backend,
 * outside the transaction the reader opened (ticket 03, Q3).
 *
 * The transaction indicator is the server's own: node-postgres stores the
 * ReadyForQuery status on the client as `_txStatus` after every statement. That
 * is a private field, so the read is a soft probe with a documented fallback:
 * an absent indicator reads as `I`, which only ever makes the gateway take the
 * *more* conservative path for a statement it is about to refuse anyway.
 */
import type { TransactionStatus } from "../shared.ts";
import type { PoolClientFace, PoolLease, PoolRegistry } from "./pool.ts";
import type { AppliedSessionDefaults, SessionDefaultsSpec } from "./session-defaults.ts";

/** One pinned conversation. */
export interface SqlSessionRecord {
  readonly sqlSessionId: string;
  readonly entryId: string;
  readonly dshSessionId: string;
  readonly client: PoolClientFace;
  readonly backendPid: number | undefined;
  lastUsedAt: number;
  /**
   * Whether the currently open transaction was opened by the gateway to hold a
   * cursor's portal (ticket 11's `gatewayOwned`), not by the reader. While it is
   * true the server reports `T`, but the reader never opened a transaction:
   * responses present `I`, and any new execution settles the cursor first.
   */
  gatewayTransaction: boolean;
  /**
   * Whether the entry's session defaults were applied to this connection.
   *
   * A fresh pin starts `pending`; the execution engine applies the defaults
   * before the session's first statement. A failed application stays `failed`
   * and blocks every later execution (ticket 09's fail-closed rule): running
   * user SQL under the wrong role or `search_path` is worse than an error.
   */
  defaultsState: "pending" | "applied" | "failed";
  /** The setting that refused, while `defaultsState` is `failed`. */
  defaultsFailure?: { readonly guc: string; readonly message: string; readonly sqlState?: string };
  /** Restores the connection's own values before it goes back to the pool. */
  defaults?: AppliedSessionDefaults;
  /** The defaults the session applied, so per-execution budgets can respect them. */
  defaultsSpec?: SessionDefaultsSpec;
}

/** The session registry face. */
export interface SqlSessionRegistry {
  /** Reuse the session for (entry, DSH session), or pin a fresh connection. */
  ensure(lease: PoolLease, dshSessionId: string): Promise<SqlSessionRecord>;
  /** Look one up by id; undefined when it was never opened or already closed. */
  byId(sqlSessionId: string): SqlSessionRecord | undefined;
  /** The server's transaction indicator, with the documented fallback. */
  transactionStatus(record: SqlSessionRecord): TransactionStatus;
  /** Close one session, rolling back an open transaction first. */
  close(sqlSessionId: string): Promise<boolean>;
  /**
   * Forget one session and destroy its connection without trying to clean it.
   *
   * Used when a session's defaults could not be applied and the rollback of a
   * partial application also failed: the connection is not in a known state,
   * so pooling it would hand another reader the wrong role or search_path.
   */
  discard(sqlSessionId: string): void;
  /** Close every session pinned to one entry; reports how many went. */
  closeForEntry(entryId: string): Promise<number>;
  /** Close every session. */
  closeAll(): Promise<void>;
  /** Number of live sessions (status endpoint and tests). */
  size(): number;
}

/**
 * Read the ReadyForQuery transaction indicator off a driver client.
 *
 * node-postgres writes `_txStatus` in `_handleReadyForQuery`; the field is
 * private, so anything unexpected (a future driver, a fake in a test) reads as
 * "unknown" and the caller falls back to `I`.
 * @param client - the driver client.
 * @returns `I`/`T`/`E`, or null when the driver does not expose it.
 */
export function readTransactionStatus(client: unknown): TransactionStatus | null {
  const value = (client as { _txStatus?: unknown })._txStatus;
  return value === "I" || value === "T" || value === "E" ? value : null;
}

/** A key that keeps one chat session's two consoles apart per entry. */
function sessionKey(entryId: string, dshSessionId: string): string {
  return `${entryId}\u0000${dshSessionId}`;
}

/**
 * Build the session registry.
 * @param options - the pool registry, an id generator and a clock.
 * @returns the registry.
 */
export function createSqlSessionRegistry(options: {
  readonly pools: PoolRegistry;
  readonly newId?: () => string;
  readonly now?: () => number;
}): SqlSessionRegistry {
  const { pools } = options;
  const newId = options.newId ?? ((): string => `sql-${Math.random().toString(36).slice(2, 10)}`);
  const now = options.now ?? ((): number => Date.now());
  const byKey = new Map<string, SqlSessionRecord>();
  const byId = new Map<string, SqlSessionRecord>();

  const forget = (record: SqlSessionRecord): void => {
    byKey.delete(sessionKey(record.entryId, record.dshSessionId));
    byId.delete(record.sqlSessionId);
  };

  const closeRecord = async (record: SqlSessionRecord): Promise<void> => {
    forget(record);
    const status = readTransactionStatus(record.client);
    try {
      // A session closed mid-transaction must not leave the backend holding
      // one: the next checkout of this connection would inherit it.
      if (status === "T" || status === "E") await record.client.query("ROLLBACK");
    } catch {
      // The connection is going back to the pool either way; if the rollback
      // itself failed the pool will discard it on the next error.
    }
    // Session defaults are session-scoped: a connection returned with another
    // session's role or search_path would hand them to the next pin. A reset
    // that reports failure means the connection is discarded, not pooled.
    const restored = (await record.defaults?.reset().catch(() => false)) ?? true;
    record.client.release(!restored);
  };

  return {
    async ensure(lease, dshSessionId) {
      const key = sessionKey(lease.entryId, dshSessionId);
      const existing = byKey.get(key);
      if (existing !== undefined) {
        existing.lastUsedAt = now();
        return existing;
      }
      const client = await pools.acquire(lease);
      const record: SqlSessionRecord = {
        sqlSessionId: newId(),
        entryId: lease.entryId,
        dshSessionId,
        client,
        backendPid: typeof client.processID === "number" ? client.processID : undefined,
        lastUsedAt: now(),
        gatewayTransaction: false,
        defaultsState: "pending",
      };
      byKey.set(key, record);
      byId.set(record.sqlSessionId, record);
      return record;
    },

    byId(sqlSessionId) {
      return byId.get(sqlSessionId);
    },

    transactionStatus(record) {
      return readTransactionStatus(record.client) ?? "I";
    },

    async close(sqlSessionId) {
      const record = byId.get(sqlSessionId);
      if (record === undefined) return false;
      await closeRecord(record);
      return true;
    },

    discard(sqlSessionId) {
      const record = byId.get(sqlSessionId);
      if (record === undefined) return;
      forget(record);
      record.client.release(true);
    },

    async closeForEntry(entryId) {
      const records = [...byId.values()].filter(record => record.entryId === entryId);
      await Promise.all(records.map(record => closeRecord(record)));
      return records.length;
    },

    async closeAll() {
      const records = [...byId.values()];
      await Promise.all(records.map(record => closeRecord(record)));
    },

    size() {
      return byId.size;
    },
  };
}
