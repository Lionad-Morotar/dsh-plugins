/**
 * Multi-statement simple fallback that stops mid-batch (ticket 11's
 * `前序结果照常返回`, D group).
 *
 * The statements before the failing one already answered; PostgreSQL rolls the
 * implicit transaction back but the results exist. The engine reads them off
 * the query object's completed Results and puts them on the failure envelope.
 */
import { describe, expect, it } from "vitest";

import { harness, intFields, request } from "./support/execute-harness.ts";
import type { ExecuteFailure } from "../src/shared.ts";

const parseRefusal = (): Error => Object.assign(new Error("cannot insert multiple commands into a prepared statement"), { code: "42601" });

describe("simple multi-statement errors", () => {
  it("returns the results of the statements before the failure alongside the error", async () => {
    const failure = Object.assign(new Error("division by zero"), { code: "22012", severity: "ERROR" });
    const test = harness({
      extended: () => parseRefusal(),
      simple: () => failure,
      partial: () => [{ command: "SELECT", rowCount: 1, rows: [[1]], fields: intFields as never }],
    });
    const answer = await test.service.execute(request({ sql: "SELECT 1; SELECT 1/0; SELECT 3" }));
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    const body = answer.body as ExecuteFailure;
    expect(body.error).toMatchObject({ kind: "pg", sqlState: "22012" });
    expect(body.results).toHaveLength(1);
    expect(body.results?.[0]?.rows).toEqual([[1]]);
    expect(body.results?.[0]?.command).toBe("SELECT");
    expect(body.executionId).toBe("exec-1");
    expect(body.session?.transaction.status).toBe("I");
    // No cursor: the simple protocol cannot page, and the statements after the
    // failure did not run.
    const page = await test.service.fetch({ executionId: "exec-1" });
    expect(page.ok).toBe(false);
    if (page.ok) return;
    expect(page.body.error).toMatchObject({ kind: "gateway", code: "cursor-released" });
  });

  it("answers with the error alone when the first statement failed", async () => {
    const failure = Object.assign(new Error("relation does not exist"), { code: "42P01" });
    const test = harness({ extended: () => parseRefusal(), simple: () => failure, partial: () => [] });
    const answer = await test.service.execute(request({ sql: "SELECT * FROM nope; SELECT 2" }));
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    const body = answer.body as ExecuteFailure;
    expect(body.error).toMatchObject({ kind: "pg", sqlState: "42P01" });
    expect(body.results).toBeUndefined();
  });
});
