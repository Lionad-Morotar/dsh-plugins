/**
 * The client half of a commit action, decided without React or the DOM.
 *
 * The form is a small state machine: open on a commit, collect a name (and a
 * message for an annotated tag), validate it the way the host will, and carry
 * exactly one request while it is in flight. Keeping this out of the component
 * means the rules can be read and tested as rules: an invalid form never
 * becomes a request, and a second submit while one is running is a no-op rather
 * than a duplicate write.
 *
 * Client validation is a courtesy, not the boundary: the host re-validates the
 * name against git and the hash against the object database. The checks here
 * exist so the reader learns about a leading dash before a round trip, and they
 * are deliberately the same checks the menu uses to explain a disabled row.
 */
import type { GitRunRequest, GitRunResult } from "../host/types.ts";

/** The writes this form can build a request for. */
export type CommitActionKind = "add-tag" | "create-branch" | "checkout";

/** How a tag records itself: a commit ref, or a tag object with a message. */
export type CommitTagKind = "lightweight" | "annotated";

/** The commit the form acts on, narrowed from the menu target. */
export interface CommitActionTarget {
  readonly hash: string;
  readonly subject: string;
}

/** Why a form cannot be submitted; the view localizes each code. */
export type CommitActionIssue =
  | "hashIncomplete"
  | "nameRequired"
  | "nameShape"
  | "nameRefs"
  | "messageRequired";

/** One open form, including the phase that blocks a duplicate submit. */
export interface CommitActionState {
  readonly kind: CommitActionKind;
  readonly target: CommitActionTarget;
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
  readonly phase: "editing" | "submitting";
  /** A validation problem raised by the last submit attempt. */
  readonly issue?: CommitActionIssue;
  /** The host's refusal, kept on screen for the next attempt. */
  readonly error?: string;
}

/** Fields the form edits; a patch rather than six callbacks. */
export interface CommitActionEdit {
  readonly name?: string;
  readonly tagKind?: CommitTagKind;
  readonly message?: string;
  readonly checkout?: boolean;
}

/** A validated request or the one reason it could not be built. */
export type CommitActionValidation =
  | { readonly ok: true; readonly request: GitRunRequest }
  | { readonly ok: false; readonly issue: CommitActionIssue };

/** What one submit attempt produced; no request means nothing was sent. */
export interface CommitActionSubmission {
  readonly state: CommitActionState;
  readonly request?: GitRunRequest;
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
 * @param kind - which write the reader picked.
 * @param target - the commit row the menu was opened on.
 * @returns the initial editing state.
 */
export function createCommitAction(kind: CommitActionKind, target: CommitActionTarget): CommitActionState {
  return { kind, target, name: "", tagKind: "lightweight", message: "", phase: "editing" };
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
  return { ...state, ...edit, issue: undefined, error: undefined };
}

/**
 * Check the form and build the request the host will receive.
 * @param state - current form state.
 * @param sessionId - session whose worktree the action runs in.
 * @returns the request, or the first problem in reading order.
 */
export function validateCommitAction(state: CommitActionState, sessionId: string): CommitActionValidation {
  if (!isFullCommitHash(state.target.hash)) return { ok: false, issue: "hashIncomplete" };
  // Checking out a commit names nothing new, so it has no name to validate.
  if (state.kind === "checkout") {
    return {
      ok: true,
      request: { sessionId, operation: "checkout", hash: state.target.hash },
    };
  }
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
 * Begin one submit.
 *
 * Returns the same state object when the form is already submitting, which is
 * the signal the caller uses to ignore the second click: a fresh object would
 * repaint a disabled button as enabled for a moment and could read as progress.
 * @param state - current form state.
 * @param sessionId - session whose worktree the action runs in.
 * @returns the next state and, when the form is valid, the request to send.
 */
export function beginCommitAction(state: CommitActionState, sessionId: string): CommitActionSubmission {
  if (state.phase !== "editing") return { state };
  const validation = validateCommitAction(state, sessionId);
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
