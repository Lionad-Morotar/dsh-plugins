/**
 * Reader-issued cancellation (ticket 11 D group: `POST cancel`).
 *
 * The race is made deterministic by a cursor whose read stays pending until
 * the test settles it: cancel must answer `accepted:true` while the execution
 * is running, and the eventual 57014 must carry the ledger's `canceled` mark so
 * the client does not have to guess from the server message.
 */
import { describe, expect, it } from "vitest";

import { harness, intFields, request } from "./support/execute-harness.ts";
import type { ExecuteFailure } from "../src/shared.ts";

describe("cancel", () => {
  it("accepts a cancel while the statement is running and marks the 57014", async () => {
    const test = harness({ extended: () => "pending" });
    const running = test.service.execute(request({ sql: "SELECT pg_sleep(10)" }));
    // Let the cursor submit and park on its pending read.
    await new Promise(resolve => setTimeout(resolve, 0));
    const accepted = await test.service.cancel({ executionId: "exec-1" });
    expect(accepted).toEqual({ ok: true, accepted: true });
    expect(test.trace.cancels).toBe(1);

    test.settlePending({
      error: Object.assign(new Error("canceling statement due to user request"), { code: "57014", severity: "ERROR" }),
    });
    const answer = await running;
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    const failure = answer.body as ExecuteFailure;
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "57014", canceled: true });
  });

  it("answers accepted:false for an unknown or already-settled execution", async () => {
    const unknown = await harness({ extended: () => ({ rows: [[1]], fields: intFields }) }).service.cancel({ executionId: "nope" });
    expect(unknown).toEqual({ ok: true, accepted: false });

    const test = harness({ extended: () => ({ rows: [[1]], fields: intFields }) });
    const settled = await test.service.execute(request());
    expect(settled.ok).toBe(true);
    const answer = await test.service.cancel({ executionId: "exec-1" });
    expect(answer).toEqual({ ok: true, accepted: false });
    expect(test.trace.cancels).toBe(0);
  });

  it("answers accepted:false when the pool could not send a CancelRequest", async () => {
    const test = harness({ extended: () => "pending" }, { cancelSends: false });
    const running = test.service.execute(request());
    await new Promise(resolve => setTimeout(resolve, 0));
    const answer = await test.service.cancel({ executionId: "exec-1" });
    expect(answer).toEqual({ ok: true, accepted: false });
    // No ledger entry means a later 57014 stays a timeout, not a cancel.
    test.settlePending({ error: Object.assign(new Error("canceling statement due to statement timeout"), { code: "57014" }) });
    const settled = await running;
    expect(settled.ok).toBe(false);
    if (settled.ok) return;
    const failure = settled.body as ExecuteFailure;
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "57014" });
    expect((failure.error as { canceled?: boolean }).canceled).toBeUndefined();
  });
});
