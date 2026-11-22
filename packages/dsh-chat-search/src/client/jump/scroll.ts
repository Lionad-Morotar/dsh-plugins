/**
 * Scrolling primitives for the jump engine.
 *
 * Uses per-frame `scrollTop` updates instead of native smooth `scrollTo`
 * because Chromium drops a new smooth request issued while an earlier smooth
 * animation is still in flight, causing rapid Enter presses to stall.
 */

const MAX_SCROLL_ANCESTORS = 8;
const SCROLL_DURATION_MS = 200;

function scrollIntoViewOf(
  row: HTMLElement,
): ((options?: ScrollIntoViewOptions) => void | PromiseLike<void>) | null {
  const candidate = (row as HTMLElement & {
    scrollIntoView?: (options?: ScrollIntoViewOptions) => void | PromiseLike<void>;
  }).scrollIntoView;
  return typeof candidate === "function" ? candidate : null;
}

/** Pick smooth or instant scrolling according to `prefers-reduced-motion`. */
export function scrollBehavior(row: HTMLElement): ScrollBehavior {
  const view = row.ownerDocument.defaultView;
  return view !== null && typeof view.matchMedia === "function"
    && view.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

/** Centre a row inside every scrollable ancestor by writing `scrollTop`. */
export function centreInScrollAncestors(row: HTMLElement): void {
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

/** Fallback landing attempt used when layout rects are unmeasurable (e.g. jsdom). */
export async function performScroll(row: HTMLElement): Promise<void> {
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

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Animate one scrollport to `(top, left)` via per-frame `scrollTop` writes.
 *
 * Jumps farther than half a viewport land directly so the page does not appear
 * to run away; shorter centring moves ease over 200ms and stay cancellable on
 * every frame via `isActive`.
 */
export async function animateScroll(
  port: HTMLElement,
  top: number,
  left: number,
  isActive: () => boolean,
  frame: () => Promise<void>,
): Promise<void> {
  const view = port.ownerDocument.defaultView;
  const fromTop = port.scrollTop;
  const fromLeft = port.scrollLeft;
  const dTop = top - fromTop;
  const dLeft = left - fromLeft;
  if (Math.abs(dTop) <= 1 && Math.abs(dLeft) <= 1) return;

  const reduced = typeof view?.matchMedia === "function"
    && view.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const far = Math.abs(dTop) > port.clientHeight * 0.5 || Math.abs(dLeft) > port.clientWidth * 0.5;
  if (reduced || far || view === null) {
    port.scrollTop = top;
    port.scrollLeft = left;
    return;
  }

  const began = view.performance.now();
  for (;;) {
    if (!isActive()) return;
    const progress = Math.min(1, (view.performance.now() - began) / SCROLL_DURATION_MS);
    const eased = easeInOut(progress);
    port.scrollTop = fromTop + dTop * eased;
    port.scrollLeft = fromLeft + dLeft * eased;
    if (progress >= 1) return;
    await frame();
  }
}
