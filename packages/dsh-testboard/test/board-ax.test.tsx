// @vitest-environment jsdom
/**
 * The board's reading and keyboard affordances for a reader who is not
 * hovering three-pixel bars: what the tick matrix says in text, what a failed
 * case's detail says, where the empty right pane sends the reader, and how the
 * row menu is reached without a pointer.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { TestSnapshot } from "../src/client/model.ts";
import type { TestboardRuntime } from "../src/client/runtime.ts";
import { createTestboardView, type TestboardViewStrings } from "../src/client/view.tsx";
import type { TestboardState } from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const STRINGS = {
  title: "测试",
  subtitle: "demo · pnpm test",
  ago: "ago",
  passed: "passed",
  failed: "failed",
  took: "took",
  filterAll: "全部",
  filterFailed: "失败",
  searchPlaceholder: "搜索文件名",
  sortFailFirst: "失败优先",
  sortSlowFirst: "耗时优先",
  peak: "peak",
  perSecond: "/s",
  empty: "没有匹配的测试文件。",
  cases: "用例",
  detailEmpty: "选择左侧测试文件查看代码与详情",
  detailFirstFailure: "查看第一个失败",
  line: "行",
  sourceMissing: "该文件的源码不在快照里。",
  paneResize: "调整用例列表宽度",
  paneResizeHint: "hint",
  listLabel: "测试文件与用例",
  runAll: "运行全部",
  cancel: "取消",
  runFile: "运行",
  running: "运行中",
  notRunYet: "尚未运行",
  notRunYetHint: "hint",
  noSession: "no session",
  errorNoSession: "no session",
  errorUnknownWorkspace: "unknown",
  errorNoRunner: "no runner",
  errorNoSubprocess: "no subprocess",
  errorBusy: "busy",
  errorBadScope: "bad scope",
  errorRunFailed: "run failed",
  rerunning: "重跑中",
  finished: "测试完成",
  failing: "个失败",
  run: "Run",
  rerun: "Rerun",
  tests: "tests",
  chartTitle: "chart",
  chartPassed: "通过",
  chartFailed: "失败",
  chartSecond: "秒",
  chartFloor: "floor",
  fixing: "正在修复",
  fixingModel: "模型",
  menuReference: "引用",
  menuRunFile: "运行此文件",
  menuCopyPath: "复制路径",
  referenceNoSession: "no session",
  referenceNoComposer: "no composer",
  referenceNoSource: "no source",
  menuRunInFlight: "running",
  noticeReferenced: "ok",
  noticeReferencedText: "ok",
  noticeReferenceFailed: "failed",
  noticeCopied: "copied",
  noticeCopyFailed: "copy failed",
  fromCache: "上次运行",
  historyLabel: "测试数据",
  historyLatest: "最新运行",
  historyScoped: "文件级",
  errorRunMissing: "missing",
  expandDirectory: "展开目录",
  collapseDirectory: "收起目录",
} as TestboardViewStrings;

const PASSING = "packages/demo/test/a.test.ts";
const FAILING = "packages/demo/test/b.test.ts";

function snapshotOf(withFailure: boolean): TestSnapshot {
  return {
    version: 2,
    statusSource: "vitest",
    packages: [
      {
        name: "demo",
        files: [
          {
            path: PASSING,
            cases: [
              { path: PASSING, line: 3, name: "adds", status: "passed", durationMs: 2 },
              { path: PASSING, line: 7, name: "subtracts", status: "passed", durationMs: 3 },
            ],
          },
          {
            path: FAILING,
            cases: [
              { path: FAILING, line: 2, name: "keeps order", status: "passed", durationMs: 1 },
              withFailure
                ? {
                    path: FAILING,
                    line: 9,
                    name: "rounds half up",
                    status: "failed",
                    durationMs: 4,
                    message: "AssertionError: expected 2 to be 3 // Object.is equality",
                  }
                : { path: FAILING, line: 9, name: "rounds half up", status: "passed", durationMs: 4 },
            ],
          },
        ],
      },
    ],
  } as TestSnapshot;
}

function runtimeOf(state: TestboardState): TestboardRuntime {
  return {
    loadState: async () => state,
    listRuns: async () => [],
    startRun: async () => ({ ok: true, runId: "run-1" }),
    cancelRun: async () => true,
    loadSource: async () => "line\n".repeat(12),
  };
}

describe("board text equivalents and keyboard reach", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
  });

  async function mount(withFailure = true): Promise<void> {
    const View = createTestboardView({
      strings: STRINGS,
      runtime: runtimeOf({ snapshot: snapshotOf(withFailure), workspaceName: "demo" }),
      loadEditor: () => new Promise<never>(() => {}),
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "session-1" }));
    });
    for (let attempt = 0; attempt < 100 && host.querySelector('[data-testid="file-row"]') === null; attempt += 1) {
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 5));
      });
    }
  }

  function list(): HTMLElement {
    const found = host.querySelector<HTMLElement>('[data-testid="lanes"]');
    if (found === null) throw new Error("no list");
    return found;
  }

  function row(path: string): HTMLElement {
    const found = host.querySelector<HTMLElement>(`[data-testid="file-row"][data-path="${path}"]`);
    if (found === null) throw new Error(`no row ${path}`);
    return found;
  }

  async function key(target: HTMLElement, init: KeyboardEventInit): Promise<void> {
    await act(async () => {
      target.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init }));
    });
  }

  it("states each file's tick matrix as counts in text, not only as coloured bars", async () => {
    await mount();
    const matrix = row(FAILING).querySelector('[data-testid="tick-matrix"]');
    expect(matrix?.getAttribute("role")).toBe("img");
    expect(matrix?.getAttribute("aria-label")).toBe("1 passed · 1 failed");
    expect(row(PASSING).querySelector('[data-testid="tick-matrix"]')?.getAttribute("aria-label")).toBe("2 passed");
    // A passing bar is a three-pixel hover target; its name is one keystroke
    // away in the case list. A failing bar keeps its name, because that is the
    // one a reader scans the row for.
    const ticks = [...row(FAILING).querySelectorAll('[data-testid="tick"]')];
    expect(ticks[0]?.hasAttribute("title")).toBe(false);
    expect(ticks[1]?.getAttribute("title")).toBe("rounds half up");
  });

  it("shows the runner's own failure message for a failed case", async () => {
    await mount();
    await act(async () => row(FAILING).click());
    const failed = host.querySelector<HTMLElement>('[data-testid="case-item"][data-status="failed"]');
    if (failed === null) throw new Error("no failed case");
    await act(async () => failed.click());
    const error = host.querySelector('[data-tst="detail-case-error"]');
    expect(error?.textContent).toBe("AssertionError: expected 2 to be 3 // Object.is equality");
    expect(error?.textContent).not.toContain("to hold");
  });

  it("offers the first failure from the empty detail pane and lands on it", async () => {
    await mount();
    const jump = host.querySelector<HTMLButtonElement>('[data-testid="detail-first-failure"]');
    expect(jump?.textContent).toContain(STRINGS.detailFirstFailure);
    if (jump === null) throw new Error("no first-failure action");
    await act(async () => jump.click());
    const detail = host.querySelector('[data-testid="detail-case"]');
    expect(detail?.getAttribute("data-status")).toBe("failed");
    expect(detail?.querySelector('[data-tst="detail-case-name"]')?.textContent).toBe("rounds half up");
    // The reader continues with the arrow keys from the case they landed on.
    expect(document.activeElement).toBe(list());
  });

  it("does not offer a failure jump when nothing failed", async () => {
    await mount(false);
    expect(host.querySelector('[data-testid="detail-empty"]')?.textContent).toContain(STRINGS.detailEmpty);
    expect(host.querySelector('[data-testid="detail-first-failure"]')).toBeNull();
  });

  it("opens the selected row's menu from the keyboard and gives focus back on Escape", async () => {
    await mount();
    list().focus();
    await key(list(), { key: "ArrowDown" });
    await key(list(), { key: "F10", shiftKey: true });
    const menu = host.querySelector('[data-testid="tb-menu"]');
    expect(menu).not.toBeNull();
    expect(document.activeElement?.getAttribute("data-testid")).toBe("tb-menu-item");
    await key(document.activeElement as HTMLElement, { key: "Escape" });
    expect(host.querySelector('[data-testid="tb-menu"]')).toBeNull();
    expect(document.activeElement).toBe(list());
  });

  it.each([
    ["copy path", "copy.path"],
    ["run this file", "run.file"],
  ])("gives focus back to the list after choosing %s from a keyboard-opened menu", async (_label, action) => {
    await mount();
    list().focus();
    await key(list(), { key: "ArrowDown" });
    await key(list(), { key: "F10", shiftKey: true });
    const item = host.querySelector<HTMLButtonElement>(`[data-testid="tb-menu-item"][data-action="${action}"]`);
    if (item === null) throw new Error(`no ${action} item`);
    item.focus();
    // Enter on a focused button is a click.
    await act(async () => item.click());
    expect(host.querySelector('[data-testid="tb-menu"]')).toBeNull();
    expect(document.activeElement).toBe(list());
  });

  it("opens the menu with the ContextMenu key too", async () => {
    await mount();
    list().focus();
    await key(list(), { key: "ArrowDown" });
    await key(list(), { key: "ContextMenu" });
    expect(host.querySelector('[data-testid="tb-menu"]')).not.toBeNull();
  });
});
