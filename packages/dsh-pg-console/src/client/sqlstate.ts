/**
 * SQLSTATE → UI state, the client-owned half of the error contract.
 *
 * Ticket 11 pinned a closed set: nineteen named states plus `generic`, which
 * catches every code the table does not list — including codes a future server
 * invents — so nothing is ever swallowed. The mapping is deliberately a pure
 * function over the envelope: the renderer decides what to show, this decides
 * which sentence applies.
 *
 * Two classifications are not a plain code lookup:
 *
 * - `57014` covers both a user cancel and a statement timeout on the wire. The
 *   gateway's cancel ledger is the primary discriminator; this slice has no
 *   ledger yet (cancellation lands with the next one), so the server message is
 *   the fallback, and an unreadable message lands on `canceled` with the text
 *   shown verbatim rather than guessing.
 * - A gateway rejection with `code: "read-only-guard"` is the same reader-facing
 *   state as a server `25006`, because both mean "this entry will not write".
 */
import type { DomainErrorResponse } from "../shared.ts";

/** The nineteen named states plus the catch-all. */
export type SqlStateUi =
  | "syntax"
  | "undefined-object"
  | "permission"
  | "read-only-guard"
  | "constraint"
  | "value"
  | "transaction-conflict"
  | "transaction-aborted"
  | "canceled"
  | "timeout"
  | "lock-timeout"
  | "connection-lost"
  | "credential"
  | "server-resource"
  | "session-reclaimed"
  | "object-state"
  | "feature-unsupported"
  | "routine"
  | "internal"
  | "generic";

/** Every state, in ticket order; the renderer switches over this exhaustively. */
export const SQL_STATE_UI: readonly SqlStateUi[] = [
  "syntax",
  "undefined-object",
  "permission",
  "read-only-guard",
  "constraint",
  "value",
  "transaction-conflict",
  "transaction-aborted",
  "canceled",
  "timeout",
  "lock-timeout",
  "connection-lost",
  "credential",
  "server-resource",
  "session-reclaimed",
  "object-state",
  "feature-unsupported",
  "routine",
  "internal",
  "generic",
];

/** Exact code → state, transcribed from ticket 11's table. */
const EXACT: Readonly<Record<string, SqlStateUi>> = {
  // syntax
  "42601": "syntax",
  "42602": "syntax",
  "42622": "syntax",
  "42939": "syntax",
  "42611": "syntax",
  "42803": "syntax",
  "42P19": "syntax",
  "42P20": "syntax",
  "42809": "syntax",
  "42702": "syntax",
  "42725": "syntax",
  "42P08": "syntax",
  "42P09": "syntax",
  "20000": "syntax",
  "21000": "syntax",
  "26000": "syntax",
  "24000": "syntax",
  "34000": "syntax",
  "42000": "syntax",
  "42P10": "syntax",
  "42P11": "syntax",
  "42P12": "syntax",
  "42P13": "syntax",
  "42P14": "syntax",
  "42P15": "syntax",
  "42P16": "syntax",
  "42P17": "syntax",
  // undefined-object
  "42P01": "undefined-object",
  "42703": "undefined-object",
  "42704": "undefined-object",
  "42883": "undefined-object",
  "42P02": "undefined-object",
  "3F000": "undefined-object",
  "3D000": "undefined-object",
  // permission
  "42501": "permission",
  "0L000": "permission",
  "0LP01": "permission",
  "0P000": "permission",
  // read-only guard
  "25006": "read-only-guard",
  // constraint
  "23000": "constraint",
  "23001": "constraint",
  "23502": "constraint",
  "23503": "constraint",
  "23505": "constraint",
  "23514": "constraint",
  "23P01": "constraint",
  "44000": "constraint",
  "27000": "constraint",
  "40002": "constraint",
  // value
  "42846": "value",
  "42804": "value",
  "42P18": "value",
  "42P21": "value",
  "42P22": "value",
  "428C9": "value",
  "42830": "value",
  "22P02": "value",
  "22003": "value",
  "22007": "value",
  "22008": "value",
  "22015": "value",
  "22012": "value",
  "22001": "value",
  "22032": "value",
  "22018": "value",
  "22023": "value",
  "22004": "value",
  "2200G": "value",
  // transaction conflict
  "40001": "transaction-conflict",
  "40P01": "transaction-conflict",
  // transaction aborted
  "25P02": "transaction-aborted",
  "25P01": "transaction-aborted",
  "25000": "transaction-aborted",
  "25001": "transaction-aborted",
  "25002": "transaction-aborted",
  "25003": "transaction-aborted",
  "25004": "transaction-aborted",
  "25005": "transaction-aborted",
  "25007": "transaction-aborted",
  "25008": "transaction-aborted",
  "2D000": "transaction-aborted",
  "3B000": "transaction-aborted",
  "3B001": "transaction-aborted",
  // lock timeout
  "55P03": "lock-timeout",
  // connection lost
  "57P01": "connection-lost",
  "57P02": "connection-lost",
  "57P03": "connection-lost",
  "57P04": "connection-lost",
  "40003": "connection-lost",
  // credential
  "28P01": "credential",
  "28000": "credential",
  // server resource
  "53000": "server-resource",
  "53100": "server-resource",
  "53200": "server-resource",
  "53300": "server-resource",
  "53400": "server-resource",
  "54000": "server-resource",
  "54001": "server-resource",
  "54011": "server-resource",
  "54023": "server-resource",
  // session reclaimed
  "25P03": "session-reclaimed",
  "57P05": "session-reclaimed",
  // object state
  "55000": "object-state",
  "55006": "object-state",
  "55P02": "object-state",
  "55P04": "object-state",
  "2BP01": "object-state",
  "2B000": "object-state",
  "42701": "object-state",
  "42P03": "object-state",
  "42P04": "object-state",
  "42723": "object-state",
  "42P05": "object-state",
  "42P06": "object-state",
  "42P07": "object-state",
  "42712": "object-state",
  "42710": "object-state",
  // feature unsupported
  "0A000": "feature-unsupported",
  "0B000": "feature-unsupported",
  "0F000": "feature-unsupported",
  "0F001": "feature-unsupported",
  "0Z000": "feature-unsupported",
  "0Z002": "feature-unsupported",
  "72000": "feature-unsupported",
  "2F002": "feature-unsupported",
  "2F003": "feature-unsupported",
  "2F004": "feature-unsupported",
  "38001": "feature-unsupported",
  "38002": "feature-unsupported",
  "38003": "feature-unsupported",
  "38004": "feature-unsupported",
  // routine
  P0000: "routine",
  P0001: "routine",
  P0002: "routine",
  P0003: "routine",
  P0004: "routine",
  "09000": "routine",
  "2F000": "routine",
  "2F005": "routine",
  "38000": "routine",
  "39000": "routine",
  "39001": "routine",
  "39004": "routine",
  "39P01": "routine",
  "39P02": "routine",
  "39P03": "routine",
  // internal
  XX000: "internal",
  XX001: "internal",
  XX002: "internal",
  "58000": "internal",
  "58030": "internal",
  "58P01": "internal",
  "58P02": "internal",
  F0000: "internal",
  F0001: "internal",
};

/**
 * Class-wide rules for codes the table does not enumerate.
 *
 * `22` is data-exception ("value") and `08` is connection-exception; `HV`
 * covers foreign-data wrappers, which this console cannot support at all. Any
 * other `42` code falls back to `syntax`, which is ticket 11's "42000 class
 * fallback": a class-42 code the table missed is still the reader's SQL.
 * @param sqlState - the five-character code.
 * @returns the state, or undefined when no class rule matches.
 */
function byClass(sqlState: string): SqlStateUi | undefined {
  if (sqlState.startsWith("22")) return "value";
  if (sqlState.startsWith("08")) return "connection-lost";
  if (sqlState.startsWith("HV")) return "feature-unsupported";
  if (sqlState.startsWith("42")) return "syntax";
  return undefined;
}

/** What the mapper needs from one error envelope. */
export interface ErrorFacts {
  readonly sqlState?: string;
  readonly message?: string;
  /** The gateway's cancel ledger mark; the primary 57014 discriminator. */
  readonly canceled?: boolean;
}

/**
 * Classify one error envelope into its UI state.
 *
 * Gateway rejections carry no SQLSTATE; the two that map onto a named state are
 * `read-only-guard` (same reader-facing meaning as 25006) and `credential`
 * (the overview's own credential state). Everything else gateway-level stays
 * `generic` so its code and message are shown verbatim.
 * @param error - the domain error's inner envelope.
 * @returns the UI state.
 */
export function uiStateOf(error: DomainErrorResponse["error"]): SqlStateUi {
  if (error.kind === "gateway") {
    if (error.code === "read-only-guard") return "read-only-guard";
    if (error.code === "connect-failed" || error.code === "driver-unavailable") return "connection-lost";
    return "generic";
  }
  const sqlState = error.sqlState;
  if (sqlState === undefined) return "generic";
  if (sqlState === "57014") {
    // The gateway's ledger is the fact it owns: a reader-issued cancel is a
    // cancel regardless of the wording the server chose. Without a mark, the
    // message disambiguates; anything unreadable lands on `canceled` with the
    // text shown as-is (the more common cause).
    if (error.canceled === true) return "canceled";
    const message = error.message.toLowerCase();
    if (message.includes("statement timeout")) return "timeout";
    if (message.includes("lock timeout")) return "lock-timeout";
    return "canceled";
  }
  return EXACT[sqlState] ?? byClass(sqlState) ?? "generic";
}
