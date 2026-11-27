/**
 * Transaction-control statements on a pinned session (ticket 08 S5 ③).
 *
 * The gateway wraps an idle-session execution in its own transaction so a
 * cursor's portal can survive. A reader's `BEGIN` must not be executed inside
 * that wrapper: the wrapper's COMMIT would end the transaction the reader just
 * opened. The leading-keyword route sends transaction control unwrapped, and
 * every other statement keeps the wrapper.
 */
import { describe, expect, it } from "vitest";

import { harness, intFields, request } from "./support/execute-harness.ts";

function textsOf(sent: ReturnType<typeof harness>["sent"]): string[] {
  return sent.filter((entry): entry is Extract<(typeof sent)[number], { kind: "text" }> => entry.kind === "text").map(entry => entry.sql);
}

describe("transaction control", () => {
  it("lets the reader's BEGIN open a real transaction instead of committing it with the gateway's wrapper", async () => {
    const test = harness({ extended: () => ({ rows: [], fields: [] }) });
    const answer = await test.service.execute(request({ sql: "BEGIN" }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.body.session?.transaction.status).toBe("T");
    // The statement went out as the cursor itself; no gateway BEGIN/COMMIT
    // wrapped it.
    const texts = textsOf(test.sent);
    expect(texts).not.toContain("BEGIN");
    expect(texts).not.toContain("COMMIT");
    expect(test.sent.filter(entry => entry.kind === "cursor").map(entry => entry.sql)).toEqual(["BEGIN"]);
  });

  it("runs ROLLBACK inside the reader's aborted transaction and returns to idle", async () => {
    const test = harness({ extended: () => ({ rows: [], fields: [] }) });
    test.client._txStatus = "E";
    const answer = await test.service.execute(request({ sql: "ROLLBACK" }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.body.session?.transaction.status).toBe("I");
    expect(textsOf(test.sent)).not.toContain("COMMIT");
  });

  it("sees through leading comments and still sends the reader's BEGIN unwrapped", async () => {
    const lineCommented = "-- open a transaction\nBEGIN";
    const blockCommented = "/* open a transaction */\nBEGIN";
    for (const sql of [lineCommented, blockCommented]) {
      const test = harness({ extended: () => ({ rows: [], fields: [] }) });
      const answer = await test.service.execute(request({ sql }));
      expect(answer.ok).toBe(true);
      const texts = textsOf(test.sent);
      expect(texts).not.toContain("BEGIN");
      expect(texts).not.toContain("COMMIT");
      expect(test.sent.filter(entry => entry.kind === "cursor").map(entry => entry.sql)).toEqual([sql]);
    }
  });

  it("routes a multi-statement batch that starts with BEGIN to the simple protocol without a wrapper", async () => {
    const parseRefusal = (): Error => Object.assign(new Error("cannot insert multiple commands"), { code: "42601" });
    const test = harness({
      extended: () => parseRefusal(),
      simple: () => [{ command: "SELECT", rowCount: 1, rows: [[1]], fields: intFields as never }],
    });
    const answer = await test.service.execute(request({ sql: "BEGIN; SELECT 1" }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    const texts = textsOf(test.sent);
    expect(texts).toContain("BEGIN; SELECT 1");
    expect(texts).not.toContain("BEGIN");
    expect(texts).not.toContain("COMMIT");
  });
});
