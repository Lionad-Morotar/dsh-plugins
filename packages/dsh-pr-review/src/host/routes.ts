/**
 * The `/pr-review/api` routes.
 *
 * Dispatch is split from transport on purpose: `handlePrReviewRequest` is the
 * wire contract as a pure function, so every status code and body shape is
 * testable without a live server, and the prefix registration below is a thin
 * adapter over it.
 *
 * Route map (the host registers one prefix, so the suffix is dispatched here):
 *   GET /pr-review/api/credential                          presence and writability, never a value
 *   GET /pr-review/api/repo-default?sessionId=             the session workspace's default Gitee repository
 *   GET /pr-review/api/pulls?owner=&repo=&state=           the pull list projection
 *   GET /pr-review/api/pull?owner=&repo=&number=           one pull's detail projection
 *   GET /pr-review/api/files?owner=&repo=&number=          the pull's three-dot file list
 *   GET /pr-review/api/diff?owner=&repo=&number=&path=     one changed file's whole-file diff
 *   GET /pr-review/api/comments?owner=&repo=&number=       the pull's review comments, flat
 *
 * Three conventions run through all of them and are worth stating once.
 *
 * Write methods are allowed in principle: there is no method gate, and a path
 * no route claims is a 404 whatever the method. This slice registers read
 * routes only; the comment and approval endpoints arrive with a later slice,
 * after Gitee's position semantics are verified live.
 *
 * A domain failure is a 200 carrying an error code. "No token configured",
 * "that repository is not visible to this token", "the platform is rate
 * limiting", "the workspace has no gitee remote" are all things the client
 * renders as states, and a 4xx would make it treat them as broken requests.
 * Only a malformed request is a 4xx, and only a dependency that threw is a
 * 500. The 500 body is a code, never the thrown message: an upstream error can
 * quote the request URL, which carries the token.
 *
 * Every path is same-origin relative. The GUI port changes on every host boot,
 * so nothing here may compose an absolute URL.
 */
import type { IncomingMessage, ServerResponse } from "node:http";

import {
  ROUTE_PREFIX,
  pullNumber,
  pullStateOf,
  repoSegment,
  safeRelativePath,
  type CommentsResult,
  type CompareFilesResult,
  type CredentialStatus,
  type FileDiffResult,
  type PullDetailResult,
  type PullListResult,
  type PullState,
  type RepoDefaultResult,
} from "../shared.ts";

/** Structural slice of the webServer service. */
export interface WebServerFace {
  register(route: {
    readonly kind: "exact" | "prefix";
    readonly path: string;
    readonly handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void>;
  }): () => void;
}

/** The list question, after validation. */
export interface PullListQuery {
  readonly owner: string;
  readonly repo: string;
  readonly state: PullState;
}

/** The detail question, after validation. */
export interface PullDetailQuery {
  readonly owner: string;
  readonly repo: string;
  readonly number: number;
}

/**
 * A question answered from the pull's cached read spine (files, diff).
 * `refresh` re-reads the spine even when cached; it is present only when set,
 * so the uncached question shape is unchanged.
 */
export interface PullSpineQuery extends PullDetailQuery {
  readonly refresh?: boolean;
}

/** The single file diff question, after validation. */
export interface PullDiffQuery extends PullSpineQuery {
  /** The repository-relative path, normalized and refused when it escapes. */
  readonly path: string;
}

/** Everything the routes need from the host-half assembly. */
export interface PrReviewRouteDeps {
  /** The credential's configuration surface; never carries a value. */
  describeCredential(): Promise<CredentialStatus>;
  /** The session workspace's default Gitee repository; failures keep manual input. */
  loadRepoDefault(sessionId: string): Promise<RepoDefaultResult>;
  /** The repository's pull list; an unconfigured token is a domain failure here. */
  loadPulls(query: PullListQuery, signal?: AbortSignal): Promise<PullListResult>;
  /** One pull's detail. */
  loadPull(query: PullDetailQuery, signal?: AbortSignal): Promise<PullDetailResult>;
  /** One pull's three-dot file list, from the cached spine unless refreshed. */
  loadFiles(query: PullSpineQuery, signal?: AbortSignal): Promise<CompareFilesResult>;
  /** One changed file's diff, from the cached spine unless refreshed. */
  loadDiff(query: PullDiffQuery, signal?: AbortSignal): Promise<FileDiffResult>;
  /** One pull's review comments, flat; an unconfigured token is a domain failure here. */
  loadComments(query: PullDetailQuery, signal?: AbortSignal): Promise<CommentsResult>;
}

/** One request, as the pure handler sees it. */
export interface PrReviewRouteRequest {
  readonly method: string;
  readonly url: string;
}

/** One response, as the pure handler produces it. */
export interface PrReviewRouteResponse {
  readonly status: number;
  readonly body: unknown;
}

/** A malformed request, in the wire shape the client maps to its own copy. */
function badRequest(): PrReviewRouteResponse {
  return { status: 400, body: { ok: false, error: "bad-request" } };
}

/**
 * The cache-bust flag, present only when the reader asked for a re-read.
 * Keeping it absent otherwise leaves the uncached question shape unchanged.
 */
function refreshFlag(url: URL): { readonly refresh?: true } {
  return url.searchParams.get("refresh") === "1" ? { refresh: true } : {};
}

/**
 * Answer one request.
 * @param deps - the data layer the assembly wired up.
 * @param request - method and same-origin relative url.
 * @returns the status and body to write.
 */
export async function handlePrReviewRequest(
  deps: PrReviewRouteDeps,
  request: PrReviewRouteRequest,
): Promise<PrReviewRouteResponse> {
  // The base is a valid absolute URL whose origin is discarded; only the path
  // and the query are read.
  const url = new URL(request.url, "http://dsh.local");
  if (!url.pathname.startsWith(`${ROUTE_PREFIX}/`)) return { status: 404, body: { ok: false, error: "bad-request" } };

  const suffix = url.pathname.slice(ROUTE_PREFIX.length + 1);
  try {
    if (suffix === "credential") {
      return { status: 200, body: await deps.describeCredential() };
    }

    if (suffix === "repo-default") {
      const sessionId = url.searchParams.get("sessionId");
      if (sessionId === null || sessionId.trim() === "" || sessionId.length > 256) return badRequest();
      return { status: 200, body: await deps.loadRepoDefault(sessionId) };
    }

    if (suffix === "pulls") {
      const owner = repoSegment(url.searchParams.get("owner") ?? "");
      const repo = repoSegment(url.searchParams.get("repo") ?? "");
      const state = pullStateOf(url.searchParams.get("state"));
      if (owner === undefined || repo === undefined || state === undefined) return badRequest();
      return { status: 200, body: await deps.loadPulls({ owner, repo, state }) };
    }

    if (suffix === "pull") {
      const owner = repoSegment(url.searchParams.get("owner") ?? "");
      const repo = repoSegment(url.searchParams.get("repo") ?? "");
      const number = pullNumber(url.searchParams.get("number") ?? "");
      if (owner === undefined || repo === undefined || number === undefined) return badRequest();
      return { status: 200, body: await deps.loadPull({ owner, repo, number }) };
    }

    if (suffix === "files") {
      const owner = repoSegment(url.searchParams.get("owner") ?? "");
      const repo = repoSegment(url.searchParams.get("repo") ?? "");
      const number = pullNumber(url.searchParams.get("number") ?? "");
      if (owner === undefined || repo === undefined || number === undefined) return badRequest();
      return { status: 200, body: await deps.loadFiles({ owner, repo, number, ...refreshFlag(url) }) };
    }

    if (suffix === "diff") {
      const owner = repoSegment(url.searchParams.get("owner") ?? "");
      const repo = repoSegment(url.searchParams.get("repo") ?? "");
      const number = pullNumber(url.searchParams.get("number") ?? "");
      // The path is validated before any read: an escaping path must not even
      // spend the pull detail request, let alone reach the contents URL.
      const path = safeRelativePath(url.searchParams.get("path") ?? "");
      if (owner === undefined || repo === undefined || number === undefined || path === undefined) return badRequest();
      return { status: 200, body: await deps.loadDiff({ owner, repo, number, path, ...refreshFlag(url) }) };
    }

    if (suffix === "comments") {
      const owner = repoSegment(url.searchParams.get("owner") ?? "");
      const repo = repoSegment(url.searchParams.get("repo") ?? "");
      const number = pullNumber(url.searchParams.get("number") ?? "");
      if (owner === undefined || repo === undefined || number === undefined) return badRequest();
      return { status: 200, body: await deps.loadComments({ owner, repo, number }) };
    }

    return { status: 404, body: { ok: false, error: "bad-request" } };
  } catch {
    // The thrown message is dropped, not forwarded: it can quote the upstream
    // URL, and that URL carries the token.
    return { status: 500, body: { ok: false, error: "unreadable" } };
  }
}

/**
 * Register the package's routes under one prefix.
 *
 * `webServer.register` answers 404 for a path no route claimed, so one prefix
 * registration with suffix dispatch inside the handler is enough.
 * @param webServer - the host's web server service.
 * @param deps - the data layer.
 * @returns the registration's own disposer.
 */
export function registerPrReviewRoutes(webServer: WebServerFace, deps: PrReviewRouteDeps): () => void {
  return webServer.register({
    kind: "prefix",
    path: ROUTE_PREFIX,
    handler: async (req, res) => {
      const response = await handlePrReviewRequest(deps, {
        method: req.method ?? "GET",
        url: req.url ?? "/",
      });
      sendJson(res, response.status, response.body);
    },
  });
}

/**
 * Write one JSON response.
 *
 * `no-store` because every answer is a live read of a remote platform: a
 * cached list would show the reader pulls that have since been merged.
 * @param res - the response to write to.
 * @param status - the HTTP status.
 * @param body - the JSON-serializable body.
 */
function sendJson(res: ServerResponse, status: number, body: unknown): void {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(text),
    "cache-control": "no-store",
  });
  res.end(text);
}