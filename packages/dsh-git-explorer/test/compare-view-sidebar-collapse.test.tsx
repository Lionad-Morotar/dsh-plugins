// @vitest-environment jsdom
/**
 * The list pane's collapse, as the reader meets it.
 *
 * The product decision under test is the memory, not the pixels: collapsing is
 * a workspace-scoped choice keyed by the repository root the refs route
 * reports, so another repository's list must still arrive open, and the fold
 * must survive the tab switches that unmount this view.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createCompareSurface, type CompareViewStrings } from "../src/client/compare/view.tsx";
import type { CompareSurfaceProps } from "../src/client/compare/view.tsx";
import type { CompareRuntime } from "../src/client/compare/runtime.ts";
import type { CompareSnapshot, CompareSnapshotResult, CompareFileDiffResult, RefListing, RefListingResult } from "../src/host/compare/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/**
 * The surface as the panel builds it.
 *
 * One instance for the whole file: a component type created inside a test would
 * be a new type on every render, and React would remount the tree instead of
 * updating it. The stylesheet is skipped because jsdom has no layout to style.
 */
const Surface = createCompareSurface({ installStyles: () => {} });

/** The props the panel passes to a mounted surface. */
function surfaceProps(
  sessionId: string,
  runtime: CompareRuntime,
  extra: Partial<CompareSurfaceProps> = {},
): CompareSurfaceProps {
  return {
    sessionId,
    runtime,
    strings: STRINGS,
    memory: {},
    onOpenInGit: () => {},
    onExit: () => {},
    ...extra,
  };
}


/** The strings the entry would resolve, with the collapse copy included. */
const STRINGS: CompareViewStrings = {
  title: "分支对比",
  repoFallback: "未知仓库",
  baseLabel: "base",
  headLabel: "head",
  swap: "交换",
  refresh: "重新读取",
  tabCommits: "提交",
  tabFiles: "文件",
  collapseSidebar: "收起清单",
  expandSidebar: "展开清单",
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

/** A runtime whose refs answer names one repository root; "" means none. */
function runtimeOf(root: string): CompareRuntime {
  const refs: RefListingResult = {
    ok: true,
    listing: {
      repo: "dsh-plugins",
      ...(root === "" ? {} : { root }),
      head: { kind: "branch", ref: "feature", shortHash: "abc1234" },
      refs: [
        { name: "feature", kind: "branch", isDefault: false },
        { name: "main", kind: "branch", isDefault: true },
      ],
      defaultBase: "main",
    },
  };
  const compare: CompareSnapshotResult = {
    ok: true,
    compare: {
      reading: {
        base: { input: "main", hash: "a".repeat(40), short: "aaaaaaa" },
        head: { input: "feature", hash: "b".repeat(40), short: "bbbbbbb" },
        mergeBase: { hash: "c".repeat(40), short: "ccccccc" },
        ahead: 0,
        behind: 0,
      },
      commits: { commits: [], truncated: false },
      files: { files: [], summary: { files: 0, additions: 0, deletions: 0 } },
    } as CompareSnapshot,
  };
  return {
    async loadRefs() {
      return refs;
    },
    async loadCompare() {
      return compare;
    },
    async loadDiff(): Promise<CompareFileDiffResult> {
      throw new Error("the detail pane does not open in these cases");
    },
  };
}

describe("comparison sidebar collapse", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    localStorage.clear();
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
  });

  async function show(rootPath = "/repo"): Promise<void> {
    const runtime = runtimeOf(rootPath);
    await act(async () => {
      root.render(createElement(Surface, surfaceProps("session-1", runtime)));
    });
    for (let index = 0; index < 6; index += 1) {
      await act(async () => {
        await Promise.resolve();
      });
    }
  }

  function collapseButton(): HTMLButtonElement | null {
    return host.querySelector<HTMLButtonElement>('[data-testid="compare-sidebar-collapse"]');
  }

  function expandButton(): HTMLButtonElement | null {
    return host.querySelector<HTMLButtonElement>('[data-testid="compare-sidebar-expand"]');
  }

  async function click(button: HTMLButtonElement | null): Promise<void> {
    if (button === null) throw new Error("no button");
    await act(async () => button.click());
    for (let index = 0; index < 2; index += 1) {
      await act(async () => {
        await Promise.resolve();
      });
    }
  }

  it("collapses the list to a rail and remembers it per repository", async () => {
    await show();

    expect(host.querySelector('[data-rm="list"]')).not.toBeNull();
    await click(collapseButton());

    expect(host.querySelector('[data-rm="list"]')).toBeNull();
    expect(expandButton()).not.toBeNull();
    expect(localStorage.getItem("dsh-git-explorer:compare.sidebar-collapsed./repo")).toBe("1");
  });

  it("expands back and clears the remembered state", async () => {
    await show();
    await click(collapseButton());
    await click(expandButton());

    expect(host.querySelector('[data-rm="list"]')).not.toBeNull();
    expect(localStorage.getItem("dsh-git-explorer:compare.sidebar-collapsed./repo")).toBeNull();
  });

  it("restores a remembered collapse on the next mount", async () => {
    localStorage.setItem("dsh-git-explorer:compare.sidebar-collapsed./repo", "1");
    await show();

    expect(host.querySelector('[data-rm="list"]')).toBeNull();
    expect(expandButton()).not.toBeNull();
  });

  it("keeps another repository's list open", async () => {
    localStorage.setItem("dsh-git-explorer:compare.sidebar-collapsed./other", "1");
    await show();

    expect(host.querySelector('[data-rm="list"]')).not.toBeNull();
    expect(collapseButton()).not.toBeNull();
  });

  it("falls back to the no-repository bucket when an older host names no root", async () => {
    // The empty string is the sentinel for "the listing answered without a
    // root": an undefined argument would trip this helper's own default and
    // silently test the rooted path instead.
    await show("");
    await click(collapseButton());

    expect(localStorage.getItem("dsh-git-explorer:compare.sidebar-collapsed.")).toBe("1");
  });
});
