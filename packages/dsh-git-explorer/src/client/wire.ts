/**
 * The Remote endpoints this panel consumes, narrowed to the payloads the
 * view actually reads.
 *
 * Typert wraps every unary call in `RemoteResult<T>`. These Host endpoints
 * already answer with a business result union (`{ ok, snapshot }` and peers), so
 * a call has two branches to check: the transport envelope first, then the
 * business result. The host types are imported as types only: the client bundle
 * must not pull `node:path` or Cordis into the browser just to describe a JSON
 * payload.
 */
import type {
  GitBranchListRequest,
  GitBranchListResult,
  GitCommitRequest,
  GitCommitResult,
  GitQueryRequest,
  GitQueryResult,
  GitRunRequest,
  GitRunResult,
  GitShowRequest,
  GitShowResult,
  GitSnapshotRequest,
  GitSnapshotResult,
  GitSwitchRequest,
  GitSwitchResult,
} from "../host/types.ts";
import type {
  GitCompareDiffRequest,
  GitCompareDiffResult,
  GitCompareRequest,
  GitCompareResult,
  GitRefsRequest,
  GitRefsResult,
} from "../host/compare/types.ts";

/** The transport result the generated Remote method resolves to. */
export type RemoteResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: { readonly code: string; readonly message: string } };

/** What `ctx.remote.gitExplorer` must expose for the panel to work. */
export interface GitRemoteFace {
  snapshot(request: GitSnapshotRequest, signal?: AbortSignal): Promise<RemoteResult<GitSnapshotResult>>;
  query(request: GitQueryRequest, signal?: AbortSignal): Promise<RemoteResult<GitQueryResult>>;
  commit(request: GitCommitRequest, signal?: AbortSignal): Promise<RemoteResult<GitCommitResult>>;
  /** Local branch inventory for the header switcher. */
  branches(request: GitBranchListRequest, signal?: AbortSignal): Promise<RemoteResult<GitBranchListResult>>;
  /** Check out an existing local branch in the session worktree. */
  switchBranch(request: GitSwitchRequest, signal?: AbortSignal): Promise<RemoteResult<GitSwitchResult>>;
  /** One file as a specific commit holds it. */
  show(request: GitShowRequest, signal?: AbortSignal): Promise<RemoteResult<GitShowResult>>;
  /**
   * The closed action endpoint.
   *
   * Optional on purpose: a host older than the action slice has no route behind
   * it, and the menu reads this absence to stay a copy menu instead of drawing
   * write rows that cannot work.
   */
  run?(request: GitRunRequest, signal?: AbortSignal): Promise<RemoteResult<GitRunResult>>;
  /**
   * The x...y comparison reads.
   *
   * Optional for the same reason `run` is: a host older than the comparison
   * slice answers none of the three, and a view that reads this absence can
   * hide the tab instead of drawing a picker that never fills.
   */
  refs?(request: GitRefsRequest, signal?: AbortSignal): Promise<RemoteResult<GitRefsResult>>;
  compare?(request: GitCompareRequest, signal?: AbortSignal): Promise<RemoteResult<GitCompareResult>>;
  compareDiff?(request: GitCompareDiffRequest, signal?: AbortSignal): Promise<RemoteResult<GitCompareDiffResult>>;
}

/** Read the optional service on each call so a late mount starts working. */
export type RemoteResolver = () => GitRemoteFace | undefined;

/**
 * One unary call on the host's API gateway.
 *
 * Third-party host halves publish their typert routes at runtime, but the typed
 * `remote.<namespace>` face only exists when a *generated* client contribution
 * was mounted with `ctx.remote.$mount()`. Packages without that artifact (this
 * one, and the reference Git panel on the same host) reach the same routes
 * through the connection service's raw RPC instead.
 */
export interface RpcCall {
  (endpoint: string, payload: { readonly args: { readonly request: unknown } }, signal?: AbortSignal): Promise<unknown>;
}

/** Methods this panel calls, in the order the RPC face exposes them. */
const RPC_METHODS = [
  "snapshot",
  "query",
  "commit",
  "show",
  "run",
  "branches",
  "switchBranch",
  "refs",
  "compare",
  "compareDiff",
] as const;

/**
 * Build the Git face over the raw gateway channel.
 *
 * The request travels as `{ args: { request } }` because the host methods take
 * one request object; the gateway reads session identity from that payload.
 * @param call - unary caller bound to `/api` and the Git namespace.
 * @returns a face with the same method surface the typed namespace would have.
 */
export function createRpcRemoteFace(call: RpcCall): GitRemoteFace {
  const invoke = (method: string) =>
    (request: unknown, signal?: AbortSignal): Promise<unknown> => call(method, { args: { request } }, signal);
  return {
    snapshot: invoke("snapshot") as GitRemoteFace["snapshot"],
    query: invoke("query") as GitRemoteFace["query"],
    commit: invoke("commit") as GitRemoteFace["commit"],
    branches: invoke("branches") as GitRemoteFace["branches"],
    switchBranch: invoke("switchBranch") as GitRemoteFace["switchBranch"],
    show: invoke("show") as GitRemoteFace["show"],
    run: invoke("run") as NonNullable<GitRemoteFace["run"]>,
    refs: invoke("refs") as NonNullable<GitRemoteFace["refs"]>,
    compare: invoke("compare") as NonNullable<GitRemoteFace["compare"]>,
    compareDiff: invoke("compareDiff") as NonNullable<GitRemoteFace["compareDiff"]>,
  };
}

/** The methods the RPC face covers; kept exported so a test can assert the surface. */
export const GIT_RPC_METHODS = RPC_METHODS;

/**
 * The hash the capability probe sends.
 *
 * All zeros is a complete object id that can never name an object, so the host
 * stops at its own validation and writes nothing. The probe only needs to know
 * whether the route exists, and a business refusal proves exactly that.
 */
export const RUN_PROBE_HASH = "0".repeat(40);

/**
 * Ask whether the host exposes the action endpoint.
 *
 * A generated typed face tells the truth by having the method or not; a raw RPC
 * face always has a callable stub, so the route is probed once with a request
 * that cannot write. The transport envelope decides: a business refusal still
 * means the endpoint answered, while a missing route rejects or comes back as a
 * transport failure.
 * @param face - the Remote face, or undefined before the host half mounts.
 * @param sessionId - session whose worktree the probe names.
 * @returns whether write rows belong in the menu.
 */
export async function probeRunEndpoint(
  face: GitRemoteFace | undefined,
  sessionId: string,
): Promise<boolean> {
  if (face === undefined) return false;
  const run = face.run;
  if (typeof run !== "function") return false;
  try {
    const transport = await run.call(face, {
      sessionId,
      operation: "checkout",
      hash: RUN_PROBE_HASH,
    });
    return unwrapTransport(transport).ok;
  } catch {
    return false;
  }
}

/** A transport envelope after its two shapes have been folded into one. */
export type Unwrapped<T> =
  | { readonly ok: true; readonly result: T }
  | { readonly ok: false; readonly message: string };

/**
 * Fold a Remote response to the business result.
 *
 * The generated client wraps the Host method in `RemoteResult<T>`, and these
 * Host methods already answer with a business `{ ok, ... }` union. Two branches
 * would be fragile if a host build flattened one of them, so the runtime shape
 * decides: an envelope whose `value` is itself a result is double wrapped, an
 * envelope carrying the business fields directly is already the result.
 * @param transport - whatever the Remote method resolved to.
 * @returns the business result, or a transport-level message.
 */
export function unwrapTransport<T extends { readonly ok: boolean }>(transport: unknown): Unwrapped<T> {
  if (transport === null || typeof transport !== "object") {
    return { ok: false, message: "malformed remote response" };
  }
  const record = transport as { readonly ok?: unknown; readonly value?: unknown; readonly error?: unknown };
  if (record.ok !== true) {
    const error = record.error as { readonly message?: unknown; readonly code?: unknown } | undefined;
    const message =
      typeof error?.message === "string" && error.message !== ""
        ? error.message
        : typeof error?.code === "string"
          ? error.code
          : "request failed";
    return { ok: false, message };
  }
  const value = record.value;
  if (value !== null && typeof value === "object" && typeof (value as { readonly ok?: unknown }).ok === "boolean") {
    return { ok: true, result: value as T };
  }
  return { ok: true, result: record as T };
}

/** One-line description of a wire failure. */
export function describeFailure(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  if (error !== null && typeof error === "object") {
    const record = error as { code?: unknown; message?: unknown };
    if (typeof record.message === "string" && record.message !== "") return record.message;
    if (typeof record.code === "string") return record.code;
  }
  return "unknown error";
}
