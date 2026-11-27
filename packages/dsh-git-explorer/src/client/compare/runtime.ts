/**
 * The runtime seam: everything the comparison surface asks of the host, behind
 * one interface.
 *
 * The surface is written against this interface and never against the transport,
 * which is what lets a test, a preview and the panel all drive the same
 * component. `createRpcRuntime` is the real one; the tests supply their own.
 *
 * The three reads go through this package's own Git Remote face rather than a
 * route of their own: the host half already answers `refs` / `compare` /
 * `compareDiff`, and a second set of endpoints would have to re-derive the
 * session's worktree and the read-only subcommand whitelist.
 */
import type {
  CompareFileDiffResult,
  CompareSnapshotResult,
  GitCompareDiffRequest,
  GitCompareRequest,
  GitRefsRequest,
  RefListingResult,
} from "../../host/compare/types.ts";
import { unwrapTransport, type GitRemoteFace } from "../wire.ts";

/** What the surface asks of the host. */
export interface CompareRuntime {
  /** The workspace's ref listing, for the two pickers. */
  loadRefs(sessionId: string): Promise<RefListingResult>;
  /** The pinned comparison: reading, commits and files. */
  loadCompare(sessionId: string, base: string, head: string): Promise<CompareSnapshotResult>;
  /** One file's detail for the same range. */
  loadDiff(sessionId: string, base: string, head: string, path: string): Promise<CompareFileDiffResult>;
}

/**
 * The answer a surface gets when the host cannot be asked at all.
 *
 * `unreadable` is the code the surface already renders as "the read failed": a
 * missing service and a refused command are the same fact from here, that no
 * comparison arrived. Building the failure instead of throwing keeps every caller
 * on one code path, which is what makes a host without the Git half render an
 * error line rather than take the panel down.
 */
const UNAVAILABLE: { readonly ok: false; readonly error: { readonly code: "unreadable"; readonly message: string } } = {
  ok: false,
  error: { code: "unreadable", message: "the git service is unavailable" },
};

/**
 * Fold one Remote answer into a business result.
 *
 * The transport envelope is unwrapped first because the host methods already
 * answer with their own `{ ok, ... }` union; a transport failure is folded into
 * the same shape rather than thrown, for the reason {@link UNAVAILABLE} spells.
 * @param call - the Remote method, already bound to its face.
 * @returns the business result, never a rejection.
 */
async function ask<T>(call: () => Promise<unknown>): Promise<T | typeof UNAVAILABLE> {
  let transport: unknown;
  try {
    transport = await call();
  } catch (error) {
    return { ok: false, error: { code: "unreadable", message: messageOf(error) } };
  }
  const unwrapped = unwrapTransport<T & { readonly ok: boolean }>(transport);
  if (!unwrapped.ok) return { ok: false, error: { code: "unreadable", message: unwrapped.message } };
  return unwrapped.result;
}

/** One line describing a thrown transport failure. */
function messageOf(error: unknown): string {
  if (error instanceof Error && error.message !== "") return error.message;
  return "the git service is unavailable";
}

/**
 * Build the runtime over this package's Remote face.
 *
 * The face is read on every call, not captured: the host half may mount after
 * the panel did, and a snapshot taken here would leave the surface in its
 * unavailable state for the life of the page.
 * @param face - resolver for the Remote face, or undefined before it mounts.
 * @returns the runtime.
 */
export function createRpcRuntime(face: () => GitRemoteFace | undefined): CompareRuntime {
  return {
    async loadRefs(sessionId) {
      const current = face();
      const method = current?.refs;
      if (current === undefined || method === undefined) return UNAVAILABLE;
      const request: GitRefsRequest = { sessionId };
      return ask<RefListingResult>(() => method.call(current, request));
    },

    async loadCompare(sessionId, base, head) {
      const current = face();
      const method = current?.compare;
      if (current === undefined || method === undefined) return UNAVAILABLE;
      const request: GitCompareRequest = { sessionId, base, head };
      return ask<CompareSnapshotResult>(() => method.call(current, request));
    },

    async loadDiff(sessionId, base, head, path) {
      const current = face();
      const method = current?.compareDiff;
      if (current === undefined || method === undefined) return UNAVAILABLE;
      const request: GitCompareDiffRequest = { sessionId, base, head, path };
      return ask<CompareFileDiffResult>(() => method.call(current, request));
    },
  };
}
