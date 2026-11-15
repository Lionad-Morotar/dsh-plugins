/**
 * The repository facts an action has to know before it may write.
 *
 * A handful of probes, one answer: where HEAD points (or that it is detached), whether
 * the worktree has uncommitted work, and whether a multi-step sequence (merge,
 * rebase, cherry-pick, revert) was left unfinished. Later actions read this to
 * refuse a write that would strand the user in a half-finished operation; this
 * slice uses the head and the branch for its two optional preconditions.
 *
 * The sequence probe asks git for the path of each sentinel with `--git-path`
 * rather than assuming `.git/`: in a linked worktree the state lives under
 * `.git/worktrees/<name>/`, and a real path from git is the only spelling that
 * works in both layouts. `--git-path` may answer a relative path, which is why
 * it is resolved against the worktree root before it is touched.
 */
import { access } from "node:fs/promises";
import { isAbsolute, resolve } from "node:path";

import { WORKTREE_STATUS_ARGS } from "../branches.ts";
import type { GitRunner, GitRunResult } from "../git.ts";
import type { GitFailure } from "../types.ts";

export interface ActionStateOptions {
  readonly runner: GitRunner;
  readonly cwd: string;
}

export type GitSequence = "merge" | "rebase" | "cherry-pick" | "revert";

/** What one worktree looks like to an action that is about to run. */
export interface GitActionState {
  /** Full object id of HEAD, or null in a repository with no commit yet. */
  readonly head: string | null;
  /** Local branch name; null when HEAD is detached or unborn. */
  readonly branch: string | null;
  readonly detached: boolean;
  readonly dirty: boolean;
  /** Unfinished sequences, in the order the probes answered. */
  readonly sequence: readonly GitSequence[];
}

export type ActionStateResult =
  | { readonly ok: true; readonly state: GitActionState }
  | { readonly ok: false; readonly error: GitFailure };

const HEAD_ARGS = ["rev-parse", "--verify", "--quiet", "HEAD"] as const;
const BRANCH_ARGS = ["symbolic-ref", "--quiet", "--short", "HEAD"] as const;
const SEQUENCE_ARGS = [
  "rev-parse",
  "--git-path",
  "MERGE_HEAD",
  "--git-path",
  "rebase-merge",
  "--git-path",
  "rebase-apply",
  "--git-path",
  "CHERRY_PICK_HEAD",
  "--git-path",
  "REVERT_HEAD",
] as const;

/** The sentinel files, in the same order `SEQUENCE_ARGS` prints their paths. */
const SEQUENCE_FILES: readonly GitSequence[] = ["merge", "rebase", "rebase", "cherry-pick", "revert"];

function failure(code: GitFailure["code"], message: string): ActionStateResult {
  return { ok: false, error: { code, message } };
}

function commandFailure(result: GitRunResult): GitFailure | null {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  return null;
}

/** Read the facts a write action checks before it touches the repository. */
export async function readActionState(
  options: ActionStateOptions,
  signal?: AbortSignal,
): Promise<ActionStateResult> {
  const { runner, cwd } = options;

  const headRun = await runner.run([...HEAD_ARGS], { cwd, signal });
  const headFailure = commandFailure(headRun);
  if (headFailure !== null) return { ok: false, error: headFailure };
  // `--quiet` answers "there is no HEAD yet" with exit 1 and no text at all; a
  // real error still carries git's own message and must not be mistaken for an
  // unborn repository.
  if (headRun.exitCode !== 0 && headRun.stderr.trim() !== "") {
    return failure("git-failed", headRun.stderr.trim());
  }
  const head = headRun.exitCode === 0 && headRun.stdout.trim() !== "" ? headRun.stdout.trim() : null;

  const branchRun = await runner.run([...BRANCH_ARGS], { cwd, signal });
  const branchFailure = commandFailure(branchRun);
  if (branchFailure !== null) return { ok: false, error: branchFailure };
  if (branchRun.exitCode !== 0 && branchRun.exitCode !== 1) {
    return failure("git-failed", branchRun.stderr.trim() === "" ? "the current branch could not be read" : branchRun.stderr.trim());
  }
  const branch = branchRun.exitCode === 0 && branchRun.stdout.trim() !== "" ? branchRun.stdout.trim() : null;

  const statusRun = await runner.run([...WORKTREE_STATUS_ARGS], { cwd, signal });
  const statusFailure = commandFailure(statusRun);
  if (statusFailure !== null) return { ok: false, error: statusFailure };
  if (statusRun.exitCode !== 0) {
    return failure("git-failed", statusRun.stderr.trim() === "" ? "the worktree state could not be read" : statusRun.stderr.trim());
  }

  const sequenceRun = await runner.run([...SEQUENCE_ARGS], { cwd, signal });
  const sequenceFailure = commandFailure(sequenceRun);
  if (sequenceFailure !== null) return { ok: false, error: sequenceFailure };
  if (sequenceRun.exitCode !== 0) {
    return failure("git-failed", sequenceRun.stderr.trim() === "" ? "the sequence state could not be read" : sequenceRun.stderr.trim());
  }
  const paths = sequenceRun.stdout.split("\n").map(line => line.trim());
  const sequence: GitSequence[] = [];
  for (let index = 0; index < SEQUENCE_FILES.length; index += 1) {
    const name = SEQUENCE_FILES[index];
    const path = paths[index];
    if (name === undefined || path === undefined || path === "") continue;
    try {
      await access(isAbsolute(path) ? path : resolve(cwd, path));
    } catch {
      continue;
    }
    if (!sequence.includes(name)) sequence.push(name);
  }

  return {
    ok: true,
    state: {
      head,
      branch,
      detached: head !== null && branch === null,
      dirty: statusRun.stdout !== "",
      sequence,
    },
  };
}
