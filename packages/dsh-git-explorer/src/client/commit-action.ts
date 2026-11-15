/**
 * The client half of a commit action, decided without React or the DOM.
 *
 * The form is a small state machine: open on a commit, collect the choices that
 * action needs (a ref name, a tag message, a merge mainline, or whether a merge
 * must not fast-forward), validate them the way the host will, and carry exactly
 * one request while it is in flight. The same form confirms the three edits on
 * an existing ref: a deletion carries its name from the chip, and a rename types
 * the new one next to the old name it was opened on. Keeping this out of the component means the
 * rules can be read and tested as rules: an invalid form never becomes a
 * request, and a second submit while one is running is a no-op rather than a
 * duplicate write.
 *
 * Client validation is a courtesy, not the boundary: the host re-validates the
 * name against git and the hash against the object database. The checks here
 * exist so the reader learns about a leading dash before a round trip, and they
 * are deliberately the same checks the menu uses to explain a disabled row.
 */
import type { TagCheckoutRequest } from "../host/actions/run.ts";
import type { GitRunRequest, GitRunResult } from "../host/types.ts";

/**
 * One request this form can build.
 *
 * The union the wire carries knows every action whose target the client already
 * had, and the tag checkout is the one that does not: it names a tag, and the
 * host resolves the commit. Keeping the variant here rather than in the wire
 * union is what lets the request carry no hash at all.
 */
export type CommitActionRequest = GitRunRequest | TagCheckoutRequest;

/** The writes this form can build a request for. */
export type CommitActionKind =
  | "add-tag"
  | "create-branch"
  | "checkout"
  | "cherry-pick"
  | "revert"
  | "merge"
  | "rebase"
  | "reset"
  | "delete-tag"
  | "rename-branch"
  | "delete-branch";

/**
 * The three writes that act on a ref that already exists.
 *
 * They are opened from a ref chip rather than from a commit row, so they carry
 * a `ref` and no name of their own except the one a rename types.
 */
export type RefActionKind = "delete-tag" | "rename-branch" | "delete-branch";

/** Whether one form kind edits an existing ref instead of writing a new one. */
export function isRefActionKind(kind: CommitActionKind): kind is RefActionKind {
  return kind === "delete-tag" || kind === "rename-branch" || kind === "delete-branch";
}

/** The ref a ref edit was opened on, exactly as the chip listed it. */
export interface CommitActionRef {
  readonly kind: "tag" | "branch";
  readonly name: string;
}

/** How a reset treats HEAD, the index and the worktree. */
export type CommitResetMode = "soft" | "mixed" | "hard";

/** How a tag records itself: a commit ref, or a tag object with a message. */
export type CommitTagKind = "lightweight" | "annotated";

/** The commit the form acts on, narrowed from the menu target. */
export interface CommitActionTarget {
  readonly hash: string;
  readonly subject: string;
  /** Parents of a merge commit, carried only when there are several. */
  readonly parents?: readonly string[];
}

/** Why a form cannot be submitted; the view localizes each code. */
export type CommitActionIssue =
  | "hashIncomplete"
  | "nameRequired"
  | "nameShape"
  | "nameRefs"
  | "messageRequired"
  | "mainlineRequired"
  | "mainlineRange"
  | "branchConfirm"
  | "branchMismatch"
  | "branchCurrent"
  | "refMissing";

/** One open form, including the phase that blocks a duplicate submit. */
export interface CommitActionState {
  readonly kind: CommitActionKind;
  readonly target: CommitActionTarget;
  /**
   * The ref this form acts on; absent on every form that writes a new ref.
   *
   * A deletion names nothing new, so the name it deletes rides here and stays
   * out of the editable field; a rename reads its old name from here and its
   * new one from `name`; a checkout opened from a tag chip names the tag here
   * so the request carries a ref instead of the commit row's hash.
   */
  readonly ref?: CommitActionRef;
  readonly name: string;
  readonly tagKind: CommitTagKind;
  readonly message: string;
  /**
   * Whether a new branch is switched to right after it is written.
   *
   * Absent means "only create the ref", which is what the menu row promises;
   * the form's checkbox turns this on. A checkout of a commit has no branch to
   * name, so the flag never applies there.
   */
  readonly checkout?: boolean;
  /**
   * Which parent of a merge commit the replay measures against.
   *
   * Present only on a replay form opened on a merge, and only after the reader
   * picks one: a one-parent commit has nothing to choose, the other forms never
   * carry the field, and a fresh merge form leaves it absent so an untouched
   * submit cannot speak for the reader.
   */
  readonly mainline?: number;
  /**
   * Whether the merge must create a merge commit even when a fast-forward is
   * possible. Only the merge form carries it, and it starts on: a reader who
   * asked to integrate a commit usually wants that history point preserved.
   */
  readonly noFastForward?: boolean;
  /**
   * Which of the three reset modes the form will send.
   *
   * Absent means soft, which is the default the form opens on: it is the one
   * mode that moves the pointer without touching a single byte of the work the
   * reader had staged or written.
   */
  readonly resetMode?: CommitResetMode;
  readonly phase: "editing" | "submitting";
  /** A validation problem raised by the last submit attempt. */
  readonly issue?: CommitActionIssue;
  /** The host's refusal, kept on screen for the next attempt. */
  readonly error?: string;
  /**
   * A business outcome that is neither success nor refusal, kept on screen.
   *
   * A conflicted or empty replay already ran: calling it an error would tell
   * the reader their click failed when it did not.
   */
  readonly notice?: string;
}

/** Fields the form edits; a patch rather than seven callbacks. */
export interface CommitActionEdit {
  readonly name?: string;
  readonly tagKind?: CommitTagKind;
  readonly message?: string;
  readonly checkout?: boolean;
  readonly mainline?: number;
  readonly noFastForward?: boolean;
  readonly resetMode?: CommitResetMode;
}

/** A validated request or the one reason it could not be built. */
export type CommitActionValidation =
  | { readonly ok: true; readonly request: CommitActionRequest }
  | { readonly ok: false; readonly issue: CommitActionIssue };

/** What one submit attempt produced; no request means nothing was sent. */
export interface CommitActionSubmission {
  readonly state: CommitActionState;
  readonly request?: CommitActionRequest;
}

const FULL_COMMIT_HASH = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;

/** Whether a string is a complete object id rather than a short display form. */
export function isFullCommitHash(value: string): boolean {
  return FULL_COMMIT_HASH.test(value);
}

function nameIssue(name: string): CommitActionIssue | null {
  const trimmed = name.trim();
  if (trimmed === "") return "nameRequired";
  // Leading or trailing whitespace would make the name on screen differ from
  // the one git receives; refusing it is clearer than silently trimming.
  if (trimmed !== name) return "nameShape";
  if (name === "HEAD") return "nameShape";
  if (name.startsWith("-")) return "nameShape";
  if (name.startsWith("refs/")) return "nameRefs";
  if (/\s/u.test(name)) return "nameShape";
  if (name.includes("..") || name.includes("@{")) return "nameShape";
  return null;
}

/**
 * Open a form for one commit.
 *
 * A replay form opened on a merge carries no mainline: the choice between
 * parents belongs to the reader, and a default would let an untouched submit
 * mean "first parent" for someone who never said so.
 * @param kind - which write the reader picked.
 * @param target - the commit row the menu was opened on.
 * @returns the initial editing state.
 */
export function createCommitAction(kind: CommitActionKind, target: CommitActionTarget): CommitActionState {
  return {
    kind,
    target,
    name: "",
    tagKind: "lightweight",
    message: "",
    phase: "editing",
    // `--no-ff` is on by default: the merge row is reached to record that two
    // histories joined, which a fast-forward would erase from the graph.
    ...(kind === "merge" ? { noFastForward: true } : {}),
    // Soft is the only mode that keeps both the index and the worktree; a form
    // that opened on anything else would put a destructive click one Enter away.
    ...(kind === "reset" ? { resetMode: "soft" as CommitResetMode } : {}),
  };
}

/**
 * Open a form for one ref that already exists.
 *
 * The commit the chip sat on still rides in `target`: the host proves it exists
 * before it touches a ref, and the form paints it so the reader can tell which
 * history the ref they are about to remove belongs to.
 * @param kind - which edit the reader picked.
 * @param ref - the tag or branch the chip named.
 * @param target - the commit row the chip was painted on.
 * @returns the initial editing state.
 */
export function createRefAction(
  kind: RefActionKind,
  ref: CommitActionRef,
  target: CommitActionTarget,
): CommitActionState {
  return { kind, target, ref, name: "", tagKind: "lightweight", message: "", phase: "editing" };
}

/**
 * Open the checkout form for one tag chip.
 *
 * It is the same form the commit row's checkout opens, because the gesture has
 * the same consequence: HEAD detaches. The only difference is what the request
 * names, and that is the tag, so a tag rewritten since the page loaded still
 * lands where it points now.
 * @param ref - the tag the chip named.
 * @param target - the commit row the chip was painted on.
 * @returns the initial editing state.
 */
export function createRefCheckout(ref: CommitActionRef, target: CommitActionTarget): CommitActionState {
  return { kind: "checkout", target, ref, name: "", tagKind: "lightweight", message: "", phase: "editing" };
}

/**
 * Apply one edit and clear the last refusal.
 *
 * While a request is in flight the form is frozen: the request was built from
 * the fields on screen, and letting them diverge would describe a write that is
 * not the one running.
 * @param state - current form state.
 * @param edit - the fields the reader changed.
 * @returns the next state, or the same object while submitting.
 */
export function editCommitAction(state: CommitActionState, edit: CommitActionEdit): CommitActionState {
  if (state.phase === "submitting") return state;
  return { ...state, ...edit, issue: undefined, error: undefined, notice: undefined };
}

/**
 * Check the form and build the request the host will receive.
 * @param state - current form state.
 * @param sessionId - session whose worktree the action runs in.
 * @param expectedHead - HEAD the form was opened on; the integrations and the
 *   reset carry it as a precondition so a branch that moved meanwhile cannot be
 *   rewritten.
 * @param branch - the checked-out branch the view last saw; a hard reset needs
 *   the reader to type it, and this is the value the typing is compared to.
 * @returns the request, or the first problem in reading order.
 */
export function validateCommitAction(
  state: CommitActionState,
  sessionId: string,
  expectedHead?: string,
  branch?: string | null,
): CommitActionValidation {
  if (!isFullCommitHash(state.target.hash)) return { ok: false, issue: "hashIncomplete" };
  // Checking out names nothing new, so it has no name to validate. A checkout
  // opened from a tag chip names the tag instead of a commit id: the host peels
  // it, so the request deliberately carries no hash at all.
  if (state.kind === "checkout") {
    if (state.ref !== undefined && state.ref.kind === "tag") {
      return { ok: true, request: { sessionId, operation: "checkout-tag", name: state.ref.name } };
    }
    return {
      ok: true,
      request: { sessionId, operation: "checkout", hash: state.target.hash },
    };
  }
  if (state.kind === "merge" || state.kind === "rebase") {
    return integrateValidation(state, sessionId, expectedHead);
  }
  if (state.kind === "cherry-pick") return replayValidation(state, "cherry-pick", sessionId);
  if (state.kind === "revert") return replayValidation(state, "revert", sessionId);
  if (state.kind === "reset") return resetValidation(state, sessionId, expectedHead, branch);
  if (isRefActionKind(state.kind)) return refActionValidation(state, sessionId, expectedHead, branch);
  const issue = nameIssue(state.name);
  if (issue !== null) return { ok: false, issue };
  if (state.kind === "add-tag") {
    if (state.tagKind === "annotated" && state.message.trim() === "") {
      return { ok: false, issue: "messageRequired" };
    }
    return {
      ok: true,
      request: {
        sessionId,
        operation: "add-tag",
        hash: state.target.hash,
        name: state.name,
        kind: state.tagKind,
        // A lightweight tag has no message field at all; sending an empty one
        // would put `-m ""` inside reach of a later bug.
        ...(state.tagKind === "annotated" ? { message: state.message } : {}),
      },
    };
  }
  return {
    ok: true,
    request: {
      sessionId,
      operation: "create-branch",
      hash: state.target.hash,
      name: state.name,
      checkout: state.checkout === true,
    },
  };
}

/**
 * Build a reset request.
 *
 * Soft and mixed are refused nowhere on the client beyond the hash: they keep
 * every byte of the reader's work, so the form's job is to describe the shift,
 * not to gate it. Hard is the opposite: it replaces the index and the worktree,
 * so the typed branch name has to match the branch the view last saw. The host
 * checks the same name again; this half exists so the button stays unusable
 * before a round trip, not so the host can trust it.
 */
function resetValidation(
  state: CommitActionState,
  sessionId: string,
  expectedHead?: string,
  branch?: string | null,
): CommitActionValidation {
  const precondition = expectedHead !== undefined && isFullCommitHash(expectedHead) ? { expectedHead } : {};
  const mode = state.resetMode ?? "soft";
  const issue = resetConfirmIssue(state, branch);
  if (issue !== null) return { ok: false, issue };
  if (mode !== "hard") {
    return { ok: true, request: { sessionId, operation: "reset", hash: state.target.hash, mode, ...precondition } };
  }
  return {
    ok: true,
    request: {
      sessionId,
      operation: "reset",
      hash: state.target.hash,
      mode,
      // The confirmation issue already proved this is the branch the view saw;
      // the empty string only satisfies the type, it is never sent.
      expectedBranch: branch ?? "",
      ...precondition,
    },
  };
}

/**
 * Whether a hard reset is still waiting for the branch name.
 *
 * The view asks this on every render so the confirm button is disabled by the
 * same rule the validator uses. One predicate, two surfaces.
 * @param state - the open form.
 * @param branch - the checked-out branch the view last saw.
 * @returns the blocking issue, or null when the form may be submitted.
 */
export function resetConfirmIssue(state: CommitActionState, branch?: string | null): CommitActionIssue | null {
  if (state.kind !== "reset" || (state.resetMode ?? "soft") !== "hard") return null;
  if (branch === undefined || branch === null || branch === "") return "branchConfirm";
  if (state.name === "") return "branchConfirm";
  if (state.name !== branch) return "branchMismatch";
  return null;
}

/**
 * Build a request for one of the three ref edits.
 *
 * The name to delete is not editable, so it comes straight from the chip and
 * only has to be present; a rename's new name goes through the same shape check
 * every other name field does. Deleting the branch the view last saw checked
 * out never becomes a request: the host refuses it too, but the reader deserves
 * to learn that from the prompt they are looking at rather than from a round
 * trip that fails after they confirmed.
 */
function refActionValidation(
  state: CommitActionState,
  sessionId: string,
  expectedHead?: string,
  branch?: string | null,
): CommitActionValidation {
  const ref = state.ref;
  if (ref === undefined) return { ok: false, issue: "refMissing" };
  const blocking = refActionIssue(state, branch);
  if (blocking !== null) return { ok: false, issue: blocking };
  const precondition = expectedHead !== undefined && isFullCommitHash(expectedHead) ? { expectedHead } : {};
  if (state.kind === "delete-tag") {
    return {
      ok: true,
      request: { sessionId, operation: "delete-tag", hash: state.target.hash, name: ref.name, ...precondition },
    };
  }
  if (state.kind === "delete-branch") {
    return {
      ok: true,
      request: { sessionId, operation: "delete-branch", hash: state.target.hash, name: ref.name, ...precondition },
    };
  }
  const issue = nameIssue(state.name);
  if (issue !== null) return { ok: false, issue };
  return {
    ok: true,
    request: {
      sessionId,
      operation: "rename-branch",
      hash: state.target.hash,
      from: ref.name,
      name: state.name,
      ...precondition,
    },
  };
}

/**
 * Whether a ref edit is still waiting on something the reader has to see.
 *
 * The view asks this on every render so its confirm button is disabled by the
 * same rule the validator uses. A detached HEAD has no current branch, so no
 * branch can be the current one and the question does not arise.
 * @param state - the open form.
 * @param branch - the checked-out branch the view last saw.
 * @returns the blocking issue, or null when the form may be submitted.
 */
export function refActionIssue(state: CommitActionState, branch?: string | null): CommitActionIssue | null {
  if (state.kind !== "delete-branch") return null;
  const ref = state.ref;
  if (ref === undefined) return "refMissing";
  if (branch === undefined || branch === null || branch === "") return null;
  return ref.name === branch ? "branchCurrent" : null;
}

/**
 * Build a merge or rebase request.
 *
 * A short or missing HEAD is dropped rather than sent: the host compares strings
 * exactly, so a display form would only produce a refusal the reader cannot act
 * on.
 */
function integrateValidation(
  state: CommitActionState,
  sessionId: string,
  expectedHead?: string,
): CommitActionValidation {
  const precondition = expectedHead !== undefined && isFullCommitHash(expectedHead) ? { expectedHead } : {};
  if (state.kind === "rebase") {
    return { ok: true, request: { sessionId, operation: "rebase", hash: state.target.hash, ...precondition } };
  }
  return {
    ok: true,
    request: {
      sessionId,
      operation: "merge",
      hash: state.target.hash,
      // An undefined flag means the checkbox was never touched, which is the
      // default the form opens on.
      noFastForward: state.noFastForward !== false,
      ...precondition,
    },
  };
}

/**
 * Build a replay request from its mainline.
 *
 * The parent list came from the history row, so a merge form always has one.
 * The range check is still here rather than in the component: a request that
 * names a parent git does not have must never leave the page.
 */
function replayValidation(
  state: CommitActionState,
  kind: "cherry-pick" | "revert",
  sessionId: string,
): CommitActionValidation {
  const parents = state.target.parents?.length ?? 0;
  if (parents <= 1) {
    return { ok: true, request: { sessionId, operation: kind, hash: state.target.hash } };
  }
  const mainline = state.mainline;
  if (mainline === undefined) return { ok: false, issue: "mainlineRequired" };
  if (!Number.isInteger(mainline) || mainline < 1 || mainline > parents) {
    return { ok: false, issue: "mainlineRange" };
  }
  return { ok: true, request: { sessionId, operation: kind, hash: state.target.hash, mainline } };
}

/**
 * Begin one submit.
 *
 * Returns the same state object when the form is already submitting, which is
 * the signal the caller uses to ignore the second click: a fresh object would
 * repaint a disabled button as enabled for a moment and could read as progress.
 * @param state - current form state.
 * @param sessionId - session whose worktree the action runs in.
 * @param expectedHead - HEAD the form was opened on, for the integrations.
 * @param branch - the checked-out branch, for a hard reset's confirmation.
 * @returns the next state and, when the form is valid, the request to send.
 */
export function beginCommitAction(
  state: CommitActionState,
  sessionId: string,
  expectedHead?: string,
  branch?: string | null,
): CommitActionSubmission {
  if (state.phase !== "editing") return { state };
  const validation = validateCommitAction(state, sessionId, expectedHead, branch);
  if (!validation.ok) {
    return { state: { ...state, issue: validation.issue, error: undefined } };
  }
  return {
    state: { ...state, phase: "submitting", issue: undefined, error: undefined },
    request: validation.request,
  };
}

/**
 * Put a refused form back into editing with the host's message.
 * @param state - the submitting state.
 * @param message - what the host said, already unwrapped.
 * @returns an editable state that still knows the commit and the typed name.
 */
export function failCommitAction(state: CommitActionState, message: string): CommitActionState {
  return { ...state, phase: "editing", issue: undefined, error: message };
}

/**
 * Show a business outcome that is neither success nor refusal.
 *
 * A conflict and an empty patch both ran: the form must not close as if the
 * reader got a new commit, and must not paint the host's words as a refusal.
 * @param state - the submitting state.
 * @param message - the localized sentence (and paths) to show.
 * @returns an editable state carrying the notice.
 */
export function noticeCommitAction(state: CommitActionState, message: string): CommitActionState {
  return { ...state, phase: "editing", issue: undefined, error: undefined, notice: message };
}

/**
 * The message a business result should show, if any.
 *
 * An empty host message is not useful on its own, so the code is used instead;
 * both are better than a dialog that refuses without saying why.
 * @param result - the host's answer to an action.
 * @returns undefined on success, else a one-line reason.
 */
export function commitActionFailure(result: GitRunResult): string | undefined {
  if (result.ok) return undefined;
  return result.error.message === "" ? result.error.code : result.error.message;
}

/**
 * What a successful action still owes the reader when its restore conflicted.
 *
 * `partial` is the host saying the write landed but the parked changes stayed
 * on the stack with conflicts in the worktree. The returned detail is the
 * paths, or the host's own summary when it listed none; undefined for every
 * other result keeps the caller's success path a single branch.
 * @param result - the host's answer to an action.
 * @returns the detail of a conflicted restore, empty when the host named none.
 */
export function commitActionConflict(result: GitRunResult): string | undefined {
  if (!result.ok || result.outcome !== "partial") return undefined;
  const paths = result.conflictedPaths.join(", ");
  if (paths !== "") return paths;
  return result.message === undefined ? "" : result.message;
}
