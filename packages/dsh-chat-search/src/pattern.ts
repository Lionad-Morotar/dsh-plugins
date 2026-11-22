/**
 * Shared pattern compilation and zero-width stepping helpers.
 *
 * Host and client both compile user queries and walk regex matches; keeping
 * these primitives in one module guarantees identical escaping, Unicode word
 * boundaries, and surrogate-safe zero-width stepping across both halves.
 */

/** How a search query should be interpreted. */
export type SearchMode = "literal" | "regex";

/** Why a pattern could not be compiled. */
export interface PatternError {
  readonly error: "invalid-pattern";
  readonly message: string;
}

/** Wrap a literal regex source with Unicode-aware word boundaries. */
export function wholeWordSource(source: string): string {
  return `(?<![\\p{L}\\p{N}_\\p{M}])(?:${source})(?![\\p{L}\\p{N}_\\p{M}])`;
}

/**
 * Escape a literal pattern so it matches itself verbatim.
 *
 * Only regex metacharacters are escaped so common queries stay readable in
 * diagnostics and stack traces.
 */
export function escapeLiteral(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
}

/**
 * Advance `lastIndex` past a zero-width match by one full Unicode code point.
 *
 * With the `u` flag, advancing by a single UTF-16 code unit lands inside a
 * surrogate pair (such as an emoji), which makes `RegExp.prototype.exec` snap
 * `lastIndex` back to the high surrogate and loop forever.
 */
export function advancePastZeroWidth(text: string, lastIndex: number): number {
  const codePoint = text.codePointAt(lastIndex);
  return lastIndex + (codePoint !== undefined && codePoint > 0xffff ? 2 : 1);
}

/**
 * Compile a literal or regex pattern with consistent flags (`gu` / `giu`).
 *
 * `wholeWord` applies only in literal mode: wrapping a user-authored regex
 * would silently alter anchors and alternations.
 */
export function compileSearchPattern(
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
