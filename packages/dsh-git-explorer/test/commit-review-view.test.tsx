// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createGitExplorerView, type WorkbenchFace } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";
import type { GitSnapshot, GitSnapshotResult } from "../src/host/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const HASH = "ce39fc40496405dde7d61d9617c5190362505f70";

function remoteFace(): GitRemoteFace {
  const snapshot: GitSnapshot = {
    root: "/repo",
    isRepository: true,
    head: { hash: HASH, branch: "main", detached: false, ahead: 0, behind: 0 },
    branches: [],
    changes: [],
    stats: [],
    status: "",
    commits: [{ hash: HASH, parents: [], author: "Alice", time: 1_700_000_000, subject: "review me", refs: [] }],
    lanes: [],
    remotes: [],
    counts: { commits: 1, branches: 0, changes: 0 },
  };
  return {
    snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => ({ ok: true, value: { ok: true, snapshot } })),
    query: vi.fn(),
    commit: vi.fn(async () => ({ ok: true as const, value: { ok: false as const, error: { code: "x", message: "x" } } })),
    branches: vi.fn(),
    switchBranch: vi.fn(),
    show: vi.fn(),
  } as unknown as GitRemoteFace;
}

describe("Git view commit review action", () => {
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

  async function mount(workbench: WorkbenchFace): Promise<void> {
    const face = remoteFace();
    const View = createGitExplorerView({ workbench, version: 1, t: (key: string) => key, remote: () => face });
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });
  }

  it("switches to the review view with the selected commit focus", async () => {
    const request = vi.fn();
    const openViewOrSwitch = vi.fn(() => ({ opened: true, focused: false }));
    await mount({
      version: 1,
      currentSessionId: () => "s1",
      openViewOrSwitch,
      viewFocus: { request, take: () => undefined, subscribe: () => () => undefined },
    });

    const button = host.querySelector<HTMLButtonElement>('[data-testid="gx-review-commit"]');
    expect(button).not.toBeNull();
    await act(async () => button?.click());

    const focus = `commit:${HASH}`;
    expect(request).toHaveBeenCalledWith("review-map", focus);
    expect(openViewOrSwitch).toHaveBeenCalledWith("review-map", focus);
  });

  it("does not draw the action without any view-switch capability", async () => {
    await mount({ version: 1, currentSessionId: () => "s1" });

    expect(host.querySelector('[data-testid="gx-review-commit"]')).toBeNull();
  });
});
