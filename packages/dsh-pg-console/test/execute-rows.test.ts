/**
 * The rows contract (ticket 11 R3) and the cell locator.
 *
 * Rows are positional arrays and columns are descriptors in the same order; the
 * two facts the acceptance calls out are asserted here end-to-end through the
 * engine: a JOIN's two `id` columns stay two values, and a cell is addressed by
 * its array position rather than by a column name that two columns share.
 */
import { describe, expect, it } from "vitest";

import { harness, request } from "./support/execute-harness.ts";

const joinFields = [
  { name: "id", dataTypeID: 23, tableID: 16384, columnID: 1, type: { name: "int4" } },
  { name: "id", dataTypeID: 23, tableID: 16385, columnID: 1, type: { name: "int4" } },
  { name: "label", dataTypeID: 25, tableID: 16385, columnID: 2, type: { name: "text" } },
];

const rows = [
  [7, 9, "alpha"],
  [11, 13, "beta"],
];

describe("rows shape", () => {
  it("keeps the wire shape ticket 11 pinned", async () => {
    const test = harness({ extended: () => ({ rows, fields: joinFields }) });
    const answer = await test.service.execute(request());
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    const result = answer.body.results[0];
    expect(result).toBeDefined();
    if (result === undefined) return;
    // Key set, not single-key spot checks: a renamed projection key would
    // otherwise pass three layers of silence.
    expect(Object.keys(result).sort()).toEqual(["columns", "command", "rowCount", "rows"].sort());
    expect(Object.keys(result.columns[0] ?? {}).sort()).toEqual(["columnAttnum", "name", "oid", "tableOid", "typeName"].sort());
    expect(result.columns.map(column => [column.name, column.oid, column.typeName, column.tableOid, column.columnAttnum])).toEqual([
      ["id", 23, "int4", 16384, 1],
      ["id", 23, "int4", 16385, 1],
      ["label", 25, "text", 16385, 2],
    ]);
    // Columns and rows are the same length, in the same order.
    for (const row of result.rows) expect(row).toHaveLength(result.columns.length);
    expect(result.rows).toEqual(rows);
  });

  it("lets both same-named columns be read separately through POST cell", async () => {
    const test = harness({ extended: () => ({ rows, fields: joinFields }) });
    const executed = await test.service.execute(request());
    expect(executed.ok).toBe(true);
    const left = await test.service.cell({ executionId: "exec-1", row: 0, column: 0 });
    const right = await test.service.cell({ executionId: "exec-1", row: 0, column: 1 });
    const label = await test.service.cell({ executionId: "exec-1", row: 1, column: 2 });
    expect(left).toEqual({ ok: true, body: { ok: true, value: 7 } });
    expect(right).toEqual({ ok: true, body: { ok: true, value: 9 } });
    expect(label).toEqual({ ok: true, body: { ok: true, value: "beta" } });
  });

  it("refuses a cell on a position that was never retained", async () => {
    const test = harness({ extended: () => ({ rows, fields: joinFields }) });
    await test.service.execute(request());
    const missingRow = await test.service.cell({ executionId: "exec-1", row: 9, column: 0 });
    const missingColumn = await test.service.cell({ executionId: "exec-1", row: 0, column: 9 });
    const unknownExecution = await test.service.cell({ executionId: "nope", row: 0, column: 0 });
    for (const answer of [missingRow, missingColumn, unknownExecution]) {
      expect(answer.ok).toBe(false);
      if (answer.ok) return;
      expect(answer.body.error).toMatchObject({ kind: "gateway", code: "execution-not-found" });
    }
  });

  it("releases an entry's executions and sessions together", async () => {
    const test = harness({ extended: () => ({ rows, fields: joinFields }) });
    await test.service.execute(request());
    expect(test.sessions.size()).toBe(1);
    const released = await test.service.releaseEntry("entry-1");
    expect(released).toEqual({ executions: 1, sqlSessions: 1 });
    const gone = await test.service.cell({ executionId: "exec-1", row: 0, column: 0 });
    expect(gone.ok).toBe(false);
  });
});
