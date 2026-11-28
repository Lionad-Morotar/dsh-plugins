// @vitest-environment jsdom
/**
 * The history panel through a real React root.
 *
 * The subject is the loadability rule and the actions around it: a write batch
 * and a parameterised submission render no load button at all, everything else
 * loads text into the composer without executing it, and the clear action takes
 * two presses. A located entry (the perf panel's explain result) is walked to
 * across pages, highlighted, and scrolled into view.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type {
  DomainErrorResponse,
  ExecuteRequest,
  ExecuteResponse,
  HistoryItem,
  HistoryResponse,
} from "../src/shared.ts";
import type { HistoryApiQuery, PgConsoleApi } from "../src/client/api.ts";
import { bindCopy } from "../src/client/copy.ts";
import { History } from "../src/client/history/History.tsx";
import { HISTORY_UI_KEY } from "../src/client/history/ui.ts";
import { Repl } from "../src/client/repl/Repl.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");

/** What the scripted gateway answers, and what the panel asked for. */
interface FakeState {
  pages: HistoryResponse[];
  queries: HistoryApiQuery[];
  deletes: { entryId: string; id: string }[];
  clears: string[];
  /** Executions the panel must never issue: loading is not running. */
  executes: ExecuteRequest[];
  deleteAnswer?: { ok: true } | DomainErrorResponse;
  clearAnswer?: { ok: true; deleted: number } | DomainErrorResponse;
}

function item(overrides: Partial<HistoryItem> = {}): HistoryItem {
  return {
    id: "h-1",
    startedAt: 1_700_000_000_000,
    durationMs: 12,
    sql: "SELECT 1",
    source: "repl",
    status: "ok",
    ...overrides,
  };
}

function page(items: HistoryItem[], overrides: Partial<HistoryResponse> = {}): HistoryResponse {
  return { ok: true, items, total: items.length, hasMore: false, storage: "domain", ...overrides };
}

function fakeApi(state: FakeState): PgConsoleApi {
  const unused = async (): Promise<never> => {
    throw new Error("not used in this suite");
  };
  return {
    registry: unused,
    saveInstance: unused,
    deleteInstance: unused,
    saveEntry: unused,
    deleteEntry: unused,
    resolveBinding: unused,
    setBinding: unused,
    setOverride: unused,
    envCandidates: unused,
    probe: unused,
    databases: unused,
    schema: unused,
    ddl: unused,
    execute: async (request: ExecuteRequest): Promise<ExecuteResponse> => {
      state.executes.push(request);
      return { ok: true, executionId: request.executionId, results: [], durationMs: 1 };
    },
    fetch: unused,
    cell: unused,
    cancel: unused,
    release: unused,
    sessionConfig: unused,
    saveSessionConfig: unused,
    openSqlSession: unused,
    sqlSession: unused,
    closeSqlSession: unused,
    history: async (query: HistoryApiQuery): Promise<HistoryResponse | DomainErrorResponse> => {
      state.queries.push(query);
      const next = state.pages.shift();
      if (next === undefined) throw new Error("no scripted page left");
      return next;
    },
    deleteHistory: async (entryId, id) => {
      state.deletes.push({ entryId, id });
      return state.deleteAnswer ?? { ok: true };
    },
    perfStats: unused,
    explain: unused,
    writeCatalog: unused,
    write: unused,
    clearHistory: async entryId => {
      state.clears.push(entryId);
      return state.clearAnswer ?? { ok: true, deleted: 0 };
    },
  };
}

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  localStorage.clear();
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.restoreAllMocks();
});

function state(overrides: Partial<FakeState> = {}): FakeState {
  return { pages: [], queries: [], deletes: [], clears: [], executes: [], ...overrides };
}

async function mount(options: {
  readonly state: FakeState;
  readonly entryId?: string | null;
  readonly focus?: { readonly id: string; readonly nonce: number };
}): Promise<{ readonly loaded: string[] }> {
  const loaded: string[] = [];
  await act(async () => {
    root.render(
      createElement(History, {
        api: fakeApi(options.state),
        entryId: options.entryId === undefined ? "entry-1" : options.entryId,
        t,
        slot: "repl",
        onLoad: sql => loaded.push(sql),
        ...(options.focus === undefined ? {} : { focus: options.focus }),
      }),
    );
  });
  await settle();
  return { loaded };
}

/** Press the history toggle the way a reader would. */
async function open(): Promise<void> {
  const target = container.querySelector<HTMLButtonElement>("[data-pgc-action='toggle-history']");
  await act(async () => {
    target?.click();
  });
  await settle();
}

async function settle(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

function rows(): HTMLElement[] {
  return [...container.querySelectorAll<HTMLElement>("[data-pgc-history-row]")];
}

function rowOf(id: string): HTMLElement {
  const row = container.querySelector<HTMLElement>(`[data-pgc-history-row][data-pgc-history-id='${id}']`);
  if (row === null) throw new Error(`no row ${id}`);
  return row;
}

function buttonIn(row: HTMLElement, action: string): HTMLButtonElement | undefined {
  return row.querySelector<HTMLButtonElement>(`[data-pgc-action='${action}']`) ?? undefined;
}

describe("history panel", () => {
  it("stays closed until toggled, then reads one page for the entry", async () => {
    const fake = state({ pages: [page([item()])] });
    await mount({ state: fake });
    expect(fake.queries).toHaveLength(0);
    expect(container.querySelector("[data-pgc-history-open='false']")).not.toBeNull();

    await open();
    expect(fake.queries[0]).toMatchObject({ entryId: "entry-1", limit: 50 });
    expect(rows()).toHaveLength(1);
    expect(container.querySelector("[data-pgc-history-open='true']")).not.toBeNull();
  });

  it("renders source, status, statement count, rows, duration and the exact start time", async () => {
    const fake = state({
      pages: [
        page([
          item({
            id: "h-1",
            source: "editor",
            status: "error",
            statementCount: 3,
            rowCount: 7,
            durationMs: 88,
            sqlState: "42P01",
            errorMessage: 'relation "gone" does not exist',
          }),
        ]),
      ],
    });
    await mount({ state: fake });
    await open();
    const row = rowOf("h-1");
    expect(row.dataset["pgcHistorySource"]).toBe("editor");
    expect(row.dataset["pgcHistoryStatus"]).toBe("error");
    expect(row.dataset["pgcHistoryFocus"]).toBe("false");
    expect(row.querySelector("[data-pgc-history-statements]")?.textContent).toBe("3 条语句");
    expect(row.querySelector("[data-pgc-history-rows]")?.textContent).toBe("7 行");
    expect(row.querySelector("[data-pgc-history-time]")?.getAttribute("data-pgc-history-time")).toBe("1700000000000");
    expect(row.querySelector("[data-pgc-history-time]")?.textContent).toMatch(/^\d{2}:\d{2}:\d{2}$/u);
    expect(row.textContent).toContain("88 ms");
    expect(row.querySelector("[data-pgc-history-message]")?.textContent).toBe('relation "gone" does not exist');
  });

  it("reads an absent statement count as one statement", async () => {
    await mount({ state: state({ pages: [page([item({ id: "h-single" })])] }) });
    await open();
    expect(rowOf("h-single").querySelector("[data-pgc-history-statements]")?.textContent).toBe("1 条语句");
  });

  it("loads a complete statement into the composer without executing it", async () => {
    const fake = state({ pages: [page([item({ id: "h-load", sql: "SELECT 42" })])] });
    const { loaded } = await mount({ state: fake });
    await open();
    const load = buttonIn(rowOf("h-load"), "load-history");
    expect(load).toBeDefined();
    await act(async () => {
      load?.click();
    });
    await settle();
    expect(loaded).toEqual(["SELECT 42"]);
    expect(fake.executes).toHaveLength(0);
    expect(container.querySelector("[data-pgc-history-notice]")?.textContent).toContain("按运行才会执行");
  });

  it("offers no load button for a write batch, and clicking the row runs nothing", async () => {
    const fake = state({
      pages: [
        page([
          item({
            id: "h-write",
            source: "data-write",
            parameterized: true,
            statementCount: 2,
            rowCount: 2,
            sql: "UPDATE t SET a = $1 WHERE id = $2;",
          }),
        ]),
      ],
    });
    const { loaded } = await mount({ state: fake });
    await open();
    const row = rowOf("h-write");
    expect(buttonIn(row, "load-history")).toBeUndefined();
    // The audit line explains why, and the row still shows the audit facts.
    expect(row.querySelector("[data-pgc-history-audit]")?.textContent).toContain("审计只读");
    expect(row.textContent).toContain("2 条语句");

    await act(async () => {
      row.querySelector<HTMLElement>("[data-pgc-history-sql]")?.click();
      row.click();
    });
    await settle();
    expect(fake.executes).toHaveLength(0);
    expect(loaded).toEqual([]);
  });

  it("offers no load button for a parameterised read either, and one for a plain read", async () => {
    await mount({
      state: state({
        pages: [
          page([
            item({ id: "h-param", source: "data-read", parameterized: true, sql: "SELECT * FROM t WHERE id = $1" }),
            item({ id: "h-plain", source: "data-read", sql: "SELECT * FROM t" }),
            item({ id: "h-perf", source: "perf", sql: "EXPLAIN SELECT 1" }),
          ]),
        ],
      }),
    });
    await open();
    expect(buttonIn(rowOf("h-param"), "load-history")).toBeUndefined();
    expect(buttonIn(rowOf("h-plain"), "load-history")).toBeDefined();
    expect(buttonIn(rowOf("h-perf"), "load-history")).toBeDefined();
  });

  it("marks a truncated statement with the original size", async () => {
    await mount({
      state: state({ pages: [page([item({ id: "h-cut", sqlTruncated: { originalBytes: 40_000 } })])] }),
    });
    await open();
    const marker = rowOf("h-cut").querySelector("[data-pgc-history-truncated]");
    expect(marker?.getAttribute("data-pgc-history-truncated")).toBe("40000");
    expect(marker?.textContent).toContain("40000");
  });

  it("pages older entries with the last id as the keyset cursor", async () => {
    const fake = state({
      pages: [
        page([item({ id: "h-2", sql: "SELECT 2" }), item({ id: "h-1", sql: "SELECT 1" })], { total: 3, hasMore: true }),
        page([item({ id: "h-0", sql: "SELECT 0" })], { total: 3, hasMore: false }),
      ],
    });
    await mount({ state: fake });
    await open();
    const more = container.querySelector<HTMLButtonElement>("[data-pgc-action='history-more']");
    expect(more).not.toBeNull();
    await act(async () => {
      more?.click();
    });
    await settle();
    expect(fake.queries[1]).toMatchObject({ entryId: "entry-1", limit: 50, before: "h-1" });
    expect(rows().map(row => row.dataset["pgcHistoryId"])).toEqual(["h-2", "h-1", "h-0"]);
    expect(container.querySelector("[data-pgc-action='history-more']")).toBeNull();
  });

  it("deletes one entry and drops the row without refetching", async () => {
    const fake = state({ pages: [page([item({ id: "h-2" }), item({ id: "h-1" })])] });
    await mount({ state: fake });
    await open();
    await act(async () => {
      buttonIn(rowOf("h-2"), "delete-history")?.click();
    });
    await settle();
    expect(fake.deletes).toEqual([{ entryId: "entry-1", id: "h-2" }]);
    expect(rows().map(row => row.dataset["pgcHistoryId"])).toEqual(["h-1"]);
  });

  it("clears only on the second press, and empties the list", async () => {
    const fake = state({ pages: [page([item({ id: "h-1" })])], clearAnswer: { ok: true, deleted: 1 } });
    await mount({ state: fake });
    await open();
    const clear = container.querySelector<HTMLButtonElement>("[data-pgc-action='clear-history']");
    expect(clear).not.toBeNull();
    await act(async () => {
      clear?.click();
    });
    await settle();
    // The first press only arms the button.
    expect(fake.clears).toEqual([]);
    expect(clear?.getAttribute("data-pgc-history-confirm")).toBe("true");
    expect(clear?.textContent).toBe("确认清空");

    await act(async () => {
      clear?.click();
    });
    await settle();
    expect(fake.clears).toEqual(["entry-1"]);
    expect(rows()).toHaveLength(0);
    expect(container.querySelector("[data-pgc-history-empty]")).not.toBeNull();
  });

  it("locates an entry by id across pages, highlights it and scrolls to it", async () => {
    const scrolled: string[] = [];
    Element.prototype.scrollIntoView = function scrollIntoView(this: Element): void {
      scrolled.push(this.getAttribute("data-pgc-history-id") ?? "");
    };
    const fake = state({
      pages: [
        page([item({ id: "h-9" }), item({ id: "h-8" })], { total: 3, hasMore: true }),
        page([item({ id: "h-7", source: "perf", sql: "EXPLAIN ANALYZE SELECT 1" })], { total: 3, hasMore: false }),
      ],
    });
    await mount({ state: fake, focus: { id: "h-7", nonce: 1 } });
    await open();
    const row = rowOf("h-7");
    expect(row.dataset["pgcHistoryFocus"]).toBe("true");
    expect(scrolled).toEqual(["h-7"]);
    expect(fake.queries[1]).toMatchObject({ before: "h-8" });
  });

  it("clears the list when the session's binding disappears", async () => {
    // Rows belong to one connection entry. If the chat session loses its
    // binding, the previous entry's statements must not stay on screen where a
    // click could load another database's SQL into this session.
    const fake = state({ pages: [page([item({ id: "h-a" })])] });
    await mount({ state: fake });
    await open();
    expect(rows()).toHaveLength(1);

    await act(async () => {
      root.render(
        createElement(History, {
          api: fakeApi(fake),
          entryId: null,
          t,
          slot: "repl",
          onLoad: () => undefined,
        }),
      );
    });
    await settle();
    expect(rows()).toHaveLength(0);
    expect(container.querySelector("[data-pgc-history-no-entry]")).not.toBeNull();
  });

  it("shows zero statements for a batch that failed before its first result", async () => {
    await mount({ state: state({ pages: [page([item({ id: "h-zero", status: "error", statementCount: 0 })])] }) });
    await open();
    expect(rowOf("h-zero").querySelector("[data-pgc-history-statements]")?.textContent).toBe("0 条语句");
  });

  it("says history is stored per entry when the session has none", async () => {
    const fake = state();
    await mount({ state: fake, entryId: null });
    await open();
    expect(fake.queries).toHaveLength(0);
    expect(container.querySelector("[data-pgc-history-no-entry]")?.textContent).toContain("绑定");
  });

  it("lets the host panel hand a focus down to the list", async () => {
    // The seam the perf tab uses: it owns an id from an explain response and
    // passes it through; the REPL forwards it to the list without knowing what
    // produced it.
    const fake = state({ pages: [page([item({ id: "h-explain", source: "perf", sql: "EXPLAIN SELECT 1" })])] });
    const api: PgConsoleApi = {
      ...fakeApi(fake),
      resolveBinding: async () => ({ ok: true, entryId: "entry-1", source: "workspace", workspacePath: "/work" }),
    };
    await act(async () => {
      root.render(createElement(Repl, { api, sessionId: "session-a", t, historyFocus: { id: "h-explain", nonce: 1 } }));
    });
    await settle();
    await open();
    expect(rowOf("h-explain").dataset["pgcHistoryFocus"]).toBe("true");
  });

  it("remembers the open flag per panel slot", async () => {
    await mount({ state: state({ pages: [page([])] }) });
    await open();
    const stored = JSON.parse(localStorage.getItem(HISTORY_UI_KEY) ?? "{}") as { repl?: boolean; editor?: boolean };
    expect(stored).toMatchObject({ version: 1, repl: true, editor: false });
  });
});
