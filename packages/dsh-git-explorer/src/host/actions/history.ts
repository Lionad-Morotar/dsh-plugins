/**
 * The two history replays: cherry-pick and revert.
 *
 * Both are sequencer commands: git applies one commit's change to the current
 * HEAD and either commits it, stops on a conflict, or stops with nothing to
 * commit. The endpoint owns the three states instead of leaving them to a
 * dialog:
 *
 * - a conflict is a business outcome, not a failed request. The sequence stays
 *   exactly as git left it (the sentinel file, the unmerged index entries), so
 *   the reader can resolve it in their own tools and continue or abort there.
 *   Nothing here runs `--continue` or `--abort` behind their back.
 * - an empty patch is recognised from state, never from git's wording: the exit
 *   status is non-zero, the worktree is clean and our own sentinel exists. That
 *   is the "nothing to commit, skip it" state, and `--skip` is what clears it.
 *   The message text differs between git versions; the state does not.
 * - every other failure may have applied half a change, so the sequence is
 *   aborted and the repository is reported `unknown`: the panel must reload
 *   before offering another write.
 *
 * A merge commit has several parents, so it needs a mainline: the parent the
 * change is measured against. The host validates the number against the real
 * parent list before anything runs. Without that check `git cherry-pick -m 3`
 * of a two-parent commit would fail with git's own wording, and the request
 * that produced it would look like a repository problem.
 *
 * The worktree must be clean and no sequence may be unfinished before either
 * command runs. `git cherry-pick` would otherwise mix the parked changes into
 * the new commit; a second sequence started on top of a stopped one would make
 * the sentinel files ambiguous.
 */
import { fail } from "../failure.ts";
import type { GitRunner, GitRunResult as GitCommandResult } from "../git.ts";
import type { GitFailure, GitRunResult } from "../types.ts";
import { detailOf, readFailure } from "./stash.ts";
import { readActionState, type GitSequence } from "./state.ts";

export type HistoryOperation = "cherry-pick" | "revert";

/** Everything about the worktree the entry endpoint read before the write. */
export interface HistoryActionOptions {
  readonly runner: GitRunner;
  readonly cwd: string;
  /** HEAD as it was read before the action was allowed to start. */
  readonly head: string | null;
  readonly dirty: boolean;
  readonly sequence: readonly GitSequence[];
}

/** One commit to replay onto the current HEAD. */
export interface HistoryReplayRequest {
  readonly operation: HistoryOperation;
  readonly hash: string;
  /** 1-based parent of a merge commit; ignored for a one-parent commit. */
  readonly mainline?: number;
}

/** The one-line refusal shape, with the repository left exactly as it was. */
function refusal(
  code: GitFailure["code"],
  message: string,
  repository: "unchanged" | "unknown" = "unchanged",
): GitRunResult {
  return { ...fail(code, message), repository };
}

function commandFailure(result: GitCommandResult): GitFailure | null {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  return null;
}

/** Full object id of HEAD, or null when the probe could not read one. */
async function currentHead(runner: GitRunner, cwd: string): Promise<string | null> {
  const result = await runner.run(["rev-parse", "--verify", "--quiet", "HEAD"], { cwd });
  if (result.timedOut || result.cancelled || result.exitCode !== 0) return null;
  const head = result.stdout.trim();
  return head === "" ? null : head;
}

type ParentRead =
  | { readonly count: number; readonly failure?: undefined }
  | { readonly count?: undefined; readonly failure: GitFailure };

/**
 * Count the parents of one commit.
 *
 * `rev-list --parents -n 1` prints the commit followed by its parents on one
 * line, which is the cheapest shape that answers both "is this a merge" and
 * "how many mainlines are legal".
 */
async function parentCount(runner: GitRunner, cwd: string, hash: string): Promise<ParentRead> {
  const result = await runner.run(["rev-list", "--parents", "-n", "1", hash], { cwd });
  const failure = readFailure(result);
  if (failure !== null) return { failure };
  const [line = ""] = result.stdout.trim().split("\n");
  const fields = line.split(/\s+/u).filter(field => field !== "");
  return { count: Math.max(0, fields.length - 1) };
}

type UnmergedRead =
  | { readonly paths: readonly string[]; readonly failure?: undefined }
  | { readonly paths?: undefined; readonly failure: GitFailure };

/**
 * Paths with an unmerged index entry.
 *
 * `-z` is what keeps a path containing a space or a newline one path instead of
 * two, and the same spelling the panel's other status reader uses.
 */
async function unmergedPaths(runner: GitRunner, cwd: string): Promise<UnmergedRead> {
  const result = await runner.run(["diff", "--name-only", "--diff-filter=U", "-z"], { cwd });
  const failure = readFailure(result);
  if (failure !== null) return { failure };
  return { paths: result.stdout.split("\0").filter(path => path !== "") };
}

function argvFor(request: HistoryReplayRequest): readonly string[] {
  const mainline = request.mainline === undefined ? [] : ["-m", String(request.mainline)];
  return request.operation === "cherry-pick"
    ? ["cherry-pick", ...mainline, request.hash]
    : ["revert", "--no-edit", ...mainline, request.hash];
}

function emptyOutcome(
  operation: HistoryOperation,
  headBefore: string | null,
  headAfter: string | null,
  message: string,
): GitRunResult {
  return { ok: true, outcome: "empty", operation, headBefore, headAfter, conflictedPaths: [], message };
}

function conflictOutcome(
  operation: HistoryOperation,
  headBefore: string | null,
  headAfter: string | null,
  paths: readonly string[],
  message: string,
): GitRunResult {
  return { ok: true, outcome: "conflict", operation, headBefore, headAfter, conflictedPaths: paths, message };
}

/**
 * Abort whatever sequence the failed command left and report the write as
 * unknown.
 *
 * The abort deliberately runs without the caller's signal: a cancelled request
 * still owns a half-started sequence, and leaving it behind would make the next
 * action refuse with "a cherry-pick is in progress" for a failure nobody can
 * see. The abort's own failure is appended rather than replacing git's reason.
 */
async function abortAndRefuse(
  options: HistoryActionOptions,
  request: HistoryReplayRequest,
  message: string,
): Promise<GitRunResult> {
  const aborted = await options.runner.run([request.operation, "--abort"], { cwd: options.cwd });
  const note =
    !aborted.timedOut && !aborted.cancelled && aborted.exitCode === 0
      ? "the sequence was aborted"
      : `the sequence could not be aborted: ${detailOf(aborted)}`;
  return refusal("git-failed", `${message}; ${note}`, "unknown");
}

/**
 * Turn a failed sequencer command into one of the three outcomes.
 *
 * The order matters: a timeout or a cancellation is never a clean worktree (the
 * command may have stopped mid-write), and a clean worktree whose HEAD moved is
 * not an empty patch either. Only then does the sentinel decide whether `--skip`
 * is the right cleanup.
 */
async function settleFailure(
  options: HistoryActionOptions,
  request: HistoryReplayRequest,
  command: GitCommandResult,
): Promise<GitRunResult> {
  const detail = command.timedOut
    ? "the command exceeded its deadline"
    : command.cancelled
      ? "cancelled"
      : detailOf(command);
  if (command.timedOut || command.cancelled) return abortAndRefuse(options, request, detail);

  const state = await readActionState({ runner: options.runner, cwd: options.cwd });
  if (!state.ok) return abortAndRefuse(options, request, detail);
  const after = await currentHead(options.runner, options.cwd);

  if (!state.state.dirty && after === options.head && state.state.sequence.includes(request.operation)) {
    // "Nothing to commit, skip it" is the one clean-worktree failure that is
    // ours to clean up. A clean failure without our sentinel is a refusal git
    // decided before starting a sequence (a root commit, an unmerged path), so
    // it belongs to the abort path instead.
    const skipped = await options.runner.run([request.operation, "--skip"], { cwd: options.cwd });
    if (skipped.timedOut || skipped.cancelled || skipped.exitCode !== 0) {
      return abortAndRefuse(options, request, `${detail}; skip failed: ${detailOf(skipped)}`);
    }
    return emptyOutcome(
      request.operation,
      options.head,
      await currentHead(options.runner, options.cwd),
      "nothing to commit: this commit's change is already present, so the sequence was skipped",
    );
  }

  const unmerged = await unmergedPaths(options.runner, options.cwd);
  if (unmerged.failure === undefined && unmerged.paths.length > 0) {
    return conflictOutcome(request.operation, options.head, after, unmerged.paths, detail);
  }
  return abortAndRefuse(options, request, detail);
}

/**
 * Replay one commit onto the current HEAD.
 *
 * The caller has already checked the request shape (a full object id, a
 * positive integer mainline) and that HEAD and the branch still match the
 * client's view. Everything here is either a precondition of the worktree or a
 * property of the commit itself, read before a command that can write.
 * @param options - runner, worktree root and the state read before the action.
 * @param request - which replay, on which commit, against which merge parent.
 * @param signal - the caller's signal; sequence cleanup after a failure does not
 * inherit it.
 * @returns success, conflict, empty, or a refusal.
 */
export async function replayCommit(
  options: HistoryActionOptions,
  request: HistoryReplayRequest,
  signal?: AbortSignal,
): Promise<GitRunResult> {
  if (options.dirty) {
    return refusal("invalid-request", "the worktree has uncommitted changes; commit or stash them first");
  }
  if (options.sequence.length > 0) {
    const running = options.sequence[0] ?? "sequence";
    return refusal("invalid-request", `a ${running} is in progress; finish or abort it first`);
  }

  const parents = await parentCount(options.runner, options.cwd, request.hash);
  if (parents.failure !== undefined) return refusal(parents.failure.code, parents.failure.message);

  if (parents.count > 1) {
    if (request.mainline === undefined) {
      return refusal("invalid-request", `a merge commit needs a mainline parent (1..${String(parents.count)})`);
    }
    if (
      !Number.isInteger(request.mainline) ||
      request.mainline < 1 ||
      request.mainline > parents.count
    ) {
      return refusal(
        "invalid-request",
        `mainline ${String(request.mainline)} is outside 1..${String(parents.count)} for this merge commit`,
      );
    }
  } else if (request.mainline !== undefined) {
    return refusal("invalid-request", "mainline applies only to merge commits");
  }

  const command = await options.runner.run(argvFor(request), { cwd: options.cwd, signal });
  if (command.timedOut || command.cancelled || command.exitCode !== 0) {
    return settleFailure(options, request, command);
  }

  return {
    ok: true,
    outcome: "success",
    operation: request.operation,
    headBefore: options.head,
    headAfter: await currentHead(options.runner, options.cwd),
    conflictedPaths: [],
  };
}
