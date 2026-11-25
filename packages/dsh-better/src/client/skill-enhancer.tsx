/**
 * The skill enhancer: the argument ghost after a skill token, and the hover panel
 * that shows what a skill is and what may follow it.
 *
 * Two surfaces, one module, because they share the same resolution work: which
 * skill is the draft addressing, what does its profile say, and where on screen
 * does the token sit. Both also share a constraint that shapes every decision
 * here: the composer is a contenteditable, and anything that steals focus from it
 * breaks the very interaction it is offering. So the panel is a `position: fixed`
 * body-level node (never clipped by the editor's overflow), every control in it
 * cancels `pointerdown` (the composer keeps focus, exactly as the host's own menu
 * does), and insertion goes through the host's `captureInsertion`/`insertText`
 * pair rather than rewriting the draft.
 *
 * Why not `setDraft`: it replaces the whole draft, which rebuilds the chip
 * structure after the caret and drops the user's undo step. `insertText` is a
 * discrete, independently undoable insertion validated against a draft revision,
 * so a stale click is refused instead of corrupting the draft.
 *
 * The caret is simplified to the end of the draft. The host's `InputState` does
 * not publish a caret, and `shouldShowHint` only needs to know whether anything
 * other than whitespace follows the token. The cost: a user who moves the caret
 * back into the token without changing the text keeps seeing the ghost until the
 * next keystroke. That is a cosmetic staleness, not a wrong insertion, because
 * insertion always re-captures the real selection.
 *
 * @module dsh-better/skill-enhancer
 */
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

import { matchLeadingSkillToken, shouldShowHint } from "./skill-hint.ts";
import {
  catalogCompletionText,
  catalogKeyAction,
  filterCatalog,
  highlightRanges,
  matchCatalogDraft,
  type CatalogDraftMatch,
} from "./catalog-panel.ts";
import {
  filterParams,
  matchParamDraft,
  paramBackspaceSpan,
  paramCompletionSpan,
  paramCompletionText,
  paramKeyAction,
  pressDismissesList,
  type OccurrenceLike,
  type ParamDraftMatch,
} from "./skill-param.ts";
import { composerBusy } from "./composer-phase.ts";
import type { SkillParam, SkillProfileWire } from "../skill-profile.ts";
import type { CatalogProfile } from "./catalog-panel.ts";
import type { WorkflowEntry } from "../workflow-catalog.ts";

/** One session's published composer state, narrowed to what this module reads. */
export interface SkillInputStateLike {
  readonly draft: string;
  readonly draftRev: number;
  readonly phase: string;
  readonly occurrences?: readonly unknown[];
}

/**
 * The attachment chips a composer state publishes, narrowed to what the offset
 * arithmetic needs.
 *
 * The host's occurrence shape is not this module's to enforce, and this runs on
 * every keystroke, so a malformed entry is dropped rather than allowed to throw:
 * a missing chip shifts the replacement span by a few characters, which is bad,
 * but an exception here would take the whole composer down. An entry with a
 * zero length is kept because it shifts nothing and dropping it would be a
 * second, silent opinion about the host's data.
 * @param state - the published composer state.
 * @returns the well-formed chips; empty when the state publishes none.
 */
export function occurrencesOf(state: SkillInputStateLike): readonly OccurrenceLike[] {
  const raw = state.occurrences;
  if (!Array.isArray(raw)) return [];
  const out: OccurrenceLike[] = [];
  for (const entry of raw) {
    if (typeof entry !== "object" || entry === null) continue;
    const candidate = entry as { readonly offset?: unknown; readonly length?: unknown };
    if (typeof candidate.offset !== "number" || typeof candidate.length !== "number") continue;
    out.push({ offset: candidate.offset, length: candidate.length });
  }
  return out;
}

/** One session's published composer state; a snapshot store. */
export interface SkillInputStoreLike {
  getSnapshot(): SkillInputStateLike;
  subscribe(listener: () => void): () => void;
}

/** A selection span captured from the editor, as the host reports it. */
export interface InsertionSpanLike {
  readonly start: number;
  readonly end: number;
  readonly draftRev: number;
}

/** The insertion surface the composer exposes for one session. */
export interface InputActionsLike {
  captureInsertion?(): InsertionSpanLike;
  insertText?(text: string, span: InsertionSpanLike): boolean;
}

/** Props the overlay slot hands this entry. */
export interface SkillEnhancerProps {
  /** Id of the session whose composer is mounted, supplied by the registration inject. */
  readonly sessionId?: string;
  /**
   * The composer's draft selector, supplied by the session-scope slot.
   *
   * Preferred over this module's own subscription: it is the host's own hook, so
   * the ghost repaints on exactly the updates the composer itself renders on.
   */
  readonly useInput?: <T>(selector: (state: SkillInputStateLike) => T) => T;
  /** The composer's action surface, supplied by the session-scope slot. */
  readonly inputActions?: InputActionsLike;
}

/** Everything the enhancer needs from the plugin. */
export interface SkillEnhancerDeps {
  /** sessionId → the session scope, or undefined while it is gone. */
  readonly scopeFor: (sessionId: string) => unknown;
  /** sessionId → the published input store, used when the slot supplies no `useInput`. */
  readonly inputStoreFor: (sessionId: string) => SkillInputStoreLike | undefined;
  /** sessionId → the insertion surface, used when the slot supplies no `inputActions`. */
  readonly actionsFor: (sessionId: string) => InputActionsLike | undefined;
  /** sessionId → the names the host's skill catalogue knows (cached by the caller). */
  readonly skillNamesFor: (sessionId: string) => Promise<ReadonlySet<string>>;
  /** Fetch one skill's profile; undefined when the route is unavailable or the skill is unknown. */
  readonly loadProfile: (sessionId: string, name: string) => Promise<SkillProfileWire | undefined>;
  /** Invocation counts for one skill. `workspace` is absent when it cannot be aggregated. */
  readonly loadUsage: (sessionId: string, name: string) => { session: number; workspace?: number };
  readonly translate: (key: string, params?: Record<string, string | number>) => string;
  readonly document?: Document | undefined;
}

/** The skill name a text span addresses, or undefined when it is not a bare token. */
const BARE_SKILL_TOKEN = /^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u;

/** How long the pointer must rest on a token before the panel opens. */
const HOVER_OPEN_MS = 400;

/** How long the panel survives the pointer leaving, so it can be entered. */
const HOVER_CLOSE_MS = 200;

/** Where the ghost is placed relative to the token. */
const HINT_GAP_PX = 6;

/** Below this much room to the right, the ghost wraps under the token instead. */
const HINT_MIN_ROOM_PX = 240;

/** Stable empty state used before a session store resolves. */
const EMPTY_INPUT_STATE: SkillInputStateLike = { draft: "", draftRev: -1, phase: "plain" };

/**
 * The text one parameter click inserts.
 *
 * The separating space is the whole point: `insertText` lands at the caret, and
 * without a leading space a click on `--create` after `/flow-workflow` produces
 * `/flow-workflow--create`, which the host reads as a different skill name. The
 * trailing space is what lets a second click land as another argument instead of
 * gluing onto this one.
 * @param draft - the draft the insertion lands in.
 * @param flag - the parameter's insertable text.
 * @returns the exact string to insert.
 */
export function paramInsertionText(draft: string, flag: string): string {
  const needsSpace = draft !== "" && !/\s$/u.test(draft);
  return `${needsSpace ? " " : ""}${flag} `;
}

/**
 * The draft after one parameter is appended at the end.
 *
 * The component inserts through the host's action surface, not through this
 * function. It exists because "where does the caret land" is the one part of the
 * interaction that can be checked without a composer, and it is the part that
 * silently corrupts a draft when it is wrong.
 * @param draft - the draft before the click.
 * @param flag - the parameter's insertable text.
 * @returns the draft after the insertion.
 */
export function appendParam(draft: string, flag: string): string {
  return `${draft}${paramInsertionText(draft, flag)}`;
}

/**
 * The skill name a hovered text span addresses.
 *
 * The span holds the whole text node, so a token followed by a space or by
 * arguments is the normal case and both must be told apart: whitespace alone still
 * addresses the skill, anything else means the user has moved on and the panel
 * would be stale. Name format is checked but catalogue membership is not, because
 * that is the caller's async lookup and this decision is synchronous.
 * @param tokenText - the span's text content.
 * @returns the skill name, or undefined when the span is not a bare token.
 */
export function panelVisibleFor(tokenText: string | undefined): string | undefined {
  if (tokenText === undefined) return undefined;
  const found = BARE_SKILL_TOKEN.exec(tokenText);
  return found?.[1];
}

/**
 * The ghost's lines for one hint.
 *
 * A hint is authored as one long line by most skills, so it is not re-wrapped
 * here: the CSS keeps it on one line and lets the composer's own width decide.
 * Only authored line breaks split it, because those are the author's grouping.
 * @param argumentHint - the skill's raw hint.
 * @returns one entry per non-blank line; empty when there is no hint.
 */
export function hintLinesFor(argumentHint: string | undefined): readonly string[] {
  if (argumentHint === undefined) return [];
  return argumentHint
    .split("\n")
    .map(line => line.trim())
    .filter(line => line !== "");
}

/** The token element's box, in viewport coordinates. */
export interface TokenBox {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

/** Where the panel should sit for one token box: above it by default. */
export interface PanelPlacement {
  /** Already clamped: the panel's left edge never leaves the viewport. */
  readonly left: number;
  /** Distance from the viewport top to the panel's top edge. */
  readonly top: number;
  /** How the panel is anchored vertically; `above` pins its bottom edge to the token. */
  readonly anchor: "above" | "below";
}

/** Narrowest and widest a panel may be, matching the stylesheet's bounds. */
export const PANEL_MIN_WIDTH = 240;
export const PANEL_MAX_WIDTH = 640;

/** Widest the panel may grow on a given viewport, leaving a margin on both sides. */
export function panelMaxWidth(viewportWidth: number): number {
  if (!Number.isFinite(viewportWidth) || viewportWidth <= 0) return PANEL_MAX_WIDTH;
  return Math.max(PANEL_MIN_WIDTH, Math.min(PANEL_MAX_WIDTH, viewportWidth - 24));
}

/**
 * Choose a width from the description's length.
 *
 * The panel is a tooltip first: a skill with a one-line description should not
 * open a 640px slab. Width therefore tracks how much text there is, in three
 * steps rather than a continuous ramp — a smoothly varying width would make two
 * neighbouring skills open differently sized panels for no readable benefit.
 *
 * The thresholds come from the installed catalog (180 skills): the median
 * description is 175 characters, 81 exceed 200, and the longest is 895. 200
 * characters land on ~4 lines at the wide step, which is the budget the
 * stylesheet's line clamp enforces; past that the extra width stops paying for
 * itself because the panel then covers the transcript it is anchored over.
 * @param descriptionLength - length of the description in characters; 0 when absent.
 * @param viewportWidth - viewport width, used to keep the panel inside the window.
 * @returns the width in pixels.
 */
export function panelWidthFor(descriptionLength: number, viewportWidth: number): number {
  const cap = panelMaxWidth(viewportWidth);
  const length = Number.isFinite(descriptionLength) && descriptionLength > 0 ? descriptionLength : 0;
  const wanted = length === 0
    ? PANEL_MIN_WIDTH
    : length <= 80
      ? 320
      : length < 200
        ? 480
        : PANEL_MAX_WIDTH;
  return Math.min(Math.max(wanted, PANEL_MIN_WIDTH), cap);
}

/**
 * Keep the panel inside the viewport horizontally.
 *
 * Without this the panel's left edge follows the token, so a `/skill` near the
 * right edge would push most of a 640px panel off-screen. Clamping the left edge
 * (rather than the right) keeps the panel's own content start aligned with the
 * token for as long as it fits.
 * @param wanted - the preferred left edge, from the token's box.
 * @param width - the panel's resolved width.
 * @param viewportWidth - viewport width; 0 disables the clamp.
 * @param margin - minimum distance from either viewport edge.
 * @returns the clamped left edge.
 */
export function clampPanelLeft(
  wanted: number,
  width: number,
  viewportWidth: number,
  margin: number,
): number {
  if (!Number.isFinite(viewportWidth) || viewportWidth <= 0) return wanted;
  const maxLeft = viewportWidth - width - margin;
  // A panel wider than the window cannot satisfy both edges; the left margin wins
  // so the title stays readable.
  return Math.max(margin, Math.min(wanted, Math.max(margin, maxLeft)));
}

/**
 * Measure the first `length` characters of a node's text, not the whole node.
 *
 * The composer's `[data-composer-text-ref]` node wraps the entire first line, so
 * its own rect is the line's — anchoring a hint to `rect.right` would place it
 * after everything the user has typed, at the far edge of the editor. A `Range`
 * over the leading characters gives the token's real right edge, which is where
 * the hint belongs.
 * @param doc - owning document.
 * @param node - the text-ref element.
 * @param length - how many characters from the start to measure.
 * @returns the measured box, or undefined when the range cannot be built.
 */
function prefixBox(doc: Document, node: Element, length: number): TokenBox | undefined {
  if (length <= 0 || typeof doc.createRange !== "function") return undefined;
  const range = doc.createRange();
  let remaining = length;
  let started = false;
  const walk = (parent: Node): boolean => {
    for (const child of Array.from(parent.childNodes)) {
      if (child.nodeType === 3) {
        const text = child.textContent ?? "";
        const take = Math.min(remaining, text.length);
        if (take <= 0) continue;
        if (!started) {
          range.setStart(child, 0);
          started = true;
        }
        range.setEnd(child, take);
        remaining -= take;
        if (remaining <= 0) return true;
        continue;
      }
      if (walk(child)) return true;
    }
    return false;
  };
  if (!walk(node) || remaining > 0) return undefined;
  const rect = range.getBoundingClientRect();
  // A zero-width range (a detached node, a stub document) tells us nothing.
  if (rect.width === 0 && rect.height === 0) return undefined;
  return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
}

/** Read the box of the leading `/name` token in the composer's first line. */
function tokenBox(doc: Document, name: string): TokenBox | undefined {
  const nodes = doc.querySelectorAll("[data-composer-text-ref]");
  for (const node of nodes) {
    if (panelVisibleFor(node.textContent ?? "") !== name) continue;
    const precise = prefixBox(doc, node, name.length + 1);
    if (precise !== undefined) return precise;
    const rect = node.getBoundingClientRect();
    return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
  }
  return undefined;
}

/** Re-anchor body-level hints when the composer changes width without a window resize. */
function observeComposerGeometry(doc: Document, measure: () => void): () => void {
  const view = doc.defaultView;
  view?.addEventListener("resize", measure);
  const observer = typeof view?.ResizeObserver === "function" ? new view.ResizeObserver(measure) : undefined;
  for (const seat of doc.querySelectorAll("[data-composer-seat]")) {
    if (seat.closest('[hidden], [aria-hidden="true"]') === null) observer?.observe(seat);
  }
  return () => {
    observer?.disconnect();
    view?.removeEventListener("resize", measure);
  };
}

/** The viewport width, tolerating a document without a window. */
function viewportWidth(doc: Document): number {
  return doc.defaultView?.innerWidth ?? 0;
}

/**
 * Decide where the panel goes: above the token, or below it when there is not
 * enough room above.
 *
 * Above is the default because the composer sits at the bottom of the window —
 * a panel opening downward would cover the transcript the user is reading and,
 * on a short window, run off the screen. The flip is driven by the measured
 * room, not by a guessed constant, so it holds on any window size.
 * @param box - the token's viewport box.
 * @param viewportHeight - current window height; 0 when unknown.
 * @param panelHeight - the panel's own height, or 0 before it has been measured.
 * @param margin - minimum gap between the panel and the token.
 * @returns the placement; `top` is only meaningful for the `below` anchor.
 */
export function panelPlacement(
  box: TokenBox,
  viewportHeight: number,
  panelHeight: number,
  margin: number,
): PanelPlacement {
  const roomAbove = box.top - margin;
  // The first paint happens before the panel has a height; the caller re-runs the
  // measurement once it does, so treating "unknown" as "fits" keeps that first
  // paint from flickering to the wrong side.
  // A non-finite height is "not measured yet" (a detached node, a stub document),
  // and must be treated like the first paint rather than as an oversized panel.
  const measured = Number.isFinite(panelHeight) && panelHeight > 0 ? panelHeight : 0;
  const fitsAbove = measured === 0 || measured <= roomAbove;
  return fitsAbove
    ? { left: box.left, top: 0, anchor: "above" }
    : { left: box.left, top: box.bottom + margin, anchor: "below" };
}

/** The viewport height, tolerating a document without a window. */
function viewportHeight(doc: Document): number {
  return doc.defaultView?.innerHeight ?? 0;
}

/** The composer's editing root. Everything the list may anchor to lives inside it. */
const COMPOSER_EDITOR = "[data-composer-input]";

/** The element a node belongs to, for the `closest` walk. */
function elementOf(node: Node | null | undefined): Element | undefined {
  if (node === null || node === undefined) return undefined;
  if (node.nodeType === 1) return node as Element;
  return node.parentElement ?? undefined;
}

/** Whether a node sits inside the composer's editing root. */
function inComposer(node: Node | null | undefined): boolean {
  const element = elementOf(node);
  return element !== undefined && element.closest(COMPOSER_EDITOR) !== null;
}

/** One measured rect as an anchor box, at the given x. */
function pointBox(rect: { readonly top: number; readonly height: number } | undefined, x: number): TokenBox | undefined {
  if (rect === undefined || !(rect.height > 0)) return undefined;
  return { left: x, right: x, top: rect.top, bottom: rect.top + rect.height };
}

/** Measure a range of characters in one text node and take one of its edges. */
function probeBox(doc: Document, text: Text, from: number, to: number, edge: "start" | "end"): TokenBox | undefined {
  if (from < 0 || to > text.length || from >= to) return undefined;
  const measured = doc.createRange();
  measured.setStart(text, from);
  measured.setEnd(text, to);
  const rect = measured.getBoundingClientRect();
  return pointBox(rect, edge === "start" ? rect.left : rect.right);
}

/**
 * The caret's own box.
 *
 * A collapsed range normally reports its line box, but an engine that reports a
 * zero-height rect for it would leave the list with no anchor at all. The
 * character behind the caret — or before it, at the start of a run — is the
 * second opinion: still the caret's line, and its own x.
 * @param doc - owning document.
 * @param range - the caret's range.
 * @returns the caret box, or undefined when neither the range nor a neighbour reports one.
 */
function caretBox(doc: Document, range: Range): TokenBox | undefined {
  const rect = range.getBoundingClientRect();
  const direct = pointBox(rect, rect.left);
  if (direct !== undefined) return direct;
  if (!range.collapsed) return undefined;
  const node = range.startContainer;
  if (node.nodeType !== 3) return undefined;
  const text = node as Text;
  const offset = range.startOffset;
  return probeBox(doc, text, offset - 1, offset, "end") ?? probeBox(doc, text, offset, offset + 1, "start");
}

/**
 * The editor's last visual line.
 *
 * The draft ends on it, so when the caret itself cannot be read — the host clears
 * the selection while it reconciles the editor — this is the closest honest
 * answer. A block reports one client rect per visual line, so a wrapped
 * paragraph still yields its last line instead of its first.
 * @param doc - owning document.
 * @returns the box, or undefined when the editor is not in the page.
 */
function lastLineBox(doc: Document): TokenBox | undefined {
  const editor = doc.querySelector(COMPOSER_EDITOR);
  if (editor === null || editor === undefined) return undefined;
  const last = editor.lastElementChild ?? editor;
  const rects = typeof last.getClientRects === "function" ? last.getClientRects() : undefined;
  const tail = rects !== undefined && rects.length > 0 ? rects[rects.length - 1] : undefined;
  const line = tail ?? last.getBoundingClientRect();
  const box = pointBox(line, line.left);
  if (box !== undefined) return box;
  const whole = editor.getBoundingClientRect();
  return pointBox(whole, whole.left);
}

/** The last skill/reference token rendered in the composer, as a last resort. */
function lastTokenBox(doc: Document): TokenBox | undefined {
  const nodes = doc.querySelectorAll("[data-composer-text-ref]");
  const last = nodes[nodes.length - 1];
  if (last === undefined) return undefined;
  const rect = last.getBoundingClientRect();
  return pointBox(rect, rect.left);
}

/**
 * The box the parameter panel hangs from: the caret, not the skill token.
 *
 * `[data-composer-text-ref]` marks a rendered token — the `/skill` itself, a
 * `@file` reference — and not the editor's text. A caret in ordinary words is
 * therefore inside no such element, and keying the anchor on it dropped the list
 * back to the last token in the document: the `/skill` at the top of the draft,
 * however far away the user is typing. The editing root is the right container,
 * and the caret inside it is the right point.
 * @param doc - owning document.
 * @returns the anchor box, or undefined when nothing in the composer can be measured.
 */
export function paramAnchorBox(doc: Document): TokenBox | undefined {
  const selection = typeof doc.getSelection === "function" ? doc.getSelection() : null;
  if (selection !== null && selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    if (inComposer(range.startContainer) && inComposer(range.endContainer)) {
      const caret = caretBox(doc, range);
      if (caret !== undefined) return caret;
    }
  }
  return lastLineBox(doc) ?? lastTokenBox(doc);
}

/** What the parameter candidate panel renders for one typed token. */
export interface ParamPanelInput {
  /** Skill name, without the leading slash; the panel's title. */
  readonly name: string;
  /** The token being typed, in draft coordinates. */
  readonly match: ParamDraftMatch;
  /** The already-filtered candidates, in profile order. */
  readonly params: readonly SkillParam[];
  /** Index of the highlighted row; the keyboard moves it, the pointer may not. */
  readonly selected: number;
  /** Read at click time, so the panel never holds a stale action surface. */
  readonly getActions: () => InputActionsLike | undefined;
  /** Read at click time, for the same reason. */
  readonly getDraft: () => string;
  /** Read at click time: the chips the span has to be translated through. */
  readonly getOccurrences: () => readonly OccurrenceLike[];
}

/** What the catalogue panel renders for one typed value. */
export interface CatalogPanelInput {
  /** Skill name, without the leading slash. */
  readonly name: string;
  /** The slot word that opened the panel, e.g. `run`. */
  readonly slot: string;
  /** The value being typed, in draft coordinates. */
  readonly match: CatalogDraftMatch;
  /** The already-filtered entries, best match first. */
  readonly entries: readonly WorkflowEntry[];
  /** Index of the highlighted row; the keyboard moves it, the pointer may not. */
  readonly selected: number;
  /** Read at click time, so the panel never holds a stale action surface. */
  readonly getActions: () => InputActionsLike | undefined;
  /** Read at click time, for the same reason. */
  readonly getDraft: () => string;
  /** Read at click time: the chips the span has to be translated through. */
  readonly getOccurrences: () => readonly OccurrenceLike[];
}

/**
 * Move the highlighted row.
 *
 * The index is clamped rather than wrapped: a list that jumps from the last row
 * to the first on one more ArrowDown makes the row under the user's eye move
 * without them asking, and the list is short enough that stopping is not a
 * hardship.
 * @param current - the highlighted index, or undefined before the first paint.
 * @param count - how many rows there are.
 * @param direction - the arrow that was pressed.
 * @returns the index to highlight, or undefined when there is nothing to highlight.
 */
export function catalogSelection(
  current: number | undefined,
  count: number,
  direction: "up" | "down",
): number | undefined {
  if (count <= 0) return undefined;
  if (current === undefined) return 0;
  // A selection can outlive the list it was made against: the user typed, the
  // list shrank, and the old index now points past the end.
  const clamped = Math.min(current, count - 1);
  if (direction === "up") return Math.max(0, clamped - 1);
  return Math.min(count - 1, clamped + 1);
}

/**
 * The row to paint and to insert, without moving it.
 *
 * `catalogSelection` steps. Using it to paint (always with "down") marks the row
 * after the one the arrows stored, so ArrowUp and ArrowDown both walk forward.
 * An index that has not been set yet is the first row.
 */
export function catalogHighlight(current: number | undefined, count: number): number | undefined {
  if (count <= 0) return undefined;
  if (current === undefined || current < 0) return 0;
  return Math.min(current, count - 1);
}

/**
 * Append one string to a node, marking the parts the query matched.
 *
 * Built from text nodes rather than `innerHTML` because the text is catalogue
 * data: a slug containing markup would otherwise be parsed as structure inside
 * the composer's own overlay. The mark element is the only node this creates.
 */
function appendHighlighted(doc: Document, parent: HTMLElement, text: string, query: string): void {
  const ranges = highlightRanges(text, query);
  if (ranges.length === 0) {
    parent.append(doc.createTextNode(text));
    return;
  }
  let cursor = 0;
  for (const range of ranges) {
    if (range.start > cursor) parent.append(doc.createTextNode(text.slice(cursor, range.start)));
    const mark = doc.createElement("mark");
    mark.className = "dsh-better-skill-catalog-mark";
    mark.textContent = text.slice(range.start, range.end);
    parent.append(mark);
    cursor = range.end;
  }
  if (cursor < text.length) parent.append(doc.createTextNode(text.slice(cursor)));
}

/**
 * Build the catalogue panel's content.
 *
 * A click replaces the value being typed rather than appending after it, which is
 * the difference between a completion and a second value: `de` plus `dev` would
 * otherwise leave `de dev` in the draft. The replacement range is computed from
 * the captured revision and the draft's chips, and a range that cannot be mapped
 * honestly is dropped, because a click at a guessed offset corrupts the draft and
 * is not undoable as one step.
 *
 * Placement is not decided here for the same reason as the parameter panel: a
 * node that has not been appended reports a height of zero, so `anchorParamPanel`
 * does that half once the node is in the document.
 */
export function renderCatalogPanel(doc: Document, input: CatalogPanelInput): HTMLElement {
  const panel = doc.createElement("div");
  panel.className = "dsh-better-skill-catalog";

  const title = doc.createElement("div");
  title.className = "dsh-better-skill-catalog-title";
  title.textContent = `/${input.name} ${input.slot}`;
  panel.append(title);

  // No action surface means no insertion path, and a row that cannot insert
  // teaches a gesture that does nothing.
  if (input.getActions()?.insertText !== undefined) {
    input.entries.forEach((entry, index) => {
      panel.append(catalogRow(doc, input, entry, index === input.selected));
    });
  }

  panel.style.width = `${paramPanelWidth(doc)}px`;
  return panel;
}

/** One catalogue row: the slug, its goal, and the replacement it performs. */
function catalogRow(
  doc: Document,
  input: CatalogPanelInput,
  entry: WorkflowEntry,
  selected: boolean,
): HTMLElement {
  const row = doc.createElement("button");
  row.type = "button";
  row.className = selected
    ? "dsh-better-skill-catalog-row dsh-better-skill-catalog-selected"
    : "dsh-better-skill-catalog-row";
  // The composer must keep focus; see the module note.
  row.addEventListener("pointerdown", event => event.preventDefault());

  const slug = doc.createElement("span");
  slug.className = "dsh-better-skill-catalog-slug";
  appendHighlighted(doc, slug, entry.slug, input.match.query);
  row.append(slug);

  const summary = doc.createElement("span");
  summary.className = "dsh-better-skill-catalog-summary";
  appendHighlighted(doc, summary, entry.summary, input.match.query);
  row.append(summary);

  row.addEventListener("click", () => {
    const actions = input.getActions();
    const captured = actions?.captureInsertion?.();
    if (actions?.insertText === undefined || captured === undefined) return;
    const span = paramCompletionSpan(input.getDraft(), input.getOccurrences(), input.match, captured.draftRev);
    if (span === undefined) return;
    actions.insertText(catalogCompletionText(entry.slug), span);
  });
  return row;
}

/**
 * Build the parameter candidate panel's content.
 *
 * A click replaces the half-typed token rather than appending after it, which is
 * the difference between a completion and a second flag: `--c` plus `--create`
 * would otherwise leave `--c --create` in the draft. The replacement range is
 * computed from the captured revision and the draft's chips, and a range that
 * cannot be mapped honestly is dropped — a click that does nothing leaves the
 * token for the user to finish, while a click at a guessed offset corrupts the
 * draft and is not undoable as one step.
 *
 * Placement is deliberately not decided here. The flip above or below the caret
 * depends on the panel's own height, and a node that has not been appended yet
 * reports a height of zero, which `panelPlacement` reads as "not measured" and
 * answers with `above` — so a panel built here would always open upward and run
 * off the top of the window. `anchorParamPanel` does that half once the node is
 * in the document.
 */
export function renderParamPanel(doc: Document, input: ParamPanelInput): HTMLElement {
  const panel = doc.createElement("div");
  panel.className = "dsh-better-skill-params";

  const title = doc.createElement("div");
  title.className = "dsh-better-skill-params-title";
  title.textContent = `/${input.name}`;
  panel.append(title);

  // No action surface means no insertion path, and a row that cannot insert
  // teaches a gesture that does nothing.
  if (input.getActions()?.insertText !== undefined) {
    input.params.forEach((param, index) => {
      panel.append(paramCandidate(doc, input, param.flag, param.detail, index === input.selected));
    });
  }

  panel.style.width = `${paramPanelWidth(doc)}px`;
  return panel;
}

/** The panel's width: a fixed 320px, narrowed only by a viewport too small for it. */
function paramPanelWidth(doc: Document): number {
  return Math.min(320, panelMaxWidth(viewportWidth(doc)));
}

/**
 * Place the parameter panel against the caret once it is in the document.
 *
 * This has to run after the append because the height it measures is the real
 * one: a candidate list tall enough to overflow the room above the caret must
 * flip below it, and a detached node cannot say how tall it is. The width is
 * re-stated here so the horizontal clamp and the box agree on the same number
 * even if the caller built the node at a different viewport size.
 * @param doc - owning document.
 * @param node - the panel, already appended to the document.
 * @param box - the caret's viewport box, or undefined when nothing could be measured.
 */
export function anchorParamPanel(doc: Document, node: HTMLElement, box: TokenBox | undefined): void {
  if (box === undefined) return;
  const margin = 4;
  const viewportW = viewportWidth(doc);
  const width = paramPanelWidth(doc);
  node.style.width = `${width}px`;
  const place = panelPlacement(box, viewportHeight(doc), node.offsetHeight, margin);
  node.style.left = `${clampPanelLeft(place.left, width, viewportW, 12)}px`;
  if (place.anchor === "above") {
    // `bottom` is resolved against the viewport for a fixed element, so the panel
    // grows upward as the list of candidates gets longer.
    node.style.bottom = `${viewportHeight(doc) - box.top + margin}px`;
    node.style.top = "";
  } else {
    node.style.top = `${place.top}px`;
    node.style.bottom = "";
  }
}

/** One candidate row: the flag, its value shape, and the replacement it performs. */
function paramCandidate(
  doc: Document,
  input: ParamPanelInput,
  flag: string,
  detail: string,
  selected: boolean,
): HTMLElement {
  const row = doc.createElement("button");
  row.type = "button";
  // The highlighted row is the one Right takes and the click inserts, so the
  // class has to say which one it is even with the pointer somewhere else.
  row.className = selected
    ? "dsh-better-skill-panel-param dsh-better-skill-panel-param-selected"
    : "dsh-better-skill-panel-param";
  // The composer must keep focus; see the module note.
  row.addEventListener("pointerdown", event => event.preventDefault());

  const flagNode = doc.createElement("span");
  flagNode.className = "dsh-better-skill-panel-param-flag";
  flagNode.textContent = flag;
  row.append(flagNode);

  if (detail !== "") {
    const detailNode = doc.createElement("span");
    detailNode.className = "dsh-better-skill-panel-param-detail";
    detailNode.textContent = detail;
    row.append(detailNode);
  }

  row.addEventListener("click", () => {
    const actions = input.getActions();
    const captured = actions?.captureInsertion?.();
    if (actions?.insertText === undefined || captured === undefined) return;
    const span = paramCompletionSpan(input.getDraft(), input.getOccurrences(), input.match, captured.draftRev);
    if (span === undefined) return;
    actions.insertText(paramCompletionText(flag), span);
  });
  return row;
}

/**
 * Build the enhancer component.
 * @param deps - catalogue, profile, usage and insertion resolvers.
 * @returns the slot component; it renders a body-level ghost and panel.
 */
export function createSkillEnhancer(deps: SkillEnhancerDeps): (props: SkillEnhancerProps) => ReactNode {
  return function SkillEnhancer(props: SkillEnhancerProps): ReactNode {
    const doc = deps.document ?? globalThis.document;
    const sessionId = props.sessionId;
    const store = sessionId === undefined ? undefined : deps.inputStoreFor(sessionId);

    // The slot's own selector hook when it is there, this module's subscription
    // otherwise: a host that changes the slot props must degrade, not blank.
    const fromSlot = props.useInput;
    const draftFromSlot = fromSlot === undefined ? undefined : fromSlot(state => state.draft);
    const phaseFromSlot = fromSlot === undefined ? undefined : fromSlot(state => state.phase);
    // The chips have to come from the same state the draft came from: a slot that
    // publishes the draft while the store publishes the chips would pair a draft
    // with another revision's offsets, and the replacement span would be off by
    // whatever the difference is worth.
    const occurrencesFromSlot = fromSlot === undefined ? undefined : fromSlot(state => state.occurrences);
    const stateFromStore = useSyncExternalStore(
      listener => (store === undefined ? () => undefined : store.subscribe(listener)),
      () => (store === undefined ? EMPTY_INPUT_STATE : store.getSnapshot()),
      () => (store === undefined ? EMPTY_INPUT_STATE : store.getSnapshot()),
    );
    const draft = draftFromSlot ?? stateFromStore.draft;
    const phase = phaseFromSlot ?? stateFromStore.phase;

    const [names, setNames] = useState<ReadonlySet<string>>(() => new Set<string>());
    // Typed as the client view rather than the wire: the catalogue lists are the
    // one field the host may send that the wire type does not name.
    const [profile, setProfile] = useState<CatalogProfile | undefined>(undefined);
    const [hovered, setHovered] = useState<string | undefined>(undefined);
    const [box, setBox] = useState<TokenBox | undefined>(undefined);
    const [usage, setUsage] = useState<{ session: number; workspace?: number } | undefined>(undefined);
    // Closing the list is a statement about this moment, not about this text.
    // Keying it on the draft string looked like the same thing, until a user
    // unwound the token with Left and typed the character back: the edit really
    // happened, but the string returned to the one that was closed on, so the
    // list stayed shut for a draft the user was actively editing. Any edit now
    // reopens it, which is what "I am still working on this token" means.
    const [paramClosed, setParamClosed] = useState(false);
    const [paramBox, setParamBox] = useState<TokenBox | undefined>(undefined);
    // The row the keyboard highlight sits on. The pointer never moves it: a row
    // that jumped under a stationary pointer would take a click meant for the
    // row the user was reading.
    const [paramIndex, setParamIndex] = useState<number | undefined>(undefined);
    // The same rule as the flag list, kept separate because the two panels close
    // independently: dismissing one must not reopen the other.
    const [catalogClosed, setCatalogClosed] = useState(false);
    const [catalogBox, setCatalogBox] = useState<TokenBox | undefined>(undefined);
    const [catalogIndex, setCatalogIndex] = useState<number | undefined>(undefined);

    // An edit cancels both dismissals. This runs after the render that follows a
    // keystroke, so the list can paint one frame late; it never paints a frame
    // the user cannot act on, because the keys read the same draft the effect
    // was scheduled from.
    useEffect(() => {
      setParamClosed(false);
      setCatalogClosed(false);
    }, [draft]);

    // The catalogue is fetched once per session and kept: it changes only when the
    // workspace does, and a refetch per keystroke would hammer the host.
    useEffect(() => {
      if (sessionId === undefined) return;
      let live = true;
      void deps.skillNamesFor(sessionId).then(
        found => {
          if (live) setNames(found);
        },
        () => {
          if (live) setNames(new Set<string>());
        },
      );
      return () => {
        live = false;
      };
    }, [sessionId]);

    const match = matchLeadingSkillToken(draft, name => names.has(name));
    // The caret is assumed to be at the end; see the module note on staleness.
    // While a submission is in flight the host keeps the draft (it clears only
    // after acceptance) and freezes the editor, so a hint here would invite a
    // parameter click that cannot land.
    const hintName = shouldShowHint(match, draft, draft.length) && !composerBusy(phase)
      ? match?.name
      : undefined;

    // The candidate list is the same gesture one step further: the draft still
    // opens with a known skill, but the last token is a flag being typed. It
    // replaces the ghost rather than joining it, because both hang off the same
    // caret and two overlays there would fight for the same space.
    const paramMatch = matchParamDraft(draft, name => names.has(name));
    const paramOpen = paramMatch !== undefined && !composerBusy(phase) && !paramClosed;
    // Editing a parameter is a wider state than showing its list: the token is
    // still being typed after the list was dismissed, and Left has to keep
    // unwinding it then. Everything that moves or takes a row still needs the
    // open list, which is what `paramOpen` continues to gate.
    const paramEditing = paramMatch !== undefined && !composerBusy(phase);

    // The catalogue panel is the same gesture with a declared slot instead of a
    // flag: the skill said one of its words is filled from a list, and the host
    // filled it. It needs the profile to know the declaration, so it cannot open
    // until the profile for this skill has arrived.
    const catalogMatch = matchCatalogDraft(draft, name => names.has(name), profile?.assists ?? []);
    const catalogEntries = profile?.catalogs?.workflows ?? [];
    const catalogOpen = catalogMatch !== undefined
      && catalogEntries.length > 0
      && !composerBusy(phase)
      && !catalogClosed
      // The flag list owns a trailing `--`; two panels would fight for the caret.
      && !paramOpen;

    // The profile has to load off the leading skill token, not off a panel that
    // is already open. The catalogue match reads `assists` out of that profile,
    // so waiting until the match exists never fetches it: `/flow-workflow run`
    // would sit there with an empty declaration. The ghost is the only thing that
    // still requires the hint; the data does not.
    const profileName = match?.name ?? hovered;
    useEffect(() => {
      if (sessionId === undefined || profileName === undefined) {
        setProfile(undefined);
        return;
      }
      let live = true;
      void deps.loadProfile(sessionId, profileName).then(
        found => {
          if (live) setProfile(found);
        },
        () => {
          if (live) setProfile(undefined);
        },
      );
      return () => {
        live = false;
      };
    }, [sessionId, profileName]);

    // Anchor the ghost to the token's box. Re-measured when the draft changes
    // (the token may have moved) and on resize (the composer may have reflowed).
    useEffect(() => {
      if (doc === undefined || hintName === undefined) {
        setBox(undefined);
        return;
      }
      const measure = (): void => setBox(tokenBox(doc, hintName));
      measure();
      return observeComposerGeometry(doc, measure);
    }, [doc, hintName, draft, sessionId]);

    // The hover timer. One entry/exit pair per token, cancelled on the way out so a
    // pointer sweeping across a line of text never opens anything.
    const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const clearOpen = (): void => {
      if (openTimer.current !== null) clearTimeout(openTimer.current);
      openTimer.current = null;
    };
    const clearClose = (): void => {
      if (closeTimer.current !== null) clearTimeout(closeTimer.current);
      closeTimer.current = null;
    };

    useEffect(() => {
      if (doc === undefined || sessionId === undefined) return;
      const onOver = (event: Event): void => {
        const target = event.target;
        if (!(target instanceof doc.defaultView!.Element)) return;
        const node = target.closest("[data-composer-text-ref]");
        if (node === null) return;
        const name = panelVisibleFor(node.textContent ?? "");
        if (name === undefined) return;
        clearClose();
        clearOpen();
        openTimer.current = setTimeout(() => {
          openTimer.current = null;
          setHovered(name);
          setBox(tokenBox(doc, name));
          setUsage(deps.loadUsage(sessionId, name));
        }, HOVER_OPEN_MS);
      };
      const onOut = (event: Event): void => {
        const target = event.target;
        if (!(target instanceof doc.defaultView!.Element)) return;
        if (target.closest("[data-composer-text-ref]") === null) return;
        clearOpen();
        clearClose();
        closeTimer.current = setTimeout(() => {
          closeTimer.current = null;
          setHovered(undefined);
        }, HOVER_CLOSE_MS);
      };
      doc.addEventListener("pointerover", onOver, true);
      doc.addEventListener("pointerout", onOut, true);
      return () => {
        clearOpen();
        clearClose();
        doc.removeEventListener("pointerover", onOver, true);
        doc.removeEventListener("pointerout", onOut, true);
      };
    }, [doc, sessionId]);

    // Escape closes the panel. The panel never takes focus, so this listens on the
    // document rather than on a panel node.
    useEffect(() => {
      if (doc === undefined || hovered === undefined) return;
      const onKey = (event: KeyboardEvent): void => {
        if (event.key === "Escape") setHovered(undefined);
      };
      doc.addEventListener("keydown", onKey);
      return () => doc.removeEventListener("keydown", onKey);
    }, [doc, hovered]);

    // The latest draft and action surface, read by the panel's click handler. The
    // panel node outlives a keystroke on purpose: rebuilding it on every draft
    // change would drop the pointer-enter grace period while the user is trying to
    // reach the very button they are hovering.
    const draftRef = useRef(draft);
    draftRef.current = draft;
    const actionsRef = useRef<InputActionsLike | undefined>(undefined);
    actionsRef.current = props.inputActions ?? (sessionId === undefined ? undefined : deps.actionsFor(sessionId));
    // The chips, read at click time: the span is translated through them, and a
    // stale list would shift the replacement by however much the last attachment
    // was worth.
    const occurrencesRef = useRef<readonly OccurrenceLike[]>([]);
    occurrencesRef.current = occurrencesOf({
      draft,
      draftRev: stateFromStore.draftRev,
      phase,
      occurrences: occurrencesFromSlot ?? stateFromStore.occurrences,
    });
    // The candidate panel's own node, so an outside pointerdown can tell a click
    // on a row from a click anywhere else.
    const paramNodeRef = useRef<HTMLElement | undefined>(undefined);
    // The catalogue panel's node, for the same reason.
    const catalogNodeRef = useRef<HTMLElement | undefined>(undefined);

    // The ghost. Mounted into `body` rather than rendered in the slot cell: the
    // composer clips its own children, and an absolutely positioned ghost inside
    // it would be cut off at the editor's edge.
    useEffect(() => {
      if (doc === undefined || hintName === undefined || box === undefined) return undefined;
      const lines = hintLinesFor(profile?.argumentHint);
      if (lines.length === 0) return undefined;
      const node = renderGhost(doc, box, lines);
      doc.body.append(node);
      return () => node.remove();
    }, [doc, hintName, box, profile]);

    // The panel, also body-level and fixed so it clears host popovers.
    useEffect(() => {
      if (doc === undefined || hovered === undefined) return undefined;
      // The candidate list owns the caret while it is open; two overlays anchored
      // to the same place would overlap and the pointer would have to choose.
      if (paramOpen) return undefined;
      const node = renderPanel(doc, deps, {
        name: hovered,
        profile,
        usage,
        box,
        sessionId,
        getActions: () => actionsRef.current,
        getDraft: () => draftRef.current,
        onEnter: clearClose,
        onLeave: () => {
          clearOpen();
          clearClose();
          closeTimer.current = setTimeout(() => {
            closeTimer.current = null;
            setHovered(undefined);
          }, HOVER_CLOSE_MS);
        },
      });
      doc.body.append(node);
      return () => node.remove();
    }, [doc, hovered, profile, usage, box, sessionId, paramOpen]);

    // Re-anchor the candidate list on the caret. The draft is a dependency because
    // every keystroke can move the caret, and a resize can reflow the composer
    // under a stationary one.
    useEffect(() => {
      if (doc === undefined || !paramOpen) {
        setParamBox(undefined);
        return;
      }
      const measure = (): void => setParamBox(paramAnchorBox(doc));
      measure();
      return observeComposerGeometry(doc, measure);
    }, [doc, paramOpen, draft, sessionId]);

    // The candidate list. Rebuilt whenever the token or the candidate set changes,
    // so the rows always match what has been typed; the click handlers read the
    // draft and chips through refs, so a rebuild is never required for correctness.
    useEffect(() => {
      if (doc === undefined || !paramOpen || paramMatch === undefined) return undefined;
      const candidates = filterParams(profile?.params ?? [], paramMatch.query);
      // An empty list is not worth a panel: it would cover the composer to say
      // "nothing matches" when the user can already see that nothing matched.
      if (candidates.length === 0) return undefined;
      // A box-level node with no anchor gets the CSS static position, which is
      // the end of the document: the list would be mounted but invisible. The
      // measure effect re-runs on the next draft, so skipping here loses nothing.
      if (paramBox === undefined) return undefined;
      const node = renderParamPanel(doc, {
        name: paramMatch.name,
        match: paramMatch,
        params: candidates,
        selected: catalogHighlight(paramIndex, candidates.length) ?? 0,
        getActions: () => actionsRef.current,
        getDraft: () => draftRef.current,
        getOccurrences: () => occurrencesRef.current,
      });
      paramNodeRef.current = node;
      doc.body.append(node);
      // Only now does the node have a height to measure; placing it before the
      // append would always choose `above` and clip the list at the window top.
      anchorParamPanel(doc, node, paramBox);
      return () => {
        paramNodeRef.current = undefined;
        node.remove();
      };
    }, [doc, paramOpen, paramMatch, profile, paramBox, paramIndex]);

    // The highlighted row follows the list, for the same reason as the
    // catalogue's: a new query makes a new list, so the highlight goes back to
    // the first row rather than pointing at whatever used to be at that index.
    useEffect(() => {
      setParamIndex(undefined);
    }, [paramMatch?.query]);

    // Escape closes the candidate list. It never takes focus, so this listens on
    // the document; the draft is recorded so the next keystroke reopens it.
    useEffect(() => {
      if (doc === undefined || !paramOpen) return;
      const onKey = (event: KeyboardEvent): void => {
        if (event.key === "Escape") setParamClosed(true);
      };
      doc.addEventListener("keydown", onKey);
      return () => doc.removeEventListener("keydown", onKey);
    }, [doc, paramOpen]);

    // The candidate list answers the arrows and the two take keys while it is on
    // screen. Up and Down walk the rows, Right, Enter and Tab take the
    // highlighted one, and Left unwinds one character of the token — the panel is
    // only ever open on a token at the end of the draft, so that is the character
    // the user just typed, and a caret that slid back into the text would be a
    // caret the panel cannot anchor to anyway. Claimed keys are cancelled in the
    // capture phase so the composer does not also move its caret, submit the
    // draft or hand them to a shortcut underneath.
    //
    // Left survives a closed list: dismissing the panel (Escape, a click
    // elsewhere, or the trailing space a completion leaves behind) must not
    // take away the only gesture that walks a token back to a prefix that
    // matches, which is exactly the state a user closes the list to escape.
    useEffect(() => {
      if (doc === undefined || !paramEditing || paramMatch === undefined) return;
      const onKey = (event: KeyboardEvent): void => {
        // A chord is the host's: Shift+Enter opens a newline, Shift+Tab walks
        // focus backward, Meta+Right jumps to the line's end.
        const chord = event.shiftKey || event.metaKey || event.ctrlKey || event.altKey;
        const action = paramKeyAction(
          event.key,
          profile?.params ?? [],
          paramMatch.query,
          event.isComposing,
          paramOpen,
          chord,
        );
        if (action === "pass") return;
        if (action === "move") {
          event.preventDefault();
          event.stopPropagation();
          const count = filterParams(profile?.params ?? [], paramMatch.query).length;
          const direction = event.key === "ArrowUp" ? "up" : "down";
          // Step from the painted row; stepping from unset would treat the
          // first ArrowUp as a move onto row 0.
          setParamIndex(current => catalogSelection(catalogHighlight(current, count), count, direction));
          return;
        }
        const actions = actionsRef.current;
        const captured = actions?.captureInsertion?.();
        // Taking a row and backing out of a character both land as text. A host
        // that cannot insert keeps the key: eating Enter for a completion that
        // never arrives would turn the submit key into a dead one.
        if (actions?.insertText === undefined || captured === undefined) return;
        event.preventDefault();
        event.stopPropagation();
        if (action === "insert") {
          // The row a take key takes is the row the paint marks, and a click and
          // a keypress land through the same revision-checked span.
          const candidates = filterParams(profile?.params ?? [], paramMatch.query);
          const index = catalogHighlight(paramIndex, candidates.length);
          const param = index === undefined ? undefined : candidates[index];
          if (param === undefined) return;
          const span = paramCompletionSpan(draftRef.current, occurrencesRef.current, paramMatch, captured.draftRev);
          if (span === undefined) return;
          actions.insertText(paramCompletionText(param.flag), span);
          return;
        }
        const span = paramBackspaceSpan(draftRef.current, occurrencesRef.current, captured.draftRev);
        // A refused or unmappable delete changes nothing: the key was claimed,
        // but a wrong deletion would be worse than a dead one.
        if (span === undefined) return;
        actions.insertText("", span);
      };
      doc.addEventListener("keydown", onKey, true);
      return () => doc.removeEventListener("keydown", onKey, true);
    }, [doc, paramEditing, paramOpen, paramMatch, profile, paramIndex]);

    // A pointerdown outside the list closes it. Capture phase, because the row's
    // own handler cancels the event's default action and a bubble-phase listener
    // would miss a click that lands on a row.
    //
    // A press inside the composer is not "outside". It is the reader coming back
    // to the draft, and it lands on a paragraph of the editor rather than on the
    // list, which the old test read as looking away: clicking into the draft to
    // keep typing closed the list and remembered that draft as the one not to
    // open on, so the very next gesture was dead. Only a press that leaves the
    // draft entirely counts as dismissal.
    useEffect(() => {
      if (doc === undefined || !paramOpen) return;
      const onDown = (event: Event): void => {
        const node = paramNodeRef.current;
        const target = event.target;
        const landed = target instanceof Node ? target : null;
        const onList = node !== undefined && landed !== null && node.contains(landed);
        if (!pressDismissesList({ onList, inDraft: inComposer(landed) })) return;
        setParamClosed(true);
      };
      doc.addEventListener("pointerdown", onDown, true);
      return () => doc.removeEventListener("pointerdown", onDown, true);
    }, [doc, paramOpen]);

    // Re-anchor the catalogue panel on the caret, for the same reasons as the flag
    // list: every keystroke can move it and a resize can reflow the composer.
    useEffect(() => {
      if (doc === undefined || !catalogOpen) {
        setCatalogBox(undefined);
        return;
      }
      const measure = (): void => setCatalogBox(paramAnchorBox(doc));
      measure();
      return observeComposerGeometry(doc, measure);
    }, [doc, catalogOpen, draft, sessionId]);

    // The highlighted row follows the list. A new query makes a new list, so the
    // highlight goes back to the first row rather than pointing at whatever used
    // to be at that index.
    useEffect(() => {
      setCatalogIndex(undefined);
    }, [catalogMatch?.query]);

    // The catalogue panel. Rebuilt whenever the value or the candidate set
    // changes; the row handlers read the draft and chips through refs, so a
    // rebuild is never required for correctness.
    useEffect(() => {
      if (doc === undefined || !catalogOpen || catalogMatch === undefined) return undefined;
      const entries = filterCatalog(catalogEntries, catalogMatch.query);
      // An empty list is not worth a panel: it would cover the composer to say
      // "nothing matches" when the user can already see that nothing matched.
      if (entries.length === 0) return undefined;
      const node = renderCatalogPanel(doc, {
        name: catalogMatch.name,
        slot: catalogMatch.slot,
        match: catalogMatch,
        entries,
        selected: catalogHighlight(catalogIndex, entries.length) ?? 0,
        getActions: () => actionsRef.current,
        getDraft: () => draftRef.current,
        getOccurrences: () => occurrencesRef.current,
      });
      catalogNodeRef.current = node;
      doc.body.append(node);
      anchorParamPanel(doc, node, catalogBox);
      return () => {
        catalogNodeRef.current = undefined;
        node.remove();
      };
    }, [doc, catalogOpen, catalogMatch, catalogEntries, catalogIndex, catalogBox]);

    // The keyboard belongs to the catalogue panel only while it is open. The
    // arrows and Enter are cancelled so the composer does not also move its caret
    // or submit the draft underneath the list.
    useEffect(() => {
      if (doc === undefined || !catalogOpen) return;
      const onKey = (event: KeyboardEvent): void => {
        // Escape closes it; the draft is recorded so the next keystroke reopens.
        if (event.key === "Escape") {
          setCatalogClosed(true);
          return;
        }
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown" && event.key !== "Enter" && event.key !== "Tab") return;
        // Shift+Tab still moves focus backward. Tab without shift takes the row.
        if (event.key === "Tab" && event.shiftKey) return;
        // A composing Enter is the input method confirming a candidate, not the
        // user choosing a row. A key the panel has no row for is the host's: an
        // unmatched name is an ordinary message, and claiming Enter would lose it.
        const action = catalogKeyAction(event.key, catalogEntries, catalogMatch?.query ?? "", event.isComposing);
        if (action === "pass") return;
        event.preventDefault();
        event.stopPropagation();
        if (action === "insert") {
          const entries = filterCatalog(catalogEntries, catalogMatch?.query ?? "");
          const index = catalogHighlight(catalogIndex, entries.length);
          const entry = index === undefined ? undefined : entries[index];
          if (entry === undefined || catalogMatch === undefined) return;
          const actions = actionsRef.current;
          const captured = actions?.captureInsertion?.();
          if (actions?.insertText === undefined || captured === undefined) return;
          const span = paramCompletionSpan(draftRef.current, occurrencesRef.current, catalogMatch, captured.draftRev);
          if (span === undefined) return;
          actions.insertText(catalogCompletionText(entry.slug), span);
          return;
        }
        const count = filterCatalog(catalogEntries, catalogMatch?.query ?? "").length;
        const direction = event.key === "ArrowUp" ? "up" : "down";
        // Step from the painted row. The stored index starts unset, and stepping
        // from unset would treat the first ArrowUp as a move onto row 0.
        setCatalogIndex(current => catalogSelection(catalogHighlight(current, count), count, direction));
      };
      doc.addEventListener("keydown", onKey, true);
      return () => doc.removeEventListener("keydown", onKey, true);
    }, [doc, catalogOpen, catalogMatch, catalogEntries, catalogIndex]);

    // A pointerdown outside the list closes it, on the same capture-phase rule as
    // the flag list: a row cancels the event's default action, so a bubble-phase
    // listener would miss a click that lands on one.
    useEffect(() => {
      if (doc === undefined || !catalogOpen) return;
      const onDown = (event: Event): void => {
        const node = catalogNodeRef.current;
        const target = event.target;
        const landed = target instanceof Node ? target : null;
        const onList = node !== undefined && landed !== null && node.contains(landed);
        // Same rule as the flag list: a press in the draft is the reader coming
        // back to it, not walking away from the list.
        if (!pressDismissesList({ onList, inDraft: inComposer(landed) })) return;
        setCatalogClosed(true);
      };
      doc.addEventListener("pointerdown", onDown, true);
      return () => doc.removeEventListener("pointerdown", onDown, true);
    }, [doc, catalogOpen]);

    return null;
  };
}

/**
 * Build the ghost node.
 *
 * Created imperatively rather than as JSX so it can be appended to `body` beside
 * the panel: the composer's own box clips its children, and a ghost positioned
 * inside it would be cut off at the editor's edge.
 */
export function renderGhost(doc: Document, box: TokenBox, lines: readonly string[]): HTMLElement {
  const node = doc.createElement("div");
  node.className = "dsh-better-skill-hint";
  node.textContent = lines.join("\n");
  const wraps = box.right + HINT_GAP_PX > viewportWidth(doc) - HINT_MIN_ROOM_PX;
  node.style.left = `${wraps ? box.left : box.right + HINT_GAP_PX}px`;
  node.style.top = `${wraps ? box.bottom + 2 : box.top}px`;
  return node;
}

/** What the panel renders for one hovered skill. */
export interface PanelInput {
  readonly name: string;
  readonly profile: SkillProfileWire | undefined;
  readonly usage: { session: number; workspace?: number } | undefined;
  readonly box: TokenBox | undefined;
  readonly sessionId: string | undefined;
  /** Read at click time, so the panel never holds a stale action surface. */
  readonly getActions: () => InputActionsLike | undefined;
  /** Read at click time, for the same reason. */
  readonly getDraft: () => string;
  readonly onEnter: () => void;
  readonly onLeave: () => void;
}

/**
 * Build the panel node.
 *
 * Every control cancels `pointerdown`: the composer keeps focus, so a click on a
 * parameter inserts at the caret the user left behind instead of at a caret the
 * panel just created by stealing focus.
 */
export function renderPanel(doc: Document, deps: SkillEnhancerDeps, input: PanelInput): HTMLElement {
  const panel = doc.createElement("div");
  panel.className = "dsh-better-skill-panel";
  panel.addEventListener("pointerenter", input.onEnter);
  panel.addEventListener("pointerleave", input.onLeave);

  const title = doc.createElement("div");
  title.className = "dsh-better-skill-panel-title";
  title.textContent = `/${input.name}`;
  panel.append(title);

  // Directly under the name: it is the human answer to "what is this skill", and
  // the metadata block below is reference material.
  const description = input.profile?.description;
  if (description !== undefined && description !== "") {
    const descNode = doc.createElement("div");
    descNode.className = "dsh-better-skill-panel-desc";
    descNode.textContent = description;
    // The clamp keeps the panel readable but hides the tail; the full string stays
    // reachable without widening the panel.
    descNode.title = description;
    panel.append(descNode);
  }

  const metadata = input.profile?.metadata ?? {};
  const metadataKeys = Object.keys(metadata);
  if (metadataKeys.length > 0) {
    const section = doc.createElement("div");
    section.className = "dsh-better-skill-panel-section";
    section.append(labelNode(doc, deps.translate("skill.metadata")));
    for (const key of metadataKeys) {
      const row = doc.createElement("div");
      row.textContent = `${key}: ${metadata[key] ?? ""}`;
      section.append(row);
    }
    panel.append(section);
  }

  const path = input.profile?.path;
  if (path !== undefined && path !== "") {
    panel.append(labelNode(doc, deps.translate("skill.path")));
    const pathNode = doc.createElement("div");
    pathNode.className = "dsh-better-skill-panel-path";
    pathNode.textContent = path;
    panel.append(pathNode);
  }

  if (input.usage !== undefined) {
    const counts = doc.createElement("div");
    counts.className = "dsh-better-skill-panel-counts";
    counts.textContent = `${deps.translate("skill.usage.session")} ${input.usage.session}`;
    if (input.usage.workspace !== undefined) {
      counts.textContent += ` · ${deps.translate("skill.usage.workspace")} ${input.usage.workspace}`;
    }
    panel.append(counts);
  }

  const params = input.profile?.params ?? [];
  // No action surface means no insertion path, and a button that cannot insert is
  // worse than no button: it teaches the user a gesture that does nothing.
  if (params.length > 0 && input.getActions()?.insertText !== undefined) {
    panel.append(labelNode(doc, deps.translate("skill.params")));
    for (const param of params) {
      panel.append(paramButton(doc, deps, input, param.flag, param.detail));
    }
  }

  {
    const margin = 4;
    // Width first: the horizontal clamp and the wrap measurement both depend on it.
    const viewportW = viewportWidth(doc);
    const width = panelWidthFor(description?.length ?? 0, viewportW);
    panel.style.width = `${width}px`;
    if (input.box !== undefined) {
      // Measured from the element itself so the flip above/below uses the real
      // height of this skill's content rather than a worst-case constant.
      const place = panelPlacement(input.box, viewportHeight(doc), panel.offsetHeight, margin);
      panel.style.left = `${clampPanelLeft(place.left, width, viewportW, 12)}px`;
      if (place.anchor === "above") {
        // Anchor the bottom edge to the token's top: `bottom` is resolved against
        // the viewport for a fixed element, so the panel grows upward as the list
        // of parameters gets longer.
        panel.style.bottom = `${viewportHeight(doc) - input.box.top + margin}px`;
        panel.style.top = "";
      } else {
        panel.style.top = `${place.top}px`;
        panel.style.bottom = "";
      }
    }
  }
  return panel;
}

/** One label row. */
function labelNode(doc: Document, text: string): HTMLElement {
  const node = doc.createElement("div");
  node.className = "dsh-better-skill-panel-label";
  node.textContent = text;
  return node;
}

/** One insertable parameter row. */
function paramButton(
  doc: Document,
  deps: SkillEnhancerDeps,
  input: PanelInput,
  flag: string,
  detail: string,
): HTMLElement {
  const button = doc.createElement("button");
  button.type = "button";
  button.className = "dsh-better-skill-panel-param";
  button.title = deps.translate("skill.hint.insert");
  // The composer must keep focus; see the module note.
  button.addEventListener("pointerdown", event => event.preventDefault());

  const flagNode = doc.createElement("span");
  flagNode.className = "dsh-better-skill-panel-param-flag";
  flagNode.textContent = flag;
  button.append(flagNode);

  if (detail !== "") {
    const detailNode = doc.createElement("span");
    detailNode.className = "dsh-better-skill-panel-param-detail";
    detailNode.textContent = detail;
    button.append(detailNode);
  }

  button.addEventListener("click", () => {
    const actions = input.getActions();
    if (actions?.insertText === undefined || actions.captureInsertion === undefined) return;
    const span = actions.captureInsertion();
    // A refused insertion (stale revision) leaves the draft untouched; the next
    // click captures a fresh span, so there is nothing to recover here.
    actions.insertText(paramInsertionText(input.getDraft(), flag), span);
  });
  return button;
}
