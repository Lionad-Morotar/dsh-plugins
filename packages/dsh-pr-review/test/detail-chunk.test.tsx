/**
 * The detail chunk's comment cards: what a reader sees on a thread.
 *
 * The chunk is the rendering half of the comments feature; the aggregation it
 * renders is the model's, tested there. These cases pin the card's visible
 * facts — the display name over the login, a local minute reading, the body
 * verbatim — and the reply nesting a thread is read by.
 * @vitest-environment jsdom
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { DiffBody, MetaHeader, ThreadList, renderer, type MetaHeaderPull } from "../src/client/detail-chunk.tsx";
import { Markdown } from "../src/client/markdown.tsx";
import { buildCommentThreads } from "../src/client/model.ts";
import type { FileDiff, PrComment, PullSummary } from "../src/shared.ts";

/** The strings the diff body reads; the view's full table satisfies this. */
const STRINGS = {
  diffBinary: "二进制文件 {size}",
  diffUnknownSize: "未知大小",
  diffNoChange: "该文件没有可显示的差异",
  diffTruncated: "补丁已截断，仅显示变更块",
};

/** The meta header's strings; the view's full table satisfies this too. */
const META_STRINGS = {
  draft: "草稿",
  quotePull: "引用",
  openInBrowser: "在浏览器中打开",
  openBlocked: "新标签可能被浏览器拦截，请允许本站弹出窗口后重试",
  assigneesLabel: "评审人",
  testersLabel: "测试人",
  mergeableConflict: "存在冲突",
  accepted: "已接受",
  pendingReview: "待评审",
  stateOpen: "开放",
  stateClosed: "已关闭",
  stateMerged: "已合并",
  stateUnknown: "未知",
  metaExpand: "展开描述",
  metaCollapse: "收起描述",
};

/** A whole-file diff with one added line on new side 2. */
const DIFF: FileDiff = {
  kind: "text",
  path: "src/StatCard.ts",
  truncated: false,
  hunks: [
    {
      oldStart: 1,
      oldLines: 2,
      newStart: 1,
      newLines: 3,
      lines: [
        { kind: "context", oldLine: 1, newLine: 1, text: "export interface StatCardProps {" },
        { kind: "add", oldLine: null, newLine: 2, text: '  trend: "up" | "down";' },
        { kind: "context", oldLine: 2, newLine: 3, text: "}" },
      ],
    },
  ],
  full: ["export interface StatCardProps {", '  trend: "up" | "down";', "}"],
};

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function makeComment(overrides: Partial<PrComment> & { id: number }): PrComment {
  return {
    path: "src/a.ts",
    newLine: 4,
    body: `comment ${String(overrides.id)}`,
    authorLogin: "reviewer-a",
    authorName: "Reviewer A",
    createdAt: new Date(2026, 10, 16, 10, 20).toISOString(),
    inReplyToId: null,
    ...overrides,
  };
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

async function renderThreads(comments: readonly PrComment[]) {
  const threads = buildCommentThreads(comments);
  await act(async () => {
    root.render(createElement(ThreadList, { threads }));
  });
}

describe("the chunk marker", () => {
  it("names itself so a stale or foreign module is refused", () => {
    expect(renderer).toBe("detail");
  });
});

describe("the description markdown", () => {
  async function renderMarkdown(text: string) {
    await act(async () => {
      root.render(createElement(Markdown, { text }));
    });
  }

  it("renders an http link as a link but keeps a javascript destination inert", async () => {
    await renderMarkdown("See [docs](https://example.com) and [x](javascript:alert(1)).");

    const links = container.querySelectorAll("a");
    expect(links).toHaveLength(1);
    expect(links[0]?.getAttribute("href")).toBe("https://example.com");
    expect(container.textContent).toContain("x");
    expect(container.querySelector('a[href^="javascript:"]')).toBeNull();
  });

  it("renders headings, lists and fenced code as structured blocks", async () => {
    await renderMarkdown("## Why\n\n- one\n- two\n\n```\ncode line\n```");

    expect(container.querySelector('[data-rm="md-heading"]')?.textContent).toBe("Why");
    expect(container.querySelectorAll('[data-rm="md-list"] li')).toHaveLength(2);
    expect(container.querySelector('[data-rm="md-code"]')?.textContent).toContain("code line");
  });
});

/**
 * Give the description band a box, since jsdom lays nothing out.
 *
 * The clamp is a `max-height` with `overflow: hidden`, so the only question the
 * header can ask is whether the content is taller than the box it was given.
 * jsdom answers 0 to both, which reads as "it fits" and would make every case
 * look like the short one.
 * @param content - the band's scrollHeight.
 * @param box - the band's clientHeight.
 */
function stubBandBox(content: number, box: number): void {
  const stub = (name: "scrollHeight" | "clientHeight", value: number): void => {
    Object.defineProperty(Element.prototype, name, {
      configurable: true,
      get(this: Element) {
        return this.getAttribute("data-testid") === "pr-body" ? value : 0;
      },
    });
  };
  stub("scrollHeight", content);
  stub("clientHeight", box);
}

/** Restore the layout properties jsdom owns, so other suites see real zeros. */
function restoreBandBox(): void {
  for (const name of ["scrollHeight", "clientHeight"] as const) {
    const descriptor = Object.getOwnPropertyDescriptor(Element.prototype, name);
    if (descriptor !== undefined) Object.defineProperty(Element.prototype, name, descriptor);
  }
}

/** A pull summary with the fields a header case does not set defaulted. */
function makePull(overrides: Partial<MetaHeaderPull> = {}): MetaHeaderPull {
  return {
    number: 51,
    title: "feat(apps): unify dashboard layout and tab styles",
    authorLogin: "teammate-a",
    authorName: "Teammate A",
    state: "open",
    draft: false,
    mergeable: true,
    head: { ref: "feature/dashboard-style", sha: "aaa", label: "teammate-a:feature/dashboard-style" },
    base: { ref: "develop", sha: "bbb", label: "acme:develop" },
    createdAt: "2026-11-14T09:00:00+08:00",
    updatedAt: "2026-11-16T10:00:00+08:00",
    assignees: [],
    ...overrides,
  };
}

/**
 * The description band, and the way out of it.
 *
 * A pull's body is the author's own document: it can be a whole page with a
 * tree and a checklist. The band it lands in is bounded so the file list and
 * the diff beside it survive, and the reader who wants the whole text gets it
 * in the pane's own scroll rather than in a clipped window.
 */
describe("the pull description", () => {
  /** Render the header for one body. */
  async function renderMeta(body: string) {
    await act(async () => {
      root.render(createElement(MetaHeader, { pull: makePull({ body }), strings: META_STRINGS, onQuote: () => {}, openUrl: "https://gitee.com/acme/widget/pulls/51", onNotice: () => {} }));
    });
  }

  afterEach(() => {
    restoreBandBox();
  });

  it("offers the whole description when the body is taller than its band", async () => {
    stubBandBox(1200, 210);

    await renderMeta("## What\n\nlong\n\n## Why\n\nlonger");

    const band = container.querySelector('[data-testid="pr-body"]');
    // The clamp is the CSS contract; the attribute is what the fade reads.
    expect(band?.getAttribute("data-clipped")).toBe("true");
    const more = container.querySelector<HTMLButtonElement>('[data-testid="pr-meta-more"]');
    expect(more).not.toBeNull();
    expect(more?.textContent).toBe("展开描述");
    expect(container.querySelector('[data-rm="pull-meta"]')?.getAttribute("data-expanded")).toBeNull();

    await act(async () => more?.click());

    // Expanded is the pane's state, not the band's: the review surface yields
    // its room and the header takes the scroll.
    expect(container.querySelector('[data-rm="pull-meta"]')?.getAttribute("data-expanded")).toBe("true");
    expect(container.querySelector('[data-testid="pr-meta-more"]')?.textContent).toBe("收起描述");
    // The clip mark goes with the clamp: an expanded band is not clipped.
    expect(container.querySelector('[data-testid="pr-body"]')?.getAttribute("data-clipped")).toBeNull();

    await act(async () => container.querySelector<HTMLButtonElement>('[data-testid="pr-meta-more"]')?.click());

    expect(container.querySelector('[data-rm="pull-meta"]')?.getAttribute("data-expanded")).toBeNull();
    expect(container.querySelector('[data-testid="pr-body"]')?.getAttribute("data-clipped")).toBe("true");
  });

  it("shows no expander for a description that fits its band", async () => {
    stubBandBox(120, 210);

    await renderMeta("## What\n\none short line");

    expect(container.querySelector('[data-testid="pr-body"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="pr-body"]')?.getAttribute("data-clipped")).toBeNull();
    expect(container.querySelector('[data-testid="pr-meta-more"]')).toBeNull();
  });

  it("renders no body band and no expander for a pull without a description", async () => {
    await renderMeta("");

    expect(container.querySelector('[data-testid="pr-body"]')).toBeNull();
    expect(container.querySelector('[data-testid="pr-meta-more"]')).toBeNull();
  });
});

describe("a comment card", () => {
  it("shows the display name, a local minute reading and the body verbatim", async () => {
    await renderThreads([makeComment({ id: 901, body: "trend 收窄成字面量联合" })]);

    const card = container.querySelector('[data-testid="comment-thread"]');
    expect(card?.querySelector('[data-testid="comment-author"]')?.textContent).toBe("Reviewer A");
    expect(card?.textContent).toContain("2026-11-16 10:20");
    expect(card?.querySelector('[data-testid="comment-body"]')?.textContent).toBe("trend 收窄成字面量联合");
  });

  it("falls back to the login when there is no display name", async () => {
    await renderThreads([makeComment({ id: 901, authorName: "" })]);

    expect(container.querySelector('[data-testid="comment-author"]')?.textContent).toBe("reviewer-a");
  });

  it("nests replies under the root, each reply its own card", async () => {
    await renderThreads([
      makeComment({ id: 901 }),
      makeComment({ id: 902, inReplyToId: 901, authorLogin: "teammate-a", authorName: "Teammate A" }),
      makeComment({ id: 903, inReplyToId: 901 }),
    ]);

    const thread = container.querySelector('[data-testid="comment-thread"]');
    const replies = thread?.querySelectorAll('[data-testid="comment-reply"]');
    expect(replies).toHaveLength(2);
    expect(replies?.[0]?.querySelector('[data-testid="comment-author"]')?.textContent).toBe("Teammate A");
    expect(replies?.[0]?.getAttribute("data-comment-id")).toBe("902");
    expect(replies?.[1]?.getAttribute("data-comment-id")).toBe("903");
  });
});
describe("line selection", () => {
  it("reports a same-line click as a one-line range", async () => {
    const ranges: ({ from: number; to: number } | undefined)[] = [];
    await act(async () => {
      root.render(
        createElement(DiffBody, {
          diff: DIFF,
          strings: STRINGS,
          highlighter: { highlight: async () => new Map() },
          onSelectionChange: range => ranges.push(range),
        }),
      );
    });
    const line = container.querySelector<HTMLElement>('[data-new-line="2"]');
    await act(async () => {
      line?.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
      line?.dispatchEvent(new MouseEvent("pointerup", { bubbles: true }));
    });
    expect(ranges.at(-1)).toEqual({ from: 2, to: 2 });
  });

  it("orders a drag that lands above its start", async () => {
    const ranges: ({ from: number; to: number } | undefined)[] = [];
    await act(async () => {
      root.render(
        createElement(DiffBody, {
          diff: DIFF,
          strings: STRINGS,
          highlighter: { highlight: async () => new Map() },
          onSelectionChange: range => ranges.push(range),
        }),
      );
    });
    const lines = container.querySelectorAll<HTMLElement>('[data-testid="diff-line"]');
    await act(async () => {
      lines[2]?.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
      lines[1]?.dispatchEvent(new MouseEvent("pointerup", { bubbles: true }));
    });
    expect(ranges.at(-1)).toEqual({ from: 2, to: 3 });
  });

  it("marks the selected rows and the focus range without touching the text", async () => {
    await act(async () => {
      root.render(
        createElement(DiffBody, {
          diff: DIFF,
          strings: STRINGS,
          highlighter: { highlight: async () => new Map() },
          selection: { from: 2, to: 3 },
          focusRange: { from: 2, to: 2 },
        }),
      );
    });
    const selected = container.querySelectorAll('[data-testid="diff-line"][data-selected="true"]');
    expect(selected).toHaveLength(2);
    const focused = container.querySelectorAll('[data-testid="diff-line"][data-focus="true"]');
    expect(focused).toHaveLength(1);
    expect(focused[0]?.getAttribute("data-new-line")).toBe("2");
    expect(container.querySelector('[data-new-line="2"] [data-testid="diff-text"]')?.textContent).toBe(
      '  trend: "up" | "down";',
    );
  });
});
