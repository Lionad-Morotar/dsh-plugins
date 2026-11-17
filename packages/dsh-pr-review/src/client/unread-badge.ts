/**
 * The unread badge on the host's conversation view tab strip.
 *
 * The host's `conversation.view` contribution projects to `{ id, label }` only
 * (asar forensics: dsh-client-ui-conversation's ViewTab contract), so there is
 * no native badge seat. This module addresses the strip the way dsh-better's
 * tab ordering does — the stable `[data-conversation-tabs]` container, its
 * `button[role="tab"]` children, and the label text inside the semantic
 * `tabLabel` span — and appends one absolutely positioned span to the review
 * tab's top-right corner; the package sheet then shifts the box half an em
 * left and down and lifts the count 1.5px inside it. No hashed class name is
 * ever keyed on.
 *
 * The badge is boot-half weight on purpose: the strip is visible before the
 * review view is ever mounted, and the count must already be there. A
 * MutationObserver restamps it when the host rebuilds the strip (a locale
 * revision, a session switch, a width change that moves tabs into More); when
 * the host moves the tab somewhere this module cannot recognize, the badge
 * stays silent rather than mislabelling another tab.
 */

/** The badge's test id; also the stylesheet's hook and the observer's own-write filter. */
export const BADGE_TESTID = "pr-unread-badge";

/** The count span inside the badge; the stylesheet lifts it above the box center. */
export const BADGE_NUM_TESTID = "pr-unread-badge-num";

/** The host's stable strip container (shared seam with dsh-better/workbench). */
const STRIP_SELECTOR = "[data-conversation-tabs]";

/** What the injector needs from its surroundings. */
export interface UnreadBadgeOptions {
  /** The document to watch; defaults to the global one. */
  readonly doc?: Document;
  /** The tab titles this package ships, in every locale it registers. */
  readonly labels: readonly string[];
  /** The current unread count; read on every paint. */
  readonly count: () => number;
}

/** The handle the entry drives. */
export interface UnreadBadge {
  /** Repaint from the current count; call after the store changes. */
  refresh(): void;
  /** Remove the badge and stop watching; idempotent. */
  dispose(): void;
}

/** The label a tab button shows: the semantic span first, the bare text after. */
function buttonLabel(button: Element): string {
  const span = button.querySelector("[class*='tabLabel']");
  return (span?.textContent ?? button.textContent ?? "").trim();
}

/** Find this package's tab button in the strip, or null when the host moved it. */
function findTabButton(doc: Document, labels: readonly string[]): Element | null {
  const strip = doc.querySelector(STRIP_SELECTOR);
  if (strip === null) return null;
  const buttons = strip.querySelectorAll(":scope > button[role='tab']");
  for (const button of buttons) {
    if (labels.includes(buttonLabel(button))) return button;
  }
  return null;
}

/**
 * Whether a batch of mutations could have moved the strip or its buttons.
 *
 * The chat stream mutates the document constantly; a badge that repainted on
 * every token would scan the strip for nothing. Only child-list changes inside
 * the strip, or nodes that carry the strip in or out, are relevant — and the
 * injector's own badge writes are filtered out so a paint does not schedule
 * the next one.
 */
function mutationsTouchStrip(doc: Document, mutations: readonly MutationRecord[]): boolean {
  const strip = doc.querySelector(STRIP_SELECTOR);
  for (const mutation of mutations) {
    const ownWrite = (nodes: NodeList): boolean => {
      for (const node of nodes) {
        if (!(node instanceof Element) || node.getAttribute("data-testid") !== BADGE_TESTID) return false;
      }
      return nodes.length > 0;
    };
    if (strip !== null && (mutation.target === strip || strip.contains(mutation.target))) {
      if (ownWrite(mutation.addedNodes) && ownWrite(mutation.removedNodes)) continue;
      // A wipe that removes the badge along with other nodes still counts.
      if (mutation.addedNodes.length === 0 && ownWrite(mutation.removedNodes)) continue;
      return true;
    }
    for (const nodes of [mutation.addedNodes, mutation.removedNodes]) {
      for (const node of nodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches(STRIP_SELECTOR) || node.querySelector(STRIP_SELECTOR) !== null) return true;
        if (strip !== null && node.contains(strip)) return true;
      }
    }
  }
  return false;
}

/**
 * Create the badge injector for one document.
 *
 * The first paint runs immediately: the strip may already be on screen when
 * the plugin applies. A document without a MutationObserver (a test double)
 * watches nothing; `refresh` still paints by hand.
 * @param options - the document, the tab labels and the count source.
 * @returns the handle.
 */
export function createUnreadBadge(options: UnreadBadgeOptions): UnreadBadge {
  const doc = options.doc ?? (typeof document === "undefined" ? undefined : document);
  let observer: MutationObserver | undefined;
  let disposed = false;

  const paint = (): void => {
    if (doc === undefined || disposed) return;
    const existing = doc.querySelector<HTMLElement>(`[data-testid="${BADGE_TESTID}"]`);
    const count = options.count();
    const button = count > 0 ? findTabButton(doc, options.labels) : null;
    if (button === null || count <= 0) {
      existing?.remove();
      return;
    }
    // The host's tab button is position:relative; a host that ships it static
    // would send the badge to the page corner, so make it the containing block.
    const view = doc.defaultView;
    const position = view?.getComputedStyle(button).position ?? "";
    if (position !== "relative" && position !== "absolute" && position !== "fixed" && position !== "sticky") {
      (button as HTMLElement).style.position = "relative";
    }
    let span: HTMLElement | null = existing !== null && existing.parentElement === button ? existing : null;
    if (span === null) {
      existing?.remove();
      span = doc.createElement("span");
      span.setAttribute("data-testid", BADGE_TESTID);
      // The corner placement is inline so it holds without the stylesheet; the
      // straddle and the reader's offset are paint and ride the package sheet.
      span.style.position = "absolute";
      span.style.top = "0";
      span.style.right = "0";
      button.append(span);
    }
    // The count rides its own span so the sheet can lift the number without
    // moving the box; the badge's textContent stays the count itself.
    let num = span.querySelector<HTMLElement>(`[data-testid="${BADGE_NUM_TESTID}"]`);
    if (num === null) {
      num = doc.createElement("span");
      num.setAttribute("data-testid", BADGE_NUM_TESTID);
      span.append(num);
    }
    const text = String(count);
    if (num.textContent !== text) num.textContent = text;
  };

  paint();

  const Observer = doc?.defaultView?.MutationObserver;
  const root = doc?.documentElement;
  if (doc !== undefined && Observer !== undefined && root !== undefined) {
    observer = new Observer(mutations => {
      if (mutationsTouchStrip(doc, mutations)) paint();
    });
    observer.observe(root, { childList: true, subtree: true });
  }

  return {
    refresh: paint,
    dispose() {
      if (disposed) return;
      disposed = true;
      observer?.disconnect();
      doc?.querySelector(`[data-testid="${BADGE_TESTID}"]`)?.remove();
    },
  };
}
