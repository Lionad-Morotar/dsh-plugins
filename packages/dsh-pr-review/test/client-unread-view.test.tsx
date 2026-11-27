// @vitest-environment jsdom
/**
 * The unread mechanism end to end: the shipped view, the shipped read-state
 * store and the shipped badge injector, driven together against a replica of
 * the host's tab strip.
 *
 * These cases assert what the reader sees, not the wiring: the badge shows the
 * number of unread pulls while the queue loads, selecting a pull clears it one
 * by one until it disappears, a refresh that finds newer activity brings it
 * back, an unconfigured credential never shows it, and the badge outlives the
 * view's unmount because it belongs to the tab strip, not the panel.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createPrReviewView, type PrReviewViewStrings } from "../src/client/view.tsx";
import { createReadStateStore, READ_STATE_KEY } from "../src/client/read-state.ts";
import { BADGE_TESTID, createUnreadBadge, type UnreadBadge } from "../src/client/unread-badge.ts";
import * as detailChunk from "../src/client/detail-chunk.tsx";
import type { DetailSurface } from "../src/client/detail.ts";
import type { PrReviewRuntime } from "../src/client/runtime.ts";
import type { PullListResult, PullSummary } from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** The strings the entry resolves, spelled out so a case can read them. */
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

/** One open pull with the fields the judgment reads. */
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
    updatedAt: "2026-11-10T08:00:00+08:00",
    assignees: [],
    ...overrides,
  };
}

const PULL_51 = makePull({ number: 51, updatedAt: "2026-11-16T10:00:00+08:00", head: { ref: "t", sha: "c".repeat(40), label: "a:t" } });
const PULL_42 = makePull({ number: 42, updatedAt: "2026-11-17T09:30:00+08:00" });
const PULL_37 = makePull({ number: 37, updatedAt: "2026-11-10T08:00:00+08:00", head: { ref: "t", sha: "d".repeat(40), label: "a:t" } });

/** A fake runtime whose list answer a case can mutate between refreshes. */
function fakeRuntime(state: { list: PullListResult }) {
  const runtime: PrReviewRuntime = {
    async loadCredential() {
      return { configured: true, writable: true };
    },
    async loadRepoDefault() {
      return { ok: false, error: "no-remote" };
    },
    async loadPulls() {
      return state.list;
    },
    async loadPull(_owner, _repo, number) {
      const summary = state.list.ok ? state.list.pulls.find(pull => pull.number === number) : undefined;
      if (summary === undefined) return { ok: false, error: "not-found" };
      return { ok: true, pull: { ...summary, body: "", labels: [], testers: [] } };
    },
    async loadFiles() {
      return { ok: true, files: [], mergeBaseSha: "b".repeat(40), truncated: false };
    },
    async loadDiff() {
      return { ok: false, error: "bad-request" };
    },
    async loadComments() {
      return { ok: true, comments: [] };
    },
  };
  return runtime;
}

/** The host tab strip replica, isomorphic to the asar forensics. */
function mountStrip(): void {
  const strip = document.createElement("div");
  strip.setAttribute("role", "tablist");
  strip.setAttribute("data-conversation-tabs", "");
  for (const label of ["对话", "文件", "Git", "Gitee PR", "架构"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "tab");
    const span = document.createElement("span");
    span.className = "tabLabel_fakehash";
    span.textContent = label;
    button.append(span);
    strip.append(button);
  }
  document.body.append(strip);
}

function memoryStorage(seed?: string) {
  const map = new Map<string, string>();
  if (seed !== undefined) map.set(READ_STATE_KEY, seed);
  const storage: Storage = {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (key: string) => map.get(key) ?? null,
    key: (index: number) => [...map.keys()][index] ?? null,
    removeItem: (key: string) => {
      map.delete(key);
    },
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
  return { storage, map };
}

const TEST_DETAIL: DetailSurface = { load: () => Promise.resolve(detailChunk) };

let container: HTMLDivElement;
let root: Root;
let control: UnreadBadge | undefined;

beforeEach(() => {
  mountStrip();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  control?.dispose();
  control = undefined;
  container.remove();
  document.body.innerHTML = "";
});

/** Mount the view wired to the real store and the real badge. */
async function mountWithReadState(runtime: PrReviewRuntime, storage: Storage) {
  const store = createReadStateStore(storage);
  control = createUnreadBadge({ labels: ["Gitee PR"], count: () => store.unreadCount() });
  const View = createPrReviewView({
    strings: STRINGS,
    runtime,
    detail: TEST_DETAIL,
    readState: {
      observe(repo, pulls) {
        store.rememberPulls(repo, pulls);
        control?.refresh();
      },
      markRead(repo, pull, comments) {
        store.markRead(repo, pull, comments);
        control?.refresh();
      },
    },
  });
  await act(async () => {
    root.render(createElement(View, { sessionId: "s1" }));
  });
  return store;
}

async function typeRepo(value: string): Promise<void> {
  const element = container.querySelector<HTMLInputElement>('[data-testid="repo-input"]');
  if (element === null) throw new Error("repo input missing");
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setter?.call(element, value);
    element.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function click(testId: string): Promise<void> {
  const element = container.querySelector<HTMLButtonElement>(`[data-testid="${testId}"]`);
  if (element === null) throw new Error(`${testId} missing`);
  await act(async () => {
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
}

function badge(): HTMLElement | null {
  return document.querySelector<HTMLElement>(`[data-testid="${BADGE_TESTID}"]`);
}

function row(number: number): HTMLElement {
  const element = container.querySelector<HTMLElement>(`[data-testid="pr-row"][data-number="${String(number)}"]`);
  if (element === null) throw new Error(`row ${String(number)} missing`);
  return element;
}

describe("the unread badge through the review view", () => {
  it("counts the unread pulls on load and clears them one selection at a time", async () => {
    const { storage, map } = memoryStorage();
    const store = createReadStateStore(storage);
    // Pull 37 was read at its current watermark in a previous session.
    store.markRead("acme/widget", PULL_37);
    const state = { list: { ok: true, pulls: [PULL_42, PULL_51, PULL_37], truncated: false } as PullListResult };
    await mountWithReadState(fakeRuntime(state), storage);

    await typeRepo("acme/widget");
    await click("load");
    // Two of the three open pulls are newer than the last read (or never read).
    expect(badge()?.textContent).toBe("2");

    await act(async () => {
      row(42).dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(badge()?.textContent).toBe("1");

    await act(async () => {
      row(51).dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(badge()).toBeNull();

    // The watermarks landed in storage: a reload keeps the queue read.
    const raw = map.get(READ_STATE_KEY);
    expect(raw).toBeDefined();
    const doc = JSON.parse(raw ?? "{}") as { repos: Record<string, Record<string, { sha: string }>> };
    expect(doc.repos["acme/widget"]?.["42"]?.sha).toBe(PULL_42.head.sha);
    expect(doc.repos["acme/widget"]?.["51"]?.sha).toBe(PULL_51.head.sha);
  });

  it("never shows a badge when the credential is missing", async () => {
    const { storage } = memoryStorage();
    const state = { list: { ok: false, error: "no-credential" } as PullListResult };
    await mountWithReadState(fakeRuntime(state), storage);
    await typeRepo("acme/widget");
    await click("load");
    expect(container.querySelector('[data-rm="error"]')?.textContent).toContain("未配置 Gitee 凭据");
    expect(badge()).toBeNull();
  });

  it("brings the badge back when a refresh finds activity newer than the last read", async () => {
    const { storage } = memoryStorage();
    const state = { list: { ok: true, pulls: [PULL_42, PULL_51, PULL_37], truncated: false } as PullListResult };
    await mountWithReadState(fakeRuntime(state), storage);
    await typeRepo("acme/widget");
    await click("load");
    for (const number of [42, 51, 37]) {
      await act(async () => {
        row(number).dispatchEvent(new MouseEvent("click", { bubbles: true }));
      });
    }
    expect(badge()).toBeNull();

    // A push lands on pull 51 after everything was read.
    const moved = { ...PULL_51, updatedAt: "2026-11-18T09:00:00+08:00", head: { ...PULL_51.head, sha: "f".repeat(40) } };
    state.list = { ok: true, pulls: [PULL_42, moved, PULL_37], truncated: false };
    await click("refresh");
    expect(badge()?.textContent).toBe("1");
  });

  it("keeps the badge alive after the view unmounts: it belongs to the tab strip", async () => {
    const { storage } = memoryStorage();
    const state = { list: { ok: true, pulls: [PULL_42, PULL_51, PULL_37], truncated: false } as PullListResult };
    await mountWithReadState(fakeRuntime(state), storage);
    await typeRepo("acme/widget");
    await click("load");
    expect(badge()?.textContent).toBe("3");

    // The host unmounts the panel on a tab switch; the strip keeps the badge.
    act(() => root.unmount());
    expect(badge()?.textContent).toBe("3");
    // Re-create the root so afterEach's unmount has a live target.
    root = createRoot(container);
  });
});
