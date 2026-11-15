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
