/**
 * Bounded regular-expression scan behind `/chat-search/api/search`.
 *
 * The host's `sessionQuery.searchEvents` is FTS-backed and `filterEvents` is a
 * literal scan; neither can enumerate every regex match across a session log.
 * Every bound here ensures a user-supplied pattern can be expensive without
 * ever becoming unbounded.
 */
import {
  advancePastZeroWidth,
  compileSearchPattern,
  escapeLiteral,
  type PatternError,
  type SearchMode,
} from "../pattern.ts";
import {
  DEFAULT_SCAN_BUDGET_BYTES,
  DEFAULT_SCAN_BUDGET_MS,
  MAX_UNIT_CHARS,
  resolveScanBudget,
  resolveUnitCeiling,
  type ResolvedScanBudget,
  type ScanBudget,
  type StopReason,
} from "./budget.ts";
import { extractTexts, type ExtractedText, type TextKind } from "./extract.ts";

export {
  DEFAULT_SCAN_BUDGET_BYTES,
  DEFAULT_SCAN_BUDGET_MS,
  MAX_UNIT_CHARS,
  escapeLiteral,
  resolveScanBudget,
  resolveUnitCeiling,
  type PatternError,
  type ResolvedScanBudget,
  type ScanBudget,
  type SearchMode,
  type StopReason,
};

/** Hits stored per event; overflow is still counted toward `total`. */
export const MAX_HITS_PER_EVENT = 50;

/** Default `maxHits` when the caller omits one. */
export const DEFAULT_MAX_HITS = 1000;

/** Hard ceiling on `maxHits` to keep JSON transport and client lists responsive. */
export const MAX_HITS_CEILING = 5000;

/** Characters of context kept on each side of a hit snippet. */
export const SNIPPET_CONTEXT = 40;

/** Upper bound on a single-line snippet length. */
export const SNIPPET_MAX_CHARS = 120;

/** One match as returned over the wire. */
export interface SearchHit {
  readonly seq: number;
  readonly turn: number | null;
  readonly kind: TextKind;
  /** Host chat node identity, when known from the source event. */
  readonly nodeKey?: string;
  readonly start: number;
  readonly end: number;
  readonly snippet: string;
  /** Exact matched text so the client can locate the occurrence inside its row. */
  readonly text: string;
}

/** A validated, compiled scan request. */
export interface CompiledQuery {
  readonly regex: RegExp;
  readonly maxHits: number;
  readonly budget?: ScanBudget;
  readonly maxUnitChars?: number;
  readonly now?: () => number;
}

/** Result of scanning extracted text units before HTTP serialisation. */
export interface ScanResult {
  readonly total: number;
  readonly truncated: boolean;
  readonly hits: SearchHit[];
  readonly scannedEvents: number;
  readonly scannedChars: number;
  readonly totalChars: number;
  readonly stopReason: StopReason | null;
  readonly unitTruncated: boolean;
}

/** Compile a search query's pattern, delegating to the shared pattern helper. */
export function compilePattern(
  pattern: string,
  mode: SearchMode,
  caseSensitive: boolean,
  wholeWord: boolean,
): { regex: RegExp } | PatternError {
  return compileSearchPattern(pattern, mode, caseSensitive, wholeWord);
}

/** Build a single-line context snippet around one hit offset pair. */
export function snippetOf(text: string, start: number, end: number): string {
  const from = Math.max(0, start - SNIPPET_CONTEXT);
  const to = Math.min(text.length, end + SNIPPET_CONTEXT);
  const collapsed = text.slice(from, to).replace(/\s+/gu, " ").trim();
  return collapsed.length <= SNIPPET_MAX_CHARS ? collapsed : collapsed.slice(0, SNIPPET_MAX_CHARS);
}

interface ScanState {
  readonly regex: RegExp;
  readonly maxHits: number;
  readonly hits: SearchHit[];
  total: number;
  stopReason: StopReason | null;
  hitCapReached: boolean;
  eventHitCapReached: boolean;
  unitTruncated: boolean;
  readonly maxUnitChars: number;
  scannedChars: number;
  scannedEvents: number;
}

/**
 * Scan one text unit line by line so `^` and `$` match line boundaries, keeping
 * host counts aligned with the client's per-line DOM scan.
 */
function scanUnit(state: ScanState, unit: ExtractedText): void {
  const { regex } = state;
  const ceiling = state.maxUnitChars;
  const text = unit.text.length > ceiling ? unit.text.slice(0, ceiling) : unit.text;
  if (unit.text.length > ceiling) state.unitTruncated = true;

  let perEvent = 0;
  let lineStart = 0;
  for (;;) {
    const newline = text.indexOf("\n", lineStart);
    const lineEnd = newline === -1 ? text.length : newline;
    const line = text.slice(lineStart, lineEnd);

    regex.lastIndex = 0;
    let previousIndex = -1;
    for (;;) {
      const match = regex.exec(line);
      if (match === null) break;
      if (match.index === previousIndex) break;
      previousIndex = match.index;

      state.total += 1;
      if (perEvent < MAX_HITS_PER_EVENT && state.hits.length < state.maxHits) {
        const start = lineStart + match.index;
        const end = start + match[0].length;
        state.hits.push({
          seq: unit.seq,
          turn: unit.turn,
          kind: unit.kind,
          ...(unit.nodeKey === undefined ? {} : { nodeKey: unit.nodeKey }),
          start,
          end,
          snippet: snippetOf(text, start, end),
          text: match[0],
        });
        perEvent += 1;
      } else if (perEvent >= MAX_HITS_PER_EVENT) {
        state.eventHitCapReached = true;
      } else {
        state.hitCapReached = true;
      }

      if (match[0].length === 0) regex.lastIndex = advancePastZeroWidth(line, regex.lastIndex);
      if (regex.lastIndex > line.length) break;
    }

    if (newline === -1) break;
    lineStart = newline + 1;
    if (lineStart > text.length) break;
  }
}

/** Scan extracted text units under character and wall-clock budgets. */
export function scanTexts(units: readonly ExtractedText[], query: CompiledQuery): ScanResult {
  const budget = resolveScanBudget(query.budget);
  const now = query.now ?? Date.now;
  const startedAt = now();
  const state: ScanState = {
    regex: query.regex,
    maxHits: query.maxHits,
    hits: [],
    total: 0,
    stopReason: null,
    hitCapReached: false,
    eventHitCapReached: false,
    unitTruncated: false,
    maxUnitChars: resolveUnitCeiling(query.maxUnitChars),
    scannedChars: 0,
    scannedEvents: 0,
  };

  let totalChars = 0;
  for (const unit of units) totalChars += unit.text.length;

  for (const unit of units) {
    const searchableChars = Math.min(unit.text.length, Math.trunc(state.maxUnitChars));
    if (state.scannedChars + searchableChars > budget.bytes) {
      state.stopReason ??= "char-budget";
      break;
    }
    if (now() - startedAt >= budget.ms) {
      state.stopReason ??= "time-budget";
      break;
    }
    state.scannedChars += searchableChars;
    state.scannedEvents += 1;
    scanUnit(state, unit);
  }

  const stopReason: StopReason | null =
    state.stopReason ?? (state.hitCapReached ? "max-hits" : state.eventHitCapReached ? "event-hit-cap" : null);

  return {
    total: state.total,
    truncated: stopReason !== null,
    hits: state.hits,
    scannedEvents: state.scannedEvents,
    scannedChars: state.scannedChars,
    totalChars,
    stopReason,
    unitTruncated: state.unitTruncated,
  };
}

/** Extract and scan a raw event log in one step. */
export function searchEvents(events: readonly unknown[], query: CompiledQuery): ScanResult {
  return scanTexts(extractTexts(events), query);
}
