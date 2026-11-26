// @vitest-environment jsdom
/**
 * The comparison surface's own exits, and the pair it is handed.
 *
 * The surface no longer speaks the focus grammar or owns a view queue: the panel
 * it lives in does both, and passes the surface three callbacks instead. What is
 * asserted here is that those callbacks fire with the right payload and that an
 * action the panel cannot serve is not drawn at all.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createCompareSurface, type CompareSurfaceProps, type CompareViewStrings } from "../src/client/compare/view.tsx";
import type { CompareRuntime } from "../src/client/compare/runtime.ts";
import type {
  CompareSnapshot,
  CompareSnapshotResult,
  CompareFileDiffResult,
  RefListing,
  RefListingResult,
} from "../src/host/compare/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/**
 * The surface as the panel builds it.
 *
 * One instance for the whole file: a component type created inside a test would
 * be a new type on every render, and React would remount the tree instead of
 * updating it. The stylesheet is skipped because jsdom has no layout to style.
 */
const Surface = createCompareSurface({ installStyles: () => {} });

const STRINGS: CompareViewStrings = {
  title: "分支对比",
  repoFallback: "未知仓库",
  baseLabel: "base",
  headLabel: "head",
  swap: "交换",
  refresh: "重新读取",
  tabCommits: "提交",
  tabFiles: "文件",
  ahead: "领先 {count}",
  behind: "落后 {count}",
  filesCount: "{count} 文件",
  commitsTruncated: "提交列表已截断",
  markBinary: "二进制",
  markUnknown: "未知",
  statusAdded: "新增",
  statusModified: "修改",
  statusDeleted: "删除",
  statusRenamed: "重命名",
  statusCopied: "复制",
  statusTypeChanged: "类型变更",
  statusUnknown: "未知",
  loading: "加载中",
  empty: "选择会话后加载对比",
  emptyHint: "PR 视图会在这里按区间铺开两个端点之间的改动。",
  noDifference: "两个 ref 之间没有差异",
  detailEmpty: "选择左侧一行查看详情",
  detailTruncated: "已截断",
  detailBinary: "二进制文件 {size}",
  detailUnknownSize: "未知大小",
  commitHash: "提交",
  commitAuthor: "作者",
  commitDate: "日期",
  commitSubject: "标题",
  commitRefs: "引用",
  commitFiles: "改动 {count} 个文件",
  commitRoot: "初始提交没有父提交，无法显示差异",
  commitEmpty: "这个提交没有改动",
  openInFiles: "在文件面板打开",
  openInGit: "在 Git 面板打开",
  errorNotARepo: "这个目录不是 git 仓库",
  errorInvalidRef: "该 ref 不存在",
  errorNoMergeBase: "两个 ref 没有共同祖先",
  errorNoSession: "会话没有工作区",
  errorTooLarge: "内容太大，无法完整读取",
  errorUnreadable: "读取失败",
  errorBadRequest: "无法读取该区间",
  errorUnknown: "读取对比时出错",
};

/** A listing with two branches. */
function listing(): RefListing {
  return {
    repo: "dsh-plugins",
    head: { kind: "branch", ref: "feature", shortHash: "abc1234" },
    refs: [
      { name: "feature", kind: "branch", isDefault: false },
      { name: "main", kind: "branch", isDefault: true },
    ],
    defaultBase: "main",
  };
}

/** A comparison with one commit and one file. */
function snapshot(): CompareSnapshot {
  return {
    reading: {
      base: { input: "main", hash: "a".repeat(40), short: "aaaaaaa" },
      head: { input: "feature", hash: "b".repeat(40), short: "bbbbbbb" },
      mergeBase: { hash: "c".repeat(40), short: "ccccccc" },
      ahead: 1,
      behind: 0,
    },
    commits: {
      commits: [{ hash: "d".repeat(40), short: "ddddddd", subject: "the change", author: "Lionad", date: "2026-03-04" }],
      truncated: false,
    },
    files: {
      files: [{ path: "src/a.ts", status: "modified", additions: 2, deletions: 1, binary: false }],
      summary: { files: 1, additions: 2, deletions: 1 },
    },
  };
}

/** One recorded compare request. */
interface CompareCall {
  readonly base: string;
  readonly head: string;
}

/**
 * A runtime that records the pairs it was asked to compare.
 * @param diff - what a file detail request answers with.
 * @returns the runtime and the recorded calls.
 */
function fakeRuntime(diff?: CompareFileDiffResult) {
  const compareCalls: CompareCall[] = [];
  const runtime: CompareRuntime = {
    async loadRefs(): Promise<RefListingResult> {
      return { ok: true, listing: listing() };
    },
    async loadCompare(_sessionId, base, head): Promise<CompareSnapshotResult> {
      compareCalls.push({ base, head });
      return { ok: true, compare: snapshot() };
    },
    async loadDiff(): Promise<CompareFileDiffResult> {
      return diff ?? { ok: true, diff: { kind: "deleted", path: "src/a.ts", lines: ["x"] } };
    },
  };
  return { runtime, compareCalls };
}

/** What one surface mount recorded. */
interface Recorded {
  readonly files: string[];
  readonly commits: string[];
  exits: number;
  consumed: number;
}

/**
 * A surface mounted with the props the panel passes, and the calls it made back.
 * @param options - the exits the panel offers, and the pair it hands over.
 * @returns the host element, the recorded calls and the mounting helpers.
 */
function mountSurface(options: {
  readonly onOpenInFiles?: (path: string) => void;
  readonly initialPair?: { readonly base: string; readonly head: string };
  readonly withFileAction?: boolean;
}) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const recorded: Recorded = { files: [], commits: [], exits: 0, consumed: 0 };
  const runtime = fakeRuntime().runtime;
  const withFileAction = options.withFileAction ?? true;

  const element = createElement(Surface, {
    sessionId: "session-1",
    runtime,
    strings: STRINGS,
    memory: {},
    onOpenInGit: (hash: string) => recorded.commits.push(hash),
    onExit: () => {
      recorded.exits += 1;
    },
    ...(withFileAction
      ? {
          onOpenInFiles: (path: string) => {
            recorded.files.push(path);
            options.onOpenInFiles?.(path);
          },
        }
      : {}),
    ...(options.initialPair === undefined ? {} : { initialPair: options.initialPair }),
    onFocusConsumed: () => {
      recorded.consumed += 1;
    },
  });

  return {
    host,
    recorded,
    root,
    /** Mount and let the first loads settle. */
    async mount(): Promise<void> {
      await act(async () => {
        root.render(element);
      });
      await settle();
    },
    async dispose(): Promise<void> {
      await act(async () => root.unmount());
      host.remove();
    },
  };
}

/** Let pending promises and renders settle. */
async function settle(): Promise<void> {
  await act(async () => {
    await new Promise(resolve => setTimeout(resolve, 0));
  });
}

/** One element by its `data-rm` marker. */
function part(host: HTMLElement, name: string): HTMLElement | null {
  return host.querySelector<HTMLElement>(`[data-rm="${name}"]`);
}

/** Click an element and let the request settle. */
async function click(element: HTMLElement | null): Promise<void> {
  if (element === null) throw new Error("nothing to click");
  await act(async () => element.click());
  await settle();
}

describe("the comparison surface's exits", () => {
  it("opens a file through the panel's file action", async () => {
    const surface = mountSurface({});
    await surface.mount();
    await click(part(surface.host, "tab-files"));

    await click(surface.host.querySelector('[data-rm="open-in-files"]'));

    // The surface names the path; which view opens it is the panel's business.
    expect(surface.recorded.files).toEqual(["src/a.ts"]);
    await surface.dispose();
  });

  it("shows a commit through the panel's history action", async () => {
    const surface = mountSurface({});
    await surface.mount();
    // The commit detail only exists once a commit is selected.
    await click(surface.host.querySelector('[data-testid="commit-row"]'));

    await click(surface.host.querySelector('[data-rm="open-in-git"]'));

    expect(surface.recorded.commits).toEqual(["d".repeat(40)]);
    await surface.dispose();
  });

  it("leaves compare mode from its own action", async () => {
    const surface = mountSurface({});
    await surface.mount();

    await click(part(surface.host, "exit"));

    expect(surface.recorded.exits).toBe(1);
    await surface.dispose();
  });

  it("draws no file action when the panel offers none", async () => {
    const surface = mountSurface({ withFileAction: false });
    await surface.mount();
    await click(part(surface.host, "tab-files"));

    // A host without the file panel still gets the comparison; a button that
    // cannot open anything is a dead end, so it is not drawn.
    expect(surface.host.querySelector('[data-rm="open-in-files"]')).toBeNull();
    await surface.dispose();
  });

  it("adopts the pair the panel hands it and acknowledges it once", async () => {
    const surface = mountSurface({ initialPair: { base: "main", head: "feature" } });
    await surface.mount();

    expect((part(surface.host, "base") as HTMLSelectElement | null)?.value).toBe("main");
    expect((part(surface.host, "head") as HTMLSelectElement | null)?.value).toBe("feature");
    expect(surface.recorded.consumed).toBe(1);
    await surface.dispose();
  });
});
