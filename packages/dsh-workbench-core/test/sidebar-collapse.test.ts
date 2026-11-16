// @vitest-environment jsdom
/**
 * Sidebar collapse persistence: one workspace's memory, per view.
 *
 * The contract these tests hold up is the per-workspace promise — two
 * workspaces never share a collapse, two views never share a sidebar — and the
 * corruption posture: a value this module did not write reads as "expanded",
 * because the sidebar is the default shape and a stray entry must not take it
 * away.
 */
import { describe, expect, it } from "vitest";

import {
  readSidebarCollapsed,
  sidebarCollapseKey,
  writeSidebarCollapsed,
  type SidebarCollapseStorage,
} from "../src/client/sidebar-collapse.ts";

/** A store that records writes and can be told to refuse. */
function fakeStore(): SidebarCollapseStorage & { map: Map<string, string>; refuse: boolean } {
  const map = new Map<string, string>();
  const state = { refuse: false };
  return {
    map,
    get refuse() {
      return state.refuse;
    },
    set refuse(value) {
      state.refuse = value;
    },
    getItem: key => (map.has(key) ? (map.get(key) as string) : null),
    setItem: (key, value) => {
      if (state.refuse) throw new Error("quota");
      map.set(key, value);
    },
    removeItem: key => {
      map.delete(key);
    },
  };
}

describe("sidebar collapse store", () => {
  it("reads expanded when nothing was written", () => {
    const storage = fakeStore();
    expect(readSidebarCollapsed(storage, "fs-explorer", "/repo")).toBe(false);
  });

  it("writes collapsed and clears on expand", () => {
    const storage = fakeStore();
    writeSidebarCollapsed(storage, "fs-explorer", "/repo", true);
    expect(readSidebarCollapsed(storage, "fs-explorer", "/repo")).toBe(true);
    writeSidebarCollapsed(storage, "fs-explorer", "/repo", false);
    expect(readSidebarCollapsed(storage, "fs-explorer", "/repo")).toBe(false);
    // Expanding deletes the entry rather than parking a second value in it.
    expect(storage.map.has(sidebarCollapseKey("fs-explorer", "/repo"))).toBe(false);
  });

  it("keeps one workspace's collapse from another", () => {
    const storage = fakeStore();
    writeSidebarCollapsed(storage, "git-explorer", "/work/a", true);
    expect(readSidebarCollapsed(storage, "git-explorer", "/work/b")).toBe(false);
  });

  it("keeps one view's collapse from another on the same workspace", () => {
    const storage = fakeStore();
    writeSidebarCollapsed(storage, "review-map", "/repo", true);
    expect(readSidebarCollapsed(storage, "pr-explorer", "/repo")).toBe(false);
  });

  it("treats the empty workspace key as its own bucket", () => {
    const storage = fakeStore();
    writeSidebarCollapsed(storage, "fs-explorer", "", true);
    expect(readSidebarCollapsed(storage, "fs-explorer", "")).toBe(true);
    expect(readSidebarCollapsed(storage, "fs-explorer", "/repo")).toBe(false);
  });

  it("reads a value it did not write as expanded", () => {
    const storage = fakeStore();
    storage.map.set(sidebarCollapseKey("fs-explorer", "/repo"), "true");
    expect(readSidebarCollapsed(storage, "fs-explorer", "/repo")).toBe(false);
  });

  it("answers expanded from a throwing store", () => {
    const throwing: SidebarCollapseStorage = {
      getItem: () => {
        throw new Error("sandboxed");
      },
      setItem: () => undefined,
      removeItem: () => undefined,
    };
    expect(readSidebarCollapsed(throwing, "fs-explorer", "/repo")).toBe(false);
  });

  it("drops the write silently when the store refuses", () => {
    const storage = fakeStore();
    storage.refuse = true;
    expect(() => writeSidebarCollapsed(storage, "fs-explorer", "/repo", true)).not.toThrow();
  });

  it("answers expanded when there is no store at all", () => {
    expect(readSidebarCollapsed(null, "fs-explorer", "/repo")).toBe(false);
    expect(() => writeSidebarCollapsed(undefined, "fs-explorer", "/repo", true)).not.toThrow();
  });
});
