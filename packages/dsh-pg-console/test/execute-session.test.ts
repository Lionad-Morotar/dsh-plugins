/**
 * The execution engine's session-facing edges.
 *
 * Three ticket contracts meet here: the read-only guard refuses before a
 * connection is taken, a degraded session refuses to run anything at all, and
 * the session registry's busy flag tells the state endpoint that a live read
 * would queue behind the very execution it is reporting on.
 */
import { describe, expect, it } from "vitest";

import { harness, intFields, request } from "./support/execute-harness.ts";

describe("read-only guard in the engine", () => {
  it("refuses a mode-changing statement before acquiring any connection", async () => {
    const h = harness({ extended: () => ({ rows: [[1]], fields: intFields }) }, { readOnly: true });
    const answer = await h.service.execute(request({ sql: "SET default_transaction_read_only = off; DELETE FROM t" }));
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.body.error).toMatchObject({ kind: "gateway", code: "read-only-guard", context: { form: "default_transaction_read_only" } });
    expect(h.trace.acquires).toBe(0);
    expect(h.sent).toHaveLength(0);
  });

  it("does not scan statements on a writable entry", async () => {
    const h = harness({ extended: () => ({ rows: [[1]], fields: intFields }) }, { readOnly: false });
    const answer = await h.service.execute(request({ sql: "SET default_transaction_read_only = off" }));
    expect(answer.ok).toBe(true);
    expect(h.trace.acquires).toBe(1);
  });

  it("still allows an ordinary SET on a read-only entry", async () => {
    const h = harness({ extended: () => ({ rows: [[1]], fields: intFields }) }, { readOnly: true });
    const answer = await h.service.execute(request({ sql: "SET search_path = public" }));
    expect(answer.ok).toBe(true);
    expect(h.trace.acquires).toBe(1);
  });

  it("scans data-read as well, so a declared source cannot smuggle the mode change", async () => {
    const h = harness({ extended: () => ({ rows: [[1]], fields: intFields }) }, { readOnly: true });
    const answer = await h.service.execute(request({ sql: "SET default_transaction_read_only = off", source: "data-read" }));
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.body.error).toMatchObject({ kind: "gateway", code: "read-only-guard" });
    expect(h.trace.acquires).toBe(0);
  });
});

describe("fail-closed sessions", () => {
  it("refuses to run SQL on a degraded session and names the failed default", async () => {
    const h = harness(
      { extended: () => ({ rows: [[1]], fields: intFields }) },
      { degradedFailedGuc: { name: "role", sqlState: "42501", message: "permission denied to set role" } },
    );
    const answer = await h.service.execute(request());
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.body.error).toMatchObject({
      kind: "gateway",
      code: "sql-session-degraded",
      context: { failedGuc: "role", sqlState: "42501" },
    });
    expect(h.sent.filter(entry => entry.kind === "cursor")).toHaveLength(0);
  });
});

describe("busy and idle bookkeeping", () => {
  it("reports busy while a statement is on the wire and idle after it settles", async () => {
    const h = harness({ extended: () => "pending" });
    const running = h.service.execute(request());
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(h.sessions.byId("sql-1")?.busy).toBe(true);
    h.settlePending({ rows: [[7]] });
    const answer = await running;
    expect(answer.ok).toBe(true);
    expect(h.sessions.byId("sql-1")?.busy).toBe(false);
  });

  it("touches the session clock after an execution", async () => {
    const h = harness({ extended: () => ({ rows: [[1]], fields: intFields }) });
    await h.service.execute(request());
    const before = h.sessions.byId("sql-1")?.lastUsedAt ?? 0;
    h.advance(5_000);
    await h.service.execute(request({ executionId: "exec-2" }));
    const after = h.sessions.byId("sql-1")?.lastUsedAt ?? 0;
    expect(after).toBeGreaterThan(before);
  });
});

describe("releaseSession", () => {
  it("settles one session's cursor without closing the session", async () => {
    const h = harness({ extended: () => ({ rows: [[1], [2], [3], [4], [5]], fields: intFields }) });
    const answer = await h.service.execute(request({ options: { rowLimit: 2 } }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.body.cursor).toEqual({ hasMore: true });
    const sessionId = answer.body.session?.sqlSessionId ?? "";
    await h.service.releaseSession(sessionId);
    const next = await h.service.fetch({ executionId: "exec-1" });
    expect(next.ok).toBe(false);
    if (next.ok) return;
    expect(next.body.error).toMatchObject({ kind: "gateway", code: "cursor-released" });
    // The pinned connection is still the session's.
    expect(h.trace.clientReleases).toBe(0);
  });
});
