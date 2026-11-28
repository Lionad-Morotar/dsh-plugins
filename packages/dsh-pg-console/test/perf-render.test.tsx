// @vitest-environment jsdom
/**
 * The performance panel through a real React root.
 *
 * jsdom has no layout, so the geometry is asserted on the inline percentages
 * the treemap writes (they are computed from the plan, not measured), and the
 * node set is compared against the raw plan the panel itself renders. The API
 * is a scripted fake; the live SQL and the real timings belong to the sandbox
 * and browser suites.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type {
  ExplainFailure,
  ExplainRequest,
  ExplainResponse,
  PerfSortColumn,
  PerfSortOrder,
  PerfStatsResponse,
} from "../src/shared.ts";
import type { PgConsoleApi } from "../src/client/api.ts";
import { bindCopy } from "../src/client/copy.ts";
import { Perf } from "../src/client/perf/Perf.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");

const PLAN = [
  {
    Plan: {
      "Node Type": "Aggregate",
      "Total Cost": 60,
      "Actual Total Time": 0.12,
      "Actual Loops": 1,
      Plans: [
        { "Node Type": "Seq Scan", "Total Cost": 30, "Actual Total Time": 0.03, "Actual Loops": 2 },
        { "Node Type": "Seq Scan", "Total Cost": 25, "Actual Total Time": 0.01, "Actual Loops": 5 },
      ],
    },
  },
];

// A plan with real costs but zero measured time: `LIMIT 0` style. The time
// weights are all zero, and every node still has to reach the DOM.
const PLAN_ZERO = [
  {
    Plan: {
      "Node Type": "Aggregate",
      "Total Cost": 60,
      "Actual Total Time": 0,
      "Actual Loops": 1,
      Plans: [
        { "Node Type": "Seq Scan", "Total Cost": 30, "Actual Total Time": 0, "Actual Loops": 1 },
        { "Node Type": "Seq Scan", "Total Cost": 25, "Actual Total Time": 0, "Actual Loops": 1 },
      ],
    },
  },
];

const ROWS: PerfStatsResponse = {
  ok: true,
  total: 2,
  rows: [
    {
      queryid: "1",
      query: "select count(*) from sandbox_parent",
      calls: "1234",
      total_exec_time: 12.5,
      mean_exec_time: 0.01,
      min_exec_time: 0.005,
      max_exec_time: 0.02,
      rows: "42",
      toplevel: true,
      shared_blks_hit: "10",
      shared_blks_read: "1",
      shared_blks_dirtied: "0",
      shared_blks_written: "0",
      temp_blks_read: "0",
      temp_blks_written: "0",
      blk_read_time: 0.1,
      blk_write_time: 0,
    },
    {
      queryid: "2",
      query: "select 1",
      calls: "7",
      total_exec_time: 0.5,
      mean_exec_time: 0.07,
      min_exec_time: 0.05,
      max_exec_time: 0.1,
      rows: "1",
      toplevel: true,
      shared_blks_hit: "2",
      shared_blks_read: "0",
      shared_blks_dirtied: "0",
      shared_blks_written: "0",
      temp_blks_read: "0",
      temp_blks_written: "0",
      blk_read_time: 0,
      blk_write_time: 0,
    },
  ],
};

interface FakeState {
  readonly stats: PerfStatsResponse;
  /** Override the resolved binding; `null` is the unbound session. */
  readonly bindingEntryId?: string | null;
  explainAnswer: ExplainResponse | ExplainFailure;
  readonly statsCalls: { sort?: PerfSortColumn; order?: PerfSortOrder }[];
  readonly explainCalls: ExplainRequest[];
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
    resolveBinding: async () => ({
      ok: true,
      entryId: state.bindingEntryId === undefined ? "entry-1" : state.bindingEntryId,
      source: "workspace",
      workspacePath: "/work",
    }),
    setBinding: unused,
    setOverride: unused,
    envCandidates: unused,
    probe: unused,
    databases: unused,
    schema: unused,
    ddl: unused,
    execute: unused,
    fetch: unused,
    cell: unused,
    cancel: unused,
    release: unused,
    openSqlSession: unused,
    sqlSession: unused,
    closeSqlSession: unused,
    sessionConfig: unused,
    saveSessionConfig: unused,
    perfStats: async query => {
      state.statsCalls.push({ ...(query.sort === undefined ? {} : { sort: query.sort }), ...(query.order === undefined ? {} : { order: query.order }) });
      return state.stats;
    },
    history: unused,
    deleteHistory: unused,
    clearHistory: unused,
    explain: async request => {
      state.explainCalls.push(request);
      return state.explainAnswer;
    },
    writeCatalog: unused,
    write: unused,
  };
}

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

async function settle(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
  });
}

async function mount(state: FakeState): Promise<void> {
  await act(async () => {
    root.render(createElement(Perf, { api: fakeApi(state), sessionId: "session-a", t }));
  });
  await settle();
}

async function click(selector: string): Promise<void> {
  const element = container.querySelector<HTMLElement>(selector);
  expect(element, selector).not.toBeNull();
  await act(async () => {
    element?.click();
  });
  await settle();
}

function planNodeCount(value: unknown): number {
  const entry = Array.isArray(value) ? value[0] : value;
  const rootPlan = (entry as { Plan?: unknown } | undefined)?.Plan;
  if (typeof rootPlan !== "object" || rootPlan === null) return 0;
  const visit = (node: { Plans?: unknown }): number => {
    const children = Array.isArray(node.Plans) ? node.Plans : [];
    return 1 + children.reduce((sum: number, child: unknown) => sum + (typeof child === "object" && child !== null ? visit(child as { Plans?: unknown }) : 0), 0);
  };
  return visit(rootPlan as { Plans?: unknown });
}

describe("the performance panel", () => {
  it("renders the statistics table with bigint strings and sort headers", async () => {
    const state: FakeState = { stats: ROWS, explainAnswer: { ok: true, executionId: "x", plan: PLAN, analyzed: true, durationMs: 2, historyId: "h1" }, statsCalls: [], explainCalls: [] };
    await mount(state);
    expect(container.querySelectorAll("[data-pgc-perf-row]")).toHaveLength(2);
    const calls = container.querySelector<HTMLElement>("[data-pgc-perf-bigint]");
    expect(calls?.textContent).toBe("1,234");
    expect(calls?.getAttribute("data-pgc-perf-value")).toBe("1234");
    expect(container.querySelectorAll("[data-pgc-perf-sort]")).toHaveLength(4);

    // A new column starts descending; clicking it again flips to ascending.
    await click("[data-pgc-perf-sort='calls']");
    expect(state.statsCalls[state.statsCalls.length - 1]).toEqual({ sort: "calls", order: "desc" });
    await click("[data-pgc-perf-sort='calls']");
    expect(state.statsCalls[state.statsCalls.length - 1]).toEqual({ sort: "calls", order: "asc" });
    expect(container.querySelector("[data-pgc-perf-sort='calls']")?.getAttribute("data-pgc-perf-order")).toBe("asc");
  });

  it("explains the degraded states instead of rendering a broken table", async () => {
    const state: FakeState = {
      stats: { ok: true, rows: [], total: 0, degraded: { reason: "text-restricted" } },
      explainAnswer: { ok: true, executionId: "x", plan: PLAN, analyzed: true, durationMs: 2, historyId: "h1" },
      statsCalls: [],
      explainCalls: [],
    };
    await mount(state);
    const banner = container.querySelector("[data-pgc-perf-degraded]");
    expect(banner?.getAttribute("data-pgc-perf-degraded")).toBe("text-restricted");
    expect(banner?.textContent).toContain("看不到其他用户的查询文本");
    expect(container.textContent).toContain("pg_stat_statements 还没有记录");
  });

  it("draws one treemap box per plan node and scales it by time or cost", async () => {
    const state: FakeState = {
      stats: ROWS,
      explainAnswer: { ok: true, executionId: "x", plan: PLAN, analyzed: true, durationMs: 2, historyId: "h1" },
      statsCalls: [],
      explainCalls: [],
    };
    await mount(state);
    await click("[data-pgc-perf-explain-run]");
    expect(state.explainCalls).toHaveLength(1);
    expect(state.explainCalls[0]).toMatchObject({ entryId: "entry-1", sessionId: "session-a", source: "perf", analyze: true, sql: "select 1" });

    const nodes = container.querySelectorAll("[data-pgc-plan-node]");
    const raw = container.querySelector("[data-pgc-plan-json]")?.textContent ?? "";
    expect(nodes).toHaveLength(planNodeCount(JSON.parse(raw)));
    expect(nodes).toHaveLength(3);

    // Time mode: the two scans are 0.06 and 0.05 of the root's 0.12.
    const areas = () =>
      [...container.querySelectorAll("[data-pgc-plan-node]")].map(node => ({
        name: node.getAttribute("data-pgc-plan-name"),
        area: Number(node.getAttribute("data-pgc-plan-area")),
      }));
    const timeAreas = areas();
    expect(timeAreas.find(node => node.name === "Aggregate")?.area).toBe(1);
    expect(timeAreas.filter(node => node.name === "Seq Scan")[0]?.area).toBeCloseTo(0.5, 4);
    expect(timeAreas.filter(node => node.name === "Seq Scan")[1]?.area).toBeCloseTo(0.05 / 0.12, 4);

    await click("[data-pgc-perf-mode='cost']");
    expect(container.querySelector("[data-pgc-treemap]")?.getAttribute("data-pgc-plan-mode")).toBe("cost");
    const costAreas = areas();
    expect(costAreas.filter(node => node.name === "Seq Scan")[0]?.area).toBeCloseTo(0.5, 4);
    expect(costAreas.filter(node => node.name === "Seq Scan")[1]?.area).toBeCloseTo(25 / 60, 4);
  });

  it("shows Actual Total Time × Loops when a node is hovered", async () => {
    const state: FakeState = {
      stats: ROWS,
      explainAnswer: { ok: true, executionId: "x", plan: PLAN, analyzed: true, durationMs: 2, historyId: "h1" },
      statsCalls: [],
      explainCalls: [],
    };
    await mount(state);
    await click("[data-pgc-perf-explain-run]");
    const scans = [...container.querySelectorAll<HTMLElement>("[data-pgc-plan-node]")].filter(node => node.getAttribute("data-pgc-plan-name") === "Seq Scan");
    const target = scans[0];
    expect(target).toBeDefined();
    await act(async () => {
      target?.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, relatedTarget: null }));
    });
    await settle();
    const detail = container.querySelector("[data-pgc-plan-detail]");
    expect(detail?.getAttribute("data-pgc-plan-total-ms")).toBe("0.06");
    expect(detail?.querySelector("[data-pgc-plan-actual-time]")?.getAttribute("data-pgc-plan-actual-time")).toBe("0.03");
    expect(detail?.querySelector("[data-pgc-plan-loops]")?.getAttribute("data-pgc-plan-loops")).toBe("2");
    expect(detail?.querySelector("[data-pgc-plan-total-time]")?.textContent).toContain("0.06 ms");
  });

  it("shows the plan error with its SQLSTATE and history id", async () => {
    const state: FakeState = {
      stats: ROWS,
      explainAnswer: {
        ok: false,
        error: { kind: "pg", sqlState: "42P01", message: 'relation "missing" does not exist' },
        executionId: "x",
        durationMs: 1,
        historyId: "hist-9",
      },
      statsCalls: [],
      explainCalls: [],
    };
    await mount(state);
    await click("[data-pgc-perf-explain-run]");
    expect(container.querySelector("[data-pgc-explain-sqlstate]")?.getAttribute("data-pgc-explain-sqlstate")).toBe("42P01");
    expect(container.querySelector("[data-pgc-perf-history]")?.getAttribute("data-pgc-perf-history")).toBe("hist-9");
    expect(container.querySelector("[data-pgc-plan-node]")).toBeNull();
  });

  it("renders every plan node even when the time weight is zero", async () => {
    const state: FakeState = {
      stats: ROWS,
      explainAnswer: { ok: true, executionId: "x", plan: PLAN_ZERO, analyzed: true, durationMs: 2, historyId: "h1" },
      statsCalls: [],
      explainCalls: [],
    };
    await mount(state);
    await click("[data-pgc-perf-explain-run]");
    const nodes = [...container.querySelectorAll("[data-pgc-plan-node]")];
    expect(nodes.map(node => node.getAttribute("data-pgc-plan-name"))).toEqual(["Aggregate", "Seq Scan", "Seq Scan"]);
    // An even split keeps each box visible and non-zero rather than collapsing
    // the children into the parent's own remainder.
    for (const node of nodes) expect(Number(node.getAttribute("data-pgc-plan-area"))).toBeGreaterThan(0);
    expect(Number(nodes[0]?.getAttribute("data-pgc-plan-area"))).toBe(1);
  });

  it("says no binding instead of loading forever when the session is unbound", async () => {
    const state: FakeState = {
      stats: ROWS,
      bindingEntryId: null,
      explainAnswer: { ok: true, executionId: "x", plan: PLAN, analyzed: true, durationMs: 2, historyId: "h1" },
      statsCalls: [],
      explainCalls: [],
    };
    await mount(state);
    expect(container.querySelector("[data-pgc-perf-idle]")).not.toBeNull();
    expect(container.querySelector("[role='status']")).toBeNull();
    expect(state.statsCalls).toHaveLength(0);
  });

  it("drops an option that conflicts with ANALYZE instead of sending it", async () => {
    const state: FakeState = {
      stats: ROWS,
      explainAnswer: { ok: true, executionId: "x", plan: PLAN, analyzed: true, durationMs: 2, historyId: "h1" },
      statsCalls: [],
      explainCalls: [],
    };
    await mount(state);
    // Default is ANALYZE on; turn it off to select GENERIC_PLAN, then turn it
    // back on. The checkbox becomes disabled, and the selection must be gone.
    await click("[data-pgc-perf-analyze]");
    await click("[data-pgc-perf-option='generic_plan']");
    await click("[data-pgc-perf-analyze]");
    const generic = container.querySelector<HTMLInputElement>("[data-pgc-perf-option='generic_plan']");
    expect(generic?.disabled).toBe(true);
    expect(generic?.checked).toBe(false);
    await click("[data-pgc-perf-explain-run]");
    expect(state.explainCalls[0]?.options?.generic_plan).toBeUndefined();

    // The same in reverse: WAL is only valid without ANALYZE.
    await click("[data-pgc-perf-analyze]");
    await click("[data-pgc-perf-option='wal']");
    await click("[data-pgc-perf-analyze]");
    expect(container.querySelector<HTMLInputElement>("[data-pgc-perf-option='wal']")?.checked).toBe(false);
    await click("[data-pgc-perf-explain-run]");
    expect(state.explainCalls[1]?.options?.wal).toBeUndefined();
  });

  it("disables the options that conflict with the ANALYZE state", async () => {
    const state: FakeState = { stats: ROWS, explainAnswer: { ok: true, executionId: "x", plan: PLAN, analyzed: true, durationMs: 2, historyId: "h1" }, statsCalls: [], explainCalls: [] };
    await mount(state);
    expect(container.querySelector<HTMLInputElement>("[data-pgc-perf-option='generic_plan']")?.disabled).toBe(true);
    expect(container.querySelector<HTMLInputElement>("[data-pgc-perf-option='wal']")?.disabled).toBe(false);
    await click("[data-pgc-perf-analyze]");
    expect(container.querySelector<HTMLInputElement>("[data-pgc-perf-option='generic_plan']")?.disabled).toBe(false);
    expect(container.querySelector<HTMLInputElement>("[data-pgc-perf-option='wal']")?.disabled).toBe(true);
  });
});
