/**
 * What the history rows' context menu offers, decided without React or the DOM.
 *
 * The menu is a pure function of the row the reader pointed at and of what the
 * host can do. Two read-only copy rows are always there, and always last; the
 * write rows appear only when the host answered that it exposes the action
 * endpoint, so a host below that slice never offers a click that cannot work.
 * Checkout and the two history replays are gated one step further: a host that
 * still answers `not-implemented` for them gets the menu it can honour, without
 * a row that would only teach the reader that this panel is broken. Rows carry a group so
 * the renderer can draw one separator per section, and a disabled row carries
 * the reason the reader is owed instead of a grey mystery.
 *
 * Action ids are literal and stable because the view dispatches on them: a
 * rename here without the view turns the click into a no-op.
 */
import { isFullCommitHash, type CommitActionKind, type CommitActionRef, type RefActionKind } from "./commit-action.ts";
import type { Translate } from "./copy.ts";
import type { GitRef, GitRefKind } from "../host/types.ts";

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

/**
 * The read-only rows' action ids.
 *
 * Deliberately unchanged since the copy slice: other surfaces pin this object
 * as the menu's read half, so the write ids live beside it rather than inside
 * it.
 */
export const COMMIT_MENU_ACTION = {
  copyHash: "commit.copy.hash",
  copySubject: "commit.copy.subject",
} as const;

/** The write rows' action ids, dispatched by the same view. */
export const COMMIT_MENU_WRITE_ACTION = {
  checkout: "commit.action.checkout",
  addTag: "commit.action.addTag",
  createBranch: "commit.action.createBranch",
  cherryPick: "commit.action.cherryPick",
  revert: "commit.action.revert",
  merge: "commit.action.merge",
  rebase: "commit.action.rebase",
  reset: "commit.action.reset",
} as const;

/**
 * The ref chip menu's action ids.
 *
 * The write ids are fixed now even though only the copy rows can run: the next
 * slice turns the same rows on, and a rename after the view dispatches on them
 * would turn the click into a no-op. The `ref.` prefix keeps them apart from the
 * commit menu's `commit.` namespace, which the same view dispatches.
 */
export const REF_MENU_ACTION = {
  checkoutTag: "ref.checkoutTag",
  deleteTag: "ref.deleteTag",
  copyTag: "ref.copyTag",
  checkoutBranch: "ref.checkoutBranch",
  renameBranch: "ref.renameBranch",
  deleteBranch: "ref.deleteBranch",
  copyBranch: "ref.copyBranch",
  copyRemote: "ref.copyRemote",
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
  /**
   * The commit's parents, carried only when it is a merge.
   *
   * A replay of a merge commit has to choose a mainline, and the form needs to
   * know how many parents there are before it can offer the choice. A
   * one-parent commit adds nothing to the target, so the copy rows and the
   * existing ref-write forms keep the exact shape they had.
   */
  readonly parents?: readonly string[];
}

/**
 * The sections of the menu, in display order.
 *
 * The reader's order is create a ref, check out, replay, integrate, reset,
 * copy: the two ref writes open the menu, checkout is the one row that moves
 * HEAD without naming anything, the replays write one new commit on top of
 * HEAD, a merge or rebase decides where the current branch's history starts,
 * reset is the only row that can discard work, and the read-only copies sit
 * last because they are the rows a reader reaches for with no intent to write.
 *
 * `ref` is the ref chip menu's one write section: it names actions on an
 * existing ref rather than on a commit, and the chip menu is too short to need
 * a finer split than "the writes, then the copy".
 */
export type CommitMenuGroup = "create" | "checkout" | "replay" | "integrate" | "reset" | "ref" | "copy";

/**
 * One row of a row menu, before a renderer sees it.
 *
 * The renderer is shared by the commit, ref and file rows, so the group is a
 * plain string here: each builder owns its own section vocabulary and only the
 * renderer treats the value as opaque.
 */
export interface MenuEntry<Group extends string = string> {
  readonly id: string;
  /** Already translated; the menu paints what it is given. */
  readonly label: string;
  readonly group: Group;
  readonly disabled?: boolean;
  /** Why the row cannot run; only meaningful when disabled. */
  readonly reason?: string;
}

/** One row of the history row's menu, with its section vocabulary pinned. */
export type CommitMenuEntry = MenuEntry<CommitMenuGroup>;

/** What the caller knows about the host when the menu is built. */
export interface CommitMenuOptions {
  /**
   * Whether the host exposes the action endpoint.
   *
   * Absent (or false) means the menu is the copy menu and nothing more: an old
   * host has no route to call, so drawing a write row would only teach the
   * reader that this panel is broken.
   */
  readonly canRun?: boolean;
  /**
   * Whether the host implements checkout.
   *
   * The route probe answers for the endpoint as a whole, but a host built
   * before this action still answers `not-implemented` to it. Checkout then
   * stays out of the menu while the ref writes, which it does implement, stay.
   */
  readonly canCheckout?: boolean;
  /**
   * Whether the host implements the two history replays.
   *
   * Gated separately for the same reason as checkout: a host from before this
   * slice answers `not-implemented`, and a row that can only teach the reader
   * the panel is broken is worse than no row.
   */
  readonly canReplay?: boolean;
  /**
   * Whether the host implements merge and rebase.
   *
   * Gated apart from the replays because they landed in their own slice: an old
   * host answers `not-implemented` to both, and the rows would only teach the
   * reader that the panel is broken.
   */
  readonly canIntegrate?: boolean;
  /**
   * Whether the host implements reset.
   *
   * Gated apart from the integrations: it landed in its own slice, and a row
   * that can only teach the reader the panel is broken is worse than no row.
   */
  readonly canReset?: boolean;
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
  row: { readonly hash: string; readonly subject: string; readonly parents?: readonly string[] } | undefined,
): CommitMenuTarget | undefined {
  if (row === undefined || row.hash === UNCOMMITTED) return undefined;
  return row.parents !== undefined && row.parents.length > 1
    ? { hash: row.hash, subject: row.subject, parents: row.parents }
    : { hash: row.hash, subject: row.subject };
}

/**
 * Build the rows for one right-click.
 * @param target - the commit the menu opened on; undefined produces no menu.
 * @param t - translator bound to this package's namespace.
 * @param options - what the host can do, defaulting to copy only.
 * @returns the rows to render, in display order.
 */
export function buildCommitMenu(
  target: CommitMenuTarget | undefined,
  t: Translate,
  options: CommitMenuOptions = {},
): readonly CommitMenuEntry[] {
  if (target === undefined) return [];
  const copies: CommitMenuEntry[] = [
    { id: COMMIT_MENU_ACTION.copyHash, label: t("commit.menu.copyHash"), group: "copy" },
    { id: COMMIT_MENU_ACTION.copySubject, label: t("commit.menu.copySubject"), group: "copy" },
  ];
  if (options.canRun !== true) return copies;
  const entries: CommitMenuEntry[] = [];
  // The host addresses objects, not display strings: a row whose hash is a
  // short form (a test fixture, a stale page) gets a disabled row with the
  // reason, never a request the host would have to refuse.
  const disabled = !isFullCommitHash(target.hash);
  const reason = disabled ? t("commit.menu.disabled.hash") : undefined;
  const write = (id: string, label: string, group: CommitMenuGroup = "create"): CommitMenuEntry => ({
    id,
    label,
    group,
    ...(disabled ? { disabled: true, reason } : {}),
  });
  // The two ref writes open the menu: both name a new ref on this commit.
  entries.push(write(COMMIT_MENU_WRITE_ACTION.addTag, t("commit.menu.addTag")));
  entries.push(write(COMMIT_MENU_WRITE_ACTION.createBranch, t("commit.menu.createBranch")));
  // Checkout gets its own section below them: it is the one row that moves HEAD
  // without naming anything, and the ref writes above only name refs.
  if (options.canCheckout === true) {
    entries.push(write(COMMIT_MENU_WRITE_ACTION.checkout, t("commit.menu.checkout"), "checkout"));
  }
  // Replays write a new commit on top of HEAD rather than a ref, so they sit in
  // their own section: cherry-pick then revert, the order the two are reached
  // for when reviewing what a commit did.
  if (options.canReplay === true) {
    entries.push(write(COMMIT_MENU_WRITE_ACTION.cherryPick, t("commit.menu.cherryPick"), "replay"));
    entries.push(write(COMMIT_MENU_WRITE_ACTION.revert, t("commit.menu.revert"), "replay"));
  }
  // Both rewrite where the current branch's history starts, so they share a
  // section: merge first, because it is the one that keeps every hash it saw.
  if (options.canIntegrate === true) {
    entries.push(write(COMMIT_MENU_WRITE_ACTION.merge, t("commit.menu.merge"), "integrate"));
    entries.push(write(COMMIT_MENU_WRITE_ACTION.rebase, t("commit.menu.rebase"), "integrate"));
  }
  // The one row that can throw work away closes the write rows, in its own
  // section: it is the opposite of the integrate rows above it, and reaching it
  // by habit after a rebase is exactly what the separator is for.
  if (options.canReset === true) entries.push(write(COMMIT_MENU_WRITE_ACTION.reset, t("commit.menu.reset"), "reset"));
  // The copies close the menu: read-only, and the rows left once the reader
  // decided against every write above.
  entries.push(...copies);
  return entries;
}

/**
 * Map one menu write id onto the action it opens.
 * @param id - the id of the row that was chosen.
 * @returns the action kind, or undefined when the row is not a write.
 */
export function commitMenuActionKind(id: string): CommitActionKind | undefined {
  if (id === COMMIT_MENU_WRITE_ACTION.checkout) return "checkout";
  if (id === COMMIT_MENU_WRITE_ACTION.addTag) return "add-tag";
  if (id === COMMIT_MENU_WRITE_ACTION.createBranch) return "create-branch";
  if (id === COMMIT_MENU_WRITE_ACTION.cherryPick) return "cherry-pick";
  if (id === COMMIT_MENU_WRITE_ACTION.revert) return "revert";
  if (id === COMMIT_MENU_WRITE_ACTION.merge) return "merge";
  if (id === COMMIT_MENU_WRITE_ACTION.rebase) return "rebase";
  if (id === COMMIT_MENU_WRITE_ACTION.reset) return "reset";
  return undefined;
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

/**
 * The ref a chip menu was opened on.
 *
 * Only the three fields the rows need: the chip's painted label is truncated to
 * fit the column, so `name` is the full ref name git reported, and `current`
 * tells the branch menu whether HEAD already is that branch.
 */
export interface RefMenuTarget {
  readonly kind: GitRefKind;
  readonly name: string;
  /** True when HEAD is on this branch; never set on a tag or a remote ref. */
  readonly current?: boolean;
}

/**
 * Narrow one history chip to what its menu needs.
 *
 * The working tree has no refs, and a ref name is never empty, so an unnamed
 * chip produces no menu instead of a menu whose copy row has nothing to copy.
 * @param ref - the chip the gesture named, or undefined when there is none.
 * @returns the menu's target, or undefined when the chip names no ref.
 */
export function refMenuTarget(ref: Pick<GitRef, "kind" | "name" | "head"> | undefined): RefMenuTarget | undefined {
  if (ref === undefined || ref.name === "") return undefined;
  return { kind: ref.kind, name: ref.name, current: ref.kind === "branch" && ref.head };
}

/**
 * What the caller knows about the host when a ref menu is built.
 *
 * Every write row, the two checkouts included, is only offered once the host
 * answers that it exposes the action endpoint. `false` is that answer; absent
 * means nobody has asked yet, which the rows treat the same as "not yet" rather
 * than as a promise.
 */
export interface RefMenuOptions {
  readonly canRun?: boolean;
}

/**
 * Build the rows for one right-click on a ref chip.
 *
 * Every write row turns on as soon as the host answers that it exposes the
 * action endpoint: the two checkouts and the three edits landed in the same
 * release, and a row that is drawn disabled on a host that can run it is just a
 * click the reader has to discover does nothing. The one row that stays off is
 * checkout on the branch HEAD is already on, which no host can make meaningful.
 * @param target - the ref the menu opened on; undefined produces no menu.
 * @param t - translator bound to this package's namespace.
 * @param options - whether the host exposes the action endpoint.
 * @returns the rows to render, in display order.
 */
export function buildRefMenu(
  target: RefMenuTarget | undefined,
  t: Translate,
  options: RefMenuOptions = {},
): readonly CommitMenuEntry[] {
  if (target === undefined) return [];
  /** Shared by every write row below: no host, no write. */
  const write = (): Pick<CommitMenuEntry, "disabled" | "reason"> => {
    if (options.canRun === true) return {};
    const reason = options.canRun === false ? t("ref.menu.disabled.noHost") : t("ref.menu.disabled.nextSlice");
    return { disabled: true, reason };
  };
  switch (target.kind) {
    case "tag":
      return [
        { id: REF_MENU_ACTION.checkoutTag, label: t("ref.menu.checkoutTag"), group: "ref", ...write() },
        { id: REF_MENU_ACTION.deleteTag, label: t("ref.menu.deleteTag"), group: "ref", ...write() },
        { id: REF_MENU_ACTION.copyTag, label: t("ref.menu.copyTag"), group: "copy" },
      ];
    case "branch":
      return [
        {
          id: REF_MENU_ACTION.checkoutBranch,
          label: t("ref.menu.checkoutBranch"),
          group: "ref",
          ...(target.current === true
            ? { disabled: true, reason: t("ref.menu.disabled.currentBranch") }
            : write()),
        },
        { id: REF_MENU_ACTION.renameBranch, label: t("ref.menu.renameBranch"), group: "ref", ...write() },
        {
          id: REF_MENU_ACTION.deleteBranch,
          label: t("ref.menu.deleteBranch"),
          group: "ref",
          // A checked-out branch can never be deleted, on any host: saying so
          // on the row is more useful than opening a form that cannot submit.
          ...(target.current === true
            ? { disabled: true, reason: t("ref.menu.disabled.deleteCurrent") }
            : write()),
        },
        { id: REF_MENU_ACTION.copyBranch, label: t("ref.menu.copyBranch"), group: "copy" },
      ];
    case "remote":
      return [{ id: REF_MENU_ACTION.copyRemote, label: t("ref.menu.copyRemote"), group: "copy" }];
  }
}

/**
 * Map one ref menu write id onto the edit it opens.
 * @param id - the id of the row that was chosen.
 * @returns the edit kind, or undefined when the row is not one of the three.
 */
export function refMenuActionKind(id: string): RefActionKind | undefined {
  if (id === REF_MENU_ACTION.deleteTag) return "delete-tag";
  if (id === REF_MENU_ACTION.renameBranch) return "rename-branch";
  if (id === REF_MENU_ACTION.deleteBranch) return "delete-branch";
  return undefined;
}

/** The edit one ref menu row stands for, and the ref it acts on. */
export interface RefMenuEdit {
  readonly kind: RefActionKind;
  readonly ref: CommitActionRef;
}

/**
 * What one ref menu row does once it is paired with the chip it was painted on.
 *
 * The two checkout rows do not write a ref: a tag checkout moves HEAD to the
 * commit the tag names, and a branch checkout hands the name to the switch the
 * header already performs. They are commands rather than edits, so the view can
 * route them to those two channels without a second lookup of its own, and every
 * command still names the one ref the chip showed.
 */
export interface RefMenuCommand {
  readonly kind: "checkout-tag" | "checkout-branch" | RefActionKind;
  readonly ref: CommitActionRef;
}

/**
 * Pair one ref menu row with the chip it was painted on.
 *
 * The pairing is checked rather than assumed: a stale menu, or an id from
 * another kind's rows, addresses a ref that does not exist under this chip's
 * namespace, so it becomes a no-op instead of a request.
 * @param id - the id of the row that was chosen.
 * @param target - the chip the menu opened on.
 * @returns the edit, or undefined when the row and the chip do not belong together.
 */
export function refMenuEdit(id: string, target: RefMenuTarget): RefMenuEdit | undefined {
  const kind = refMenuActionKind(id);
  if (kind === undefined) return undefined;
  if (target.kind === "remote") return undefined;
  // A tag row deletes a tag; every other row below it renames or deletes a branch.
  if ((kind === "delete-tag") !== (target.kind === "tag")) return undefined;
  return { kind, ref: { kind: target.kind, name: target.name } };
}

/**
 * Pair one ref menu row with the chip it was painted on.
 *
 * The row and the chip have to belong together: a stale menu, or an id from
 * another kind's rows, would otherwise check out something the reader never
 * pointed at. A checkout of the branch HEAD is already on is refused here for
 * the same reason the row is drawn disabled, so a stale menu cannot reach it
 * either.
 * @param id - the id of the row that was chosen.
 * @param target - the chip the menu opened on.
 * @returns the command, or undefined when the row and the chip do not belong together.
 */
export function refMenuCommand(id: string, target: RefMenuTarget): RefMenuCommand | undefined {
  if (id === REF_MENU_ACTION.checkoutTag) {
    return target.kind === "tag" ? { kind: "checkout-tag", ref: { kind: "tag", name: target.name } } : undefined;
  }
  if (id === REF_MENU_ACTION.checkoutBranch) {
    return target.kind === "branch" && target.current !== true
      ? { kind: "checkout-branch", ref: { kind: "branch", name: target.name } }
      : undefined;
  }
  return refMenuEdit(id, target);
}

/**
 * The text one ref copy row writes.
 *
 * The name git reported, not the chip's truncated label, and without the
 * `refs/heads/` form: the reader pastes this into a command line or a form that
 * takes ref names, where the prefix is noise. The action is matched against the
 * target's own kind so a stale menu cannot copy a name that names nothing.
 * @param target - the ref the menu opened on.
 * @param action - the id of the row that was chosen.
 * @returns the text to copy, or undefined when the action copies nothing.
 */
export function refMenuCopyText(target: RefMenuTarget, action: string): string | undefined {
  switch (target.kind) {
    case "tag":
      return action === REF_MENU_ACTION.copyTag ? target.name : undefined;
    case "branch":
      return action === REF_MENU_ACTION.copyBranch ? target.name : undefined;
    case "remote":
      return action === REF_MENU_ACTION.copyRemote ? target.name : undefined;
  }
}
