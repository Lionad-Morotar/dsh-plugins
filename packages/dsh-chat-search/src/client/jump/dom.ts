/**
 * DOM geometry, disclosure lookup, and visibility predicates for the jump engine.
 */

/** Minimal rectangle shape required to judge whether a row settled on screen. */
export interface SettleRect {
  readonly top: number;
  readonly bottom: number;
  readonly height: number;
}

/** One scrollable ancestor of a Range, with its active scroll axes. */
export interface ScrollportEntry {
  readonly port: HTMLElement;
  readonly x: boolean;
  readonly y: boolean;
}

const TURN_ATTRIBUTE = "data-chat-turn";
const LINE_SELECTOR = "p,li,pre,td,th,blockquote,h1,h2,h3,h4,h5,h6";

/**
 * Decide whether a row is visible and in the upper half of the viewport.
 *
 * "Upper half" rather than exact centre because the last rows of a transcript
 * run out of scroll range before reaching the middle.
 */
export function isRowSettled(rowRect: SettleRect, viewportRect: SettleRect): boolean {
  const intersects = rowRect.bottom > viewportRect.top && rowRect.top < viewportRect.bottom;
  if (!intersects) return false;
  return rowRect.top - viewportRect.top < viewportRect.height / 2;
}

/** Find the smallest useful scroll target element for a Range. */
export function elementForRange(range: Range): HTMLElement | null {
  const parent = range.startContainer.nodeType === 1
    ? range.startContainer as Element
    : range.startContainer.parentElement;
  if (parent === null) return null;
  return parent.closest<HTMLElement>(LINE_SELECTOR)
    ?? parent.closest<HTMLElement>(`[${TURN_ATTRIBUTE}]`)
    ?? (parent.namespaceURI === "http://www.w3.org/1999/xhtml" ? parent as HTMLElement : null);
}

/** Return the first visible client rectangle of a Range, or null if unmeasurable. */
export function rangeRect(range: Range): DOMRect | null {
  if (typeof range.getClientRects !== "function") return null;
  for (const rect of Array.from(range.getClientRects())) {
    if (rect.height > 0 && Number.isFinite(rect.top)) return rect;
  }
  return null;
}

/** Collect scrollable ancestors of `range`, from innermost up to `stop`. */
export function rangeScrollports(range: Range, stop: HTMLElement | null): ScrollportEntry[] {
  const result: ScrollportEntry[] = [];
  const view = range.startContainer.ownerDocument?.defaultView;
  if (view === null || view === undefined) return result;
  let parent = range.startContainer.parentElement;
  while (parent !== null) {
    const style = view.getComputedStyle(parent);
    const x = [style.overflowX, style.overflow].some(v => v === "auto" || v === "scroll")
      && parent.scrollWidth > parent.clientWidth + 1;
    const y = [style.overflowY, style.overflow].some(v => v === "auto" || v === "scroll")
      && parent.scrollHeight > parent.clientHeight + 1;
    if (
      x || y || (parent === stop && (parent.scrollWidth > parent.clientWidth + 1
        || parent.scrollHeight > parent.clientHeight + 1))
    ) {
      result.push({ port: parent, x, y });
    }
    if (parent === stop) break;
    parent = parent.parentElement;
  }
  return result;
}

/** Find a horizontally clipping ancestor that hides part of `range`. */
export function clippingAncestor(range: Range, stop: HTMLElement | null): HTMLElement | null {
  const rect = rangeRect(range);
  const view = range.startContainer.ownerDocument?.defaultView;
  if (rect === null || view === null || view === undefined) return null;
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

/** Find the host's collapsed disclosure button wrapping a clipped preview. */
export function collapsedDisclosure(range: Range, stop: HTMLElement | null): HTMLElement | null {
  let parent = range.startContainer.parentElement;
  while (parent !== null) {
    if (parent.matches(
      '[role="button"][aria-expanded="false"][data-disclosure-row],'
      + ' [role="button"][aria-expanded="false"][data-expandable]',
    )) {
      return parent;
    }
    if (parent === stop) break;
    parent = parent.parentElement;
  }
  return null;
}

/** Read a text node's character offset within `container`. */
export function textOffsetWithin(container: Element, node: Node, offset: number): number {
  const walker = container.ownerDocument.createTreeWalker(container, 4);
  let total = 0;
  for (let current = walker.nextNode(); current !== null; current = walker.nextNode()) {
    if (current === node) return total + offset;
    total += (current.nodeValue ?? "").length;
  }
  return -1;
}

/** Locate the closest unclipped occurrence of `text` inside `container`. */
export function rangeForText(
  container: Element,
  text: string,
  preferredOffset: number,
  stop: HTMLElement | null,
): Range | null {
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
      const clipped = clippingAncestor(range, stop) !== null
        || node.parentElement?.closest("[hidden]") !== null;
      const candidate = { range, distance, clipped };
      if (
        best === null
        || (!candidate.clipped && best.clipped)
        || (candidate.clipped === best.clipped && candidate.distance < best.distance)
      ) {
        best = candidate;
      }
      if (preferredOffset < 0 && !clipped) return candidate.range;
    }
    total += value.length;
  }
  return best?.clipped === true ? null : best?.range ?? null;
}

/** Re-find a live container element after React replaces a disclosure subtree. */
export function liveContainer(original: Element): Element | null {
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
    if (
      candidate.getAttribute("data-chat-node-key") === key
      && candidate.getAttribute("data-chat-group-part") === part
    ) {
      return candidate;
    }
  }
  return null;
}

/** Return true when finite host animations are still running in the transcript. */
export function hostAnimationsRunning(range: Range, scrollport: HTMLElement | null): boolean {
  const view = range.startContainer.ownerDocument?.defaultView;
  const root = scrollport ?? range.startContainer.parentElement;
  if (view === null || view === undefined || root === null) return false;
  const target = root as Element & { getAnimations?: (options?: { subtree?: boolean }) => Animation[] };
  if (typeof target.getAnimations !== "function") return false;
  return target.getAnimations({ subtree: true }).some(
    animation => animation.playState === "running" && animation.effect?.getTiming().iterations !== Infinity,
  );
}

/** Return true when `range` lies inside every scrollport and outside any clipping box. */
export function rangeIsVisible(range: Range, stop: HTMLElement | null): boolean {
  const rect = rangeRect(range);
  if (rect === null) return false;
  for (const { port, x, y } of rangeScrollports(range, stop)) {
    const bounds = port.getBoundingClientRect();
    if (y && (rect.bottom <= bounds.top || rect.top >= bounds.bottom)) return false;
    if (x && (rect.right <= bounds.left || rect.left >= bounds.right)) return false;
  }
  const clip = clippingAncestor(range, stop);
  if (clip !== null) {
    const bounds = clip.getBoundingClientRect();
    if (rect.right > bounds.right + 1 || rect.left < bounds.left - 1) return false;
  }
  return true;
}
