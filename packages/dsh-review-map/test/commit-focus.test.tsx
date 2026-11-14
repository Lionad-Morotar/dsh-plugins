// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createReviewMapView, type ReviewMapViewStrings } from "../src/client/view.tsx";
import type { ReviewRuntime } from "../src/client/runtime.ts";
import type { ChangedFile, ReviewScope, ReviewSnapshotResult } from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const HASH = "ce39fc40496405dde7d61d9617c5190362505f70";
const STRINGS = new Proxy({}, { get: (_target, key) => String(key) }) as ReviewMapViewStrings;
const FILE: ChangedFile = { path: "a.ts", status: "modified", additions: 1, deletions: 1, binary: false, untracked: false };

function fakeRuntime() {
  const snapshots: ReviewScope[] = [];
  const diffs: { scope: ReviewScope; path: string }[] = [];
  const runtime: ReviewRuntime = {
    async loadSnapshot(_sessionId, scope) {
      snapshots.push(scope);
      return {
        ok: true,
        snapshot: {
          repo: "repo",
          head: { kind: "branch", ref: "main", shortHash: "abcde12" },
          scope: scope.kind,
          baseRef: null,
          uncommitted: 0,
          files: [FILE],
          summary: { files: 1, additions: 1, deletions: 1 },
        },
      } satisfies ReviewSnapshotResult;
    },
    async loadDiff(_sessionId, scope, path) {
      diffs.push({ scope, path });
      return { ok: true, diff: { kind: "text", path, hunks: [], truncated: false } };
    },
  };
  return { runtime, snapshots, diffs };
}

describe("commit focus delivery", () => {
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

  it("consumes a queued commit focus and uses that scope for the list and file diff", async () => {
    const { runtime, snapshots, diffs } = fakeRuntime();
    let queued: string | undefined = `commit:${HASH}`;
    const workbench = {
      version: 1,
      viewFocus: {
        take: vi.fn(() => {
          const value = queued;
          queued = undefined;
          return value;
        }),
        subscribe: vi.fn(() => () => undefined),
      },
    };
    const View = createReviewMapView({ strings: STRINGS, runtime, workbench });

    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
    });
    await settle();

    expect(workbench.viewFocus.take).toHaveBeenCalledWith("review-map");
    expect(snapshots.at(-1)).toEqual({ kind: "commit", hash: HASH });
    expect(host.querySelector('[data-rm="scope-commit"]')?.getAttribute("aria-pressed")).toBe("true");

    await act(async () => {
      host.querySelector<HTMLElement>('[data-testid="review-row"]')?.click();
    });
    await settle();
    expect(diffs.at(-1)).toEqual({ scope: { kind: "commit", hash: HASH }, path: "a.ts" });
  });

  it("consumes the shell's direct view request and acknowledges it", async () => {
    const { runtime, snapshots } = fakeRuntime();
    const completeViewRequest = vi.fn();
    const View = createReviewMapView({ strings: STRINGS, runtime });

    await act(async () => {
      root.render(createElement(View, {
        sessionId: "s1",
        viewRequest: { view: "review-map", focus: `commit:${HASH.toUpperCase()}` },
        completeViewRequest,
      }));
    });
    await settle();

    expect(snapshots.at(-1)).toEqual({ kind: "commit", hash: HASH });
    expect(completeViewRequest).toHaveBeenCalledTimes(1);
  });
});
