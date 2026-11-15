/**
 * HEAD moves: switching to a branch the repository already has, and checking
 * out one commit (detached) or a branch that is created and checked out in the
 * same gesture.
 *
 * The child gets fixed argv arrays built from an already validated name and a
 * full object id, so nothing about either is ever seen by a shell. Two
 * boundaries remain and both are enforced here:
 *
 * - a switch target is checked against the real `refs/heads` inventory before
 *   the switch runs. A revision expression (`HEAD~1`, `@{1}`) is a valid
 *   argument to `git switch` but not a branch, and the enumeration is what
 *   tells them apart; a leading dash would be read as an option instead of a
 *   name. `--no-guess` keeps a name that only exists as a remote-tracking ref
 *   from silently creating a local branch.
 * - a branch created by the panel is checked against git's own name rules and
 *   proven free before anything moves (`checkNewRefName`), because `git switch
 *   -c` would otherwise create a second branch next to the one the reader
 *   meant.
 *
 * The inventory is read with full ref names. `%(refname:short)` is shorter but
 * ambiguous when a tag shares a branch name: git then prints `heads/<name>`,
 * which would reject a branch that really exists.
 *
 * A dirty worktree cannot be moved in place, so every action here parks it in a
 * stash entry first and puts it back afterwards (`./actions/stash.ts` owns the
 * ordering and the two object-id probes). A failed action pops the entry back;
 * a failing restore keeps the entry and still reports the move as having
 * happened, because HEAD really did change. A stashed restore that conflicts
 * writes markers into the worktree; those markers are the state the user has to
 * resolve, so nothing is aborted or dropped here.
 *
 * `checkout` deliberately uses `git switch --detach <hash>` and nothing else:
 * `--no-guess` in the same argv would change which spelling git accepts, and
 * the caller has already proven the string is a full commit id.
 */
import { checkNewRefName } from "./actions/names.ts";
import { enqueueGitAction, readWorktreeRoot } from "./actions/queue.ts";
import {
  detailOf,
  parkWorktree,
  readFailure,
  restoreWorktree,
  unmergedPaths,
  type StashParkResult,
} from "./actions/stash.ts";
import { WORKTREE_STATUS_ARGS } from "./branches.ts";
import { fail } from "./failure.ts";
import type { GitRunner, GitRunResult } from "./git.ts";
import type {
  GitFailure,
  GitRunOperation,
  GitRunResult as ActionRunResult,
  GitSwitchRequest,
  GitSwitchResult,
} from "./types.ts";

export interface SwitchOptions {
  readonly runner: GitRunner;
  readonly cwd: string;
}

/**
 * Options for an action that moves HEAD.
 *
 * `head` is what the entry endpoint read before it let the action start; the
 * action reports it back as `headBefore`, and uses it to tell a refused command
 * that moved nothing from one that already landed.
 */
export interface HeadActionOptions extends SwitchOptions {
  readonly head: string | null;
}

/** One commit to check out detached. */
export interface CheckoutRequest {
  readonly hash: string;
}

/** One branch to create at a commit and switch to. */
export interface CreateBranchCheckoutRequest {
  readonly hash: string;
  readonly name: string;
}

const REF_FORMAT = "--format=%(refname)";
const HEADS_PREFIX = "refs/heads/";
const MAX_NAME_LENGTH = 255;

/**
 * Shapes that cannot be a local branch, checked in this order so the message
 * names the first real problem. `..`, `~`, `^` and `@{` are revision syntax;
 * a leading dash is an option; a trailing slash is a directory, not a ref.
 */
const NAME_RULES: readonly (readonly [reason: string, invalid: (name: string) => boolean])[] = [
  ["must not contain a NUL byte", name => name.includes("\0")],
  ["must not contain a space", name => name.includes(" ")],
  ['must not contain ".."', name => name.includes("..")],
  ['must not contain "~"', name => name.includes("~")],
  ['must not contain "^"', name => name.includes("^")],
  ['must not contain "@{"', name => name.includes("@{")],
  ["must not start with a dash", name => name.startsWith("-")],
  ["must not end with a slash", name => name.endsWith("/")],
];

function nameProblem(value: unknown): string | null {
  if (typeof value !== "string" || value === "") return "name must be a non-empty string";
  if (value.length > MAX_NAME_LENGTH) return `name must be at most ${String(MAX_NAME_LENGTH)} characters`;
  for (const [reason, invalid] of NAME_RULES) {
    if (invalid(value)) return `name ${reason}`;
  }
  return null;
}

/** Local branch names from the full-ref inventory, without the `refs/heads/` prefix. */
function localBranchNames(text: string): Set<string> {
  const names = new Set<string>();
  for (const raw of text.split("\n")) {
    const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    if (line.startsWith(HEADS_PREFIX)) names.add(line.slice(HEADS_PREFIX.length));
  }
  return names;
}

/** Map a failed `git switch <branch>` onto the shared failure vocabulary. */
function switchFailure(result: GitRunResult): GitFailure {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  // Cancellation comes from the caller, not from git, and still has to leave
  // the endpoint as an error the client can unwrap instead of a success.
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  if (result.stderr.includes("did not match any file(s) known to git") || result.stderr.includes("invalid reference")) {
    // The inventory should have caught this; keeping git's own words makes a
    // race with a concurrently deleted branch diagnosable instead of cryptic.
    return { code: "invalid-request", message: `git rejected the branch name: ${detailOf(result)}` };
  }
  return { code: "git-failed", message: detailOf(result) };
}

/** Map a failed `git switch --detach` / `switch -c` onto that same vocabulary. */
function moveFailure(result: GitRunResult, branch?: string): GitFailure {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  const detail = detailOf(result);
  // The existence check should have caught this; a name created between the
  // check and the write is still the same refusal, not an unknown git error.
  if (branch !== undefined && /already exists/iu.test(detail)) {
    return { code: "invalid-request", message: `branch already exists: ${branch}` };
  }
  return { code: "git-failed", message: detail };
}

/** The message git shows for the entry the branch switch creates. */
function switchStashMessage(name: string): string {
  return `git-explorer: 切换 ${name} 前自动暂存`;
}

function checkoutStashMessage(hash: string): string {
  return `git-explorer: 检出 ${hash.slice(0, 7)} 前自动暂存`;
}

function createBranchStashMessage(name: string): string {
  return `git-explorer: 新建 ${name} 并检出前自动暂存`;
}

/** What a cut-off stash push leaves behind that the reader has to be told. */
const PARKED_UNKNOWN_NOTE = "the auto-stash may already have parked the changes";

/**
 * Turn a failed park into the refusal a caller reports.
 *
 * `parked: false` is the only state that may call the repository unchanged. A
 * push that was cut off says so in words too: the reader has to know the work
 * may have moved into a stash entry even when the action itself did nothing.
 */
function parkedFailure(parked: Extract<StashParkResult, { ok: false }>): {
  readonly error: GitFailure;
  readonly repository: "unchanged" | "unknown";
} {
  const uncertainty =
    parked.parked === "unknown"
      ? { message: `${parked.error.message}; ${PARKED_UNKNOWN_NOTE}` }
      : {};
  return {
    error: { ...parked.error, ...uncertainty },
    repository: parked.parked === false ? "unchanged" : "unknown",
  };
}

/**
 * Read the worktree and park it when it is dirty.
 *
 * A failed dirty probe has to stop the action rather than move with an unknown
 * worktree state: the whole point of the stash step is not to lose changes.
 */
async function parkIfDirty(
  options: SwitchOptions,
  message: string,
  signal?: AbortSignal,
): Promise<StashParkResult> {
  const status = await options.runner.run([...WORKTREE_STATUS_ARGS], { cwd: options.cwd, signal });
  const statusError = readFailure(status);
  if (statusError !== null) return { ok: false, error: statusError, parked: false };
  if (status.stdout === "") return { ok: true, entry: null };
  return parkWorktree({ runner: options.runner, cwd: options.cwd }, message, signal);
}

/** The shape every HEAD move that landed reports. */
function moved(operation: GitRunOperation, headBefore: string | null, hash: string): ActionRunResult {
  return {
    ok: true,
    outcome: "success",
    operation,
    headBefore,
    headAfter: hash,
    conflictedPaths: [],
  };
}

/**
 * Whether HEAD still names the commit the action started from.
 *
 * `git switch` refuses atomically for the failures git itself decides, but a
 * hook or an interrupted checkout can leave the command refused while the
 * worktree already moved. The answer decides only whether the repository may be
 * called unchanged; a failed probe has to answer "may have moved".
 */
async function headStillAt(runner: GitRunner, cwd: string, head: string | null): Promise<boolean> {
  if (head === null) return false;
  const probe = await runner.run(["rev-parse", "--verify", "--quiet", "HEAD"], { cwd });
  if (readFailure(probe) !== null) return false;
  return probe.stdout.trim() === head;
}

/**
 * Report a refused move, after putting a parked worktree back.
 *
 * The restore is deliberately not tied to the caller's signal: a cancelled
 * request still owns a stash entry, and the entry has to go back on the
 * worktree even though nobody is waiting for the answer anymore.
 * @param mayHaveParked - true when a push may have landed without a verifiable
 * entry id, which rules out calling the repository unchanged.
 * @returns the failure, with `repository: "unknown"` when the worktree may not
 * be the one the caller last saw.
 */
async function refuseHeadMove(
  options: HeadActionOptions,
  stashed: string | null,
  failure: GitFailure,
  mayHaveParked: boolean,
): Promise<ActionRunResult> {
  const stillThere = await headStillAt(options.runner, options.cwd, options.head);
  if (stashed === null) {
    return { ok: false, error: failure, repository: stillThere && !mayHaveParked ? "unchanged" : "unknown" };
  }
  const rollback = await restoreWorktree({ runner: options.runner, cwd: options.cwd });
  const note = rollback.ok ? "auto-stash restored" : `auto-stash rollback failed: ${rollback.failure.message}`;
  return {
    ok: false,
    error: { code: failure.code, message: `${failure.message}; ${note}` },
    repository: rollback.ok && stillThere && !mayHaveParked ? "unchanged" : "unknown",
  };
}

/**
 * Finish a move that landed, restoring the parked worktree.
 *
 * The move is already a success when the restore fails: HEAD really changed. A
 * conflicting pop is reported as `partial`, because the action happened but the
 * reader has markers to resolve and an entry that is still theirs.
 */
async function finishMove(
  options: HeadActionOptions,
  stashed: string | null,
  operation: GitRunOperation,
  hash: string,
): Promise<ActionRunResult> {
  if (stashed === null) return moved(operation, options.head, hash);
  const restored = await restoreWorktree({ runner: options.runner, cwd: options.cwd });
  if (restored.ok) return moved(operation, options.head, hash);
  const paths = await unmergedPaths({ runner: options.runner, cwd: options.cwd });
  return {
    ok: true,
    outcome: "partial",
    operation,
    headBefore: options.head,
    headAfter: hash,
    conflictedPaths: paths,
    message: restored.message,
  };
}

/**
 * Switch branches through the worktree's write queue.
 *
 * `switchToBranch` is the action; this is the front door the endpoint calls.
 * The two share the queue `run` uses, keyed by the same `rev-parse
 * --show-toplevel` answer, so a checkout, a tag write and a branch switch in one
 * worktree cannot interleave: each sees the repository the previous one left.
 * The probe is read-only and stays outside the queue; only the action itself is
 * serialized.
 * @param options - runner and the directory the request arrived in.
 * @param request - the branch to switch to.
 * @param signal - the caller's signal, forwarded to the probe and the action.
 * @returns the switch result, unchanged by the queue.
 */
export async function switchBranch(
  options: SwitchOptions,
  request: Omit<GitSwitchRequest, "sessionId">,
  signal?: AbortSignal,
): Promise<GitSwitchResult> {
  const cwd = request.cwd ?? options.cwd;
  const resolved = await readWorktreeRoot(options.runner, cwd, signal);
  if (!resolved.ok) return { ok: false, error: resolved.failure };
  return enqueueGitAction(resolved.root, () => switchToBranch({ runner: options.runner, cwd }, request, signal));
}

/**
 * Switch one worktree to a local branch that already exists.
 *
 * The request's `cwd` wins over the runner's so the endpoint can hand in the
 * session directory it resolved; passing no override keeps the runner cwd.
 */
export async function switchToBranch(
  options: SwitchOptions,
  request: Omit<GitSwitchRequest, "sessionId">,
  signal?: AbortSignal,
): Promise<GitSwitchResult> {
  const cwd = request.cwd ?? options.cwd;
  const problem = nameProblem(request.name);
  if (problem !== null) return fail("invalid-request", problem);

  const inventory = await options.runner.run(["for-each-ref", REF_FORMAT, "refs/heads"], { cwd, signal });
  const inventoryError = readFailure(inventory);
  if (inventoryError !== null) return { ok: false, error: inventoryError };
  if (!localBranchNames(inventory.stdout).has(request.name)) {
    return fail("invalid-request", `branch not found: ${request.name}`);
  }

  const parked = await parkIfDirty({ runner: options.runner, cwd }, switchStashMessage(request.name), signal);
  // A push that was cut off may already have parked the changes, so only a
  // clean `false` lets this answer claim the worktree was left alone.
  if (!parked.ok) return { ok: false, error: parkedFailure(parked).error };
  const stashEntry = parked.entry;

  const switched = await options.runner.run(["switch", "--no-guess", request.name], { cwd, signal });
  if (switched.timedOut || switched.cancelled || switched.exitCode !== 0) {
    const failure = switchFailure(switched);
    if (stashEntry === null) return { ok: false, error: failure };
    const rollback = await restoreWorktree({ runner: options.runner, cwd });
    const note = rollback.ok ? "auto-stash restored" : `auto-stash rollback failed: ${rollback.failure.message}`;
    return fail(failure.code, `${failure.message}; ${note}`);
  }

  if (stashEntry === null) return { ok: true, branch: request.name, stash: { stashed: false, restored: false } };

  const restored = await restoreWorktree({ runner: options.runner, cwd });
  if (restored.ok) {
    return { ok: true, branch: request.name, stash: { stashed: true, restored: true } };
  }
  // The checkout already happened, so the switch itself is a success. A
  // conflicting pop writes markers into the worktree and keeps the entry; that
  // is reported, never repaired or dropped behind the user's back.
  return {
    ok: true,
    branch: request.name,
    stash: { stashed: true, restored: false, conflict: true, message: restored.message },
  };
}

/**
 * Check out one commit in detached HEAD, leaving every branch where it is.
 *
 * The target is a complete commit id by the time this runs: the entry endpoint
 * refuses anything that is not one, so a revision expression or a tree cannot
 * reach the command.
 * @param options - runner, worktree root and HEAD as read before the action.
 * @param request - the commit to land on.
 * @param signal - the caller's signal; the stash cleanup does not inherit it.
 * @returns the move's outcome, `partial` when the restore conflicted.
 */
export async function checkoutCommit(
  options: HeadActionOptions,
  request: CheckoutRequest,
  signal?: AbortSignal,
): Promise<ActionRunResult> {
  const parked = await parkIfDirty(options, checkoutStashMessage(request.hash), signal);
  if (!parked.ok) {
    return { ok: false, ...parkedFailure(parked) };
  }

  const switched = await options.runner.run(["switch", "--detach", request.hash], {
    cwd: options.cwd,
    signal,
  });
  if (switched.timedOut || switched.cancelled || switched.exitCode !== 0) {
    return refuseHeadMove(options, parked.entry, moveFailure(switched), false);
  }
  return finishMove(options, parked.entry, "checkout", request.hash);
}

/**
 * Create a local branch at one commit and switch to it.
 *
 * The name is checked against git's rules and proven free before the worktree is
 * parked, so a taken name cannot leave an entry behind. `git switch -c` then
 * writes the ref and moves HEAD; a refusal is reported with the stash already
 * restored, and a success restores the parked changes onto the new branch.
 * @param options - runner, worktree root and HEAD as read before the action.
 * @param request - the branch name and the commit it starts from.
 * @param signal - the caller's signal; the stash cleanup does not inherit it.
 * @returns the move's outcome, `partial` when the restore conflicted.
 */
export async function createBranchAndCheckout(
  options: HeadActionOptions,
  request: CreateBranchCheckoutRequest,
  signal?: AbortSignal,
): Promise<ActionRunResult> {
  const nameError = await checkNewRefName({ runner: options.runner, cwd: options.cwd }, "branch", request.name, signal);
  if (nameError !== null) return { ok: false, error: nameError, repository: "unchanged" };

  const parked = await parkIfDirty(options, createBranchStashMessage(request.name), signal);
  if (!parked.ok) {
    return { ok: false, ...parkedFailure(parked) };
  }

  const switched = await options.runner.run(["switch", "-c", request.name, request.hash], {
    cwd: options.cwd,
    signal,
  });
  if (switched.timedOut || switched.cancelled || switched.exitCode !== 0) {
    return refuseHeadMove(options, parked.entry, moveFailure(switched, request.name), false);
  }
  return finishMove(options, parked.entry, "create-branch", request.hash);
}
