// @vitest-environment jsdom
/**
 * The comparison surface's per-session memory across a real unmount/remount.
 *
 * The host mounts only the active conversation view, so a tab switch is an
 * unmount and coming back is a fresh mount of the same factory. One factory
 * instance is mounted twice: the pinned pair, the list tab, the selected row and
 * the open detail must be where the reader left them, a second session must not
 * inherit the first one's range, and a pair whose ref disappeared falls back to
 * the repository default instead of stranding the panel in an error.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createCompareSurface, type CompareViewStrings } from "../src/client/compare/view.tsx";
import type { CompareSurfaceProps } from "../src/client/compare/view.tsx";
import type { CompareViewMemory } from "../src/client/view-memory.ts";
import type { CompareRuntime } from "../src/client/compare/runtime.ts";
import type {
  CommitEntry,
  CompareSnapshot,
  CompareSnapshotResult,
  CompareChangedFile,
  CompareFileDiffResult,
  RefListing,
} from "../src/host/compare/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/**
 * The surface as the panel builds it.
 *
 * One instance for the whole file: a component type created inside a test would
 * be a new type on every render, and React would remount the tree instead of
 * updating it. The stylesheet is skipped because jsdom has no layout to style.
 */
const Surface = createCompareSurface({ installStyles: () => {} });

/**
 * The records the panel's registry would hold, one per session.
 *
 * The view factory keeps these for the life of the apply, so a remount of one
 * session reads back exactly what the previous mount left. Cleared per test, the
 * way a page reload would.
 */
const memories = new Map<string, CompareViewMemory>();

/** The props the panel passes to a mounted surface. */
function surfaceProps(
  sessionId: string,
  runtime: CompareRuntime,
  extra: Partial<CompareSurfaceProps> = {},
): CompareSurfaceProps {
  return {
    sessionId,
    runtime,
    strings: STRINGS,
    memory: {},
    onOpenInGit: () => {},
    onExit: () => {},
    ...extra,
  };
}


/** Copy is irrelevant here; every key answers with its own name. */
const STRINGS = new Proxy({}, { get: (_target, key) => String(key) }) as CompareViewStrings;

function file(path: string): CompareChangedFile {
  return { path, status: "modified", additions: 1, deletions: 0, binary: false };
}

const FILES = [file("a.ts"), file("b.ts"), file("c.ts")];

const COMMITS: CommitEntry[] = ["1", "2"].map((seed, index) => ({
  hash: seed.repeat(40),
  short: seed.repeat(7),
  subject: `commit ${index + 1}`,
  author: "Someone",
  date: "2026-01-01",
}));

const OK_DIFF: CompareFileDiffResult = {
  ok: true,
  diff: {
    kind: "text",
    path: "b.ts",
    truncated: false,
    hunks: [
      {
        oldStart: 1,
        oldLines: 1,
        newStart: 1,
        newLines: 1,
        lines: [{ kind: "context", oldLine: 1, newLine: 1, text: "keep" }],
      },
    ],
  },
};

function listing(): RefListing {
  return {
    repo: "dsh-plugins",
    head: { kind: "branch", ref: "feature", shortHash: "abc1234" },
    refs: [
      { name: "feature", kind: "branch", isDefault: false },
      { name: "main", kind: "branch", isDefault: true },
      { name: "release", kind: "branch", isDefault: false },
    ],
    defaultBase: "main",
  };
}

function snapshotFor(base: string, head: string): CompareSnapshot {
  return {
    reading: {
      base: { input: base, hash: "a".repeat(40), short: "aaaaaaa" },
      head: { input: head, hash: "b".repeat(40), short: "bbbbbbb" },
      mergeBase: { hash: "c".repeat(40), short: "ccccccc" },
      ahead: COMMITS.length,
      behind: 0,
    },
    commits: { commits: COMMITS, truncated: false },
    files: { files: FILES, summary: { files: FILES.length, additions: 3, deletions: 0 } },
  };
}

interface Calls {
  compares: { base: string; head: string }[];
  diffs: { base: string; head: string; path: string }[];
}

function fakeRuntime(valid: readonly string[], calls: Calls): CompareRuntime {
  return {
    async loadRefs() {
      return { ok: true, listing: listing() };
    },
    async loadCompare(_sessionId, base, head): Promise<CompareSnapshotResult> {
      calls.compares.push({ base, head });
      if (!valid.includes(base) || !valid.includes(head)) {
        return { ok: false, error: { code: "invalid-ref", message: `${base}..${head} is not a ref` } };
      }
      return { ok: true, compare: snapshotFor(base, head) };
    },
    async loadDiff(_sessionId, base, head, path) {
      calls.diffs.push({ base, head, path });
      return OK_DIFF;
    },
  };
}

describe("comparison surface session memory", () => {
  let host: HTMLDivElement;
  let root: Root | undefined;

  beforeEach(() => {
    memories.clear();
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

  async function mount(runtime: CompareRuntime, sessionId: string): Promise<void> {
    root = createRoot(host);
    let memory = memories.get(sessionId);
    if (memory === undefined) {
      memory = {};
      memories.set(sessionId, memory);
    }
    await act(async () => {
      root?.render(createElement(Surface, surfaceProps(sessionId, runtime, { memory })));
    });
    await settle();
  }

  async function unmount(): Promise<void> {
    const current = root;
    root = undefined;
    if (current === undefined) throw new Error("no view mounted");
    await act(async () => current.unmount());
  }

  function select(name: "base" | "head"): HTMLSelectElement {
    const found = host.querySelector<HTMLSelectElement>(`select[data-rm="${name}"]`);
    if (found === null) throw new Error(`no ${name} picker`);
    return found;
  }

  async function pick(name: "base" | "head", value: string): Promise<void> {
    const picker = select(name);
    await act(async () => {
      picker.value = value;
      picker.dispatchEvent(new Event("change", { bubbles: true }));
    });
    await settle();
  }

  function row(selector: string): HTMLElement {
    const found = host.querySelector<HTMLElement>(selector);
    if (found === null) throw new Error(`no row for ${selector}`);
    return found;
  }

  function detailPath(): string | null {
    return host.querySelector<HTMLElement>('[data-rm="detail-file-name"]')?.textContent ?? null;
  }

  it("restores the pair, the tab, the selected row and the open detail", async () => {
    const calls: Calls = { compares: [], diffs: [] };
    const runtime = fakeRuntime(["main", "feature", "release"], calls);
    await mount(runtime, "session-1");
    expect(select("base").value).toBe("main");
    expect(select("head").value).toBe("feature");

    await pick("base", "release");
    await act(async () => row('[data-rm="tab-files"]').click());
    await settle();
    await act(async () => row('[data-testid="file-row"][data-path="b.ts"]').click());
    await settle();
    expect(detailPath()).toBe("b.ts");

    await unmount();
    await mount(runtime, "session-1");

    expect(select("base").value).toBe("release");
    expect(select("head").value).toBe("feature");
    expect(host.querySelector('[data-rm="tab-files"]')?.getAttribute("aria-selected")).toBe("true");
    expect(row('[data-testid="file-row"][data-path="b.ts"]').getAttribute("aria-selected")).toBe("true");
    expect(detailPath()).toBe("b.ts");
    // Restored under the pinned pair, not the remembered spellings.
    expect(calls.diffs.at(-1)).toEqual({ base: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", head: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb", path: "b.ts" });
  });

  it("keeps each session's review apart", async () => {
    const calls: Calls = { compares: [], diffs: [] };
    const runtime = fakeRuntime(["main", "feature", "release"], calls);
    await mount(runtime, "session-1");
    await pick("base", "release");
    await act(async () => row('[data-testid="commit-row"]').click());
    await settle();
    await unmount();

    await mount(runtime, "session-2");
    expect(select("base").value).toBe("main");
    expect(select("head").value).toBe("feature");
    expect(host.querySelector('[data-rm="tab-commits"]')?.getAttribute("aria-selected")).toBe("true");
    // The detail pane is a permanent column, so "nothing open" is its empty
    // state rather than a collapsed split.
    expect(host.querySelector('[data-rm="detail-empty"]')).not.toBeNull();
  });

  it("falls back to the default pair when the remembered ref disappeared", async () => {
    const calls: Calls = { compares: [], diffs: [] };
    const valid: string[] = ["main", "feature", "release"];
    const runtime = fakeRuntime(valid, calls);
    await mount(runtime, "session-1");
    await pick("base", "release");
    await unmount();

    // The branch was deleted while the panel was closed: the remembered pair no
    // longer resolves, so the view returns to the repository's default instead
    // of opening on an error it cannot explain.
    valid.splice(valid.indexOf("release"), 1);
    await mount(runtime, "session-1");

    expect(host.querySelector('[data-rm="error"]')).toBeNull();
    expect(select("base").value).toBe("main");
    expect(select("head").value).toBe("feature");
  });
});
