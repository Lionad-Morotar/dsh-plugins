/**
 * How the history list turns a search box into host queries.
 *
 * The list has two callers that must agree: the search itself (page one of a
 * query) and paging (the next page of whatever query produced the rows on
 * screen). If paging read the input box instead of the loaded query, a page
 * requested mid-edit would append commits from a different search under a
 * filtered list, and the reader would see matches for text they had already
 * changed. One function builds both requests, so the agreement is structural
 * rather than something a review has to notice.
 *
 * The scope (`ref`) rides the same request for the same reason: a page that
 * repeated the search but dropped the branch would mix another branch's commits
 * into a scoped list, and the graph would draw edges to parents that are not on
 * the page.
 */
import type { GitQueryRequest } from "../host/types.ts";

/** Rows fetched by one history page. */
export const HISTORY_PAGE_SIZE = 100;

/**
 * The identity of one history query, as the view compares it.
 *
 * The box's text is not that identity: it can carry a scope token being typed,
 * or trailing spaces, without changing which commits are on screen. Two queries
 * are the same when they name the same ref and the same words.
 * @param ref - the previewed ref, or undefined for every ref.
 * @param query - the commit-message search.
 * @returns a string two equal queries share.
 */
export function queryKey(ref: string | undefined, query: string): string {
  const scope = ref?.trim() ?? "";
  return `${scope}\u0000${query.trim()}`;
}

/**
 * Build one `git log` page request.
 *
 * An empty query is spelled as an absent field, not as an empty string: the host
 * treats a present `search` as a `--grep`, and grepping for the empty string
 * matches every commit at a cost rather than restoring the plain snapshot list.
 * The same holds for the scope: an absent `ref` is the all-refs walk.
 * @param sessionId - session whose working directory backs the query.
 * @param ref - the ref being previewed, or undefined to walk every ref.
 * @param query - the commit-message search, or "" for none.
 * @param skip - commits to skip, which is how many are already loaded.
 * @returns the request `remote.query` takes.
 */
export function pageQuery(
  sessionId: string,
  ref: string | undefined,
  query: string,
  skip: number,
): GitQueryRequest {
  const search = query.trim();
  const scope = ref?.trim();
  return {
    sessionId,
    skip: Math.max(0, Math.trunc(skip)),
    limit: HISTORY_PAGE_SIZE,
    ...(search === "" ? {} : { search }),
    ...(scope === undefined || scope === "" ? {} : { ref: scope }),
  };
}
