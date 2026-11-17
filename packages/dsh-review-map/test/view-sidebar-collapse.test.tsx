// @vitest-environment jsdom
/**
 * The change list's collapse, as the reader meets it.
 *
 * The product decision under test is the memory, not the pixels: collapsing is
 * a workspace-scoped choice keyed by the repository root the state route
 * reports, so another repository's list must still arrive open, and a collapsed
 * list with no detail open must say so rather than read as an empty review.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createReviewMapView, type ReviewMapViewStrings } from "../src/client/view.tsx";
import type { ReviewRuntime } from "../src/client/runtime.ts";
import type { ChangedFile, ReviewSnapshot, ReviewSnapshotResult } from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** The strings the entry would resolve, with the collapse copy included. */
const STRINGS: ReviewMapViewStrings = {
  title: "本地评审",
  repoFallback: "未知仓库",
  scopeWorktree: "未提交",
  scopeBranch: "分支对比",
  scopeCommit: "提交 {hash}",
  refresh: "重新读取",
  statLines: "源码行",
  statFiles: "改动文件",
  uncommitted: "未提交 {count}",
  listMetaWorktree: "未提交改动",
  listMetaBranch: "对比 {base}",
  listSort: "按变更量排序",
  collapseSidebar: "收起变更清单",
  expandSidebar: "展开变更清单",
  listCollapsedHint: "变更清单已收起",
  listEmpty: "工作区没有变更",
  markBinary: "二进制",
  markUntracked: "未跟踪",
  markConflicted: "冲突",
  renameHint: "原路径 {path}",
  statusAdded: "新增",
  statusModified: "修改",
  statusDeleted: "删除",
  statusRenamed: "重命名",
  statusCopied: "复制",
  statusTypeChanged: "类型变更",
  statusUntracked: "未跟踪",
  statusConflicted: "冲突",
  statusUnknown: "未知",
  errorNotARepo: "这个目录不是 git 仓库",
  errorNoBase: "仓库没有可比基线",
  errorNoSession: "会话没有工作区",
  errorTooLarge: "变更太大，无法完整读取",
  errorConflicted: "该文件处于冲突中",
  errorUnreadable: "读取失败",
  errorUnknown: "读取变更时出错",
  loading: "加载中",
  empty: "选择会话后加载变更",
  emptyHint: "评审视图会在这里按变更范围铺开。",
  detailClose: "关闭详情",
  detailTruncated: "已截断",
  detailBinary: "二进制文件 {size}",
  detailUnknownSize: "未知大小",
  detailEmpty: "该文件没有可显示的差异",
  detailErrorConflicted: "文件有未解决的冲突",
  detailErrorTooLarge: "文件过大，已跳过",
  detailErrorUnreadable: "读取失败",
  detailErrorBadRequest: "无法读取该文件",
  detailErrorUnknown: "读取该文件时出错",
};

function file(path: string): ChangedFile {
  return { path, status: "modified", additions: 3, deletions: 1, binary: false, untracked: false };
}

function snapshotOf(root: string): ReviewSnapshot {
  const files = [file("src/client/view.tsx")];
  return {
    repo: "dsh-plugins",
    root,
    head: { kind: "branch", ref: "main", shortHash: "abc1234" },
    scope: "worktree",
    baseRef: null,
    uncommitted: files.length,
    files,
    summary: { files: files.length, additions: 3, deletions: 1 },
  };
}

/** A runtime answering one snapshot; the detail panel never opens here. */
function runtimeOf(root: string): ReviewRuntime {
  const answer: ReviewSnapshotResult = { ok: true, snapshot: snapshotOf(root) };
  return {
    async loadSnapshot() {
      return answer;
    },
    async loadDiff() {
      throw new Error("the detail panel does not open in these cases");
    },
  };
}

describe("review sidebar collapse", () => {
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

  async function mount(runtime: ReviewRuntime): Promise<void> {
    const View = createReviewMapView({ strings: STRINGS, runtime });
    await act(async () => {
      root.render(createElement(View, { sessionId: "session-1" }));
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
  }

  function collapseButton(): HTMLButtonElement | null {
    return host.querySelector<HTMLButtonElement>('[data-testid="review-sidebar-collapse"]');
  }

  function expandButton(): HTMLButtonElement | null {
    return host.querySelector<HTMLButtonElement>('[data-testid="review-sidebar-expand"]');
  }

  async function click(button: HTMLButtonElement | null): Promise<void> {
    if (button === null) throw new Error("no button");
    await act(async () => button.click());
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
  }

  it("collapses the list to a rail, says so without a detail, and remembers per repository", async () => {
    await mount(runtimeOf("/repo"));

    expect(host.querySelector('[data-rm="list"]')).not.toBeNull();
    await click(collapseButton());

    expect(host.querySelector('[data-rm="list"]')).toBeNull();
    expect(expandButton()).not.toBeNull();
    // A collapsed list with nothing open beside it must not read as an empty
    // review; the sentence keeps the reader's own act visible.
    expect(host.querySelector('[data-rm="list-collapsed-hint"]')).not.toBeNull();
    expect(localStorage.getItem("dsh-review-map.sidebar-collapsed./repo")).toBe("1");
  });

  it("expands back and clears the remembered state", async () => {
    await mount(runtimeOf("/repo"));
    await click(collapseButton());
    await click(expandButton());

    expect(host.querySelector('[data-rm="list"]')).not.toBeNull();
    expect(host.querySelector('[data-rm="list-collapsed-hint"]')).toBeNull();
    expect(localStorage.getItem("dsh-review-map.sidebar-collapsed./repo")).toBeNull();
  });

  it("restores a remembered collapse on the next mount", async () => {
    localStorage.setItem("dsh-review-map.sidebar-collapsed./repo", "1");
    await mount(runtimeOf("/repo"));

    expect(host.querySelector('[data-rm="list"]')).toBeNull();
    expect(expandButton()).not.toBeNull();
  });

  it("keeps another repository's list open", async () => {
    localStorage.setItem("dsh-review-map.sidebar-collapsed./other", "1");
    await mount(runtimeOf("/repo"));

    expect(host.querySelector('[data-rm="list"]')).not.toBeNull();
    expect(collapseButton()).not.toBeNull();
  });

  it("falls back to the no-repository bucket when an older host names no root", async () => {
    const { root: _omit, ...withoutRoot } = snapshotOf("/repo");
    void _omit;
    const runtime: ReviewRuntime = {
      async loadSnapshot() {
        return { ok: true, snapshot: withoutRoot } as ReviewSnapshotResult;
      },
      async loadDiff() {
        throw new Error("unreachable");
      },
    };
    await mount(runtime);
    await click(collapseButton());

    expect(localStorage.getItem("dsh-review-map.sidebar-collapsed.")).toBe("1");
  });
});
