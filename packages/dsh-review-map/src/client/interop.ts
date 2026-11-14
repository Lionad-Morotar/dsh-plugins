/**
 * The review view's narrow workbench seam and its commit focus grammar.
 *
 * This is deliberately structural: the focus queue is supplied by another
 * client plugin, but this package neither imports that plugin nor needs its
 * view-switching and outbound jump surface.
 */
import { isCommitHash, type ReviewScope } from "../shared.ts";

export type CommitReviewScope = Extract<ReviewScope, { readonly kind: "commit" }>;

/**
 * Parse the only focus payload this view understands.
 *
 * The full payload is validated before any state changes. Accepting a prefix or
 * truncating at another colon would turn a malformed jump into a review of a
 * different commit, which is worse than leaving the current review untouched.
 */
export function parseCommitFocus(focus: string | undefined): CommitReviewScope | undefined {
  if (focus === undefined || !focus.startsWith("commit:")) return undefined;
  const hash = focus.slice("commit:".length);
  if (!isCommitHash(hash)) return undefined;
  return { kind: "commit", hash: hash.toLowerCase() };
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
