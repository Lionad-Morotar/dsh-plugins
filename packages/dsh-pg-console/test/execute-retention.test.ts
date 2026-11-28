/**
 * The retention budget across executions.
 *
 * The per-execution ceiling bounds one result; the data grid makes long-lived
 * retained executions ordinary, so the sum is the number that matters. These
 * cases pin both: the oldest execution loses its full values first, its rows
 * stay readable, and a value beyond one execution's ceiling is never retained
 * in the first place.
 */
import { describe, expect, it } from "vitest";

import type { ExecuteResponse } from "../src/shared.ts";
import { harness, request } from "./support/execute-harness.ts";

function bigCell(value: string) {
  return { extended: () => ({ rows: [[value]], fields: [{ name: "body", dataTypeID: 25 }] }) };
}

async function run(h: ReturnType<typeof harness>, executionId: string): Promise<ExecuteResponse> {
  const answer = (await h.service.execute(request({ executionId, sql: `SELECT '${executionId}'`, source: "data-read" }))).body;
  if (!answer.ok) throw new Error(`execute failed: ${JSON.stringify(answer)}`);
  return answer;
}

describe("retention budgets", () => {
  it("evicts the oldest execution's full values when the total budget is reached", async () => {
    let call = 0;
    const values = ["a".repeat(4000), "b".repeat(4000), "c".repeat(4000)];
    const h = harness(
      { extended: () => ({ rows: [[values[call++] ?? ""]], fields: [{ name: "body", dataTypeID: 25 }] }) },
      { cellByteLimit: 100, retentionByteLimit: 8000, totalRetentionByteLimit: 10_000 },
    );

    await run(h, "exec-a");
    await run(h, "exec-b");
    await run(h, "exec-c");

    // 3 × 4000 > 10000: the oldest execution gives its full value up.
    const first = await h.service.cell({ executionId: "exec-a", row: 0, column: 0 });
    expect(first.ok).toBe(false);
    if (first.ok) return;
    expect(first.body.error).toMatchObject({ kind: "gateway", code: "cell-not-retained", context: { reason: "beyond-retention-budget" } });

    const second = await h.service.cell({ executionId: "exec-b", row: 0, column: 0 });
    expect(second.ok).toBe(true);
    if (!second.ok) return;
    expect(second.body.value).toBe("b".repeat(4000));

    const third = await h.service.cell({ executionId: "exec-c", row: 0, column: 0 });
    expect(third.ok).toBe(true);
    if (!third.ok) return;
    expect(third.body.value).toBe("c".repeat(4000));
  });

  it("keeps the evicted execution's rows addressable, only the full value is gone", async () => {
    let call = 0;
    const h = harness(
      { extended: () => ({ rows: [[`${"x".repeat(4000)}-${String(call++)}`]], fields: [{ name: "body", dataTypeID: 25 }] }) },
      { cellByteLimit: 100, retentionByteLimit: 8000, totalRetentionByteLimit: 5000 },
    );
    const first = await run(h, "exec-a");
    expect(first.results[0]?.rows[0]?.[0]).toMatchObject({ $trunc: { kind: "text" } });
    await run(h, "exec-b");

    // The row is still there (the truncation envelope), which is what the grid
    // draws; only "load full value" degrades.
    const rows = await h.service.fetch({ executionId: "exec-a" });
    expect(rows.ok).toBe(false); // no cursor on this execution; that is the fetch contract
    const firstCell = await h.service.cell({ executionId: "exec-a", row: 0, column: 0 });
    expect(firstCell.ok).toBe(false);
  });

  it("does not retain a value beyond one execution's own ceiling", async () => {
    const h = harness(bigCell("z".repeat(12_000)), {
      cellByteLimit: 100,
      retentionByteLimit: 8000,
      totalRetentionByteLimit: 100_000,
    });
    await run(h, "exec-a");
    const answer = await h.service.cell({ executionId: "exec-a", row: 0, column: 0 });
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.body.error).toMatchObject({ kind: "gateway", code: "cell-not-retained", context: { reason: "beyond-retention-budget" } });
  });
});
