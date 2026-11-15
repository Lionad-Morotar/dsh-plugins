/**
 * Moving the current branch back to an older commit: the three reset modes.
 *
 * The modes are one command with one flag, but they promise three different
 * things, and the endpoint's job is to keep those promises apart:
 *
 * - `--soft` moves HEAD only. Whatever was staged stays staged, now measured
 *   against the older tree, so the reader keeps a ready-to-commit index.
 * - `--mixed` (git's default, spelled out here) also rewrites the index to the
 *   target tree. Worktree files are untouched; a path that only existed in the
 *   dropped commit survives as an untracked file.
 * - `--hard` replaces the index and the worktree. It is the one mode that loses
 *   work, and it is also the reason no dirty-worktree check lives here: hard
 *   reset *is* how a reader discards what they no longer want, and how they
 *   abort a half-finished merge, cherry-pick or revert. The endpoint never
 *   stashes first and never cleans afterwards, so what git deletes is gone.
 *
 * Because `--hard` cannot be undone from inside the panel, the request has to
 * name the branch it is about to move. The client asks the reader to type it;
 * this half re-checks it against the branch git reports, so a crafted request
 * cannot skip the typing. Soft and mixed do not need the confirmation: they
 * keep every byte of the work the reader had.
 *
 * A detached HEAD is refused for all three: there is no branch to move, and
 * `git reset` would move the anonymous HEAD that the next checkout replaces.
 */
import { fail } from "../failure.ts";
import type { GitRunner, GitRunResult as GitCommandResult } from "../git.ts";
import type { GitFailureCode, GitRunResult } from "../types.ts";

/** The three ways git can move a branch back. */
export type ResetMode = "soft" | "mixed" | "hard";

/** Everything about the worktree the entry endpoint read before the write. */
export interface ResetOptions {
  readonly runner: GitRunner;
  readonly cwd: string;
  /** HEAD as it was read before the action was allowed to start. */
  readonly head: string | null;
  /** Checked-out local branch; null when HEAD is detached or unborn. */
  readonly branch: string | null;
}

/** One reset request; `expectedBranch` is the typed confirmation for hard. */
export interface ResetRequest {
  readonly mode: ResetMode;
  readonly hash: string;
  readonly expectedBranch?: string;
}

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

/**
 * The one command a reset may build.
 *
 * The mode is spelled as a long flag so the argv names the promise the reader
 * chose; git would default to `--mixed` when the flag were missing, and a
 * missing flag must never silently become a destructive one.
 */
function argvFor(request: ResetRequest): readonly string[] {
  return ["reset", `--${request.mode}`, request.hash];
}

/**
 * Move the current branch to one commit.
 *
 * The caller has already checked the request shape, the complete object id, the
 * object kind, `expectedHead` and, for hard, the branch name. Everything here is
 * either a precondition of the worktree or the outcome of the one command this
 * operation may build.
 * @param options - runner, worktree root and the state read before the action.
 * @param request - which mode, which commit, and hard's typed branch name.
 * @param signal - the caller's signal.
 * @returns success, or a refusal that says whether the repository was touched.
 */
export async function resetBranch(
  options: ResetOptions,
  request: ResetRequest,
  signal?: AbortSignal,
): Promise<GitRunResult> {
  if (options.head === null) {
    return refusal("invalid-request", "reset needs a commit to move from; this branch has no history yet");
  }
  if (options.branch === null) {
    return refusal(
      "invalid-request",
      "reset needs a local branch checked out; HEAD is detached. Check out a branch first",
    );
  }
  if (request.mode === "hard") {
    if (request.expectedBranch === undefined || request.expectedBranch === "") {
      return refusal("invalid-request", "a hard reset needs the current branch name typed in to confirm");
    }
    if (request.expectedBranch !== options.branch) {
      return refusal(
        "invalid-request",
        `branch moved: expected ${request.expectedBranch}, found ${options.branch}`,
      );
    }
  }

  const command: GitCommandResult = await options.runner.run(argvFor(request), { cwd: options.cwd, signal });
  if (command.timedOut) return refusal("timeout", "the command exceeded its deadline", "unknown");
  if (command.cancelled) return refusal("git-failed", "cancelled", "unknown");
  if (command.exitCode !== 0) {
    // A failed reset may have moved the ref before the worktree half failed, so
    // the answer is only `unchanged` once HEAD is read back and still matches.
    const after = await currentHead(options.runner, options.cwd);
    const detail = command.stderr.trim();
    const message = detail === "" ? "the reset command failed" : detail;
    return refusal("git-failed", message, after === options.head ? "unchanged" : "unknown");
  }

  // Deliberately no `noop` arm: a hard reset to the commit HEAD already names
  // still replaces the index and the worktree, so "HEAD did not move" would say
  // nothing about whether the repository changed.
  return {
    ok: true,
    outcome: "success",
    operation: "reset",
    headBefore: options.head,
    headAfter: await currentHead(options.runner, options.cwd),
    conflictedPaths: [],
  };
}
