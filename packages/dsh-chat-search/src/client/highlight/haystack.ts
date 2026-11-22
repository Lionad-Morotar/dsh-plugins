/**
 * DOM text collection and offset-to-Range mapping for the highlight engine.
 *
 * Markdown splits a single sentence across inline nodes (`<strong>`, `<code>`,
 * `<a>`), so text is collected per rendered line into a haystack and matched
 * once, then mapped back to DOM Ranges that may cross inline boundaries.
 */
import { advancePastZeroWidth } from "../../pattern.ts";

/** Attributes whose subtree never contributes searchable text. */
const SKIP_ATTRIBUTES = [
  "data-text-interaction-exclude",
  "data-chat-search-panel",
] as const;

/** Elements whose text is never user-visible content. */
const SKIP_TAGS: ReadonlySet<string> = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);

/** Block elements that start a new line boundary in the rendered transcript. */
const BLOCK_TAGS: ReadonlySet<string> = new Set([
  "ADDRESS", "ARTICLE", "ASIDE", "BLOCKQUOTE", "DD", "DETAILS", "DIALOG", "DIV",
  "DL", "DT", "FIELDSET", "FIGCAPTION", "FIGURE", "FOOTER", "FORM", "H1", "H2",
  "H3", "H4", "H5", "H6", "HEADER", "HGROUP", "HR", "LI", "MAIN", "NAV", "OL",
  "P", "PRE", "SECTION", "SUMMARY", "TABLE", "TBODY", "TD", "TFOOT", "TH",
  "THEAD", "TR", "UL",
]);

/** Host row attributes that mark a line boundary even on inline tags. */
const ROW_ATTRIBUTES = ["data-chat-anchor-key", "data-chat-node-key", "data-chat-turn"] as const;

/** One text node's slice of a line haystack. */
export interface Segment {
  readonly node: Text;
  readonly start: number;
  readonly end: number;
}

/** Concatenated line text plus the map back onto its DOM text nodes. */
export interface Haystack {
  readonly text: string;
  readonly segments: Segment[];
  readonly root: Element;
}

/** Decide whether a node sits inside a subtree that must not be searched. */
function isExcluded(node: Node, scope: Element, cache: WeakMap<Element, boolean>): boolean {
  for (let element = node.parentElement; element !== null; element = element.parentElement) {
    let excluded = cache.get(element);
    if (excluded === undefined) {
      const hidden = element.getAttribute("hidden");
      const searchableHidden = hidden === "until-found";
      const style = element.ownerDocument.defaultView?.getComputedStyle(element);
      excluded = SKIP_TAGS.has(element.tagName)
        || SKIP_ATTRIBUTES.some(attribute => element.hasAttribute(attribute))
        || (hidden !== null && !searchableHidden)
        || (element.hasAttribute("data-turn-process-hidden") && !searchableHidden)
        || element.matches('.sr-only, .katex-mathml, [aria-hidden="true"]:not(.katex-html)')
        || style?.display === "none"
        || style?.visibility === "hidden"
        || style?.visibility === "collapse";
      cache.set(element, excluded);
    }
    if (excluded) return true;
    if (element === scope) break;
  }
  return false;
}

/** Find the nearest block or host row that owns the line a text node sits on. */
function lineRootOf(node: Node, scope: Element): Element {
  for (let element = node.parentElement; element !== null; element = element.parentElement) {
    if (BLOCK_TAGS.has(element.tagName)) return element;
    for (const attribute of ROW_ATTRIBUTES) {
      if (element.hasAttribute(attribute)) return element;
    }
    if (element === scope) break;
  }
  return scope;
}

/**
 * Collect one haystack per rendered line so `^` and `$` align with the host's
 * line-by-line scan while inline formatting stays matchable across nodes.
 */
export function collectHaystacks(scope: Element, doc: Document): Haystack[] {
  const walker = doc.createTreeWalker(scope, 1 | 4);
  const haystacks: Haystack[] = [];
  let parts: string[] = [];
  let segments: Segment[] = [];
  let offset = 0;
  let previousLine: Element | null = null;
  let pendingBreak = false;
  let lineRoot: Element | null = null;
  const excluded = new WeakMap<Element, boolean>();

  const flush = (): void => {
    if (segments.length === 0) return;
    haystacks.push({ text: parts.join(""), segments, root: lineRoot ?? scope });
    parts = [];
    segments = [];
    offset = 0;
  };

  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    if (node.nodeType === 1) {
      const element = node as Element;
      if (element.tagName === "BR" && !isExcluded(element, scope, excluded)) pendingBreak = true;
      continue;
    }
    if (node.nodeType !== 3) continue;
    const text = node as Text;
    if (isExcluded(text, scope, excluded)) continue;
    const value = text.nodeValue ?? "";
    if (value === "") continue;

    const line = lineRootOf(text, scope);
    if (segments.length > 0 && (pendingBreak || line !== previousLine)) flush();
    pendingBreak = false;
    lineRoot = line;

    segments.push({ node: text, start: offset, end: offset + value.length });
    parts.push(value);
    offset += value.length;
    previousLine = line;
  }

  flush();
  return haystacks;
}

/** Read the Turn number a row belongs to, or null when outside a Turn. */
export function turnOf(element: Element): number | null {
  const row = element.closest("[data-chat-turn]");
  const raw = row?.getAttribute("data-chat-turn");
  if (raw === null || raw === undefined) return null;
  const value = Number.parseInt(raw, 10);
  return Number.isFinite(value) ? value : null;
}

/** Ensure the pattern carries the `g` flag so `exec` advances `lastIndex`. */
export function globalize(pattern: RegExp): RegExp {
  return pattern.flags.includes("g") ? pattern : new RegExp(pattern.source, `${pattern.flags}g`);
}

/** Run `pattern` over a single line haystack and return `[start, end)` offsets. */
export function matchOffsets(haystack: string, pattern: RegExp): Array<readonly [number, number]> {
  const found: Array<readonly [number, number]> = [];
  pattern.lastIndex = 0;
  let previousIndex = -1;

  for (;;) {
    const match = pattern.exec(haystack);
    if (match === null) break;
    if (match.index === previousIndex) break;
    previousIndex = match.index;
    found.push([match.index, match.index + match[0].length]);
    if (match[0].length === 0) pattern.lastIndex = advancePastZeroWidth(haystack, pattern.lastIndex);
    if (pattern.lastIndex > haystack.length) break;
  }

  return found;
}

function firstSegmentAtOrAfter(segments: readonly Segment[], offset: number): Segment | undefined {
  for (const segment of segments) if (segment.end > offset) return segment;
  return undefined;
}

/**
 * Use `start <= offset` rather than strict `<` so zero-width matches at offset
 * 0 and matches ending on a segment boundary resolve without being dropped.
 */
function lastSegmentAtOrBefore(segments: readonly Segment[], offset: number): Segment | undefined {
  for (let index = segments.length - 1; index >= 0; index -= 1) {
    const segment = segments[index];
    if (segment !== undefined && segment.start <= offset) return segment;
  }
  return undefined;
}

function clampOffset(value: number, length: number): number {
  return value < 0 ? 0 : value > length ? length : value;
}

/** Map one haystack `[start, end)` pair onto a DOM Range, possibly spanning nodes. */
export function rangeFor(
  doc: Document,
  segments: readonly Segment[],
  start: number,
  end: number,
): Range | undefined {
  const startSegment = firstSegmentAtOrAfter(segments, start);
  const endSegment = lastSegmentAtOrBefore(segments, end);
  if (startSegment === undefined || endSegment === undefined) return undefined;

  const range = doc.createRange();
  range.setStart(
    startSegment.node,
    clampOffset(start - startSegment.start, startSegment.end - startSegment.start),
  );
  range.setEnd(
    endSegment.node,
    clampOffset(end - endSegment.start, endSegment.end - endSegment.start),
  );
  return range;
}

/** Read the first client rectangle of a Range when layout measurement is available. */
export function firstRect(range: Range): DOMRect | undefined {
  const measure = (range as { getClientRects?: () => ArrayLike<DOMRect> }).getClientRects;
  if (typeof measure !== "function") return undefined;
  const rects = measure.call(range);
  return rects.length > 0 ? rects[0] : undefined;
}
