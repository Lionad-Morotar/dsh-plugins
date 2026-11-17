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

/** Where a jump should land. */
export interface JumpTarget {
  /** Session event sequence, used to page history to an unloaded region. */
  readonly seq: number;
  /** Turn the hit belongs to; null when it could not be attributed. */
  readonly turn: number | null;
}

/** How a jump ended, so the caller can pick its wording. */
export interface JumpOutcome {
  readonly status: "landed" | "unreachable" | "failed";
  /** Retries spent after the first landing attempt, for diagnosis. */
  readonly attempts: number;
}

/** Everything the engine touches outside its own logic; all injectable. */
export interface JumperDeps {
  /** The element that actually scrolls the transcript; defaults to the host attribute. */
  readonly scrollport?: () => HTMLElement | null;
  /** Root holding the rows; defaults to the parent of the chat flow slot. */
  readonly root?: () => ParentNode | null;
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
function scrollIntoViewOf(row: HTMLElement): ((options?: ScrollIntoViewOptions) => void) | null {
  const candidate = (row as { scrollIntoView?: unknown }).scrollIntoView;
  return typeof candidate === "function" ? (candidate as (options?: ScrollIntoViewOptions) => void) : null;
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

/** One landing attempt: the preferred API plus the explicit ancestor arithmetic. */
function performScroll(row: HTMLElement): void {
  scrollIntoViewOf(row)?.call(row, { block: "center", inline: "nearest" });
  centreInScrollAncestors(row);
}

/** Find the first row belonging to a Turn. */
function findRow(root: ParentNode, turn: number): HTMLElement | null {
  return root.querySelector<HTMLElement>(`[${TURN_ATTRIBUTE}="${turn}"]`);
}

/**
 * Create a jumper over the current transcript.
 * @param deps - injectable seams; every one has a production default.
 * @returns the handle the panel drives.
 */
export function createJumper(deps: JumperDeps = {}): {
  jump(target: JumpTarget): Promise<JumpOutcome>;
  /** Drop pending flash timers; the panel calls this on teardown. */
  dispose(): void;
} {
  const maxRetries = deps.maxRetries ?? DEFAULT_MAX_RETRIES;
  const nextFrame = deps.nextFrame ?? ((run: () => void) => void requestAnimationFrame(run));
  const schedule = deps.schedule ?? ((run: () => void, ms: number) => setTimeout(run, ms));
  const cancel = deps.cancel ?? ((handle: ReturnType<typeof setTimeout>) => clearTimeout(handle));
  /** Pending flash timers, cleared on teardown so a disposed jumper leaves none. */
  const flashTimers = new Set<ReturnType<typeof setTimeout>>();

  /**
   * Mark a row as the landing target for a moment.
   *
   * The mark is what tells the reader where the jump went; without it a landing
   * on an already-visible row is indistinguishable from nothing happening. It is
   * removed on a timer because a permanent mark would read as a selection.
   * @param row - the row that was landed on.
   */
  function flash(row: HTMLElement): void {
    row.setAttribute(LANDED_ATTRIBUTE, "");
    const handle = schedule(() => {
      flashTimers.delete(handle);
      row.removeAttribute(LANDED_ATTRIBUTE);
    }, LANDED_FLASH_MS);
    flashTimers.add(handle);
  }

  /** Drop every pending flash timer and the marks they would have removed. */
  function clearFlashes(): void {
    for (const handle of flashTimers) cancel(handle);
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

  function resolveRoot(): ParentNode | null {
    if (deps.root !== undefined) return deps.root();
    const doc = documentOf();
    if (doc === undefined) return null;
    const flow = doc.querySelector(FLOW_SELECTOR);
    return flow?.parentElement ?? null;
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
  async function reveal(row: HTMLElement): Promise<{ landed: boolean; attempts: number }> {
    let attempts = 0;
    for (;;) {
      performScroll(row);
      await frame();
      if (isRowSettled(row.getBoundingClientRect(), viewportRect())) {
        return { landed: true, attempts };
      }
      if (attempts >= maxRetries) return { landed: false, attempts };
      attempts += 1;
    }
  }

  /**
   * Wait for a paged-in row to mount.
   *
   * Polled frame by frame rather than observed with a `MutationObserver` because
   * the wait is already bounded and short, and a frame poll cannot leak an
   * observer if the caller abandons the jump.
   * @param root - the row container.
   * @param turn - the Turn to look for.
   * @returns the row, or null when it never appeared.
   */
  async function waitForRow(root: ParentNode, turn: number): Promise<HTMLElement | null> {
    for (let frames = 0; frames < MOUNT_FRAMES; frames += 1) {
      const row = findRow(root, turn);
      if (row !== null) return row;
      await frame();
    }
    return findRow(root, turn);
  }

  return {
    async jump(target: JumpTarget): Promise<JumpOutcome> {
      const root = resolveRoot();
      if (root === null) return { status: "unreachable", attempts: 0 };

      // Without a Turn there is no way to tell which row holds the hit. Paging
      // history would not answer that question, and landing on a guessed row
      // would move the reader somewhere the hit is not, which is worse than
      // saying so plainly.
      if (target.turn === null) return { status: "unreachable", attempts: 0 };

      let row = findRow(root, target.turn);
      if (row === null) {
        if (deps.loadThrough === undefined) return { status: "unreachable", attempts: 0 };
        try {
          await deps.loadThrough(target.seq);
        } catch {
          return { status: "unreachable", attempts: 0 };
        }
        row = await waitForRow(root, target.turn);
        if (row === null) return { status: "unreachable", attempts: 0 };
      }

      const result = await reveal(row);
      if (result.landed) flash(row);
      return { status: result.landed ? "landed" : "failed", attempts: result.attempts };
    },

    dispose(): void {
      clearFlashes();
    },
  };
}
