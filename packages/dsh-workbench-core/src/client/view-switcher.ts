/**
 * Persistent view switching.
 *
 * The views seam can only open a view while a conversation-header row holds the
 * host's `openView` capability. The host mounts that row from the View More
 * menu, so the binding exists only while the menu is open. A global chord can be
 * pressed with the menu closed, and then the seam honestly answers false even
 * though the conversation tab row is on screen.
 *
 * This module keeps the seam as the primary path and adds two explicit DOM
 * fallbacks, in the order a reader would find them. First click the host-rendered
 * tab whose text equals the view label. Then, when the host has folded that view
 * into its "More views" menu for want of width, open that menu and click the
 * matching entry — a folded View has no tab at all, so the tab search can never
 * reach it. The host owns both surfaces and publishes no other switching service,
 * so the DOM is the only persistent surface left. Matching is exact (never
 * substring) in either place, to keep a fallback from pressing an unrelated
 * control that happens to contain the word.
 */

/** One element the fallback may click; a real `HTMLElement` satisfies it. */
export interface ViewSwitcherElement {
  readonly textContent?: string | null;
  getAttribute?(name: string): string | null;
  /**
   * Whether the element carries an attribute.
   *
   * Optional because the digit switcher is the only caller that cares, and the
   * label matcher predates it. A node without the method is treated as visible.
   */
  hasAttribute?(name: string): boolean;
  click?(): void;
  /**
   * The inline style face the flex row lays out by.
   *
   * Read for `order` only; optional because a plain tab in a test or a host
   * that never ordered its tabs has none, and absence means "DOM order".
   */
  readonly style?: { readonly order?: string };
  /**
   * The node above this one.
   *
   * Read to reach the strip row from the tab list: the host puts its "More
   * views" trigger in that row, beside the list, so the trigger is found
   * structurally rather than by a locale-dependent label.
   */
  readonly parentElement?: ViewSwitcherContainer | null;
  /**
   * Hand one event to this node.
   *
   * The host's overflow trigger is a primitive button that answers a pointer
   * sequence, not a bare `click`: a trigger without this member is treated as
   * unpressable rather than pressed the wrong way.
   */
  dispatchEvent?(event: unknown): boolean;
}

/** A container that can list its tabs; a real `Element` satisfies it. */
export interface ViewSwitcherContainer extends ViewSwitcherElement {
  querySelectorAll?(selector: string): ArrayLike<ViewSwitcherElement>;
}

/** The event constructors a pointer sequence needs, off one window. */
export interface ViewSwitcherWindow {
  readonly PointerEvent?: new (type: string, init: Record<string, unknown>) => unknown;
  readonly MouseEvent?: new (type: string, init: Record<string, unknown>) => unknown;
}

/** The document face the fallback reads; a real `Document` satisfies it. */
export interface ViewSwitcherDocument extends ViewSwitcherContainer {
  querySelector?(selector: string): ViewSwitcherContainer | null;
  /**
   * The window this document belongs to.
   *
   * Read for the pointer-sequence constructors: the trigger has to receive real
   * events of its own realm, so they are built from the document's window rather
   * than from a global this package may not share.
   */
  readonly defaultView?: ViewSwitcherWindow | null;
}

/** The seam slice the switcher drives. */
export interface ViewSwitcherService {
  open(sessionId: string, id: string, focus?: string): boolean;
  showChat(sessionId: string): boolean;
}

/** What one switcher closes over. */
export interface ViewSwitcherOptions {
  readonly service: ViewSwitcherService;
  readonly sessionId: string;
  /** Omitted outside a browser; the switcher then only tries the seam. */
  readonly doc?: ViewSwitcherDocument | undefined;
  /**
   * Called when the DOM fallback lands on the chat tab.
   *
   * The seam path needs no callback: the seam publishes its own successful
   * switch. A tab click is invisible to it, so without this the fallback would
   * hand the keyboard back to nothing.
   */
  readonly onChatShown?: (() => void) | undefined;
  /**
   * Whether the host has this View registered at all.
   *
   * The overflow press defers its entry click to the tick the popover renders
   * on, so the press itself can no longer say whether the entry will be there.
   * This probe answers that ahead of time from the host's own View ledger: a
   * View that is not registered has no entry and no tab, which is a failure the
   * caller should hear about instead of a popover to take back.
   */
  readonly isRegistered?: ((viewId: string) => boolean) | undefined;
}

/** The node-drivable seam the entry and the acceptance probe use. */
export interface ViewSwitcher {
  /** Open one view; true only when a seam binding or a tab click accepted it. */
  open(viewId: string): boolean;
  /** Return to the resident chat view by the same two paths. */
  showChat(): boolean;
}

/** The conversation tab list the host renders, with a broad fallback selector. */
const TAB_SELECTOR = '[data-conversation-tabs] [role="tab"], [role="tab"], button';

/** The host's own marker on the tab row; the strip is the row's whole content. */
const TAB_ROW_SELECTOR = "[data-conversation-tabs]";

/**
 * Tabs only, never a bare button: index switching counts positions, and the
 * overflow menu button living in the same row would shift every digit after it.
 */
const TAB_ONLY_SELECTOR = '[role="tab"]';

/**
 * The marker `dsh-better` puts on a tab the reader hid.
 *
 * Named here rather than imported: the workbench package does not depend on
 * dsh-better, and the marker is a DOM contract, not a code one. A tab carrying
 * it is still in the strip — `display: none` does not remove it — so a count of
 * every `[role="tab"]` would hand `⌘2` to a tab the reader can no longer see.
 */
const HIDDEN_TAB_ATTR = "data-dsh-better-tab-hidden";

/**
 * Whether a tab is one the reader can still see and therefore address.
 */
function tabVisible(tab: ViewSwitcherElement): boolean {
  return tab.hasAttribute?.(HIDDEN_TAB_ATTR) !== true;
}

/**
 * The tab's visual place in the strip.
 *
 * dsh-better's Tab management page stamps each movable button's inline
 * `style.order` (Chat stays unstamped), and the strip is a flex row, so that
 * number — not the DOM order — is where the reader sees the tab. Same
 * named-not-imported discipline as the hidden marker: an inline style is a DOM
 * contract. Unstamped or unparseable reads as 0, which keeps the host's own
 * order and sorts Chat, the permanent first tab, ahead of every stamped one.
 * @param tab - candidate tab.
 * @returns the visual order key.
 */
function tabOrderKey(tab: ViewSwitcherElement): number {
  const raw = tab.style?.order;
  if (raw === undefined || raw === "") return 0;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Labels the host renders for the views this workbench opens.
 *
 * The Chinese and English dictionaries are both listed because the tab text is
 * whatever the active locale paints; the ids are fixed by the feature packages.
 */
const VIEW_LABELS: Readonly<Record<string, readonly string[]>> = {
  "fs-explorer": ["文件", "Files"],
  "git-explorer": ["Git"],
  chat: ["对话", "Chat"],
};

/**
 * Collapse layout whitespace so a tab wrapped in an icon span still matches.
 * @param text - raw text or attribute value.
 * @returns the comparison form; empty for absent content.
 */
function normalize(text: string | null | undefined): string {
  return text === null || text === undefined ? "" : text.trim().replace(/\s+/gu, " ");
}

/**
 * Whether one element carries the exact label.
 * @param element - candidate tab.
 * @param label - one accepted label.
 * @returns true for an exact text, aria-label or title match.
 */
function matchesLabel(element: ViewSwitcherElement, label: string): boolean {
  if (normalize(element.textContent) === label) return true;
  const attribute = (name: string): string => normalize(element.getAttribute?.(name));
  return attribute("aria-label") === label || attribute("title") === label;
}

/**
 * Find the host tab for one label.
 *
 * The conversation tab list is tried first so a same-named control elsewhere in
 * the shell cannot win; the document itself is the fallback for hosts that drop
 * the `data-conversation-tabs` marker.
 * @param doc - document face.
 * @param labels - accepted labels in locale order.
 * @returns the matching element, or undefined.
 */
function findTab(doc: ViewSwitcherDocument, labels: readonly string[]): ViewSwitcherElement | undefined {
  const roots: Array<ViewSwitcherContainer | null | undefined> = [doc.querySelector?.("[data-conversation-tabs]"), doc];
  for (const root of roots) {
    if (root === null || root === undefined) continue;
    const nodes = root.querySelectorAll?.(TAB_SELECTOR);
    if (nodes === undefined) continue;
    for (const node of Array.from(nodes)) {
      if (labels.some(label => matchesLabel(node, label))) return node;
    }
  }
  return undefined;
}

/**
 * Click the first tab whose text is one of the labels.
 * @param doc - document face, or undefined outside a browser.
 * @param labels - accepted labels.
 * @returns true when an element was clicked.
 */
function clickLabels(doc: ViewSwitcherDocument | undefined, labels: readonly string[]): boolean {
  if (doc === undefined) return false;
  const target = findTab(doc, labels);
  if (target === undefined) return false;
  target.click?.();
  return true;
}

/**
 * The trigger of the host's "More views" menu.
 *
 * Found inside the tab row rather than by its label — the accessible name is
 * translated, and the row is the one structure that stays put across locales.
 */
const OVERFLOW_TRIGGER_SELECTOR = 'button[aria-haspopup="menu"]';

/** The popover the trigger opens; a menu, wherever the host portals it. */
const OVERFLOW_MENU_SELECTOR = '[role="menu"]';

/** One View row inside that popover. */
const OVERFLOW_ROW_SELECTOR = '[role="menuitem"]';

/**
 * The event factories to build the sequence from.
 * @param doc - the document face the switch is driven through.
 * @returns the window face, or undefined in a runtime without one.
 */
function pointerEventView(doc: ViewSwitcherDocument): ViewSwitcherWindow | undefined {
  if (doc.defaultView !== undefined && doc.defaultView !== null) return doc.defaultView;
  return typeof window === "undefined" ? undefined : (window as unknown as ViewSwitcherWindow);
}

/**
 * Press one node the way a pointer would.
 *
 * The host's overflow trigger belongs to its primitive button kit, which
 * activates on a pointer sequence rather than on a bare `click`: a synthetic
 * click leaves the popover closed. The whole sequence is replayed in one tick,
 * and the caller reads the result a tick later (see {@link settleOverflowRow})
 * because the kit commits the popover after the press returns. A trigger with no
 * way to take events answers false, and the caller reports the switch as failed
 * instead of pretending.
 * @param element - the trigger.
 * @param doc - the document whose window builds the events.
 * @returns whether the sequence was dispatched.
 */
function pressElement(element: ViewSwitcherElement, doc: ViewSwitcherDocument): boolean {
  const dispatch = element.dispatchEvent;
  if (dispatch === undefined) return false;
  const view = pointerEventView(doc);
  const Mouse = view?.MouseEvent;
  const Pointer = view?.PointerEvent ?? Mouse;
  if (Mouse === undefined) return false;
  const sequence: ReadonlyArray<readonly [string, typeof Mouse | undefined, number]> = [
    ["pointerdown", Pointer, 1],
    ["mousedown", Mouse, 1],
    ["pointerup", Pointer, 0],
    ["mouseup", Mouse, 0],
    ["click", Mouse, 0],
  ];
  for (const [type, Constructor, buttons] of sequence) {
    if (Constructor === undefined) continue;
    dispatch.call(element, new Constructor(type, {
      bubbles: true,
      cancelable: true,
      composed: true,
      view,
      button: 0,
      buttons,
    }));
  }
  return true;
}

/**
 * The popovers currently mounted.
 * @param doc - document face.
 * @returns one container per menu, in document order.
 */
function listMenus(doc: ViewSwitcherDocument): ViewSwitcherContainer[] {
  const nodes = doc.querySelectorAll?.(OVERFLOW_MENU_SELECTOR);
  return nodes === undefined || nodes === null ? [] : Array.from(nodes);
}

/**
 * The popovers this press mounted.
 *
 * Menus that were already on screen are excluded, so another menu elsewhere in
 * the shell can never answer for the one just opened.
 * @param doc - document face.
 * @param before - menus that predate the press.
 * @returns the menus to read rows from.
 */
function openedMenus(doc: ViewSwitcherDocument, before: readonly ViewSwitcherContainer[]): ViewSwitcherContainer[] {
  const menus = listMenus(doc);
  return before.length === 0 ? menus : menus.filter(menu => !before.includes(menu));
}

/**
 * The entry for one label inside the given popovers.
 * @param menus - popovers to read.
 * @param labels - accepted labels in locale order.
 * @returns the matching row, or undefined.
 */
function findOverflowRow(
  menus: readonly ViewSwitcherContainer[],
  labels: readonly string[],
): ViewSwitcherElement | undefined {
  for (const menu of menus) {
    const nodes = menu.querySelectorAll?.(OVERFLOW_ROW_SELECTOR);
    if (nodes === undefined || nodes === null) continue;
    for (const row of Array.from(nodes)) {
      if (labels.some(label => matchesLabel(row, label))) return row;
    }
  }
  return undefined;
}

/**
 * Run one step on the next microtask, or the next task where none exists.
 * @param step - the work.
 */
function defer(step: () => void): void {
  if (typeof queueMicrotask === "function") {
    queueMicrotask(step);
    return;
  }
  setTimeout(step, 0);
}

/** How many deferred reads one press gets before the popover is taken back. */
const OVERFLOW_SETTLE_ATTEMPTS = 2;

/**
 * Click the folded entry once the host has rendered it.
 *
 * The host's overflow menu belongs to its primitive kit, which commits the
 * popover on a later tick than the press: a same-tick read finds nothing even
 * though the press landed. The read is therefore deferred a bounded number of
 * times, and a press that still finds no entry is taken back — leaving a
 * popover the reader did not ask for open over the conversation is worse than
 * the failure.
 * @param doc - document face.
 * @param labels - accepted labels in locale order.
 * @param trigger - the trigger that was pressed.
 * @param before - menus that predate the press.
 */
function settleOverflowRow(
  doc: ViewSwitcherDocument,
  labels: readonly string[],
  trigger: ViewSwitcherElement,
  before: readonly ViewSwitcherContainer[],
): void {
  const attempt = (remaining: number): void => {
    const row = findOverflowRow(openedMenus(doc, before), labels);
    if (row !== undefined) {
      row.click?.();
      return;
    }
    if (remaining > 0) {
      defer(() => attempt(remaining - 1));
      return;
    }
    pressElement(trigger, doc);
  };
  defer(() => attempt(OVERFLOW_SETTLE_ATTEMPTS - 1));
}

/** What one overflow press settled. */
type OverflowOutcome =
  /** An entry was found and clicked in the same tick as the press. */
  | "clicked"
  /** The press landed; the entry is clicked once the host renders it. */
  | "pending"
  /** Nothing could be pressed, or the view has no entry here. */
  | "missing";

/**
 * Open the host's overflow menu and click one folded View entry.
 *
 * The host folds every View the width budget cannot hold into that menu and
 * renders no tab for it, so a tab search alone cannot reach a folded View; the
 * entry is the only handle left.
 * @param doc - document face, or undefined outside a browser.
 * @param labels - accepted labels in locale order.
 * @returns what the press settled and what is still pending.
 */
function pressOverflow(doc: ViewSwitcherDocument | undefined, labels: readonly string[]): OverflowOutcome {
  if (doc === undefined) return "missing";
  const row = doc.querySelector?.(TAB_ROW_SELECTOR)?.parentElement;
  if (row === undefined || row === null) return "missing";
  const triggers = row.querySelectorAll?.(OVERFLOW_TRIGGER_SELECTOR);
  const trigger = triggers === undefined || triggers === null ? undefined : Array.from(triggers)[0];
  if (trigger === undefined) return "missing";
  const alreadyOpen = trigger.getAttribute?.("aria-expanded") === "true";
  const before = alreadyOpen ? [] : listMenus(doc);
  if (!alreadyOpen && !pressElement(trigger, doc)) return "missing";
  const entry = findOverflowRow(openedMenus(doc, before), labels);
  if (entry !== undefined) {
    entry.click?.();
    return "clicked";
  }
  // A popover that was already open was not ours to close, so a miss leaves it.
  if (alreadyOpen) return "missing";
  settleOverflowRow(doc, labels, trigger, before);
  return "pending";
}

/**
 * Collect the host's conversation view tabs in visible order.
 *
 * The row marker is tried first so a same-named control elsewhere in the shell
 * cannot be counted; a document that drops the marker still answers through the
 * scoped selector. Views parked in the "更多会话视图" overflow menu are not in
 * the strip, so they are not counted either. A tab the reader hid stays in the
 * strip but is dropped here, so the digits follow the tabs that are on screen.
 * The survivors are then sorted by their visual place (the inline `order` the
 * strip's flex layout honors), stable on the render order, so the digits name
 * the tab where the reader sees that position — reordered tabs included — and
 * an unstamped strip answers exactly as before.
 * @param doc - document face, or undefined outside a browser.
 * @returns the tabs in visible order; empty when there is no strip.
 */
export function listViewTabs(doc: ViewSwitcherDocument | undefined): ViewSwitcherElement[] {
  if (doc === undefined) return [];
  const row = doc.querySelector?.(TAB_ROW_SELECTOR);
  const scoped = row?.querySelectorAll?.(TAB_ONLY_SELECTOR);
  const tabs = scoped !== undefined && scoped !== null
    ? Array.from(scoped)
    : (() => {
        const loose = doc.querySelectorAll?.(`${TAB_ROW_SELECTOR} ${TAB_ONLY_SELECTOR}`);
        return loose === undefined || loose === null ? [] : Array.from(loose);
      })();
  return tabs.filter(tabVisible).sort((left, right) => tabOrderKey(left) - tabOrderKey(right));
}

/**
 * Switch to one conversation view by its position in the tab strip.
 *
 * Positions are 1-based to match the digit that selects them, and an index past
 * the last tab answers false instead of wrapping: `⌘7` with four tabs open must
 * do nothing rather than land on the third.
 * @param doc - document face, or undefined outside a browser.
 * @param index - 1-based tab position.
 * @returns whether a tab was clicked.
 */
export function switchToViewTab(doc: ViewSwitcherDocument | undefined, index: number): boolean {
  if (!Number.isInteger(index) || index < 1) return false;
  const target = listViewTabs(doc)[index - 1];
  if (target === undefined) return false;
  target.click?.();
  return true;
}

/**
 * Switch to the last visible conversation view.
 *
 * This does not name a position: four tabs and twelve tabs both land on
 * whatever the strip currently renders last. An empty strip answers false.
 * Overflow entries parked in "更多会话视图" are not in the strip, so they are
 * not selectable from here either. Index 0 stays refused by `switchToViewTab`;
 * callers that mean "last" come through this function.
 * @param doc - document face, or undefined outside a browser.
 * @returns whether a tab was clicked.
 */
export function switchToLastViewTab(doc: ViewSwitcherDocument | undefined): boolean {
  const tabs = listViewTabs(doc);
  const target = tabs[tabs.length - 1];
  if (target === undefined) return false;
  target.click?.();
  return true;
}

/**
 * Build the switcher for one session.
 * @param options - seam, session and the optional document face.
 * @returns `open` / `showChat`, each walking its paths until one lands.
 */
export function createViewSwitcher({
  service,
  sessionId,
  doc,
  onChatShown,
  isRegistered,
}: ViewSwitcherOptions): ViewSwitcher {
  return {
    open(viewId) {
      if (service.open(sessionId, viewId, "")) return true;
      const labels = VIEW_LABELS[viewId];
      if (labels === undefined) return false;
      if (clickLabels(doc, labels)) return true;
      // A folded View has no tab, so the tab search answers false and the
      // overflow menu is the only way in. When the ledger knows the View is not
      // registered there is no entry to wait for, so the press is skipped
      // rather than opening a popover that would only have to be taken back.
      if (isRegistered !== undefined && !isRegistered(viewId)) return false;
      return pressOverflow(doc, labels) !== "missing";
    },
    showChat() {
      // The seam announces its own success, so only the fallback reports here;
      // announcing both would deliver the same focus twice.
      if (service.showChat(sessionId)) return true;
      // Chat is the View the host never folds, so the tab search is enough.
      const clicked = clickLabels(doc, VIEW_LABELS.chat ?? []);
      if (clicked) onChatShown?.();
      return clicked;
    },
  };
}
