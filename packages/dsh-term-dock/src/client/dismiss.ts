/**
 * Outside-click dismissal for the floating terminal card.
 *
 * The preference document is shared with `dsh-better`'s floating right panel:
 * the reader thinks of both as one behaviour, and two switches in two settings
 * pages would drift apart. This package never writes the document; it reads it
 * and falls back to "on" when it is absent, so the terminal keeps working with
 * that package uninstalled.
 *
 * The fallback is deliberately the same default rather than "off": a corrupt or
 * missing document must not bring back the modal behaviour the preference exists
 * to remove.
 */

/** The key both floating surfaces read; owned by `dsh-better`'s settings page. */
export const FLOAT_DISMISS_STORAGE_KEY = "dsh.float-dismiss";

/** The document a fresh install follows. */
export const DEFAULT_DISMISS_OUTSIDE = true;

/** Storage surface, narrowed to the one call this module makes. */
export type DismissStorage = {
  getItem(key: string): string | null;
};

/**
 * Read the shared preference.
 * @param storage - the document store, or undefined when the host has none.
 * @returns whether a press outside the card should collapse it.
 */
export function readDismissOutside(storage: DismissStorage | undefined): boolean {
  if (storage === undefined) return DEFAULT_DISMISS_OUTSIDE;
  let raw: string | null;
  try {
    raw = storage.getItem(FLOAT_DISMISS_STORAGE_KEY);
  } catch {
    return DEFAULT_DISMISS_OUTSIDE;
  }
  if (raw === null || raw === "") return DEFAULT_DISMISS_OUTSIDE;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return DEFAULT_DISMISS_OUTSIDE;
    const value = (parsed as Record<string, unknown>).dismissOnOutsideClick;
    return typeof value === "boolean" ? value : DEFAULT_DISMISS_OUTSIDE;
  } catch {
    return DEFAULT_DISMISS_OUTSIDE;
  }
}

/**
 * What counts as "inside" for the dismissal rule.
 *
 * Both floating surfaces carry the marker, so moving from the terminal to the
 * panel is not an outside click; menus, pickers and dialogs are portalled to the
 * body and still belong to whatever opened them. `[data-side]` is the frame's
 * resize handle: it is a sibling of the panel, so dragging the panel's edge must
 * not count as a press on the page behind both floats.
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

/**
 * Layers that own Escape while they are open.
 *
 * A subset of the surfaces above: a tooltip has no dismiss gesture of its own,
 * so Escape should still reach the dock, while a menu or a modal must keep it.
 */
export const POPUP_SELECTOR = [
  '[role="menu"]',
  '[role="listbox"]',
  '[role="dialog"]',
  '[aria-modal="true"]',
  '[data-shortcut-modal]',
  '[data-popup-open="true"]',
].join(",");

/**
 * Whether a press landed outside every floating surface.
 * @param target - the event target.
 * @returns true when the card should collapse.
 */
export function isOutsideFloats(target: EventTarget | null): boolean {
  const node = target as { closest?: unknown } | null;
  if (node === null || typeof node !== "object" || typeof node.closest !== "function") return false;
  return (target as Element).closest(FLOAT_SURFACE_SELECTOR) === null;
}
