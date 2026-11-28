/**
 * The REPL's pure model: everything a renderer or a test can decide without a
 * React tree or a server.
 *
 * The REPL itself is thin on purpose. What it knows is: which entry the session
 * is bound to, what the reader typed, and what the last execution answered.
 * Everything derived from those three facts — the row tree, the sentence under
 * a result, the caret position of a syntax error — is a function here, so the
 * component test asserts the same values the browser shows.
 */
import type { ColumnDescriptor, ExecuteResponse, ResultSet, TransactionStatus } from "../../shared.ts";
import type { SqlStateUi } from "../sqlstate.ts";

/** One row position the renderer needs, as the inspector's row model takes it. */
export interface RenderColumn {
  readonly name: string;
  readonly dataType: string;
}

/**
 * Map a wire column descriptor onto the renderer's column shape.
 *
 * The renderer classifies a cell by its PostgreSQL type name; `oid`, `tableOid`
 * and `columnAttnum` are wire facts for the write path and DDL jumps, not
 * drawing inputs.
 * @param descriptor - the wire column.
 * @returns the render column.
 */
export function renderColumn(descriptor: ColumnDescriptor): RenderColumn {
  return { name: descriptor.name, dataType: descriptor.typeName };
}

/** A client-side execution id; the host registers it before executing (ticket 11). */
export function executionIdOf(): string {
  const source = globalThis.crypto as { randomUUID?: () => string } | undefined;
  if (typeof source?.randomUUID === "function") return source.randomUUID();
  return `exec-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** What a result set says about itself, in the reader's words. */
export interface ResultSummary {
  readonly rows: number;
  readonly columns: number;
  readonly command: string;
  readonly truncated: boolean;
}

/**
 * Summarise one result set.
 * @param result - the wire result set.
 * @returns the counts the sentence is built from.
 */
export function summarize(result: ResultSet): ResultSummary {
  return {
    rows: result.rows.length,
    columns: result.columns.length,
    command: result.command,
    truncated: result.truncated?.rows === true,
  };
}

/**
 * The transaction indicator as a short word.
 *
 * `I` is the quiet case and reads as idle; `T` and `E` are worth surfacing
 * because the REPL's next statement behaves differently inside them.
 * @param status - the server's indicator.
 * @returns the display word.
 */
export function transactionWord(status: TransactionStatus): string {
  if (status === "T") return "IN TRANSACTION";
  if (status === "E") return "TRANSACTION ABORTED";
  return "IDLE";
}

/** Where a syntax error points, in reader terms. */
export interface PositionInfo {
  /** 1-based line number. */
  readonly line: number;
  /** 1-based column within that line. */
  readonly column: number;
  /** The text of that line, for the marked snippet. */
  readonly snippet: string;
  /** 1-based character offset into the whole submitted text (the server's own units). */
  readonly offset: number;
}

/**
 * Turn the server's `position` (a 1-based character offset into the submitted
 * SQL) into a line/column pair plus the offending line's text.
 *
 * The offset can point one past the end (an unterminated statement), so it is
 * clamped rather than rejected: the marker should land at the end of what the
 * reader typed, not disappear.
 * @param sql - the submitted text.
 * @param position - the wire position field, as a string.
 * @returns the location, or undefined when there is no usable position.
 */
export function positionInfo(sql: string, position: string | undefined): PositionInfo | undefined {
  if (position === undefined) return undefined;
  const offset = Number(position);
  if (!Number.isInteger(offset) || offset < 1) return undefined;
  const bounded = Math.min(offset, sql.length + 1);
  const before = sql.slice(0, bounded - 1);
  const newlines = before.split("\n");
  const line = newlines.length;
  const column = (newlines[newlines.length - 1] ?? "").length + 1;
  const snippet = sql.split("\n")[line - 1] ?? "";
  return { line, column, snippet, offset: bounded };
}

/** The caret line drawn under a marked snippet. */
export function caretLine(info: PositionInfo): string {
  return `${" ".repeat(Math.max(0, info.column - 1))}^`;
}

/** What one execution's answer means for the panel. */
export type ReplOutcome =
  | { readonly kind: "ok"; readonly response: ExecuteResponse }
  | { readonly kind: "error"; readonly error: { readonly state: SqlStateUi; readonly envelope: unknown } };

/** The states whose next action is "fix the SQL", not "retry". */
const SQL_EDIT_STATES: readonly SqlStateUi[] = ["syntax", "undefined-object", "value", "constraint"];

/**
 * Whether a state's affordance is "retry the same text".
 * @param state - the UI state.
 * @returns true when retrying unchanged SQL can plausibly work.
 */
export function retryable(state: SqlStateUi): boolean {
  if (SQL_EDIT_STATES.includes(state)) return false;
  if (state === "read-only-guard" || state === "permission" || state === "credential") return false;
  if (state === "feature-unsupported" || state === "internal" || state === "routine") return false;
  return true;
}

/** Whether a state's affordance is "refresh the schema cache". */
export function suggestsSchemaRefresh(state: SqlStateUi): boolean {
  return state === "undefined-object";
}
