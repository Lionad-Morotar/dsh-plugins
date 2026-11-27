/**
 * The history writer.
 *
 * Ticket 09 makes the gateway the recorder: every user submission that reaches
 * a server leaves one record (text and metadata, never result rows or parameter
 * values), and the record is what the history panel later recalls. This slice
 * needs exactly one caller of that writer — the perf panel's EXPLAIN — so this
 * module implements the write path and its budgets, not the read/delete
 * endpoints or the panel (those belong to the history slice).
 *
 * The budgets are ticket 09's:
 *
 * - one SQL text keeps at most 32 KiB of UTF-8, with `sqlTruncated.originalBytes`
 *   recording what was cut (a half statement must never look complete);
 * - an error message keeps at most 2 KiB;
 * - one entry keeps at most 500 records and at most 1 MiB of JSON, dropping the
 *   oldest first. The two limits protect different things: the count bounds
 *   recall depth, the byte cap bounds a pathological pasted statement.
 *
 * Writes for one entry are serialized here, not just inside the store: the
 * operation is read-modify-write, and two concurrent records would otherwise
 * read the same ring and lose one.
 */
import { randomUUID } from "node:crypto";

import type { HistoryItemRecord, RegistryStore } from "./storage.ts";

/** The largest SQL text one record keeps, in UTF-8 bytes. */
export const HISTORY_SQL_MAX_BYTES = 32 * 1024;

/** The largest error message one record keeps, in UTF-8 bytes. */
export const HISTORY_ERROR_MAX_BYTES = 2 * 1024;

/** The most records one entry keeps. */
export const HISTORY_MAX_ITEMS = 500;

/** The most JSON one entry's ring may occupy. */
export const HISTORY_MAX_BYTES = 1024 * 1024;

/** One run, as a caller describes it before the budget rules apply. */
export interface HistoryRecordInput {
  readonly entryId: string;
  readonly startedAt: number;
  readonly durationMs: number;
  readonly sql: string;
  readonly source: HistoryItemRecord["source"];
  readonly status: HistoryItemRecord["status"];
  readonly statementCount?: number;
  readonly sqlState?: string;
  readonly errorMessage?: string;
  readonly rowCount?: number | null;
  readonly resultTruncated?: boolean;
  readonly parameterized?: boolean;
  readonly workspace?: string;
}

/** The write face the execution and perf surfaces use. */
export interface HistoryRecorderFace {
  /** Append one record and hand back what was stored (id and truncation flag included). */
  record(input: HistoryRecordInput): Promise<HistoryItemRecord>;
  /** Read one entry's ring newest-first; exposed for tests and the history slice. */
  read(entryId: string): Promise<readonly HistoryItemRecord[]>;
}

/**
 * Cut a string to a UTF-8 byte budget without splitting a code point.
 *
 * `Buffer.subarray` can land inside a multi-byte sequence; decoding that tail
 * yields U+FFFD, which is then trimmed. Re-encoding after the trim guarantees
 * the result really fits, because trimming only ever removes bytes.
 * @param text - the original text.
 * @param maxBytes - the budget.
 * @returns the text and whether anything was removed.
 */
export function truncateUtf8(text: string, maxBytes: number): { readonly text: string; readonly originalBytes: number; readonly truncated: boolean } {
  const originalBytes = Buffer.byteLength(text, "utf8");
  if (originalBytes <= maxBytes) return { text, originalBytes, truncated: false };
  let cut = Buffer.from(text, "utf8").subarray(0, maxBytes).toString("utf8");
  while (cut.length > 0 && cut.endsWith("�")) cut = cut.slice(0, -1);
  return { text: cut, originalBytes, truncated: true };
}

/** Serialize one entry's read-modify-write cycles. */
function createEntryQueue(): <Result>(entryId: string, operation: () => Promise<Result>) => Promise<Result> {
  const tails = new Map<string, Promise<void>>();
  return <Result>(entryId: string, operation: () => Promise<Result>): Promise<Result> => {
    const previous = tails.get(entryId) ?? Promise.resolve();
    const result = previous.then(operation);
    const tail = result.then(
      () => undefined,
      () => undefined,
    );
    tails.set(entryId, tail);
    void tail.finally(() => {
      if (tails.get(entryId) === tail) tails.delete(entryId);
    });
    return result;
  };
}

/** What the recorder needs from the host. */
export interface HistoryRecorderDeps {
  readonly store: RegistryStore;
  /** Id generator, injectable so a test can assert the id it wrote. */
  readonly newId?: () => string;
}

/**
 * Build the writer.
 * @param deps - the persistence tier and an id seam.
 * @returns the write face.
 */
export function createHistoryRecorder(deps: HistoryRecorderDeps): HistoryRecorderFace {
  const { store } = deps;
  const newId = deps.newId ?? ((): string => `hist-${randomUUID()}`);
  const enqueue = createEntryQueue();

  const read = async (entryId: string): Promise<readonly HistoryItemRecord[]> => {
    return (await store.loadHistory(entryId))?.items ?? [];
  };

  return {
    read,

    async record(input) {
      const sql = truncateUtf8(input.sql, HISTORY_SQL_MAX_BYTES);
      const errorMessage =
        input.errorMessage === undefined ? undefined : truncateUtf8(input.errorMessage, HISTORY_ERROR_MAX_BYTES).text;
      const item: HistoryItemRecord = {
        id: newId(),
        startedAt: input.startedAt,
        durationMs: Math.max(0, input.durationMs),
        sql: sql.text,
        ...(input.statementCount === undefined ? {} : { statementCount: input.statementCount }),
        source: input.source,
        status: input.status,
        ...(input.sqlState === undefined ? {} : { sqlState: input.sqlState }),
        ...(errorMessage === undefined ? {} : { errorMessage }),
        ...(input.rowCount === undefined ? {} : { rowCount: input.rowCount }),
        ...(input.resultTruncated === undefined ? {} : { resultTruncated: input.resultTruncated }),
        ...(input.parameterized === undefined ? {} : { parameterized: input.parameterized }),
        ...(input.workspace === undefined ? {} : { workspace: input.workspace }),
        ...(sql.truncated ? { sqlTruncated: { originalBytes: sql.originalBytes } } : {}),
      };

      await enqueue(input.entryId, async () => {
        const existing = (await store.loadHistory(input.entryId))?.items ?? [];
        const items = [item, ...existing];
        while (items.length > HISTORY_MAX_ITEMS) items.pop();
        while (items.length > 1 && Buffer.byteLength(JSON.stringify({ version: 1, items }), "utf8") > HISTORY_MAX_BYTES) {
          items.pop();
        }
        await store.putHistory(input.entryId, { version: 1, items });
      });

      return item;
    },
  };
}
