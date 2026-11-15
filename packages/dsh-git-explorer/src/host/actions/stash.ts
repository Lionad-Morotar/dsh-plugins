/**
 * Parking a dirty worktree around a HEAD move.
 *
 * Every action that changes what HEAD names (`switch`, a detached checkout, a
 * branch created and checked out) has to get the reader's uncommitted work out
 * of the way first, and put it back afterwards. The ordering is what keeps the
 * worktree recoverable, so it lives here once instead of once per action:
 *
 * - the stack top is read on both sides of the push, because `stash push` can
 *   exit 0 without creating an entry (a worktree that is only dirty through
 *   submodule content). An unchanged top proves nothing was parked, and the
 *   restore is then skipped entirely: popping would silently consume an older
 *   entry that belongs to the user.
 * - a failed action pops the entry back, and that pop deliberately does not
 *   take the caller's signal. A cancelled request still owns a stash entry, so
 *   the cleanup has to run after nobody is waiting for the answer anymore.
 * - a restore that conflicts keeps the entry and reports the failure as a
 *   message. The markers it wrote into the worktree are the state the reader
 *   has to resolve, so nothing is aborted, dropped or repaired here.
 *
 * `detailOf` and `readFailure` are exported because the switch reads its branch
 * inventory and worktree status through the same words: one vocabulary for one
 * panel, whether the failing command was the stash or the probe around it.
 */
import { WORKTREE_STATUS_ARGS } from "../branches.ts";
import type { GitRunner, GitRunResult } from "../git.ts";
import { parseStatusZ } from "../parse.ts";
import type { GitFailure } from "../types.ts";

/** Runner plus the worktree root every command here runs in. */
export interface StashOptions {
  readonly runner: GitRunner;
  readonly cwd: string;
}

const STASH_TOP_ARGS = ["stash", "list", "--format=%H", "-1"] as const;
const STASH_POP_ARGS = ["stash", "pop", "stash@{0}"] as const;
const MAX_DETAIL_LINES = 3;

/**
 * One line the overlay can display: the first three non-empty stderr lines,
 * trimmed and semicolon separated. A silent failure falls back to the exit
 * status so the panel never reports an empty reason.
 */
export function detailOf(result: GitRunResult): string {
  const lines = result.stderr
    .split("\n")
    .map(line => line.trim())
    .filter(line => line !== "")
    .slice(0, MAX_DETAIL_LINES);
  if (lines.length > 0) return lines.join("; ");
  return result.exitCode === null
    ? "the command was terminated by a signal"
    : `the command exited with code ${String(result.exitCode)}`;
}

/** Map any failed read command; null means its stdout is usable. */
export function readFailure(result: GitRunResult): GitFailure | null {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  if (result.exitCode !== 0) return { code: "git-failed", message: detailOf(result) };
  if (result.stdoutLossy) return { code: "git-failed", message: "command output exceeded the collection budget" };
  return null;
}

/** Top object id of the stash stack, or null when it is empty. */
type StashTop =
  | { readonly top: string | null; readonly failure?: undefined }
  | { readonly top?: undefined; readonly failure: GitFailure };

/**
 * Read the top of the stash stack. The object id is the only stable identity
 * here: messages are localized and exit codes cannot tell a no-op push from one
 * that created an entry.
 */
async function readStashTop(runner: GitRunner, cwd: string, signal?: AbortSignal): Promise<StashTop> {
  const listed = await runner.run([...STASH_TOP_ARGS], { cwd, signal });
  const failure = readFailure(listed);
  if (failure !== null) return { failure };
  const [first = ""] = listed.stdout.split("\n");
  const top = first.trim();
  return { top: top === "" ? null : top };
}

/**
 * What parking left behind: the entry this call created, or null when there was
 * nothing to park (or the push created nothing, which is not an error).
 */
export type StashParkResult =
  | { readonly ok: true; readonly entry: string | null }
  | {
      readonly ok: false;
      readonly error: GitFailure;
      /**
       * Whether a `stash push` may have run and landed an entry.
       *
       * `false` is a refusal that ran no push (or one git refused cleanly);
       * `true` is a push that ran but whose entry id could not be verified;
       * `"unknown"` is a push that was cut off (timeout, cancellation, killed
       * process) and may or may not have parked the changes. A caller may
       * report the repository as unchanged only on `false`: a worktree whose
       * changes might now be parked is not "as it was".
       */
      readonly parked: boolean | "unknown";
    };

/**
 * Park the worktree in a stash entry (`--include-untracked`).
 *
 * The caller has already decided that the worktree is dirty. A failure before
 * the push leaves the worktree exactly as it was; a failure after it reports
 * `parked: true`, because the changes may now sit on the stack even though the
 * entry id could not be verified.
 * @param options - runner and the worktree root.
 * @param message - the entry's subject, naming the action that parked it.
 * @param signal - the caller's signal; nothing has been parked if it fires.
 * @returns the entry id this call created, or the reason it could not park.
 */
export async function parkWorktree(
  options: StashOptions,
  message: string,
  signal?: AbortSignal,
): Promise<StashParkResult> {
  const before = await readStashTop(options.runner, options.cwd, signal);
  if (before.failure !== undefined) return { ok: false, error: before.failure, parked: false };

  const stash = await options.runner.run(["stash", "push", "--include-untracked", "-m", message], {
    cwd: options.cwd,
    signal,
  });
  const stashError = readFailure(stash);
  if (stashError !== null) {
    // A command cut off mid-write has no trustworthy exit code: the push may
    // have saved the changes already. Saying `false` here would let a caller
    // report a worktree whose edits moved into the stash as untouched.
    const cutOff = stash.timedOut || stash.cancelled || stash.exitCode === null;
    return { ok: false, error: stashError, parked: cutOff ? "unknown" : false };
  }

  const after = await readStashTop(options.runner, options.cwd, signal);
  // The push ran but its result cannot be verified. No pop is attempted: an
  // unchanged top is the only proof that nothing of ours sits on the stack, and
  // the changes are safe in the stash when it did create an entry.
  if (after.failure !== undefined) return { ok: false, error: after.failure, parked: true };
  if (after.top === null || after.top === before.top) return { ok: true, entry: null };
  return { ok: true, entry: after.top };
}

/**
 * What restoring produced: success, or the failure plus the line the panel
 * shows for it. `failure` is the mapped refusal (what a rollback note needs),
 * `message` is the readable summary of the conflicting pop.
 */
export type StashRestoreResult =
  | { readonly ok: true }
  | { readonly ok: false; readonly failure: GitFailure; readonly message: string };

/**
 * Put a parked entry back on the worktree.
 *
 * There is deliberately no `signal` parameter: this runs as cleanup after the
 * action already answered, and a cancelled request must not leave the entry
 * behind. Both the rollback of a failed action and the restore after a
 * successful one use this, and both name `stash@{0}` explicitly rather than
 * relying on pop's default operand.
 * @param options - runner and the worktree root.
 * @returns success, or the refusal with its mapped and readable forms.
 */
export async function restoreWorktree(options: StashOptions): Promise<StashRestoreResult> {
  const popped = await options.runner.run([...STASH_POP_ARGS], { cwd: options.cwd });
  const failure = readFailure(popped);
  if (failure === null) return { ok: true };
  // A timeout has to keep its own wording; every other refusal is git's own
  // three-line summary. Both are what the panel shows next to the kept entry.
  const message = popped.timedOut ? "the command exceeded its deadline" : detailOf(popped);
  return { ok: false, failure, message };
}

/**
 * Paths the conflicting restore left unmerged.
 *
 * A pop that conflicts writes markers and keeps the index entries; the status
 * probe is what turns that into the list the panel reports. A status read that
 * itself fails yields an empty list: the restore failure is already the answer,
 * and inventing paths would be worse than listing none.
 * @param options - runner and the worktree root.
 * @returns unique paths with an unmerged index entry.
 */
export async function unmergedPaths(options: StashOptions): Promise<readonly string[]> {
  const status = await options.runner.run([...WORKTREE_STATUS_ARGS], { cwd: options.cwd });
  if (readFailure(status) !== null) return [];
  const paths = new Set<string>();
  for (const change of parseStatusZ(status.stdout)) {
    if (change.status === "conflicted") paths.add(change.path);
  }
  return [...paths];
}
