// @vitest-environment jsdom
/**
 * The two resizers' rendered behaviour: the queue|detail split width and the
 * overall comments height.
 *
 * jsdom implements no layout, no pointer capture and no ResizeObserver, so a
 * case stubs the box it measures, the capture calls and the observer, then
 * drives the same native pointer sequence a reader's drag produces. What is
 * asserted is what the reader sees: the geometry the split and the overall
 * area publish, the entry the store carries afterwards, and whether a handle
 * is on screen at all.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createPrReviewView, type ConversationViewProps, type DetailSurface, type PrReviewViewStrings } from "../src/client/view.tsx";
import * as detailChunk from "../src/client/detail-chunk.tsx";
import type { PrReviewRuntime } from "../src/client/runtime.ts";
import type {
  CommentsResult,
  CompareFilesResult,
  FileDiffResult,
  PrComment,
  PullListResult,
  PullSummary,
} from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// Node 26 ships an experimental global `localStorage` that answers undefined
// without --localstorage-file, and vitest skips jsdom keys the global already
// has: the window the tests see would carry no storage at all. Put jsdom's own
// store back so the persistence guards read the same face the browser offers.
{
  const dom = (globalThis as { jsdom?: { window: Window } }).jsdom;
  const storage = dom?.window.localStorage;
  if (window.localStorage === undefined && storage !== undefined) {
    Object.defineProperty(window, "localStorage", { value: storage, configurable: true });
  }
}

const SPLIT_KEY = "dsh-pr-review.split-width";
const OVERALL_KEY = "dsh-pr-review.overall-height";

/** The strings the entry would resolve, spelled out so a case can read them. */
const STRINGS: PrReviewViewStrings = {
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
  errorNoCredential: "未配置 Gitee 凭据",
  errorUnauthorized: "凭据无效或权限不足",
  errorNotFound: "仓库或 PR 不存在",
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
  openInBrowser: "在浏览器中打开",
  copyPullLink: "复制 PR 链接",
  copyPath: "复制路径",
  quoteToInput: "引用到输入框",
  copyFailed: "复制失败，请手动复制",
  openBlocked: "新标签可能被浏览器拦截，请允许本站弹出窗口后重试",
  splitResize: "调整队列宽度",
  splitResizeHint: "拖拽调整队列宽度，双击恢复默认",
  overallResize: "调整总评高度",
  overallResizeHint: "拖拽调整总评高度，双击恢复默认",
};

function makePull(number: number): PullSummary {
  return {
    number,
    title: `pull ${String(number)}`,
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
  };
}

const LIST: PullListResult = { ok: true, pulls: [makePull(51), makePull(42)], truncated: false };

const FILES: CompareFilesResult = {
  ok: true,
  files: [{ filename: "src/StatCard.ts", status: "modified", additions: 6, deletions: 3, truncated: false }],
  mergeBaseSha: "8".repeat(40),
  truncated: false,
};

const DIFF: FileDiffResult = {
  ok: true,
  diff: {
    kind: "text",
    path: "src/StatCard.ts",
    truncated: false,
    hunks: [
      {
        oldStart: 1,
        oldLines: 1,
        newStart: 1,
        newLines: 2,
        lines: [
          { kind: "context", oldLine: 1, newLine: 1, text: "export const card = 1;" },
          { kind: "add", oldLine: null, newLine: 2, text: "export const trend = \"up\";" },
        ],
      },
    ],
  },
};

/** One general (PR-level) comment: no path, no line. */
function generalComment(id: number, body: string, inReplyToId: number | null = null): PrComment {
  return {
    path: null,
    newLine: null,
    body,
    authorLogin: "reviewer-a",
    authorName: "Reviewer A",
    createdAt: "2026-11-16T10:20:00+08:00",
    inReplyToId,
    id,
  };
}

const GENERAL: CommentsResult = {
  ok: true,
  comments: [generalComment(906, "整体方向没问题"), generalComment(907, "测试今天补上", 906)],
};

function fakeRuntime(comments: CommentsResult = { ok: true, comments: [] }): PrReviewRuntime {
  return {
    loadCredential: async () => ({ configured: true, writable: true }),
    loadRepoDefault: async () => ({ ok: false, error: "no-remote" }),
    loadPulls: async () => LIST,
    loadPull: async (_owner, _repo, number) => {
      const summary = LIST.ok ? LIST.pulls.find(pull => pull.number === number) : undefined;
      return summary === undefined ? { ok: false, error: "not-found" } : { ok: true, pull: { ...summary, body: "", labels: [], testers: [] } };
    },
    loadFiles: async () => FILES,
    loadDiff: async () => DIFF,
    loadComments: async () => comments,
  };
}

let container: HTMLDivElement;
let root: Root;

// jsdom has no ResizeObserver; the view measures its bounds through the
// callback, so the stub hands the case the observer's fire button. A real
// browser fires it on layout; a case fires it after stubbing the boxes.
let fireBounds: (() => void) | undefined;
const RealObserver = (globalThis as { ResizeObserver?: unknown }).ResizeObserver;

beforeEach(() => {
  window.localStorage.clear();
  fireBounds = undefined;
  (globalThis as { ResizeObserver?: unknown }).ResizeObserver = class {
    constructor(callback: () => void) {
      fireBounds = callback;
    }
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  };
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  document.body.classList.remove("dsh-resize-dragging", "dsh-resize-x", "dsh-resize-y");
  (globalThis as { ResizeObserver?: unknown }).ResizeObserver = RealObserver;
});

const TEST_DETAIL: DetailSurface = { load: () => Promise.resolve(detailChunk) };

async function mount(runtime: PrReviewRuntime, props?: Partial<ConversationViewProps>): Promise<void> {
  const View = createPrReviewView({ strings: STRINGS, runtime, detail: TEST_DETAIL });
  await act(async () => {
    root.render(createElement(View, { sessionId: "s1", ...props }));
  });
}

/** Load the fixture repository and select pull 51, letting the reads settle. */
async function openPull(runtime: PrReviewRuntime): Promise<void> {
  await mount(runtime);
  const input = container.querySelector<HTMLInputElement>('[data-testid="repo-input"]');
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setter?.call(input, "acme/widget");
    input?.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await act(async () => {
    container.querySelector<HTMLButtonElement>('[data-testid="load"]')?.click();
  });
  await act(async () => {
    container.querySelector<HTMLElement>('[data-testid="pr-row"][data-number="51"]')?.click();
  });
  await act(async () => {
    await new Promise(resolve => setTimeout(resolve, 0));
  });
}

function el(testId: string): HTMLElement {
  const found = container.querySelector<HTMLElement>(`[data-testid="${testId}"]`);
  if (found === null) throw new Error(`${testId} missing`);
  return found;
}

function maybe(testId: string): HTMLElement | null {
  return container.querySelector<HTMLElement>(`[data-testid="${testId}"]`);
}

function split(): HTMLElement {
  const found = container.querySelector<HTMLElement>('[data-rm="split"]');
  if (found === null) throw new Error("split missing");
  return found;
}

/** Give an element a measured box, which jsdom does not compute. */
function stubRect(element: HTMLElement, size: { width?: number; height?: number }): void {
  const width = size.width ?? 0;
  const height = size.height ?? 0;
  element.getBoundingClientRect = () =>
    ({ width, height, top: 0, left: 0, right: width, bottom: height, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
}

/** jsdom has no pointer capture; the gesture aborts without it. */
function stubCapture(element: HTMLElement): void {
  Object.assign(element, { setPointerCapture: () => undefined, releasePointerCapture: () => undefined });
}

async function pointer(element: HTMLElement, type: string, at: { x?: number; y?: number }): Promise<void> {
  await act(async () => {
    element.dispatchEvent(
      new PointerEvent(type, {
        pointerId: 1,
        clientX: at.x ?? 0,
        clientY: at.y ?? 0,
        button: 0,
        bubbles: true,
        cancelable: true,
      }),
    );
    if (type === "pointermove") {
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    }
  });
}

async function key(element: HTMLElement, pressed: string): Promise<void> {
  await act(async () => {
    element.dispatchEvent(new KeyboardEvent("keydown", { key: pressed, bubbles: true, cancelable: true }));
  });
}

async function doubleClick(element: HTMLElement): Promise<void> {
  await act(async () => {
    element.dispatchEvent(new MouseEvent("dblclick", { bubbles: true, cancelable: true }));
  });
}

/**
 * The boxes a drag measures: a 1200px split, a 380px queue, an 800px detail
 * pane — then the observer fire a real layout would produce, so the view's
 * bounds match the stubbed geometry.
 */
async function stubLayout(): Promise<void> {
  stubRect(split(), { width: 1200, height: 800 });
  stubRect(container.querySelector<HTMLElement>('[data-rm="list-pane"]') as HTMLElement, { width: 380 });
  stubRect(el("pr-detail"), { width: 800, height: 800 });
  await act(async () => {
    fireBounds?.();
  });
}

describe("the split resizer", () => {
  it("is a focusable vertical separator between the queue and the detail", async () => {
    await openPull(fakeRuntime());
    const handle = el("pr-review-split-resizer");
    expect(handle.getAttribute("role")).toBe("separator");
    expect(handle.getAttribute("aria-orientation")).toBe("vertical");
    expect(handle.getAttribute("tabindex")).toBe("0");
    expect(handle.getAttribute("aria-valuemin")).toBe("200");
    expect(handle.getAttribute("aria-valuemax")).toBe("520");
    expect(handle.getAttribute("aria-label")).toBe(STRINGS.splitResize);
    // It sits between the two panes, not inside either.
    expect(handle.previousElementSibling?.getAttribute("data-rm")).toBe("list-pane");
    expect(handle.nextElementSibling?.getAttribute("data-testid")).toBe("pr-detail");
  });

  it("widens the queue while dragging and persists the width at rest", async () => {
    await openPull(fakeRuntime());
    await stubLayout();
    const handle = el("pr-review-split-resizer");
    stubCapture(handle);

    // Down on the handle at the queue's edge: the drag starts from the
    // rendered 380px, not from the pointer's coordinate.
    await pointer(handle, "pointerdown", { x: 380 });
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(true);
    expect(document.body.classList.contains("dsh-resize-x")).toBe(true);

    await pointer(handle, "pointermove", { x: 440 });
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("440px");

    await pointer(handle, "pointerup", { x: 440 });
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(false);
    expect(window.localStorage.getItem(SPLIT_KEY)).toBe("440");
  });

  it("clamps a drag past the bounds", async () => {
    await openPull(fakeRuntime());
    await stubLayout();
    const handle = el("pr-review-split-resizer");
    stubCapture(handle);

    await pointer(handle, "pointerdown", { x: 380 });
    await pointer(handle, "pointermove", { x: 5000 });
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("520px");
    await pointer(handle, "pointerup", { x: 5000 });
    expect(window.localStorage.getItem(SPLIT_KEY)).toBe("520");

    await pointer(handle, "pointerdown", { x: 380 });
    await pointer(handle, "pointermove", { x: -5000 });
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("200px");
    await pointer(handle, "pointerup", { x: -5000 });
    expect(window.localStorage.getItem(SPLIT_KEY)).toBe("200");
  });

  it("restores the stored width on the next mount without a drag", async () => {
    window.localStorage.setItem(SPLIT_KEY, "460");
    await openPull(fakeRuntime());
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("460px");
  });

  it("double-click returns to the fluid default and forgets the width", async () => {
    window.localStorage.setItem(SPLIT_KEY, "460");
    await openPull(fakeRuntime());
    await doubleClick(el("pr-review-split-resizer"));
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("");
    expect(window.localStorage.getItem(SPLIT_KEY)).toBeNull();
  });

  it("drops a corrupt stored shape back to the default", async () => {
    for (const raw of ["garbage", "{}", "100", ""]) {
      window.localStorage.setItem(SPLIT_KEY, raw);
      await openPull(fakeRuntime());
      expect(split().style.getPropertyValue("--rm-split-track"), raw).toBe("");
      act(() => root.unmount());
      root = createRoot(container);
    }
  });

  it("leaves the store untouched when a drag lands back where it began", async () => {
    await openPull(fakeRuntime());
    await stubLayout();
    const handle = el("pr-review-split-resizer");
    stubCapture(handle);

    await pointer(handle, "pointerdown", { x: 380 });
    await pointer(handle, "pointermove", { x: 410 });
    await pointer(handle, "pointerup", { x: 380 });
    expect(window.localStorage.getItem(SPLIT_KEY)).toBeNull();
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("");
  });

  it("cancels a drag back to the stored value without persisting the preview", async () => {
    window.localStorage.setItem(SPLIT_KEY, "380");
    await openPull(fakeRuntime());
    await stubLayout();
    const handle = el("pr-review-split-resizer");
    stubCapture(handle);

    await pointer(handle, "pointerdown", { x: 380 });
    await pointer(handle, "pointermove", { x: 440 });
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("440px");

    await pointer(handle, "pointercancel", { x: 440 });
    expect(window.localStorage.getItem(SPLIT_KEY)).toBe("380");
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("380px");
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(false);
  });

  it("keeps the pre-drag rest value when the gesture is cancelled mid-drag", async () => {
    window.localStorage.setItem(SPLIT_KEY, "380");
    await openPull(fakeRuntime());
    await stubLayout();
    const handle = el("pr-review-split-resizer");
    stubCapture(handle);

    await pointer(handle, "pointerdown", { x: 380 });
    // Two frames: the second one is what used to overwrite the remembered rest.
    await pointer(handle, "pointermove", { x: 440 });
    await pointer(handle, "pointermove", { x: 460 });
    await act(async () => {
      handle.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    });
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("380px");
    expect(window.localStorage.getItem(SPLIT_KEY)).toBe("380");
    await pointer(handle, "pointerup", { x: 460 });
  });

  it("nudges with the arrow keys, jumps to the bounds and resets", async () => {
    await openPull(fakeRuntime());
    await stubLayout();
    const handle = el("pr-review-split-resizer");

    await key(handle, "ArrowRight");
    expect(window.localStorage.getItem(SPLIT_KEY)).toBe("396");
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("396px");

    await key(handle, "Home");
    expect(window.localStorage.getItem(SPLIT_KEY)).toBe("200");
    await key(handle, "End");
    expect(window.localStorage.getItem(SPLIT_KEY)).toBe("520");
    await key(handle, "Delete");
    expect(window.localStorage.getItem(SPLIT_KEY)).toBeNull();
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("");
  });

  it("unmounts by restoring the drag start and clearing body classes", async () => {
    window.localStorage.setItem(SPLIT_KEY, "380");
    await openPull(fakeRuntime());
    await stubLayout();
    const handle = el("pr-review-split-resizer");
    stubCapture(handle);
    await pointer(handle, "pointerdown", { x: 380 });
    await pointer(handle, "pointermove", { x: 440 });
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("440px");
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(true);

    act(() => root.unmount());
    expect(window.localStorage.getItem(SPLIT_KEY)).toBe("380");
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(false);
    expect(document.body.classList.contains("dsh-resize-x")).toBe(false);
    root = createRoot(container);
  });
});

describe("the narrow panel", () => {
  it("hides the vertical resizer when the detail pane folds into a band", async () => {
    await openPull(fakeRuntime());
    await stubLayout();
    expect(maybe("pr-review-split-resizer")).not.toBeNull();

    // The detail pane under 560px: the inner split folds, the handle yields.
    stubRect(el("pr-detail"), { width: 500, height: 800 });
    await act(async () => {
      fireBounds?.();
    });
    expect(maybe("pr-review-split-resizer")).toBeNull();

    // Wide again: the handle returns.
    stubRect(el("pr-detail"), { width: 800, height: 800 });
    await act(async () => {
      fireBounds?.();
    });
    expect(maybe("pr-review-split-resizer")).not.toBeNull();
  });

  it("keeps the reader's width while folded: only the handle yields", async () => {
    window.localStorage.setItem(SPLIT_KEY, "460");
    await openPull(fakeRuntime());
    await stubLayout();
    stubRect(el("pr-detail"), { width: 500, height: 800 });
    await act(async () => {
      fireBounds?.();
    });
    expect(maybe("pr-review-split-resizer")).toBeNull();
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("460px");
  });

  it("restores the drag start when the fold unmounts the handle", async () => {
    await openPull(fakeRuntime());
    await stubLayout();
    const handle = el("pr-review-split-resizer");
    stubCapture(handle);
    await pointer(handle, "pointerdown", { x: 380 });
    await pointer(handle, "pointermove", { x: 700 });
    // The pane folds under the pointer: the handle unmounts mid-gesture, and
    // the browser drops the capture without an event the handle could hear.
    stubRect(el("pr-detail"), { width: 500, height: 800 });
    await act(async () => {
      fireBounds?.();
    });
    expect(maybe("pr-review-split-resizer")).toBeNull();
    expect(window.localStorage.getItem(SPLIT_KEY)).toBeNull();
    expect(split().style.getPropertyValue("--rm-split-track")).toBe("");
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(false);
  });
});

describe("the overall resizer", () => {
  it("is absent while the pull has no general comments", async () => {
    await openPull(fakeRuntime());
    expect(maybe("general-comments")).toBeNull();
    expect(maybe("pr-review-overall-resizer")).toBeNull();
  });

  it("is absent when the comments read failed", async () => {
    await openPull(fakeRuntime({ ok: false, error: "rate-limited" }));
    expect(maybe("pr-review-overall-resizer")).toBeNull();
  });

  it("is a focusable horizontal separator under the general comments", async () => {
    await openPull(fakeRuntime(GENERAL));
    const handle = el("pr-review-overall-resizer");
    expect(handle.getAttribute("role")).toBe("separator");
    expect(handle.getAttribute("aria-orientation")).toBe("horizontal");
    expect(handle.getAttribute("tabindex")).toBe("0");
    expect(handle.getAttribute("aria-label")).toBe(STRINGS.overallResize);
    expect(handle.previousElementSibling?.getAttribute("data-testid")).toBe("general-comments");
  });

  /** The boxes the vertical gesture measures: a 200px area in an 800px pane. */
  async function stubOverallLayout(): Promise<void> {
    await stubLayout();
    stubRect(el("general-comments"), { height: 200 });
    Object.defineProperty(window, "innerHeight", { value: 900, configurable: true });
    await act(async () => {
      fireBounds?.();
    });
  }

  it("grows the overall area while dragging and persists the height at rest", async () => {
    await openPull(fakeRuntime(GENERAL));
    await stubOverallLayout();
    const handle = el("pr-review-overall-resizer");
    stubCapture(handle);

    await pointer(handle, "pointerdown", { y: 300 });
    expect(document.body.classList.contains("dsh-resize-y")).toBe(true);

    await pointer(handle, "pointermove", { y: 380 });
    expect(el("general-comments").style.getPropertyValue("--rm-overall-h")).toBe("280px");

    await pointer(handle, "pointerup", { y: 380 });
    expect(document.body.classList.contains("dsh-resize-y")).toBe(false);
    expect(window.localStorage.getItem(OVERALL_KEY)).toBe("280");
  });

  it("pins the area to the dragged height, so the divider follows in both directions", async () => {
    await openPull(fakeRuntime(GENERAL));
    await stubOverallLayout();
    const handle = el("pr-review-overall-resizer");
    stubCapture(handle);

    // Never dragged: the shipped share is a ceiling, and the band is as tall as
    // its thread. A pinned size would leave a short thread floating in space.
    expect(el("general-comments").getAttribute("data-pinned")).toBeNull();

    await pointer(handle, "pointerdown", { y: 300 });
    await pointer(handle, "pointermove", { y: 380 });
    // The number the reader dialed is a size, not a ceiling: with a ceiling
    // alone the divider would not move at all while the thread is shorter than
    // it, which reads as a stuck handle rather than as "nothing more to show".
    expect(el("general-comments").getAttribute("data-pinned")).toBe("true");
    await pointer(handle, "pointerup", { y: 380 });
    expect(el("general-comments").getAttribute("data-pinned")).toBe("true");

    // Dragging back up keeps the same rule: the divider tracks the pointer.
    // The band now stands at the height the drag left it at, which is what the
    // next gesture measures from.
    stubRect(el("general-comments"), { height: 280 });
    await pointer(handle, "pointerdown", { y: 380 });
    await pointer(handle, "pointermove", { y: 320 });
    expect(el("general-comments").style.getPropertyValue("--rm-overall-h")).toBe("220px");
    expect(el("general-comments").getAttribute("data-pinned")).toBe("true");
    await pointer(handle, "pointerup", { y: 320 });
  });

  it("drops the pin when the height is reset, back to a content-sized band", async () => {
    window.localStorage.setItem(OVERALL_KEY, "300");
    await openPull(fakeRuntime(GENERAL));
    expect(el("general-comments").getAttribute("data-pinned")).toBe("true");

    await doubleClick(el("pr-review-overall-resizer"));

    expect(el("general-comments").getAttribute("data-pinned")).toBeNull();
    expect(el("general-comments").style.getPropertyValue("--rm-overall-h")).toBe("");
  });

  it("clamps the height to the floor and the pane's ceiling", async () => {
    await openPull(fakeRuntime(GENERAL));
    await stubOverallLayout();
    const handle = el("pr-review-overall-resizer");
    stubCapture(handle);

    // 800px pane reserves 200 for the review; 60% of 900 is 540: the cap is 540.
    await pointer(handle, "pointerdown", { y: 300 });
    await pointer(handle, "pointermove", { y: 5000 });
    expect(el("general-comments").style.getPropertyValue("--rm-overall-h")).toBe("540px");
    await pointer(handle, "pointerup", { y: 5000 });
    expect(window.localStorage.getItem(OVERALL_KEY)).toBe("540");

    await pointer(handle, "pointerdown", { y: 300 });
    await pointer(handle, "pointermove", { y: -5000 });
    expect(el("general-comments").style.getPropertyValue("--rm-overall-h")).toBe("96px");
    await pointer(handle, "pointerup", { y: -5000 });
    expect(window.localStorage.getItem(OVERALL_KEY)).toBe("96");
  });

  it("restores the stored height on the next mount without a drag", async () => {
    window.localStorage.setItem(OVERALL_KEY, "300");
    await openPull(fakeRuntime(GENERAL));
    expect(el("general-comments").style.getPropertyValue("--rm-overall-h")).toBe("300px");
  });

  it("double-click returns to the shipped share and forgets the height", async () => {
    window.localStorage.setItem(OVERALL_KEY, "300");
    await openPull(fakeRuntime(GENERAL));
    await doubleClick(el("pr-review-overall-resizer"));
    expect(el("general-comments").style.getPropertyValue("--rm-overall-h")).toBe("");
    expect(window.localStorage.getItem(OVERALL_KEY)).toBeNull();
  });

  it("drops a corrupt stored shape back to the default", async () => {
    for (const raw of ["garbage", "{}", "40", ""]) {
      window.localStorage.setItem(OVERALL_KEY, raw);
      await openPull(fakeRuntime(GENERAL));
      expect(el("general-comments").style.getPropertyValue("--rm-overall-h"), raw).toBe("");
      act(() => root.unmount());
      root = createRoot(container);
    }
  });

  it("nudges with the arrow keys and resets", async () => {
    await openPull(fakeRuntime(GENERAL));
    await stubOverallLayout();
    const handle = el("pr-review-overall-resizer");

    await key(handle, "ArrowDown");
    expect(window.localStorage.getItem(OVERALL_KEY)).toBe("216");
    // Layout follows the settled size: the next nudge steps from the new box.
    stubRect(el("general-comments"), { height: 216 });
    await key(handle, "ArrowUp");
    expect(window.localStorage.getItem(OVERALL_KEY)).toBe("200");
    await key(handle, "End");
    expect(window.localStorage.getItem(OVERALL_KEY)).toBe("540");
    await key(handle, "Home");
    expect(window.localStorage.getItem(OVERALL_KEY)).toBe("96");
    await key(handle, "Backspace");
    expect(window.localStorage.getItem(OVERALL_KEY)).toBeNull();
  });
});
