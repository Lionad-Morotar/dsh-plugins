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

import { DiffBody, ThreadList, renderer } from "../src/client/detail-chunk.tsx";
import { Markdown } from "../src/client/markdown.tsx";
import { buildCommentThreads } from "../src/client/model.ts";
import type { FileDiff, PrComment } from "../src/shared.ts";

/** The strings the diff body reads; the view's full table satisfies this. */
const STRINGS = {
  diffBinary: "二进制文件 {size}",
  diffUnknownSize: "未知大小",
  diffNoChange: "该文件没有可显示的差异",
  diffTruncated: "补丁已截断，仅显示变更块",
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
