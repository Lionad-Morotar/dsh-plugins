/**
 * The shared "click outside to dismiss" preference for both floating surfaces.
 *
 * Two packages own one floating window each: this one wraps the host's right
 * panel, `dsh-term-dock` draws the terminal card. A reader thinks of them as the
 * same behaviour, so they share one document instead of two switches that drift
 * apart. This package owns the settings row and therefore the writer; the
 * terminal reads the same key and falls back to "on" when it is absent, which is
 * what keeps the terminal usable without this package installed.
 *
 * The key is product-neutral on purpose: naming it after the writer would make
 * the terminal depend on a package it does not otherwise know.
 *
 * A missing, empty, corrupt, or wrongly shaped document resolves to the default
 * rather than to "off": one bad write must not silently bring back the modal
 * behaviour this preference exists to remove.
 */

/** The key both floating surfaces read. */
export const FLOAT_DISMISS_STORAGE_KEY = "dsh.float-dismiss";

/** The document a fresh install reads. Frozen so a caller cannot mutate the shared value. */
export const DEFAULT_FLOAT_DISMISS: Readonly<{ dismissOnOutsideClick: boolean }> = Object.freeze({
  dismissOnOutsideClick: true,
});

/** Whether a floating surface collapses when the reader clicks outside it. */
export interface FloatDismissPreference {
  readonly dismissOnOutsideClick: boolean;
}

/** Storage surface, narrowed to the two calls this module makes. */
export type FloatDismissStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

/**
 * Read the preference.
 * @param storage - the document store, or undefined when the host has none.
 * @returns the preference this click should follow.
 */
export function readFloatDismiss(storage: FloatDismissStorage | undefined): FloatDismissPreference {
  if (storage === undefined) return DEFAULT_FLOAT_DISMISS;
  let raw: string | null;
  try {
    raw = storage.getItem(FLOAT_DISMISS_STORAGE_KEY);
  } catch {
    return DEFAULT_FLOAT_DISMISS;
  }
  if (raw === null || raw === "") return DEFAULT_FLOAT_DISMISS;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return DEFAULT_FLOAT_DISMISS;
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return DEFAULT_FLOAT_DISMISS;
  const value: unknown = (parsed as Record<string, unknown>).dismissOnOutsideClick;
  return typeof value === "boolean" ? { dismissOnOutsideClick: value } : DEFAULT_FLOAT_DISMISS;
}

/** Persist the preference; a storage that throws loses only the memory, not this load's setting. */
export function writeFloatDismiss(storage: FloatDismissStorage | undefined, preference: FloatDismissPreference): void {
  if (storage === undefined) return;
  try {
    storage.setItem(FLOAT_DISMISS_STORAGE_KEY, JSON.stringify({ dismissOnOutsideClick: preference.dismissOnOutsideClick }));
  } catch {
    // See the module note: the setting still holds until reload.
  }
}

/**
 * Whether one pointer target lands outside every floating surface.
 *
 * A click on another float is not "outside": the reader moving from the panel to
 * the terminal is using two windows of the same kind, and dismissing the first
 * would make the pair unusable together. Popups are excluded too, because a menu
 * or a picker rendered into `document.body` still belongs to the surface that
 * opened it.
 * @param target - the event target.
 * @returns true when the surface should collapse.
 */
export function isOutsideFloats(target: EventTarget | null): boolean {
  const node = target as { closest?: unknown } | null;
  // A press with no element target (a synthetic event, a window) is not a
  // reader clicking the page: nothing to dismiss for.
  if (node === null || typeof node !== "object" || typeof node.closest !== "function") return false;
  return !closestFrom(target, FLOAT_SURFACE_SELECTOR);
}

/**
 * Whether a target sits inside something matching `selector`.
 *
 * Structural rather than `instanceof Element` so the same rule runs against a
 * real event and against the small stand-ins the tests use.
 * @param target - the event target.
 * @param selector - the CSS selector to test.
 * @returns true when the target or an ancestor matches.
 */
export function closestFrom(target: EventTarget | null, selector: string): boolean {
  const node = target as { closest?: (value: string) => unknown } | null;
  if (node === null || typeof node !== "object" || typeof node.closest !== "function") return false;
  return node.closest(selector) !== null;
}

/**
 * Everything that owns Escape while it is open.
 *
 * A press of Escape belongs to the topmost layer: the menu the reader just
 * opened, the settings dialog, the command palette. Closing a floating window
 * underneath one of those would take the reading away twice. Tooltips are left
 * out on purpose: they have no dismiss gesture of their own, so Escape should
 * still reach the window.
 */
export const FLOAT_POPUP_SELECTOR = [
  '[role="menu"]',
  '[role="listbox"]',
  '[role="dialog"]',
  '[aria-modal="true"]',
  '[data-shortcut-modal]',
  '[data-popup-open="true"]',
].join(",");

/**
 * Whether another layer is open and therefore owns the next Escape.
 * @param document - the document to look in.
 * @returns true when a popup, menu or modal is on screen.
 */
export function hasOpenPopup(document: { querySelector(selector: string): unknown }): boolean {
  return document.querySelector(FLOAT_POPUP_SELECTOR) !== null;
}

/**
 * Everything that counts as "inside" for the dismissal rule.
 *
 * `[data-dsh-float-surface]` is the marker both packages put on their card roots;
 * the rest are the host's popup layers, and `[data-side]` is the frame's own
 * resize handle. The handle is a sibling of the panel, not a child, so without
 * it a drag on the edge would read as a press in the conversation and collapse
 * the very panel the reader was about to resize.
 */
export const FLOAT_SURFACE_SELECTOR = [
  "[data-dsh-float-surface]",
  "[data-side]",
  '[role="menu"]',
  '[role="listbox"]',
  '[role="dialog"]',
  '[role="tooltip"]',
  '[aria-modal="true"]',
  '[data-popup-open="true"]',
  '[data-shortcut-modal]',
].join(",");
