/**
 * What the history rows' context menu offers, decided without React or the DOM.
 *
 * The menu is a pure function of the row the reader pointed at. This slice ships
 * the two read-only copy rows; the write actions arrive with the host endpoints
 * that can validate them, so the menu never carries a placeholder for an action
 * that cannot run yet.
 *
 * Action ids are literal and stable because the view dispatches on them: a
 * rename here without the view turns the click into a no-op.
 */
import type { Translate } from "./copy.ts";

/**
 * The selection value that stands for the working tree.
 *
 * Commit hashes are hexadecimal, so a word can never collide with one. The
 * sentinel travels through the same `selectedHash` channel a commit uses, which
 * is what lets a click, a keyboard move and a cross-panel jump all name the
 * working tree without a second selection state to keep in sync.
 *
 * It lives here rather than beside the history pane because the menu has to
 * refuse that row without importing React.
 */
export const UNCOMMITTED = "uncommitted";

/** The menu's action ids. */
export const COMMIT_MENU_ACTION = {
  copyHash: "commit.copy.hash",
  copySubject: "commit.copy.subject",
} as const;

/** Where the menu opens, in viewport coordinates. */
export interface CommitMenuAnchor {
  readonly x: number;
  readonly y: number;
}

/** The commit a menu was opened on. */
export interface CommitMenuTarget {
  readonly hash: string;
  readonly subject: string;
}

/** One row of the menu, before a renderer sees it. */
export interface CommitMenuEntry {
  readonly id: string;
  /** Already translated; the menu paints what it is given. */
  readonly label: string;
}

/**
 * Narrow one history row to what the menu needs.
 *
 * The working tree is the one row with no commit behind it: its hash is a word
 * sentinel, so it has nothing to copy and produces no menu rather than a
 * disabled one. Carrying only the two fields also keeps this model free of the
 * host's commit shape.
 * @param row - the row the gesture named, or undefined when there is none.
 * @returns the menu's target, or undefined when the row names no commit.
 */
export function commitMenuTarget(
  row: { readonly hash: string; readonly subject: string } | undefined,
): CommitMenuTarget | undefined {
  if (row === undefined || row.hash === UNCOMMITTED) return undefined;
  return { hash: row.hash, subject: row.subject };
}

/**
 * Build the rows for one right-click.
 * @param target - the commit the menu opened on; undefined produces no menu.
 * @param t - translator bound to this package's namespace.
 * @returns the rows to render, in display order.
 */
export function buildCommitMenu(target: CommitMenuTarget | undefined, t: Translate): readonly CommitMenuEntry[] {
  if (target === undefined) return [];
  return [
    { id: COMMIT_MENU_ACTION.copyHash, label: t("commit.menu.copyHash") },
    { id: COMMIT_MENU_ACTION.copySubject, label: t("commit.menu.copySubject") },
  ];
}

/**
 * The text one copy row writes.
 *
 * The full hash and the untouched subject: the row paints a seven-character
 * prefix and truncates the subject to fit its column, so copying either of
 * those shortened forms would quietly paste a string that identifies nothing.
 * @param target - the commit the menu opened on.
 * @param action - the id of the row that was chosen.
 * @returns the text to copy, or undefined when the action copies nothing.
 */
export function commitMenuCopyText(target: CommitMenuTarget, action: string): string | undefined {
  if (action === COMMIT_MENU_ACTION.copyHash) return target.hash;
  if (action === COMMIT_MENU_ACTION.copySubject) return target.subject;
  return undefined;
}
