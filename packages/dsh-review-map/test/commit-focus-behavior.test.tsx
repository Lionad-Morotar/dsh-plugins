// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createReviewMapView, type ConversationViewProps, type ReviewMapViewStrings } from "../src/client/view.tsx";
import type { ReviewRuntime } from "../src/client/runtime.ts";
import type { WorkbenchFace } from "../src/client/interop.ts";
import type {
  ChangedFile,
  FileDiffResult,
  ReviewIndexResult,
  ReviewScope,
  ReviewSnapshot,
  ReviewSnapshotResult,
} from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const HASH_A = "ce39fc40496405dde7d61d9617c5190362505f70";
const HASH_B = "0123456789abcdef0123456789abcdef01234567";
const STRINGS = new Proxy({}, {
  get: (_target, key) => key === "scopeCommit" ? "提交 {hash}" : String(key),
}) as ReviewMapViewStrings;

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>(done => {
    resolve = done;
  });
  return { promise, resolve };
}

function pathsOf(scope: ReviewScope): string[] {
  if (scope.kind === "worktree") return ["old.ts", "shared.ts"];
  if (scope.kind === "branch") return ["branch.ts"];
  return [`${scope.hash.slice(0, 4)}.ts`, "shared.ts"];
}

function snapshotFor(scope: ReviewScope): ReviewSnapshot {
  const files: ChangedFile[] = pathsOf(scope).map(path => ({
    path,
    status: "modified",
    additions: 1,
    deletions: 0,
    binary: false,
    untracked: false,
  }));
  return {
    repo: "repo",
    head: { kind: "branch", ref: "main", shortHash: "abcde12" },
    scope: scope.kind,
    baseRef: scope.kind === "branch" ? "main" : null,
    uncommitted: 0,
    files,
    summary: { files: files.length, additions: files.length, deletions: 0 },
  };
}

function indexFor(scope: ReviewScope): ReviewIndexResult {
  const paths = pathsOf(scope);
  return {
    ok: true,
    index: {
      files: paths.map(path => ({ path, lines: 1, binary: false, deleted: false })),
      dirs: [{ path: "", lines: paths.length, files: paths.length, changed: paths.length, additions: paths.length, deletions: 0 }],
      changed: paths.map(path => ({ path, status: "modified", additions: 1, deletions: 0, binary: false, hunks: [] })),
      edges: [],
      imports: { newImports: 0, droppedImports: 0 },
      unresolved: { count: 0, files: [] },
      indexed: { files: paths.length, parsed: paths.length, complete: true, note: null },
      snapshotId: scope.kind === "commit" ? `commit:${scope.hash}` : scope.kind,
    },
  };
}

function fakeWorkbench() {
  const waiting = new Map<string, string>();
  const listeners = new Set<() => void>();
  const take = vi.fn((view: string): string | undefined => {
    const focus = waiting.get(view);
    waiting.delete(view);
    return focus;
  });
  const subscribe = vi.fn((listener: () => void): (() => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  });
  const workbench: WorkbenchFace = { version: 1, viewFocus: { take, subscribe } };
  return {
    workbench,
    take,
    deliver(view: string, focus: string): void {
      waiting.set(view, focus);
      for (const listener of [...listeners]) listener();
    },
    listenerCount: () => listeners.size,
  };
}

function fakeViewRuntime() {
  const snapshots: ReviewScope[] = [];
  const diffs: { scope: ReviewScope; path: string }[] = [];
  const indexes: ReviewScope[] = [];
  let snapshotAnswer: (scope: ReviewScope) => ReviewSnapshotResult | Promise<ReviewSnapshotResult> = scope => ({
    ok: true,
    snapshot: snapshotFor(scope),
  });
  let diffAnswer: (scope: ReviewScope, path: string) => FileDiffResult | Promise<FileDiffResult> = (_scope, path) => ({
    ok: true,
    diff: { kind: "text", path, hunks: [], truncated: false },
  });
  let indexAnswer: (scope: ReviewScope) => ReviewIndexResult | Promise<ReviewIndexResult> = scope => indexFor(scope);
  const runtime: ReviewRuntime = {
    async loadSnapshot(_sessionId, scope) {
      snapshots.push(scope);
      return snapshotAnswer(scope);
    },
    async loadDiff(_sessionId, scope, path) {
      diffs.push({ scope, path });
      return diffAnswer(scope, path);
    },
    async loadIndex(_sessionId, scope) {
      indexes.push(scope);
      return indexAnswer(scope);
    },
  };
  return {
    runtime,
    snapshots,
    diffs,
    indexes,
    setSnapshotAnswer(answer: typeof snapshotAnswer): void {
      snapshotAnswer = answer;
    },
    setDiffAnswer(answer: typeof diffAnswer): void {
      diffAnswer = answer;
    },
    setIndexAnswer(answer: typeof indexAnswer): void {
      indexAnswer = answer;
    },
  };
}

describe("commit focus view behaviour", () => {
  let host: HTMLDivElement;
  let root: Root | undefined;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
  });

  afterEach(async () => {
    if (root !== undefined) {
      const current = root;
      root = undefined;
      await act(async () => current.unmount());
    }
    host.remove();
  });

  async function settle(): Promise<void> {
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
  }

  async function mount(View: ReturnType<typeof createReviewMapView>, props: ConversationViewProps = { sessionId: "s1" }): Promise<void> {
    root = createRoot(host);
    await act(async () => {
      root?.render(createElement(View, props));
    });
    await settle();
  }

  async function unmount(): Promise<void> {
    const current = root;
    root = undefined;
    if (current === undefined) throw new Error("no mounted view");
    await act(async () => current.unmount());
  }

  function part(name: string): HTMLElement | null {
    return host.querySelector<HTMLElement>(`[data-rm="${name}"]`);
  }

  function row(path: string): HTMLElement {
    const found = host.querySelector<HTMLElement>(`[data-testid="review-row"][data-path="${path}"]`);
    if (found === null) throw new Error(`missing row ${path}`);
    return found;
  }

  it("subscribes for live focus, ignores invalid payloads atomically and unsubscribes", async () => {
    const fixture = fakeViewRuntime();
    const queue = fakeWorkbench();
    const View = createReviewMapView({ strings: STRINGS, runtime: fixture.runtime, workbench: queue.workbench });
    await mount(View);
    expect(queue.take).toHaveBeenCalledTimes(1);
    expect(queue.listenerCount()).toBe(1);

    await act(async () => row("old.ts").click());
    await settle();
    const snapshotCount = fixture.snapshots.length;
    await act(async () => queue.deliver("review-map", "commit:not-a-hash"));
    await settle();
    expect(fixture.snapshots).toHaveLength(snapshotCount);
    expect(part("scope-worktree")?.getAttribute("aria-pressed")).toBe("true");
    expect(host.querySelector('[data-testid="review-detail"]')).not.toBeNull();

    await act(async () => queue.deliver("review-map", `commit:${HASH_A.toUpperCase()}`));
    await settle();
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "commit", hash: HASH_A });
    expect(part("scope-commit")?.getAttribute("aria-pressed")).toBe("true");

    await unmount();
    expect(queue.listenerCount()).toBe(0);
    const afterUnmount = fixture.snapshots.length;
    await act(async () => queue.deliver("review-map", `commit:${HASH_B}`));
    expect(fixture.snapshots).toHaveLength(afterUnmount);
  });

  it("acks only this view's owner requests and deduplicates valid and invalid requests", async () => {
    const fixture = fakeViewRuntime();
    const completeViewRequest = vi.fn();
    const View = createReviewMapView({ strings: STRINGS, runtime: fixture.runtime });
    await mount(View, {
      sessionId: "s1",
      viewRequest: { view: "git-explorer", focus: `commit:${HASH_A}` },
      completeViewRequest,
    });
    expect(completeViewRequest).not.toHaveBeenCalled();
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "worktree" });

    const invalid = { view: "review-map", focus: "commit:abcd:/etc/passwd" };
    await act(async () => root?.render(createElement(View, { sessionId: "s1", viewRequest: invalid, completeViewRequest })));
    await settle();
    expect(completeViewRequest).toHaveBeenCalledTimes(1);
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "worktree" });
    await act(async () => root?.render(createElement(View, { sessionId: "s1", viewRequest: invalid, completeViewRequest })));
    await settle();
    expect(completeViewRequest).toHaveBeenCalledTimes(1);

    const valid = { view: "review-map", focus: `commit:${HASH_A}` };
    await act(async () => root?.render(createElement(View, { sessionId: "s1", viewRequest: valid, completeViewRequest })));
    await settle();
    expect(completeViewRequest).toHaveBeenCalledTimes(2);
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "commit", hash: HASH_A });
    await act(async () => root?.render(createElement(View, { sessionId: "s1", viewRequest: valid, completeViewRequest })));
    await settle();
    expect(completeViewRequest).toHaveBeenCalledTimes(2);
  });

  it("opens the file a focus names once that commit's list has arrived", async () => {
    const fixture = fakeViewRuntime();
    const queue = fakeWorkbench();
    const View = createReviewMapView({ strings: STRINGS, runtime: fixture.runtime, workbench: queue.workbench });
    await mount(View);

    // The commit's file list is the only authority on which paths it contains.
    await act(async () => queue.deliver("review-map", `commit:${HASH_A}:ce39.ts`));
    await settle();
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "commit", hash: HASH_A });
    expect(fixture.diffs.at(-1)).toEqual({ scope: { kind: "commit", hash: HASH_A }, path: "ce39.ts" });
    expect(host.querySelector('[data-testid="review-detail"] [data-rm="detail-path"]')?.textContent).toBe("ce39.ts");

    // A path the commit does not contain is dropped instead of opening another
    // range's file over this one's list.
    const before = fixture.diffs.length;
    await act(async () => queue.deliver("review-map", `commit:${HASH_B}:not-in-this-commit.ts`));
    await settle();
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "commit", hash: HASH_B });
    expect(fixture.diffs).toHaveLength(before);
    expect(host.querySelector('[data-testid="review-detail"]')).toBeNull();
  });

  it("invalidates list, detail and index responses across worktree and commit transitions", async () => {
    const fixture = fakeViewRuntime();
    const queue = fakeWorkbench();
    const View = createReviewMapView({ strings: STRINGS, runtime: fixture.runtime, workbench: queue.workbench });
    await mount(View);

    const oldDiff = deferred<FileDiffResult>();
    fixture.setDiffAnswer(() => oldDiff.promise);
    await act(async () => row("old.ts").click());
    const oldBranchSnapshot = deferred<ReviewSnapshotResult>();
    const oldBranchIndex = deferred<ReviewIndexResult>();
    fixture.setSnapshotAnswer(scope => scope.kind === "branch" ? oldBranchSnapshot.promise : { ok: true, snapshot: snapshotFor(scope) });
    fixture.setIndexAnswer(scope => scope.kind === "branch" ? oldBranchIndex.promise : indexFor(scope));
    await act(async () => part("scope-branch")?.click());
    await settle();

    await act(async () => queue.deliver("review-map", `commit:${HASH_A}`));
    await settle();
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "commit", hash: HASH_A });
    expect(fixture.indexes.at(-1)).toEqual({ kind: "commit", hash: HASH_A });
    expect(row(`${HASH_A.slice(0, 4)}.ts`)).toBeDefined();
    expect(host.querySelector('[data-testid="review-detail"]')).toBeNull();

    oldBranchSnapshot.resolve({ ok: true, snapshot: snapshotFor({ kind: "branch" }) });
    oldBranchIndex.resolve(indexFor({ kind: "branch" }));
    oldDiff.resolve({ ok: true, diff: { kind: "text", path: "old.ts", hunks: [], truncated: false } });
    await settle();
    expect(row(`${HASH_A.slice(0, 4)}.ts`)).toBeDefined();
    expect(host.querySelector('[data-testid="review-detail"]')).toBeNull();

    const commitPath = `${HASH_A.slice(0, 4)}.ts`;
    const oldCommitDiff = deferred<FileDiffResult>();
    fixture.setDiffAnswer(() => oldCommitDiff.promise);
    await act(async () => row(commitPath).click());
    const oldCommitSnapshot = deferred<ReviewSnapshotResult>();
    const oldCommitIndex = deferred<ReviewIndexResult>();
    fixture.setSnapshotAnswer(scope => scope.kind === "commit" && scope.hash === HASH_A ? oldCommitSnapshot.promise : { ok: true, snapshot: snapshotFor(scope) });
    fixture.setIndexAnswer(scope => scope.kind === "commit" && scope.hash === HASH_A ? oldCommitIndex.promise : indexFor(scope));
    await act(async () => part("refresh")?.click());
    await settle();

    await act(async () => queue.deliver("review-map", `commit:${HASH_B}`));
    await settle();
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "commit", hash: HASH_B });
    expect(fixture.indexes.at(-1)).toEqual({ kind: "commit", hash: HASH_B });
    expect(row(`${HASH_B.slice(0, 4)}.ts`)).toBeDefined();
    expect(host.querySelector('[data-testid="review-detail"]')).toBeNull();

    oldCommitSnapshot.resolve({ ok: true, snapshot: snapshotFor({ kind: "commit", hash: HASH_A }) });
    oldCommitIndex.resolve(indexFor({ kind: "commit", hash: HASH_A }));
    oldCommitDiff.resolve({ ok: true, diff: { kind: "text", path: commitPath, hunks: [], truncated: false } });
    await settle();
    expect(row(`${HASH_B.slice(0, 4)}.ts`)).toBeDefined();
    expect(host.querySelector('[data-testid="review-detail"]')).toBeNull();
  });

  it("keeps both manual scopes and identifies the selected commit rather than HEAD", async () => {
    const fixture = fakeViewRuntime();
    const queue = fakeWorkbench();
    const View = createReviewMapView({ strings: STRINGS, runtime: fixture.runtime, workbench: queue.workbench });
    await mount(View);
    await act(async () => queue.deliver("review-map", `commit:${HASH_A}`));
    await settle();

    const badge = part("scope-commit");
    expect(badge?.textContent).toBe(`提交 ${HASH_A.slice(0, 7)}`);
    expect(badge?.textContent).not.toContain("abcde12");
    expect(badge?.getAttribute("data-hash")).toBe(HASH_A);
    expect(part("scope-worktree")).not.toBeNull();
    expect(part("scope-branch")).not.toBeNull();

    await act(async () => part("scope-branch")?.click());
    await settle();
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "branch" });
    expect(part("scope-branch")?.getAttribute("aria-pressed")).toBe("true");

    await act(async () => queue.deliver("review-map", `commit:${HASH_B}`));
    await settle();
    await act(async () => part("scope-worktree")?.click());
    await settle();
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "worktree" });
    expect(part("scope-worktree")?.getAttribute("aria-pressed")).toBe("true");
  });

  it("restores the full commit scope, detail and map level on remount but not in a new session", async () => {
    const fixture = fakeViewRuntime();
    const queue = fakeWorkbench();
    queue.deliver("review-map", `commit:${HASH_A}`);
    const View = createReviewMapView({ strings: STRINGS, runtime: fixture.runtime, workbench: queue.workbench });
    await mount(View);
    const commitPath = `${HASH_A.slice(0, 4)}.ts`;
    await act(async () => row(commitPath).click());
    await settle();

    await unmount();
    await mount(View);
    expect(part("scope-commit")?.getAttribute("data-hash")).toBe(HASH_A);
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "commit", hash: HASH_A });
    expect(fixture.indexes.at(-1)).toEqual({ kind: "commit", hash: HASH_A });
    expect(fixture.diffs.at(-1)).toEqual({ scope: { kind: "commit", hash: HASH_A }, path: commitPath });
    expect(row(commitPath).getAttribute("aria-selected")).toBe("true");
    expect(part("detail-path")?.textContent).toBe(commitPath);

    await unmount();
    await mount(View, { sessionId: "s2" });
    expect(fixture.snapshots.at(-1)).toEqual({ kind: "worktree" });
    expect(part("scope-worktree")?.getAttribute("aria-pressed")).toBe("true");
    expect(host.querySelector('[data-testid="review-detail"]')).toBeNull();
  });
});
