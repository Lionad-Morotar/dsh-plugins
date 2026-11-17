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
import type { PrReviewRuntime } from "../src/client/runtime.ts";
import type { CredentialStatus, PullListResult, PullSummary } from "../src/shared.ts";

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
  detailPlaceholder: "评审区将在这里铺开该 PR 的改动与讨论。",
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
});
const PULL_B = makePull({
  number: 42,
  title: "wip: draft of the billing export",
  authorLogin: "teammate-b",
  draft: true,
  updatedAt: "2026-11-17T09:30:00+08:00",
});

const LIST: PullListResult = { ok: true, pulls: [PULL_A, PULL_B], truncated: false };

/** A fake runtime with controllable answers and a call log. */
function fakeRuntime(answers: { credential?: CredentialStatus; pulls?: PullListResult } = {}) {
  const calls: { kind: string; owner?: string; repo?: string }[] = [];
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
      throw new Error("not used in this slice");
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
async function mount(runtime: PrReviewRuntime, sessionId = "s1") {
  const View = createPrReviewView({ strings: STRINGS, runtime });
  await act(async () => {
    root.render(createElement(View, { sessionId }));
  });
}

function rows(): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('[data-testid="pr-row"]'));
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
  it("marks the clicked row selected and echoes it in the review pane placeholder", async () => {
    const { runtime } = fakeRuntime();
    await mount(runtime);

    await typeRepo("acme/widget");
    await act(async () => {
      button("load").click();
    });
    await act(async () => {
      rows()[1]?.click();
    });

    expect(rows()[1]?.getAttribute("data-selected")).toBe("true");
    expect(rows()[0]?.getAttribute("data-selected")).toBe("false");
    const pane = container.querySelector('[data-testid="pr-detail-placeholder"]');
    expect(pane?.textContent).toContain("feat(apps): unify dashboard layout");
    expect(pane?.textContent).toContain(STRINGS.detailPlaceholder);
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
});

describe("returning to the tab", () => {
  it("remembers the repository and selection across a remount of the same session", async () => {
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
      root.unmount();
    });

    root = createRoot(container);
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
    });

    expect(input().value).toBe("acme/widget");
    expect(rows()).toHaveLength(2);
    expect(rows()[1]?.getAttribute("data-selected")).toBe("true");
    expect(calls.filter(call => call.kind === "pulls")).toHaveLength(2);
  });
});