/**
 * Client wiring: one capture-phase keydown listener on the window, and every
 * DOM decision lives here.
 *
 * Capture phase matters twice. It runs before the browser's default action,
 * which is what scrolls the conversation: Chromium treats Home/End inside an
 * editable as "move the caret AND scroll every scrollable ancestor into view",
 * and on the Harness composer the nearest such ancestor is the conversation
 * scrollport. It also runs before dsh-client-ui-chat reading-intent handling,
 * so the stroke never reaches the machinery that attributes a keydown to "the
 * user wants to read instead of following the stream".
 *
 * Caret handling is narrow on purpose: Home/End only claim editable targets
 * without Alt. Navigation chords are separate, explicit modifier families, and
 * the subagent arrows are scoped to the host's open tree panel.
 */
import {
  claimsPageKeys,
  classifyTarget,
  isBody,
  landsInScrollport,
  matchCaretKey,
  matchForgeShortcut,
  matchScrollKey,
  matchSessionShortcut,
  matchSubagentShortcut,
  routePage,
  type CaretKeyEvent,
  type ShortcutPlatform,
} from "./keys.ts";
import { isSubagentHostEvent, type NavigationRuntime } from "./navigation-runtime.ts";
import { moveRichText, moveTextField, type CaretSelection, type TextFieldLike } from "./caret.ts";
import {
  isScrollable,
  pageTarget,
  pickScrollContainer,
  pickSidebarScroller,
  revealDelta,
  textFieldScroll,
  type Rect,
  type ScrollBox,
  type ScrollCandidate,
  type SidebarCandidate,
} from "./reveal.ts";

/** The window events this plugin wires, keyed like the DOM's own event maps. */
interface KeysWindowEventMap {
  keydown: KeyboardEvent;
  keyup: KeyboardEvent;
  blur: Event;
  mousemove: MouseEvent;
}

export interface KeysWindow {
  document: Document;
  getSelection(): CaretSelection | null;
  addEventListener<K extends keyof KeysWindowEventMap>(
    type: K,
    listener: (event: KeysWindowEventMap[K]) => void,
    options?: { capture?: boolean; passive?: boolean },
  ): void;
  removeEventListener<K extends keyof KeysWindowEventMap>(
    type: K,
    listener: (event: KeysWindowEventMap[K]) => void,
    options?: { capture?: boolean },
  ): void;
  dispatchEvent(event: Event): boolean;
  getComputedStyle?(element: Element): { overflowY: string; overflowX: string };
  /**
   * Frame clock. Absent under jsdom and in any engine without it; a page step
   * then lands at once instead of animating.
   */
  requestAnimationFrame?(callback: (time: number) => void): number;
  cancelAnimationFrame?(handle: number): void;
  /** Event constructor; absent where the engine has no keyboard events. */
  KeyboardEvent?: new (type: string, init?: KeyboardEventInit) => KeyboardEvent;
  /** Motion preference; absent wherever the browser cannot answer. */
  matchMedia?(query: string): { matches: boolean };
  performance?: { now(): number };
}

/**
 * How long one page step takes. Short enough to stay out of the reader's way,
 * long enough that the eye can follow the content instead of seeing a cut.
 */
export const PAGE_STEP_MS = 200;

/**
 * How fast a held key keeps travelling after its half page lands.
 *
 * Slow enough to aim with: a quarter of a 960px viewport takes about a second,
 * so releasing lands within a line or two of where the reader meant to stop.
 */
export const PAGE_CRUISE_PX_PER_MS = 0.24;

/** Longest frame gap a cruise pays out in one go; beyond it the page was away. */
const PAGE_CRUISE_MAX_FRAME_MS = 64;

/** Ease-in-out cubic: a page step starts and stops without a jolt. */
export function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

export interface AppDeps {
  /** Host window; defaults to the browser global, injected under jsdom. */
  window?: KeysWindow;
  /** Caret rect oracle for rich text, injected by tests (no layout in jsdom). */
  caretRect?: () => Rect | null;
  /**
   * Scroll containers this plugin must never move.
   *
   * The conversation scrollport is the host's: it owns follow-the-tail,
   * reading-intent attribution and scroll restoration, and moving it is the
   * exact side effect this plugin exists to remove. If the composer sits
   * outside the viewport the user is not typing in it, so the caret never needs
   * that container to reveal it.
   */
  excludeSelector?: string;
  /** The transcript scrollport a page key scrolls; defaults to the host's. */
  scrollportSelector?: string;
  /**
   * Viewport hit-test for the pointer branch, injected by tests because jsdom
   * never implemented document.elementFromPoint. Defaults to the real one.
   */
  pointerElementAt?: (x: number, y: number) => Element | null;
  /** Navigation actions shared by the raw web fallback and host commands. */
  navigation?: NavigationRuntime;
  /** Platform used by the local fallback matcher. */
  platform?: ShortcutPlatform;
}

const DEFAULT_EXCLUDE_SELECTOR = "[data-conversation-scroll]";

/**
 * The transcript scrollport, which owns the keys this plugin repurposes.
 *
 * Separate from {@link AppDeps.excludeSelector} even though the default value
 * is the same selector, because the two mean different things: exclusion says
 * "never move this container", while this says "this is the container a page
 * key is about".
 */
const DEFAULT_SCROLLPORT_SELECTOR = "[data-conversation-scroll]";

/**
 * A row of the session list, the only stable mark the host gives that surface.
 *
 * The list's own scroller is a `role="tree"` whose class name carries a build
 * hash and whose accessible name follows the locale, so neither is safe to
 * select on. The browser's own rows (workspace, session, empty, overflow) carry
 * `data-row-key`; a search replaces that tree with one whose rows are bare
 * `treeitem`s inside the same scroller. The scroller is that row's tree, or the
 * first scrollbar above it when the tree itself does not scroll.
 */
const SIDEBAR_ROW_SELECTOR = "[data-row-key], [role=tree] > [role=treeitem]";

/**
 * The attribute a surface sets when its own keymap owns PageUp/PageDown.
 *
 * The value names the contract: `own` claims the whole family (the terminal
 * forwards every stroke to the program it runs), `bare` claims only the
 * modifier-less stroke (a list pane whose row cursor refuses chords — Shift
 * names the session list, Ctrl/Meta follow the pointer). The vocabulary lives
 * in {@link claimsPageKeys}; this constant only finds the declaring ancestor.
 */
const PAGE_KEYS_SELECTOR = "[data-page-keys]";
const SUBAGENT_PANEL_SELECTOR = "[data-subagent-panel]";
const NAVIGATION_MODAL_SELECTOR = '[data-shortcut-modal], [role="dialog"][aria-modal="true"]';

function hasBlockingNavigationModal(document: Document): boolean {
  return [...document.querySelectorAll(NAVIGATION_MODAL_SELECTOR)].some(
    element => !element.matches(SUBAGENT_PANEL_SELECTOR),
  );
}

export interface KeysApp {
  /** Mount the window listener. Returns the symmetric teardown. */
  apply(): () => void;
}

/**
 * Move the caret and put it back on screen.
 *
 * The default action is cancelled for every stroke this plugin claims,
 * including the "caret is already on the boundary" case: that second Home
 * would otherwise still scroll the conversation even though the caret cannot
 * move, which is the exact bug being fixed. Because cancelling also suppresses
 * the browser's scroll-into-view, the reveal below replaces it.
 */
export function createApp(deps: AppDeps = {}): KeysApp {
  const win = deps.window ?? (globalThis as unknown as KeysWindow);
  const excludeSelector = deps.excludeSelector ?? DEFAULT_EXCLUDE_SELECTOR;
  const scrollportSelector = deps.scrollportSelector ?? DEFAULT_SCROLLPORT_SELECTOR;
  const pointerElementAt = deps.pointerElementAt ?? ((x: number, y: number) => win.document.elementFromPoint(x, y) ?? null);
  const platform = deps.platform ?? "macos";
  const navigation = deps.navigation;

  // Where the pointer was last seen, viewport coordinates. mousemove only ever
  // writes these two numbers — no layout reads on a hot path — and the initial
  // off-screen value makes the first hit test miss, which falls the key back
  // to the transcript exactly as if the pointer had never entered the window.
  const lastPointer = { x: -1, y: -1 };

  /**
   * One held page key on one container: its half-page step, then a slow cruise
   * until the key comes up. A container holds one at a time, and a different
   * key or a fresh press takes over from wherever the last one reached.
   */
  interface PageRun {
    cancelled: boolean;
    /** The step has landed; the box now creeps while the key stays down. */
    phase: "step" | "cruise";
    /** The key came up before the step landed, so nothing may follow it. */
    released: boolean;
    direction: -1 | 1;
  }

  /** Iterable on purpose: releasing a key has to reach every box it started. */
  const runs = new Map<HTMLElement, PageRun>();

  /** Set while the plugin is raising its own intent event into the scrollport. */
  let announcing = false;

  /** Abandon the run on this container, if any. */
  function stopPageStep(box: HTMLElement): void {
    const run = runs.get(box);
    if (run === undefined) return;
    run.cancelled = true;
    runs.delete(box);
  }

  /**
   * Tell the conversation's scrollport that the reader is paging it.
   *
   * The host keeps two mechanisms that hold the scroll position: following the
   * tail (a native smooth scroll that keeps writing its own target) and
   * preserving the anchor row while older history commits (it measures a row,
   * lets the content grow, then writes that row back). Both are switched off by
   * one thing only — a reading intent on the scrollport itself: the host
   * listens, in the capture phase, for `wheel`, `touchstart`, `pointerdown`,
   * `keydown` and `beforematch`.
   *
   * A page key reaches neither listener. Strokes are reported at the focused
   * element, and when nothing focused sits inside the transcript the event
   * never travels through the scrollport at all; when the composer does sit
   * inside it, the host skips keys aimed at `[data-composer-seat]` on purpose.
   * So the host goes on holding the position and writes it back over the step,
   * which reads as a dead key — or, with the step animated, as a page that
   * scrolls and then returns. The reader's own observation matches: paging
   * starts working after clicking the transcript, because that click is the
   * `pointerdown` the host was waiting for.
   *
   * Re-raising the stroke on the scrollport restores exactly that signal, and
   * nothing else: the event does not bubble, so no global shortcut handler
   * sees a key the reader did not press twice.
   */
  function announceReaderIntent(box: HTMLElement, direction: -1 | 1): void {
    const Keyboard = win.KeyboardEvent;
    if (Keyboard === undefined) return;
    announcing = true;
    try {
      box.dispatchEvent(
        new Keyboard("keydown", { key: direction === -1 ? "PageUp" : "PageDown", bubbles: false, cancelable: true }),
      );
    } finally {
      announcing = false;
    }
  }

  /**
   * Handle a page key coming up.
   *
   * A cruise ends on the spot: that is the whole point of it, travel far and
   * let go where you mean to stop. A step already under way is left to finish,
   * because that press was meant, but it is marked so nothing follows it —
   * otherwise a quick tap would finish its half page and then keep creeping
   * with no key held.
   */
  function releaseKey(direction: -1 | 1): void {
    for (const [box, run] of runs) {
      if (run.direction !== direction) continue;
      if (run.phase === "step") {
        run.released = true;
        continue;
      }
      run.cancelled = true;
      runs.delete(box);
    }
  }

  function richCaretRect(): Rect | null {
    if (deps.caretRect !== undefined) return deps.caretRect();
    const selection = win.document.getSelection?.() ?? null;
    if (selection === null || selection.rangeCount === 0) return null;
    const range = selection.getRangeAt(0).cloneRange();
    // A collapsed range has no box of its own, so it is widened by a pixel and
    // read: the resulting rect is the caret's own line box.
    const collapsed = range.collapsed;
    if (collapsed) {
      range.setEnd(range.endContainer, Math.min(range.endOffset + 1, range.endContainer.textContent?.length ?? 0));
      const rect = range.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return null;
      return rect;
    }
    return range.getBoundingClientRect();
  }

  function scrollableAncestors(from: Element | null): HTMLElement[] {
    const found: HTMLElement[] = [];
    let node = from;
    while (node !== null) {
      if (node.parentElement !== null && node.matches(excludeSelector)) break;
      const style = win.getComputedStyle?.(node);
      const scrolls = style === undefined || style.overflowY === "auto" || style.overflowY === "scroll" || style.overflowX === "auto" || style.overflowX === "scroll";
      if (scrolls) {
        const box = node as HTMLElement;
        const dimensions: ScrollBox = {
          top: box.getBoundingClientRect().top,
          bottom: box.getBoundingClientRect().bottom,
          left: box.getBoundingClientRect().left,
          right: box.getBoundingClientRect().right,
          scrollTop: box.scrollTop,
          scrollHeight: box.scrollHeight,
          clientHeight: box.clientHeight,
          scrollLeft: box.scrollLeft,
          scrollWidth: box.scrollWidth,
          clientWidth: box.clientWidth,
        };
        if (isScrollable(dimensions)) found.push(box);
      }
      node = node.parentElement;
    }
    return found;
  }

  /**
   * The first scrollable container in the chain starting at `start`, or null.
   *
   * Every DOM read (computed overflow, scroll metrics) stays in this layer;
   * the choice itself is the pure {@link pickScrollContainer}, so the
   * selection policy is testable without a layout engine. The chain is walked
   * on every page stroke, so both callers share this one implementation.
   */
  function nearestScrollable(start: Element | null): HTMLElement | null {
    if (start === null) return null;
    const candidates: ScrollCandidate[] = [];
    const nodes: Element[] = [];
    let node: Element | null = start;
    while (node !== null) {
      // A window without getComputedStyle reports no overflow at all; reading
      // that as scrollable leaves the decision to the metrics, the same
      // contract the caret reveal uses.
      const style = win.getComputedStyle?.(node);
      const box = node as HTMLElement;
      candidates.push({
        overflowY: style === undefined ? "auto" : style.overflowY,
        overflowX: style === undefined ? "auto" : style.overflowX,
        scrollHeight: box.scrollHeight,
        clientHeight: box.clientHeight,
        scrollWidth: box.scrollWidth,
        clientWidth: box.clientWidth,
      });
      nodes.push(node);
      node = node.parentElement;
    }
    const picked = pickScrollContainer(candidates);
    return picked === null ? null : (nodes[picked] as HTMLElement);
  }

  /**
   * Whether the stroke landed on a session-list row rather than inside the
   * transcript.
   *
   * A row is a place the keyboard can be: the host makes rows focusable, and a
   * reader who clicked one expects the page keys to walk that list. Rows inside
   * the transcript's own trees (the JSON viewer) are not the session list, so
   * they are excluded the same way {@link sidebarAnchor} excludes them.
   */
  function landsInSidebarRow(target: EventTarget | null): boolean {
    const element = target as Element | null;
    if (element === null || typeof element !== "object" || typeof element.closest !== "function") return false;
    const row = element.closest(SIDEBAR_ROW_SELECTOR);
    return row !== null && row.closest(scrollportSelector) === null;
  }

  /**
   * The container a pointer-driven page step should move, or null when
   * nothing scrollable sits under the pointer.
   */
  function scrollableUnderPointer(): HTMLElement | null {
    return nearestScrollable(pointerElementAt(lastPointer.x, lastPointer.y));
  }

  /** The first session-list row that is not part of the transcript. */
  function sidebarAnchor(): Element | null {
    for (const candidate of win.document.querySelectorAll(SIDEBAR_ROW_SELECTOR)) {
      if (candidate.closest(scrollportSelector) !== null) continue;
      return candidate;
    }
    return null;
  }

  /**
   * The session list's scroller, or null when the sidebar is not mounted.
   *
   * Resolved from a row rather than a selector: the host gives the scroller no
   * data attribute, and the search-results tree shares `role="tree"` with the
   * list while being nested inside the same scroller. The first row anchors the
   * walk; which link of that walk actually scrolls is {@link pickSidebarScroller}.
   *
   * Rows inside the transcript are skipped. The host's JSON viewer is also a
   * `role="tree"` of `treeitem`s, and it lives in the conversation, so without
   * this filter a collapsed sidebar would page that viewer.
   */
  function sidebarScroller(): HTMLElement | null {
    const row = sidebarAnchor();
    if (row === null) return null;
    const candidates: SidebarCandidate[] = [];
    const nodes: Element[] = [];
    let node: Element | null = row;
    while (node !== null) {
      const style = win.getComputedStyle?.(node);
      const box = node as HTMLElement;
      candidates.push({
        tree: node.getAttribute("role") === "tree",
        overflowY: style === undefined ? "auto" : style.overflowY,
        scrollHeight: box.scrollHeight,
        clientHeight: box.clientHeight,
      });
      nodes.push(node);
      node = node.parentElement;
    }
    const picked = pickSidebarScroller(candidates);
    return picked === null ? null : (nodes[picked] as HTMLElement);
  }

  function revealRichText(target: Element): void {
    const rect = richCaretRect();
    if (rect === null) return;
    for (const box of scrollableAncestors(target)) {
      const bounds = box.getBoundingClientRect();
      const delta = revealDelta(
        {
          top: bounds.top,
          bottom: bounds.bottom,
          left: bounds.left,
          right: bounds.right,
          scrollTop: box.scrollTop,
          scrollHeight: box.scrollHeight,
          clientHeight: box.clientHeight,
          scrollLeft: box.scrollLeft,
          scrollWidth: box.scrollWidth,
          clientWidth: box.clientWidth,
        },
        rect,
      );
      if (delta.top !== undefined) box.scrollTop = delta.top;
      if (delta.left !== undefined) box.scrollLeft = delta.left;
    }
  }

  function revealTextField(field: TextFieldLike & HTMLElement, value: string): void {
    const style = win.getComputedStyle?.(field);
    const lineHeight = style === undefined ? 0 : Number.parseFloat((style as unknown as { lineHeight: string }).lineHeight);
    const delta = textFieldScroll(
      {
        scrollTop: field.scrollTop,
        scrollHeight: field.scrollHeight,
        clientHeight: field.clientHeight,
        scrollLeft: field.scrollLeft,
        scrollWidth: field.scrollWidth,
        clientWidth: field.clientWidth,
        lineHeight: Number.isFinite(lineHeight) ? lineHeight : 0,
        paddingTop: Number.parseFloat((style as unknown as { paddingTop?: string } | undefined)?.paddingTop ?? "0") || 0,
      },
      value,
      field.selectionEnd,
    );
    if (delta.top !== undefined) field.scrollTop = delta.top;
    if (delta.left !== undefined) field.scrollLeft = delta.left;
  }

  /**
   * Scroll one page step inside any container.
   *
   * Half a viewport, not a full one: a full page leaves no shared row between
   * before and after, so the reader loses their anchor and has to re-find the
   * line they were on. Half a page always keeps half the previous content in
   * view, which is what makes paging readable at speed.
   *
   * The destination is computed and clamped here rather than handed to
   * `scrollBy`, so a no-op at either end never emits a scroll event the host
   * would attribute to a reading intent.
   *
   * The step animates over {@link PAGE_STEP_MS} with an ease-in-out curve, so
   * the reader can follow the content instead of seeing a cut.
   *
   * Holding the key is one gesture, not a stream of them: the operating system
   * repeats the keydown while it is down, and treating each repeat as a press
   * is what made a held PageUp stutter — half a page, a crawl, then another
   * half page on release. A repeat therefore only confirms the key is down; it
   * never restarts the step. Once the step lands, a held key cruises at
   * {@link PAGE_CRUISE_PX_PER_MS} until released, which is what lets the reader
   * travel far and then stop exactly where they want.
   */
  function pageContainer(box: HTMLElement, direction: -1 | 1, fraction: number, repeat = false): void {
    if (repeat && [...runs.values()].some((run) => !run.cancelled && run.direction === direction)) {
      // An operating-system repeat, not a new press: a run already owns this
      // key. Swallowing it is what stops a held key from restarting the step
      // dozens of times a second — including when the pointer drifted to
      // another container mid-hold, which must not start a second step there.
      return;
    }
    if (box.matches(scrollportSelector)) announceReaderIntent(box, direction);
    const start = box.scrollTop;
    const landing = pageTarget(
      { scrollTop: start, scrollHeight: box.scrollHeight, clientHeight: box.clientHeight },
      direction,
      fraction,
    );
    if (!landing.moved) return;
    // Stop any animation already running on this box before writing. Following
    // the tail is a native smooth scroll, and while one is in flight the host
    // keeps writing its own target back over anything else, so a step written
    // here is dragged to the floor and the key reads as dead. An instant scroll
    // to the current position ends the animation without moving anything.
    stopPageStep(box);
    box.scrollTo?.({ top: box.scrollTop, left: box.scrollLeft, behavior: "instant" });
    const run: PageRun = { cancelled: false, phase: "step", released: false, direction };
    runs.set(box, run);
    const target = landing.top;
    const raf = win.requestAnimationFrame;
    const reduced = win.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;
    if (raf === undefined || reduced) {
      box.scrollTop = target;
      // No frames to cruise on, so the run only stands guard: it swallows the
      // key's own repeats until the key comes up.
      run.phase = "cruise";
      return;
    }
    // Narrowed once here: the branches below are closures, and an optional
    // member read does not stay narrowed across them.
    const schedule = raf;
    const clock = (): number => win.performance?.now?.() ?? Date.now();
    const from = box.scrollTop;
    const began = clock();
    // Each frame moves by the difference from the last one, never to an
    // absolute target. Loading older history shifts the whole coordinate space
    // under the animation; a relative step rides that shift instead of undoing
    // it, so the reader keeps both the eased motion and the freshly prepended
    // history.
    let travelled = 0;
    const frame = (): void => {
      if (run.cancelled || !box.isConnected) return;
      const progress = Math.min(1, (clock() - began) / PAGE_STEP_MS);
      const wanted = (target - from) * easeInOut(progress);
      const step = wanted - travelled;
      travelled = wanted;
      if (step !== 0) {
        const floor = box.scrollHeight - box.clientHeight;
        box.scrollTop = Math.max(0, Math.min(floor, box.scrollTop + step));
      }
      if (progress >= 1) {
        if (run.released) {
          runs.delete(box);
          return;
        }
        // Still held: creep from the landing instead of stopping dead.
        run.phase = "cruise";
        cruise();
        return;
      }
      schedule(frame);
    };
    schedule(frame);

    /** Travel slowly while the key stays down, and stop the instant it lifts. */
    function cruise(): void {
      let last = clock();
      const creep = (): void => {
        if (run.cancelled || !box.isConnected) return;
        const now = clock();
        // A frame gap this long means the page was hidden or busy; creep one
        // normal frame's worth rather than jumping.
        const elapsed = Math.min(now - last, PAGE_CRUISE_MAX_FRAME_MS);
        last = now;
        const floor = Math.max(0, box.scrollHeight - box.clientHeight);
        const next = Math.max(0, Math.min(floor, box.scrollTop + direction * PAGE_CRUISE_PX_PER_MS * elapsed));
        if (next !== box.scrollTop) box.scrollTop = next;
        if (next === 0 || next === floor) {
          // The end of the content is a natural stop; nothing left to travel.
          runs.delete(box);
          return;
        }
        schedule(creep);
      };
      schedule(creep);
    }

  }

  /**
   * Resolve the stroke's scrollport — the composer's own first, else the page's.
   *
   * `target` is an event target, not an element: a stroke reported at
   * `document` (the no-focus reading state) has no `closest` at all.
   */
  function pageTranscript(target: EventTarget | null, direction: -1 | 1, fraction: number, repeat = false): void {
    const element = target as Element | null;
    const anchor =
      element !== null && typeof element === "object" && typeof element.closest === "function" ? element : null;
    const box = (anchor?.closest(scrollportSelector) ?? win.document.querySelector(scrollportSelector)) as HTMLElement | null;
    if (box === null) return;
    pageContainer(box, direction, fraction, repeat);
  }

  return {
    apply(): () => void {
      const onKeyDown = (event: KeyboardEvent): void => {
        // Our own reading-intent event, raised on the scrollport and caught by
        // this same capture listener on its way down.
        if (announcing || isSubagentHostEvent(event)) return;
        const like: CaretKeyEvent = {
          key: event.key,
          code: event.code,
          altKey: event.altKey,
          ctrlKey: event.ctrlKey,
          metaKey: event.metaKey,
          shiftKey: event.shiftKey,
          isComposing: event.isComposing,
        };

        // Esc belongs to the host panel. Cancel only our delayed reopen so an
        // intentional dismissal cannot be undone by a pending session switch.
        if (event.key === "Escape") navigation?.cancelSubagentReopen();

        // Navigation and the change-request toggle are a small local fallback for
        // Web and for hosts that do not expose the native shortcut service. On
        // Desktop the native command runs before this listener and marks the
        // event handled, so this branch cannot double-open or double-switch.
        if (!event.defaultPrevented && navigation !== undefined && !hasBlockingNavigationModal(win.document)) {
          // A held chord must not flap the panel: hosts skip repeats too.
          if (matchForgeShortcut(like, platform) !== null) {
            event.preventDefault();
            event.stopPropagation();
            if (!event.repeat) navigation.toggleForgePanel();
            return;
          }
          const panelOpen = navigation.isSubagentPanelOpen();
          if (
            panelOpen
            && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey
            && event.key === "ArrowLeft"
          ) {
            const returned = navigation.goParent(false);
            if (returned) {
              event.preventDefault();
              event.stopPropagation();
              return;
            }
          }
          if (
            panelOpen
            && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey
            && (event.key === "ArrowUp" || event.key === "ArrowDown")
          ) {
            const moved = navigation.moveSubagent(event.key === "ArrowUp" ? "previous" : "next");
            if (moved) {
              event.preventDefault();
              event.stopPropagation();
              return;
            }
          }
          if (!panelOpen && !event.repeat) {
            const sessionAction = matchSessionShortcut(like, platform);
            if (sessionAction !== null) {
              event.preventDefault();
              event.stopPropagation();
              navigation.navigateSession(sessionAction.direction, sessionAction.crossWorkspace);
              return;
            }
          }
          const subagentAction = matchSubagentShortcut(like);
          if (subagentAction !== null) {
            event.preventDefault();
            event.stopPropagation();
            if (subagentAction.action === "open") navigation.openSubagentPanel();
            else navigation.goParent(subagentAction.action === "root");
            return;
          }
        }

        // The key match runs before any DOM probe: matchScrollKey is a pure
        // map lookup, and the no-focus reading state sees every keydown
        // (arrows, letters, Escape), so running the pointer chain per stroke
        // would pay an elementFromPoint plus a layout read for keys this
        // plugin never claims.
        const scroll = matchScrollKey(like, true);
        const focusTarget = classifyTarget(event.target);
        // A surface that owns the page keys keeps them untouched. Checked before
        // any routing so neither the pointer chain nor the transcript fallback
        // can claim a stroke the surface is about to handle. The claim is read
        // with the stroke's modifiers: a bare-claiming list keeps only the
        // modifier-less stroke, so the Shift chord (the session list) and the
        // Ctrl/Meta page strokes still route globally when focus sits in it.
        if (
          scroll !== null
          && claimsPageKeys(event.target, {
            alt: like.altKey,
            ctrl: like.ctrlKey,
            meta: like.metaKey,
            shift: like.shiftKey,
          })
        ) return;
        if (scroll !== null && scroll.target === "sidebar") {
          // Shift names the session list outright, so none of the three
          // levels below run: a focused composer, the pointer and the
          // transcript fallback must not steal a stroke the user aimed at
          // the sidebar. With no list mounted the stroke is still swallowed,
          // because letting it through would page whatever the pointer sits
          // on — the opposite of what Shift asks for.
          event.preventDefault();
          // A stroke aimed at the session list must not also move the caret of
          // whatever holds focus.
          if (focusTarget !== "none") event.stopPropagation();
          const box = sidebarScroller();
          if (box !== null) pageContainer(box, scroll.direction, scroll.fraction, event.repeat);
          return;
        }
        if (scroll !== null && focusTarget === "none" && landsInSidebarRow(event.target)) {
          // The keyboard is inside the session list itself: page that list,
          // wherever the pointer happens to rest. Shift already names this
          // surface outright; here the focused row names it.
          event.preventDefault();
          const box = sidebarScroller();
          if (box !== null) pageContainer(box, scroll.direction, scroll.fraction, event.repeat);
          return;
        }
        if (scroll !== null) {
          // Where a page step lands is {@link routePage}'s decision; this
          // layer only turns that decision into DOM reads and writes.
          //
          // The pointer is described first, and it leads. Paging follows the
          // surface the reader is looking at, including while a search box,
          // a find field or the composer holds focus: ranking the focus
          // target first is what left the file workbench's preview dead,
          // because the stroke was spent on a transcript that was not even
          // on screen.
          const editableFocused = focusTarget !== "none";
          const focusElement = editableFocused ? (event.target as Element) : null;
          const pointerBox = scrollableUnderPointer();
          const inTranscript = focusElement !== null && focusElement.closest(scrollportSelector) !== null;
          const route = routePage({
            editorFocused: focusTarget === "contenteditable" && !inTranscript,
            fieldFocused: focusTarget === "text-field",
            pointerScrolls: pointerBox !== null,
            pointerIsTranscript: pointerBox !== null && pointerBox.matches(scrollportSelector),
            focusInTranscript: inTranscript,
            bodyTarget: isBody(event.target) || landsInScrollport(event.target, scrollportSelector),
          });

          if (route === "editor") {
            // The editor's keymap owns the page keys: it moves the caret half
            // a viewport and the view follows it. Claiming the stroke here
            // would move the view without the caret, which is the defect this
            // route exists to end.
            return;
          }
          if (route === "native") return;

          // Every remaining route is claimed here: keep the stroke away from
          // the focused surface's own keymap so one keystroke never produces
          // two movements.
          event.preventDefault();
          if (editableFocused) event.stopPropagation();

          if (route === "pointer" && pointerBox !== null) {
            pageContainer(pointerBox, scroll.direction, scroll.fraction, event.repeat);
            return;
          }
          if (route === "transcript") {
            pageTranscript(event.target, scroll.direction, scroll.fraction, event.repeat);
            return;
          }
          if (route === "field") {
            // A text field pages the panel it belongs to. It is claimed even
            // when no container answers, because a dead key beats a full
            // native page of some ancestor.
            const box = nearestScrollable(focusElement);
            if (box !== null) pageContainer(box, scroll.direction, scroll.fraction, event.repeat);
            return;
          }
        }

        const target = classifyTarget(event.target);
        if (target === "none") return;
        const action = matchCaretKey(like, target);
        if (action === null) return;
        if (target === "text-field" && !hasSelectionOffsets(event.target)) return;

        event.preventDefault();

        if (target === "text-field") {
          const field = event.target as unknown as TextFieldLike & HTMLElement;
          moveTextField(field, action);
          revealTextField(field, field.value);
          return;
        }

        moveRichText(win.getSelection(), action);
        revealRichText(event.target as Element);
      };

      /**
       * End a cruise the moment its key lifts, so the reader stops where they
       * are. A half-page step already under way is left to finish: that press
       * was meant, and cutting it short would feel like a dropped keystroke.
       */
      const onKeyUp = (event: KeyboardEvent): void => {
        const direction = event.key === "PageUp" ? -1 : event.key === "PageDown" ? 1 : null;
        if (direction === null) return;
        releaseKey(direction);
      };

      /** A window that loses focus will never deliver its keyup. */
      const onBlur = (): void => {
        for (const [box, run] of runs) {
          if (run.phase !== "cruise") continue;
          run.cancelled = true;
          runs.delete(box);
        }
      };

      const onMouseMove = (event: MouseEvent): void => {
        lastPointer.x = event.clientX;
        lastPointer.y = event.clientY;
      };

      win.addEventListener("keydown", onKeyDown, { capture: true });
      win.addEventListener("keyup", onKeyUp, { capture: true });
      // Losing focus mid-hold never delivers the keyup, so the window's own
      // blur is the other place a cruise can stop.
      win.addEventListener("blur", onBlur, { capture: true });
      // Passive: the handler only records coordinates, so there is nothing it
      // would ever need preventDefault for.
      win.addEventListener("mousemove", onMouseMove, { passive: true });
      return () => {
        win.removeEventListener("keydown", onKeyDown, { capture: true });
        win.removeEventListener("keyup", onKeyUp, { capture: true });
        win.removeEventListener("blur", onBlur, { capture: true });
        win.removeEventListener("mousemove", onMouseMove);
        for (const box of [...runs.keys()]) stopPageStep(box);
      };
    },
  };
}

/**
 * Whether a text field reports numeric selection offsets. Checked before the
 * default is cancelled: a field with null offsets cannot take setSelectionRange,
 * and cancelling first would leave the key doing nothing at all.
 */
function hasSelectionOffsets(node: EventTarget | null): boolean {
  const field = node as Partial<TextFieldLike> | null;
  return typeof field?.selectionStart === "number" && typeof field.selectionEnd === "number";
}
