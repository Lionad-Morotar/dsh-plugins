// @vitest-environment jsdom
/**
 * Previewing one branch from the history pane.
 *
 * The scope is observable in two places and both are asserted here: the request
 * the view sends (does it walk one ref or every ref?) and the rows the reader
 * sees (the headers, the working-tree row, the count). The rendering of the
 * trigger and its panel lives in `scope-picker.test.tsx`; this file covers the
 * wiring between the box, the host and the list.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createGitExplorerView, type ViewWiring } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";
import type {
  GitCommitNode,
  GitQueryPage,
  GitQueryResult,
  GitRefEntry,
  GitSnapshot,
  GitSnapshotResult,
} from "../src/host/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

/** One modified tracked file, so the working-tree row exists. */
const DIRTY_STATUS = [
  "# branch.oid head-1",
  "# branch.head develop",
  "1 .M N... 100644 100644 100644 aaa bbb src/client/a.ts",
].join("\0");

const REFS: readonly GitRefEntry[] = [
  { kind: "branch", name: "develop", hash: "head-1", head: true },
  { kind: "remote", name: "origin/feature/resource-share", hash: "feat-1", head: false },
  { kind: "tag", name: "v1.0.0", hash: "tag-1", head: false },
];

function commit(hash: string): GitCommitNode {
  return { hash, parents: [], author: "Alice", time: 1_700_000_000, subject: `subject ${hash}`, refs: [] };
}

function snapshot(hashes: readonly string[], options: { dirty?: boolean; total?: number } = {}): GitSnapshot {
  return {
    root: "/repo",
    isRepository: true,
    head: { hash: hashes[0] ?? "", branch: "develop", detached: false, ahead: 0, behind: 0 },
    branches: [...REFS],
    changes: [],
    stats: [],
    status: options.dirty === true ? DIRTY_STATUS : "",
    commits: hashes.map(hash => commit(hash)),
    lanes: [],
    remotes: [],
    counts: { commits: options.total ?? hashes.length, branches: REFS.length, changes: 0 },
  };
}

function page(hashes: readonly string[], hasMore = false, total?: number): GitQueryPage {
  return {
    commits: hashes.map(hash => commit(hash)),
    lanes: [],
    hasMore,
    ...(total === undefined ? {} : { total }),
  };
}

function ok<T>(value: T): RemoteResult<T> {
  return { ok: true, value };
}

/** A Remote face whose every query is recorded, so requests can be asserted. */
function remoteFace(
  options: {
    pages?: readonly GitQueryPage[];
    snapshotHashes?: readonly string[];
    dirty?: boolean;
    total?: number;
  } = {},
): { face: GitRemoteFace; queries: Parameters<GitRemoteFace["query"]>[0][] } {
  const queries: Parameters<GitRemoteFace["query"]>[0][] = [];
  const pages = [...(options.pages ?? [page(["search-1"])])];
  const face = {
    snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => ({
      ok: true,
      value: {
        ok: true,
        snapshot: snapshot(options.snapshotHashes ?? ["head-1", "head-2", "head-3"], {
          dirty: options.dirty === true,
          total: options.total,
        }),
      },
    })),
    query: vi.fn(async (request: Parameters<GitRemoteFace["query"]>[0]): Promise<RemoteResult<GitQueryResult>> => {
      queries.push(request);
      const next = pages.shift() ?? page([]);
      return ok({ ok: true, page: next });
    }),
    commit: vi.fn(async () => ({ ok: true as const, value: { ok: false as const, error: { code: "x", message: "x" } } })),
    branches: vi.fn(),
    switchBranch: vi.fn(),
    show: vi.fn(),
  } as unknown as GitRemoteFace;
  return { face, queries };
}

function wiring(face: GitRemoteFace): ViewWiring {
  return {
    workbench: { version: 1, currentSessionId: () => "s1" },
    version: 1,
    t,
    remote: () => face,
  };
}

describe("previewing one ref from the history box", () => {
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
    vi.useRealTimers();
  });

  async function mount(face: GitRemoteFace): Promise<void> {
    const View = createGitExplorerView(wiring(face));
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });
  }

  /** The history header's `loaded / total` reading, not the changes pane's. */
  function historyCount(): string | null {
    return host.querySelector('[data-testid="git-history"] .gx-count')?.textContent ?? null;
  }

  function searchBox(): HTMLInputElement {
    const input = host.querySelector<HTMLInputElement>('[data-testid="gx-history-search"]');
    if (input === null) throw new Error("history search missing");
    return input;
  }

  async function type(value: string): Promise<void> {
    const input = searchBox();
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, value);
    await act(async () => {
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }

  /** Type a finished `branch:<name>` token: the trailing space commits it. */
  async function typeToken(value: string): Promise<void> {
    await type(`${value} `);
  }

  async function pressEnter(): Promise<void> {
    const input = searchBox();
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    });
  }

  async function settle(): Promise<void> {
    await act(async () => {
      vi.advanceTimersByTime(400);
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });
  }

  it("moves the token out of the box and asks the host for one ref", async () => {
    vi.useFakeTimers();
    const { face, queries } = remoteFace();
    await mount(face);
    await typeToken("branch:origin/feature/resource-share");
    // The box keeps the words, not the token: the chip is the one place the
    // scope is named, so the same branch never reads as two filters.
    expect(searchBox().value).toBe("");
    expect(host.querySelector('[data-testid="gx-scope-name"]')?.textContent).toBe("origin/feature...rce-share");
    await settle();
    expect(queries).toHaveLength(1);
    expect(queries[0]).toMatchObject({ sessionId: "s1", ref: "origin/feature/resource-share", skip: 0 });
    expect("search" in (queries[0] ?? {})).toBe(false);
  });

  it("keeps the search words beside the scope in one request", async () => {
    vi.useFakeTimers();
    const { face, queries } = remoteFace();
    await mount(face);
    await type("branch:develop 资源分享 ");
    expect(searchBox().value).toBe("资源分享");
    await settle();
    expect(queries[0]).toMatchObject({ ref: "develop", search: "资源分享" });
  });

  it("accepts the git spelling of the token", async () => {
    vi.useFakeTimers();
    const { face, queries } = remoteFace();
    await mount(face);
    await typeToken("ref:v1.0.0");
    await settle();
    expect(queries[0]).toMatchObject({ ref: "v1.0.0" });
  });

  it("commits a token finished with Enter instead of a space", async () => {
    vi.useFakeTimers();
    const { face, queries } = remoteFace();
    await mount(face);
    await type("branch:develop");
    await pressEnter();
    expect(searchBox().value).toBe("");
    await settle();
    expect(queries[0]).toMatchObject({ ref: "develop" });
  });

  it("leaves a half-typed token as search text until it is committed", async () => {
    vi.useFakeTimers();
    const { face, queries } = remoteFace();
    await mount(face);
    await type("branch:dev");
    await settle();
    // `branch:dev` is a name being typed: committing it would jump to a branch
    // the reader never named.
    expect(queries[0]).toMatchObject({ search: "branch:dev" });
    expect("ref" in (queries[0] ?? {})).toBe(false);
  });

  it("leaves an unusable token in the box as search text", async () => {
    vi.useFakeTimers();
    const { face, queries } = remoteFace();
    await mount(face);
    await type("branch: ");
    expect(searchBox().value).toBe("branch: ");
    await settle();
    expect(queries[0]).toMatchObject({ search: "branch:" });
    expect("ref" in (queries[0] ?? {})).toBe(false);
  });

  it("pages with the same scope that produced the rows on screen", async () => {
    vi.useFakeTimers();
    const { face, queries } = remoteFace({ pages: [page(["scoped-1", "scoped-2"], true), page(["scoped-3"])] });
    await mount(face);
    await typeToken("branch:origin/feature/resource-share");
    await settle();
    const more = [...host.querySelectorAll<HTMLButtonElement>(".gx-linkbtn")].find(
      button => button.textContent === "history.loadMore",
    );
    await act(async () => {
      more?.click();
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(queries[1]).toMatchObject({ ref: "origin/feature/resource-share", skip: 2 });
  });

  it("keeps the scope when the search words are cleared", async () => {
    vi.useFakeTimers();
    const { face, queries } = remoteFace({ pages: [page(["scoped-1"])] });
    await mount(face);
    await type("branch:develop 资源分享 ");
    await settle();
    expect(queries).toHaveLength(1);
    await type("");
    await settle();
    // The scope is its own value: emptying the words asks for the same branch
    // with no grep, which is a different query only if the words changed the
    // list — here they did, so one more page is owed.
    expect(queries).toHaveLength(2);
    expect(queries[1]).toMatchObject({ ref: "develop" });
    expect("search" in (queries[1] ?? {})).toBe(false);
  });

  it("scopes the list from the panel without writing into the box", async () => {
    vi.useFakeTimers();
    const { face, queries } = remoteFace();
    await mount(face);
    const trigger = host.querySelector<HTMLButtonElement>('[data-testid="gx-scope-trigger"]');
    if (trigger === null) throw new Error("scope trigger missing");
    await act(async () => {
      trigger.click();
    });
    const row = document.querySelector<HTMLButtonElement>('[data-testid="gx-scope-row-origin/feature/resource-share"]');
    if (row === null) throw new Error("ref row missing");
    await act(async () => {
      row.click();
    });
    await settle();
    expect(searchBox().value).toBe("");
    expect(host.querySelector('[data-testid="gx-scope-trigger"]')?.getAttribute("data-scoped")).toBe("true");
    expect(queries[0]).toMatchObject({ ref: "origin/feature/resource-share" });
  });

  it("clears the scope from the panel's all-refs row", async () => {
    vi.useFakeTimers();
    const { face, queries } = remoteFace({ snapshotHashes: ["head-1", "head-2"] });
    await mount(face);
    await typeToken("branch:develop");
    await settle();
    expect(queries).toHaveLength(1);
    const trigger = host.querySelector<HTMLButtonElement>('[data-testid="gx-scope-trigger"]');
    if (trigger === null) throw new Error("scope trigger missing");
    await act(async () => {
      trigger.click();
    });
    const row = document.querySelector<HTMLButtonElement>('[data-testid="gx-scope-row-all"]');
    if (row === null) throw new Error("all-refs row missing");
    await act(async () => {
      row.click();
    });
    await settle();
    expect(queries).toHaveLength(1);
    const hashes = [...host.querySelectorAll<HTMLElement>('[data-testid="git-history-row"] .gx-hash')].map(
      node => node.textContent,
    );
    expect(hashes).toEqual(["head-1", "head-2"]);
  });

  it("keeps the search words when a ref is picked from the panel", async () => {
    vi.useFakeTimers();
    const { face, queries } = remoteFace();
    await mount(face);
    await type("资源分享");
    await settle();
    const trigger = host.querySelector<HTMLButtonElement>('[data-testid="gx-scope-trigger"]');
    if (trigger === null) throw new Error("scope trigger missing");
    await act(async () => {
      trigger.click();
    });
    const row = document.querySelector<HTMLButtonElement>('[data-testid="gx-scope-row-develop"]');
    if (row === null) throw new Error("ref row missing");
    await act(async () => {
      row.click();
    });
    await settle();
    expect(searchBox().value).toBe("资源分享");
    expect(queries.at(-1)).toMatchObject({ ref: "develop", search: "资源分享" });
  });

  it("drops the working-tree row while another ref is previewed", async () => {
    vi.useFakeTimers();
    const { face } = remoteFace({ dirty: true });
    await mount(face);
    expect(host.querySelector('[data-testid="git-uncommitted-row"]')).not.toBeNull();

    await typeToken("branch:origin/feature/resource-share");
    await settle();
    // The tree's changes hang off the checked-out branch; under another ref's
    // history they would claim to be that branch's uncommitted work.
    expect(host.querySelector('[data-testid="git-uncommitted-row"]')).toBeNull();

    const trigger = host.querySelector<HTMLButtonElement>('[data-testid="gx-scope-trigger"]');
    if (trigger === null) throw new Error("scope trigger missing");
    await act(async () => {
      trigger.click();
    });
    const all = document.querySelector<HTMLButtonElement>('[data-testid="gx-scope-row-all"]');
    if (all === null) throw new Error("all-refs row missing");
    await act(async () => {
      all.click();
    });
    await settle();
    expect(host.querySelector('[data-testid="git-uncommitted-row"]')).not.toBeNull();
  });

  it("reads the header count from the scoped page's own total", async () => {
    vi.useFakeTimers();
    const { face } = remoteFace({ pages: [page(["scoped-1", "scoped-2"], false, 320)], total: 2356 });
    await mount(face);
    expect(historyCount()).toBe("3 / 2356");

    await typeToken("branch:origin/feature/resource-share");
    await settle();
    expect(historyCount()).toBe("2 / 320");
  });

  it("falls back to the loaded rows when the scoped page carries no total", async () => {
    vi.useFakeTimers();
    const { face } = remoteFace({ pages: [page(["scoped-1", "scoped-2"])], total: 2356 });
    await mount(face);
    await typeToken("branch:develop");
    await settle();
    expect(historyCount()).toBe("2 / 2");
  });
});
