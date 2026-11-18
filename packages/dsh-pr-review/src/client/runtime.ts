/**
 * The runtime seam: everything the review tab asks of the host, behind one
 * interface.
 *
 * The view is written against this interface and never against the HTTP
 * implementation, which is what lets a test, a preview and the tab all drive
 * the same component. `createHttpRuntime` is the real one; the tests and the
 * preview supply their own.
 *
 * Every request is a same-origin relative path. The GUI port changes on every
 * host boot, so an absolute URL composed here would be stale by the time a tab
 * read it.
 */
import {
  ROUTE_PREFIX,
  type CommentsResult,
  type CompareFilesResult,
  type CredentialStatus,
  type FileDiffResult,
  type PullDetailResult,
  type PullListResult,
  type PullState,
  type RepoDefaultResult,
} from "../shared.ts";

/** What the view asks of the host. */
export interface PrReviewRuntime {
  /** The credential's configuration surface; never carries a value. */
  loadCredential(): Promise<CredentialStatus>;
  /** The session workspace's default Gitee repository; a failure keeps manual input. */
  loadRepoDefault(sessionId: string): Promise<RepoDefaultResult>;
  /** The repository's pull list. */
  loadPulls(owner: string, repo: string, state?: PullState): Promise<PullListResult>;
  /** One pull's detail. */
  loadPull(owner: string, repo: string, number: number): Promise<PullDetailResult>;
  /** One pull's three-dot file list; `refresh` re-reads the cached spine. */
  loadFiles(owner: string, repo: string, number: number, refresh?: boolean): Promise<CompareFilesResult>;
  /** One changed file's whole-file diff; `refresh` re-reads the cached spine. */
  loadDiff(owner: string, repo: string, number: number, path: string, refresh?: boolean): Promise<FileDiffResult>;
  /** One pull's review comments, flat; threads are the view's reading. */
  loadComments(owner: string, repo: string, number: number): Promise<CommentsResult>;
}

/**
 * One JSON request against the host.
 *
 * A non-2xx answer and an unparseable body are both errors: the caller renders
 * an error state, and returning a plausible-looking empty list instead would
 * make a broken host look like a repository with no open pulls.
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
 * Build the runtime that talks to the host's routes.
 * @param fetchImpl - the fetch to use; injectable so the contract is testable.
 * @returns the runtime.
 */
export function createHttpRuntime(fetchImpl: typeof fetch = fetch): PrReviewRuntime {
  return {
    async loadCredential() {
      const body = await requestJson(fetchImpl, `${ROUTE_PREFIX}/credential`);
      return body as CredentialStatus;
    },

    async loadRepoDefault(sessionId) {
      const query = new URLSearchParams({ sessionId });
      const body = await requestJson(fetchImpl, `${ROUTE_PREFIX}/repo-default?${query.toString()}`);
      // A domain failure (200 + ok:false) passes through untouched: the view
      // reads it as "keep manual input", never as an error state.
      return body as RepoDefaultResult;
    },

    async loadPulls(owner, repo, state = "open") {
      // The segments go through URLSearchParams rather than concatenation so
      // the encoding has one owner; validation happened at the input already.
      const query = new URLSearchParams({ owner, repo, state });
      const body = await requestJson(fetchImpl, `${ROUTE_PREFIX}/pulls?${query.toString()}`);
      // A domain failure (200 + ok:false) passes through untouched: the view
      // maps the code to its own copy.
      return body as PullListResult;
    },

    async loadPull(owner, repo, number) {
      const query = new URLSearchParams({ owner, repo, number: String(number) });
      const body = await requestJson(fetchImpl, `${ROUTE_PREFIX}/pull?${query.toString()}`);
      return body as PullDetailResult;
    },

    async loadFiles(owner, repo, number, refresh) {
      const query = new URLSearchParams({ owner, repo, number: String(number) });
      if (refresh === true) query.set("refresh", "1");
      const body = await requestJson(fetchImpl, `${ROUTE_PREFIX}/files?${query.toString()}`);
      return body as CompareFilesResult;
    },

    async loadDiff(owner, repo, number, path, refresh) {
      // The path rides the query string, percent-encoded as one value: the
      // repository's slashes are data here, not URL structure.
      const query = new URLSearchParams({ owner, repo, number: String(number), path });
      if (refresh === true) query.set("refresh", "1");
      const body = await requestJson(fetchImpl, `${ROUTE_PREFIX}/diff?${query.toString()}`);
      return body as FileDiffResult;
    },

    async loadComments(owner, repo, number) {
      const query = new URLSearchParams({ owner, repo, number: String(number) });
      const body = await requestJson(fetchImpl, `${ROUTE_PREFIX}/comments?${query.toString()}`);
      return body as CommentsResult;
    },
  };
}