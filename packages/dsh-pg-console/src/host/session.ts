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
import { DEFAULT_SESSION_IDLE_TTL_MS, type FailedGucWire, type TransactionStatus } from "../shared.ts";
import type { PoolClientFace, PoolLease, PoolRegistry } from "./pool.ts";

/** Why a session refuses to run the reader's SQL (ticket 09's fail-closed rule). */
export interface SessionDegraded {
  readonly failedGuc: FailedGucWire;
}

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
  /** An execution is on the wire right now; `GET sql-session` must not queue behind it. */
  busy: boolean;
  /** Set when a saved default could not be applied; execution is refused while set. */
  degraded: SessionDegraded | undefined;
  /** The defaults this session last applied successfully, for the active-state ledger. */
  appliedGucs: Readonly<Record<string, string>>;
  /** The idle-close timer, unref'd so it never holds the host process. */
  idleTimer?: ReturnType<typeof setTimeout>;
}

/** The session registry face. */
export interface SqlSessionRegistry {
  /** Reuse the session for (entry, DSH session), or pin a fresh connection. */
  ensure(lease: PoolLease, dshSessionId: string): Promise<SqlSessionRecord>;
  /** Find the session for (entry, DSH session) without creating one. */
  find(entryId: string, dshSessionId: string): SqlSessionRecord | undefined;
  /** Every live session of one entry (session-default application). */
  list(entryId: string): readonly SqlSessionRecord[];
  /** Look one up by id; undefined when it was never opened or already closed. */
  byId(sqlSessionId: string): SqlSessionRecord | undefined;
  /** The server's transaction indicator, with the documented fallback. */
  transactionStatus(record: SqlSessionRecord): TransactionStatus;
  /** Mark a session used now and restart its idle clock. */
  touch(record: SqlSessionRecord): void;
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
 * @param options - the pool registry, an id generator, a clock, the idle TTL
 *   and the pre-close hook that settles a session's cursors first.
 * @returns the registry.
 */
export function createSqlSessionRegistry(options: {
  readonly pools: PoolRegistry;
  readonly newId?: () => string;
  readonly now?: () => number;
  /** How long a session may stay idle before its connection goes back. */
  readonly idleTimeoutMs?: number;
  /**
   * Run before the connection is rolled back and returned.
   *
   * Ticket 08's addendum: a cursor can hold a gateway-owned transaction on this
   * connection, and a ROLLBACK issued behind the engine's back would settle
   * *that* transaction while a later fetch still believed it had a portal. The
   * execution service therefore gets to close the cursors first.
   */
  readonly beforeClose?: (record: SqlSessionRecord) => Promise<void>;
}): SqlSessionRegistry {
  const { pools } = options;
  const newId = options.newId ?? ((): string => `sql-${Math.random().toString(36).slice(2, 10)}`);
  const now = options.now ?? ((): number => Date.now());
  const idleTimeoutMs = options.idleTimeoutMs ?? DEFAULT_SESSION_IDLE_TTL_MS;
  const byKey = new Map<string, SqlSessionRecord>();
  const byId = new Map<string, SqlSessionRecord>();
  /** One connection attempt per (entry, DSH session); concurrent callers share it. */
  const pendingEnsures = new Map<string, Promise<SqlSessionRecord>>();

  const forget = (record: SqlSessionRecord): void => {
    byKey.delete(sessionKey(record.entryId, record.dshSessionId));
    byId.delete(record.sqlSessionId);
    if (record.idleTimer !== undefined) {
      clearTimeout(record.idleTimer);
      record.idleTimer = undefined;
    }
  };

  const closeRecord = async (record: SqlSessionRecord): Promise<void> => {
    forget(record);
    try {
      // Cursors first: their transactions are the gateway's bookkeeping, and
      // only the engine knows how to settle them.
      await options.beforeClose?.(record);
    } catch {
      // A failed settle must not keep the connection pinned; the pool discards
      // a connection whose rollback later fails.
    }
    const status = readTransactionStatus(record.client);
    try {
      // A session closed mid-transaction must not leave the backend holding
      // one: the next checkout of this connection would inherit it.
      if (status === "T" || status === "E") await record.client.query("ROLLBACK");
    } catch {
      // The connection is going back to the pool either way; if the rollback
      // itself failed the pool will discard it on the next error.
    }
    // Session-default state (role, search_path, budgets) is cleared by the
    // pool's own per-acquire reset before the next pin, which is also where a
    // failed reset would destroy the connection instead of handing it out.
    record.client.release();
  };

  const scheduleIdleClose = (record: SqlSessionRecord): void => {
    if (record.idleTimer !== undefined) clearTimeout(record.idleTimer);
    const elapsed = now() - record.lastUsedAt;
    const wait = Math.max(0, idleTimeoutMs - elapsed);
    const timer = setTimeout(() => {
      // A busy session is not idle even if the last *use* was long ago; it will
      // reschedule when the execution settles.
      if (record.busy) {
        scheduleIdleClose(record);
        return;
      }
      if (now() - record.lastUsedAt < idleTimeoutMs) {
        scheduleIdleClose(record);
        return;
      }
      void closeRecord(record);
    }, wait);
    timer.unref?.();
    record.idleTimer = timer;
  };

  const touch = (record: SqlSessionRecord): void => {
    record.lastUsedAt = now();
    scheduleIdleClose(record);
  };

  return {
    async ensure(lease, dshSessionId) {
      const key = sessionKey(lease.entryId, dshSessionId);
      const existing = byKey.get(key);
      if (existing !== undefined) {
        if (now() - existing.lastUsedAt < idleTimeoutMs) {
          touch(existing);
          return existing;
        }
        // The idle timer should have closed it already; a fake clock in a test
        // may have moved past it without firing timers, so check here too.
        await closeRecord(existing);
      }
      // `pools.acquire` yields; a second caller arriving in that window must
      // wait for the same attempt instead of pinning a second connection.
      const inFlight = pendingEnsures.get(key);
      if (inFlight !== undefined) return inFlight;
      const pending = (async (): Promise<SqlSessionRecord> => {
        const client = await pools.acquire(lease);
        const record: SqlSessionRecord = {
          sqlSessionId: newId(),
          entryId: lease.entryId,
          dshSessionId,
          client,
          backendPid: typeof client.processID === "number" ? client.processID : undefined,
          lastUsedAt: now(),
          gatewayTransaction: false,
          busy: false,
          degraded: undefined,
          appliedGucs: {},
        };
        byKey.set(key, record);
        byId.set(record.sqlSessionId, record);
        scheduleIdleClose(record);
        return record;
      })().finally(() => {
        pendingEnsures.delete(key);
      });
      pendingEnsures.set(key, pending);
      return pending;
    },

    find(entryId, dshSessionId) {
      return byKey.get(sessionKey(entryId, dshSessionId));
    },

    list(entryId) {
      return [...byId.values()].filter(record => record.entryId === entryId);
    },

    byId(sqlSessionId) {
      return byId.get(sqlSessionId);
    },

    transactionStatus(record) {
      return readTransactionStatus(record.client) ?? "I";
    },

    touch,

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
