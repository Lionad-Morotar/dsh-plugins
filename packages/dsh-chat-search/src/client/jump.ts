/**
 * The jump engine for in-conversation search.
 *
 * Why this exists rather than calling the host: the host has a Turn-level
 * `navigateToTurn`, but it lives on the Chat component's private instance and is
 * not exported, so a plugin can reach only the DOM and `SessionFace`. The rows
 * carry stable semantic attributes, which is enough to land on one by hand.
 *
 * Why the verification frame: in the follow-the-tail state the host pulls any
 * scroll it did not attribute to the reader back to the bottom. A programmatic
 * scroll is attributed to the reader on its first landing, but while a streaming
 * follow animation is in flight the host's `onScroll` returns early and the
 * animation can paint over the scroll we just made. So a landing is not trusted
 * until a frame later, and a landing that did not take is retried a bounded
 * number of times.
 *
 * What this engine deliberately does not do: it never synthesises `wheel` or
 * `pointerdown` events to fool the host's `movedByReader` attribution. That
 * channel is the host's record of what the reader intended, and faking input
 * into it would corrupt the sampling for everything else on the page. The cost
 * of that discipline is that a landing can genuinely fail; when it does, the
 * outcome says `failed` so the caller can keep the count and tell the reader,
 * instead of pretending the jump worked.
 *
 * @module dsh-chat-search/jump
 */

/** A rectangle as far as settling is concerned; `DOMRect` satisfies it. */
export interface SettleRect {
  readonly top: number;
  readonly bottom: number;
  readonly height: number;
}

/** How a jump ended, so the caller can pick its wording. */
export interface JumpOutcome {
  readonly status: "landed" | "unreachable" | "failed" | "cancelled";
  /** Retries spent after the first landing attempt, for diagnosis. */
  readonly attempts: number;
  /** The range to paint when a collapsed disclosure had to be expanded first. */
  readonly range?: Range;
}

/** Everything the engine touches outside its own logic; all injectable. */
export interface JumperDeps {
  /** The element that actually scrolls the transcript; defaults to the host attribute. */
  readonly scrollport?: () => HTMLElement | null;
  /**
   * Page history through `seq` so an unloaded row can mount.
   *
   * Absent means this host cannot page, which makes an unloaded target
   * unreachable rather than failed: nothing went wrong, the capability is simply
   * not there. A rejection is treated the same way, because a paging failure and
   * a missing pager both leave the row unmounted.
   */
  readonly loadThrough?: (seq: number) => Promise<void>;
  /** One frame of scheduling; defaults to `requestAnimationFrame`. */
  readonly nextFrame?: (run: () => void) => void;
  /** Landing retries after the first attempt; defaults to 2. */
  readonly maxRetries?: number;
  /** Timer scheduling for the landing flash; defaults to `setTimeout`. */
  readonly schedule?: (run: () => void, ms: number) => ReturnType<typeof setTimeout>;
  /** Cancel for the landing flash timer; defaults to `clearTimeout`. */
  readonly cancel?: (handle: ReturnType<typeof setTimeout>) => void;
}

/**
 * Frames to wait for a row to mount after paging history.
 *
 * Paging pulls a batch of events through the session controller and then waits
 * for React to render the new rows; ten frames (about 160ms) was shorter than a
 * long conversation's first page, which made the arrow report "unreachable" on a
 * row that was about to appear. Forty frames stays bounded at roughly 0.7s.
 */
const MOUNT_FRAMES = 40;

/** Frames to wait for a smooth landing to settle before spending a retry. */
const SETTLE_FRAMES = 40;

/** Gap kept above a match so a landing never sits exactly on the history edge. */
const HISTORY_EDGE_GAP = 24;

/** Ancestors to inspect when centring by hand. */
const MAX_SCROLL_ANCESTORS = 8;

/** Default retries; enough to outlast a streaming follow animation, not enough to spin. */
const DEFAULT_MAX_RETRIES = 2;

/**
 * Attribute put on the row a jump landed on.
 *
 * A data attribute rather than a class: the host owns the row's class list and
 * rewrites it on re-render, so a class would be dropped at unpredictable times.
 * The stylesheet animates this attribute and honours reduced motion.
 */
export const LANDED_ATTRIBUTE = "data-chat-search-landed";

/** How long the landing mark stays before it is removed. */
export const LANDED_FLASH_MS = 1200;

/** Attributes a row may carry to identify its Turn. */
const TURN_ATTRIBUTE = "data-chat-turn";

/** The host's chat flow anchor, whose parent holds the rows. */
const FLOW_SELECTOR = '[data-slot="conversation.chat.flow"]';

/** The host's transcript scroll container. */
const SCROLLPORT_SELECTOR = "[data-conversation-scroll]";

/**
 * Decide whether a row has actually landed where the reader can see it.
 *
 * Kept pure and exported because it is the one judgement in this engine that is
 * worth pinning without a DOM: the landing loop is otherwise about scheduling,
 * while "is it visible and near the top" is the rule that decides success.
 *
 * "Near the top" rather than "centred" because the exact centre is not
 * achievable for the last rows of a transcript, where the scroll range runs out
 * before the row can reach the middle. Requiring the centre would report those
 * landings as failures and retry them until the budget ran out.
 * @param rowRect - the row's rectangle.
 * @param viewportRect - the scrollport's rectangle, or the window's.
 * @returns true when the row is visible and in the upper half of the viewport.
 */
export function isRowSettled(rowRect: SettleRect, viewportRect: SettleRect): boolean {
  const intersects = rowRect.bottom > viewportRect.top && rowRect.top < viewportRect.bottom;
  if (!intersects) return false;
  return rowRect.top - viewportRect.top < viewportRect.height / 2;
}

/** Read `scrollIntoView` without assuming the platform implements it. */
function scrollIntoViewOf(
  row: HTMLElement,
): ((options?: ScrollIntoViewOptions) => void | PromiseLike<void>) | null {
  const candidate = (row as HTMLElement & {
    scrollIntoView?: (options?: ScrollIntoViewOptions) => void | PromiseLike<void>;
  }).scrollIntoView;
  return typeof candidate === "function" ? candidate : null;
}

/** Pick the platform's motion policy for a programmatic landing. */
function scrollBehavior(row: HTMLElement): ScrollBehavior {
  const view = row.ownerDocument.defaultView;
  return view !== null && typeof view.matchMedia === "function"
    && view.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

/**
 * Centre a row inside every scrollable ancestor by writing `scrollTop`.
 *
 * `scrollIntoView` centres within the *nearest* scrollable ancestor, which is not
 * necessarily the transcript scrollport: the host nests scrollers, and a row can
 * sit inside a code block or a collapsed group. Doing the arithmetic explicitly
 * for each ancestor makes the landing independent of which one the browser
 * picked, and it is also the only path available where `scrollIntoView` is
 * missing.
 * @param row - the row to centre.
 */
function centreInScrollAncestors(row: HTMLElement): void {
  const view = row.ownerDocument.defaultView;
  if (view === null) return;
  const rowRect = row.getBoundingClientRect();
  const rowCentre = rowRect.top + rowRect.height / 2;

  let container = row.parentElement;
  let depth = 0;
  while (container !== null && depth < MAX_SCROLL_ANCESTORS) {
    const style = view.getComputedStyle(container);
    const scrolls = [style.overflowY, style.overflow].some(
      value => value === "auto" || value === "scroll",
    );
    if (scrolls) {
      const containerRect = container.getBoundingClientRect();
      const containerCentre = containerRect.top + containerRect.height / 2;
      container.scrollTop += rowCentre - containerCentre;
    }
    container = container.parentElement;
    depth += 1;
  }
}

/** One landing attempt: smooth native scrolling, with arithmetic only as a fallback. */
async function performScroll(row: HTMLElement): Promise<void> {
  const scrollIntoView = scrollIntoViewOf(row);
  if (scrollIntoView === null) {
    centreInScrollAncestors(row);
    return;
  }
  const completion = scrollIntoView.call(row, {
    behavior: scrollBehavior(row),
    block: "center",
    inline: "nearest",
  });
  if (completion !== undefined) await completion;
}

/** A line-like element is a better landing target than the whole message row. */
const LINE_SELECTOR = "p,li,pre,td,th,blockquote,h1,h2,h3,h4,h5,h6";

/** Find the smallest useful scroll target for a Range. */
function elementForRange(range: Range): HTMLElement | null {
  const parent = range.startContainer.nodeType === 1
    ? range.startContainer as Element
    : range.startContainer.parentElement;
  if (parent === null) return null;
  return parent.closest<HTMLElement>(LINE_SELECTOR)
    ?? parent.closest<HTMLElement>(`[${TURN_ATTRIBUTE}]`)
    ?? (parent.namespaceURI === "http://www.w3.org/1999/xhtml" ? parent as HTMLElement : null);
}

/**
 * Create a jumper over the current transcript.
 * @param deps - injectable seams; every one has a production default.
 * @returns the handle the panel drives.
 */
export function createJumper(deps: JumperDeps = {}): {
  /** Reveal and centre a match that is already represented by a DOM Range. */
  jumpRange(range: Range): Promise<JumpOutcome>;
  /** Ask the session to load the event, without guessing a row to scroll to. */
  page(seq: number, ready?: () => boolean): Promise<"ready" | "unreachable" | "cancelled">;
  /** Cancel any in-progress navigation without disposing the jumper. */
  cancel(): void;
  /** Drop pending flash timers; the panel calls this on teardown. */
  dispose(): void;
} {
  const maxRetries = deps.maxRetries ?? DEFAULT_MAX_RETRIES;
  const nextFrame = deps.nextFrame ?? ((run: () => void) => void requestAnimationFrame(run));
  const schedule = deps.schedule ?? ((run: () => void, ms: number) => setTimeout(run, ms));
  const cancel = deps.cancel ?? ((handle: ReturnType<typeof setTimeout>) => clearTimeout(handle));
  /** Pending flashes, keyed by their owner so teardown can remove each mark. */
  const flashTimers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
  // A later navigation owns the viewport; an earlier asynchronous landing must
  // not retry over it when the user presses Enter repeatedly.
  let generation = 0;
  const activeScrollports = new Map<HTMLElement, number>();

  function stopScroll(port: HTMLElement): void {
    if (typeof port.scrollTo === "function") {
      port.scrollTo({ top: port.scrollTop, behavior: "instant" });
    }
  }

  function cancelNavigation(): void {
    generation += 1;
    for (const port of activeScrollports.keys()) stopScroll(port);
    activeScrollports.clear();
  }

  /**
   * Mark a row as the landing target for a moment.
   *
   * The mark is what tells the reader where the jump went; without it a landing
   * on an already-visible row is indistinguishable from nothing happening. It is
   * removed on a timer because a permanent mark would read as a selection.
   * @param row - the row that was landed on.
   */
  function flash(row: HTMLElement): void {
    const previous = flashTimers.get(row);
    if (previous !== undefined) cancel(previous);
    row.setAttribute(LANDED_ATTRIBUTE, "");
    const handle = schedule(() => {
      flashTimers.delete(row);
      row.removeAttribute(LANDED_ATTRIBUTE);
    }, LANDED_FLASH_MS);
    flashTimers.set(row, handle);
  }

  /** Drop every pending flash timer and the marks they would have removed. */
  function clearFlashes(): void {
    for (const [row, handle] of flashTimers) {
      cancel(handle);
      row.removeAttribute(LANDED_ATTRIBUTE);
    }
    flashTimers.clear();
  }

  /**
   * Read the document, but only when a seam was not injected.
   *
   * The engine is constructed by the client half inside a page, so `document` is
   * there; it is read lazily rather than captured at module load because the
   * bundle is evaluated before the page is guaranteed to exist.
   * @returns the document, or undefined outside a DOM.
   */
  function documentOf(): Document | undefined {
    return (globalThis as { document?: Document }).document;
  }

  function resolveScrollport(): HTMLElement | null {
    if (deps.scrollport !== undefined) return deps.scrollport();
    const doc = documentOf();
    return doc?.querySelector<HTMLElement>(SCROLLPORT_SELECTOR) ?? null;
  }

  /** The rectangle a landing is judged against. */
  function viewportRect(): SettleRect {
    const scrollport = resolveScrollport();
    if (scrollport !== null) return scrollport.getBoundingClientRect();
    const height = documentOf()?.defaultView?.innerHeight ?? 0;
    return { top: 0, bottom: height, height };
  }

  /** Wait one frame, so the host's own scroll handling has run. */
  function frame(): Promise<void> {
    return new Promise<void>(resolve => {
      nextFrame(() => resolve());
    });
  }

  /** Wait for a smooth landing to settle, or stop at the bounded frame budget. */
  async function waitForSettled(row: HTMLElement, ticket: number): Promise<boolean> {
    for (let frames = 0; frames < SETTLE_FRAMES && ticket === generation; frames += 1) {
      await frame();
      if (ticket === generation && isRowSettled(row.getBoundingClientRect(), viewportRect())) return true;
    }
    return ticket === generation && isRowSettled(row.getBoundingClientRect(), viewportRect());
  }

  /**
   * Land on a row and verify it took.
   *
   * The retry budget is bounded because the failure this guards against is a
   * host animation that may outlast any number of retries; an unbounded loop
   * would spin against it forever while the reader waits. Reporting `failed`
   * after a few honest attempts is the useful outcome.
   * @param row - the row to land on.
   * @returns whether it settled, and how many retries that took.
   */
  async function reveal(row: HTMLElement, ticket: number): Promise<{ landed: boolean; attempts: number }> {
    let attempts = 0;
    while (ticket === generation) {
      await performScroll(row);
      if (ticket !== generation) break;
      if (await waitForSettled(row, ticket)) return { landed: true, attempts };
      if (attempts >= maxRetries) break;
      attempts += 1;
    }
    return { landed: false, attempts };
  }

  /** Ask each searchable hidden ancestor to open through its owning host. */
  async function openRangeAncestors(range: Range, ticket: number): Promise<boolean> {
    const hidden: HTMLElement[] = [];
    let parent = range.startContainer.parentElement;
    while (parent !== null) {
      if (parent.hasAttribute("hidden")) {
        if (parent.getAttribute("hidden") !== "until-found") return false;
        hidden.push(parent);
      }
      parent = parent.parentElement;
    }
    hidden.reverse();
    for (const element of hidden) {
      if (ticket !== generation || !element.isConnected) return false;
      const EventCtor = element.ownerDocument.defaultView?.Event ?? Event;
      element.dispatchEvent(new EventCtor("beforematch"));
      for (let i = 0; i < SETTLE_FRAMES && element.hasAttribute("hidden") && ticket === generation; i += 1) {
        await frame();
      }
      if (element.hasAttribute("hidden") || ticket !== generation) return false;
      // The outer disclosure can reset an inner one after its own render.
      await frame();
    }
    return range.startContainer.isConnected;
  }

  /** First visible fragment locates the start of a match that wraps across lines. */
  function rangeRect(range: Range): DOMRect | null {
    if (typeof range.getClientRects !== "function") return null;
    for (const rect of Array.from(range.getClientRects())) {
      if (rect.height > 0 && Number.isFinite(rect.top)) return rect;
    }
    return null;
  }

  /** The scrollable ancestors of a range, from the inside out. */
  function rangeScrollports(range: Range): Array<{ port: HTMLElement; x: boolean; y: boolean }> {
    const result: Array<{ port: HTMLElement; x: boolean; y: boolean }> = [];
    const stop = resolveScrollport();
    const view = range.startContainer.ownerDocument?.defaultView;
    if (view === null || view === undefined) return result;
    let parent = range.startContainer.parentElement;
    while (parent !== null) {
      const style = view.getComputedStyle(parent);
      const x = [style.overflowX, style.overflow].some(value => value === "auto" || value === "scroll")
        && parent.scrollWidth > parent.clientWidth + 1;
      const y = [style.overflowY, style.overflow].some(value => value === "auto" || value === "scroll")
        && parent.scrollHeight > parent.clientHeight + 1;
      if (x || y || (parent === stop && (parent.scrollWidth > parent.clientWidth + 1
        || parent.scrollHeight > parent.clientHeight + 1))) result.push({ port: parent, x, y });
      if (parent === stop) break;
      parent = parent.parentElement;
    }
    return result;
  }

  /** A horizontal clipping wrapper that makes the matched text impossible to see. */
  function clippingAncestor(range: Range): HTMLElement | null {
    const rect = rangeRect(range);
    const view = range.startContainer.ownerDocument?.defaultView;
    if (rect === null || view === null || view === undefined) return null;
    const stop = resolveScrollport();
    let parent = range.startContainer.parentElement;
    while (parent !== null) {
      const style = view.getComputedStyle(parent);
      if (["hidden", "clip"].includes(style.overflowX) && parent.scrollWidth > parent.clientWidth + 1) {
        const bounds = parent.getBoundingClientRect();
        if (rect.right > bounds.right + 1 || rect.left < bounds.left - 1) return parent;
      }
      if (parent === stop) break;
      parent = parent.parentElement;
    }
    return null;
  }

  /** The host's own disclosure row that can expand a clipped preview. */
  function collapsedDisclosure(range: Range): HTMLElement | null {
    const stop = resolveScrollport();
    let parent = range.startContainer.parentElement;
    while (parent !== null) {
      if (parent.matches('[role="button"][aria-expanded="false"][data-disclosure-row],'
        + ' [role="button"][aria-expanded="false"][data-expandable]')) return parent;
      if (parent === stop) break;
      parent = parent.parentElement;
    }
    return null;
  }

  /** Read a node's character offset inside a container, across nested text nodes. */
  function textOffsetWithin(container: Element, node: Node, offset: number): number {
    const walker = container.ownerDocument.createTreeWalker(container, 4);
    let total = 0;
    for (let current = walker.nextNode(); current !== null; current = walker.nextNode()) {
      if (current === node) return total + offset;
      total += (current.nodeValue ?? "").length;
    }
    return -1;
  }

  /** Find the same text after a disclosure replaces the preview DOM. */
  function rangeForText(container: Element, text: string, preferredOffset: number): Range | null {
    const walker = container.ownerDocument.createTreeWalker(container, 4);
    let total = 0;
    let best: { range: Range; distance: number; clipped: boolean } | null = null;
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
      const value = node.nodeValue ?? "";
      for (let at = value.indexOf(text); at >= 0; at = value.indexOf(text, at + 1)) {
        const distance = preferredOffset < 0 ? 0 : Math.abs(total + at - preferredOffset);
        const range = container.ownerDocument.createRange();
        range.setStart(node, at);
        range.setEnd(node, at + text.length);
        const clipped = clippingAncestor(range) !== null || node.parentElement?.closest("[hidden]") !== null;
        const candidate = { range, distance, clipped };
        if (best === null || (candidate.clipped === false && best.clipped)
          || (candidate.clipped === best.clipped && candidate.distance < best.distance)) best = candidate;
        if (preferredOffset < 0 && !clipped) return candidate.range;
      }
      total += value.length;
    }
    return best?.clipped === true ? null : best?.range ?? null;
  }

  /** Re-find a live node after React replaces the disclosure subtree. */
  function liveContainer(original: Element): Element | null {
    const anchor = original.getAttribute("data-chat-anchor-key");
    if (anchor !== null) {
      for (const candidate of original.ownerDocument.querySelectorAll("[data-chat-anchor-key]")) {
        if (candidate.getAttribute("data-chat-anchor-key") === anchor) return candidate;
      }
    }
    const key = original.getAttribute("data-chat-node-key");
    const part = original.getAttribute("data-chat-group-part");
    if (key === null) return null;
    for (const candidate of original.ownerDocument.querySelectorAll("[data-chat-node-key]")) {
      if (candidate.getAttribute("data-chat-node-key") === key
        && candidate.getAttribute("data-chat-group-part") === part) return candidate;
    }
    return null;
  }

  /** Host disclosure and fold animations still moving inside the transcript. */
  function hostAnimationsRunning(range: Range): boolean {
    const view = range.startContainer.ownerDocument?.defaultView;
    const root = resolveScrollport() ?? range.startContainer.parentElement;
    if (view === null || view === undefined || root === null) return false;
    const target = root as Element & { getAnimations?: (options?: { subtree?: boolean }) => Animation[] };
    if (typeof target.getAnimations !== "function") return false;
    return target.getAnimations({ subtree: true }).some(animation => animation.playState === "running"
      && animation.effect?.getTiming().iterations !== Infinity);
  }

  /**
   * Wait out the host's own history/fold batch.
   *
   * Paging history and expanding a step both change the transcript's content
   * height while the host animates scrollTop to keep its reading anchor. Every
   * offset measured during that window is in a coordinate space that is about to
   * be thrown away, so scrolling then is what sent the page to the top.
   * @returns false when the ticket was superseded while waiting.
   */
  async function waitForTranscriptSettled(ticket: number): Promise<boolean> {
    const port = resolveScrollport();
    if (port === null) return true;
    let previous = "";
    let quiet = 0;
    for (let i = 0; i < SETTLE_FRAMES * 3 && ticket === generation; i += 1) {
      const current = [port.scrollTop, port.scrollHeight, port.clientHeight].join(":");
      quiet = current === previous ? quiet + 1 : 0;
      if (quiet >= 4) return true;
      previous = current;
      await frame();
    }
    return ticket === generation;
  }

  /** Wait until a range, its scroll dimensions, and the host's own motion stop moving. */
  async function waitForLayoutStable(range: Range, ticket: number): Promise<boolean> {
    let previous = "";
    let stable = 0;
    for (let i = 0; i < SETTLE_FRAMES * 3 && ticket === generation; i += 1) {
      if (!range.startContainer.isConnected) return false;
      const rect = rangeRect(range);
      const ports = rangeScrollports(range).map(({ port }) =>
        [port.scrollTop, port.scrollHeight, port.clientHeight, port.scrollWidth, port.clientWidth].join(":"));
      const current = [rect?.top, rect?.left, rect?.width, rect?.height, ...ports].join("|");
      const quiet = !hostAnimationsRunning(range);
      stable = quiet && current === previous ? stable + 1 : 0;
      if (stable >= 6) return true;
      previous = current;
      await frame();
    }
    // A continuously animating host surface must not turn a reachable match into
    // a failure: the caller can still scroll to its current position and verify.
    return range.startContainer.isConnected;
  }

  /** Expand a host disclosure whose one-line preview clips the match. */
  async function expandClippedRange(range: Range, ticket: number): Promise<{ range: Range; container: Element | null } | null> {
    if (clippingAncestor(range) === null) return { range, container: null };
    const disclosure = collapsedDisclosure(range);
    if (disclosure === null) return null;
    const container = disclosure.closest("[data-chat-node-key]") ?? disclosure.parentElement;
    if (container === null) return null;
    const text = range.toString();
    if (text === "") return null;
    const preferred = textOffsetWithin(container, range.startContainer, range.startOffset);
    disclosure.click();
    for (let i = 0; i < SETTLE_FRAMES && ticket === generation; i += 1) {
      await frame();
      const live = liveContainer(container);
      if (live === null) continue;
      const liveDisclosure = live.querySelector<HTMLElement>(
        '[role="button"][data-disclosure-row], [role="button"][data-expandable]',
      );
      if (liveDisclosure?.getAttribute("aria-expanded") === "true" || liveDisclosure === null) break;
    }
    if (ticket !== generation) return null;
    for (let i = 0; i < SETTLE_FRAMES && ticket === generation; i += 1) {
      const live = liveContainer(container);
      if (live !== null) {
        const next = rangeForText(live, text, preferred);
        if (next !== null && next.startContainer.isConnected) {
          if (!(await waitForLayoutStable(next, ticket))) continue;
          if (next.startContainer.isConnected) return { range: next, container };
        }
      }
      await frame();
    }
    return null;
  }

  /** Cubic ease-in-out, the same curve the host's own page scrolling uses. */
  function easeInOut(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  /**
   * Animate a scrollport by writing one step per frame.
   *
   * Native `scrollTo({behavior:"smooth"})` is not usable here: Chromium drops a
   * new smooth request made while another one is in flight, which left repeated
   * Enter presses stuck at the previous target. Writing `scrollTop` each frame is
   * what the host's own paging does as well, and it stays cancellable because
   * every step re-checks the generation.
   */
  async function animateScroll(port: HTMLElement, top: number, left: number, ticket: number): Promise<void> {
    const view = port.ownerDocument.defaultView;
    const fromTop = port.scrollTop;
    const fromLeft = port.scrollLeft;
    const dTop = top - fromTop;
    const dLeft = left - fromLeft;
    if (Math.abs(dTop) <= 1 && Math.abs(dLeft) <= 1) return;
    const reduced = typeof view?.matchMedia === "function"
      && view.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // A native-length animation across a whole viewport reads as the page
    // running away, and it also keeps the host's fold batch chasing a moving
    // reference while history loads. Far jumps go straight to the destination;
    // the 200ms ease is for the final centring, where motion explains the move.
    const far = Math.abs(dTop) > port.clientHeight * 0.5 || Math.abs(dLeft) > port.clientWidth * 0.5;
    if (reduced || far || view === null) {
      port.scrollTop = top;
      port.scrollLeft = left;
      return;
    }
    const began = view.performance.now();
    const duration = 200;
    for (;;) {
      if (ticket !== generation) return;
      const progress = Math.min(1, (view.performance.now() - began) / duration);
      const eased = easeInOut(progress);
      port.scrollTop = fromTop + dTop * eased;
      port.scrollLeft = fromLeft + dLeft * eased;
      if (progress >= 1) return;
      await frame();
    }
  }

  /**
   * Keep a landed match visible through the host's own fold and anchor changes.
   *
   * Expanding a collapsed body or paging history runs a host animation that
   * keeps rewriting scrollTop for a second or more. Correcting during that
   * animation only feeds it a moving reference, which reads as the page
   * wandering. Wait until the geometry is quiet, then correct at most twice.
   */
  async function holdVisible(range: Range, target: HTMLElement, ticket: number): Promise<boolean> {
    let corrections = 0;
    let previous = "";
    let quiet = 0;
    let steady = 0;
    for (let sample = 0; sample < 60 && ticket === generation; sample += 1) {
      await frame();
      if (ticket !== generation) return false;
      if (!range.startContainer.isConnected) return false;
      const rect = rangeRect(range);
      const ports = rangeScrollports(range).map(({ port }) =>
        [port.scrollTop, port.scrollHeight, port.clientHeight].join(":"));
      const current = [rect?.top, rect?.height, ...ports].join("|");
      quiet = current === previous ? quiet + 1 : 0;
      previous = current;
      if (rangeIsVisible(range)) {
        steady += 1;
        // Stay watching for a moment after the first visible frame: the host's
        // fold batch can still move the page afterwards, and a match that goes
        // off-screen then is what the reader reports as a broken jump.
        if (steady >= 12 && quiet >= 4) return true;
        continue;
      }
      steady = 0;
      if (quiet < 6) continue;
      if (!(await waitForTranscriptSettled(ticket))) return false;
      if (corrections >= 2) return false;
      corrections += 1;
      if (!(await revealRange(range, target, ticket))) return false;
      quiet = 0;
    }
    return ticket === generation && range.startContainer.isConnected && rangeIsVisible(range);
  }

  /** Whether a range is both inside every scrollport and outside every clipping box. */
  function rangeIsVisible(range: Range): boolean {
    const rect = rangeRect(range);
    if (rect === null) return false;
    for (const { port, x, y } of rangeScrollports(range)) {
      const bounds = port.getBoundingClientRect();
      if (y && (rect.bottom <= bounds.top || rect.top >= bounds.bottom)) return false;
      if (x && (rect.right <= bounds.left || rect.left >= bounds.right)) return false;
    }
    const clip = clippingAncestor(range);
    if (clip !== null) {
      const bounds = clip.getBoundingClientRect();
      if (rect.right > bounds.right + 1 || rect.left < bounds.left - 1) return false;
    }
    return true;
  }

  /** Centre the actual text, not its potentially much taller paragraph or code block. */
  async function revealRange(range: Range, target: HTMLElement, ticket: number): Promise<boolean> {
    for (let attempt = 0; attempt < 3 && ticket === generation; attempt += 1) {
      if (!(await waitForTranscriptSettled(ticket))) return false;
      if (!(await waitForLayoutStable(range, ticket))) return false;
      const ports = rangeScrollports(range);
      for (const port of activeScrollports.keys()) {
        if (!ports.some(item => item.port === port)) {
          stopScroll(port);
          activeScrollports.delete(port);
        }
      }
      // Innermost first, then centre each outer port on the child port's box.
      // Centring the text itself in the outer port would push the inner box
      // off-screen and the next correction would send the page to the top.
      let focus: Element | null = null;
      for (const { port, x, y } of ports) {
        if (ticket !== generation) return false;
        // Tell the host this movement is the reader's, not a layout clamp it
        // should write back. The same non-bubbling keydown convention the
        // page-key plugin uses; without it the host's reading anchor wins.
        const EventCtor = port.ownerDocument.defaultView?.KeyboardEvent ?? KeyboardEvent;
        port.dispatchEvent(new EventCtor("keydown", { key: "PageDown", bubbles: false }));
        const rect = focus === null ? rangeRect(range) : focus.getBoundingClientRect();
        if (rect === null) return false;
        const bounds = port.getBoundingClientRect();
        // Leave a small gap above a match that sits near the top of the loaded
        // window: landing on exactly scrollTop 0 makes the host page in older
        // history, which then shifts everything the reader just landed on.
        const contentTop = port.scrollTop + rect.top - bounds.top;
        const limit = port.scrollHeight - port.clientHeight;
        const top = y
          ? Math.min(
              Math.max(Math.min(HISTORY_EDGE_GAP, limit), contentTop - port.clientHeight / 2 + rect.height / 2),
              limit,
            )
          : port.scrollTop;
        const left = x
          ? Math.min(
              Math.max(0, port.scrollLeft + rect.left + rect.width / 2 - bounds.left - port.clientWidth / 2),
              port.scrollWidth - port.clientWidth,
            )
          : port.scrollLeft;
        focus = port;
        if (Math.abs(top - port.scrollTop) > 1 || Math.abs(left - port.scrollLeft) > 1) {
          activeScrollports.set(port, ticket);
          await animateScroll(port, top, left, ticket);
          if (activeScrollports.get(port) === ticket) activeScrollports.delete(port);
        } else if (activeScrollports.has(port)) {
          stopScroll(port);
          activeScrollports.delete(port);
        }
      }
      if (ticket !== generation) return false;
      if (rangeIsVisible(range)) return true;
    }
    return false;
  }

  return {
    async jumpRange(range: Range): Promise<JumpOutcome> {
      const ticket = ++generation;
      const opened = await openRangeAncestors(range, ticket);
      if (ticket !== generation) return { status: "cancelled", attempts: 0 };
      if (!opened) return { status: "unreachable", attempts: 0 };
      const expanded = await expandClippedRange(range, ticket);
      if (ticket !== generation) return { status: "cancelled", attempts: 0 };
      if (expanded === null) return { status: "unreachable", attempts: 0 };
      const landingRange = expanded.range;
      const container = expanded.container;
      if (!landingRange.startContainer.isConnected) return { status: "unreachable", attempts: 0 };
      const target = elementForRange(landingRange);
      if (target === null || !target.isConnected) return { status: "unreachable", attempts: 0 };
      const measured = rangeRect(landingRange) !== null;
      const result = measured
        ? { landed: await revealRange(landingRange, target, ticket), attempts: 0 }
        : await reveal(target, ticket);
      if (ticket !== generation) return { status: "cancelled", attempts: result.attempts };
      let held = result.landed && measured ? await holdVisible(landingRange, target, ticket) : result.landed;
      if (ticket !== generation) return { status: "cancelled", attempts: result.attempts };
      // The expanded body replaces its own text nodes on every React render, so
      // the range found before the expansion is often stale by now. Locate the
      // same text again in the live subtree before painting it.
      let finalRange = landingRange;
      if (container !== null) {
        const live = liveContainer(container);
        const text = range.toString();
        if (live !== null && text !== "") {
          const again = rangeForText(live, text, textOffsetWithin(live, landingRange.startContainer, landingRange.startOffset));
          if (again !== null && again.startContainer.isConnected) finalRange = again;
        }
        const row = live?.querySelector<HTMLElement>('[role="button"][data-disclosure-row], [role="button"][data-expandable]');
        if (row?.getAttribute("aria-expanded") !== "true") held = false;
        if (held && !rangeIsVisible(finalRange)) held = await revealRange(finalRange, target, ticket);
      }
      if (held && measured) {
        await frame();
        await frame();
        held = finalRange.startContainer.isConnected && rangeIsVisible(finalRange);
      }
      if (held) flash(target);
      return {
        status: held ? "landed" : container === null ? "failed" : "unreachable",
        attempts: result.attempts,
        ...(finalRange === range ? {} : { range: finalRange }),
      };
    },

    async page(seq: number, ready?: () => boolean): Promise<"ready" | "unreachable" | "cancelled"> {
      cancelNavigation();
      const ticket = generation;
      if (deps.loadThrough === undefined) return "unreachable";
      try {
        await deps.loadThrough(seq);
      } catch {
        return ticket === generation ? "unreachable" : "cancelled";
      }
      for (let i = 0; i < MOUNT_FRAMES && ticket === generation; i += 1) {
        await frame();
        if (ready?.() ?? i >= 1) return "ready";
      }
      return ticket === generation ? "unreachable" : "cancelled";
    },

    cancel(): void {
      cancelNavigation();
    },

    dispose(): void {
      cancelNavigation();
      clearFlashes();
    },
  };
}
