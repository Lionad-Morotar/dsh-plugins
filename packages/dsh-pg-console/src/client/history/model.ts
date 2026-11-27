/**
 * The history panel's pure decisions.
 *
 * The loadability rule is the one that matters most, and it is deliberately one
 * function used by the panel, the tests and (later) any other affordance:
 *
 * - a `data-write` batch is audit-only, always. Its text is a parameterised
 *   statement with `$n` placeholders and the values were never stored, so
 *   "load and run" could only produce a missing-parameter error. Redoing a write
 *   goes through the review path, not through history.
 * - anything else loads when its text is complete: `parameterized` submissions
 *   cannot run alone and keep no load affordance at all (the alternative — show
 *   a load button that explains it cannot run — was considered and rejected in
 *   the design ticket).
 */
import type { HistoryItem, HistorySource, HistoryStatus } from "../../shared.ts";
import type { CopyKey } from "../copy.ts";

/**
 * Whether one entry may be loaded into the composer.
 * @param item - the stored entry.
 * @returns true when the text can run on its own.
 */
export function loadable(item: HistoryItem): boolean {
  return item.source !== "data-write" && item.parameterized !== true;
}

/** How many statements one entry ran; an absent count reads as one. */
export function statementsOf(item: HistoryItem): number {
  return item.statementCount ?? 1;
}

/**
 * The wall-clock time of one entry, in the reader's own zone.
 *
 * Rendered as a fixed `HH:MM:SS` rather than a locale string because history
 * rows are scanned, not read: a stable column is what makes scanning possible.
 * @param startedAt - epoch milliseconds.
 * @returns the time, zero-padded.
 */
export function timeOf(startedAt: number): string {
  const at = new Date(startedAt);
  const pad = (value: number): string => String(value).padStart(2, "0");
  return `${pad(at.getHours())}:${pad(at.getMinutes())}:${pad(at.getSeconds())}`;
}

/** The label key for one source. */
export const SOURCE_LABEL: Record<HistorySource, CopyKey> = {
  repl: "pg-console.historySourceRepl",
  editor: "pg-console.historySourceEditor",
  "data-read": "pg-console.historySourceDataRead",
  "data-write": "pg-console.historySourceDataWrite",
  perf: "pg-console.historySourcePerf",
};

/** The label key for one status. */
export const STATUS_LABEL: Record<HistoryStatus, CopyKey> = {
  ok: "pg-console.historyStatusOk",
  error: "pg-console.historyStatusError",
  canceled: "pg-console.historyStatusCanceled",
};
