/**
 * The runtime seam: everything the review tab asks of the host, behind one
 * interface.
 *
 * The view is written against this interface and never against the HTTP
 * implementation, which is what lets a test, a preview and the tab all drive the
 * same component. `createHttpRuntime` is the real one; the tests supply their
 * own.
 *
 * Every request is a same-origin relative path. The GUI port changes on every
 * host boot, so an absolute URL composed here would be stale by the time a tab
 * read it.
 */
import {
  ROUTE_PREFIX,
  type FileDiffResult,
  type ReviewIndexResult,
  type ReviewScope,
  type ReviewSnapshotResult,
} from "../shared.ts";

/** What the view asks of the host. */
export interface ReviewRuntime {
  /** The workspace's change list for one session and one comparison. */
  loadSnapshot(sessionId: string, scope: ReviewScope): Promise<ReviewSnapshotResult>;
  /** One file's detail for the same comparison. */
  loadDiff(sessionId: string, scope: ReviewScope, path: string): Promise<FileDiffResult>;
  /**
   * The structure index and import edges for the same comparison.
   *
   * A separate request from the snapshot on purpose: the index reads every file
   * in the tree and is the slow half, while the change list is a couple of git
   * commands. Asking for them together would make the list wait for the map.
   *
   * Optional because the map is an enhancement and the list is the product: a
   * runtime that cannot serve an index (an older host, a preview harness) still
   * serves a usable review, and the view renders the map's empty state rather
   * than failing. `createHttpRuntime` always provides it.
   */
  loadIndex?(sessionId: string, scope: ReviewScope): Promise<ReviewIndexResult>;
}

/**
 * One JSON request against the host.
 *
 * A non-2xx answer and an unparseable body are both errors: the caller renders
 * an error state, and returning a plausible-looking empty snapshot instead would
 * make a broken host look like a workspace with no changes.
 *
 * @param fetchImpl - the fetch to use.
 * @param url - a same-origin relative path.
 * @returns the parsed body.
 * @throws when the request failed or the body is not JSON.
 */
async function requestJson(fetchImpl: typeof fetch, url: string): Promise<unknown> {
  const response = await fetchImpl(url);
  if (!response.ok) throw new Error(`${url} answered ${String(response.status)}`);
  return (await response.json()) as unknown;
}

/**
 * Serialize the comparison once for all three routes.
 *
 * A commit's identity is part of the scope, not a separate detail or index
 * option. Keeping that rule here prevents one route from silently falling back
 * to the host's default scope when a new scope kind is added.
 */
function reviewQuery(sessionId: string, scope: ReviewScope): URLSearchParams {
  const query = new URLSearchParams({ sessionId, scope: scope.kind });
  if (scope.kind === "branch" && scope.baseRef !== undefined) query.set("base", scope.baseRef);
  if (scope.kind === "commit") query.set("commit", scope.hash);
  return query;
}

/**
 * Build the runtime that talks to the host's routes.
 *
 * @param fetchImpl - the fetch to use; injectable so the contract is testable.
 * @returns the runtime.
 */
export function createHttpRuntime(fetchImpl: typeof fetch = fetch): ReviewRuntime {
  return {
    async loadSnapshot(sessionId, scope) {
      const query = reviewQuery(sessionId, scope);
      const body = await requestJson(fetchImpl, `${ROUTE_PREFIX}/state?${query.toString()}`);
      // A domain failure (200 + ok:false) is passed through untouched: the view
      // maps the code to its own copy, and translating here would put the
      // vocabulary in two places.
      return body as ReviewSnapshotResult;
    },

    async loadDiff(sessionId, scope, path) {
      const query = reviewQuery(sessionId, scope);
      query.set("path", path);
      // The path goes through URLSearchParams rather than string concatenation:
      // a repository-relative path can hold `&`, `#` and non-ASCII names, and a
      // hand-built query would cut it in half at the first of those.
      const body = await requestJson(fetchImpl, `${ROUTE_PREFIX}/diff?${query.toString()}`);
      return body as FileDiffResult;
    },

    async loadIndex(sessionId, scope) {
      // Same query shape as the change list, because it is the same question
      // about the same two revisions; only the answer is bigger.
      const query = reviewQuery(sessionId, scope);
      const body = await requestJson(fetchImpl, `${ROUTE_PREFIX}/index?${query.toString()}`);
      return body as ReviewIndexResult;
    },
  };
}
