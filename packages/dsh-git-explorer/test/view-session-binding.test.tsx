// @vitest-environment jsdom
/**
 * A commit action belongs to the session whose menu opened it.
 *
 * The view is re-rendered in place when the reader switches conversations, so a
 * form that survives that switch still names the old working tree. Submitting it
 * against the new session would write the old commit's hash into a repository
 * the reader never pointed at, so the form has to remember where it came from
 * and refuse when the two no longer agree.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createGitExplorerView } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";
import type {
  GitQueryResult,
  GitRunRequest,
  GitRunResult,
  GitSnapshot,
  GitSnapshotResult,
} from "../src/host/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const HASH = "0123456789abcdef0123456789abcdef01234567";
const OLDER = "89abcdef0123456789abcdef0123456789abcdef";
const PROBE = "0".repeat(40);

function snapshot(): GitSnapshot {
  const commits = [
    { hash: HASH, parents: [], author: "Alice", time: 1_700_000_000, subject: "newest", refs: [] },
    { hash: OLDER, parents: [HASH], author: "Alice", time: 1_600_000_000, subject: "older", refs: [] },
  ];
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
  readonly runs: readonly GitRunRequest[];
}

/** A host that implements the action endpoint and records everything it sent. */
function harness(): Harness {
  const runs: GitRunRequest[] = [];
  const face: Record<string, unknown> = {
    snapshot: vi.fn(
      async (): Promise<RemoteResult<GitSnapshotResult>> => ({ ok: true, value: { ok: true, snapshot: snapshot() } }),
    ),
    query: vi.fn(
      async (): Promise<RemoteResult<GitQueryResult>> => ({
        ok: true,
        value: { ok: true, page: { commits: [], lanes: [], hasMore: false } },
      }),
    ),
    commit: vi.fn(),
    branches: vi.fn(),
    switchBranch: vi.fn(),
    show: vi.fn(),
    run: vi.fn(async (request: GitRunRequest): Promise<RemoteResult<GitRunResult>> => {
      runs.push(request);
      if (request.hash === PROBE) {
        return {
          ok: true,
          value: { ok: false, error: { code: "invalid-request", message: "commit not found" }, repository: "unchanged" },
        };
      }
      return {
        ok: true,
        value: {
          ok: true,
          outcome: "success",
          operation: request.operation,
          headBefore: OLDER,
          headAfter: HASH,
          conflictedPaths: [],
        },
      };
    }),
  };
  return { face: face as unknown as GitRemoteFace, runs };
}

const t = (key: string): string => key;

describe("a commit action opened in another session", () => {
  let host: HTMLDivElement;
  let root: Root;
  let View: ReturnType<typeof createGitExplorerView>;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
  });

  async function flush(times = 8): Promise<void> {
    for (let index = 0; index < times; index += 1) await Promise.resolve();
  }

  async function mount(face: GitRemoteFace): Promise<void> {
    View = createGitExplorerView({
      workbench: { version: 1, currentSessionId: () => "s1" },
      version: 1,
      t,
      remote: () => face,
    });
    await render("s1");
  }

  async function render(sessionId: string): Promise<void> {
    await act(async () => {
      root.render(createElement(View, { sessionId }));
      await flush();
    });
  }

  function row(index: number): HTMLElement {
    const found = Array.from(host.querySelectorAll<HTMLElement>('[data-testid="git-history-row"]'))[index];
    if (found === undefined) throw new Error(`row ${String(index)} missing`);
    return found;
  }

  async function openMenu(index: number): Promise<void> {
    await act(async () => {
      row(index).dispatchEvent(
        new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 40, clientY: 30, button: 2 }),
      );
      await flush();
    });
  }

  async function click(testid: string): Promise<void> {
    const element = host.querySelector<HTMLElement>(`[data-testid="${testid}"]`);
    if (element === null) throw new Error(`${testid} is missing`);
    await act(async () => {
      element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
  }

  it("refuses to submit after the session changed under the open form", async () => {
    const probe = harness();
    await mount(probe.face);
    await openMenu(0);
    await act(async () => {
      const pick = Array.from(host.querySelectorAll<HTMLElement>('[data-testid="gx-commit-menu-item"]')).find(
        element => element.dataset.action === "commit.action.cherryPick",
      );
      if (pick === undefined) throw new Error("the cherry-pick row is missing");
      pick.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
    expect(host.querySelector('[data-testid="gx-commit-action"]')).not.toBeNull();

    await render("s2");
    await click("gx-commit-action-submit");

    expect(probe.runs.filter(request => request.hash !== PROBE)).toEqual([]);
    expect(host.querySelector('[data-testid="gx-commit-action-error"]')?.textContent).toBe(
      "commit.action.error.sessionChanged",
    );
    expect(host.querySelector('[data-testid="gx-commit-action"]')).not.toBeNull();
  });

  it("keeps the session the menu was opened in when the row is picked later", async () => {
    const probe = harness();
    await mount(probe.face);
    await openMenu(0);

    // The menu outlives the session it was opened in: picking a write row after
    // the switch must still describe the old worktree, not the new one.
    await render("s2");
    await act(async () => {
      const pick = Array.from(host.querySelectorAll<HTMLElement>('[data-testid="gx-commit-menu-item"]')).find(
        element => element.dataset.action === "commit.action.cherryPick",
      );
      if (pick === undefined) throw new Error("the cherry-pick row is missing");
      pick.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
    await click("gx-commit-action-submit");

    expect(probe.runs.filter(request => request.hash !== PROBE)).toEqual([]);
    expect(host.querySelector('[data-testid="gx-commit-action-error"]')?.textContent).toBe(
      "commit.action.error.sessionChanged",
    );
  });
});
