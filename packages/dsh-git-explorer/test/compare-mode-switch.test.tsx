// @vitest-environment jsdom
/**
 * The panel's two modes, as the reader switches between them.
 *
 * The comparison surface is a lazy chunk, so what this file drives is the panel
 * around it: the segmented control, the chunk route (resolved through an injected
 * loader, never the real file), the pair a focus hands over, and the two ways
 * back to history. The surface's own behaviour is asserted in the `compare-*`
 * suite; here it is a stub that echoes the props it was given.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createGitExplorerView, type ViewWiring } from "../src/client/view.tsx";
import { createCompareStrings } from "../src/client/entry.ts";
import type { CompareChunkModule } from "../src/client/compare/chunk-loader.ts";
import type { CompareSurfaceProps } from "../src/client/compare/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";
import type {
  GitCommitDetail,
  GitCommitNode,
  GitCommitResult,
  GitQueryPage,
  GitQueryResult,
  GitSnapshot,
  GitSnapshotResult,
} from "../src/host/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** The commit the stub surface asks the panel to show. */
const OPENED_COMMIT = "bbbb2222";

const t = (key: string): string => key;

function commit(hash: string): GitCommitNode {
  return { hash, parents: [], author: "Alice", time: 1_700_000_000, subject: `subject ${hash}`, refs: [] };
}

function snapshotOf(): GitSnapshot {
  return {
    root: "/repo",
    isRepository: true,
    head: { hash: "aaaa1111", branch: "main", detached: false, ahead: 0, behind: 0 },
    branches: [],
    changes: [],
    stats: [],
    status: "",
    commits: [commit("aaaa1111"), commit(OPENED_COMMIT)],
    lanes: [],
    remotes: [],
    counts: { commits: 2, branches: 0, changes: 0 },
  };
}

/** What the panel's stub surface recorded, and the commit reads the panel made. */
interface Recorded {
  readonly pairs: (string | undefined)[];
  readonly commitReads: string[];
  surfaces: number;
}

/**
 * A chunk module whose surface echoes the props the panel passes it.
 *
 * The two buttons are the two exits the real surface has: one asks the panel to
 * show a commit in history mode, the other leaves compare mode.
 */
function stubChunk(record: Recorded): CompareChunkModule {
  return {
    createCompareSurface: () => {
      record.surfaces += 1;
      return function StubSurface(props: CompareSurfaceProps) {
        const pair = props.initialPair;
        record.pairs.push(pair === undefined ? undefined : `${pair.base}...${pair.head}`);
        return createElement(
          "div",
          { "data-testid": "stub-surface" },
          createElement("span", { "data-testid": "stub-pair" }, pair === undefined ? "" : `${pair.base}...${pair.head}`),
          createElement("button", {
            type: "button",
            "data-testid": "stub-open-git",
            onClick: () => props.onOpenInGit(OPENED_COMMIT),
          }),
          createElement("button", { type: "button", "data-testid": "stub-exit", onClick: props.onExit }),
        );
      };
    },
  };
}

function remoteFace(record: Recorded): GitRemoteFace {
  return {
    snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => ({
      ok: true,
      value: { ok: true, snapshot: snapshotOf() },
    })),
    query: vi.fn(
      async (): Promise<RemoteResult<GitQueryResult>> => ({
        ok: true,
        value: { ok: true, page: { commits: [], lanes: [], hasMore: false } as GitQueryPage },
      }),
    ),
    commit: vi.fn(async (request: { readonly hash: string }): Promise<RemoteResult<GitCommitResult>> => {
      record.commitReads.push(request.hash);
      return {
        ok: true,
        value: { ok: false as const, error: { code: "git-failed" as const, message: "no detail in this test" } },
      } satisfies RemoteResult<GitCommitResult>;
    }) as unknown as GitRemoteFace["commit"],
    branches: vi.fn(),
    switchBranch: vi.fn(),
    show: vi.fn(),
  } as unknown as GitRemoteFace;
}

describe("the Git panel's compare mode", () => {
  let host: HTMLDivElement;
  let root: Root;
  let record: Recorded;

  beforeEach(() => {
    localStorage.clear();
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    record = { pairs: [], commitReads: [], surfaces: 0 };
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  /** Mount the panel with the given chunk loader. */
  async function mount(load: () => Promise<CompareChunkModule>, props: Record<string, unknown> = {}): Promise<void> {
    const wiring: ViewWiring = {
      workbench: { version: 1, currentSessionId: () => "s1" },
      version: 1,
      t,
      remote: () => remoteFace(record),
      compare: { strings: createCompareStrings(t), load },
    };
    const View = createGitExplorerView(wiring);
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1", ...props }));
    });
    await settle();
  }

  /** Let the snapshot, the chunk and the paints settle. */
  async function settle(): Promise<void> {
    for (let index = 0; index < 8; index += 1) {
      await act(async () => {
        await Promise.resolve();
      });
    }
  }

  /** One element by selector. */
  function query(selector: string): HTMLElement | null {
    return host.querySelector<HTMLElement>(selector);
  }

  /** Click an element and let everything it started settle. */
  async function click(element: HTMLElement | null): Promise<void> {
    if (element === null) throw new Error("nothing to click");
    await act(async () => element.click());
    await settle();
  }

  it("offers the two modes as one tablist, with history selected first", async () => {
    await mount(async () => stubChunk(record));

    const tablist = query('[role="tablist"]');
    expect(tablist).not.toBeNull();
    expect(query('[data-testid="gx-mode-history"]')?.getAttribute("aria-selected")).toBe("true");
    expect(query('[data-testid="gx-mode-compare"]')?.getAttribute("aria-selected")).toBe("false");
    // History is what a fresh mount shows.
    expect(query(".gx-body")).not.toBeNull();
    expect(query('[data-testid="stub-surface"]')).toBeNull();
  });

  it("switches to the comparison surface and back to the three columns", async () => {
    await mount(async () => stubChunk(record));

    await click(query('[data-testid="gx-mode-compare"]'));

    expect(query('[data-testid="stub-surface"]')).not.toBeNull();
    // The history body gives way whole: a half-painted panel under a compare
    // surface would read as two ranges at once.
    expect(query(".gx-body")).toBeNull();
    expect(query('[data-testid="gx-mode-compare"]')?.getAttribute("aria-selected")).toBe("true");
    expect(record.surfaces).toBe(1);

    await click(query('[data-testid="gx-mode-history"]'));

    expect(query('[data-testid="stub-surface"]')).toBeNull();
    expect(query(".gx-body")).not.toBeNull();
    expect(query('[data-testid="gx-mode-history"]')?.getAttribute("aria-selected")).toBe("true");
  });

  it("builds the surface once and keeps it across mode switches", async () => {
    await mount(async () => stubChunk(record));

    await click(query('[data-testid="gx-mode-compare"]'));
    await click(query('[data-testid="gx-mode-history"]'));
    await click(query('[data-testid="gx-mode-compare"]'));

    // The chunk is resolved once per mount: a second factory call would be a new
    // component type, and React would remount the whole surface on every switch.
    expect(record.surfaces).toBe(1);
  });

  it("enters compare mode on a compare focus and hands the pair over", async () => {
    const complete = vi.fn();
    await mount(async () => stubChunk(record), {
      viewRequest: { view: "git-explorer", focus: "compare:main:feature" },
      completeViewRequest: complete,
    });

    expect(query('[data-testid="stub-surface"]')).not.toBeNull();
    expect(query('[data-testid="stub-pair"]')?.textContent).toBe("main...feature");
    // The shell clears its request only after the acknowledgement, so an
    // unacknowledged focus would be replayed on the next mount.
    expect(complete).toHaveBeenCalledTimes(1);
  });

  it("keeps history mode for a commit focus", async () => {
    const complete = vi.fn();
    await mount(async () => stubChunk(record), {
      viewRequest: { view: "git-explorer", focus: "commit:bbbb2222" },
      completeViewRequest: complete,
    });

    expect(query('[data-testid="stub-surface"]')).toBeNull();
    expect(query(".gx-body")).not.toBeNull();
    expect(complete).toHaveBeenCalledTimes(1);
    expect(record.commitReads).toContain("bbbb2222");
  });

  it("takes a compare focus out of the core's queue", async () => {
    let waiting: string | undefined = "compare:release:feature";
    const workbench = {
      version: 1,
      currentSessionId: () => "s1",
      viewFocus: {
        take: (): string | undefined => {
          const focus = waiting;
          waiting = undefined;
          return focus;
        },
        subscribe: () => () => undefined,
      },
    };
    const wiring: ViewWiring = {
      workbench,
      version: 1,
      t,
      remote: () => remoteFace(record),
      compare: { strings: createCompareStrings(t), load: async () => stubChunk(record) },
    };
    const View = createGitExplorerView(wiring);
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
    });
    await settle();

    expect(query('[data-testid="stub-pair"]')?.textContent).toBe("release...feature");
  });

  it("reports a failed chunk and retries it", async () => {
    let attempts = 0;
    const load = async (): Promise<CompareChunkModule> => {
      attempts += 1;
      if (attempts === 1) throw new Error("404 from the chunk route");
      return stubChunk(record);
    };
    await mount(load);

    await click(query('[data-testid="gx-mode-compare"]'));

    // A failed load is a state with a way out, not a blank panel.
    expect(query('[data-testid="gx-compare-failed"]')).not.toBeNull();
    expect(query('[data-testid="gx-compare-failed"]')?.textContent).toContain("404 from the chunk route");

    await click(query('[data-testid="gx-compare-failed"] button'));

    expect(query('[data-testid="stub-surface"]')).not.toBeNull();
    expect(attempts).toBe(2);
  });

  it("returns to history when the surface asks to show a commit", async () => {
    await mount(async () => stubChunk(record));
    await click(query('[data-testid="gx-mode-compare"]'));

    await click(query('[data-testid="stub-open-git"]'));

    expect(query('[data-testid="stub-surface"]')).toBeNull();
    expect(query(".gx-body")).not.toBeNull();
    // The commit the surface named is the one the detail column reads, which is
    // how "selected" is observable from outside the view.
    expect(record.commitReads).toContain(OPENED_COMMIT);
  });

  it("leaves compare mode when the surface asks to", async () => {
    await mount(async () => stubChunk(record));
    await click(query('[data-testid="gx-mode-compare"]'));

    await click(query('[data-testid="stub-exit"]'));

    expect(query('[data-testid="stub-surface"]')).toBeNull();
    expect(query('[data-testid="gx-mode-history"]')?.getAttribute("aria-selected")).toBe("true");
  });

  it("draws no mode switch when the entry wired no comparison surface", async () => {
    const wiring: ViewWiring = {
      workbench: { version: 1, currentSessionId: () => "s1" },
      version: 1,
      t,
      remote: () => remoteFace(record),
    };
    const View = createGitExplorerView(wiring);
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
    });
    await settle();

    // A host without the comparison wiring still gets the Git panel; a button
    // that cannot load anything is a dead end, so it is not drawn.
    expect(query('[data-testid="gx-mode-compare"]')).toBeNull();
    expect(query(".gx-body")).not.toBeNull();
  });
});
