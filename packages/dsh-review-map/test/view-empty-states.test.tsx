// @vitest-environment jsdom
/**
 * Two states where the review used to leave the reader with nothing to do: a
 * clean worktree, and an untracked directory git folded into one row.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createReviewMapView, type ReviewMapViewStrings } from "../src/client/view.tsx";
import type { ReviewRuntime } from "../src/client/runtime.ts";
import type { ChangedFile, ReviewScope, ReviewSnapshot, ReviewSnapshotResult } from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const STRINGS = {
  title: "本地评审",
  repoFallback: "未知仓库",
  scopeWorktree: "未提交",
  scopeBranch: "分支对比",
  refresh: "重新读取",
  statLines: "源码行",
  statFiles: "改动文件",
  uncommitted: "未提交 {count}",
  listMetaWorktree: "未提交改动",
  listMetaBranch: "对比 {base}",
  listSort: "按变更量排序",
  listEmpty: "工作区没有变更",
  listEmptyBranch: "与基线没有差异",
  listEmptyToBranch: "查看分支对比",
  scopeCommit: "提交 {hash}",
  listEmptyCommit: "该提交没有改动",
  loading: "加载中",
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
  empty: "选择会话后加载变更",
  emptyHint: "评审视图会在这里按变更范围铺开。",
  detailClose: "关闭详情",
  detailTruncated: "已截断",
  detailBinary: "二进制文件 {size}",
  detailUnknownSize: "未知大小",
  detailEmpty: "该文件没有可显示的差异",
  detailUntrackedDir: "未跟踪目录：git 把整个目录折叠成一行，内容不逐文件列出",
  detailErrorConflicted: "文件有未解决的冲突",
  detailErrorTooLarge: "文件过大，已跳过",
  detailErrorUnreadable: "读取失败",
  detailErrorBadRequest: "无法读取该文件",
  detailErrorUnknown: "读取该文件时出错",
} as ReviewMapViewStrings;

function file(overrides: Partial<ChangedFile> & { path: string }): ChangedFile {
  return { status: "modified", additions: 1, deletions: 0, binary: false, untracked: false, ...overrides };
}

function snapshot(files: readonly ChangedFile[], overrides: Partial<ReviewSnapshot> = {}): ReviewSnapshot {
  return {
    repo: "dsh-plugins",
    head: { kind: "branch", ref: "main", shortHash: "abc1234" },
    scope: "worktree",
    baseRef: null,
    uncommitted: files.length,
    files,
    summary: { files: files.length, additions: 0, deletions: 0 },
    ...overrides,
  };
}

function fakeRuntime(byScope: Partial<Record<ReviewScope["kind"], ReviewSnapshotResult>>) {
  const scopes: string[] = [];
  const diffs: string[] = [];
  const missing: ReviewSnapshotResult = { ok: false, error: { code: "no-base", message: "scope not stubbed" } };
  const runtime: ReviewRuntime = {
    async loadSnapshot(_sessionId, scope) {
      scopes.push(scope.kind);
      return byScope[scope.kind] ?? missing;
    },
    async loadDiff(_sessionId, _scope, path) {
      diffs.push(path);
      return { ok: false, error: { code: "unreadable", message: `${path} could not be read` } };
    },
  };
  return { runtime, scopes, diffs };
}

describe("review empty and folded states", () => {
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

  async function settle(): Promise<void> {
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
  }

  async function mount(runtime: ReviewRuntime): Promise<void> {
    const View = createReviewMapView({ strings: STRINGS, runtime });
    await act(async () => {
      root.render(createElement(View, { sessionId: "session-1" }));
    });
    await settle();
  }

  function part(name: string): HTMLElement | null {
    return host.querySelector<HTMLElement>(`[data-rm="${name}"]`);
  }

  it("offers the branch comparison from a clean worktree and switches to it", async () => {
    const { runtime, scopes } = fakeRuntime({
      worktree: { ok: true, snapshot: snapshot([]) },
      branch: { ok: true, snapshot: snapshot([file({ path: "a.ts" })], { scope: "branch", baseRef: "abc1234" }) },
    });
    await mount(runtime);

    expect(part("list-empty")?.textContent).toContain(STRINGS.listEmpty);
    const action = host.querySelector<HTMLButtonElement>('[data-testid="review-empty-to-branch"]');
    expect(action?.textContent).toBe(STRINGS.listEmptyToBranch);
    if (action === null) throw new Error("no branch action");
    await act(async () => action.click());
    await settle();

    expect(scopes).toEqual(["worktree", "branch"]);
    expect(host.querySelector('[data-rm="scope-branch"]')?.getAttribute("aria-pressed")).toBe("true");
    expect([...host.querySelectorAll('[data-testid="review-row"]')].map(row => row.getAttribute("data-path"))).toEqual(["a.ts"]);
  });

  it("says the branch has no difference, without offering the range it is already on", async () => {
    const { runtime } = fakeRuntime({
      worktree: { ok: true, snapshot: snapshot([file({ path: "a.ts" })]) },
      branch: { ok: true, snapshot: snapshot([], { scope: "branch", baseRef: "abc1234" }) },
    });
    await mount(runtime);
    const branch = host.querySelector<HTMLButtonElement>('[data-rm="scope-branch"]');
    await act(async () => branch?.click());
    await settle();

    expect(part("list-empty")?.textContent).toBe(STRINGS.listEmptyBranch);
    expect(host.querySelector('[data-testid="review-empty-to-branch"]')).toBeNull();
  });

  it("names an empty commit instead of the worktree sentence and hides the uncommitted count", async () => {
    const hash = "a".repeat(40);
    const { runtime } = fakeRuntime({
      worktree: { ok: true, snapshot: snapshot([file({ path: "a.ts" })]) },
      branch: { ok: true, snapshot: snapshot([], { scope: "branch", baseRef: "abc1234" }) },
      commit: { ok: true, snapshot: snapshot([], { scope: "commit", baseRef: "b".repeat(40) }) },
    });
    const View = createReviewMapView({ strings: STRINGS, runtime });
    await act(async () => {
      root.render(
        createElement(View, {
          sessionId: "session-1",
          viewRequest: { view: "review-map", focus: `commit:${hash}` },
          completeViewRequest: () => {},
        }),
      );
    });
    await settle();

    expect(part("list-empty")?.textContent).toContain(STRINGS.listEmptyCommit);
    expect(part("uncommitted")).toBeNull();
  });

  it("explains a folded untracked directory instead of failing to read it", async () => {    const { runtime, diffs } = fakeRuntime({
      worktree: {
        ok: true,
        snapshot: snapshot([
          file({ path: "packages/new-pkg/", status: "untracked", untracked: true, additions: null, deletions: null }),
        ]),
      },
      branch: { ok: true, snapshot: snapshot([], { scope: "branch", baseRef: "abc1234" }) },
    });
    await mount(runtime);
    const row = host.querySelector<HTMLElement>('[data-testid="review-row"]');
    await act(async () => row?.click());
    await settle();

    expect(diffs).toEqual([]);
    const detail = host.querySelector('[data-testid="review-detail"]');
    expect(detail?.querySelector('[data-rm="detail-error"]')).toBeNull();
    expect(detail?.querySelector('[data-rm="detail-dir"]')?.textContent).toBe(STRINGS.detailUntrackedDir);
  });
});
