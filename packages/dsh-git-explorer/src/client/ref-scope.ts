/**
 * The history box's preview scope.
 *
 * The list can be narrowed from "every ref in the repository" to one branch,
 * remote-tracking ref or tag without touching the worktree: reviewing another
 * branch's commits is a reading task, and checking it out to read it would cost
 * the reader their uncommitted work for a look.
 *
 * The scope is its own state rather than text inside the search box. It used to
 * be a token the box kept (`branch:develop`), and the panel then showed the same
 * name twice — once on the scope chip, once in the words beside it — which read
 * as two filters that happened to agree. The token survives only as an *input
 * gesture*: type `branch:<name>` and finish it with a space or Enter, and the
 * box hands the name to the chip and keeps the rest as the search.
 *
 * Nothing here walks a ref. The caller holds the state; this module only decides
 * what a box value means at the moment the reader commits it.
 */
import { isRevisionName } from "../shared.ts";

/**
 * One token: a `branch:` or `ref:` prefix followed by a name.
 *
 * The leading boundary is part of the match so a word that merely ends in
 * `branch:` (`rebranch:x`) is not read as a token. Only the first token counts;
 * a second one stays in the search text, which is the honest reading of a list
 * that can only preview one ref at a time.
 */
const SCOPE_TOKEN = /(^|\s)(?:branch|ref):(\S+)/u;

/** What one finished token hands to the caller. */
export interface ScopeToken {
  /** The ref to walk, already checked against git's own name rules. */
  readonly ref: string;
  /** What is left of the box once the token is taken out, trimmed and rejoined. */
  readonly search: string;
}

/**
 * Take a finished scope token out of a box value.
 *
 * An unusable token is not an error the reader has to fix: `branch:` with
 * nothing after it, or a value git could not take as a revision, simply stays in
 * the search text. A half-typed name therefore never clears the list the reader
 * is looking at.
 * @param raw - the box's text, as typed.
 * @returns the scope and the remaining search, or undefined when no token parsed.
 */
export function takeScopeToken(raw: string): ScopeToken | undefined {
  const match = SCOPE_TOKEN.exec(raw);
  const ref = match?.[2];
  if (match === null || ref === undefined || !isRevisionName(ref)) return undefined;
  // The token takes its leading whitespace with it, then both sides are trimmed
  // and rejoined with one space: the gap is an artefact of how the token was
  // written, not part of the search. Spaces inside either side are kept.
  const before = raw.slice(0, match.index).trimEnd();
  // `trim` rather than `trimStart`: the space that committed the token is the
  // reader's full stop, not the first character of their search.
  const after = raw.slice(match.index + match[0].length).trim();
  return { ref, search: [before, after].filter(part => part !== "").join(" ") };
}

/**
 * Whether a keystroke finished the token being typed.
 *
 * A trailing space is the reader saying "that is the name"; the box must not
 * commit `branch:dev` while they are still typing `develop`, which is why this
 * is asked separately instead of on every change.
 * @param raw - the box's text after the keystroke.
 * @returns whether the last thing typed was a complete scope token plus a space.
 */
export function completesScopeToken(raw: string): boolean {
  return /\s$/u.test(raw) && takeScopeToken(raw) !== undefined;
}
