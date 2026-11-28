/**
 * Per-execution time budgets (ticket 11 R14).
 *
 * SET LOCAL only works inside a transaction, so the gateway applies it in the
 * transaction it owns, and in the reader's own transaction it restores the old
 * values explicitly. The assertions are about the statements that crossed the
 * wire: a SET LOCAL inside BEGIN/COMMIT, or SHOW + SET LOCAL + restore inside
 * the reader's T.
 */
import { describe, expect, it } from "vitest";

import { harness, intFields, request } from "./support/execute-harness.ts";

function textsOf(sent: ReturnType<typeof harness>["sent"]): string[] {
  return sent.filter((entry): entry is Extract<(typeof sent)[number], { kind: "text" }> => entry.kind === "text").map(entry => entry.sql);
}

describe("per-execution budgets", () => {
  it("issues no budget statement when the request names neither budget", async () => {
    const test = harness({ extended: () => ({ rows: [[1]], fields: intFields }) });
    const answer = await test.service.execute(request());
    expect(answer.ok).toBe(true);
    const budgets = test.sent.filter(
      (entry): entry is Extract<(typeof test.sent)[number], { kind: "text" }> =>
        entry.kind === "text" && (entry.sql.includes("set_config(") || entry.sql.startsWith("SHOW ")),
    );
    expect(budgets).toHaveLength(0);
  });

  it("applies SET LOCAL inside the gateway's own transaction and lets COMMIT clear it", async () => {
    const test = harness({ extended: () => ({ rows: [[1]], fields: intFields }) });
    const answer = await test.service.execute(request({ options: { statementTimeoutMs: 900, lockTimeoutMs: 250 } }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.body.session?.transaction.status).toBe("I");
    const texts = textsOf(test.sent);
    expect(texts).toContain("BEGIN");
    expect(texts).toContain("COMMIT");
    const local = test.sent.filter(
      (entry): entry is Extract<(typeof test.sent)[number], { kind: "text" }> =>
        entry.kind === "text" && entry.sql.includes("set_config('statement_timeout', $1, true)"),
    );
    expect(local).toHaveLength(1);
    expect(local[0]?.values).toEqual(["900", "250"]);
    // SET LOCAL outside a transaction is a warning-only no-op; the gateway never
    // issues it that way, so no session-scope set appears on this path.
    expect(test.sent.some(entry => entry.kind === "text" && entry.values?.includes("900") && entry.sql.includes(", false)"))).toBe(false);
  });

  it("sets and restores the budget inside the reader's transaction without committing it", async () => {
    const test = harness({ extended: () => ({ rows: [[1]], fields: intFields }) });
    test.client._txStatus = "T";
    const answer = await test.service.execute(request({ options: { statementTimeoutMs: 900 } }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.body.session?.transaction.status).toBe("T");
    const texts = textsOf(test.sent);
    expect(texts).not.toContain("BEGIN");
    expect(texts).not.toContain("COMMIT");
    expect(texts).not.toContain("ROLLBACK");
    expect(texts).toContain("SHOW statement_timeout");
    const sets = test.sent.filter(
      (entry): entry is Extract<(typeof test.sent)[number], { kind: "text" }> =>
        entry.kind === "text" && entry.sql.includes("set_config('statement_timeout', $1, true)"),
    );
    expect(sets.map(entry => entry.values)).toEqual([["900"], ["30s"]]);
  });

  it("keeps a retained cursor's budget until the portal closes", async () => {
    const rows = Array.from({ length: 1201 }, (_, index) => [index]);
    const test = harness({ extended: () => ({ rows, fields: intFields }) });
    test.client._txStatus = "T";
    const first = await test.service.execute(request({ options: { rowLimit: 500, statementTimeoutMs: 900 } }));
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.body.cursor).toEqual({ hasMore: true });
    let sets = test.sent.filter(
      (entry): entry is Extract<(typeof test.sent)[number], { kind: "text" }> =>
        entry.kind === "text" && entry.sql.includes("set_config('statement_timeout', $1, true)"),
    );
    // Only the new value so far; the restore waits for the portal to close.
    expect(sets.map(entry => entry.values)).toEqual([["900"]]);
    await test.service.release({ executionId: "exec-1" });
    sets = test.sent.filter(
      (entry): entry is Extract<(typeof test.sent)[number], { kind: "text" }> =>
        entry.kind === "text" && entry.sql.includes("set_config('statement_timeout', $1, true)"),
    );
    expect(sets.map(entry => entry.values)).toEqual([["900"], ["30s"]]);
    // Releasing a portal inside the reader's transaction must not end it.
    expect(test.client._txStatus).toBe("T");
  });
});
