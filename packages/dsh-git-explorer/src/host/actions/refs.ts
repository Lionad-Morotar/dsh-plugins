/**
 * The ref writes this package ships: create a tag or a branch, delete either,
 * rename a branch, and resolve a tag to the commit it names before a checkout.
 *
 * The last one is a read, not a write: a tag is a name that can be rewritten
 * between the page load and the click, so the commit a checkout lands on is
 * resolved here, at action time, and never sent by the client.
 *
 * Every command is a fixed argv array built from an already validated name and
 * a full object id. The caller has verified that the id names a commit, so
 * these functions only own the ref-specific half: prove the ref is in the state
 * the action assumes (missing before a create, present before a delete), run
 * the one command, and report HEAD as unchanged.
 *
 * HEAD is reported from the value read before the action instead of being
 * re-read afterwards. None of these commands moves HEAD by itself; renaming the
 * checked-out branch keeps the same commit, only the name changes. A post-write
 * probe would add a way for a successful action to look like a failure, and the
 * client would have no way to tell.
 *
 * Deletions use `-d` and never `-D`: git refuses a branch whose commits no
 * other ref holds, and that refusal is the safety the panel promises. git's own
 * sentence is passed through so the reader learns they have to merge first.
 */
import type { GitRunner, GitRunResult as GitCommandResult } from "../git.ts";
import type { GitFailure, GitRunOperation, GitRunResult } from "../types.ts";
import { checkNewRefName, refNameShapeProblem } from "./names.ts";

const FULL_OBJECT_ID = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;

export interface RefActionOptions {
  readonly runner: GitRunner;
  readonly cwd: string;
  /** HEAD as it was read before the action was allowed to start. */
  readonly head: string | null;
}

/** The delete of a branch also has to know which branch is checked out. */
export interface DeleteBranchOptions extends RefActionOptions {
  /** Local branch HEAD points at, or null when detached. */
  readonly branch: string | null;
}

export interface AddTagRequest {
  readonly hash: string;
  readonly name: string;
  readonly kind: "lightweight" | "annotated";
  readonly message?: string;
}

export interface CreateBranchRequest {
  readonly hash: string;
  readonly name: string;
}

export interface DeleteTagRequest {
  readonly name: string;
  /** Commit the chip sat on; the tag must still peel to it. */
  readonly expectedHash: string;
}

export interface DeleteBranchRequest {
  readonly name: string;
  /** Commit the chip sat on; the branch must still point at it. */
  readonly expectedHash: string;
}

export interface RenameBranchRequest {
  /** The branch as it is named now. */
  readonly from: string;
  /** The name it should carry afterwards. */
  readonly name: string;
  /** Commit the chip sat on; the branch being renamed must still point at it. */
  readonly expectedHash: string;
}

/** One tag to resolve to the commit it names. */
export interface PeelTagRequest {
  /** Tag name without the `refs/tags/` prefix, as the chip showed it. */
  readonly name: string;
}

export type PeelTagResult =
  | { readonly ok: true; readonly hash: string }
  | { readonly ok: false; readonly error: GitFailure };

/** A successful ref write: HEAD is where it was, nothing conflicts. */
function success(operation: GitRunOperation, head: string | null): GitRunResult {
  return { ok: true, outcome: "success", operation, headBefore: head, headAfter: head, conflictedPaths: [] };
}

/** The refusal the endpoint authors itself, before any command is built. */
function refuse(code: GitFailure["code"], message: string): GitRunResult {
  return { ok: false, error: { code, message }, repository: "unchanged" };
}

/** Every reason a command can fail to run, with git's own words when it left some. */
function commandFailure(result: GitCommandResult, fallback: string): GitFailure | null {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  if (result.exitCode === 0) return null;
  const detail = result.stderr
    .split("\n")
    .map(line => line.trim())
    .filter(line => line !== "")
    .slice(0, 3)
    .join("; ");
  return { code: "git-failed", message: detail === "" ? fallback : detail };
}

/** Map a failed creation onto the vocabulary, keeping git's own reason. */
function writeFailure(result: GitCommandResult, kind: "tag" | "branch", name: string): GitFailure | null {
  const failure = commandFailure(result, `git could not create the ${kind}`);
  if (failure === null || failure.code !== "git-failed") return failure;
  // The existence check should have caught this; a name created between the
  // check and the write is still the same refusal, not an unknown git error.
  if (/already exists/iu.test(failure.message)) return { code: "invalid-request", message: `${kind} already exists: ${name}` };
  return failure;
}

/**
 * Whether a failed ref write can still have moved the ref.
 *
 * A command that ran to completion and refused left every ref alone: git writes
 * a ref by renaming a lock file into place, so a refusal is not half a write. A
 * killed command is the only case where the repository's state is unknown, and
 * claiming otherwise would let a reloaded panel disagree with itself.
 */
function lostWrite(result: GitCommandResult): boolean {
  return result.timedOut || result.cancelled;
}

/** Whether one fully spelled ref exists, without letting a broken probe read as "missing". */
async function refExists(
  options: Pick<RefActionOptions, "runner" | "cwd">,
  ref: string,
  signal?: AbortSignal,
): Promise<{ readonly exists: boolean } | { readonly failure: GitFailure }> {
  const shown = await options.runner.run(["show-ref", "--verify", "--quiet", ref], { cwd: options.cwd, signal });
  if (shown.timedOut) return { failure: { code: "timeout", message: "the command exceeded its deadline" } };
  if (shown.cancelled) return { failure: { code: "git-failed", message: "cancelled" } };
  if (shown.exitCode === 0) return { exists: true };
  if (shown.exitCode === 1) return { exists: false };
  const detail = shown.stderr
    .split("\n")
    .map(line => line.trim())
    .find(line => line !== "");
  return {
    failure: { code: "git-failed", message: detail === undefined ? "the ref could not be checked" : detail },
  };
}

/**
 * Resolve one tag to the commit it points at.
 *
 * The existence check runs first because `git rev-parse` answers a missing ref
 * with exit code 128 and a fatal message, and the endpoint promises an
 * `invalid-request` that names the tag, not whatever git printed. The peel then
 * happens in one command: `^{commit}` walks every tag layer on its own (a tag of
 * a tag still lands on its commit), and the full `refs/tags/` path keeps a branch
 * that happens to share the name from answering instead.
 */
export async function peelTag(
  options: Pick<RefActionOptions, "runner" | "cwd">,
  request: PeelTagRequest,
  signal?: AbortSignal,
): Promise<PeelTagResult> {
  const shape = refNameShapeProblem(request.name);
  if (shape !== null) return { ok: false, error: { code: "invalid-request", message: shape } };

  const probe = await refExists(options, `refs/tags/${request.name}`, signal);
  if ("failure" in probe) return { ok: false, error: probe.failure };
  if (!probe.exists) return { ok: false, error: { code: "invalid-request", message: `tag not found: ${request.name}` } };

  return tagCommit(options, request.name, signal);
}

/**
 * The commit a tag peels to, after its existence has been proved.
 *
 * `^{commit}` walks every tag layer in one command, so a tag of a tag still
 * answers the commit the outer name stands for. A tag that ends on a blob or a
 * tree has no commit to answer, which is a refusal about this tag rather than a
 * broken probe.
 */
async function tagCommit(
  options: Pick<RefActionOptions, "runner" | "cwd">,
  name: string,
  signal?: AbortSignal,
): Promise<PeelTagResult> {
  const peeled = await options.runner.run(["rev-parse", "--verify", `refs/tags/${name}^{commit}`], {
    cwd: options.cwd,
    signal,
  });
  if (peeled.timedOut) return { ok: false, error: { code: "timeout", message: "the command exceeded its deadline" } };
  if (peeled.cancelled) return { ok: false, error: { code: "git-failed", message: "cancelled" } };
  if (peeled.exitCode !== 0) {
    return { ok: false, error: { code: "invalid-request", message: `tag does not name a commit: ${name}` } };
  }
  // The output is a printed object id, not a name: accepting anything else would
  // let a future git change put a revision expression into a switch command.
  const hash = peeled.stdout.trim();
  if (!FULL_OBJECT_ID.test(hash)) {
    return { ok: false, error: { code: "git-failed", message: `git returned no commit id for the tag: ${name}` } };
  }
  return { ok: true, hash: hash.toLowerCase() };
}

/**
 * The commit a local branch points at right now.
 *
 * A branch can be force-moved while the chip's menu is open, and that move does
 * not touch HEAD, so `expectedHead` cannot see it. `--verify` makes the refname
 * exact (a prefix pattern would also answer the branch's child refs), and
 * `--quiet` turns a missing branch into a plain refusal instead of git's fatal
 * sentence.
 */
async function branchCommit(
  options: Pick<RefActionOptions, "runner" | "cwd">,
  name: string,
  signal?: AbortSignal,
): Promise<PeelTagResult> {
  const resolved = await options.runner.run(["rev-parse", "--verify", "--quiet", `refs/heads/${name}`], {
    cwd: options.cwd,
    signal,
  });
  if (resolved.timedOut) return { ok: false, error: { code: "timeout", message: "the command exceeded its deadline" } };
  if (resolved.cancelled) return { ok: false, error: { code: "git-failed", message: "cancelled" } };
  if (resolved.exitCode !== 0) {
    return { ok: false, error: { code: "invalid-request", message: `branch not found: ${name}` } };
  }
  const hash = resolved.stdout.trim();
  if (!FULL_OBJECT_ID.test(hash)) {
    return { ok: false, error: { code: "git-failed", message: `git returned no commit id for the branch: ${name}` } };
  }
  return { ok: true, hash: hash.toLowerCase() };
}

/**
 * Whether a ref still resolves to the commit the request named.
 *
 * A mismatch is the stale form the menu opened: the right answer is a refusal
 * that tells the reader to refresh, not a deletion or a rename of the new
 * target.
 */
function targetProblem(
  kind: "tag" | "branch",
  name: string,
  expected: string,
  found: string,
): GitFailure | null {
  if (found === expected.toLowerCase()) return null;
  return {
    code: "invalid-request",
    message: `${kind} ${name} moved since the page loaded: expected ${expected}, found ${found}; refresh and try again`,
  };
}

/**
 * Create a tag on one commit.
 *
 * Lightweight delegates to `git tag <name> <hash>`, which writes a commit ref;
 * annotated adds `-a` and the message, which is what turns the ref into a tag
 * object. The message is required for the annotated form by the request
 * validator, so `-m ""` cannot be reached from a well-formed request.
 */
export async function addTag(
  options: RefActionOptions,
  request: AddTagRequest,
  signal?: AbortSignal,
): Promise<GitRunResult> {
  const nameProblem = await checkNewRefName(options, "tag", request.name, signal);
  if (nameProblem !== null) return { ok: false, error: nameProblem, repository: "unchanged" };

  const argv =
    request.kind === "annotated"
      ? ["tag", "-a", request.name, "-m", request.message ?? "", request.hash]
      : ["tag", request.name, request.hash];
  const written = await options.runner.run(argv, { cwd: options.cwd, signal });
  const failure = writeFailure(written, "tag", request.name);
  if (failure !== null) return { ok: false, error: failure, repository: "unchanged" };
  return success("add-tag", options.head);
}

/**
 * Create a local branch at one commit, without checking it out.
 *
 * `git branch` writes the ref and leaves HEAD exactly where it was; the client
 * slices that also switch branches add the checkout step on top of this.
 */
export async function createBranch(
  options: RefActionOptions,
  request: CreateBranchRequest,
  signal?: AbortSignal,
): Promise<GitRunResult> {
  const nameProblem = await checkNewRefName(options, "branch", request.name, signal);
  if (nameProblem !== null) return { ok: false, error: nameProblem, repository: "unchanged" };

  const written = await options.runner.run(["branch", request.name, request.hash], {
    cwd: options.cwd,
    signal,
  });
  const failure = writeFailure(written, "branch", request.name);
  if (failure !== null) return { ok: false, error: failure, repository: "unchanged" };
  return success("create-branch", options.head);
}

/**
 * Delete one tag by the name it is listed under.
 *
 * The existence probe comes first rather than reading `git tag -d`'s "not
 * found" text: a missing tag is a request this endpoint refuses to start, and
 * that answer must not depend on the wording of whatever git is installed. The
 * `--` keeps a name git would read as an option out of the option position even
 * though the shape guard already refused those.
 */
export async function deleteTag(
  options: RefActionOptions,
  request: DeleteTagRequest,
  signal?: AbortSignal,
): Promise<GitRunResult> {
  const shape = refNameShapeProblem(request.name);
  if (shape !== null) return refuse("invalid-request", shape);

  const probe = await refExists(options, `refs/tags/${request.name}`, signal);
  if ("failure" in probe) return refuse(probe.failure.code, probe.failure.message);
  if (!probe.exists) return refuse("invalid-request", `tag not found: ${request.name}`);

  const target = await tagCommit(options, request.name, signal);
  if (!target.ok) return refuse(target.error.code, target.error.message);
  const moved = targetProblem("tag", request.name, request.expectedHash, target.hash);
  if (moved !== null) return refuse(moved.code, moved.message);

  const written = await options.runner.run(["tag", "-d", "--", request.name], { cwd: options.cwd, signal });
  const failure = commandFailure(written, `git could not delete the tag: ${request.name}`);
  if (failure !== null) {
    return { ok: false, error: failure, repository: lostWrite(written) ? "unknown" : "unchanged" };
  }
  return success("delete-tag", options.head);
}

/**
 * Delete one local branch, with git's own `-d` safety.
 *
 * A checked-out branch is refused here rather than by git: the answer is the
 * same, but the panel states the reason without a subprocess and without the
 * worktree path git appends. Everything else `-d` refuses, most importantly a
 * branch whose commits are not reachable from anywhere else, is passed through
 * with git's sentence intact.
 */
export async function deleteBranch(
  options: DeleteBranchOptions,
  request: DeleteBranchRequest,
  signal?: AbortSignal,
): Promise<GitRunResult> {
  const shape = refNameShapeProblem(request.name);
  if (shape !== null) return refuse("invalid-request", shape);
  if (options.branch !== null && options.branch === request.name) {
    return refuse("invalid-request", `cannot delete the branch that is checked out: ${request.name}`);
  }

  const probe = await refExists(options, `refs/heads/${request.name}`, signal);
  if ("failure" in probe) return refuse(probe.failure.code, probe.failure.message);
  if (!probe.exists) return refuse("invalid-request", `branch not found: ${request.name}`);

  const target = await branchCommit(options, request.name, signal);
  if (!target.ok) return refuse(target.error.code, target.error.message);
  const moved = targetProblem("branch", request.name, request.expectedHash, target.hash);
  if (moved !== null) return refuse(moved.code, moved.message);

  const written = await options.runner.run(["branch", "-d", "--", request.name], { cwd: options.cwd, signal });
  const failure = commandFailure(written, `git could not delete the branch: ${request.name}`);
  // `-d`'s refusal is the one this function expects most often: the branch is
  // still there, so the client's context survives alongside git's sentence.
  if (failure !== null) {
    return { ok: false, error: failure, repository: lostWrite(written) ? "unknown" : "unchanged" };
  }
  return success("delete-branch", options.head);
}

/**
 * Rename one local branch, checked out or not.
 *
 * The old branch has to exist and the new name has to be free, which is the
 * same pair of checks a creation makes plus the one a deletion makes. `git
 * branch -m` keeps HEAD on the renamed branch when it was checked out, so the
 * reported commit is unchanged and only the name the panel reads afterwards is
 * different.
 */
export async function renameBranch(
  options: RefActionOptions,
  request: RenameBranchRequest,
  signal?: AbortSignal,
): Promise<GitRunResult> {
  const fromShape = refNameShapeProblem(request.from);
  if (fromShape !== null) return refuse("invalid-request", fromShape);

  const source = await refExists(options, `refs/heads/${request.from}`, signal);
  if ("failure" in source) return refuse(source.failure.code, source.failure.message);
  if (!source.exists) return refuse("invalid-request", `branch not found: ${request.from}`);

  const target = await branchCommit(options, request.from, signal);
  if (!target.ok) return refuse(target.error.code, target.error.message);
  const moved = targetProblem("branch", request.from, request.expectedHash, target.hash);
  if (moved !== null) return refuse(moved.code, moved.message);

  const nameProblem = await checkNewRefName(options, "branch", request.name, signal);
  if (nameProblem !== null) return { ok: false, error: nameProblem, repository: "unchanged" };

  const written = await options.runner.run(["branch", "-m", "--", request.from, request.name], {
    cwd: options.cwd,
    signal,
  });
  const failure = commandFailure(written, `git could not rename the branch: ${request.from}`);
  if (failure !== null) {
    return { ok: false, error: failure, repository: lostWrite(written) ? "unknown" : "unchanged" };
  }
  return success("rename-branch", options.head);
}
