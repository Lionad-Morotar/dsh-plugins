/**
 * Server-side cursor continuation and the execution lifecycle (ticket 11 D
 * group, slice S5 acceptance ①).
 *
 * The scripted cursor answers 1000 rows, so a 500-row first page leaves the
 * portal suspended; the assertions are about what crossed the wire and when a
 * transaction was concluded, not about PostgreSQL itself.
 */
import { describe, expect, it } from "vitest";

import { fetchRequest, harness, intFields, request } from "./support/execute-harness.ts";
import type { ExecuteResponse } from "../src/shared.ts";

/** 1201 single-column integer rows: 500 + 500 + 201 (the last page short). */
const thousand = Array.from({ length: 1201 }, (_, index) => [index]);

function rowsOf(answer: unknown): readonly unknown[] {
  return (answer as ExecuteResponse).results[0]?.rows ?? [];
}

describe("cursor continuation", () => {
  it("keeps the first page bounded and continues the portal on fetch", async () => {
    const test = harness({ extended: () => ({ rows: thousand, fields: intFields }) });
    const first = await test.service.execute(request({ options: { rowLimit: 500 } }));
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.body.results[0]?.rows).toHaveLength(500);
    expect(first.body.results[0]?.truncated).toEqual({ rows: true, cells: 0 });
    expect(first.body.cursor).toEqual({ hasMore: true });
    // The portal's transaction is still open; nothing was committed yet.
    const texts = test.sent.filter(entry => entry.kind === "text").map(entry => entry.sql);
    expect(texts).not.toContain("COMMIT");

    const second = await test.service.fetch(fetchRequest());
    expect(second.ok).toBe(true);
    if (!second.ok) return;
    expect(second.body.rows).toHaveLength(500);
    expect(second.body.rows[0]).toEqual([500]);
    expect(second.body.hasMore).toBe(true);
    expect(second.body.truncated).toEqual({ rows: true, cells: 0 });

    const third = await test.service.fetch(fetchRequest());
    expect(third.ok).toBe(true);
    if (!third.ok) return;
    expect(third.body.rows).toHaveLength(201);
    expect(third.body.rows[0]).toEqual([1000]);
    expect(third.body.hasMore).toBe(false);
    expect(third.body.truncated).toBeUndefined();
    // Exhaustion closes the portal and commits the gateway's own transaction.
    expect(test.sent.filter(entry => entry.kind === "text").map(entry => entry.sql)).toContain("COMMIT");
    expect(test.client._txStatus).toBe("I");

    const again = await test.service.fetch(fetchRequest());
    expect(again.ok).toBe(false);
    if (again.ok) return;
    expect(again.body.error).toMatchObject({ kind: "gateway", code: "cursor-released" });
  });

  it("pages a stateless data read with the same cursor and returns the connection at the end", async () => {
    const test = harness({ extended: () => ({ rows: thousand, fields: intFields }) });
    const first = await test.service.execute(request({ source: "data-read", options: { rowLimit: 500 } }));
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    // A stateless read has no SQL session on the wire, but it does have a cursor.
    expect(first.body.session).toBeUndefined();
    expect(first.body.cursor).toEqual({ hasMore: true });
    expect(test.trace.clientReleases).toBe(0);

    const second = await test.service.fetch(fetchRequest());
    expect(second.ok).toBe(true);
    let hasMore = second.ok ? second.body.hasMore : false;
    expect(hasMore).toBe(true);
    const third = await test.service.fetch(fetchRequest());
    expect(third.ok).toBe(true);
    hasMore = third.ok ? third.body.hasMore : true;
    expect(hasMore).toBe(false);
    // The exhausted portal returned the borrowed connection to the pool.
    expect(test.trace.clientReleases).toBe(1);
    expect(test.client._txStatus).toBe("I");
  });

  it("expires an idle cursor after the idle TTL and concludes its transaction", async () => {
    const test = harness({ extended: () => ({ rows: thousand, fields: intFields }) }, { cursorIdleTtlMs: 60_000 });
    const first = await test.service.execute(request({ options: { rowLimit: 500 } }));
    expect(first.ok).toBe(true);
    test.advance(60_001);
    const after = await test.service.fetch(fetchRequest());
    expect(after.ok).toBe(false);
    if (after.ok) return;
    expect(after.body.error).toMatchObject({ kind: "gateway", code: "cursor-released" });
    expect(test.sent.filter(entry => entry.kind === "text").map(entry => entry.sql)).toContain("COMMIT");
    expect(test.client._txStatus).toBe("I");
  });

  it("reports the reader-facing transaction status while the gateway holds a cursor", async () => {
    const test = harness({ extended: () => ({ rows: thousand, fields: intFields }) });
    const first = await test.service.execute(request({ options: { rowLimit: 500 } }));
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    // The server really is in T, but the transaction is the gateway's; the
    // reader never opened one and the next statement must read as idle.
    expect((test.client as { _txStatus?: string })._txStatus).toBe("T");
    expect(first.body.session?.transaction.status).toBe("I");
  });

  it("closes an outstanding cursor before the next execution on the same session", async () => {
    const test = harness({ extended: () => ({ rows: thousand, fields: intFields }) });
    const first = await test.service.execute(request({ executionId: "exec-1", options: { rowLimit: 500 } }));
    expect(first.ok).toBe(true);
    const second = await test.service.execute(request({ executionId: "exec-2", sql: "SELECT 2" }));
    expect(second.ok).toBe(true);
    if (!second.ok) return;
    // The first cursor's transaction was committed before the second BEGIN.
    const texts = test.sent.filter(entry => entry.kind === "text").map(entry => entry.sql);
    expect(texts.filter(sql => sql === "COMMIT").length).toBeGreaterThanOrEqual(1);
    expect(second.body.session?.transaction.status).toBe("I");
    const stale = await test.service.fetch(fetchRequest("exec-1"));
    expect(stale.ok).toBe(false);
    if (stale.ok) return;
    expect(stale.body.error).toMatchObject({ kind: "gateway", code: "cursor-released" });
  });

  it("release closes the cursor and commits but keeps the pinned connection", async () => {
    const test = harness({ extended: () => ({ rows: thousand, fields: intFields }) });
    await test.service.execute(request({ options: { rowLimit: 500 } }));
    const released = await test.service.release({ executionId: "exec-1" });
    expect(released).toMatchObject({ ok: true });
    expect(released.alreadyReleased).toBeUndefined();
    expect(test.trace.clientReleases).toBe(0);
    expect(test.client._txStatus).toBe("I");
    // The next execution still runs on the same pinned connection (the fake
    // pool hands out one client, and the session registry must not have closed
    // it).
    const next = await test.service.execute(request({ executionId: "exec-2", sql: "SELECT 2" }));
    expect(next.ok).toBe(true);
    if (!next.ok) return;
    expect(next.body.session?.sqlSessionId).toBe("sql-1");
    const again = await test.service.release({ executionId: "exec-1" });
    expect(again).toMatchObject({ ok: true, alreadyReleased: true });
  });

  it("release returns a stateless connection to the pool", async () => {
    const test = harness({ extended: () => ({ rows: thousand, fields: intFields }) });
    const first = await test.service.execute(request({ source: "data-read", options: { rowLimit: 500 } }));
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.body.cursor).toEqual({ hasMore: true });
    // A stateless execution never pins: the client is held only by the cursor.
    expect(test.trace.clientReleases).toBe(0);
    await test.service.release({ executionId: "exec-1" });
    expect(test.trace.clientReleases).toBe(1);
    expect(test.trace.acquires).toBe(1);
  });

  it("refuses a fetch for a multi-statement execution (no cursor to continue)", async () => {
    const parseRefusal = (): Error => Object.assign(new Error("cannot insert multiple commands"), { code: "42601" });
    const test = harness({
      extended: () => parseRefusal(),
      simple: () => [
        { command: "SELECT", rowCount: 1, rows: [[1]], fields: intFields as never },
        { command: "SELECT", rowCount: 1, rows: [[2]], fields: intFields as never },
      ],
    });
    const answer = await test.service.execute(request({ sql: "SELECT 1; SELECT 2" }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.body.cursor).toBeUndefined();
    expect(rowsOf(answer.body)).toEqual([[1]]);
    const page = await test.service.fetch(fetchRequest());
    expect(page.ok).toBe(false);
    if (page.ok) return;
    expect(page.body.error).toMatchObject({ kind: "gateway", code: "cursor-released" });
  });

  it("reclaims an idle stateless cursor when the pool has no connection left", async () => {
    // A stateless execution keeps its connection until the cursor finishes or
    // is released. Four such executions fill a four-connection pool; without a
    // reclaim step the fifth waits out the pool's connect timeout even though
    // the oldest cursor is idle and nobody will fetch it.
    const test = harness({ extended: () => ({ rows: thousand, fields: intFields }) }, { poolLimit: 1 });
    const first = await test.service.execute(request({ source: "data-read", options: { rowLimit: 500 } }));
    expect(first.ok).toBe(true);
    const second = await test.service.execute(
      request({ executionId: "exec-2", source: "data-read", options: { rowLimit: 500 } }),
    );
    expect(second.ok).toBe(true);
    // The first cursor was the one reclaimed; the second still owns the pool.
    const reclaimed = await test.service.fetch(fetchRequest("exec-1"));
    expect(reclaimed.ok).toBe(false);
    if (reclaimed.ok) return;
    expect(reclaimed.body.error).toMatchObject({ kind: "gateway", code: "cursor-released" });
    expect(test.trace.clientReleases).toBe(1);
    const next = await test.service.fetch(fetchRequest("exec-2"));
    expect(next.ok).toBe(true);
  });

  it("bounds the transaction settlement when the connection never answers", async () => {
    // The idle-TTL sweep closes the portal and settles the gateway's
    // transaction. On a dead socket pg leaves COMMIT pending forever, so the
    // record lock must not wait without a deadline.
    const test = harness(
      { extended: () => ({ rows: thousand, fields: intFields }) },
      { hangSettle: true, cursorIdleTtlMs: 1_000 },
    );
    const first = await test.service.execute(request({ options: { rowLimit: 500 } }));
    expect(first.ok).toBe(true);
    test.advance(1_001);
    const started = Date.now();
    const after = await test.service.fetch(fetchRequest());
    expect(Date.now() - started).toBeLessThan(2_000);
    expect(after.ok).toBe(false);
    if (after.ok) return;
    expect(after.body.error).toMatchObject({ kind: "gateway", code: "cursor-released" });
  });
});
