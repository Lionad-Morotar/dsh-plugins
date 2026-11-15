/**
 * One write at a time per worktree.
 *
 * Two actions racing in the same repository can each pass a check the other is
 * about to invalidate: two create-branch requests both see the name free, both
 * call `git branch`, and the loser comes back as git's own "already exists"
 * failure instead of our refusal. Serializing by worktree root removes the
 * race without serializing unrelated repositories: the key is what
 * `git rev-parse --show-toplevel` answered, not the request's directory, so a
 * trailing slash or a symlinked path cannot split one worktree into two queues.
 *
 * The queue is a process-local map, which is the right lifetime for it: the
 * host half is the only writer, and a restart has no in-flight action to keep.
 * The tail swallows rejections so one failed action cannot poison the queue,
 * while the value handed to the caller still rejects with the original error.
 */
import type { GitRunner } from "../git.ts";
import type { GitFailure } from "../types.ts";

const tails = new Map<string, Promise<void>>();

/**
 * Run `task` after everything already queued for `key` has settled.
 * @param key - the worktree root the action writes into.
 * @param task - the action itself.
 * @returns the task's result, or its rejection.
 */
export function enqueueGitAction<T>(key: string, task: () => Promise<T>): Promise<T> {
  const previous = tails.get(key) ?? Promise.resolve();
  // `then(task, task)` keeps the queue moving after a failed action: the next
  // request deserves its own attempt, not a queue that is permanently rejected.
  const result = previous.then(task, task);
  const tail = result.then(
    () => undefined,
    () => undefined,
  );
  tails.set(key, tail);
  void tail.then(() => {
    if (tails.get(key) === tail) tails.delete(key);
  });
  return result;
}

/** Where one worktree is, or why git could not name it. */
export type WorktreeRootRead =
  | { readonly ok: true; readonly root: string }
  | { readonly ok: false; readonly failure: GitFailure };

/**
 * Resolve the worktree root that names the queue for `cwd`.
 *
 * Both write entry points (`run` and `switchBranch`) read the key through this
 * one function, so a trailing slash, a symlink or a request made from a
 * subdirectory cannot split a single worktree into two queues.
 * @param runner - the git runner to probe with.
 * @param cwd - the directory the request arrived in.
 * @param signal - the caller's signal; the probe reads, it never writes.
 * @returns the absolute root git named, or the mapped refusal.
 */
export async function readWorktreeRoot(
  runner: GitRunner,
  cwd: string,
  signal?: AbortSignal,
): Promise<WorktreeRootRead> {
  const probe = await runner.run(["rev-parse", "--show-toplevel"], { cwd, signal });
  if (probe.timedOut) return { ok: false, failure: { code: "timeout", message: "the command exceeded its deadline" } };
  if (probe.cancelled) return { ok: false, failure: { code: "git-failed", message: "cancelled" } };
  if (probe.exitCode !== 0) {
    const detail = probe.stderr.trim();
    return {
      ok: false,
      failure: { code: "git-failed", message: detail === "" ? "the worktree root could not be resolved" : detail },
    };
  }
  const root = probe.stdout.trim();
  if (root === "") return { ok: false, failure: { code: "git-failed", message: "the worktree root could not be resolved" } };
  return { ok: true, root };
}
