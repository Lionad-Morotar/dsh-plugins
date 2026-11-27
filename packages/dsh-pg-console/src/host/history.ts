/**
 * Query history: the recorder the execution engine settles into, and the three
 * endpoints the panel reads.
 *
 * Two properties of the record shape drive everything here:
 *
 * - **Text plus metadata, never results or parameter values.** Rows are a stale
 *   snapshot of data that may already have changed, and parameter values are
 *   row-level data that is both large and sensitive. Recall needs the shape of
 *   the statement; a re-run is the reader's explicit act.
 * - **Bounded per entry.** Five hundred items and one MiB, oldest evicted
 *   first. The two budgets protect different things (recall depth and storage),
 *   and which one binds first depends on how large the statements are.
 *
 * Writes are serialised per entry. The host is one process but two DSH sessions
 * can settle against the same connection entry at once, and the store's
 * read-modify-write is two calls: without a per-entry chain the later writer
 * would silently drop the earlier record.
 */
import { randomUUID } from "node:crypto";

import type {
  DomainErrorResponse,
  HistoryClearResponse,
  HistoryDeleteResponse,
  HistoryItem,
  HistoryQuery,
  HistoryResponse,
  HistorySource,
  HistoryStatus,
} from "../shared.ts";
import {
  HISTORY_ERROR_MAX_BYTES,
  HISTORY_MAX_BYTES,
  HISTORY_MAX_ITEMS,
  HISTORY_MAX_PAGE_SIZE,
  HISTORY_PAGE_SIZE,
  HISTORY_SQL_MAX_BYTES,
} from "../shared.ts";
import type { HistoryRecord, RegistryStore } from "./storage.ts";

/**
 * One settled submission, as the engine hands it over.
 *
 * Everything except the text and the outcome is optional: a single-statement
 * success has no SQLSTATE and no statement count, and the fields are omitted
 * rather than filled with zeros so the stored record says what is known.
 */
export interface HistorySettlement {
  readonly entryId: string;
  /** The DSH session that submitted it; only used to resolve the workspace. */
  readonly dshSessionId: string;
  readonly sql: string;
  readonly source: HistorySource;
  readonly status: HistoryStatus;
  /** Epoch milliseconds when the submission started. */
  readonly startedAt: number;
  readonly durationMs: number;
  readonly statementCount?: number;
  readonly sqlState?: string;
  readonly errorMessage?: string;
  readonly rowCount?: number;
  readonly resultTruncated?: boolean;
  readonly parameterized?: boolean;
}

/** What the execution engine needs from the history half. */
export interface HistorySink {
  /**
   * Store one settlement.
   *
   * Best effort by contract: a store that cannot write answers "no id" and the
   * execution still settles (ticket 09 §8 — a bad record must never be fatal).
   * @param settlement - the facts.
   * @returns the stored item's id, or undefined when nothing was stored.
   */
  record(settlement: HistorySettlement): Promise<string | undefined>;
}

/** The F group: read, delete one, clear one entry. */
export interface HistoryService extends HistorySink {
  read(query: HistoryQuery): Promise<HistoryResponse | DomainErrorResponse>;
  delete(request: { readonly entryId: string; readonly id: string }): Promise<HistoryDeleteResponse | DomainErrorResponse>;
  clear(entryId: string): Promise<HistoryClearResponse | DomainErrorResponse>;
}

/**
 * Cut one string to a UTF-8 byte budget at a code-point boundary.
 *
 * JavaScript strings are UTF-16, so a byte-wise slice can land inside a
 * surrogate pair and leave a replacement character in the stored text; walking
 * code points is what keeps the stored prefix a real string. Unterminated
 * surrogate pairs (possible in hand-built strings) count as three bytes, which
 * is what `Buffer.byteLength` reports for them.
 * @param text - the string to cut.
 * @param maxBytes - the budget, in UTF-8 bytes.
 * @returns `{text, originalBytes}` when it was cut, undefined when it fit.
 */
export function truncateUtf8(text: string, maxBytes: number): { readonly text: string; readonly originalBytes: number } | undefined {
  const originalBytes = Buffer.byteLength(text, "utf8");
  if (originalBytes <= maxBytes) return undefined;
  let used = 0;
  let end = 0;
  for (const character of text) {
    const size = Buffer.byteLength(character, "utf8");
    if (used + size > maxBytes) break;
    used += size;
    end += character.length;
  }
  return { text: text.slice(0, end), originalBytes };
}

function refuse(code: "entry-not-found" | "history-not-found", message: string): DomainErrorResponse {
  return { ok: false, error: { kind: "gateway", code, message } };
}

/** The serialised size of one record, the number the byte budget is about. */
function recordBytes(record: HistoryRecord): number {
  return Buffer.byteLength(JSON.stringify(record), "utf8");
}

/**
 * Enforce both budgets in place, oldest first.
 *
 * The count cap runs first because it is the cheap one; the byte cap then walks
 * from the tail, re-measuring after each eviction. One item always survives
 * even in a hypothetical future where a single item exceeds the budget: an
 * empty history would be a worse outcome than a slightly over-budget record.
 */
function enforceBudgets(record: HistoryRecord): HistoryRecord {
  const items = [...record.items];
  while (items.length > HISTORY_MAX_ITEMS) items.pop();
  while (items.length > 1 && recordBytes({ version: 1, items }) > HISTORY_MAX_BYTES) items.pop();
  return { version: 1, items };
}

/**
 * Build the history service.
 * @param options - the store, the entry check, the workspace resolver and seams.
 * @returns the service.
 */
export function createHistoryService(options: {
  readonly store: RegistryStore;
  /** Whether the connection entry still exists (the cascade's authority). */
  readonly entryExists: (entryId: string) => Promise<boolean>;
  /** The session's workspace realpath, for provenance only. */
  readonly resolveWorkspace?: (dshSessionId: string) => Promise<string | undefined>;
  readonly newId?: () => string;
}): HistoryService {
  const { store } = options;
  const newId = options.newId ?? ((): string => randomUUID());
  const queues = new Map<string, Promise<void>>();

  /**
   * Run one record mutation with exclusive access to its entry.
   *
   * The stored tail never rejects: a failed mutation must not wedge the queue
   * for the next settlement.
   */
  const serialise = <Result>(entryId: string, action: () => Promise<Result>): Promise<Result> => {
    const previous = queues.get(entryId) ?? Promise.resolve();
    const run = previous.then(action, action);
    queues.set(
      entryId,
      run.then(
        () => undefined,
        () => undefined,
      ),
    );
    return run;
  };

  const itemOf = (settlement: HistorySettlement, workspace: string | undefined): HistoryItem => {
    const sql = truncateUtf8(settlement.sql, HISTORY_SQL_MAX_BYTES);
    const message = settlement.errorMessage === undefined ? undefined : truncateUtf8(settlement.errorMessage, HISTORY_ERROR_MAX_BYTES);
    return {
      id: newId(),
      startedAt: settlement.startedAt,
      durationMs: Math.max(0, Math.round(settlement.durationMs)),
      sql: sql?.text ?? settlement.sql,
      source: settlement.source,
      status: settlement.status,
      ...(settlement.sqlState === undefined ? {} : { sqlState: settlement.sqlState }),
      ...(settlement.errorMessage === undefined ? {} : { errorMessage: message?.text ?? settlement.errorMessage }),
      ...(settlement.rowCount === undefined ? {} : { rowCount: settlement.rowCount }),
      ...(settlement.resultTruncated === true ? { resultTruncated: true } : {}),
      ...(settlement.parameterized === true ? { parameterized: true } : {}),
      ...(workspace === undefined ? {} : { workspace }),
      ...(sql === undefined ? {} : { sqlTruncated: { originalBytes: sql.originalBytes } }),
      // The writer decides whether the count is known: a single statement
      // passes nothing (absence reads as one), while a batch that failed
      // before its first result passes zero — that zero is the honest answer
      // and must survive to the panel.
      ...(settlement.statementCount === undefined ? {} : { statementCount: settlement.statementCount }),
    };
  };

  return {
    async record(settlement) {
      try {
        const workspace = await options.resolveWorkspace?.(settlement.dshSessionId).catch(() => undefined);
        const item = itemOf(settlement, workspace);
        let stored = false;
        await serialise(settlement.entryId, async () => {
          // A settlement can land after the entry's cascade already finished.
          // The check runs inside the entry's queue, so a delete that completed
          // first wins instead of being undone by a record that no one can read
          // (the domain-open sweep remains the backstop for the narrow race
          // where the delete lands between this check and the write).
          if (!(await options.entryExists(settlement.entryId))) return;
          const record = (await store.loadHistory(settlement.entryId)) ?? { version: 1, items: [] };
          await store.putHistory(settlement.entryId, enforceBudgets({ version: 1, items: [item, ...record.items] }));
          stored = true;
        });
        return stored ? item.id : undefined;
      } catch {
        // A history write that cannot land is a missing recall, not a failed
        // execution: the answer is "no id" and the panel simply has no link.
        return undefined;
      }
    },

    async read(query) {
      if (!(await options.entryExists(query.entryId))) {
        return refuse("entry-not-found", `no entry ${query.entryId}`);
      }
      const record = await store.loadHistory(query.entryId);
      const items = record?.items ?? [];
      const size = Math.min(query.limit ?? HISTORY_PAGE_SIZE, HISTORY_MAX_PAGE_SIZE);
      let start = 0;
      if (query.before !== undefined) {
        const index = items.findIndex(item => item.id === query.before);
        if (index < 0) {
          // The cursor was evicted or deleted between two pages. Restarting from
          // the newest page would repeat rows; claiming there is nothing older
          // would be false. An empty page with the true total is both honest and
          // recoverable (the reader reopens the panel).
          return { ok: true, items: [], total: items.length, hasMore: false, storage: store.tier };
        }
        start = index + 1;
      }
      const page = items.slice(start, start + size);
      return {
        ok: true,
        items: page,
        total: items.length,
        hasMore: start + page.length < items.length,
        storage: store.tier,
      };
    },

    async delete(request) {
      return await serialise(request.entryId, async () => {
        const record = await store.loadHistory(request.entryId);
        const index = record?.items.findIndex(item => item.id === request.id) ?? -1;
        if (record === undefined || index < 0) {
          return refuse("history-not-found", `no history item ${request.id} on entry ${request.entryId}`);
        }
        const items = record.items.filter(item => item.id !== request.id);
        if (items.length === 0) await store.deleteHistory(request.entryId);
        else await store.putHistory(request.entryId, { version: 1, items });
        return { ok: true };
      });
    },

    async clear(entryId) {
      if (!(await options.entryExists(entryId))) {
        return refuse("entry-not-found", `no entry ${entryId}`);
      }
      return await serialise(entryId, async () => {
        const record = await store.loadHistory(entryId);
        const deleted = record?.items.length ?? 0;
        if (deleted > 0) await store.deleteHistory(entryId);
        return { ok: true, deleted };
      });
    },
  };
}
