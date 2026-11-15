/**
 * The two ref writes this slice ships: a tag and a branch that is only created.
 *
 * Both commands are fixed argv arrays built from an already validated name and
 * a full object id. The caller has verified that the id names a commit, so
 * these functions only own the ref-specific half: refuse a taken name, run the
 * one command, and report HEAD as unchanged.
 *
 * HEAD is reported from the value read before the action instead of being
 * re-read afterwards. `git tag` and `git branch <name> <commit>` do not move
 * HEAD by construction; a post-write probe would add a way for a successful
 * action to look like a failure, and the client would have no way to tell.
 */
import type { GitRunner, GitRunResult as GitCommandResult } from "../git.ts";
import type { GitFailure, GitRunOperation, GitRunResult } from "../types.ts";
import { checkNewRefName } from "./names.ts";

export interface RefActionOptions {
  readonly runner: GitRunner;
  readonly cwd: string;
  /** HEAD as it was read before the action was allowed to start. */
  readonly head: string | null;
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

/** A successful ref write: HEAD is where it was, nothing conflicts. */
function success(operation: GitRunOperation, head: string | null): GitRunResult {
  return { ok: true, outcome: "success", operation, headBefore: head, headAfter: head, conflictedPaths: [] };
}

/** Map a failed write onto the vocabulary, keeping git's own reason. */
function writeFailure(result: GitCommandResult, kind: "tag" | "branch", name: string): GitFailure | null {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  if (result.exitCode === 0) return null;
  const detail = result.stderr
    .split("\n")
    .map(line => line.trim())
    .filter(line => line !== "")
    .slice(0, 3)
    .join("; ");
  // The existence check should have caught this; a name created between the
  // check and the write is still the same refusal, not an unknown git error.
  if (/already exists/iu.test(detail)) return { code: "invalid-request", message: `${kind} already exists: ${name}` };
  return {
    code: "git-failed",
    message: detail === "" ? `git could not create the ${kind}` : detail,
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
