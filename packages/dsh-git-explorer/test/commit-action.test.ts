// @vitest-environment jsdom
/**
 * The commit action form's model, and the one path that turns it into a request.
 *
 * The model is pure so the rules can be pinned without a DOM: what a name may
 * look like, when an annotated tag has to carry a message, and what a second
 * submit while one is in flight does. The last block mounts the real view,
 * because "the menu grows two rows after the host answers" and "a successful
 * action refreshes the panel without moving the selection" are product
 * decisions that only exist once the pieces are wired together.
 */
import { act } from "react";
import { createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  beginCommitAction,
  commitActionFailure,
  createCommitAction,
  editCommitAction,
  failCommitAction,
  isFullCommitHash,
  validateCommitAction,
  type CommitActionState,
} from "../src/client/commit-action.ts";
import { setBranchKitForTest } from "../src/client/platform.ts";
import { createGitExplorerView } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";
import type {
  GitCommitNode,
  GitQueryResult,
  GitRunRequest,
  GitRunResult,
  GitSnapshot,
  GitSnapshotResult,
} from "../src/host/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

const HASH = "0123456789abcdef0123456789abcdef01234567";
const SECOND = "89abcdef0123456789abcdef0123456789abcdef";
const TARGET = { hash: HASH, subject: "feat: tag it" };

function editing(overrides: Partial<CommitActionState> = {}): CommitActionState {
  return { ...createCommitAction("add-tag", TARGET), ...overrides };
}

describe("createCommitAction", () => {
  it("opens as an empty lightweight tag form on the commit it was given", () => {
    expect(createCommitAction("add-tag", TARGET)).toEqual({
      kind: "add-tag",
      target: TARGET,
      name: "",
      tagKind: "lightweight",
      message: "",
      phase: "editing",
    });
  });

  it("keeps the commit itself when the branch form opens", () => {
    expect(createCommitAction("create-branch", TARGET).target).toEqual(TARGET);
  });
});

describe("validateCommitAction", () => {
  it("requires a name", () => {
    for (const name of ["", "   "]) {
      const result = validateCommitAction(editing({ name }), "s1");
      expect(result).toEqual({ ok: false, issue: "nameRequired" });
    }
  });

  it("refuses shapes git would read as an option, a path or a revision", () => {
    const cases: ReadonlyArray<readonly [string, string]> = [
      ["v 1", "nameShape"],
      ["-D", "nameShape"],
      ["a..b", "nameShape"],
      ["@{1}", "nameShape"],
      ["HEAD", "nameShape"],
      ["refs/heads/x", "nameRefs"],
    ];
    for (const [name, issue] of cases) {
      expect(validateCommitAction(editing({ name }), "s1"), name).toEqual({ ok: false, issue });
    }
  });

  it("needs a message on an annotated tag but not on a lightweight one", () => {
    expect(validateCommitAction(editing({ name: "v1", tagKind: "annotated", message: "  " }), "s1")).toEqual({
      ok: false,
      issue: "messageRequired",
    });
    expect(validateCommitAction(editing({ name: "v1", tagKind: "lightweight", message: "" }), "s1").ok).toBe(true);
  });

  it("refuses a commit hash that is not a complete object id", () => {
    expect(isFullCommitHash(HASH)).toBe(true);
    expect(isFullCommitHash("hash00")).toBe(false);
    expect(validateCommitAction(editing({ target: { hash: "hash00", subject: "x" }, name: "v1" }), "s1")).toEqual({
      ok: false,
      issue: "hashIncomplete",
    });
  });

  it("builds the lightweight request without a message field", () => {
    const result = validateCommitAction(editing({ name: "v1" }), "s1");
    expect(result).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "add-tag", hash: HASH, name: "v1", kind: "lightweight" },
    });
  });

  it("builds an annotated request carrying the message", () => {
    const result = validateCommitAction(editing({ name: "v1", tagKind: "annotated", message: "release" }), "s1");
    expect(result).toEqual({
      ok: true,
      request: {
        sessionId: "s1",
        operation: "add-tag",
        hash: HASH,
        name: "v1",
        kind: "annotated",
        message: "release",
      },
    });
  });

  it("builds a branch request that only creates, never checks out", () => {
    const state = createCommitAction("create-branch", TARGET);
    const result = validateCommitAction({ ...state, name: "feat/one" }, "s1");
    expect(result).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "create-branch", hash: HASH, name: "feat/one", checkout: false },
    });
  });
});

describe("beginCommitAction", () => {
  it("enters the submitting phase with the request", () => {
    const submission = beginCommitAction(editing({ name: "v1" }), "s1");
    expect(submission.request).toBeDefined();
    expect(submission.state.phase).toBe("submitting");
    expect(submission.state.issue).toBeUndefined();
  });

  it("reports the first problem instead of submitting", () => {
    const submission = beginCommitAction(editing({ name: "" }), "s1");
    expect(submission.request).toBeUndefined();
    expect(submission.state.phase).toBe("editing");
    expect(submission.state.issue).toBe("nameRequired");
  });

  it("refuses a second submit while one is in flight", () => {
    const first = beginCommitAction(editing({ name: "v1" }), "s1");
    const second = beginCommitAction(first.state, "s1");

    expect(second.request).toBeUndefined();
    expect(second.state).toBe(first.state);
  });

  it("ignores edits while one is in flight", () => {
    const first = beginCommitAction(editing({ name: "v1" }), "s1");
    expect(editCommitAction(first.state, { name: "v2" })).toBe(first.state);
  });
});

describe("failure reporting", () => {
  it("returns the form to editing with the host message", () => {
    const submitting = beginCommitAction(editing({ name: "v1" }), "s1").state;
    const failed = failCommitAction(submitting, "tag already exists: v1");
    expect(failed.phase).toBe("editing");
    expect(failed.error).toBe("tag already exists: v1");
    expect(failed.issue).toBeUndefined();
  });

  it("reads the message out of a refused result", () => {
    const refused: GitRunResult = {
      ok: false,
      error: { code: "invalid-request", message: "tag already exists: v1" },
      repository: "unchanged",
    };
    expect(commitActionFailure(refused)).toBe("tag already exists: v1");
    expect(
      commitActionFailure({ ok: false, error: { code: "internal", message: "" }, repository: "unknown" }),
    ).toBe("internal");
    expect(
      commitActionFailure({
        ok: true,
        outcome: "success",
        operation: "add-tag",
        headBefore: HASH,
        headAfter: HASH,
        conflictedPaths: [],
      }),
    ).toBeUndefined();
  });
});

/* ------------------------------------------------------------------ */
/* The view wiring: probe, menu growth, refresh after a successful run */
/* ------------------------------------------------------------------ */

function commit(hash: string, subject: string): GitCommitNode {
  return { hash, parents: [], author: "Alice", time: 1_700_000_000, subject, refs: [] };
}

function snapshot(): GitSnapshot {
  const commits = [commit(HASH, "subject one"), commit(SECOND, "subject two")];
  return {
    root: "/repo",
    isRepository: true,
    head: { hash: HASH, branch: "main", detached: false, ahead: 0, behind: 0 },
    branches: [],
    changes: [],
    stats: [],
    status: "",
    commits,
    lanes: [],
    remotes: [],
    counts: { commits: commits.length, branches: 0, changes: 0 },
  };
}

interface Harness {
  readonly face: GitRemoteFace;
  readonly snapshotCalls: () => number;
  readonly runCalls: () => readonly GitRunRequest[];
}

function harness(options: { readonly withRun: boolean }): Harness {
  const runs: GitRunRequest[] = [];
  let snapshots = 0;
  const face: Record<string, unknown> = {
    snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => {
      snapshots += 1;
      return { ok: true, value: { ok: true, snapshot: snapshot() } };
    }),
    query: vi.fn(
      async (): Promise<RemoteResult<GitQueryResult>> => ({
        ok: true,
        value: { ok: true, page: { commits: [], lanes: [], hasMore: false } },
      }),
    ),
    commit: vi.fn(async () => ({
      ok: true as const,
      value: { ok: false as const, error: { code: "not-implemented", message: "not-implemented" } },
    })),
    branches: vi.fn(),
    switchBranch: vi.fn(),
    show: vi.fn(),
  };
  if (options.withRun) {
    face.run = vi.fn(async (request: GitRunRequest): Promise<RemoteResult<GitRunResult>> => {
      runs.push(request);
      // The probe asks about an operation this slice does not implement; a
      // business refusal still proves the route exists, which is the signal the
      // menu needs.
      if (request.operation !== "add-tag" && request.operation !== "create-branch") {
        return { ok: true, value: { ok: false, error: { code: "not-implemented", message: "later slice" }, repository: "unchanged" } };
      }
      return {
        ok: true,
        value: {
          ok: true,
          outcome: "success",
          operation: request.operation,
          headBefore: HASH,
          headAfter: HASH,
          conflictedPaths: [],
        },
      };
    });
  }
  return { face: face as unknown as GitRemoteFace, snapshotCalls: () => snapshots, runCalls: () => runs };
}

describe("the commit menu writes", () => {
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
    setBranchKitForTest(null);
  });

  async function flush(times = 6): Promise<void> {
    for (let index = 0; index < times; index += 1) await Promise.resolve();
  }

  async function mount(face: GitRemoteFace): Promise<void> {
    const View = createGitExplorerView({
      workbench: { version: 1, currentSessionId: () => "s1" },
      version: 1,
      t,
      remote: () => face,
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
      await flush();
    });
  }

  function rows(): HTMLElement[] {
    return Array.from(host.querySelectorAll<HTMLElement>('[data-testid="git-history-row"]'));
  }

  function menuItems(): HTMLElement[] {
    return Array.from(host.querySelectorAll<HTMLElement>('[data-testid="gx-commit-menu-item"]'));
  }

  function item(action: string): HTMLElement {
    const found = host.querySelector<HTMLElement>(`[data-testid="gx-commit-menu-item"][data-action="${action}"]`);
    if (found === null) throw new Error(`menu item ${action} missing`);
    return found;
  }

  async function openMenu(index: number): Promise<void> {
    const row = rows()[index];
    if (row === undefined) throw new Error(`row ${String(index)} missing`);
    await act(async () => {
      row.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 40, clientY: 30, button: 2 }));
      await flush();
    });
  }

  it("does not offer a write row when the host has no run method", async () => {
    await mount(harness({ withRun: false }).face);
    await openMenu(0);

    expect(menuItems().map(node => node.dataset.action)).toEqual(["commit.copy.hash", "commit.copy.subject"]);
    expect(host.textContent).not.toContain("commit.action.addTag");
  });

  it("offers the two write rows next to the copy rows once the host answers", async () => {
    await mount(harness({ withRun: true }).face);
    await openMenu(0);

    expect(menuItems().map(node => node.dataset.action)).toEqual([
      "commit.action.addTag",
      "commit.action.createBranch",
      "commit.copy.hash",
      "commit.copy.subject",
    ]);
  });

  it("creates a tag from the form, then reloads without moving the selection", async () => {
    const probe = harness({ withRun: true });
    await mount(probe.face);
    const before = probe.snapshotCalls();
    await openMenu(1);

    await act(async () => {
      item("commit.action.addTag").dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    const input = host.querySelector<HTMLInputElement>('[data-testid="gx-commit-action-name"]');
    if (input === null) throw new Error("name field missing");
    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
    await act(async () => {
      setValue?.call(input, "v1.0.0");
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await flush();
    });

    const submit = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (submit === null) throw new Error("submit button missing");
    await act(async () => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    expect(probe.runCalls().filter(call => call.operation === "add-tag")).toEqual([
      { sessionId: "s1", operation: "add-tag", hash: SECOND, name: "v1.0.0", kind: "lightweight" },
    ]);
    expect(host.querySelector('[data-testid="gx-commit-action"]')).toBeNull();
    // The panel reloaded its page and kept the reader on the commit they acted on.
    expect(probe.snapshotCalls()).toBeGreaterThan(before);
    const selected = rows().find(row => row.dataset.selected === "true");
    expect(selected?.textContent).toContain("subject two");
  });

  it("keeps the form open with the host's message when the action is refused", async () => {
    const probe = harness({ withRun: true });
    await mount(probe.face);
    await openMenu(0);

    await act(async () => {
      item("commit.action.addTag").dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    // A second tag with a name git refuses: the fake answers a business failure
    // on the real action, which is the shape the host uses for a refusal.
    const run = probe.face.run;
    if (typeof run !== "function") throw new Error("run missing");
    vi.mocked(run).mockImplementationOnce(
      async () =>
        ({
          ok: true,
          value: { ok: false, error: { code: "invalid-request", message: "tag already exists: v1" }, repository: "unchanged" },
        }) satisfies RemoteResult<GitRunResult>,
    );

    const input = host.querySelector<HTMLInputElement>('[data-testid="gx-commit-action-name"]');
    if (input === null) throw new Error("name field missing");
    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
    await act(async () => {
      setValue?.call(input, "v1");
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await flush();
    });
    const submit = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (submit === null) throw new Error("submit button missing");
    await act(async () => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    expect(host.querySelector('[data-testid="gx-commit-action"]')).not.toBeNull();
    expect(host.querySelector('[data-testid="gx-commit-action-error"]')?.textContent).toBe("tag already exists: v1");
  });
});
