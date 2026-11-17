/**
 * The read model: pure projections over one pull list.
 *
 * Everything the view has to decide is decided here, so the component only
 * places values. The split is not tidiness: the awkward cases (a queue ordered
 * by the wrong clock, an author shown as a login when a name exists, a repo
 * input that accepts a path it cannot address) are the ones that get a
 * component wrong, and none of them need a DOM to test.
 *
 * No React and no DOM import: this module is the part a preview, a test and
 * the tab all share.
 */
import { repoSegment, type PullSummary } from "../shared.ts";

/**
 * The review queue order: freshest activity first, newer number breaking a tie.
 *
 * A review queue is read by "what changed since I last looked", which is the
 * update clock, not the creation clock: an old pull that just received a push
 * is the one a reviewer must see again. Instants are compared, not spellings:
 * Gitee sends offsets, and two spellings of one moment must not reorder.
 * @param pulls - the list as the platform sent it.
 * @returns a new sorted list; the input is not mutated.
 */
export function sortPulls(pulls: readonly PullSummary[]): PullSummary[] {
  return [...pulls].sort((left, right) => {
    const byActivity = Date.parse(right.updatedAt) - Date.parse(left.updatedAt);
    if (Number.isFinite(byActivity) && byActivity !== 0) return byActivity;
    return right.number - left.number;
  });
}

/**
 * The author as a person reads it: the display name when there is one.
 * @param pull - the pull.
 * @returns the name, or the login, or empty when both are absent.
 */
export function pullAuthor(pull: PullSummary): string {
  return pull.authorName !== "" ? pull.authorName : pull.authorLogin;
}

/**
 * The branch reading: source into target, the direction the merge will go.
 * @param pull - the pull.
 * @returns the label.
 */
export function branchLabel(pull: PullSummary): string {
  return `${pull.head.ref} → ${pull.base.ref}`;
}

/** The state words the copy has a translation for; anything else is unknown. */
export type StateKey = "open" | "closed" | "merged" | "unknown";

/**
 * Narrow the platform's state word to one the copy can render.
 * @param state - the raw state.
 * @returns the key.
 */
export function stateKey(state: string): StateKey {
  return state === "open" || state === "closed" || state === "merged" ? state : "unknown";
}

/**
 * Parse the repository input into the two segments the routes address.
 *
 * Exactly one slash, both segments valid upstream: a shape this cannot parse
 * is a shape the API cannot answer, and refusing it here keeps the round trip
 * from being spent on a 400.
 * @param text - what the reader typed.
 * @returns the two segments, or undefined.
 */
export function parseRepoInput(text: string): { readonly owner: string; readonly repo: string } | undefined {
  const trimmed = text.trim();
  const parts = trimmed.split("/");
  if (parts.length !== 2) return undefined;
  const owner = repoSegment(parts[0] ?? "");
  const repo = repoSegment(parts[1] ?? "");
  if (owner === undefined || repo === undefined) return undefined;
  return { owner, repo };
}

/**
 * Fill the named placeholders in one template.
 *
 * A missing value leaves its placeholder in place rather than printing
 * `undefined`: a visible `{count}` is a bug report, and `undefined` in a header
 * is a support ticket.
 * @param template - the sentence, with `{name}` placeholders.
 * @param values - the values to substitute.
 * @returns the filled sentence.
 */
export function fill(template: string, values: Readonly<Record<string, string>>): string {
  return template.replace(/\{(\w+)\}/gu, (whole, key: string) => values[key] ?? whole);
}