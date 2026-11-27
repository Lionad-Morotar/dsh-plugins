/**
 * The SQLSTATE → UI state table (ticket 11, closed 20 states).
 *
 * The assertions are key-set shaped: every state in the closed enumeration must
 * be reachable by at least one representative code, and every representative
 * must map exactly where the ticket says. A single-key spot check would let a
 * renamed or dropped state pass unnoticed.
 */
import { describe, expect, it } from "vitest";

import { SQL_STATE_UI, uiStateOf, type SqlStateUi } from "../src/client/sqlstate.ts";

/** One representative input per state, as the ticket's table reads. */
const REPRESENTATIVES: ReadonlyArray<readonly [SqlStateUi, Parameters<typeof uiStateOf>[0]]> = [
  ["syntax", { kind: "pg", message: "syntax error at or near", sqlState: "42601" }],
  ["undefined-object", { kind: "pg", message: "relation does not exist", sqlState: "42P01" }],
  ["permission", { kind: "pg", message: "permission denied", sqlState: "42501" }],
  ["read-only-guard", { kind: "pg", message: "cannot execute in a read-only transaction", sqlState: "25006" }],
  ["constraint", { kind: "pg", message: "duplicate key", sqlState: "23505" }],
  ["value", { kind: "pg", message: "invalid input syntax", sqlState: "22P02" }],
  ["transaction-conflict", { kind: "pg", message: "deadlock detected", sqlState: "40P01" }],
  ["transaction-aborted", { kind: "pg", message: "current transaction is aborted", sqlState: "25P02" }],
  ["canceled", { kind: "pg", message: "canceling statement due to user request", sqlState: "57014" }],
  ["timeout", { kind: "pg", message: "canceling statement due to statement timeout", sqlState: "57014" }],
  ["lock-timeout", { kind: "pg", message: "lock timeout", sqlState: "55P03" }],
  ["connection-lost", { kind: "pg", message: "connection reset", sqlState: "08006" }],
  ["credential", { kind: "pg", message: "password authentication failed", sqlState: "28P01" }],
  ["server-resource", { kind: "pg", message: "too many connections", sqlState: "53300" }],
  ["session-reclaimed", { kind: "pg", message: "terminating connection", sqlState: "57P05" }],
  ["object-state", { kind: "pg", message: "object in use", sqlState: "55006" }],
  ["feature-unsupported", { kind: "pg", message: "not supported", sqlState: "0A000" }],
  ["routine", { kind: "pg", message: "raise exception", sqlState: "P0001" }],
  ["internal", { kind: "pg", message: "internal error", sqlState: "XX000" }],
  ["generic", { kind: "gateway", code: "pool-exhausted", message: "pool is dry" }],
];

describe("the closed set", () => {
  it("has exactly the twenty states the ticket pins", () => {
    expect(SQL_STATE_UI).toHaveLength(20);
    expect(new Set(SQL_STATE_UI).size).toBe(20);
  });

  it("maps a representative input to every state", () => {
    const reached = REPRESENTATIVES.map(([expected, error]) => {
      const actual = uiStateOf(error);
      expect(actual, `expected ${expected}`).toBe(expected);
      return actual;
    });
    // Key-set shape: the representatives cover the enumeration exactly.
    expect([...reached].sort()).toEqual([...SQL_STATE_UI].sort());
  });
});

describe("classification edges", () => {
  it("separates a user cancel from a statement timeout on 57014 by message, defaulting to canceled", () => {
    expect(uiStateOf({ kind: "pg", message: "canceling statement due to statement timeout", sqlState: "57014" })).toBe("timeout");
    expect(uiStateOf({ kind: "pg", message: "canceling statement due to user request", sqlState: "57014" })).toBe("canceled");
    expect(uiStateOf({ kind: "pg", message: "some future wording", sqlState: "57014" })).toBe("canceled");
  });

  it("trusts the gateway's cancel ledger over the message text", () => {
    // A timeout message with the ledger's mark is still the reader's cancel;
    // the ledger is the fact the gateway owns.
    expect(uiStateOf({ kind: "pg", message: "canceling statement due to statement timeout", sqlState: "57014", canceled: true })).toBe("canceled");
    expect(uiStateOf({ kind: "pg", message: "canceling statement due to user request", sqlState: "57014", canceled: false })).toBe("canceled");
  });

  it("maps the gateway read-only guard onto the same reader state as 25006", () => {
    expect(uiStateOf({ kind: "gateway", code: "read-only-guard", message: "refused" })).toBe("read-only-guard");
  });

  it("treats a refused connection as connection-lost rather than generic", () => {
    expect(uiStateOf({ kind: "gateway", code: "connect-failed", message: "ECONNREFUSED" })).toBe("connection-lost");
    expect(uiStateOf({ kind: "gateway", code: "driver-unavailable", message: "no pg" })).toBe("connection-lost");
  });

  it("falls back by class for codes the table does not enumerate", () => {
    expect(uiStateOf({ kind: "pg", message: "future data exception", sqlState: "22Z99" })).toBe("value");
    expect(uiStateOf({ kind: "pg", message: "future class 42 code", sqlState: "42Z99" })).toBe("syntax");
    expect(uiStateOf({ kind: "pg", message: "future connection code", sqlState: "08Z99" })).toBe("connection-lost");
    expect(uiStateOf({ kind: "pg", message: "fdw", sqlState: "HV00R" })).toBe("feature-unsupported");
  });

  it("never swallows an unknown code: it lands on generic", () => {
    expect(uiStateOf({ kind: "pg", message: "brand new", sqlState: "ZZ999" })).toBe("generic");
    expect(uiStateOf({ kind: "pg", message: "no code at all" })).toBe("generic");
  });
});
