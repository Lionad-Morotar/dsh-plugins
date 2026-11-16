/**
 * The bounded regular-expression scan behind `/chat-search/api/search`.
 *
 * Why this exists at all: the host's own `sessionQuery.searchEvents` is backed
 * by FTS, and `filterEvents`' text clause is a literal substring scan. Neither
 * can answer "every place this pattern matches", which is what the panel counts
 * and jumps through, so the scan runs here over `readSession`'s full log.
 *
 * Every bound in this file exists because the pattern comes from a text field
 * the user types into, and the corpus is an unbounded session log. A pattern is
 * allowed to be expensive; it is not allowed to be unbounded.
 */
import { extractTexts, type ExtractedText, type TextKind } from "./extract.ts";

/**
 * Hits recorded per event.
 *
 * A single event can legitimately contain hundreds of matches (a pasted log, a
 * generated file), but the panel only ever shows a window around the current
 * one, so the tail past this count is counted and not stored. 50 is enough for
 * the counter to stay honest on ordinary events without letting one pathological
 * event fill the whole response.
 */
export const MAX_HITS_PER_EVENT = 50;

/** Hits a caller may ask for when it does not say. */
export const DEFAULT_MAX_HITS = 1000;

/**
 * Hard ceiling on `maxHits`.
 *
 * The response is JSON over the local web server, and the client renders a list
 * from it, so the real limit is what stays responsive rather than what the
 * server can serialise. 5000 is roughly an order of magnitude past any count a
 * person navigates by hand.
 */
export const MAX_HITS_CEILING = 5000;

/**
 * Total characters of event text one request may scan.
 *
 * 8 MiB is about two million CJK characters or eight million ASCII ones, which
 * covers a long session's visible text several times over. Past it the scan
 * stops and reports `truncated`, because the alternative is a request whose cost
 * is set by the size of the session rather than by the pattern.
 */
export const MAX_SCAN_CHARS = 8 * 1024 * 1024;

/** Characters of context kept on each side of a hit. */
export const SNIPPET_CONTEXT = 40;

/** Upper bound on a snippet, after context is joined and newlines collapsed. */
export const SNIPPET_MAX_CHARS = 120;

/** How the caller wants the pattern interpreted. */
export type SearchMode = "literal" | "regex";

/** One match, as the wire carries it. */
export interface SearchHit {
  readonly seq: number;
  readonly turn: number | null;
  readonly kind: TextKind;
  readonly start: number;
  readonly end: number;
  readonly snippet: string;
}

/** A validated, compiled request. */
export interface CompiledQuery {
  readonly regex: RegExp;
  readonly maxHits: number;
}

/** The scan's answer, before it becomes a wire body. */
export interface ScanResult {
  readonly total: number;
  readonly truncated: boolean;
  readonly hits: SearchHit[];
  readonly scannedEvents: number;
}

/** Why a pattern could not be compiled. */
export interface PatternError {
  readonly error: "invalid-pattern";
  readonly message: string;
}

/**
 * Escape a literal pattern so it matches itself.
 *
 * `mode: "literal"` is the default because a search box that throws on `(` is a
 * search box nobody trusts. Only the characters that would change the meaning of
 * the compiled expression are escaped; everything else passes through, so the
 * common case stays readable in a stack trace.
 * @param value - the user's literal text.
 * @returns the same text as a regex source.
 */
export function escapeLiteral(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
}

/**
 * Compile a request's pattern, or explain why it cannot be compiled.
 *
 * `wholeWord` wraps the pattern in `\b` only in literal mode. In regex mode the
 * caller is writing the expression, and wrapping it would silently change what
 * their anchors and alternations mean; a user who wants word boundaries there
 * writes them.
 * @param pattern - the pattern as typed.
 * @param mode - literal or regex.
 * @param caseSensitive - when false the `i` flag is added.
 * @param wholeWord - when true (literal only) the pattern is wrapped in `\b`.
 * @returns the compiled expression, or a pattern error.
 */
export function compilePattern(
  pattern: string,
  mode: SearchMode,
  caseSensitive: boolean,
  wholeWord: boolean,
): { regex: RegExp } | PatternError {
  const source = mode === "literal" ? escapeLiteral(pattern) : pattern;
  const wrapped = wholeWord && mode === "literal" ? `\\b${source}\\b` : source;
  const flags = caseSensitive ? "gu" : "giu";
  try {
    return { regex: new RegExp(wrapped, flags) };
  } catch (error) {
    return {
      error: "invalid-pattern",
      message: error instanceof Error ? error.message : "pattern could not be compiled",
    };
  }
}

/**
 * Build the context string shown beside a hit.
 *
 * Newlines are collapsed because the panel renders a snippet on one line, and a
 * snippet that kept them would either break the row or be silently truncated by
 * CSS. The window is taken before collapsing so the character count stays
 * proportional to the surrounding text rather than to its line breaks.
 * @param text - the event text the hit was found in.
 * @param start - hit start offset.
 * @param end - hit end offset.
 * @returns at most {@link SNIPPET_MAX_CHARS} characters, on one line.
 */
export function snippetOf(text: string, start: number, end: number): string {
  const from = Math.max(0, start - SNIPPET_CONTEXT);
  const to = Math.min(text.length, end + SNIPPET_CONTEXT);
  const collapsed = text.slice(from, to).replace(/\s+/gu, " ").trim();
  return collapsed.length <= SNIPPET_MAX_CHARS ? collapsed : collapsed.slice(0, SNIPPET_MAX_CHARS);
}

/** Mutable scan state, kept out of the recursive signature. */
interface ScanState {
  readonly regex: RegExp;
  readonly maxHits: number;
  readonly hits: SearchHit[];
  /** True hits found, including those past the per-event and total caps. */
  total: number;
  truncated: boolean;
  scannedChars: number;
  scannedEvents: number;
}

/**
 * Advance `lastIndex` past a zero-width match, one whole code point at a time.
 *
 * The width matters. A regex compiled with `u` refuses to start a match inside a
 * surrogate pair: if `lastIndex` lands on the low half of an astral character
 * (an emoji, a rare CJK ideograph), `exec` snaps it back to the high half and
 * returns the same match again. Advancing by one UTF-16 unit therefore parks the
 * scan on the emoji forever, which is a hang rather than a wrong answer. Stepping
 * by the code point's own width is what makes the walk strictly increasing.
 * @param text - the text being scanned.
 * @param lastIndex - the index the zero-width match ended at.
 * @returns the next index to try.
 */
function advancePastZeroWidth(text: string, lastIndex: number): number {
  const codePoint = text.codePointAt(lastIndex);
  return lastIndex + (codePoint !== undefined && codePoint > 0xffff ? 2 : 1);
}

/**
 * Scan one text unit, appending hits while the caps allow.
 *
 * The `lastIndex` bump is the whole reason this is a loop rather than
 * `matchAll`: a zero-width pattern (`(?=a)`, `x*`, an empty alternation) matches
 * without consuming, so `exec` would return the same index forever and the
 * request would never finish. A global regex is required for `lastIndex` to be
 * honoured at all.
 * @param state - the running scan state.
 * @param unit - one extracted text unit.
 */
function scanUnit(state: ScanState, unit: ExtractedText): void {
  const { regex } = state;
  regex.lastIndex = 0;
  let perEvent = 0;
  let previousIndex = -1;

  for (;;) {
    const match = regex.exec(unit.text);
    if (match === null) break;

    // Belt and braces for the surrogate case above: whatever the engine does
    // with `lastIndex`, a scan that stops moving is over. This cannot fire on a
    // consuming match, because those always advance the index.
    if (match.index === previousIndex) break;
    previousIndex = match.index;

    state.total += 1;
    if (perEvent < MAX_HITS_PER_EVENT && state.hits.length < state.maxHits) {
      const start = match.index;
      const end = start + match[0].length;
      state.hits.push({
        seq: unit.seq,
        turn: unit.turn,
        kind: unit.kind,
        start,
        end,
        snippet: snippetOf(unit.text, start, end),
      });
      perEvent += 1;
    } else if (state.hits.length >= state.maxHits) {
      state.truncated = true;
    }

    // A zero-width match leaves `lastIndex` where it was, so the next `exec`
    // would return the same match. Step past it by hand.
    if (match[0].length === 0) regex.lastIndex = advancePastZeroWidth(unit.text, regex.lastIndex);
    if (regex.lastIndex > unit.text.length) break;
  }
}

/**
 * Scan extracted text units with a compiled query.
 *
 * `scannedEvents` counts the events whose text was actually walked, not the
 * events in the log: the client reconciles its DOM count against this number,
 * and the difference between "not loaded" and "not scanned" has to stay visible.
 * @param units - text units from {@link extractTexts}.
 * @param query - the compiled pattern and the caller's hit cap.
 * @returns totals, the capped hit list, and whether anything was cut.
 */
export function scanTexts(units: readonly ExtractedText[], query: CompiledQuery): ScanResult {
  const state: ScanState = {
    regex: query.regex,
    maxHits: query.maxHits,
    hits: [],
    total: 0,
    truncated: false,
    scannedChars: 0,
    scannedEvents: 0,
  };

  for (const unit of units) {
    // Checked per unit rather than per character: the budget exists to bound the
    // request, and one event is the smallest unit that can be skipped whole.
    if (state.scannedChars + unit.text.length > MAX_SCAN_CHARS) {
      state.truncated = true;
      break;
    }
    state.scannedChars += unit.text.length;
    state.scannedEvents += 1;
    scanUnit(state, unit);
  }

  return {
    total: state.total,
    truncated: state.truncated,
    hits: state.hits,
    scannedEvents: state.scannedEvents,
  };
}

/**
 * Extract and scan a raw event log in one step.
 * @param events - the log as `readSession` returned it.
 * @param query - the compiled pattern and hit cap.
 * @returns the scan result.
 */
export function searchEvents(events: readonly unknown[], query: CompiledQuery): ScanResult {
  return scanTexts(extractTexts(events), query);
}
