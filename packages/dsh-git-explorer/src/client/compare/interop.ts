/**
 * The compare focus grammar: the wire format this panel speaks for one range.
 *
 * The grammar is pinned on its own because it is shared with other packages: a
 * parser that accepted `compare:a:b:c` would compare the wrong pair and say
 * nothing, and the producer and the consumer of the string live in different
 * modules that never meet.
 *
 * The jump that used to live beside it is gone from here: the panel owns both
 * delivery paths now and hands this surface an already-parsed pair, so there is
 * exactly one place that decides which view a `compare:` payload belongs to.
 */

/** The prefix this panel's focus strings carry. */
const COMPARE_PREFIX = "compare:";

/** A parsed x...y request. */
export interface CompareFocus {
  readonly base: string;
  readonly head: string;
}

/**
 * The focus string that asks for one pair.
 * @param base - the base ref, as the caller spells it.
 * @param head - the head ref, as the caller spells it.
 * @returns the focus string.
 */
export function formatCompareFocus(base: string, head: string): string {
  return `${COMPARE_PREFIX}${base}:${head}`;
}

/**
 * Parse a `compare:<base>:<head>` focus string.
 *
 * The split is on the *first* colon after the prefix, because a git ref name
 * cannot contain one: that is what makes `origin/release/2.0` a single segment
 * while `compare:a:b:c` is still recognisably not a pair. A payload with more
 * than two segments is refused rather than truncated: comparing `a` to `b` and
 * silently dropping `c` would answer a question nobody asked.
 * @param focus - the focus handed over with a view request.
 * @returns the pair, or undefined when this is not a compare focus.
 */
export function parseCompareFocus(focus: string | undefined): CompareFocus | undefined {
  if (focus === undefined || !focus.startsWith(COMPARE_PREFIX)) return undefined;
  const rest = focus.slice(COMPARE_PREFIX.length);
  const cut = rest.indexOf(":");
  if (cut < 0) return undefined;
  const base = rest.slice(0, cut);
  const head = rest.slice(cut + 1);
  if (base === "" || head === "" || head.includes(":")) return undefined;
  return { base, head };
}
