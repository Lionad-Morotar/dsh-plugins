/**
 * The skill parameter panel's text arithmetic.
 *
 * A skill's `argument-hint` is a list of parameters, and the composer wants to
 * offer them the way a slash menu offers commands: the user types `--` and the
 * list narrows as they type. Everything that decides *what* to show and *where*
 * to put it is pure string work, so it lives here and the DOM layer above it
 * only paints the result.
 *
 * Two coordinate systems meet in this module, and keeping them apart is most of
 * its reason to exist. The composer's draft is clipboard text, where an
 * attachment chip is spelled out in full (`@a.md`); the host's editor indexes a
 * detect text, where the same chip is a single character. A replacement span
 * computed in clipboard offsets and handed to the editor would land several
 * characters to the right the moment anything is attached before the parameter,
 * so the span is translated here rather than guessed at the call site.
 *
 * The panel's keys are decided here too: which arrow claims a row and which
 * backtracks the token is one decision, and splitting it between a keymap and a
 * DOM listener would let the two drift.
 *
 * @module dsh-better/skill-param
 */

import type { SkillParam } from "../skill-profile.ts";
import { matchLeadingSkillToken } from "./skill-hint.ts";

/** A parameter token being typed at the end of the draft. */
export interface ParamDraftMatch {
  /** Skill name, without the leading slash. */
  readonly name: string;
  /** The trailing token, always starting with `--`. */
  readonly query: string;
  /** Offset of the token's first `-` in the draft. */
  readonly start: number;
}

/** One attachment chip as the clipboard text spells it. */
export interface OccurrenceLike {
  /** Offset of the chip in the draft. */
  readonly offset: number;
  /** How many characters the chip occupies in the draft; it occupies one in the detect text. */
  readonly length: number;
}

/** A replacement range in the host editor's coordinates. */
export interface ParamCompletionSpan {
  readonly start: number;
  readonly end: number;
  readonly draftRev: number;
}

/** Whether a character separates tokens. Newlines and tabs count: a draft is multi-line. */
const WHITESPACE = /\s/u;

/**
 * The characters a flag is made of. A parameter token ends at the first one that
 * is not, which is what keeps `--create，所有产物…` from reading as a single flag:
 * Chinese prose has no spaces, so a whitespace-only boundary would make the whole
 * clause after the last flag one token, and the panel's Left would delete prose.
 */
const FLAG_CHAR = /[A-Za-z0-9_-]/u;

/**
 * Find the parameter token at the end of the draft.
 *
 * Only the last token is considered, because that is the one the caret is in
 * when a user is typing a flag; an earlier `--search` is already committed text
 * and re-filtering on it would move the list out from under the user. A draft
 * that ends in whitespace has no token being typed, which is why the trailing
 * space after a completed parameter closes the panel.
 * @param draft - the composer's current text.
 * @param isSkill - catalogue lookup, forwarded to the leading-token rule.
 * @returns the token and where it starts, or undefined when nothing is being typed.
 */
export function matchParamDraft(
  draft: string,
  isSkill: (name: string) => boolean,
): ParamDraftMatch | undefined {
  const skill = matchLeadingSkillToken(draft, isSkill);
  if (skill === undefined) return undefined;

  let index = draft.length - 1;
  while (index >= 0 && FLAG_CHAR.test(draft.charAt(index))) index -= 1;

  const start = index + 1;
  const query = draft.slice(start);
  // Two dashes is the shortest thing that can be a flag: a lone `-` is still
  // being typed toward one, and offering the whole list on it would flash the
  // panel for a keystroke the user may be about to delete.
  if (query.length < 2 || !query.startsWith("--")) return undefined;
  // A token starts a word. A flag glued onto the character before it is part of
  // that run of text, not a flag being typed.
  if (start > 0 && !WHITESPACE.test(draft.charAt(start - 1))) return undefined;
  return { name: skill.name, query, start };
}

/**
 * Narrow the parameters to the typed prefix.
 *
 * A bare `--` is the user announcing that a flag is coming, not asking for the
 * skill's whole argument surface: a positional placeholder like `<file>` cannot be
 * completed into a flag, so offering it would put a row in the list that the
 * gesture cannot use. Every query therefore goes through the same predicate, and
 * only the needle differs.
 * @param params - the skill's parameters, in source order.
 * @param query - the typed token, always starting with `--`.
 * @returns the matching parameters in source order; duplicates are kept, since
 *   the list mirrors the hint rather than a set of names.
 */
export function filterParams(params: readonly SkillParam[], query: string): readonly SkillParam[] {
  const needle = query.slice(2).toLowerCase();
  return params.filter(entry => {
    if (!entry.flag.startsWith("--")) return false;
    return entry.flag.slice(2).toLowerCase().startsWith(needle);
  });
}

/**
 * Translate one clipboard offset into the editor's detect text.
 *
 * Each chip collapses from `length` characters to one, so every chip that ends
 * at or before the offset removes `length - 1` from it. An offset inside a chip
 * has no honest answer, so it returns undefined and the caller declines to
 * replace rather than corrupting the draft.
 */
function detectOffset(offset: number, occurrences: readonly OccurrenceLike[]): number | undefined {
  let shift = 0;
  for (const occurrence of occurrences) {
    const end = occurrence.offset + occurrence.length;
    if (offset >= occurrence.offset && offset < end) return undefined;
    if (end <= offset) shift += occurrence.length - 1;
  }
  return offset - shift;
}

/**
 * Map the parameter token onto a range the host editor can replace.
 *
 * The caller has the draft, the chips and a revision; what it does not have is
 * the arithmetic that turns one into the other, and getting it wrong is silent.
 * A wrong start replaces the wrong text, so an offset that lands inside a chip
 * yields undefined and the completion is dropped instead.
 * @param draft - the composer's current text, in clipboard coordinates.
 * @param occurrences - the attachment chips, in draft order.
 * @param match - the token to replace.
 * @param draftRev - the revision the draft belongs to, passed through so the
 *   editor can reject a span computed against a stale draft.
 * @returns the range in detect coordinates, or undefined when it cannot be mapped.
 */
export function paramCompletionSpan(
  draft: string,
  occurrences: readonly OccurrenceLike[],
  match: ParamDraftMatch,
  draftRev: number,
): ParamCompletionSpan | undefined {
  const start = detectOffset(match.start, occurrences);
  if (start === undefined) return undefined;
  const end = detectOffset(draft.length, occurrences);
  if (end === undefined) return undefined;
  return { start, end, draftRev };
}

/**
 * The text a chosen parameter inserts.
 *
 * The trailing space is what makes the next parameter start a fresh token: a
 * flag inserted flush against the previous one would read as one long flag, and
 * the panel would then filter on a token nobody meant to type.
 * @param flag - the parameter's text, e.g. `--scope`.
 * @returns the flag followed by one space.
 */
export function paramCompletionText(flag: string): string {
  return `${flag} `;
}

/**
 * What the parameter panel does with a key.
 *
 * `pass` means the host keeps the key. The row gestures belong to the rows: a
 * list with no matching row has nothing to move to or take, so Up, Down, Right,
 * Enter and Tab must not stop the composer's own caret work and submit while the
 * screen says there is nothing to select.
 *
 * Left is the exception, because it edits the token rather than the list: the
 * token is there whether or not any row matches it, and a prefix such as
 * `--zzz` that matches nothing is exactly the state a user unwinds by deleting.
 * Claiming it only while rows exist would leave that state with no way back
 * except typing, which is the complaint this split answers. It stays claimed
 * when the list is closed too: dismissing the panel is how a user says "not
 * this list", not "stop editing this token".
 *
 * The choice gesture is Enter, Tab and Right. Enter and Tab are what a user
 * reaches for when a list has a highlighted row: the catalogue panel next door
 * already answers both, and a list that only takes a row on Right reads as one
 * that does not take a row at all. The completion leaves a trailing space, which
 * ends the token and closes the list, so sending is one keystroke later rather
 * than lost: the panel that just took Enter is no longer on screen when the
 * second Enter arrives.
 *
 * A composing key belongs to the input method, which may be using it to walk
 * its own candidate window. A chorded key belongs to the host: Shift+Enter is a
 * newline, Shift+Arrow extends a selection, Meta+Right jumps to the line's end,
 * and none of those were advertised by the panel.
 * @param key - the key that was pressed.
 * @param params - the skill's parameters, unfiltered.
 * @param query - the token being typed.
 * @param composing - whether an input method is composing.
 * @param listOpen - whether the candidate list is on screen; row gestures need it.
 * @param chord - whether Shift, Meta, Ctrl or Alt is held; such a key is the host's.
 * @returns `insert` for a take key with a row to take, `move` for an arrow with
 *   a row to move to, `delete` for the Left backtrack, `pass` for everything the
 *   host should keep.
 */
export function paramKeyAction(
  key: string,
  params: readonly SkillParam[],
  query: string,
  composing: boolean,
  listOpen = true,
  chord = false,
): "insert" | "move" | "delete" | "pass" {
  if (composing) return "pass";
  if (chord) return "pass";
  const known = key === "ArrowUp" || key === "ArrowDown" || key === "ArrowLeft" || key === "ArrowRight"
    || key === "Enter" || key === "Tab";
  if (!known) return "pass";
  if (key === "ArrowLeft") return "delete";
  if (!listOpen) return "pass";
  if (filterParams(params, query).length === 0) return "pass";
  if (key === "ArrowRight" || key === "Enter" || key === "Tab") return "insert";
  return "move";
}

/** Where a pointer press landed, relative to the two surfaces that matter. */
export interface PressTarget {
  /** The press is on the candidate list itself, e.g. the row being clicked. */
  readonly onList: boolean;
  /** The press is inside the draft the list hangs from. */
  readonly inDraft: boolean;
}

/**
 * Whether a press on the page ends the list.
 *
 * The list closes when the reader looks away, and looking away is a press that
 * is neither on the list nor in the draft. A press inside the draft is the
 * reader coming back to keep typing, and it lands on a paragraph of the editor
 * rather than on the list, so a "not on the list" test alone reads every click
 * into the composer as walking away: the list shuts on a draft the reader is
 * about to edit, and the first gesture after it goes to nothing.
 * @param target - where the press landed.
 * @returns true when the list should close.
 */
export function pressDismissesList(target: PressTarget): boolean {
  return !target.onList && !target.inDraft;
}

/**
 * The span that deletes the draft's last character, in detect coordinates.
 *
 * Left means "undo one character of what I typed", and the panel only opens on
 * a token at the end of the draft, so that character is always the draft's own
 * last one. The span goes through the same chip translation as a completion: a
 * chip before the token is one character in the editor and several in the
 * draft, so deleting at a draft offset would land one short. An empty draft, or
 * an offset that falls inside a chip, has no honest answer and deletes nothing.
 * @param draft - the composer's current text, in clipboard coordinates.
 * @param occurrences - the attachment chips, in draft order.
 * @param draftRev - the revision the draft belongs to, so the editor can
 *   reject a span computed against a stale draft.
 * @returns the range to replace with nothing, or undefined when it cannot be
 *   mapped.
 */
export function paramBackspaceSpan(
  draft: string,
  occurrences: readonly OccurrenceLike[],
  draftRev: number,
): ParamCompletionSpan | undefined {
  if (draft === "") return undefined;
  const start = detectOffset(draft.length - 1, occurrences);
  if (start === undefined) return undefined;
  const end = detectOffset(draft.length, occurrences);
  if (end === undefined || start >= end) return undefined;
  return { start, end, draftRev };
}
