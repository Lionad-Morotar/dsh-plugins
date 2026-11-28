/**
 * Cell-level truncation and retention (ticket 11 D group, 07's `$trunc` shape).
 *
 * The first page carries a preview and the true size; the full value stays on
 * the host for `POST cell` while the retention budget allows. When it does not,
 * the answer says so instead of pretending the preview is the value.
 */
import { describe, expect, it } from "vitest";

import { fetchRequest, harness, intFields, request } from "./support/execute-harness.ts";
import type { ExecuteResponse } from "../src/shared.ts";

const textFields = [{ name: "body", dataTypeID: 25, type: { name: "text" } }];

function envelopeOf(answer: unknown): { kind: string; full: number; head: string } {
  const row = (answer as ExecuteResponse).results[0]?.rows[0];
  const cell = row?.[0] as { $trunc?: { kind: string; full: number; head: string } };
  if (cell?.$trunc === undefined) throw new Error("cell is not truncated");
  return cell.$trunc;
}

describe("cell truncation", () => {
  it("replaces an oversized text cell with a $trunc envelope and serves the full value from POST cell", async () => {
    const body = "x".repeat(100_000);
    const test = harness({ extended: () => ({ rows: [[body]], fields: textFields } ) }, { cellByteLimit: 1024 });
    const answer = await test.service.execute(request({ sql: "SELECT body FROM chat_messages" }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    const envelope = envelopeOf(answer.body);
    expect(envelope.kind).toBe("text");
    expect(envelope.full).toBe(100_000);
    expect(envelope.head).toHaveLength(2000);
    expect(answer.body.results[0]?.truncated).toEqual({ rows: false, cells: 1 });

    const cell = await test.service.cell({ executionId: "exec-1", row: 0, column: 0 });
    expect(cell.ok).toBe(true);
    if (!cell.ok) return;
    expect(cell.body.value).toBe(body);
  });

  it("truncates a large jsonb value by its byte size, not by its shape", async () => {
    const payload = { role: "toolResult", content: [{ text: "y".repeat(200_000) }] };
    const jsonFields = [{ name: "payload", dataTypeID: 3802, type: { name: "jsonb" } }];
    const test = harness({ extended: () => ({ rows: [[payload]], fields: jsonFields }) }, { cellByteLimit: 4096 });
    const answer = await test.service.execute(request({ sql: "SELECT payload FROM chat_messages" }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    const envelope = envelopeOf(answer.body);
    expect(envelope.kind).toBe("bytes");
    expect(envelope.full).toBeGreaterThan(200_000);
    expect(envelope.head.startsWith('{"role":"toolResult"')).toBe(true);
    const cell = await test.service.cell({ executionId: "exec-1", row: 0, column: 0 });
    expect(cell.ok).toBe(true);
    if (!cell.ok) return;
    expect(cell.body.value).toEqual(payload);
  });

  it("refuses the full value once the retention budget is spent", async () => {
    const body = "z".repeat(50_000);
    const test = harness({ extended: () => ({ rows: [[body]], fields: textFields }) }, { cellByteLimit: 1024, retentionByteLimit: 128 });
    const answer = await test.service.execute(request());
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(envelopeOf(answer.body).full).toBe(50_000);
    const cell = await test.service.cell({ executionId: "exec-1", row: 0, column: 0 });
    expect(cell.ok).toBe(false);
    if (cell.ok) return;
    expect(cell.body.error).toMatchObject({ kind: "gateway", code: "cell-not-retained", context: { reason: "beyond-retention-budget" } });
  });

  it("answers execution-released for a cell fetched after release", async () => {
    const body = "q".repeat(10_000);
    const test = harness({ extended: () => ({ rows: [[body]], fields: textFields }) }, { cellByteLimit: 512 });
    await test.service.execute(request());
    await test.service.release({ executionId: "exec-1" });
    const cell = await test.service.cell({ executionId: "exec-1", row: 0, column: 0 });
    expect(cell.ok).toBe(false);
    if (cell.ok) return;
    expect(cell.body.error).toMatchObject({ kind: "gateway", code: "cell-not-retained", context: { reason: "execution-released" } });
  });

  it("addresses a cell in the second result set of a multi-statement execution", async () => {
    const parseRefusal = (): Error => Object.assign(new Error("cannot insert multiple commands"), { code: "42601" });
    const long = "m".repeat(5_000);
    const test = harness(
      {
        extended: () => parseRefusal(),
        simple: () => [
          { command: "SELECT", rowCount: 1, rows: [[1]], fields: intFields as never },
          { command: "SELECT", rowCount: 1, rows: [[long]], fields: textFields as never },
        ],
      },
      { cellByteLimit: 512 },
    );
    const answer = await test.service.execute(request({ sql: "SELECT 1; SELECT body FROM chat_messages" }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    // The second result's cell is truncated and retained under result index 1.
    const second = answer.body.results[1]?.rows[0]?.[0] as { $trunc?: unknown };
    expect(second.$trunc).toBeDefined();
    const cell = await test.service.cell({ executionId: "exec-1", result: 1, row: 0, column: 0 });
    expect(cell.ok).toBe(true);
    if (!cell.ok) return;
    expect(cell.body.value).toBe(long);
  });
});

describe("cell retention across cursor pages", () => {
  it("does not let a fetch page overwrite the first page's retained value", async () => {
    // Slice S5 D6: fetch pages are not kept on the gateway, so their truncated
    // cells are not addressable by POST cell. Their retention must therefore not
    // collide with the first page's row indexes (the same index otherwise points
    // at a different row once the portal moves on).
    const first = "a".repeat(5_000);
    const second = "b".repeat(5_000);
    const test = harness(
      { extended: () => { return { rows: [[first], [second]], fields: textFields }; } },
      { cellByteLimit: 512 },
    );
    const answer = await test.service.execute(request({ options: { rowLimit: 1 } }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(envelopeOf(answer.body).full).toBe(5_000);

    const page = await test.service.fetch(fetchRequest());
    expect(page.ok).toBe(true);
    if (!page.ok) return;
    const fetchedCell = page.body.rows[0]?.[0] as { $trunc?: { full: number } };
    expect(fetchedCell.$trunc?.full).toBe(5_000);

    const cell = await test.service.cell({ executionId: "exec-1", row: 0, column: 0 });
    expect(cell.ok).toBe(true);
    if (!cell.ok) return;
    expect(cell.body.value).toBe(first);
  });
});
