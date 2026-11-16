// @vitest-environment jsdom
/**
 * The changes column's collapse, as the reader meets it.
 *
 * The product decision under test is the memory, not the pixels: collapsing is
 * a workspace-scoped choice keyed by the repository the snapshot reports, so
 * another repository's column must still arrive open, and the fold must survive
 * the tab switches that unmount this view.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createGitExplorerView, type ViewWiring } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";
import type { GitCommitNode, GitQueryPage, GitQueryResult, GitSnapshot, GitSnapshotResult } from "../src/host/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

function commit(hash: string): GitCommitNode {
  return { hash, parents: [], author: "Alice", time: 1_700_000_000, subject: `subject ${hash}`, refs: [] };
}

function snapshotOf(root: string): GitSnapshot {
  return {
    root,
    isRepository: true,
    head: { hash: "head-1", branch: "main", detached: false, ahead: 0, behind: 0 },
    branches: [],
    changes: [],
    stats: [],
    status: "",
    commits: [commit("head-1"), commit("head-2")],
    lanes: [],
    remotes: [],
    counts: { commits: 2, branches: 0, changes: 0 },
  };
}

function remoteFace(root: string): GitRemoteFace {
  return {
    snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => ({
      ok: true,
      value: { ok: true, snapshot: snapshotOf(root) },
    })),
    query: vi.fn(
      async (): Promise<RemoteResult<GitQueryResult>> => ({
        ok: true,
        value: { ok: true, page: { commits: [], lanes: [], hasMore: false } as GitQueryPage },
      }),
    ),
    commit: vi.fn(async () => ({ ok: true as const, value: { ok: false as const, error: { code: "x", message: "x" } } })),
    branches: vi.fn(),
    switchBranch: vi.fn(),
    show: vi.fn(),
  } as unknown as GitRemoteFace;
}

function wiring(face: GitRemoteFace): ViewWiring {
  return {
    workbench: { version: 1, currentSessionId: () => "s1" },
    version: 1,
    t,
    remote: () => face,
  };
}

describe("Git view sidebar collapse", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    localStorage.clear();
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  async function show(root0 = "/repo"): Promise<void> {
    const View = createGitExplorerView(wiring(remoteFace(root0)));
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
    });
    // The snapshot, the detail reads, and a paint.
    for (let index = 0; index < 6; index += 1) {
      await act(async () => {
        await Promise.resolve();
      });
    }
  }

  function collapseButton(): HTMLButtonElement | null {
    return host.querySelector<HTMLButtonElement>('[data-testid="gx-sidebar-collapse"]');
  }

  function expandButton(): HTMLButtonElement | null {
    return host.querySelector<HTMLButtonElement>('[data-testid="gx-sidebar-expand"]');
  }

  async function click(button: HTMLButtonElement | null): Promise<void> {
    if (button === null) throw new Error("no button");
    await act(async () => {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
  }

  it("collapses the changes column to a rail and remembers it per repository", async () => {
    await show();

    expect(host.querySelector('[data-testid="git-changes"]')).not.toBeNull();
    await click(collapseButton());

    expect(host.querySelector('[data-testid="git-changes"]')).toBeNull();
    expect(expandButton()).not.toBeNull();
    expect(localStorage.getItem("dsh-git-explorer.sidebar-collapsed./repo")).toBe("1");
  });

  it("expands back and clears the remembered state", async () => {
    await show();
    await click(collapseButton());
    await click(expandButton());

    expect(host.querySelector('[data-testid="git-changes"]')).not.toBeNull();
    expect(localStorage.getItem("dsh-git-explorer.sidebar-collapsed./repo")).toBeNull();
  });

  it("restores a remembered collapse on the next mount", async () => {
    localStorage.setItem("dsh-git-explorer.sidebar-collapsed./repo", "1");
    await show();

    expect(host.querySelector('[data-testid="git-changes"]')).toBeNull();
    expect(expandButton()).not.toBeNull();
  });

  it("keeps another repository's column open", async () => {
    localStorage.setItem("dsh-git-explorer.sidebar-collapsed./other", "1");
    await show("/repo");

    expect(host.querySelector('[data-testid="git-changes"]')).not.toBeNull();
    expect(collapseButton()).not.toBeNull();
  });
});
