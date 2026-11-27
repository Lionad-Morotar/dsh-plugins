/**
 * Settlement writes history (ticket 09 §7, ticket 11 F group).
 *
 * The gateway is the only party that knows duration, SQLSTATE, rowCount and
 * truncation at settlement time, so the record is written here rather than by
 * the client — and it must carry those facts for success, failure and cancel
 * alike. The assertions also pin what must NOT be stored: no rows, no parameter
 * values, and no record at all for a request refused before it ran.
 */
import { describe, expect, it } from "vitest";

import type { ExecuteFailure } from "../src/shared.ts";
import type { HistorySettlement } from "../src/host/history.ts";
import { harness, intFields, request } from "./support/execute-harness.ts";

const okScript = { extended: () => ({ rows: [[1], [2]], fields: intFields, command: "SELECT 2" }) };

describe("history settlement", () => {
  it("records a successful repl execution and returns its id", async () => {
    const history: HistorySettlement[] = [];
    const test = harness(okScript, { history });
    const answer = await test.service.execute(request({ sql: "SELECT n FROM t", source: "repl" }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.body.historyId).toBe("h-1");

    expect(history).toHaveLength(1);
    expect(history[0]).toMatchObject({
      entryId: "entry-1",
      dshSessionId: "session-a",
      sql: "SELECT n FROM t",
      source: "repl",
      status: "ok",
      rowCount: 2,
    });
    expect(history[0]?.statementCount).toBeUndefined();
    expect(history[0]?.parameterized).toBeUndefined();
    expect(history[0]?.durationMs).toBeGreaterThanOrEqual(0);
  });

  it("marks a parameterised submission as not loadable", async () => {
    const history: HistorySettlement[] = [];
    const test = harness(okScript, { history });
    await test.service.execute(request({ sql: "SELECT $1::int", params: [7], source: "editor" }));
    expect(history[0]).toMatchObject({ parameterized: true, source: "editor" });
  });

  it("treats an empty parameter array as complete text", async () => {
    const history: HistorySettlement[] = [];
    const test = harness(okScript, { history });
    await test.service.execute(request({ sql: "SELECT 1", params: [] }));
    expect(history[0]?.parameterized).toBeUndefined();
  });

  it("carries the statement count of a multi-statement batch", async () => {
    const history: HistorySettlement[] = [];
    const multi = {
      extended: () => Object.assign(new Error("cannot insert multiple commands into a prepared statement"), { code: "42601" }),
      simple: () => [
        { command: "SELECT 1", rowCount: 1, fields: intFields, rows: [[1]] },
        { command: "SELECT 1", rowCount: 1, fields: intFields, rows: [[2]] },
        { command: "SELECT 1", rowCount: 1, fields: intFields, rows: [[3]] },
      ],
    };
    const test = harness(multi, { history });
    const answer = await test.service.execute(request({ sql: "SELECT 1; SELECT 2; SELECT 3" }));
    expect(answer.ok).toBe(true);
    expect(history[0]).toMatchObject({ status: "ok", statementCount: 3, rowCount: 3 });
  });

  it("records a mid-batch failure with its SQLSTATE and the count that ran", async () => {
    const history: HistorySettlement[] = [];
    const failing = {
      extended: () => Object.assign(new Error("cannot insert multiple commands into a prepared statement"), { code: "42601" }),
      simple: () => Object.assign(new Error('relation "gone" does not exist'), { code: "42P01", severity: "ERROR" }),
      partial: () => [
        { command: "SELECT 1", rowCount: 1, fields: intFields, rows: [[1]] },
        { command: "SELECT 1", rowCount: 1, fields: intFields, rows: [[2]] },
      ],
    };
    const test = harness(failing, { history });
    const answer = await test.service.execute(request({ sql: "SELECT 1; SELECT 2; SELECT * FROM gone" }));
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    const failure = answer.body as ExecuteFailure;
    expect(failure.historyId).toBe("h-1");
    expect(history[0]).toMatchObject({
      status: "error",
      sqlState: "42P01",
      errorMessage: 'relation "gone" does not exist',
      statementCount: 2,
      rowCount: 2,
    });
  });

  it("records zero statements when a batch fails before its first result", async () => {
    // The Parse refusal is what tells the gateway the submission was more than
    // one statement; the simple retry then failed immediately, so the honest
    // count is zero, not "absent" (which the panel reads as one).
    const history: HistorySettlement[] = [];
    const failing = {
      extended: () => Object.assign(new Error("cannot insert multiple commands into a prepared statement"), { code: "42601" }),
      simple: () => Object.assign(new Error('relation "gone" does not exist'), { code: "42P01" }),
      partial: () => [],
    };
    const test = harness(failing, { history });
    const answer = await test.service.execute(request({ sql: "SELECT * FROM gone; SELECT 2" }));
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect((answer.body as ExecuteFailure).historyId).toBe("h-1");
    expect(history[0]).toMatchObject({ status: "error", sqlState: "42P01", statementCount: 0 });
    expect(history[0]?.rowCount).toBeUndefined();
  });

  it("records zero statements for a multi-statement attempt refused inside a user transaction", async () => {
    const history: HistorySettlement[] = [];
    const scripted = {
      extended: (sql: string) =>
        sql === "BEGIN"
          ? { rows: [], fields: [] }
          : Object.assign(new Error("cannot insert multiple commands into a prepared statement"), { code: "42601" }),
    };
    const test = harness(scripted, { history });
    const opened = await test.service.execute(request({ sql: "BEGIN" }));
    expect(opened.ok).toBe(true);
    const answer = await test.service.execute(request({ executionId: "exec-2", sql: "SELECT 1; SELECT 2" }));
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect((answer.body as ExecuteFailure).error).toMatchObject({ kind: "pg", sqlState: "25P02" });
    expect(history.at(-1)).toMatchObject({ status: "error", sqlState: "25P02", statementCount: 0 });
  });

  it("records a reader cancel as canceled, and a timeout as an error", async () => {
    const canceled: HistorySettlement[] = [];
    const first = harness({ extended: () => "pending" }, { history: canceled });
    const running = first.service.execute(request({ sql: "SELECT pg_sleep(10)" }));
    await new Promise(resolve => setTimeout(resolve, 0));
    await first.service.cancel({ executionId: "exec-1" });
    first.settlePending({ error: Object.assign(new Error("canceling statement due to user request"), { code: "57014" }) });
    await running;
    expect(canceled[0]).toMatchObject({ status: "canceled", sqlState: "57014" });

    const timedOut: HistorySettlement[] = [];
    const second = harness(
      { extended: () => Object.assign(new Error("canceling statement due to statement timeout"), { code: "57014" }) },
      { history: timedOut },
    );
    await second.service.execute(request());
    expect(timedOut[0]).toMatchObject({ status: "error", sqlState: "57014" });
  });

  it("marks a result set whose cells were truncated", async () => {
    const history: HistorySettlement[] = [];
    const test = harness(
      { extended: () => ({ rows: [["x".repeat(5000)]], fields: [{ name: "v", dataTypeID: 25, type: { name: "text" } }] }) },
      { history, cellByteLimit: 64 },
    );
    await test.service.execute(request());
    expect(history[0]?.resultTruncated).toBe(true);
  });

  it("records data-read executions, which is how the grid's reads reach history", async () => {
    const history: HistorySettlement[] = [];
    const test = harness(okScript, { history });
    await test.service.execute(request({ source: "data-read", sql: "SELECT * FROM grid_page" }));
    expect(history[0]).toMatchObject({ source: "data-read", status: "ok" });
  });

  it("does not record a request refused before it ran", async () => {
    const history: HistorySettlement[] = [];
    const guarded = harness(okScript, { history, readOnly: true });
    const refusal = await guarded.service.execute(request({ sql: "SET default_transaction_read_only = off" }));
    expect(refusal.ok).toBe(false);
    expect(history).toHaveLength(0);

    const degraded = harness(okScript, {
      history,
      degradedFailedGuc: { name: "role", message: "role does not exist" },
    });
    const blocked = await degraded.service.execute(request({ sql: "SELECT 1" }));
    expect(blocked.ok).toBe(false);
    expect(history).toHaveLength(0);
  });

  it("settles the execution even when the history writer throws", async () => {
    const history: HistorySettlement[] = [];
    const test = harness(okScript, { history, historyFails: true });
    const answer = await test.service.execute(request());
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    // No id when nothing was stored — the client shows the result either way.
    expect(answer.body.historyId).toBeUndefined();
    expect(history).toHaveLength(0);
  });
});
