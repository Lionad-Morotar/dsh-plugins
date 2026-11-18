/**
 * The highlight engine for in-conversation search.
 *
 * Why not `<mark>`: the host anchors scroll position and reading position on
 * stable keyed nodes (`data-chat-anchor-key`, `data-chat-node-key`). Wrapping
 * matches in elements would insert nodes into that tree, disturb the anchoring
 * and force a reflow of the transcript. The CSS Custom Highlight API paints
 * decoration over ranges without touching the DOM at all, which is the whole
 * reason this engine is built on it; the overlay fallback exists only for a
 * browser without that API.
 *
 * Why the haystack: one sentence is routinely split across several text nodes by
 * Markdown rendering (`<strong>`, `<code>`, links). Running the pattern per node
 * would miss every match that crosses one, so the nodes are concatenated into a
 * single string, the pattern runs once over that string, and each offset pair is
 * mapped back onto the nodes it covers. A single `Range` may span nodes, so a
 * cross-node match stays one highlight instead of breaking into pieces.
 *
 * @module dsh-chat-search/highlight
 */

/** Registry name for every match in the transcript. */
export const HIGHLIGHT_ALL = "chat-search-all";

/** Registry name for the match the panel is currently pointing at. */
export const HIGHLIGHT_ACTIVE = "chat-search-active";

/**
 * Placed between two text runs that are not on the same line.
 *
 * Without it the tail of one row and the head of the next would be adjacent in
 * the haystack, and a pattern would match across the join: two rows reading
 * `abc` and `def` would report a hit for `abcdef`, which the reader can never
 * find on screen. It is a newline rather than a space because a newline is what
 * actually separates the rows, so `\s` in a user pattern behaves as expected.
 */
const SEPARATOR = "\n";

/** Marks the fallback rectangle so `clear` can find it and nothing else can. */
const OVERLAY_ATTRIBUTE = "data-chat-search-overlay";

/**
 * Stacking order of the fallback rectangle.
 *
 * It has to paint over the transcript but under the search panel, and the panel
 * is mounted on the host's overlay layer (S5), which sits far above this. Zero
 * is enough to lift it over static content without competing with any host
 * chrome.
 */
const OVERLAY_Z_INDEX = "0";

/**
 * CSS custom properties the two highlight layers read their colour from.
 *
 * Exported as names rather than values so the stylesheet (S5) can theme them
 * with the host's palette and a user can override either one. A hard-coded
 * colour here would be wrong in one of the two themes by construction.
 */
export const HIGHLIGHT_STYLE_VARS = {
  /** Background of every match. */
  all: "--dsh-chat-search-all",
  /** Background of the current match. */
  active: "--dsh-chat-search-active",
} as const;

/** Attributes whose subtree never contributes searchable text. */
const SKIP_ATTRIBUTES = [
  "data-text-interaction-exclude",
  // The plugin's own panel. Skipping it now keeps a future panel from searching
  // its own query text, which would make every search match itself.
  "data-chat-search-panel",
] as const;

/** Elements whose text is never content. */
const SKIP_TAGS: ReadonlySet<string> = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);

/**
 * Tags that start a new line of text.
 *
 * Used to decide where a separator belongs. An inline element (`<strong>`,
 * `<code>`, `<a>`) continues the line it sits in, so a match may cross it; a
 * block element starts a new one, so a match may not.
 */
const BLOCK_TAGS: ReadonlySet<string> = new Set([
  "ADDRESS", "ARTICLE", "ASIDE", "BLOCKQUOTE", "DD", "DETAILS", "DIALOG", "DIV",
  "DL", "DT", "FIELDSET", "FIGCAPTION", "FIGURE", "FOOTER", "FORM", "H1", "H2",
  "H3", "H4", "H5", "H6", "HEADER", "HGROUP", "HR", "LI", "MAIN", "NAV", "OL",
  "P", "PRE", "SECTION", "SUMMARY", "TABLE", "TBODY", "TD", "TFOOT", "TH",
  "THEAD", "TR", "UL",
]);

/**
 * Host row attributes that mark a line boundary on their own.
 *
 * A transcript row is a block even when the host renders it as a plain `<span>`,
 * so the attribute has to count as a boundary independently of the tag set.
 */
const ROW_ATTRIBUTES = ["data-chat-anchor-key", "data-chat-node-key", "data-chat-turn"] as const;

/** One text node's slice of the haystack. */
interface Segment {
  readonly node: Text;
  /** Haystack offset of the node's first character. */
  readonly start: number;
  /** Haystack offset one past the node's last character. */
  readonly end: number;
}

/** The concatenated text plus the map back onto the nodes. */
interface Haystack {
  readonly text: string;
  readonly segments: Segment[];
  /** The element that owns this line, used to find which Turn it belongs to. */
  readonly root: Element;
}

/** The registry surface, structurally typed so no DOM lib version is required. */
interface HighlightRegistryLike {
  set(name: string, highlight: unknown): void;
  delete(name: string): boolean;
}

/** The two globals the native path needs; either missing means fall back. */
interface HighlightSurface {
  readonly registry: HighlightRegistryLike;
  readonly ctor: new (...ranges: Range[]) => unknown;
}

/**
 * One painted match with the facts a jump needs to identify it again.
 *
 * The host counts hits over every event in the log, while this layer only sees
 * text that is rendered right now. Indexing one list by the other's position is
 * what made Enter land on a different occurrence than the counter promised, so
 * each span carries the Turn it sits in and the text it matched.
 */
export interface HighlightSpan {
  readonly range: Range;
  /** The Turn row the match belongs to, or null when the text sits outside one. */
  readonly turn: number | null;
  /** The host's stable conversation-node key, when the row exposes one. */
  readonly nodeKey: string | null;
  /** The matched text. */
  readonly text: string;
}

/** What the panel drives. */
export interface HighlightHandle {
  /**
   * Rescan the transcript and paint both layers.
   * @param pattern - the pattern to find; a missing `g` flag is added.
   * @param index - which match is current (0-based); out of range paints none.
   * @returns the number of matches found in the DOM and their ranges.
   */
  apply(pattern: RegExp, index: number): { total: number; ranges: Range[]; spans: HighlightSpan[] };
  /**
   * Move the current-match layer without rescanning.
   *
   * Jumping between matches must not re-walk the transcript: the walk is the
   * expensive half, and re-running it on every Enter would make stepping through
   * a large conversation feel like a reload.
   * @param index - which match is current (0-based); out of range paints none.
   */
  setActive(index: number): void;
  /**
   * Paint one specific match as current.
   *
   * Stepping resolves the span by Turn and text rather than by position, so the
   * panel hands the range itself; a null clears the active layer without
   * touching the all-matches layer.
   * @param range - the match to emphasise.
   */
  setActiveRange(range: Range | null): void;
  /**
   * The spans from the most recent `apply`.
   *
   * The panel resolves a hit to a span after painting, and after a jump rescans,
   * without walking the transcript again.
   * @returns the painted matches with their Turn and text.
   */
  spans(): readonly HighlightSpan[];
  /** Remove both layers and the fallback rectangle. */
  clear(): void;
}

/**
 * Read the highlight globals, or report that they are missing.
 *
 * Read at call time rather than at module load: the client bundle is evaluated
 * before the page's globals are guaranteed, and a module-load read would freeze
 * a "missing" answer into every later call.
 * @returns the registry and constructor, or null when the API is unavailable.
 */
function highlightSurface(): HighlightSurface | null {
  const scope = globalThis as { CSS?: { highlights?: HighlightRegistryLike }; Highlight?: unknown };
  const registry = scope.CSS?.highlights;
  const ctor = scope.Highlight;
  if (registry === undefined || typeof ctor !== "function") return null;
  return { registry, ctor: ctor as HighlightSurface["ctor"] };
}

/**
 * Decide whether a node sits inside a subtree that must not be searched.
 *
 * Checked per text node by walking up to the scan root rather than by pruning
 * the walk, because a `TreeWalker` has no skip-subtree operation and the
 * ancestor walk is both simpler and cheap at this depth.
 * @param node - the candidate text node.
 * @param scope - the scan root; the walk stops there.
 * @returns true when the node must be ignored.
 */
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

/**
 * Find the element that owns the line a text node sits on.
 *
 * The nearest block or host row, not the nearest element: `<strong>` is inline,
 * so text inside it belongs to the paragraph around it and a match may cross the
 * boundary. Two text nodes with the same line root are on the same line.
 * @param node - the text node.
 * @param scope - the scan root, returned when nothing nearer qualifies.
 * @returns the line-owning element.
 */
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
 * Concatenate the searchable text and record where each node landed.
 *
 * A separator is inserted when the line changes, and also when a `<br>` was
 * passed since the previous text node: a hard break ends a line just as a block
 * boundary does, and without the separator a pattern could match across it.
 * @param scope - the element to scan.
 * @param doc - the document that owns the walker.
 * @returns the haystack and its segment map.
 */
function collectHaystacks(scope: Element, doc: Document): Haystack[] {
  // 1 = SHOW_ELEMENT, 4 = SHOW_TEXT. Elements are visited only to notice `<br>`.
  const walker = doc.createTreeWalker(scope, 1 | 4);
  // One haystack per rendered line, not one for the whole transcript. The host
  // scans each event line by line, so `^` and `$` mean line start and line end
  // there; a single global haystack would make them mean transcript start and
  // end, and the two counts would disagree on any multi-line conversation.
  const haystacks: Haystack[] = [];
  let parts: string[] = [];
  let segments: Segment[] = [];
  let offset = 0;
  let previousLine: Element | null = null;
  let pendingBreak = false;
  let lineRoot: Element | null = null;
  const excluded = new WeakMap<Element, boolean>();

  /** Close the line being accumulated, if it holds any text. */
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
    // An empty node carries no text and would only add a zero-width segment.
    if (value === "") continue;

    const line = lineRootOf(text, scope);
    // A block boundary or a hard break ends the line. Inline elements
    // (`<strong>`, `<code>`, links) do not, so a match may still cross them.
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

/**
 * Read the Turn number a row belongs to.
 * @param element - the line's owning element.
 * @returns the Turn number, or null when the row is not inside a Turn.
 */
function turnOf(element: Element): number | null {
  const row = element.closest("[data-chat-turn]");
  const raw = row?.getAttribute("data-chat-turn");
  if (raw === null || raw === undefined) return null;
  const value = Number.parseInt(raw, 10);
  return Number.isFinite(value) ? value : null;
}

/**
 * Ensure the pattern is global.
 *
 * `exec` only advances `lastIndex` on a global regex; a caller that passes a
 * plain `RegExp` would otherwise loop on the first match forever. The source and
 * every other flag are preserved, so the caller's semantics are unchanged.
 * @param pattern - the caller's pattern.
 * @returns a global copy.
 */
function globalize(pattern: RegExp): RegExp {
  return pattern.flags.includes("g") ? pattern : new RegExp(pattern.source, `${pattern.flags}g`);
}

/**
 * Step past a zero-width match by one whole code point.
 *
 * A zero-width match (`(?=a)`, `x*`) leaves `lastIndex` where it was, so the next
 * `exec` returns the same match and the walk never ends. Advancing by one UTF-16
 * unit is not enough on its own: with the `u` flag a regex refuses to start
 * inside a surrogate pair and snaps `lastIndex` back to the high half, which
 * parks the walk on an emoji forever. Stepping by the code point's own width is
 * what makes the index strictly increase.
 * @param text - the haystack.
 * @param lastIndex - where the zero-width match ended.
 * @returns the next index to try.
 */
function advancePastZeroWidth(text: string, lastIndex: number): number {
  const codePoint = text.codePointAt(lastIndex);
  return lastIndex + (codePoint !== undefined && codePoint > 0xffff ? 2 : 1);
}

/**
 * Run the pattern over the haystack and return every match's offsets.
 * @param haystack - the concatenated text.
 * @param pattern - a global regex.
 * @returns `[start, end)` pairs in haystack coordinates.
 */
function matchOffsets(haystack: string, pattern: RegExp): Array<readonly [number, number]> {
  const found: Array<readonly [number, number]> = [];
  pattern.lastIndex = 0;
  let previousIndex = -1;

  for (;;) {
    const match = pattern.exec(haystack);
    if (match === null) break;
    // Whatever the engine does with `lastIndex`, a walk that stops moving is
    // over. A consuming match always advances, so this cannot cut a real match.
    if (match.index === previousIndex) break;
    previousIndex = match.index;
    found.push([match.index, match.index + match[0].length]);
    if (match[0].length === 0) pattern.lastIndex = advancePastZeroWidth(haystack, pattern.lastIndex);
    if (pattern.lastIndex > haystack.length) break;
  }

  return found;
}

/** The first segment that still has characters at or after `offset`. */
function firstSegmentAtOrAfter(segments: readonly Segment[], offset: number): Segment | undefined {
  for (const segment of segments) if (segment.end > offset) return segment;
  return undefined;
}

/**
 * The segment an end offset lands in.
 *
 * `start <= offset`, not `start < offset`: a zero-width match at haystack offset
 * 0 has both endpoints at 0, and the strict form finds no segment at all, which
 * silently drops the first match of every lookahead pattern. Treating the offset
 * as a caret position (a segment contains it when `start <= offset <= end`) is
 * also what makes a match that ends exactly on a segment boundary resolve to the
 * boundary rather than to the text before it.
 */
function lastSegmentAtOrBefore(segments: readonly Segment[], offset: number): Segment | undefined {
  for (let index = segments.length - 1; index >= 0; index -= 1) {
    const segment = segments[index];
    if (segment !== undefined && segment.start <= offset) return segment;
  }
  return undefined;
}

/** Clamp a node-relative offset into the node's own text. */
function clampOffset(value: number, length: number): number {
  return value < 0 ? 0 : value > length ? length : value;
}

/**
 * Map one haystack offset pair onto a DOM range.
 *
 * A pair that spans segments becomes a single range whose endpoints sit in
 * different nodes: ranges are allowed to cross element boundaries, and splitting
 * it into one range per node would leave the highlight visibly broken at every
 * inline element.
 * @param doc - the document that owns the range.
 * @param segments - the segment map.
 * @param start - haystack start offset.
 * @param end - haystack end offset.
 * @returns the range, or undefined when the offsets fall outside the text.
 */
function rangeFor(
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

/**
 * Read the first client rectangle of a range, when the platform can measure.
 *
 * jsdom and any non-layout environment answer nothing here, and a fallback that
 * threw on that would take the whole search down on a platform where it merely
 * cannot draw.
 * @param range - the range to measure.
 * @returns the first rectangle, or undefined when measurement is unavailable.
 */
function firstRect(range: Range): DOMRect | undefined {
  const measure = (range as { getClientRects?: () => ArrayLike<DOMRect> }).getClientRects;
  if (typeof measure !== "function") return undefined;
  const rects = measure.call(range);
  return rects.length > 0 ? rects[0] : undefined;
}

/**
 * Create a highlighter over one transcript root.
 * @param root - the element to scan; defaults to the document body.
 * @returns the handle the panel drives.
 */
export function createHighlighter(root?: HTMLElement): HighlightHandle {
  const owner: Document | undefined =
    root?.ownerDocument ?? (globalThis as { document?: Document }).document;
  if (owner === undefined) throw new Error("dsh-chat-search: no document to highlight in");
  // Rebound as non-optional so the closures below capture a definite document:
  // a `Document | undefined` captured by a hoisted function loses the narrowing
  // that the throw above establishes.
  const doc: Document = owner;
  const scope: Element = root ?? doc.body;

  let ranges: Range[] = [];
  let spans: HighlightSpan[] = [];
  let activeIndex = -1;
  /** A match selected by identity rather than by position; wins when set. */
  let activeRange: Range | null = null;
  let overlay: HTMLElement | null = null;

  function removeOverlay(): void {
    doc.removeEventListener("scroll", positionOverlay, true);
    doc.defaultView?.removeEventListener("resize", positionOverlay);
    overlay?.remove();
    overlay = null;
  }

  /**
   * The fallback rectangle, created on first use.
   *
   * One element is enough because only the current match is drawn in fallback
   * mode; painting every match would need one box per match and would put the
   * cost of a large result set back into the DOM.
   * @returns the rectangle element.
   */
  function ensureOverlay(): HTMLElement {
    if (overlay !== null) return overlay;
    const element = doc.createElement("div");
    element.setAttribute(OVERLAY_ATTRIBUTE, "");
    element.style.position = "fixed";
    element.style.pointerEvents = "none";
    element.style.zIndex = OVERLAY_Z_INDEX;
    doc.body.append(element);
    overlay = element;
    doc.addEventListener("scroll", positionOverlay, { capture: true, passive: true });
    doc.defaultView?.addEventListener("resize", positionOverlay);
    return element;
  }

  /** Position the fallback rectangle over the current range, if measurable. */
  function positionOverlay(): void {
    const range = activeRange ?? (activeIndex >= 0 ? ranges[activeIndex] : undefined);
    if (range === undefined) {
      removeOverlay();
      return;
    }
    const element = ensureOverlay();
    const rect = firstRect(range);
    element.hidden = rect === undefined;
    if (rect === undefined) return;
    element.style.left = `${rect.left}px`;
    element.style.top = `${rect.top}px`;
    element.style.width = `${rect.width}px`;
    element.style.height = `${rect.height}px`;
  }

  /** Paint the current-match layer on whichever path this platform supports. */
  function paintActive(): void {
    const surface = highlightSurface();
    if (surface === null) {
      positionOverlay();
      return;
    }
    const range = activeRange ?? (activeIndex >= 0 ? ranges[activeIndex] : undefined);
    if (range === undefined) {
      surface.registry.delete(HIGHLIGHT_ACTIVE);
      return;
    }
    surface.registry.set(HIGHLIGHT_ACTIVE, new surface.ctor(range));
  }

  /** Paint every match on whichever path this platform supports. */
  function paintAll(): void {
    const surface = highlightSurface();
    // The fallback draws only the current match, so the all-layer has nothing to
    // do there; leaving the registry untouched is what keeps the two paths from
    // half-applying on a platform that has one and not the other.
    if (surface === null) return;
    surface.registry.set(HIGHLIGHT_ALL, new surface.ctor(...ranges));
  }

  return {
    apply(pattern: RegExp, index: number): {
      total: number;
      ranges: Range[];
      spans: HighlightSpan[];
    } {
      const regex = globalize(pattern);
      const built: HighlightSpan[] = [];
      // Line order is document order, so appending per line keeps the ranges in
      // the order the reader sees them.
      for (const haystack of collectHaystacks(scope, doc)) {
        const turn = turnOf(haystack.root);
        const nodeKey = haystack.root.closest("[data-chat-node-key]")?.getAttribute("data-chat-node-key") ?? null;
        for (const [start, end] of matchOffsets(haystack.text, regex)) {
          const range = rangeFor(doc, haystack.segments, start, end);
          if (range === undefined) continue;
          built.push({ range, turn, nodeKey, text: haystack.text.slice(start, end) });
        }
      }
      spans = built;
      ranges = built.map(span => span.range);
      // A range picked from the previous scan belongs to nodes that may have been
      // replaced by the paging that triggered this rescan; keeping it would paint
      // an active layer over a detached node.
      activeRange = null;
      activeIndex = index >= 0 && index < ranges.length ? index : -1;
      paintAll();
      paintActive();
      return { total: ranges.length, ranges, spans };
    },

    setActive(index: number): void {
      activeRange = null;
      activeIndex = index >= 0 && index < ranges.length ? index : -1;
      paintActive();
    },

    setActiveRange(range: Range | null): void {
      activeRange = range;
      activeIndex = -1;
      paintActive();
    },

    spans(): readonly HighlightSpan[] {
      return spans;
    },

    clear(): void {
      const surface = highlightSurface();
      if (surface !== null) {
        surface.registry.delete(HIGHLIGHT_ALL);
        surface.registry.delete(HIGHLIGHT_ACTIVE);
      }
      removeOverlay();
      ranges = [];
      spans = [];
      activeRange = null;
      activeIndex = -1;
    },
  };
}
