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

import { ThreadList, renderer } from "../src/client/detail-chunk.tsx";
import { buildCommentThreads } from "../src/client/model.ts";
import type { PrComment } from "../src/shared.ts";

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