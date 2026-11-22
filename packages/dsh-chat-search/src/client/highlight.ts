/**
 * Highlight engine for in-conversation search.
 *
 * Uses the CSS Custom Highlight API so matches paint without mutating the
 * host's keyed transcript DOM (which would break scroll anchoring). Falls back
 * to a single fixed overlay box for the active match when the API is absent.
 *
 * @module dsh-chat-search/highlight
 */
import {
  collectHaystacks,
  firstRect,
  globalize,
  matchOffsets,
  rangeFor,
  turnOf,
} from "./highlight/haystack.ts";

/** Registry name for every match in the transcript. */
export const HIGHLIGHT_ALL = "chat-search-all";

/** Registry name for the match the panel is currently pointing at. */
export const HIGHLIGHT_ACTIVE = "chat-search-active";

/** Marker attribute for the fallback active-match rectangle. */
export const OVERLAY_ATTRIBUTE = "data-chat-search-overlay";

const OVERLAY_Z_INDEX = "0";

/** CSS custom properties exported so the stylesheet and themes can style both layers. */
export const HIGHLIGHT_STYLE_VARS = {
  all: "--dsh-chat-search-all",
  active: "--dsh-chat-search-active",
} as const;

interface HighlightRegistryLike {
  set(name: string, highlight: unknown): void;
  delete(name: string): boolean;
}

interface HighlightSurface {
  readonly registry: HighlightRegistryLike;
  readonly ctor: new (...ranges: Range[]) => unknown;
}

/** One painted match with the identity facts a jump needs to find it again. */
export interface HighlightSpan {
  readonly range: Range;
  readonly turn: number | null;
  readonly nodeKey: string | null;
  readonly text: string;
}

/** Handle driven by the search panel. */
export interface HighlightHandle {
  apply(pattern: RegExp, index: number): { total: number; ranges: Range[]; spans: HighlightSpan[] };
  setActive(index: number): void;
  setActiveRange(range: Range | null): void;
  spans(): readonly HighlightSpan[];
  clear(): void;
}

function highlightSurface(): HighlightSurface | null {
  const scope = globalThis as { CSS?: { highlights?: HighlightRegistryLike }; Highlight?: unknown };
  const registry = scope.CSS?.highlights;
  const ctor = scope.Highlight;
  if (registry === undefined || typeof ctor !== "function") return null;
  return { registry, ctor: ctor as HighlightSurface["ctor"] };
}

/**
 * Unconditionally clear both highlight registry entries and any fallback overlay.
 * Safe to call during teardown even if no highlighter was ever instantiated.
 */
export function clearHighlightRegistry(doc?: Document): void {
  const scope = globalThis as {
    CSS?: { highlights?: { delete(name: string): boolean } };
  };
  const registry = scope.CSS?.highlights;
  if (registry !== undefined) {
    registry.delete(HIGHLIGHT_ALL);
    registry.delete(HIGHLIGHT_ACTIVE);
  }
  if (doc !== undefined) {
    for (const node of doc.querySelectorAll(`[${OVERLAY_ATTRIBUTE}]`)) node.remove();
  }
}

/** Create a highlighter over one transcript root (defaults to `document.body`). */
export function createHighlighter(root?: HTMLElement): HighlightHandle {
  const owner: Document | undefined =
    root?.ownerDocument ?? (globalThis as { document?: Document }).document;
  if (owner === undefined) throw new Error("dsh-chat-search: no document to highlight in");
  const doc: Document = owner;
  const scope: Element = root ?? doc.body;

  let ranges: Range[] = [];
  let spans: HighlightSpan[] = [];
  let activeIndex = -1;
  let activeRange: Range | null = null;
  let overlay: HTMLElement | null = null;

  function removeOverlay(): void {
    doc.removeEventListener("scroll", positionOverlay, true);
    doc.defaultView?.removeEventListener("resize", positionOverlay);
    overlay?.remove();
    overlay = null;
  }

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

  function paintAll(): void {
    const surface = highlightSurface();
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
      for (const haystack of collectHaystacks(scope, doc)) {
        const turn = turnOf(haystack.root);
        const nodeKey =
          haystack.root.closest("[data-chat-node-key]")?.getAttribute("data-chat-node-key") ?? null;
        for (const [start, end] of matchOffsets(haystack.text, regex)) {
          const range = rangeFor(doc, haystack.segments, start, end);
          if (range === undefined) continue;
          built.push({ range, turn, nodeKey, text: haystack.text.slice(start, end) });
        }
      }
      spans = built;
      ranges = built.map(span => span.range);
      // Drop any range selected from a previous scan whose nodes may have detached.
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
      clearHighlightRegistry();
      removeOverlay();
      ranges = [];
      spans = [];
      activeRange = null;
      activeIndex = -1;
    },
  };
}
