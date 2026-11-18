/**
 * The two numbers the reader dials in: the queue's width and the overall
 * comments' height.
 *
 * Both live in one global document each, not per repository or per session:
 * they are properties of the reader's screen and eyes, and a panel that
 * changed shape when the session switched would read as a bug. The terminal
 * dock's height keeps the same discipline for the same reason.
 *
 * A stored number is read as written: a width dragged on a wide panel is not
 * destroyed by reading it on a narrow one, so the clamp belongs to use, not to
 * read. A missing, corrupt or below-floor entry reads as null, which means "no
 * opinion" and leaves the stylesheet's shipped default in charge — the default
 * has to stay reachable for a reader who has never dragged.
 *
 * DOM-free and store-injected, so the rules are tested without a browser.
 */

/** The localStorage subset this module needs; injectable for tests. */
export interface LayoutStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const SPLIT_WIDTH_KEY = "dsh-pr-review.split-width";
export const OVERALL_HEIGHT_KEY = "dsh-pr-review.overall-height";

/** The queue's draggable range, in CSS pixels. */
export const SPLIT_MIN_WIDTH = 200;
export const SPLIT_MAX_WIDTH = 520;

/** The overall area's floor: a title and one card still read at this height. */
export const OVERALL_MIN_HEIGHT = 96;

/**
 * The detail pane keeps at least this much beside a pinned queue: the queue's
 * own fluid floor, so neither column can be dragged into the other's minimum.
 */
export const SPLIT_DETAIL_RESERVE = 280;

/** The review area under the overall comments keeps at least this much. */
export const OVERALL_REVIEW_RESERVE = 200;

/** The overall area never takes more than this share of the viewport. */
export const OVERALL_VIEWPORT_SHARE = 0.6;

/** The grid track the split handle owns; the stylesheet spends the same number. */
export const SPLIT_HANDLE_WIDTH = 14;

/**
 * The detail pane width under which the inner split folds into a band. Must
 * stay in sync with the `@container` breakpoint in `styles-chunk.ts`: the fold
 * is the stylesheet's, the handle's concession to it is this module's.
 */
export const DETAIL_FOLD_WIDTH = 560;

/** Keyboard nudge per arrow press on a focused separator, in CSS pixels. */
export const RESIZE_STEP = 16;

/** Sizes assumed when nothing is laid out (jsdom, a hidden mount). */
export const FALLBACK_PANE_HEIGHT = 600;
export const FALLBACK_VIEWPORT_HEIGHT = 800;

/**
 * localStorage for the layout numbers; null outside a browser or when access
 * throws (a private window may refuse the store entirely).
 * @returns the store, or null when the document offers none.
 */
export function layoutStorage(): LayoutStorage | null {
  if (typeof document === "undefined") return null;
  try {
    return document.defaultView?.localStorage ?? null;
  } catch {
    return null;
  }
}

/**
 * Read one stored pixel count.
 *
 * The value is kept as written above the floor: the ceiling is a property of
 * the panel it is used in, not of the number. Below the floor it was written
 * under different rules, so it reads as absent rather than clamping to an edge
 * the reader never chose.
 * @param storage - the store to read, or null/undefined when unavailable.
 * @param key - the document key.
 * @param floor - the smallest value today's rules accept.
 * @returns the stored pixel count, or null to keep the shipped default.
 */
function readStoredPx(storage: LayoutStorage | null | undefined, key: string, floor: number): number | null {
  if (storage === null || storage === undefined) return null;
  let raw: string | null;
  try {
    raw = storage.getItem(key);
  } catch {
    return null;
  }
  if (raw === null) return null;
  // Number("") and whitespace-only strings parse as 0, safely below the floor.
  const value = Number(raw);
  if (!Number.isFinite(value) || value < floor) return null;
  return Math.round(value);
}

/** Read the persisted queue width; null keeps the fluid grid track. */
export function readSplitWidth(storage: LayoutStorage | null | undefined): number | null {
  return readStoredPx(storage, SPLIT_WIDTH_KEY, SPLIT_MIN_WIDTH);
}

/** Read the persisted overall height; null keeps the stylesheet's share. */
export function readOverallHeight(storage: LayoutStorage | null | undefined): number | null {
  return readStoredPx(storage, OVERALL_HEIGHT_KEY, OVERALL_MIN_HEIGHT);
}

/**
 * The widest the queue may be in a panel of this total width.
 *
 * The detail pane keeps its floor, so a narrow panel cannot be dragged into a
 * sliver of a review surface. An unmeasurable panel (jsdom, a hidden mount)
 * falls back to the static bound rather than refusing the gesture.
 * @param totalWidth - the split's rendered width in CSS pixels.
 * @returns the ceiling, never below the queue's own floor.
 */
export function splitCeiling(totalWidth: number): number {
  if (totalWidth <= 0) return SPLIT_MAX_WIDTH;
  return Math.max(SPLIT_MIN_WIDTH, Math.min(SPLIT_MAX_WIDTH, totalWidth - SPLIT_HANDLE_WIDTH - SPLIT_DETAIL_RESERVE));
}

/**
 * The tallest the overall area may be in a pane of this height.
 *
 * Two ceilings share the axis: the viewport's share (a tall screen must not
 * swallow the review) and the pane's reserve (the meta header and the review
 * split keep their room). The floor wins when the pane can afford nothing.
 * @param paneHeight - the detail pane's rendered height; 0 falls back.
 * @param viewportHeight - the window's height; 0 falls back.
 * @returns the ceiling, never below the area's own floor.
 */
export function overallCeiling(paneHeight: number, viewportHeight: number): number {
  const pane = paneHeight > 0 ? paneHeight : FALLBACK_PANE_HEIGHT;
  const viewport = viewportHeight > 0 ? viewportHeight : FALLBACK_VIEWPORT_HEIGHT;
  return Math.max(OVERALL_MIN_HEIGHT, Math.min(pane - OVERALL_REVIEW_RESERVE, Math.round(viewport * OVERALL_VIEWPORT_SHARE)));
}

/**
 * Pull a desired width onto the range the panel affords right now.
 * @param px - the desired width in CSS pixels.
 * @param ceiling - the panel's current ceiling.
 * @returns the rounded width inside `[SPLIT_MIN_WIDTH, ceiling]`.
 */
export function clampSplitWidth(px: number, ceiling: number): number {
  return Math.round(Math.min(Math.max(px, SPLIT_MIN_WIDTH), Math.max(SPLIT_MIN_WIDTH, ceiling)));
}

/**
 * Pull a desired height onto the range the pane affords right now.
 * @param px - the desired height in CSS pixels.
 * @param ceiling - the pane's current ceiling.
 * @returns the rounded height inside `[OVERALL_MIN_HEIGHT, ceiling]`.
 */
export function clampOverallHeight(px: number, ceiling: number): number {
  return Math.round(Math.min(Math.max(px, OVERALL_MIN_HEIGHT), Math.max(OVERALL_MIN_HEIGHT, ceiling)));
}

/**
 * Persist the queue width at drag rest, inside the static bounds.
 * @returns the stored width, so the view's state matches the store.
 */
export function saveSplitWidth(storage: LayoutStorage | null | undefined, px: number): number {
  const width = Math.round(Math.min(Math.max(px, SPLIT_MIN_WIDTH), SPLIT_MAX_WIDTH));
  if (storage !== null && storage !== undefined) {
    try {
      storage.setItem(SPLIT_WIDTH_KEY, String(width));
    } catch {
      // A refusing store (private mode) leaves the width session-only.
    }
  }
  return width;
}

/**
 * Persist the overall height at drag rest, above the floor. The ceiling is the
 * pane's at use time, so the caller passes the height it actually showed.
 * @returns the stored height, so the view's state matches the store.
 */
export function saveOverallHeight(storage: LayoutStorage | null | undefined, px: number): number {
  const height = Math.round(Math.max(px, OVERALL_MIN_HEIGHT));
  if (storage !== null && storage !== undefined) {
    try {
      storage.setItem(OVERALL_HEIGHT_KEY, String(height));
    } catch {
      // A refusing store leaves the height session-only.
    }
  }
  return height;
}

/**
 * Drop one persisted number; the view returns to the shipped default.
 * @param storage - the store to clear, or null/undefined when unavailable.
 * @param key - the document key.
 */
export function resetStoredPx(storage: LayoutStorage | null | undefined, key: string): void {
  if (storage === null || storage === undefined) return;
  try {
    storage.removeItem(key);
  } catch {
    // A refusing store keeps its entry; nothing further can be done here.
  }
}

/**
 * True when a finished drag landed back on the size it started from, after
 * rounding. The gesture then expresses no new intent: the caller restores the
 * pre-drag value (null keeps the fluid default) and leaves the store untouched.
 */
export function dragReturnedToBase(size: number, base: number): boolean {
  return Math.round(size) === Math.round(base);
}

/** What one keydown on a focused separator asks the size to do. */
export type ResizeAction =
  | { readonly kind: "nudge"; readonly delta: number }
  | { readonly kind: "min" }
  | { readonly kind: "max" }
  | { readonly kind: "reset" };

/**
 * Translate a keypress on a focused separator.
 *
 * On the horizontal axis right widens the queue, matching its visual direction.
 * On the vertical axis the handle sits under the area it sizes, so down grows
 * it and up shrinks it. Home/End park at the bounds; Delete/Backspace reset.
 * Chords carrying a modifier stay with the host: those are accelerators, not
 * adjustments.
 * @param key - the event's `key`.
 * @param modifierHeld - whether any of Alt, Ctrl, Meta or Shift is down.
 * @param axis - the separator's axis.
 * @returns the action, or null when the key is not the separator's.
 */
export function resizeKeyAction(key: string, modifierHeld: boolean, axis: "x" | "y"): ResizeAction | null {
  if (modifierHeld) return null;
  const grow = axis === "x" ? "ArrowRight" : "ArrowDown";
  const shrink = axis === "x" ? "ArrowLeft" : "ArrowUp";
  if (key === grow) return { kind: "nudge", delta: RESIZE_STEP };
  if (key === shrink) return { kind: "nudge", delta: -RESIZE_STEP };
  switch (key) {
    case "Home":
      return { kind: "min" };
    case "End":
      return { kind: "max" };
    case "Backspace":
    case "Delete":
      return { kind: "reset" };
    default:
      return null;
  }
}
