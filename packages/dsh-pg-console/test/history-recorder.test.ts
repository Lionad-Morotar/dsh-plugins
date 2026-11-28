/**
 * The history writer's budgets.
 *
 * Ticket 09 pins three numbers: 32 KiB of SQL per record, 2 KiB of error text,
 * and a 500-record ∧ 1 MiB ring per entry, oldest first. The perf slice is the
 * first caller, so this suite is where the budgets are actually exercised; the
 * history panel slice will read the same records through `loadHistory`.
 */
import { describe, expect, it } from "vitest";

import { createHistoryRecorder, HISTORY_MAX_ITEMS, HISTORY_MAX_BYTES, truncateUtf8 } from "../src/host/history-recorder.ts";
import { fakeStore } from "./support/perf-harness.ts";

function input(sql: string, overrides: Partial<Parameters<ReturnType<typeof createHistoryRecorder>["record"]>[0]> = {}) {
  return {
    entryId: "entry-1",
    startedAt: 1_700_000_000_000,
    durationMs: 12,
    sql,
    source: "perf" as const,
    status: "ok" as const,
    ...overrides,
  };
}

describe("truncateUtf8", () => {
  it("keeps a text that fits and reports the original size when it does not", () => {
    expect(truncateUtf8("select 1", 32)).toEqual({ text: "select 1", originalBytes: 8, truncated: false });
    const cut = truncateUtf8("select '中文'", 10);
    expect(cut.truncated).toBe(true);
    expect(cut.originalBytes).toBe(Buffer.byteLength("select '中文'", "utf8"));
    expect(Buffer.byteLength(cut.text, "utf8")).toBeLessThanOrEqual(10);
    // A cut must not leave half a code point behind.
    expect(cut.text.includes("�")).toBe(false);
  });
});

describe("the history recorder", () => {
  it("writes one record newest-first with the perf source and an id", async () => {
    const store = fakeStore();
    const recorder = createHistoryRecorder({ store, newId: () => "hist-fixed" });
    const item = await recorder.record(
      input("EXPLAIN (FORMAT JSON) select 1", { parameterized: false, workspace: "/w", errorMessage: "x", status: "error", sqlState: "42P01" }),
    );
    expect(item.id).toBe("hist-fixed");
    expect(item.source).toBe("perf");
    expect(item.startedAt).toBe(1_700_000_000_000);
    const stored = await store.loadHistory("entry-1");
    expect(stored?.version).toBe(1);
    expect(stored?.items).toHaveLength(1);
    expect(stored?.items[0]).toMatchObject({ id: "hist-fixed", source: "perf", status: "error", sqlState: "42P01", workspace: "/w" });
  });

  it("cuts SQL at 32 KiB and records what was removed", async () => {
    const store = fakeStore();
    const recorder = createHistoryRecorder({ store });
    const sql = `select '${"a".repeat(40 * 1024)}'`;
    const item = await recorder.record(input(sql));
    expect(Buffer.byteLength(item.sql, "utf8")).toBeLessThanOrEqual(32 * 1024);
    expect(item.sqlTruncated?.originalBytes).toBe(Buffer.byteLength(sql, "utf8"));
  });

  it("cuts an error message at 2 KiB", async () => {
    const recorder = createHistoryRecorder({ store: fakeStore() });
    const item = await recorder.record(input("select 1", { status: "error", errorMessage: "e".repeat(5000) }));
    expect(Buffer.byteLength(item.errorMessage ?? "", "utf8")).toBeLessThanOrEqual(2 * 1024);
  });

  it("keeps at most 500 records, newest first", async () => {
    const store = fakeStore();
    let counter = 0;
    const recorder = createHistoryRecorder({ store, newId: () => `hist-${String(++counter)}` });
    for (let index = 0; index < HISTORY_MAX_ITEMS + 5; index += 1) {
      await recorder.record(input(`select ${String(index)}`));
    }
    const items = (await store.loadHistory("entry-1"))?.items ?? [];
    expect(items).toHaveLength(HISTORY_MAX_ITEMS);
    expect(items[0]?.id).toBe(`hist-${String(HISTORY_MAX_ITEMS + 5)}`);
    expect(items[items.length - 1]?.id).toBe("hist-6");
  });

  it("keeps the ring under 1 MiB by dropping the oldest", async () => {
    const store = fakeStore();
    let counter = 0;
    const recorder = createHistoryRecorder({ store, newId: () => `hist-${String(++counter)}` });
    for (let index = 0; index < 40; index += 1) {
      await recorder.record(input(`select ${String(index)} -- ${"b".repeat(30 * 1024)}`));
    }
    const record = await store.loadHistory("entry-1");
    const items = record?.items ?? [];
    expect(Buffer.byteLength(JSON.stringify(record), "utf8")).toBeLessThanOrEqual(HISTORY_MAX_BYTES);
    expect(items.length).toBeLessThan(40);
    expect(items[0]?.id).toBe("hist-40");
    // The oldest records are the ones that went.
    expect(items[items.length - 1]?.id).not.toBe("hist-1");
  });

  it("serializes concurrent records for one entry", async () => {
    const store = fakeStore();
    let counter = 0;
    const recorder = createHistoryRecorder({ store, newId: () => `hist-${String(++counter)}` });
    await Promise.all([recorder.record(input("select 1")), recorder.record(input("select 2")), recorder.record(input("select 3"))]);
    const items = (await store.loadHistory("entry-1"))?.items ?? [];
    expect(items).toHaveLength(3);
    expect(new Set(items.map(item => item.id)).size).toBe(3);
  });
});
