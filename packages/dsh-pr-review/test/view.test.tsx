// @vitest-environment jsdom
/**
 * The review view's rendered behaviour, driven through a fake runtime.
 *
 * jsdom implements no layout, so everything here is asserted by structure and
 * by the text a reader sees: which rows exist, what a row reads, what a click
 * selects, and which state sentence an unconfigured token produces. Nothing
 * asserts internal state names or a whole-DOM snapshot.
 *
 * The runtime is injected rather than fetched, which is the seam the view was
 * built against: a preview and a test both supply one, and the component never
 * knows which.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createPrReviewView, type PrReviewViewStrings } from "../src/client/view.tsx";
import type { DiffHighlighter } from "../src/client/highlight.ts";
import type { PrReviewRuntime } from "../src/client/runtime.ts";
import type {
  CompareFilesResult,
  CredentialStatus,
  FileDiffResult,
  PullListResult,
  PullSummary,
} from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** The strings the entry would resolve, spelled out so a case can read them. */
const STRINGS: PrReviewViewStrings = {
  title: "PR 评审",
  repoLabel: "仓库",
  repoPlaceholder: "owner/repo",
  load: "加载",
  refresh: "重新读取",
  credentialConfigured: "凭据已配置",
  credentialMissing: "未配置凭据",
  loading: "加载中",
  idleTitle: "输入 Gitee 仓库开始评审",
  idleHint: "形如 owner/repo。只读开放 PR，不做任何写操作。",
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
};

/** One pull with the fields a case cares about. */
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

const PULL_A = makePull({
  number: 51,
  title: "feat(apps): unify dashboard layout",
  authorLogin: "teammate-a",
  authorName: "Teammate A",
  updatedAt: "2026-11-16T10:00:00+08:00",
  head: { ref: "feature/dashboard-style", sha: "c".repeat(40), label: "teammate-a:feature/dashboard-style" },
  base: { ref: "develop", sha: "8".repeat(40), label: "acme:develop" },
  assignees: [
    { login: "reviewer-a", accept: true },
    { login: "reviewer-b", accept: false },
  ],
});
const PULL_B = makePull({
  number: 42,
  title: "wip: draft of the billing export",
  authorLogin: "teammate-b",
  draft: true,
  updatedAt: "2026-11-17T09:30:00+08:00",
});

const LIST: PullListResult = { ok: true, pulls: [PULL_A, PULL_B], truncated: false };

const FILES: CompareFilesResult = {
  ok: true,
  files: [
    { filename: "src/dashboard/NewPanel.ts", status: "added", additions: 3, deletions: 0, truncated: false },
    { filename: "src/dashboard/StatCard.ts", status: "modified", additions: 6, deletions: 3, truncated: false },
    { filename: "assets/logo.png", status: "modified", additions: 0, deletions: 0, truncated: false },
  ],
  mergeBaseSha: "8".repeat(40),
  truncated: false,
};

/** The whole-file diff the fake runtime answers for StatCard.ts. */
const STATCARD_DIFF: FileDiffResult = {
  ok: true,
  diff: {
    kind: "text",
    path: "src/dashboard/StatCard.ts",
    truncated: false,
    hunks: [
      {
        oldStart: 1,
        oldLines: 2,
        newStart: 1,
        newLines: 3,
        lines: [
          { kind: "context", oldLine: 1, newLine: 1, text: "export interface StatCardProps {" },
          { kind: "add", oldLine: null, newLine: 2, text: "  trend: \"up\" | \"down\";" },
          { kind: "context", oldLine: 2, newLine: 3, text: "}" },
        ],
      },
    ],
    full: ["export interface StatCardProps {", "  trend: \"up\" | \"down\";", "}"],
  },
};

/** The same change without the whole file: the hunk fallback. */
const HUNKS_ONLY_DIFF: FileDiffResult = {
  ok: true,
  diff: {
    kind: "text",
    path: "src/dashboard/StatCard.ts",
    truncated: false,
    hunks: [
      {
        oldStart: 1,
        oldLines: 2,
        newStart: 1,
        newLines: 3,
        lines: [
          { kind: "context", oldLine: 1, newLine: 1, text: "export interface StatCardProps {" },
          { kind: "add", oldLine: null, newLine: 2, text: "  trend: \"up\" | \"down\";" },
          { kind: "context", oldLine: 2, newLine: 3, text: "}" },
        ],
      },
    ],
  },
};

const DIFFS: Record<string, FileDiffResult> = {
  "src/dashboard/StatCard.ts": STATCARD_DIFF,
  "src/dashboard/NewPanel.ts": {
    ok: true,
    diff: { kind: "added", path: "src/dashboard/NewPanel.ts", lines: ["export const panel = 1;", "export default panel;"] },
  },
  "assets/logo.png": { ok: true, diff: { kind: "binary", path: "assets/logo.png", bytes: 10 } },
};

/** A fake runtime with controllable answers and a call log. */
function fakeRuntime(
  answers: {
    credential?: CredentialStatus;
    pulls?: PullListResult;
    files?: CompareFilesResult;
    diffs?: Record<string, FileDiffResult>;
  } = {},
) {
  const calls: { kind: string; owner?: string; repo?: string; number?: number; path?: string }[] = [];
  const runtime: PrReviewRuntime = {
    async loadCredential() {
      calls.push({ kind: "credential" });
      return answers.credential ?? { configured: true, writable: true };
    },
    async loadPulls(owner, repo) {
      calls.push({ kind: "pulls", owner, repo });
      return answers.pulls ?? LIST;
    },
    async loadPull() {
      throw new Error("the list summary already carries the meta header's facts");
    },
    async loadFiles(owner, repo, number) {
      calls.push({ kind: "files", owner, repo, number });
      return answers.files ?? FILES;
    },
    async loadDiff(owner, repo, number, path) {
      calls.push({ kind: "diff", owner, repo, number, path });
      return (answers.diffs ?? DIFFS)[path] ?? { ok: false, error: "bad-request" };
    },
  };
  return { runtime, calls };
}

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

/** Mount the view and let the mount effects land. */
async function mount(runtime: PrReviewRuntime, sessionId = "s1", highlighter?: DiffHighlighter) {
  const View = createPrReviewView({ strings: STRINGS, runtime, ...(highlighter === undefined ? {} : { highlighter }) });
  await act(async () => {
    root.render(createElement(View, { sessionId }));
  });
}

function rows(): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('[data-testid="pr-row"]'));
}

function fileRows(): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('[data-testid="pr-file-row"]'));
}

function diffLines(): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('[data-testid="diff-line"]'));
}

function input(): HTMLInputElement {
  const element = container.querySelector<HTMLInputElement>('[data-testid="repo-input"]');
  if (element === null) throw new Error("repo input missing");
  return element;
}

function button(testId: string): HTMLButtonElement {
  const element = container.querySelector<HTMLButtonElement>(`[data-testid="${testId}"]`);
  if (element === null) throw new Error(`button ${testId} missing`);
  return element;
}

/** Type into the repo input the way a reader does. */
async function typeRepo(value: string) {
  const element = input();
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setter?.call(element, value);
    element.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

/** Load the fixture repository and select PULL_A (row index 1). */
async function openPullA(runtime: PrReviewRuntime, highlighter?: DiffHighlighter) {
  await mount(runtime, "s1", highlighter);
  await typeRepo("acme/widget");
  await act(async () => {
    button("load").click();
  });
  await act(async () => {
    rows()[1]?.click();
  });
  // Let the files answer and the auto-opened diff answer settle.
  await act(async () => {
    await new Promise(resolve => setTimeout(resolve, 0));
  });
}

describe("the first mount", () => {
  it("shows the idle invitation and the credential badge", async () => {
    const { runtime } = fakeRuntime();
    await mount(runtime);

    expect(container.textContent).toContain(STRINGS.idleTitle);
    expect(container.querySelector('[data-testid="credential-status"]')?.textContent).toBe(STRINGS.credentialConfigured);
    expect(rows()).toHaveLength(0);
  });

  it("says so when no credential is configured", async () => {
    const { runtime } = fakeRuntime({ credential: { configured: false, writable: true } });
    await mount(runtime);

    expect(container.querySelector('[data-testid="credential-status"]')?.textContent).toBe(STRINGS.credentialMissing);
  });
});

describe("loading a repository", () => {
  it("renders one row per pull, newest activity first, with the identity a review starts from", async () => {
    const { runtime, calls } = fakeRuntime();
    await mount(runtime);

    await typeRepo("acme/widget");
    await act(async () => {
      button("load").click();
    });

    expect(calls).toContainEqual({ kind: "pulls", owner: "acme", repo: "widget" });
    const rendered = rows();
    expect(rendered).toHaveLength(2);
    // PULL_B was updated later, so it leads even though the platform sent A first.
    expect(rendered[0]?.getAttribute("data-number")).toBe("42");
    expect(rendered[1]?.getAttribute("data-number")).toBe("51");
    expect(rendered[1]?.textContent).toContain("feat(apps): unify dashboard layout");
    expect(rendered[1]?.textContent).toContain("#51");
    expect(rendered[1]?.textContent).toContain("Teammate A");
    expect(rendered[1]?.textContent).toContain("feature/dashboard-style → develop");
    expect(rendered[1]?.textContent).toContain(STRINGS.stateOpen);
    expect(container.textContent).toContain("2 个开放 PR");
  });

  it("marks a draft pull as a draft", async () => {
    const { runtime } = fakeRuntime();
    await mount(runtime);

    await typeRepo("acme/widget");
    await act(async () => {
      button("load").click();
    });

    expect(rows()[0]?.textContent).toContain(STRINGS.draft);
    expect(rows()[1]?.textContent).not.toContain(STRINGS.draft);
  });

  it("refuses a malformed repository without spending a request", async () => {
    const { runtime, calls } = fakeRuntime();
    await mount(runtime);

    await typeRepo("not a repo");
    await act(async () => {
      button("load").click();
    });

    expect(container.textContent).toContain(STRINGS.errorBadRequest);
    expect(calls.filter(call => call.kind === "pulls")).toHaveLength(0);
  });

  it("renders the unconfigured-credential state as a sentence, not a broken panel", async () => {
    const { runtime } = fakeRuntime({ pulls: { ok: false, error: "no-credential" } });
    await mount(runtime);

    await typeRepo("acme/widget");
    await act(async () => {
      button("load").click();
    });

    expect(container.textContent).toContain(STRINGS.errorNoCredential);
    expect(rows()).toHaveLength(0);
  });

  it("renders an empty repository as an empty state", async () => {
    const { runtime } = fakeRuntime({ pulls: { ok: true, pulls: [], truncated: false } });
    await mount(runtime);

    await typeRepo("acme/widget");
    await act(async () => {
      button("load").click();
    });

    expect(container.textContent).toContain(STRINGS.listEmpty);
  });

  it("re-reads on refresh", async () => {
    const { runtime, calls } = fakeRuntime();
    await mount(runtime);

    await typeRepo("acme/widget");
    await act(async () => {
      button("load").click();
    });
    await act(async () => {
      button("refresh").click();
    });

    expect(calls.filter(call => call.kind === "pulls")).toHaveLength(2);
  });
});

describe("selecting a pull", () => {
  it("marks the clicked row selected and opens the review pane on it", async () => {
    const { runtime } = fakeRuntime();
    await openPullA(runtime);

    expect(rows()[1]?.getAttribute("data-selected")).toBe("true");
    expect(rows()[0]?.getAttribute("data-selected")).toBe("false");
    const meta = container.querySelector('[data-testid="pr-meta"]');
    expect(meta?.textContent).toContain("feat(apps): unify dashboard layout");
  });

  it("moves the selection with the arrow keys", async () => {
    const { runtime } = fakeRuntime();
    await mount(runtime);

    await typeRepo("acme/widget");
    await act(async () => {
      button("load").click();
    });
    const list = container.querySelector<HTMLElement>('[data-testid="pr-list"]');
    await act(async () => {
      list?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    });

    expect(rows()[0]?.getAttribute("data-selected")).toBe("true");
  });
});

describe("the meta header", () => {
  it("reads the pull's identity: number, title, author, branches, state and each reviewer's acceptance", async () => {
    const { runtime } = fakeRuntime();
    await openPullA(runtime);

    const meta = container.querySelector('[data-testid="pr-meta"]');
    const text = meta?.textContent ?? "";
    expect(text).toContain("#51");
    expect(text).toContain("feat(apps): unify dashboard layout");
    expect(text).toContain("Teammate A");
    expect(text).toContain("feature/dashboard-style → develop");
    expect(text).toContain(STRINGS.stateOpen);
    expect(text).toContain(STRINGS.assigneesLabel);
    expect(text).toContain("reviewer-a");
    expect(text).toContain(STRINGS.accepted);
    expect(text).toContain("reviewer-b");
    expect(text).toContain(STRINGS.pendingReview);
  });
});

describe("the file list", () => {
  it("lists the three-dot changes largest first, with status marks and churn", async () => {
    const { runtime, calls } = fakeRuntime();
    await openPullA(runtime);

    expect(calls).toContainEqual({ kind: "files", owner: "acme", repo: "widget", number: 51 });
    const rendered = fileRows();
    expect(rendered.map(row => row.getAttribute("data-path"))).toEqual([
      "src/dashboard/StatCard.ts",
      "src/dashboard/NewPanel.ts",
      "assets/logo.png",
    ]);
    expect(rendered[0]?.textContent).toContain("StatCard.ts");
    expect(rendered[0]?.textContent).toContain("+6 −3");
    expect(rendered[1]?.textContent).toContain("+3");
    expect(rendered[1]?.textContent).not.toContain("−0");
    expect(rendered[2]?.textContent).not.toContain("+0");
    expect(container.textContent).toContain("3 个改动文件");
  });

  it("opens the largest change automatically, so selecting a pull lands on a diff", async () => {
    const { runtime, calls } = fakeRuntime();
    await openPullA(runtime);

    expect(fileRows()[0]?.getAttribute("data-selected")).toBe("true");
    expect(calls).toContainEqual({ kind: "diff", owner: "acme", repo: "widget", number: 51, path: "src/dashboard/StatCard.ts" });
    expect(diffLines().length).toBeGreaterThan(0);
  });

  it("switches the diff when another file is clicked", async () => {
    const { runtime, calls } = fakeRuntime();
    await openPullA(runtime);

    await act(async () => {
      fileRows()[1]?.click();
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    expect(fileRows()[1]?.getAttribute("data-selected")).toBe("true");
    expect(calls).toContainEqual({ kind: "diff", owner: "acme", repo: "widget", number: 51, path: "src/dashboard/NewPanel.ts" });
    expect(diffLines().map(line => line.querySelector('[data-testid="diff-text"]')?.textContent)).toEqual([
      "export const panel = 1;",
      "export default panel;",
    ]);
  });

  it("says so when the comparison was truncated, without hiding the files it did answer", async () => {
    const { runtime } = fakeRuntime({ files: { ...FILES, truncated: true } });
    await openPullA(runtime);

    expect(container.querySelector('[data-testid="files-truncated"]')?.textContent).toBe(STRINGS.filesTruncated);
    expect(fileRows()).toHaveLength(3);
  });

  it("renders a pull with no changes as an empty state", async () => {
    const { runtime } = fakeRuntime({ files: { ok: true, files: [], mergeBaseSha: "8".repeat(40), truncated: false } });
    await openPullA(runtime);

    expect(container.textContent).toContain(STRINGS.filesEmpty);
    expect(diffLines()).toHaveLength(0);
  });

  it("renders a file-list failure as a sentence in the review pane", async () => {
    const { runtime } = fakeRuntime({ files: { ok: false, error: "rate-limited" } });
    await openPullA(runtime);

    expect(container.querySelector('[data-testid="pr-detail"]')?.textContent).toContain(STRINGS.errorRateLimited);
    expect(fileRows()).toHaveLength(0);
  });
});

describe("the whole-file diff", () => {
  it("spreads the change through the file with both line-number gutters and tinted rows", async () => {
    const { runtime } = fakeRuntime();
    await openPullA(runtime);

    const body = container.querySelector('[data-testid="pr-diff-body"]');
    expect(body?.getAttribute("data-mode")).toBe("full");
    const lines = diffLines();
    expect(lines.map(line => line.getAttribute("data-kind"))).toEqual(["context", "add", "context"]);
    expect(lines.map(line => line.querySelector('[data-testid="diff-old"]')?.textContent)).toEqual(["1", "", "2"]);
    expect(lines.map(line => line.querySelector('[data-testid="diff-new"]')?.textContent)).toEqual(["1", "2", "3"]);
    expect(lines[1]?.querySelector('[data-testid="diff-text"]')?.textContent).toBe("  trend: \"up\" | \"down\";");
    // A whole file carries no hunk headers: the file itself is the context.
    expect(container.querySelectorAll('[data-testid="diff-hunk"]')).toHaveLength(0);
    // The landing target: the first changed row is marked for the scroll.
    expect(lines[1]?.getAttribute("data-first-change")).toBe("true");
    expect(lines[0]?.getAttribute("data-first-change")).toBeNull();
  });

  it("falls back to hunk headers when the whole file could not be read", async () => {
    const { runtime } = fakeRuntime({
      diffs: { "src/dashboard/StatCard.ts": HUNKS_ONLY_DIFF },
    });
    await openPullA(runtime);

    const body = container.querySelector('[data-testid="pr-diff-body"]');
    expect(body?.getAttribute("data-mode")).toBe("diff");
    expect(container.querySelector('[data-testid="diff-hunk"]')?.textContent).toBe("@@ -1,2 +1,3 @@");
    expect(diffLines()).toHaveLength(3);
  });

  it("says the patch is truncated instead of pretending the hunks are the file", async () => {
    const { runtime } = fakeRuntime({
      diffs: {
        "src/dashboard/StatCard.ts": {
          ok: true,
          diff: {
            kind: "text",
            path: "src/dashboard/StatCard.ts",
            truncated: true,
            hunks: [
              {
                oldStart: 1,
                oldLines: 1,
                newStart: 1,
                newLines: 2,
                lines: [
                  { kind: "context", oldLine: 1, newLine: 1, text: "export interface StatCardProps {" },
                  { kind: "add", oldLine: null, newLine: 2, text: "  trend: \"up\" | \"down\";" },
                ],
              },
            ],
          },
        },
      },
    });
    await openPullA(runtime);

    expect(container.querySelector('[data-testid="diff-truncated"]')?.textContent).toBe(STRINGS.diffTruncated);
  });

  it("draws an added file as a plain file: one gutter, no sign column", async () => {
    const { runtime } = fakeRuntime();
    await openPullA(runtime);
    await act(async () => {
      fileRows()[1]?.click();
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    const body = container.querySelector('[data-testid="pr-diff-body"]');
    expect(body?.getAttribute("data-mode")).toBe("file");
    const lines = diffLines();
    expect(lines.map(line => line.querySelector('[data-testid="diff-new"]')?.textContent)).toEqual(["1", "2"]);
    expect(lines[0]?.querySelector('[data-testid="diff-old"]')).toBeNull();
    expect(lines[0]?.querySelector('[data-testid="diff-sign"]')).toBeNull();
  });

  it("draws a deleted file as the old side whole, every line a deletion", async () => {
    const { runtime } = fakeRuntime({
      files: {
        ok: true,
        files: [{ filename: "src/Legacy.ts", status: "removed", additions: 0, deletions: 2, truncated: false }],
        mergeBaseSha: "8".repeat(40),
        truncated: false,
      },
      diffs: {
        "src/Legacy.ts": { ok: true, diff: { kind: "deleted", path: "src/Legacy.ts", lines: ["const legacy = true;", "export default legacy;"] } },
      },
    });
    await openPullA(runtime);

    const lines = diffLines();
    expect(lines.map(line => line.getAttribute("data-kind"))).toEqual(["del", "del"]);
    expect(lines.map(line => line.querySelector('[data-testid="diff-old"]')?.textContent)).toEqual(["1", "2"]);
    expect(lines.map(line => line.querySelector('[data-testid="diff-new"]')?.textContent)).toEqual(["", ""]);
  });

  it("reports a binary by size instead of drawing bytes", async () => {
    const { runtime } = fakeRuntime();
    await openPullA(runtime);
    await act(async () => {
      fileRows()[2]?.click();
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    expect(container.querySelector('[data-testid="pr-diff"]')?.textContent).toContain("二进制文件 10 B");
    expect(diffLines()).toHaveLength(0);
  });

  it("reports an unknown size honestly when even the size could not be read", async () => {
    const { runtime } = fakeRuntime({
      diffs: { "assets/logo.png": { ok: true, diff: { kind: "binary", path: "assets/logo.png", bytes: null } } },
    });
    await openPullA(runtime);
    await act(async () => {
      fileRows()[2]?.click();
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    expect(container.querySelector('[data-testid="pr-diff"]')?.textContent).toContain(STRINGS.diffUnknownSize);
  });

  it("renders a diff failure as a sentence, keeping the file list readable", async () => {
    const { runtime } = fakeRuntime({
      diffs: { "src/dashboard/StatCard.ts": { ok: false, error: "too-large" } },
    });
    await openPullA(runtime);

    expect(container.querySelector('[data-testid="pr-diff"]')?.textContent).toContain(STRINGS.errorTooLarge);
    expect(fileRows()).toHaveLength(3);
  });
});

describe("the highlighted diff", () => {
  it("paints the tokens it is given and leaves the row text whole", async () => {
    const { runtime } = fakeRuntime();
    const calls: string[] = [];
    await openPullA(runtime, {
      async highlight(path, layout) {
        calls.push(path);
        expect(layout.firstLine).toBe("export interface StatCardProps {");
        return new Map([["x:2", [{ from: 2, to: 7, className: "hl-syn-keyword" }]]]);
      },
    });

    expect(calls).toEqual(["src/dashboard/StatCard.ts"]);
    const added = diffLines()[1];
    expect(added?.querySelector('[data-testid="diff-text"]')?.textContent).toBe("  trend: \"up\" | \"down\";");
    expect(added?.querySelector('.hl-syn-keyword')?.textContent).toBe("trend");
  });

  it("shows plain text when the highlighter rejects", async () => {
    const { runtime } = fakeRuntime();
    await openPullA(runtime, {
      async highlight() {
        throw new Error("chunk 404");
      },
    });

    expect(diffLines()[1]?.querySelector('[data-testid="diff-text"]')?.textContent).toBe("  trend: \"up\" | \"down\";");
    expect(container.querySelectorAll(".hl-syn-keyword")).toHaveLength(0);
  });
});

describe("answers that arrive out of order", () => {
  it("shows only the newest repository's list", async () => {
    // Two loads in flight; the first resolves last. A boolean loading flag
    // would let the stale answer overwrite the fresh one.
    let resolveFirst: ((value: PullListResult) => void) | undefined;
    let resolveSecond: ((value: PullListResult) => void) | undefined;
    let call = 0;
    const runtime: PrReviewRuntime = {
      async loadCredential() {
        return { configured: true, writable: true };
      },
      loadPulls(owner) {
        call += 1;
        return new Promise<PullListResult>(resolve => {
          if (owner === "acme/first") resolveFirst = resolve;
          else resolveSecond = resolve;
        });
      },
      async loadPull() {
        throw new Error("not used in this slice");
      },
      async loadFiles() {
        return FILES;
      },
      async loadDiff() {
        return STATCARD_DIFF;
      },
    };
    await mount(runtime);

    await typeRepo("acme/first");
    await act(async () => {
      button("load").click();
    });
    await typeRepo("acme/second");
    await act(async () => {
      button("load").click();
    });

    const secondList: PullListResult = { ok: true, pulls: [makePull({ number: 9, title: "second repo pull" })], truncated: false };
    const firstList: PullListResult = { ok: true, pulls: [makePull({ number: 1, title: "first repo pull" })], truncated: false };
    await act(async () => {
      resolveSecond?.(secondList);
    });
    await act(async () => {
      resolveFirst?.(firstList);
    });

    expect(call).toBe(2);
    expect(rows()).toHaveLength(1);
    expect(rows()[0]?.textContent).toContain("second repo pull");
  });

  it("shows only the newest file's diff when two reads race", async () => {
    let resolveStatCard: ((value: FileDiffResult) => void) | undefined;
    let resolveNewPanel: ((value: FileDiffResult) => void) | undefined;
    const { runtime } = fakeRuntime();
    const racing: PrReviewRuntime = {
      ...runtime,
      loadDiff(_owner, _repo, _number, path) {
        return new Promise<FileDiffResult>(resolve => {
          if (path === "src/dashboard/StatCard.ts") resolveStatCard = resolve;
          else resolveNewPanel = resolve;
        });
      },
    };
    await mount(racing);
    await typeRepo("acme/widget");
    await act(async () => {
      button("load").click();
    });
    await act(async () => {
      rows()[1]?.click();
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    // The auto-opened StatCard read is in flight; click NewPanel before it lands.
    await act(async () => {
      fileRows()[1]?.click();
    });
    await act(async () => {
      resolveNewPanel?.(DIFFS["src/dashboard/NewPanel.ts"] as FileDiffResult);
    });
    await act(async () => {
      resolveStatCard?.(STATCARD_DIFF);
    });

    expect(diffLines().map(line => line.querySelector('[data-testid="diff-text"]')?.textContent)).toEqual([
      "export const panel = 1;",
      "export default panel;",
    ]);
  });
});

describe("returning to the tab", () => {
  it("remembers the repository, the pull and the open file across a remount of the same session", async () => {
    const { runtime, calls } = fakeRuntime();
    const View = createPrReviewView({ strings: STRINGS, runtime });

    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
    });
    await typeRepo("acme/widget");
    await act(async () => {
      button("load").click();
    });
    await act(async () => {
      rows()[1]?.click();
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    await act(async () => {
      fileRows()[1]?.click();
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    await act(async () => {
      root.unmount();
    });

    root = createRoot(container);
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    expect(input().value).toBe("acme/widget");
    expect(rows()).toHaveLength(2);
    expect(rows()[1]?.getAttribute("data-selected")).toBe("true");
    expect(fileRows()[1]?.getAttribute("data-selected")).toBe("true");
    expect(calls.filter(call => call.kind === "pulls")).toHaveLength(2);
    expect(diffLines().map(line => line.querySelector('[data-testid="diff-text"]')?.textContent)).toEqual([
      "export const panel = 1;",
      "export default panel;",
    ]);
  });
});
