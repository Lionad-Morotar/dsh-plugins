/**
 * The history service: what one settled submission leaves behind, and the
 * budgets that keep an entry's record bounded.
 *
 * The subject is the stored record, not the API surface: ticket 09 pins the
 * field set (text + metadata, never result rows or parameter values), the
 * truncation rule for oversized SQL, the two budgets that evict oldest-first,
 * and keyset pagination. Every assertion here reads the record through the
 * service so a change to the storage shape cannot pass by only agreeing with
 * itself.
 */
import { describe, expect, it } from "vitest";

import {
  createHistoryService,
  type HistoryService,
  type HistorySettlement,
} from "../src/host/history.ts";
import { openDomainStore, type RegistryStore } from "../src/host/storage.ts";
import {
  HISTORY_MAX_BYTES,
  HISTORY_MAX_ITEMS,
  HISTORY_PAGE_SIZE,
  HISTORY_SQL_MAX_BYTES,
} from "../src/shared.ts";
import { createFakeStorageDomain } from "./support/fake-storage-domain.ts";

/** A store over the fake domain, with the registry's entry list injected. */
async function makeService(options: {
  readonly entries?: readonly string[];
  readonly workspace?: string;
} = {}): Promise<{ service: HistoryService; store: RegistryStore; tables: Map<string, Map<string, unknown>> }> {
  const fake = createFakeStorageDomain();
  const store = await openDomainStore(fake.domain);
  const known = new Set(options.entries ?? ["entry-1"]);
  const service = createHistoryService({
    store,
    entryExists: async entryId => known.has(entryId),
    ...(options.workspace === undefined ? {} : { resolveWorkspace: async () => options.workspace }),
    newId: (() => {
      let next = 0;
      return () => `h-${String(++next)}`;
    })(),
  });
  return { service, store, tables: fake.tables };
}

/** One settlement with the fields these cases never vary. */
function settlement(overrides: Partial<HistorySettlement> = {}): HistorySettlement {
  return {
    entryId: "entry-1",
    dshSessionId: "chat-1",
    sql: "SELECT 1",
    source: "repl",
    status: "ok",
    startedAt: 1_700_000_000_000,
    durationMs: 12,
    ...overrides,
  };
}

describe("history recording", () => {
  it("stores text and metadata newest-first, without results or parameters", async () => {
    const { service, store } = await makeService();
    const first = await service.record(settlement({ rowCount: 3, resultTruncated: true }));
    const second = await service.record(settlement({ sql: "SELECT 2", status: "error", sqlState: "42P01", errorMessage: "relation does not exist" }));

    expect(first).toMatch(/^h-/u);
    expect(second).toMatch(/^h-/u);

    const record = await store.loadHistory("entry-1");
    expect(record?.items.map(item => item.sql)).toEqual(["SELECT 2", "SELECT 1"]);
    const [newest, oldest] = record?.items ?? [];
    expect(newest).toMatchObject({ status: "error", sqlState: "42P01", errorMessage: "relation does not exist", source: "repl", durationMs: 12 });
    expect(oldest).toMatchObject({ rowCount: 3, resultTruncated: true, status: "ok" });
    // The stored item is the wire item: no `rows`, no `params`, no result payload.
    expect(Object.keys(oldest ?? {})).not.toContain("rows");
    expect(Object.keys(oldest ?? {})).not.toContain("params");
  });

  it("carries the workspace realpath and the DSH session's identity, not the session id", async () => {
    const { service, store } = await makeService({ workspace: "/Users/reader/project" });
    await service.record(settlement());
    const record = await store.loadHistory("entry-1");
    expect(record?.items[0]).toMatchObject({ workspace: "/Users/reader/project" });
    expect(JSON.stringify(record)).not.toContain("chat-1");
  });

  it("accepts every source in the closed enum, including perf and data-write", async () => {
    const { service, store } = await makeService();
    for (const source of ["repl", "editor", "data-read", "data-write", "perf"] as const) {
      await service.record(settlement({ source, sql: `SELECT '${source}'` }));
    }
    const record = await store.loadHistory("entry-1");
    expect(record?.items.map(item => item.source)).toEqual(["perf", "data-write", "data-read", "editor", "repl"]);
  });

  it("stores the statement count the writer knows, and omits it when the writer does not", async () => {
    const { service, store } = await makeService();
    // The writer decides what "known" means: a single statement passes nothing.
    await service.record(settlement({ sql: "SELECT 1" }));
    await service.record(settlement({ sql: "SELECT 1; SELECT 2", statementCount: 2 }));
    // A batch that failed on its first statement really executed zero of them.
    await service.record(settlement({ sql: "SELECT * FROM gone; SELECT 2", status: "error", statementCount: 0 }));
    // A batch that failed on its second one produced exactly one result.
    await service.record(settlement({ sql: "SELECT 1; SELECT * FROM gone", status: "error", statementCount: 1 }));

    const items = (await store.loadHistory("entry-1"))?.items ?? [];
    expect(items[3]?.statementCount).toBeUndefined();
    expect(items[2]?.statementCount).toBe(2);
    expect(items[1]?.statementCount).toBe(0);
    expect(items[0]?.statementCount).toBe(1);
  });
});

describe("SQL truncation", () => {
  it("cuts an oversized statement at a code-point boundary and records the original size", async () => {
    const { service, store } = await makeService();
    // Multi-byte characters on both sides of the cut: a byte-wise slice would
    // leave a replacement character and a body that no longer round-trips.
    const sql = `${"a".repeat(HISTORY_SQL_MAX_BYTES - 2)}数据库${"b".repeat(10)}`;
    await service.record(settlement({ sql }));

    const item = (await store.loadHistory("entry-1"))?.items[0];
    expect(item).toBeDefined();
    expect(Buffer.byteLength(item?.sql ?? "", "utf8")).toBeLessThanOrEqual(HISTORY_SQL_MAX_BYTES);
    expect(item?.sqlTruncated?.originalBytes).toBe(Buffer.byteLength(sql, "utf8"));
    expect(item?.sql).not.toContain("�");
    expect(item?.sql.startsWith("a".repeat(100))).toBe(true);
  });

  it("leaves a statement at the limit untouched", async () => {
    const { service, store } = await makeService();
    const sql = "x".repeat(HISTORY_SQL_MAX_BYTES);
    await service.record(settlement({ sql }));
    const item = (await store.loadHistory("entry-1"))?.items[0];
    expect(item?.sql).toHaveLength(HISTORY_SQL_MAX_BYTES);
    expect(item?.sqlTruncated).toBeUndefined();
  });

  it("caps an oversized error message at 2 KiB", async () => {
    const { service, store } = await makeService();
    await service.record(settlement({ status: "error", errorMessage: "误".repeat(2000) }));
    const item = (await store.loadHistory("entry-1"))?.items[0];
    expect(Buffer.byteLength(item?.errorMessage ?? "", "utf8")).toBeLessThanOrEqual(2048);
    expect(item?.errorMessage).not.toContain("�");
  });
});

describe("budgets", () => {
  it(`keeps at most ${String(HISTORY_MAX_ITEMS)} entries per record, dropping the oldest`, async () => {
    const { service, store } = await makeService();
    for (let index = 0; index < HISTORY_MAX_ITEMS + 5; index += 1) {
      await service.record(settlement({ sql: `SELECT ${String(index)}` }));
    }
    const items = (await store.loadHistory("entry-1"))?.items ?? [];
    expect(items).toHaveLength(HISTORY_MAX_ITEMS);
    expect(items[0]?.sql).toBe(`SELECT ${String(HISTORY_MAX_ITEMS + 4)}`);
    expect(items.at(-1)?.sql).toBe("SELECT 5");
  });

  it("drops the oldest until the record fits one MiB, byte budget first", async () => {
    const { service, store } = await makeService();
    const big = "y".repeat(HISTORY_SQL_MAX_BYTES - 1);
    for (let index = 0; index < 40; index += 1) {
      await service.record(settlement({ sql: `${String(index).padStart(2, "0")}${big}` }));
    }
    const record = await store.loadHistory("entry-1");
    expect(record).toBeDefined();
    expect(Buffer.byteLength(JSON.stringify(record), "utf8")).toBeLessThanOrEqual(HISTORY_MAX_BYTES);
    const items = record?.items ?? [];
    expect(items.length).toBeLessThan(40);
    expect(items.length).toBeGreaterThan(20);
    expect(items[0]?.sql.startsWith("39")).toBe(true);
    expect(items.at(-1)?.sql.startsWith("00")).toBe(false);
  });
});

describe("pagination", () => {
  it("answers the newest page by default, fifty at a time, with the total and a more flag", async () => {
    const { service } = await makeService();
    for (let index = 0; index < 120; index += 1) {
      await service.record(settlement({ sql: `SELECT ${String(index)}` }));
    }
    const page = await service.read({ entryId: "entry-1" });
    expect(page).toMatchObject({ ok: true });
    if (!("items" in page)) throw new Error("expected a page");
    expect(page.items).toHaveLength(HISTORY_PAGE_SIZE);
    expect(page.items[0]?.sql).toBe("SELECT 119");
    expect(page.total).toBe(120);
    expect(page.hasMore).toBe(true);
    expect(page.storage).toBe("domain");
  });

  it("uses the last id of the previous page as the keyset cursor", async () => {
    const { service } = await makeService();
    for (let index = 0; index < 70; index += 1) {
      await service.record(settlement({ sql: `SELECT ${String(index)}` }));
    }
    const first = await service.read({ entryId: "entry-1" });
    if (!("items" in first)) throw new Error("expected a page");
    const cursor = first.items.at(-1)?.id;
    expect(typeof cursor).toBe("string");

    const second = await service.read({ entryId: "entry-1", before: cursor });
    if (!("items" in second)) throw new Error("expected a page");
    expect(second.items).toHaveLength(20);
    expect(second.items[0]?.sql).toBe("SELECT 19");
    expect(second.hasMore).toBe(false);
    // No overlap and no gap between the two pages.
    expect(second.items.map(item => item.id)).not.toContain(cursor);
  });

  it("answers an empty page when the cursor is gone, rather than restarting", async () => {
    const { service } = await makeService();
    await service.record(settlement());
    const page = await service.read({ entryId: "entry-1", before: "h-unknown" });
    if (!("items" in page)) throw new Error("expected a page");
    expect(page.items).toEqual([]);
    expect(page.hasMore).toBe(false);
    expect(page.total).toBe(1);
  });

  it("refuses an unknown entry with the gateway envelope", async () => {
    const { service } = await makeService();
    const page = await service.read({ entryId: "entry-missing" });
    expect(page).toMatchObject({ ok: false, error: { kind: "gateway", code: "entry-not-found" } });
  });
});

describe("deletion", () => {
  it("deletes one entry by id and leaves the rest in order", async () => {
    const { service, store } = await makeService();
    await service.record(settlement({ sql: "SELECT 1" }));
    const id = await service.record(settlement({ sql: "SELECT 2" }));
    await service.record(settlement({ sql: "SELECT 3" }));

    const answer = await service.delete({ entryId: "entry-1", id: id ?? "" });
    expect(answer).toEqual({ ok: true });
    const items = (await store.loadHistory("entry-1"))?.items ?? [];
    expect(items.map(item => item.sql)).toEqual(["SELECT 3", "SELECT 1"]);
  });

  it("answers history-not-found for an id that is not in the record", async () => {
    const { service } = await makeService();
    await service.record(settlement());
    const answer = await service.delete({ entryId: "entry-1", id: "h-missing" });
    expect(answer).toMatchObject({ ok: false, error: { kind: "gateway", code: "history-not-found" } });
  });

  it("clears one entry's history and reports how many went", async () => {
    const { service, store } = await makeService();
    await service.record(settlement());
    await service.record(settlement());

    const answer = await service.clear("entry-1");
    expect(answer).toEqual({ ok: true, deleted: 2 });
    // An empty record is removed, mirroring session_config: absence and empty
    // are the same state.
    expect(await store.loadHistory("entry-1")).toBeUndefined();
    expect(await store.countHistory("entry-1")).toBe(0);
  });

  it("refuses to clear an unknown entry", async () => {
    const { service } = await makeService();
    const answer = await service.clear("entry-missing");
    expect(answer).toMatchObject({ ok: false, error: { kind: "gateway", code: "entry-not-found" } });
  });
});

describe("persistence edges", () => {
  it("serialises concurrent records for one entry instead of losing one", async () => {
    const { service, store } = await makeService();
    await Promise.all(Array.from({ length: 25 }, (_, index) => service.record(settlement({ sql: `SELECT ${String(index)}` }))));
    const items = (await store.loadHistory("entry-1"))?.items ?? [];
    expect(items).toHaveLength(25);
    expect(new Set(items.map(item => item.sql)).size).toBe(25);
  });

  it("treats a corrupt stored record as absence, never as a fatal read", async () => {
    const { service, tables } = await makeService();
    const historyTable = tables.get("history");
    historyTable?.set("entry-1", { version: 1, items: "not-an-array" });
    const page = await service.read({ entryId: "entry-1" });
    expect(page).toMatchObject({ ok: true, items: [], total: 0, hasMore: false });
    // A new record still lands and is readable: the bad one did not wedge writes.
    await service.record(settlement({ sql: "SELECT after" }));
    const next = await service.read({ entryId: "entry-1" });
    if (!("items" in next)) throw new Error("expected a page");
    expect(next.items.map(item => item.sql)).toEqual(["SELECT after"]);
  });

  it("does not resurrect a deleted entry's record", async () => {
    // A settlement can land after the entry's cascade finished; the cascade
    // deleted the record, and writing now would leave an orphan until the next
    // domain-open sweep. The check runs inside the entry's write queue, after
    // any earlier settlement, so a delete that completed first wins.
    const { service, store } = await makeService({ entries: [] });
    const id = await service.record(settlement());
    expect(id).toBeUndefined();
    expect(await store.loadHistory("entry-1")).toBeUndefined();
  });

  it("never fails the caller when the store write throws", async () => {
    const { store, tables } = await makeService();
    const failing: RegistryStore = {
      ...store,
      putHistory: async () => {
        throw new Error("disk full");
      },
    };
    const service = createHistoryService({ store: failing, entryExists: async () => true, newId: () => "h-x" });
    await expect(service.record(settlement())).resolves.toBeUndefined();
    expect(tables.get("history")?.size ?? 0).toBe(0);
  });
});
