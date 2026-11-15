/**
 * Integrating one commit into the branch the reader is on: merge and rebase.
 *
 * Both move the current branch, so both are refused anywhere except on a local
 * branch: a detached HEAD has no branch to integrate into, and an unfinished
 * sequence already owns the index and the sentinel files.
 *
 * Neither outcome is read from git's wording:
 *
 * - a command that exits 0 without moving HEAD did nothing. That is how "already
 *   up to date" arrives, and reporting it as a success would tell the reader a
 *   commit exists that does not.
 * - a merge that stops is a `MERGE_HEAD` and unmerged index entries; a rebase
 *   that stops is `rebase-merge` or `rebase-apply` under the git directory. Both
 *   are reported as `conflict` with the real paths and left exactly as git left
 *   them: nothing here runs `--abort` or `--continue` behind the reader's back.
 * - a rebase rewrites the commits it replays, so the hash read at the entrance
 *   cannot be compared with the one after it. Only the exit status and the
 *   sequence directory say what happened.
 *
 * `--no-ff` is the one flag with a subtle effect: on a history that could
 * fast-forward it is what turns the merge into a merge commit, and on a diverged
 * history git makes one either way.
 */
import { fail } from "../failure.ts";
import type { GitRunner, GitRunResult as GitCommandResult } from "../git.ts";
import type { GitFailureCode, GitRunResult } from "../types.ts";
import { detailOf, unmergedPaths } from "./stash.ts";
import { readActionState, type GitSequence } from "./state.ts";

export type IntegrateOperation = "merge" | "rebase";

/** Everything about the worktree the entry endpoint read before the write. */
export interface IntegrateOptions {
  readonly runner: GitRunner;
  readonly cwd: string;
  /** HEAD as it was read before the action was allowed to start. */
  readonly head: string | null;
  /** Checked-out local branch; null when HEAD is detached or unborn. */
  readonly branch: string | null;
  readonly dirty: boolean;
  readonly sequence: readonly GitSequence[];
}

/** One integration request; the flag only exists on the merge arm. */
export type IntegrateRequest =
  | { readonly operation: "merge"; readonly hash: string; readonly noFastForward: boolean }
  | { readonly operation: "rebase"; readonly hash: string };

/** The one-line refusal shape, with the repository left exactly as it was. */
function refusal(
  code: GitFailureCode,
  message: string,
  repository: "unchanged" | "unknown" = "unchanged",
): GitRunResult {
  return { ...fail(code, message), repository };
}

/** Full object id of HEAD, or null when the probe could not read one. */
async function currentHead(runner: GitRunner, cwd: string): Promise<string | null> {
  const result = await runner.run(["rev-parse", "--verify", "--quiet", "HEAD"], { cwd });
  if (result.timedOut || result.cancelled || result.exitCode !== 0) return null;
  const head = result.stdout.trim();
  return head === "" ? null : head;
}

function argvFor(request: IntegrateRequest): readonly string[] {
  if (request.operation === "rebase") {
    // Deliberately the plain form: an interactive rebase would wait for an
    // editor this endpoint cannot show, and `-i` is the one spelling that turns
    // the command into a prompt.
    return ["rebase", request.hash];
  }
  return request.noFastForward
    ? ["merge", "--no-edit", "--no-ff", request.hash]
    : ["merge", "--no-edit", request.hash];
}

/** True when HEAD is on no branch, which both integrations require. */
function detachedRefusal(operation: IntegrateOperation): GitRunResult {
  return refusal(
    "invalid-request",
    `${operation} needs a local branch checked out; HEAD is detached. Check out a branch first`,
  );
}

/**
 * Read the state a failed integration left and classify it.
 *
 * The sentinel decides before the path list does: a rebase stopped for a reason
 * other than a content conflict still leaves `rebase-merge` behind, and that is
 * a sequence the reader owns. A failure with no sentinel and an unchanged HEAD
 * never started writing, so it is a refusal the form can stay open on.
 */
async function settleFailure(
  options: IntegrateOptions,
  request: IntegrateRequest,
  command: GitCommandResult,
): Promise<GitRunResult> {
  const detail = command.timedOut
    ? "the command exceeded its deadline"
    : command.cancelled
      ? "cancelled"
      : detailOf(command);
  if (command.timedOut || command.cancelled) return refusal("git-failed", detail, "unknown");

  const state = await readActionState({ runner: options.runner, cwd: options.cwd });
  if (!state.ok) return refusal("git-failed", detail, "unknown");
  const after = await currentHead(options.runner, options.cwd);
  const paths = await unmergedPaths({ runner: options.runner, cwd: options.cwd });

  if (state.state.sequence.includes(request.operation) || paths.length > 0) {
    return {
      ok: true,
      outcome: "conflict",
      operation: request.operation,
      headBefore: options.head,
      headAfter: after,
      conflictedPaths: paths,
      message: detail,
    };
  }
  return refusal("git-failed", detail, after === options.head && !state.state.dirty ? "unchanged" : "unknown");
}

/**
 * Integrate one commit into the current branch.
 *
 * The caller has already checked the request shape and that HEAD and the branch
 * still match the client's view. Everything here is either a precondition of the
 * worktree or the outcome of the one command this operation may build.
 * @param options - runner, worktree root and the state read before the action.
 * @param request - merge with its `--no-ff` choice, or a non-interactive rebase.
 * @param signal - the caller's signal; a stopped sequence is never cleaned up.
 * @returns success, noop, conflict, or a refusal.
 */
export async function integrateBranch(
  options: IntegrateOptions,
  request: IntegrateRequest,
  signal?: AbortSignal,
): Promise<GitRunResult> {
  if (options.branch === null) return detachedRefusal(request.operation);
  if (options.dirty) {
    return refusal("invalid-request", "the worktree has uncommitted changes; commit or stash them first");
  }
  if (options.sequence.length > 0) {
    const running = options.sequence[0] ?? "sequence";
    return refusal("invalid-request", `a ${running} is in progress; finish or abort it first`);
  }

  const command = await options.runner.run(argvFor(request), { cwd: options.cwd, signal });
  if (command.timedOut || command.cancelled || command.exitCode !== 0) {
    return settleFailure(options, request, command);
  }

  const after = await currentHead(options.runner, options.cwd);
  if (after === options.head) {
    return {
      ok: true,
      outcome: "noop",
      operation: request.operation,
      headBefore: options.head,
      headAfter: after,
      conflictedPaths: [],
      message: "HEAD did not move: this branch already contains the commit",
    };
  }
  return {
    ok: true,
    outcome: "success",
    operation: request.operation,
    headBefore: options.head,
    headAfter: after,
    conflictedPaths: [],
  };
}
