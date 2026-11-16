/**
 * The review view's narrow workbench seam and its commit focus grammar.
 *
 * This is deliberately structural: the focus queue is supplied by another
 * client plugin, but this package neither imports that plugin nor needs its
 * view-switching and outbound jump surface.
 */
import { isCommitHash, type ReviewScope } from "../shared.ts";

export type CommitReviewScope = Extract<ReviewScope, { readonly kind: "commit" }>;

/** A parsed review focus: the commit to compare, and optionally one file in it. */
export interface ReviewFocus {
  readonly scope: CommitReviewScope;
  /** Repository-relative path to open once the commit's list arrives. */
  readonly path?: string;
}

/**
 * Normalize a focus path, or reject it.
 *
 * The path comes from another panel, so it is treated as input: absolute paths,
 * NUL bytes and `..` segments are refused rather than repaired, because a focus
 * that pretends to be a repository path but resolves elsewhere would open
 * something the commit does not contain. Backslashes are folded to `/` only
 * because a caller on Windows builds its paths that way.
 * @param raw - the path segment of the focus payload.
 * @returns the repository-relative path, or undefined when it is not one.
 */
function focusPath(raw: string): string | undefined {
  const folded = raw.replace(/\\/gu, "/").replace(/^(?:\.\/)+/u, "");
  if (folded === "" || folded.startsWith("/") || folded.includes("\u0000")) return undefined;
  if (folded.split("/").includes("..")) return undefined;
  return folded;
}

/**
 * Parse a focus payload, with or without a file.
 *
 * `commit:<hash>` reviews the commit; `commit:<hash>:<path>` also opens that one
 * file's detail. Everything after the second colon is the path, which may itself
 * contain colons, so the hash segment is the only one that is split off.
 *
 * The full payload is validated before any state changes. Accepting a prefix or
 * truncating at another colon would turn a malformed jump into a review of a
 * different commit, which is worse than leaving the current review untouched.
 */
export function parseReviewFocus(focus: string | undefined): ReviewFocus | undefined {
  if (focus === undefined || !focus.startsWith("commit:")) return undefined;
  const rest = focus.slice("commit:".length);
  const separator = rest.indexOf(":");
  if (separator === -1) {
    if (!isCommitHash(rest)) return undefined;
    return { scope: { kind: "commit", hash: rest.toLowerCase() } };
  }
  const hash = rest.slice(0, separator);
  if (!isCommitHash(hash)) return undefined;
  const path = focusPath(rest.slice(separator + 1));
  if (path === undefined) return undefined;
  return { scope: { kind: "commit", hash: hash.toLowerCase() }, path };
}

/** The focus queue operations consumed by the review view. */
export interface ViewFocusFace {
  take(view: string): string | undefined;
  subscribe?(listener: () => void): () => void;
}

/** The slice of the workbench service this package needs. */
export interface WorkbenchFace {
  readonly version: number;
  readonly viewFocus?: ViewFocusFace;
}
