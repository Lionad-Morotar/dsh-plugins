/**
 * Identity-based match resolution between host hits and rendered DOM spans.
 *
 * Expanding collapsed steps or paging history adds matches around the active
 * one, shifting plain array indices. Naming a match by `(nodeKey, text,
 * occurrence)` keeps stepping stable across DOM rescans.
 */
import type { HighlightSpan } from "../highlight.ts";
import type { HostHit } from "./protocol.ts";

/** Stable identity of one painted DOM match. */
export interface LocalAnchor {
  readonly nodeKey: string | null;
  readonly text: string;
  readonly occurrence: number;
}

/** Name a painted span by its host node, text, and occurrence within that node. */
export function anchorOf(span: HighlightSpan, spans: readonly HighlightSpan[]): LocalAnchor {
  const same = spans.filter(
    candidate => candidate.nodeKey === span.nodeKey && candidate.text === span.text,
  );
  return { nodeKey: span.nodeKey, text: span.text, occurrence: Math.max(0, same.indexOf(span)) };
}

/** Find the span a saved anchor names in a freshly scanned list. */
export function spanOfAnchor(
  anchor: LocalAnchor | null,
  spans: readonly HighlightSpan[],
): HighlightSpan | null {
  if (anchor === null) return null;
  const same = spans.filter(span => span.nodeKey === anchor.nodeKey && span.text === anchor.text);
  return same[anchor.occurrence] ?? null;
}

/** Find the span whose Range endpoints match `range` exactly. */
export function spanAtRange(spans: readonly HighlightSpan[], range: Range): HighlightSpan | null {
  return (
    spans.find(
      span =>
        span.range.startContainer === range.startContainer
        && span.range.startOffset === range.startOffset
        && span.range.endContainer === range.endContainer
        && span.range.endOffset === range.endOffset,
    ) ?? null
  );
}

/** Resolve a host hit within its conversation node without guessing across Turns. */
export function spanForHostHit(
  hit: HostHit,
  index: number,
  hostHits: readonly HostHit[],
  spans: readonly HighlightSpan[],
): HighlightSpan | null {
  if (typeof hit.text !== "string") return null;
  const sameIdentity = (other: HostHit): boolean =>
    other.text === hit.text
    && (hit.nodeKey === undefined
      ? hit.turn !== null && other.nodeKey === undefined && other.turn === hit.turn
      : other.nodeKey === hit.nodeKey);
  const pool = spans.filter(
    span =>
      span.text === hit.text
      && (hit.nodeKey === undefined
        ? hit.turn !== null && span.turn === hit.turn
        : span.nodeKey === hit.nodeKey),
  );
  const matchingHits = hostHits.filter(sameIdentity);
  if (pool.length === 0 || pool.length !== matchingHits.length) return null;
  if (hit.nodeKey === undefined && pool.length !== 1) return null;
  const occurrence = hostHits.slice(0, index).filter(sameIdentity).length;
  return pool[occurrence] ?? null;
}
