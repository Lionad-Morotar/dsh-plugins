/**
 * The repository word in front of the session title, and the title's own click.
 *
 * Two things hang off the same seam, which is why they live in one module: the
 * shell's breadcrumb is the only element that knows both the session identity and
 * the title, and the same element is the obvious place to click for a rename.
 * Nothing here inserts a node. The label is a stylesheet pseudo-element reading an
 * attribute (see `session-repo-styles.ts` for why), so the shell's own render is
 * never fought: React may rewrite the crumb's text at any moment and only the text
 * is lost, never the mark.
 *
 * Everything the shell owns is reached through attributes it publishes, and every
 * one of them is read structurally: the header's own corner marker locates the
 * title row, and the current crumb is recognized by the *suffix* of its
 * hashed class name. A shell that renames either degrades to "no prefix, plain
 * title" — the failure mode of this module is that the feature is absent, never
 * that a wrong surface is decorated.
 *
 * @module dsh-better/session-repo-title
 */

import {
  RENAME_TARGET_ATTRIBUTE,
  REPO_LABEL_ATTRIBUTE,
  installSessionRepoStyles,
} from "./session-repo-styles.ts";

export {
  RENAME_TARGET_ATTRIBUTE,
  REPO_LABEL_ATTRIBUTE,
  SESSION_REPO_SHEET,
  SESSION_REPO_STYLE_ID,
  installSessionRepoStyles,
} from "./session-repo-styles.ts";

/**
 * The shell's own marker on the title row's trailing corner.
 *
 * It is the one attribute in the header that is guaranteed to be present for every
 * session (the tab strip below it is conditional, and the leading slot is meant
 * for other plugins), so it anchors both the row and the row's `<nav>`.
 */
const HEADER_CORNER_SELECTOR = "[data-conversation-header-corner]";

/**
 * The current crumb.
 *
 * The shell builds three-part class names (`<module-hash>_<local>`), so the local
 * part survives a re-hash and the substring match is what makes this selector
 * independent of the build: the alternative — matching a fixed class name — would
 * break on any shell rebuild. Ancestor crumbs are `<button>`s and deliberately do
 * not match: clicking one navigates to that session, and stealing that click
 * would be a regression.
 */
const CURRENT_CRUMB_SELECTOR = '[class*="crumbCurrent"]';

/** What the watcher needs from the plugin, all read on demand. */
export interface SessionRepoTitleDeps {
  /** The session the user is looking at, or undefined with no conversation open. */
  readonly sessionId: () => string | undefined;
  /** The label for one session, or undefined while nothing about it is known. */
  readonly repoOf: (sessionId: string) => string | undefined;
  /** The session's raw display title, without any decoration, for the dialog draft. */
  readonly titleOf: (sessionId: string) => string | undefined;
  /**
   * Ask the shell to open its session rename dialog.
   *
   * Resolves to false when this host has no such seam, which is the only outcome
   * the watcher treats as "this click had no effect".
   */
  readonly requestRename: (sessionId: string, displayTitle: string) => Promise<boolean>;
  /**
   * Call back whenever the facts behind the label may have changed.
   *
   * The DOM observer cannot see a Workspace rename or a session's cwd arriving
   * from the host: neither repaints the header. Store subscriptions ride this
   * channel instead, and the watcher re-reads on the next frame.
   * @param listener - to call on every change.
   * @returns the unsubscribe.
   */
  readonly observe?: (listener: () => void) => () => void;
}

/** What is currently marked, so a re-apply can put the marks back exactly once. */
interface Marks {
  readonly nav: Element;
  readonly crumb: Element | null;
}

/**
 * Install the label and the title click on one document.
 *
 * The observer is deliberately page-wide: the header does not exist yet when this
 * runs (the shell mounts it after its first frame), it is replaced on some session
 * switches, and a Workspace rename mutates nothing inside it. Watching the whole
 * tree and re-reading two attributes is cheaper than any of the alternatives, and
 * the pass itself exits on a single attribute comparison when nothing moved.
 * @param doc - document to decorate.
 * @param deps - the plugin's facts and actions.
 * @returns the teardown: observer, listener, sheet and marks all go.
 */
export function installSessionRepoTitles(doc: Document, deps: SessionRepoTitleDeps): () => void {
  const view = doc.defaultView;
  const root: Element | null | undefined = doc.documentElement;

  const removeStyles = installSessionRepoStyles(doc);

  let nav: Element | undefined;
  let marks: Marks | undefined;
  let frame: number | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let disposed = false;

  /** Take both marks back off, remembering nothing. */
  const unmark = (): void => {
    if (marks === undefined) return;
    marks.nav.removeAttribute(REPO_LABEL_ATTRIBUTE);
    marks.crumb?.removeAttribute(RENAME_TARGET_ATTRIBUTE);
    marks = undefined;
  };

  /**
   * The breadcrumb row, re-found only when the cached one left the page.
   *
   * The cache is what keeps a streaming turn from costing two `querySelector`
   * calls per frame: while the row is connected, the row is the row.
   * @returns the `<nav>` element, or undefined before the header exists.
   */
  const findNav = (): Element | undefined => {
    if (nav !== undefined && nav.isConnected) return nav;
    const corner = doc.querySelector(HEADER_CORNER_SELECTOR);
    const titleRow = corner?.parentElement ?? null;
    const found = titleRow?.querySelector("nav") ?? undefined;
    nav = found;
    return found;
  };

  /**
   * Put the current marks on the current session, or take them off.
   *
   * Every pass re-reads the session and its label, because a rename, a Workspace
   * edit and a session switch all arrive as either a mutation or a store tick and
   * telling them apart here would mean a second cache with its own staleness. Two
   * attribute comparisons and one `querySelector` are the whole cost of a pass
   * that has nothing to do, and streaming causes many of those.
   */
  const apply = (): void => {
    if (disposed) return;
    const sessionId = deps.sessionId();
    const label = sessionId === undefined ? undefined : deps.repoOf(sessionId);
    if (label === undefined) {
      unmark();
      return;
    }
    const target = findNav();
    if (target === undefined) {
      unmark();
      return;
    }
    if (target.getAttribute(REPO_LABEL_ATTRIBUTE) !== label) {
      target.setAttribute(REPO_LABEL_ATTRIBUTE, label);
    }
    // A rebuilt header keeps the row element but replaces the crumb, so the two
    // are compared together: same label in another session still needs the mark
    // moved to the new crumb.
    const crumb = target.querySelector(CURRENT_CRUMB_SELECTOR);
    if (marks?.nav !== target || marks.crumb !== crumb) {
      marks?.crumb?.removeAttribute(RENAME_TARGET_ATTRIBUTE);
      crumb?.setAttribute(RENAME_TARGET_ATTRIBUTE, "");
      marks = { nav: target, crumb };
    }
  };

  /** Coalesce everything that happened in one frame into one pass. */
  const schedule = (): void => {
    if (disposed || frame !== undefined || timer !== undefined) return;
    if (view !== null && typeof view.requestAnimationFrame === "function") {
      frame = view.requestAnimationFrame(() => {
        frame = undefined;
        apply();
      });
      return;
    }
    // A document without an animation clock (the package's own jsdom harness when
    // it is driven by hand) still gets one pass per turn of the event loop.
    timer = setTimeout(() => {
      timer = undefined;
      apply();
    }, 16);
  };

  /**
   * The title's click: ask for the rename dialog.
   *
   * Bubble phase on purpose. The current crumb carries no handler today, and if a
   * future shell gives it one, that handler still runs first — this is a second
   * way into the same dialog the row menu opens, not a claim on the element.
   * @param event - the click.
   */
  const onClick = (event: MouseEvent): void => {
    if (disposed || event.defaultPrevented) return;
    // A modified click is the user asking the browser for something (open in a new
    // window, extend a selection), never for a modal.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target as Element | null;
    if (target === null || typeof target.closest !== "function") return;
    const row = target.closest(`[${REPO_LABEL_ATTRIBUTE}]`);
    if (row === null) return;
    const crumb = row.querySelector(`[${RENAME_TARGET_ATTRIBUTE}]`);
    if (crumb === null || !(target === crumb || crumb.contains(target))) return;
    const sessionId = deps.sessionId();
    if (sessionId === undefined) return;
    event.preventDefault();
    // The crumb's text is the shell's own title: the label lives in the sheet, so
    // there is no prefix to strip before seeding the dialog's draft.
    const title = deps.titleOf(sessionId) ?? crumb.textContent ?? "";
    void Promise.resolve(deps.requestRename(sessionId, title)).catch(() => false);
  };

  // Two host shapes are allowed to be absent rather than fatal, because this
  // installer rides the plugin's own `apply`: a throw here would take every other
  // surface in the package down with a feature whose failure mode is a missing
  // word. A document stand-in has no root, and a page without a mutation observer
  // still gets the one pass below plus the store channel.
  let observer: MutationObserver | undefined;
  if (root !== null && root !== undefined && typeof MutationObserver === "function") {
    observer = new MutationObserver(schedule);
    observer.observe(root, { childList: true, characterData: true, subtree: true });
  }
  doc.addEventListener("click", onClick);
  const detachData = deps.observe?.(schedule);

  // The header is normally absent on the first pass; running one anyway is what
  // makes a reload over an already-painted page show the label immediately.
  apply();

  return () => {
    if (disposed) return;
    disposed = true;
    observer?.disconnect();
    doc.removeEventListener("click", onClick);
    detachData?.();
    if (frame !== undefined) {
      if (view !== null && typeof view.cancelAnimationFrame === "function") view.cancelAnimationFrame(frame);
    }
    if (timer !== undefined) clearTimeout(timer);
    frame = undefined;
    timer = undefined;
    unmark();
    nav = undefined;
    removeStyles();
  };
}
