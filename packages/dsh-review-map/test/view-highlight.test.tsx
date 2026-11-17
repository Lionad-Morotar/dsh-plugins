// @vitest-environment jsdom
/**
 * The diff with colour: tokens reach the right row, and colour never blocks the
 * text.
 *
 * jsdom has no layout, so this asserts the DOM a reader would select and copy —
 * the row's text stays whole, and the coloured pieces are children of it. The
 * highlighter is injected because the real one's whole job is fetching a chunk,
 * which a unit test neither can nor should do.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createReviewMapView, type ReviewMapViewStrings } from "../src/client/view.tsx";
import type { DiffHighlighter } from "../src/client/highlight.ts";
import type { ReviewRuntime } from "../src/client/runtime.ts";
import type { FileDiffResult, ReviewSnapshot } from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const STRINGS: ReviewMapViewStrings = {
  title: "本地评审",
  repoFallback: "未知仓库",
  scopeWorktree: "未提交",
  scopeBranch: "分支对比",
  scopeCommit: "提交 {hash}",
  refresh: "重新读取",
  statLines: "源码行",
  statFiles: "改动文件",
  statNewImports: "新增导入",
  statDroppedImports: "丢失导入",
  indexPartial: "索引 {parsed}/{total}",
  unresolved: "≥{count} 未解析",
  uncommitted: "未提交 {count}",
  listMetaWorktree: "未提交改动",
  listMetaBranch: "对比 {base}",
  listSort: "按变更量排序",
  listEmpty: "工作区没有变更",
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
  detailErrorConflicted: "文件有未解决的冲突",
  detailErrorTooLarge: "文件过大，已跳过",
  detailErrorUnreadable: "读取失败",
  detailErrorBadRequest: "无法读取该文件",
  detailErrorUnknown: "读取该文件时出错",
  detailEmpty: "该文件没有可显示的差异",
};

const SNAPSHOT: ReviewSnapshot = {
  repo: "dsh-plugins",
  head: { kind: "branch", ref: "main", shortHash: "abc1234" },
  scope: "worktree",
  baseRef: null,
  uncommitted: 1,
  files: [{ path: "src/a.ts", status: "modified", additions: 1, deletions: 1, binary: false, untracked: false }],
  summary: { files: 1, additions: 1, deletions: 1 },
};

const DIFF: FileDiffResult = {
  ok: true,
  diff: {
    kind: "text",
    path: "src/a.ts",
    truncated: false,
    hunks: [
      {
        oldStart: 1,
        oldLines: 3,
        newStart: 1,
        newLines: 3,
        lines: [
          { kind: "context", oldLine: 1, newLine: 1, text: "keep" },
          { kind: "del", oldLine: 2, newLine: null, text: "const before = 1;" },
          { kind: "add", oldLine: null, newLine: 2, text: "const after = 2;" },
        ],
      },
    ],
  },
};

function runtime(): ReviewRuntime {
  return {
    async loadSnapshot() {
      return { ok: true, snapshot: SNAPSHOT };
    },
    async loadDiff() {
      return DIFF;
    },
  };
}

describe("the highlighted diff", () => {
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

  /** Mount the view with one file, open it, and let every promise settle. */
  async function open(highlighter: DiffHighlighter): Promise<void> {
    const View = createReviewMapView({ strings: STRINGS, runtime: runtime(), highlighter });
    await act(async () => {
      root.render(createElement(View, { sessionId: "session-1" }));
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    const row = host.querySelector<HTMLElement>('[data-testid="review-row"]');
    await act(async () => row?.click());
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
  }

  /** The text of every diff row, in order. */
  function lineTexts(): string[] {
    return [...host.querySelectorAll<HTMLElement>('[data-rm="diff-line"]')].map(
      line => line.querySelector('[data-rm="diff-text"]')?.textContent ?? "",
    );
  }

  it("paints the tokens it is given and leaves the row text whole", async () => {
    const calls: string[] = [];
    await open({
      async highlight(path, layout) {
        calls.push(path);
        expect(layout.blocks).toEqual([{ old: "keep\nconst before = 1;", new: "keep\nconst after = 2;" }]);
        expect(layout.firstLine).toBe("keep");
        return new Map([
          ["1:1", [{ from: 0, to: 4, className: "hl-syn-keyword" }]],
          ["x:2", [{ from: 0, to: 5, className: "hl-syn-keyword" }]],
        ]);
      },
    });
    expect(calls).toEqual(["src/a.ts"]);
    expect(lineTexts()).toEqual(["keep", "const before = 1;", "const after = 2;"]);
    const painted = [...host.querySelectorAll<HTMLElement>('[data-rm="diff-text"] .hl-syn-keyword')];
    expect(painted.map(node => node.textContent)).toEqual(["keep", "const"]);
  });

  it("shows plain text when the highlighter rejects", async () => {
    await open({
      async highlight() {
        throw new Error("chunk 404");
      },
    });
    expect(lineTexts()).toEqual(["keep", "const before = 1;", "const after = 2;"]);
    expect(host.querySelectorAll(".hl-syn-keyword")).toHaveLength(0);
  });
});
