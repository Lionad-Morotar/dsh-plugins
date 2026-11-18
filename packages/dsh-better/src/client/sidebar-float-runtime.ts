/**
 * The wiring side of the floating right panel: the host's layout service, the
 * frame the mark goes on, and the sheet that turns the panel into a card.
 *
 * Wrapping `layout.openRightbar` is how this feature sees the exact moment the
 * panel asks for room. The host's contract has two independent facts — `track`
 * (the conversation makes room for the panel) and `fullscreen` (the panel covers
 * the frame) — and the floating presentation is the state where the panel is
 * shown with no track. The wrapper only ever changes the first one: a request
 * that would take a column is reported as a request with no column, and the
 * panel keeps its own width, its own controls and its own slide. Closing is
 * passed through untouched; the mark comes off so the hidden panel carries no
 * card chrome while it is off the frame.
 *
 * The original call is always made, after the host accepted whatever it
 * accepted: this wrapper adds a presentation flag, it does not own the panel.
 *
 * The sheet is keyed on a mark on the frame rather than on the panel's own
 * open attribute, because the mark has to be gone the moment the panel closes —
 * the panel stays mounted while it slides out, and a card that outlived its
 * content would read as an empty floating box.
 *
 * The preference is re-read on every open, so the settings page takes effect on
 * the next open without a reload. With the preference off this module is inert:
 * the host's `track` decision reaches the frame unchanged and the window-growth
 * wrapper beside it keeps working exactly as before.
 */

import { closestFrom, hasOpenPopup, isLayerOnScreen, isOutsideFloats, readFloatDismiss } from "./float-dismiss.ts";
import { readSidebarFloat, type SidebarFloatStorage } from "./sidebar-float.ts";

/** The right column: its parent is the frame that owns the grid. */
const RIGHTBAR_COLUMN = "[data-rightbar-col]";

/** A panel that is on screen. The attribute carries the presentation, not the visibility. */
const OPEN_PANEL = "[data-sidebar-right-panel][data-sidebar-right-open]";

/** The frame mark the sheet keys off. */
const FRAME_MARK = "data-better-floatbar";

/** The sheet id, so a reload replaces rather than stacks it. */
const FLOAT_SHEET_ID = "dsh-better-sidebar-float";

/** The panel's collapse control, and the marker the dismissal rule reads. */
const TOGGLE_CONTROL = "[data-sidebar-right-toggle]";
const SURFACE_MARK = "data-dsh-float-surface";
const SURFACE_SELECTOR = "[data-sidebar-right-panel][" + SURFACE_MARK + "]";

/**
 * The floating card.
 *
 * `overflow` on the panel is released first: the panel's own box sits flush
 * against the frame's right edge at its full width (the host owns the slide
 * distance), so the card edge is drawn by its body instead — an inset on the
 * body cannot desynchronise the closed transform from the panel's width. The
 * body is the panel's only child, hence the structural selector.
 *
 * Fullscreen is excluded: that presentation covers the frame on purpose and
 * keeps the host's own geometry.
 */
const FLOAT_SHEET = `
[${FRAME_MARK}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) { overflow: visible; }
[${FRAME_MARK}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) > div:first-child {
  margin: 10px 10px 10px 0;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-base);
  box-shadow: var(--dsw-elevation-prominent);
  overflow: hidden;
}
/* The docking kit draws a 1px left border on the first pane: in the native
   column that edge is the panel's own edge, but inside the card it reads as a
   second frame 10px in. The card already draws that edge. */
[${FRAME_MARK}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-pane][data-dockkit-column='0'] {
  border-left: none;
}
/* A card that shares its rows with the composer stops above it, the same way
   the terminal dock does. The inset is a variable because only the clearance
   pass knows the composer's height, and it belongs to the card, not to the
   panel's column geometry. */
[${FRAME_MARK}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) {
  bottom: var(--dsh-better-float-clear, 0px);
}
`.trim();

/**
 * The private key an installation leaves on the layout instance.
 *
 * A registry symbol rather than a module-local one, for the same reason the
 * window-growth wrapper uses one: the bundle can be evaluated twice by a reload
 * that swaps module tables, and the second copy has to see the first wrapper or
 * it would stack a second one.
 */
const INSTALLED = Symbol.for("dsh-better.sidebar-float");

/** The host layout actions this feature wraps. */
export interface SidebarFloatLayoutFace {
  /** Report the right panel's presentation: normal track, fullscreen overlay, or hidden. */
  openRightbar(track: boolean, fullscreen: boolean): void;
  /** Report the right panel as hidden. */
  closeRightbar(): void;
}

/** The pointer and key facts the dismissal rules read. */
export interface SidebarFloatInputEvent {
  readonly target: EventTarget | null;
  readonly key?: string;
  readonly isComposing?: boolean;
  readonly defaultPrevented?: boolean;
  preventDefault?(): void;
  stopPropagation?(): void;
}

/** One element the feature reads or marks. */
export interface SidebarFloatElementFace {
  getAttribute?(name: string): string | null;
  setAttribute?(name: string, value: string): void;
  removeAttribute?(name: string): void;
  querySelector?(selector: string): SidebarFloatElementFace | null;
  closest?(selector: string): SidebarFloatElementFace | null;
  click?(): void;
  readonly parentElement?: SidebarFloatElementFace | null;
}

/** Anything that can carry the window-level listeners this module needs. */
export interface SidebarFloatEventTarget {
  addEventListener?(type: "pointerdown" | "keydown", listener: (event: SidebarFloatInputEvent) => void, capture?: boolean): void;
  removeEventListener?(type: "pointerdown" | "keydown", listener: (event: SidebarFloatInputEvent) => void, capture?: boolean): void;
}

/** The document surface: the panel, the frame around it, and the sheet's home. */
export interface SidebarFloatDocumentFace extends SidebarFloatEventTarget {
  querySelector(selector: string): SidebarFloatElementFace | null;
  querySelectorAll?(selector: string): ArrayLike<SidebarFloatElementFace>;
  createElement?(tag: string): { id: string; textContent: string | null };
  head?: { appendChild(node: unknown): void };
  getElementById?(id: string): unknown;
  addEventListener?(type: "pointerdown" | "keydown", listener: (event: SidebarFloatInputEvent) => void, capture?: boolean): void;
  removeEventListener?(type: "pointerdown" | "keydown", listener: (event: SidebarFloatInputEvent) => void, capture?: boolean): void;
  /** The window above this document; present on every real document. */
  readonly defaultView?: SidebarFloatEventTarget | null;
}

/** Everything one installation needs; the host supplies these, the tests fake them. */
export interface SidebarFloatDeps {
  readonly layout: SidebarFloatLayoutFace;
  readonly document: SidebarFloatDocumentFace;
  readonly storage: SidebarFloatStorage | undefined;
}

/** What an installation leaves on the layout instance; also the guard against wrapping twice. */
interface SidebarFloatInstallation {
  readonly open: SidebarFloatLayoutFace["openRightbar"];
  readonly close: SidebarFloatLayoutFace["closeRightbar"];
}

/**
 * Install the floating presentation behind one layout service.
 *
 * @param deps - host faces and the preference store.
 * @returns a disposer restoring the two methods and removing the mark.
 */
export function installSidebarFloat(deps: SidebarFloatDeps): () => void {
  const { layout, document: doc, storage } = deps;
  if (installationOf(layout) !== undefined) return () => {};

  const previousOpen = layout.openRightbar;
  const previousClose = layout.closeRightbar;
  let disposed = false;
  const view = doc.defaultView ?? doc;

  /**
   * The dismissal rule.
   *
   * A pointer press outside every floating surface collapses the panel through
   * its own control (`data-sidebar-right-toggle`), not by calling layout: the
   * expanded flag is per-Session state owned by the sidebar package, and its
   * button is the gesture a reader would use. The preference is read at press
   * time, so the settings switch applies to the next click without a reload.
   */
  const onPointerDown = (event: { target: EventTarget | null }): void => {
    // A docked panel is part of the frame: a press in the conversation is the
    // reader using the page, not a gesture against the panel.
    if (!readSidebarFloat(storage).float) return;
    if (!readFloatDismiss(storage).dismissOnOutsideClick) return;
    const panel = findVisibleOpenPanel(doc);
    if (panel === null) return;
    if (closestFrom(event.target, "[data-sidebar-right-expand]")) return;
    if (!isOutsideFloats(event.target)) return;
    toggleForPanel(doc, panel)?.click?.();
  };
  // Window capture, not document: it is the first stop on the way down, so a
  // host that stops the press at its own root still reaches this rule.
  view.addEventListener?.("pointerdown", onPointerDown, true);

  /**
   * Escape, on the same terms as a pointer press outside.
   *
   * Escape belongs to the topmost layer: a menu, a dialog or the settings modal
   * keeps it. Otherwise the panel collapses through its own control, which is
   * the same transition its header button publishes, so nothing about the
   * session changes and nothing is unmounted.
   */
  const onKeyDown = (event: SidebarFloatInputEvent): void => {
    if (event.key !== "Escape") return;
    if (event.defaultPrevented === true || event.isComposing === true) return;
    if (!readSidebarFloat(storage).float) return;
    const panel = findVisibleOpenPanel(doc);
    if (panel === null) return;
    if (hasOpenPopup(doc, panel)) return;
    const toggle = toggleForPanel(doc, panel);
    if (typeof toggle?.click !== "function") return;
    event.preventDefault?.();
    event.stopPropagation?.();
    toggle.click();
  };
  view.addEventListener?.("keydown", onKeyDown, true);

  const openRightbar = (track: boolean, fullscreen: boolean): void => {
    const floating = readSidebarFloat(storage).float;
    previousOpen.call(layout, floating ? false : track, fullscreen);
    if (floating) markFrame(doc, findVisibleOpenPanel(doc) ?? undefined);
    else unmarkFrame(doc);
  };

  const closeRightbar = (): void => {
    previousClose.call(layout);
    unmarkFrame(doc);
  };

  layout.openRightbar = openRightbar;
  layout.closeRightbar = closeRightbar;
  const installation: SidebarFloatInstallation = { open: openRightbar, close: closeRightbar };
  Object.defineProperty(layout, INSTALLED, { value: installation, enumerable: false, configurable: true });

  // A reload that lands while the panel is already open never sees an open call:
  // report the floating presentation once so the panel is not left holding a
  // column until the user closes and reopens it. Reading the presentation off
  // the DOM rather than assuming "normal" keeps a fullscreen panel fullscreen.
  const alreadyOpen = findVisibleOpenPanel(doc);
  if (alreadyOpen !== null && readSidebarFloat(storage).float) {
    openRightbar(false, alreadyOpen.getAttribute?.("data-sidebar-right-panel") === "fullscreen");
  }

  return () => {
    if (disposed) return;
    disposed = true;
    unmarkFrame(doc);
    view.removeEventListener?.("pointerdown", onPointerDown, true);
    view.removeEventListener?.("keydown", onKeyDown, true);
    if (layout.openRightbar === openRightbar) layout.openRightbar = previousOpen;
    if (layout.closeRightbar === closeRightbar) layout.closeRightbar = previousClose;
    if (installationOf(layout)?.open === openRightbar) Reflect.deleteProperty(layout, INSTALLED);
  };
}

/**
 * The host retains expanded panels for background sessions. `open` therefore
 * means "expanded for that session", not "the panel the reader can see".
 */
function findVisibleOpenPanel(doc: SidebarFloatDocumentFace): SidebarFloatElementFace | null {
  const panels = typeof doc.querySelectorAll === "function"
    ? Array.from(doc.querySelectorAll(OPEN_PANEL))
    : [doc.querySelector(OPEN_PANEL)].filter((panel): panel is SidebarFloatElementFace => panel !== null);
  return panels.find(isLayerOnScreen) ?? null;
}

/** The current host nests its control in the session panel; older hosts may not expose a query method. */
function toggleForPanel(doc: SidebarFloatDocumentFace, panel: SidebarFloatElementFace): SidebarFloatElementFace | null {
  return typeof panel.querySelector === "function" ? panel.querySelector(TOGGLE_CONTROL) : doc.querySelector(TOGGLE_CONTROL);
}

/** The install record still on a layout instance, when it is present and well formed. */
function installationOf(layout: SidebarFloatLayoutFace): SidebarFloatInstallation | undefined {
  const value = (layout as SidebarFloatLayoutFace & { readonly [key: symbol]: unknown })[INSTALLED];
  if (typeof value !== "object" || value === null) return undefined;
  const record = value as Partial<SidebarFloatInstallation>;
  if (typeof record.open !== "function" || typeof record.close !== "function") return undefined;
  return record as SidebarFloatInstallation;
}

/** Mark only the visible session's frame and panel; retained sessions stay inert. */
function markFrame(doc: SidebarFloatDocumentFace, panel?: SidebarFloatElementFace): void {
  const column = panel?.closest?.(RIGHTBAR_COLUMN) ?? doc.querySelector(RIGHTBAR_COLUMN);
  const frame = column?.parentElement;
  if (frame === undefined || frame === null) return;
  unmarkFrame(doc);
  installSheet(doc);
  frame.setAttribute?.(FRAME_MARK, "");
  panel?.setAttribute?.(SURFACE_MARK, "");
}

/** Drop every mark; the sheet stays installed for the next open. */
function unmarkFrame(doc: SidebarFloatDocumentFace): void {
  const frames = typeof doc.querySelectorAll === "function"
    ? Array.from(doc.querySelectorAll(`[${FRAME_MARK}]`))
    : [doc.querySelector(`[${FRAME_MARK}]`)].filter((frame): frame is SidebarFloatElementFace => frame !== null);
  if (frames.length > 0) {
    for (const frame of frames) frame.removeAttribute?.(FRAME_MARK);
  } else {
    doc.querySelector(RIGHTBAR_COLUMN)?.parentElement?.removeAttribute?.(FRAME_MARK);
  }

  const panels = typeof doc.querySelectorAll === "function"
    ? Array.from(doc.querySelectorAll(SURFACE_SELECTOR))
    : [doc.querySelector(SURFACE_SELECTOR)].filter((panel): panel is SidebarFloatElementFace => panel !== null);
  for (const panel of panels) panel.removeAttribute?.(SURFACE_MARK);
}

/** Put the sheet in the document once; a second install reuses the same tag. */
function installSheet(doc: SidebarFloatDocumentFace): void {
  if (doc.getElementById?.(FLOAT_SHEET_ID) != null) return;
  const style = doc.createElement?.("style");
  if (style === undefined || doc.head === undefined) return;
  style.id = FLOAT_SHEET_ID;
  style.textContent = FLOAT_SHEET;
  doc.head.appendChild(style);
}
