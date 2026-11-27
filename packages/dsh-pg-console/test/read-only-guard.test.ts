/**
 * The read-only statement guard.
 *
 * Ticket 11 pins six statement shapes plus RESET ALL, and pins the guard's
 * nature too: a conservative scan, not a parser. These cases therefore cover
 * both directions — every pinned shape is refused even inside a multi-statement
 * paste, and the same words inside a string, a comment or a dollar-quoted body
 * are not refused.
 */
import { describe, expect, it } from "vitest";

import { maskSqlLiterals, readOnlyGuard } from "../src/host/guard.ts";

describe("read-only guard", () => {
  const refused: readonly (readonly [string, string])[] = [
    ["SET default_transaction_read_only = off", "default_transaction_read_only"],
    ["set default_transaction_read_only=off", "default_transaction_read_only"],
    ['SET "default_transaction_read_only" = off', "default_transaction_read_only"],
    ['RESET "default_transaction_read_only"', "default_transaction_read_only"],
    ["RESET default_transaction_read_only", "default_transaction_read_only"],
    ["SET SESSION default_transaction_read_only TO off", "default_transaction_read_only"],
    ["SET transaction_read_only = off", "transaction_read_only"],
    ['SET "transaction_read_only" = off', "transaction_read_only"],
    ["SET SESSION transaction_read_only TO on", "transaction_read_only"],
    ["SET SESSION CHARACTERISTICS AS TRANSACTION READ WRITE", "session_characteristics_read_write"],
    ["SET TRANSACTION READ WRITE", "set_transaction_read_write"],
    ["SET LOCAL TRANSACTION READ WRITE", "set_transaction_read_write"],
    ["BEGIN READ WRITE", "begin_read_write"],
    ["START TRANSACTION READ WRITE", "begin_read_write"],
    ["BEGIN ISOLATION LEVEL SERIALIZABLE READ WRITE", "begin_read_write"],
    ["RESET ALL", "reset_all"],
    ["SET default_transaction_read_only = off; DELETE FROM t", "default_transaction_read_only"],
    ["BEGIN READ WRITE; DELETE FROM t", "begin_read_write"],
  ];

  for (const [sql, form] of refused) {
    it(`refuses ${sql}`, () => {
      expect(readOnlyGuard(sql)).toMatchObject({ form });
    });
  }

  const allowed: readonly string[] = [
    "SELECT 1",
    "SET search_path = public",
    "RESET search_path",
    "SET statement_timeout = '5s'",
    "SELECT 'SET default_transaction_read_only = off' AS text",
    "SELECT 1 -- SET default_transaction_read_only = off",
    "/* RESET ALL */ SELECT 1",
    "SELECT $$ SET default_transaction_read_only = off $$",
    "SELECT $tag$ BEGIN READ WRITE $tag$",
    "SELECT \"SET TRANSACTION READ WRITE\" FROM t",
    "SELECT 'SET \"default_transaction_read_only\" = off' AS text",
    "SELECT $1",
  ];

  for (const sql of allowed) {
    it(`allows ${sql}`, () => {
      expect(readOnlyGuard(sql)).toBeUndefined();
    });
  }

  it("keeps the original length when masking, so positions and newlines survive", () => {
    const sql = "SELECT 'x'\n-- comment\n/* nested /* block */ ok */ 1";
    const masked = maskSqlLiterals(sql);
    expect(masked).toHaveLength(sql.length);
    expect(masked.split("\n")).toHaveLength(sql.split("\n").length);
    expect(masked).not.toContain("comment");
    expect(masked).toContain("1");
  });

  it("does not treat a $1 placeholder as the start of a dollar quote", () => {
    expect(maskSqlLiterals("SELECT $1 AS n")).toBe("SELECT $1 AS n");
  });
});
