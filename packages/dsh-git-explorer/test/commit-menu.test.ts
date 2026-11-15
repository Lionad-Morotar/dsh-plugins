/**
 * The commit menu's content, decided without React or the DOM.
 *
 * The slice ships two read-only copy rows; the write actions (tag, branch,
 * checkout, pick, revert, merge, rebase, reset) arrive in later slices and must
 * not be represented by placeholders here. The uncommitted row is the one row in
 * the list that names no commit, so it produces no menu at all rather than a
 * disabled one: there is nothing to copy.
 */
import { describe, expect, it } from "vitest";

import {
  COMMIT_MENU_ACTION,
  UNCOMMITTED,
  buildCommitMenu,
  commitMenuCopyText,
  commitMenuTarget,
} from "../src/client/commit-menu.ts";
import type { GitCommitNode } from "../src/host/types.ts";

/** Identity translator: labels come back as their keys, which is what we assert. */
const t = (key: string): string => key;

/** A full 40-character hash: the row paints seven characters, the menu copies all. */
const HASH = "0123456789abcdef0123456789abcdef01234567";

describe("buildCommitMenu", () => {
  it("offers the two copy rows on a commit row", () => {
    const entries = buildCommitMenu(commitMenuTarget({ hash: HASH, subject: "fix: keep the list in place" }), t);

    expect(entries.map(entry => entry.id)).toEqual([COMMIT_MENU_ACTION.copyHash, COMMIT_MENU_ACTION.copySubject]);
    expect(entries.map(entry => entry.label)).toEqual(["commit.menu.copyHash", "commit.menu.copySubject"]);
  });

  it("offers no menu on the working-tree row", () => {
    // The working tree is the list's synthetic first row; its hash is a word
    // sentinel rather than a commit, so it cannot name anything to copy.
    const target = commitMenuTarget({ hash: UNCOMMITTED, subject: "working tree" });

    expect(target).toBeUndefined();
    expect(buildCommitMenu(target, t)).toEqual([]);
  });

  it("offers no menu when no row was named", () => {
    expect(buildCommitMenu(undefined, t)).toEqual([]);
  });

  it("keeps the action ids stable for the view's dispatch", () => {
    expect(COMMIT_MENU_ACTION).toEqual({
      copyHash: "commit.copy.hash",
      copySubject: "commit.copy.subject",
    });
  });
});

describe("commitMenuTarget", () => {
  it("carries the hash and subject verbatim", () => {
    const target = commitMenuTarget({ hash: HASH, subject: "  fix: spaces are data  " });
    expect(target).toEqual({ hash: HASH, subject: "  fix: spaces are data  " });
  });

  it("narrows a commit row without dragging its other fields along", () => {
    const commit: GitCommitNode = {
      hash: HASH,
      subject: "feat: row menu",
      parents: ["parent"],
      author: "Alice",
      time: 1_700_000_000,
      refs: [],
    };
    expect(commitMenuTarget(commit)).toEqual({ hash: HASH, subject: "feat: row menu" });
  });
});

describe("commitMenuCopyText", () => {
  const target = { hash: HASH, subject: "feat: row menu" };

  it("copies the full hash, not the short form the row paints", () => {
    expect(commitMenuCopyText(target, COMMIT_MENU_ACTION.copyHash)).toBe(HASH);
  });

  it("copies the subject exactly as git reported it", () => {
    const subject = "fix: 保留 140 个字符的描述也不截断，因为它就是这一行复制出去的内容".repeat(2);
    expect(commitMenuCopyText({ hash: HASH, subject }, COMMIT_MENU_ACTION.copySubject)).toBe(subject);
  });

  it("has nothing to copy for an unknown action", () => {
    expect(commitMenuCopyText(target, "commit.checkout")).toBeUndefined();
  });
});
