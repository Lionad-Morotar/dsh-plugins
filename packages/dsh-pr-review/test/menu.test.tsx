// @vitest-environment jsdom
/**
 * The panel's right-click gestures: the row menus and the pull header's open
 * action.
 *
 * jsdom lays nothing out, so the cases pin what a reader can observe: the menu
 * exists, its rows read exactly as the Chinese dictionary spells them, the
 * action lands on the row the gesture named rather than the selected one, and
 * closing hands the keyboard back to that row. Clipboard and window.open are
 * stubs; the point is which URL and which facts travel, not the browser's
 * implementation of either.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from "vitest";

import { createPrReviewView, type ConversationViewProps, type PrReviewViewOptions } from "../src/client/view.tsx";
import * as detailChunk from "../src/client/detail-chunk.tsx";
import { PR_REFERENCE_SOURCE, type PrReferenceWiring } from "../src/client/interop.ts";
import type { PrReviewRuntime } from "../src/client/runtime.ts";
import type {
  CompareFilesResult,
  CredentialStatus,
  FileDiffResult,
  PullDetail,
  PullDetailResult,
  PullListResult,
  PullSummary,
  RepoDefaultResult,
} from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** The view's strings; the menu labels are the Chinese dictionary's values. */
const STRINGS: PrReviewViewOptions["strings"] = {
  title: "Gitee PR",
  repoLabel: "仓库",
  repoPlaceholder: "owner/repo",
  load: "加载",
  refresh: "重新读取",
  credentialConfigured: "凭据已配置",
  credentialMissing: "未配置凭据",
  loading: "加载中",
  idleTitle: "输入 Gitee 仓库开始评审",
  idleHint: "形如 owner/repo；默认取当前工作区的 Gitee 远端。",
  listEmpty: "没有开放的 PR",
  listEmptyHint: "这个仓库当前没有开放的拉取请求。",
  pullsCount: "{count} 个开放 PR",
  truncated: "列表已截断，仅显示前 100 条",
  detailEmpty: "选择左侧一个 PR 开始评审",
  filesCount: "{count} 个改动文件",
  filesTruncated: "对比已截断，仅显示部分文件",
  filesEmpty: "这个 PR 没有文件改动",
  diffEmpty: "选择左侧一个文件查看改动",
  diffTruncated: "补丁已截断，仅显示变更块",
  diffBinary: "二进制文件 {size}",
  diffUnknownSize: "未知大小",
  diffNoChange: "该文件没有可显示的差异",
  diffBadRequest: "无法读取该文件",
  assigneesLabel: "评审人",
  testersLabel: "测试人",
  mergeableConflict: "存在冲突",
  accepted: "已接受",
  pendingReview: "待评审",
  fileStatusAdded: "新增",
  fileStatusModified: "修改",
  fileStatusRemoved: "删除",
  fileStatusRenamed: "重命名",
  fileStatusUnknown: "未知",
  stateOpen: "开放",
  stateClosed: "已关闭",
  stateMerged: "已合并",
  stateUnknown: "未知",
  draft: "草稿",
  errorNoCredential: "未配置 Gitee 凭据，请先在宿主凭据中配置后再加载。",
  errorUnauthorized: "凭据无效或权限不足",
  errorNotFound: "仓库或 PR 不存在（私有仓库需要可访问的凭据）",
  errorRateLimited: "Gitee 接口限流，请稍后重试",
  errorTooLarge: "响应过大，已中止读取",
  errorTimeout: "读取超时",
  errorUpstream: "Gitee 读取失败",
  errorBadRequest: "仓库格式不正确，应为 owner/repo",
  errorUnreadable: "宿主读取失败",
  errorUnknown: "读取列表时出错",
  commentsGeneral: "总评",
  detailUnavailable: "详情组件加载失败",
  detailRetry: "重试",
  quotePull: "引用",
  metaExpand: "展开描述",
  metaCollapse: "收起描述",
  quoteFile: "引用文件",
  quoteLines: "引用行",
  referenceFailed: "引用写入失败",
  splitResize: "调整队列宽度",
  splitResizeHint: "拖拽调整队列宽度，双击恢复默认",
  overallResize: "调整总评高度",
  overallResizeHint: "拖拽调整总评高度，双击恢复默认",
  openInBrowser: "在浏览器中打开",
  copyPullLink: "复制 PR 链接",
  copyPath: "复制路径",
  quoteToInput: "引用到输入框",
  copyFailed: "复制失败，请手动复制",
  openBlocked: "新标签可能被浏览器拦截，请允许本站弹出窗口后重试",
};

function makePull(overrides: Partial<PullSummary> & { number: number }): PullSummary {
  return {
    title: `pull ${String(overrides.number)}`,
    authorLogin: "someone",
    authorName: "",
    state: "open",
    draft: false,
    mergeable: true,
    head: { ref: "topic", sha: "a".repeat(40), label: "someone:topic" },
    base: { ref: "main", sha: "b".repeat(40), label: "acme:main" },
    createdAt: "2026-11-01T00:00:00+08:00",
    updatedAt: "2026-11-01T00:00:00+08:00",
    assignees: [],
    ...overrides,
  };
}

const PULL_51 = makePull({ number: 51, title: "feat: the selected pull", updatedAt: "2026-11-16T10:00:00+08:00" });
const PULL_42 = makePull({
  number: 42,
  title: "fix: the pull under the pointer",
  updatedAt: "2026-11-17T09:30:00+08:00",
});

const LIST: PullListResult = { ok: true, pulls: [PULL_51, PULL_42], truncated: false };

const FILES: CompareFilesResult = {
  ok: true,
  files: [
    { filename: "src/dashboard/StatCard.ts", status: "modified", additions: 2, deletions: 1, truncated: false },
    { filename: "src/dashboard/NewPanel.ts", status: "added", additions: 3, deletions: 0, truncated: false },
  ],
  mergeBaseSha: "8".repeat(40),
  truncated: false,
};

const DIFF: FileDiffResult = {
  ok: true,
  diff: {
    kind: "text",
    path: "src/dashboard/StatCard.ts",
    truncated: false,
    hunks: [
      {
        oldStart: 1,
        oldLines: 1,
        newStart: 1,
        newLines: 2,
        lines: [
          { kind: "context", oldLine: 1, newLine: 1, text: "export const a = 1;" },
          { kind: "add", oldLine: null, newLine: 2, text: "export const b = 2;" },
        ],
      },
    ],
    full: ["export const a = 1;", "export const b = 2;"],
  },
};

function fakeRuntime(answers: { credential?: CredentialStatus } = {}): PrReviewRuntime {
  return {
    async loadCredential() {
      return answers.credential ?? { configured: true, writable: true };
    },
    async loadRepoDefault(): Promise<RepoDefaultResult> {
      return { ok: false, error: "no-remote" };
    },
    async loadPulls() {
      return LIST;
    },
    async loadPull(_owner, _repo, number): Promise<PullDetailResult> {
      const summary = [PULL_51, PULL_42].find(pull => pull.number === number);
      if (summary === undefined) return { ok: false, error: "not-found" };
      const pull: PullDetail = { ...summary, body: "", labels: [], testers: [] };
      return { ok: true, pull };
    },
    async loadFiles() {
      return FILES;
    },
    async loadDiff() {
      return DIFF;
    },
    async loadComments() {
      return { ok: true, comments: [] };
    },
  };
}

let container: HTMLDivElement;
let root: Root;
let writeText: ReturnType<typeof vi.fn>;
let openSpy: MockInstance<typeof window.open>;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  writeText = vi.fn<(text: string) => Promise<void>>(() => Promise.resolve());
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  openSpy = vi.spyOn(window, "open").mockImplementation(() => ({ closed: false }) as Window);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
  vi.restoreAllMocks();
});

function rows(): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('[data-testid="pr-row"]'));
}

function fileRows(): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('[data-testid="pr-file-row"]'));
}

function menu(): HTMLElement | null {
  return document.querySelector<HTMLElement>('[data-testid="pr-context-menu"]');
}

function menuItems(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('[data-testid="pr-context-menu-item"]'));
}

function notice(): HTMLElement | null {
  return container.querySelector<HTMLElement>('[data-testid="pr-notice"]');
}

function button(testId: string): HTMLButtonElement {
  const element = container.querySelector<HTMLButtonElement>(`[data-testid="${testId}"]`);
  if (element === null) throw new Error(`button ${testId} missing`);
  return element;
}

async function typeRepo(value: string) {
  const input = container.querySelector<HTMLInputElement>('[data-testid="repo-input"]');
  if (input === null) throw new Error("repo input missing");
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function mount(wiring: Partial<PrReviewViewOptions> = {}, props: Partial<ConversationViewProps> = {}) {
  const View = createPrReviewView({
    strings: STRINGS,
    runtime: fakeRuntime(),
    detail: { load: () => Promise.resolve(detailChunk) },
    ...wiring,
  });
  await act(async () => {
    root.render(createElement(View, { sessionId: "s1", ...props }));
  });
  await typeRepo("acme/widget");
  await act(async () => {
    button("load").click();
  });
}

/** Select the pull whose number is given and let its files settle. */
async function select(number: number) {
  const row = rows().find(element => element.getAttribute("data-number") === String(number));
  if (row === undefined) throw new Error(`row #${String(number)} missing`);
  await act(async () => {
    row.click();
  });
  await act(async () => {
    await new Promise(resolve => setTimeout(resolve, 0));
  });
}

async function rightClick(element: HTMLElement, x = 40, y = 40) {
  await act(async () => {
    element.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: x, clientY: y }));
  });
}

async function press(element: EventTarget, init: KeyboardEventInit) {
  await act(async () => {
    element.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init }));
  });
}

/** Click one menu row; its action runs in the click's own task. */
async function choose(label: string) {
  const item = menuItems().find(element => element.textContent === label);
  if (item === undefined) throw new Error(`menu item ${label} missing`);
  await act(async () => {
    item.click();
  });
}

/** The composer facade fake: records the structured writes. */
function fakeFacade(): { wiring: PrReferenceWiring; writes: { source: string; ref: string; label: string }[] } {
  const writes: { source: string; ref: string; label: string }[] = [];
  return {
    writes,
    wiring: {
      insertReference: insert => {
        writes.push(insert);
        return true;
      },
      focus: () => undefined,
    },
  };
}

const INPUT_ACTIONS = {
  captureInsertion: () => ({ start: 3, end: 3, draftRev: 1 }),
  insertText: () => true,
};

describe("the pull row's context menu", () => {
  it("opens on right-click with the three actions the dictionary names", async () => {
    await mount();

    await rightClick(rows()[0] as HTMLElement);

    expect(menu()).not.toBeNull();
    expect(menuItems().map(item => item.textContent)).toEqual(["在浏览器中打开", "复制 PR 链接", "引用到输入框"]);
  });

  it("opens the right-clicked pull in the browser, not the selected one", async () => {
    await mount();
    await select(42);
    const target = rows().find(row => row.getAttribute("data-number") === "51");
    if (target === undefined) throw new Error("row #51 missing");

    await rightClick(target);
    await choose("在浏览器中打开");

    expect(openSpy).toHaveBeenCalledWith("https://gitee.com/acme/widget/pulls/51", "_blank", "noopener,noreferrer");
  });

  it("opens the browser inside the click's own task, with no timer in between", async () => {
    await mount();
    const target = rows().find(row => row.getAttribute("data-number") === "51");
    if (target === undefined) throw new Error("row #51 missing");
    await rightClick(target);
    const item = menuItems().find(element => element.textContent === "在浏览器中打开");
    if (item === undefined) throw new Error("open item missing");

    act(() => {
      item.click();
    });

    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(openSpy).toHaveBeenCalledWith("https://gitee.com/acme/widget/pulls/51", "_blank", "noopener,noreferrer");
    expect(menu()).toBeNull();
  });

  it("copies the right-clicked pull's link while the selection stays put", async () => {
    await mount();
    await select(42);

    const target = rows().find(row => row.getAttribute("data-number") === "51");
    if (target === undefined) throw new Error("row #51 missing");
    await rightClick(target);
    await choose("复制 PR 链接");

    expect(writeText).toHaveBeenCalledWith("https://gitee.com/acme/widget/pulls/51");
    expect(rows().find(row => row.getAttribute("data-number") === "42")?.getAttribute("data-selected")).toBe("true");
    expect(rows().find(row => row.getAttribute("data-number") === "51")?.getAttribute("data-selected")).toBe("false");
  });

  it("copies the loaded repository while the input holds an unloaded draft", async () => {
    await mount();
    await select(42);
    await typeRepo("other/repo");
    const target = rows().find(row => row.getAttribute("data-number") === "51");
    if (target === undefined) throw new Error("row #51 missing");

    await rightClick(target);
    await choose("复制 PR 链接");

    expect(writeText).toHaveBeenCalledWith("https://gitee.com/acme/widget/pulls/51");
  });

  it("quotes the right-clicked pull without a path", async () => {
    const { wiring, writes } = fakeFacade();
    await mount({ resolveReference: () => wiring, referenceSourceAvailable: () => true }, { inputActions: INPUT_ACTIONS });
    await select(42);
    const target = rows().find(row => row.getAttribute("data-number") === "51");
    if (target === undefined) throw new Error("row #51 missing");

    await rightClick(target);
    await choose("引用到输入框");

    expect(writes).toHaveLength(1);
    expect(writes[0]?.source).toBe(PR_REFERENCE_SOURCE);
    expect(writes[0]?.label).toBe("PR #51 · acme/widget");
    expect(JSON.parse(writes[0]?.ref ?? "{}")).toEqual({ owner: "acme", repo: "widget", number: 51 });
  });

  it("writes the clipboard inside the click's own task, with no timer in between", async () => {
    await mount();
    const target = rows().find(row => row.getAttribute("data-number") === "51");
    if (target === undefined) throw new Error("row #51 missing");
    await rightClick(target);
    const item = menuItems().find(element => element.textContent === "复制 PR 链接");
    if (item === undefined) throw new Error("copy item missing");

    act(() => {
      item.click();
    });

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith("https://gitee.com/acme/widget/pulls/51");
    expect(menu()).toBeNull();

    await act(async () => {
      await Promise.resolve();
    });
  });
});

describe("the menu's keyboard and dismissal rules", () => {
  it("does not touch the selection or the read watermark on right-click", async () => {
    const observe = vi.fn();
    const markRead = vi.fn();
    await mount({ readState: { observe, markRead } });
    await select(42);
    const before = markRead.mock.calls.length;

    const target = rows().find(row => row.getAttribute("data-number") === "51");
    if (target === undefined) throw new Error("row #51 missing");
    await rightClick(target);

    expect(menu()).not.toBeNull();
    expect(markRead.mock.calls.length).toBe(before);
    expect(rows().find(row => row.getAttribute("data-number") === "42")?.getAttribute("data-selected")).toBe("true");
    expect(rows().find(row => row.getAttribute("data-number") === "51")?.getAttribute("data-selected")).toBe("false");
  });

  it("opens the same menu with Shift+F10 and the ContextMenu key", async () => {
    await mount();
    const row = rows()[0] as HTMLElement;

    await press(row, { key: "F10", shiftKey: true });
    expect(menuItems().map(item => item.textContent)).toEqual(["在浏览器中打开", "复制 PR 链接", "引用到输入框"]);

    await act(async () => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    expect(menu()).toBeNull();

    await press(row, { key: "ContextMenu" });
    expect(menu()).not.toBeNull();
  });

  it("leaves modified F10 and ContextMenu chords to the host", async () => {
    await mount();
    const row = rows()[0] as HTMLElement;

    await press(row, { key: "F10", shiftKey: true, ctrlKey: true });
    expect(menu()).toBeNull();
    await press(row, { key: "F10", shiftKey: true, altKey: true });
    expect(menu()).toBeNull();
    await press(row, { key: "ContextMenu", shiftKey: true });
    expect(menu()).toBeNull();
  });

  it("closes on Escape and hands focus back to the row", async () => {
    await mount();
    const row = rows()[0] as HTMLElement;
    await rightClick(row);
    expect(document.activeElement).not.toBe(row);

    await act(async () => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });

    expect(menu()).toBeNull();
    expect(document.activeElement).toBe(row);
  });

  it("closes on an outside click and hands focus back to the row", async () => {
    await mount();
    const row = rows()[0] as HTMLElement;
    await rightClick(row);

    await act(async () => {
      document.body.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    });

    expect(menu()).toBeNull();
    expect(document.activeElement).toBe(row);
  });
});

describe("the file row's context menu", () => {
  it("copies the right-clicked file's path", async () => {
    await mount();
    await select(51);
    const target = fileRows().find(row => row.getAttribute("data-path") === "src/dashboard/StatCard.ts");
    if (target === undefined) throw new Error("file row missing");

    await rightClick(target);
    expect(menuItems().map(item => item.textContent)).toEqual(["复制路径", "引用到输入框"]);

    await choose("复制路径");
    expect(writeText).toHaveBeenCalledWith("src/dashboard/StatCard.ts");
  });

  it("opens the file row menu with Shift+F10", async () => {
    await mount();
    await select(51);
    const target = fileRows().find(row => row.getAttribute("data-path") === "src/dashboard/StatCard.ts");
    if (target === undefined) throw new Error("file row missing");

    await press(target, { key: "F10", shiftKey: true });

    expect(menuItems().map(item => item.textContent)).toEqual(["复制路径", "引用到输入框"]);
  });

  it("quotes the right-clicked file with its path", async () => {
    const { wiring, writes } = fakeFacade();
    await mount({ resolveReference: () => wiring, referenceSourceAvailable: () => true }, { inputActions: INPUT_ACTIONS });
    await select(51);
    const target = fileRows().find(row => row.getAttribute("data-path") === "src/dashboard/StatCard.ts");
    if (target === undefined) throw new Error("file row missing");

    await rightClick(target);
    await choose("引用到输入框");

    expect(writes).toHaveLength(1);
    expect(writes[0]?.label).toBe("PR #51 · src/dashboard/StatCard.ts");
    expect(JSON.parse(writes[0]?.ref ?? "{}")).toEqual({
      owner: "acme",
      repo: "widget",
      number: 51,
      path: "src/dashboard/StatCard.ts",
    });
  });
});

describe("the pull header's open action", () => {
  it("opens the selected pull in the browser", async () => {
    await mount();
    await select(51);

    await act(async () => {
      button("open-pull").click();
    });

    expect(openSpy).toHaveBeenCalledWith("https://gitee.com/acme/widget/pulls/51", "_blank", "noopener,noreferrer");
  });

  it("stays silent when the header's open answers null, as a noopener tab does", async () => {
    openSpy.mockReturnValue(null);
    await mount();
    await select(51);

    await act(async () => {
      button("open-pull").click();
    });

    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(notice()).toBeNull();
  });

  it("says so when the header's open throws", async () => {
    openSpy.mockImplementation(() => {
      throw new Error("blocked");
    });
    await mount();
    await select(51);

    await act(async () => {
      button("open-pull").click();
    });

    expect(notice()?.textContent).toContain("可能被浏览器拦截");
  });
});

describe("stated failures", () => {
  it("says so when the clipboard refuses the write", async () => {
    writeText.mockRejectedValue(new Error("denied"));
    await mount();
    await rightClick(rows()[0] as HTMLElement);

    await choose("复制 PR 链接");

    expect(notice()?.textContent).toContain("复制失败");
  });

  it("stays silent when the menu's open answers null, as a noopener tab does", async () => {
    openSpy.mockReturnValue(null);
    await mount();
    await rightClick(rows()[0] as HTMLElement);

    await choose("在浏览器中打开");

    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(notice()).toBeNull();
  });

  it("says so when the menu's open throws", async () => {
    openSpy.mockImplementation(() => {
      throw new Error("blocked");
    });
    await mount();
    await rightClick(rows()[0] as HTMLElement);

    await choose("在浏览器中打开");

    expect(notice()?.textContent).toContain("可能被浏览器拦截");
  });
});
