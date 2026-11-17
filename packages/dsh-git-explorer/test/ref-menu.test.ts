/**
 * What the ref chip's context menu offers, decided without React or the DOM.
 *
 * The slice ships the copy row and parks the write rows: the ids are fixed here
 * because the next slice turns the same rows on without renaming them, and a
 * rename after the view dispatches on them would turn the click into a no-op.
 */
import { describe, expect, it } from "vitest";

import { REF_MENU_ACTION, buildRefMenu, refMenuCopyText } from "../src/client/commit-menu.ts";

/** Identity translator: labels come back as their keys, which is what we assert. */
const t = (key: string): string => key;

describe("buildRefMenu", () => {
  it("offers the three tag rows in order and parks the two writes", () => {
    const entries = buildRefMenu({ kind: "tag", name: "v1.0.0" }, t);

    expect(entries.map(entry => entry.id)).toEqual([
      REF_MENU_ACTION.checkoutTag,
      REF_MENU_ACTION.deleteTag,
      REF_MENU_ACTION.copyTag,
    ]);
    expect(entries.map(entry => entry.label)).toEqual([
      "ref.menu.checkoutTag",
      "ref.menu.deleteTag",
      "ref.menu.copyTag",
    ]);
    expect(entries.map(entry => entry.disabled)).toEqual([true, true, undefined]);
    expect(entries[0]?.reason).toBe("ref.menu.disabled.nextSlice");
    expect(entries[1]?.reason).toBe("ref.menu.disabled.nextSlice");
    // One section for the ref writes, one for the copy the reader can run now.
    expect(entries.map(entry => entry.group)).toEqual(["ref", "ref", "copy"]);
  });

  it("offers four rows on a local branch that is not the current one", () => {
    const entries = buildRefMenu({ kind: "branch", name: "feat/login" }, t);

    expect(entries.map(entry => entry.id)).toEqual([
      REF_MENU_ACTION.checkoutBranch,
      REF_MENU_ACTION.renameBranch,
      REF_MENU_ACTION.deleteBranch,
      REF_MENU_ACTION.copyBranch,
    ]);
    expect(entries.map(entry => entry.label)).toEqual([
      "ref.menu.checkoutBranch",
      "ref.menu.renameBranch",
      "ref.menu.deleteBranch",
      "ref.menu.copyBranch",
    ]);
    expect(entries.map(entry => entry.disabled)).toEqual([true, true, true, undefined]);
    expect(entries[0]?.reason).toBe("ref.menu.disabled.nextSlice");
  });

  it("disables checkout on the current branch with its own reason", () => {
    const entries = buildRefMenu({ kind: "branch", name: "main", current: true }, t);

    // The row keeps its place: a menu whose first line vanishes between two
    // branches reads as a different menu, and the reason is what explains it.
    expect(entries.map(entry => entry.id)).toEqual([
      REF_MENU_ACTION.checkoutBranch,
      REF_MENU_ACTION.renameBranch,
      REF_MENU_ACTION.deleteBranch,
      REF_MENU_ACTION.copyBranch,
    ]);
    expect(entries[0]?.disabled).toBe(true);
    expect(entries[0]?.reason).toBe("ref.menu.disabled.currentBranch");
  });

  it("offers only the copy row on a remote branch", () => {
    const entries = buildRefMenu({ kind: "remote", name: "origin/main" }, t);

    expect(entries.map(entry => entry.id)).toEqual([REF_MENU_ACTION.copyRemote]);
    expect(entries.map(entry => entry.label)).toEqual(["ref.menu.copyRemote"]);
    expect(entries[0]?.disabled).toBeUndefined();
  });

  it("has no menu when no ref was named", () => {
    expect(buildRefMenu(undefined, t)).toEqual([]);
  });

  it("keeps the ref ids clear of the commit menu's namespace", () => {
    const ids = Object.values(REF_MENU_ACTION);

    expect(ids.every(id => id.startsWith("ref."))).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("refMenuCopyText", () => {
  it("copies a tag name as git reports it, without the refs/tags prefix", () => {
    expect(refMenuCopyText({ kind: "tag", name: "v1.0.0" }, REF_MENU_ACTION.copyTag)).toBe("v1.0.0");
  });

  it("copies a local branch name in full", () => {
    expect(refMenuCopyText({ kind: "branch", name: "feat/login" }, REF_MENU_ACTION.copyBranch)).toBe("feat/login");
  });

  it("copies a remote branch name with its remote kept", () => {
    expect(refMenuCopyText({ kind: "remote", name: "origin/main" }, REF_MENU_ACTION.copyRemote)).toBe("origin/main");
  });

  it("refuses a copy row that belongs to another kind", () => {
    expect(refMenuCopyText({ kind: "tag", name: "v1.0.0" }, REF_MENU_ACTION.copyBranch)).toBeUndefined();
    expect(refMenuCopyText({ kind: "branch", name: "main" }, REF_MENU_ACTION.copyRemote)).toBeUndefined();
    expect(refMenuCopyText({ kind: "remote", name: "origin/main" }, REF_MENU_ACTION.copyTag)).toBeUndefined();
  });

  it("copies nothing for a write row", () => {
    expect(refMenuCopyText({ kind: "tag", name: "v1.0.0" }, REF_MENU_ACTION.checkoutTag)).toBeUndefined();
    expect(refMenuCopyText({ kind: "branch", name: "main" }, REF_MENU_ACTION.deleteBranch)).toBeUndefined();
  });
});
