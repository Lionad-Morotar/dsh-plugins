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
import { wholeWordSource } from "../pattern.ts";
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
 * Default ceiling on characters of event text one request may scan.
 *
 * The product contract is that the panel's total equals the session's real hit
 * count, so this budget is a safety valve, not a working limit: it has to sit
 * above a long session's whole visible text rather than above a typical one. A
 * 29 MiB session is real (measured on this machine), and 32 MiB clears it with
 * room to spare while still bounding a pathological log. When it does fire, the
 * response says so through `stopReason` and `totalChars`, so the panel can
 * report "scanned 8.2 of 29.4 MiB" instead of an unexplained shortfall.
 */
export const DEFAULT_SCAN_BUDGET_BYTES = 32 * 1024 * 1024;

/**
 * Default ceiling on wall-clock time one request may spend scanning.
 *
 * The character budget cannot see a slow pattern: catastrophic backtracking on
 * a few short units costs seconds while consuming almost no text, so a
 * byte-only bound lets one request pin a core. This is the budget that actually
 * bounds latency, and 4000ms is chosen to stay under the client's own request
 * timeout while being far longer than any healthy scan (a 29 MiB session scans
 * in about 200ms).
 */
export const DEFAULT_SCAN_BUDGET_MS = 4000;

/**
 * Why a scan stopped before walking every unit.
 *
 * `event-hit-cap` is separate from `max-hits` because they mean different things
 * to the panel: `max-hits` is the caller's own budget on the list, while
 * `event-hit-cap` means one event alone held more hits than are storable, so the
 * total is right but some hits have no entry to jump to.
 */
export type StopReason = "char-budget" | "time-budget" | "max-hits" | "event-hit-cap";

/**
 * Longest text one `exec` is ever handed.
 *
 * The wall clock cannot bound a single `exec`: a catastrophically backtracking
 * pattern on one long input blocks the event loop for as long as it likes, and
 * Node is single-threaded, so the whole host goes unresponsive. The only bound
 * that actually holds is on the input size, because the worst-case blocking time
 * is a function of how much text the engine is given. 128 KiB is far above any
 * ordinary message body and far below anything that can stall the process.
 */
export const MAX_UNIT_CHARS = 128 * 1024;

/**
 * Resolve the per-unit ceiling, falling back when the override is unusable.
 * @param value - the configured value, if any.
 * @returns a positive finite ceiling.
 */
export function resolveUnitCeiling(value?: number): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : MAX_UNIT_CHARS;
}

/** The two budgets a scan runs under. */
export interface ScanBudget {
  /** Characters of event text the scan may walk. */
  readonly bytes?: number;
  /** Wall-clock milliseconds the scan may spend. */
  readonly ms?: number;
}

/** A budget with both fields resolved to usable numbers. */
export interface ResolvedScanBudget {
  readonly bytes: number;
  readonly ms: number;
}

/**
 * Resolve a partial budget, falling back per field.
 *
 * A budget arrives from a hand-edited `cordis.patch.yml`, so an unusable value
 * has to degrade to the default rather than throw: the row is loaded before
 * anyone can read a log explaining why it did not mount. Zero and negatives are
 * refused along with non-numbers because either would stop every scan at the
 * first unit, which looks like a broken search rather than a configured bound.
 * @param budget - the caller's overrides, possibly partial or absent.
 * @returns both budgets as usable numbers.
 */
export function resolveScanBudget(budget?: ScanBudget): ResolvedScanBudget {
  const usable = (value: number | undefined, fallback: number): number =>
    typeof value === "number" && Number.isFinite(value) && value > 0 ? value : fallback;
  return {
    bytes: usable(budget?.bytes, DEFAULT_SCAN_BUDGET_BYTES),
    ms: usable(budget?.ms, DEFAULT_SCAN_BUDGET_MS),
  };
}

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
  /** Host chat node identity, when known from the source event. */
  readonly nodeKey?: string;
  readonly start: number;
  readonly end: number;
  readonly snippet: string;
  /**
   * The exact text this hit matched.
   *
   * The client paints only what is rendered, so it cannot rebuild the host's hit
   * order; sending the matched string lets it find the same occurrence inside the
   * row the hit points at instead of guessing by position.
   */
  readonly text: string;
}

/** A validated, compiled request. */
export interface CompiledQuery {
  readonly regex: RegExp;
  readonly maxHits: number;
  /** Overrides for the two scan budgets; absent means the defaults. */
  readonly budget?: ScanBudget;
  /** Override for the per-unit text ceiling; absent means the default. */
  readonly maxUnitChars?: number;
  /**
   * Clock used for the wall-clock budget.
   *
   * Injected so the budget is testable without depending on machine speed: a
   * test can make the scan believe it has already run out of time.
   */
  readonly now?: () => number;
}

/** The scan's answer, before it becomes a wire body. */
export interface ScanResult {
  readonly total: number;
  readonly truncated: boolean;
  readonly hits: SearchHit[];
  readonly scannedEvents: number;
  /** Characters of text actually walked. */
  readonly scannedChars: number;
  /**
   * Characters of text the session has in total, measured over every unit
   * regardless of where the scan stopped. The panel needs both numbers to say
   * how much of the conversation the count covers.
   */
  readonly totalChars: number;
  /** Which bound cut the scan, or null when it walked everything. */
  readonly stopReason: StopReason | null;
  /**
   * True when at least one unit was longer than the per-unit ceiling and only
   * its first slice was searched. Separate from `stopReason` because the scan
   * keeps going afterwards: this is a hole in one unit, not a stop.
   */
  readonly unitTruncated: boolean;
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
 * `wholeWord` applies Unicode word boundaries only in literal mode. In regex mode the
 * caller is writing the expression, and wrapping it would silently change what
 * their anchors and alternations mean; a user who wants word boundaries there
 * writes them.
 * @param pattern - the pattern as typed.
 * @param mode - literal or regex.
 * @param caseSensitive - when false the `i` flag is added.
 * @param wholeWord - when true (literal only) the match must have Unicode word boundaries.
 * @returns the compiled expression, or a pattern error.
 */
export function compilePattern(
  pattern: string,
  mode: SearchMode,
  caseSensitive: boolean,
  wholeWord: boolean,
): { regex: RegExp } | PatternError {
  const source = mode === "literal" ? escapeLiteral(pattern) : pattern;
  const wrapped = wholeWord && mode === "literal" ? wholeWordSource(source) : source;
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
  /**
   * Why the scan stopped, or null while it is still walking everything.
   *
   * A single reason rather than a set of flags: the panel shows one sentence,
   * and a scan that ran out of text budget never gets far enough to also run out
   * of time, so the first bound to fire is the only one worth reporting.
   */
  stopReason: StopReason | null;
  /** Set once the hit list is full; only becomes the reason if nothing else fires. */
  hitCapReached: boolean;
  /** Set once one event held more hits than the per-event cap allows storing. */
  eventHitCapReached: boolean;
  /** Set once any unit was cut to the per-unit ceiling. */
  unitTruncated: boolean;
  /** The ceiling one unit's text is cut to before the engine sees it. */
  readonly maxUnitChars: number;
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
  // Cut before the engine ever sees it: the ceiling exists to bound one `exec`,
  // so it has to be applied to the input rather than to the elapsed time.
  const ceiling = state.maxUnitChars;
  const text = unit.text.length > ceiling ? unit.text.slice(0, ceiling) : unit.text;
  if (unit.text.length > ceiling) state.unitTruncated = true;

  let perEvent = 0;
  // Scanned line by line so `^` and `$` mean line start and line end, which is
  // what the client's per-line scan already means. One pass over the whole unit
  // would make `^` match only at the unit's start and the two counts would
  // disagree on any multi-line message.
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

      // Belt and braces for the surrogate case above: whatever the engine does
      // with `lastIndex`, a scan that stops moving is over. This cannot fire on a
      // consuming match, because those always advance the index.
      if (match.index === previousIndex) break;
      previousIndex = match.index;

      state.total += 1;
      if (perEvent < MAX_HITS_PER_EVENT && state.hits.length < state.maxHits) {
        // Offsets are reported in unit coordinates, so the line's own start has
        // to be added back before the client can slice the text.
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
        // This event alone holds more hits than are storable. Recorded apart
        // from the caller's own cap: the total stays true, but some hits have no
        // entry to jump to, and the panel has to be able to say so.
        state.eventHitCapReached = true;
      } else {
        // The list is full but the scan keeps counting, so the total stays true.
        // Recorded as the weakest reason: a budget found later is the more
        // important thing to report, because it also shortens the total.
        state.hitCapReached = true;
      }

      // A zero-width match leaves `lastIndex` where it was, so the next `exec`
      // would return the same match. Step past it by hand.
      if (match[0].length === 0) regex.lastIndex = advancePastZeroWidth(line, regex.lastIndex);
      if (regex.lastIndex > line.length) break;
    }

    if (newline === -1) break;
    lineStart = newline + 1;
    if (lineStart > text.length) break;
  }
}

/**
 * Scan extracted text units with a compiled query.
 *
 * `scannedEvents` counts the events whose text was actually walked, not the
 * events in the log: the client reconciles its DOM count against this number,
 * and the difference between "not loaded" and "not scanned" has to stay visible.
 *
 * Both budgets are checked at unit boundaries rather than inside the match loop.
 * That is the only granularity that can refuse work without corrupting it: a
 * unit's searchable slice is either walked whole or not at all, so `scannedChars`
 * always describes text that was really searched. The cost of the checkpoint is
 * small compared with scanning the unit.
 * @param units - text units from {@link extractTexts}.
 * @param query - the compiled pattern, the caller's hit cap and the budgets.
 * @returns totals, the capped hit list, and which bound cut the scan.
 */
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

  // Measured over every unit up front, because the panel reports coverage as
  // "scanned of total" and the total must not shrink with the scan.
  let totalChars = 0;
  for (const unit of units) totalChars += unit.text.length;

  for (const unit of units) {
    const searchableChars = Math.min(unit.text.length, Math.trunc(state.maxUnitChars));
    if (state.scannedChars + searchableChars > budget.bytes) {
      state.stopReason ??= "char-budget";
      break;
    }
    // Checked before the unit rather than after: the budget is a promise about
    // how long the request may take, and a unit already in progress cannot be
    // abandoned halfway without leaving the offsets meaningless.
    if (now() - startedAt >= budget.ms) {
      state.stopReason ??= "time-budget";
      break;
    }
    state.scannedChars += searchableChars;
    state.scannedEvents += 1;
    scanUnit(state, unit);
  }

  // A budget outranks the hit cap: it shortens the total as well as the list, so
  // reporting the cap instead would tell the panel the count is complete when it
  // is not. The cap only stands as the reason when the walk covered everything.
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

/**
 * Extract and scan a raw event log in one step.
 * @param events - the log as `readSession` returned it.
 * @param query - the compiled pattern and hit cap.
 * @returns the scan result.
 */
export function searchEvents(events: readonly unknown[], query: CompiledQuery): ScanResult {
  return scanTexts(extractTexts(events), query);
}
