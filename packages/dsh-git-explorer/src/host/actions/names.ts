/**
 * Ref names: what a new tag or branch may be called, and whether that name is
 * still free.
 *
 * Git already validates names, but two of its answers are not the ones this
 * endpoint promises. `git check-ref-format --branch refs/heads/x` accepts the
 * string, and `git tag refs/heads/x` then creates `refs/tags/refs/heads/x`; a
 * client that sent a fully spelled ref path would get a tag it never asked for.
 * So a small shape guard runs first and rejects the spellings that only look
 * like names, then git has the last word on the rest.
 *
 * Branch and tag checks are deliberately separate: `--branch` knows about
 * branch-specific shorthand and rejects `HEAD`, while tags are a flat namespace
 * where `--allow-onelevel` is the right mode. One switch cannot be reused for
 * the other. `--allow-onelevel` also has no `--` terminator, so a leading dash
 * never reaches it: the shape guard is what keeps `-D` from being read as an
 * option.
 */
import type { GitRunner } from "../git.ts";
import type { GitFailure } from "../types.ts";

/** Which ref namespace an action writes into. */
export type RefKind = "branch" | "tag";

export interface RefNameOptions {
  readonly runner: GitRunner;
  readonly cwd: string;
}

const REF_PREFIX: Record<RefKind, string> = {
  branch: "refs/heads/",
  tag: "refs/tags/",
};

const MAX_NAME_LENGTH = 255;

/**
 * Reject the shapes that are not a plain name.
 *
 * Everything here is either a git option, a fully spelled path, or a revision
 * expression; none of them is a ref name the panel should create on the user's
 * behalf. The rest of git's rules (a trailing `.`, a `..`, a `.lock` suffix,
 * control characters) are left to `check-ref-format`, which knows them all.
 */
export function refNameShapeProblem(name: unknown): string | null {
  if (typeof name !== "string" || name === "") return "name must be a non-empty string";
  if (name.length > MAX_NAME_LENGTH) return `name must be at most ${String(MAX_NAME_LENGTH)} characters`;
  if (name === "HEAD") return "name must not be HEAD";
  if (name.startsWith("-")) return "name must not start with a dash";
  if (name.startsWith("refs/")) return 'name must not carry a "refs/" prefix';
  if (/\s/u.test(name)) return "name must not contain whitespace";
  if (name.includes("..")) return 'name must not contain ".."';
  if (name.includes("@{")) return 'name must not contain "@{"';
  return null;
}

/** One line of git's own reason, for a message the reader can act on. */
function detailOf(stderr: string): string {
  const first = stderr
    .split("\n")
    .map(line => line.trim())
    .find(line => line !== "");
  return first ?? "";
}

function formatArgv(kind: RefKind, name: string): readonly string[] {
  return kind === "branch"
    ? ["check-ref-format", "--branch", name]
    : ["check-ref-format", "--allow-onelevel", name];
}

/**
 * Validate one new ref name and prove it is free.
 *
 * Returns null when the name may be created. Every refusal is `invalid-request`
 * because the caller sent a name the endpoint cannot use; only a broken
 * repository or a killed process surfaces as another code.
 */
export async function checkNewRefName(
  options: RefNameOptions,
  kind: RefKind,
  name: string,
  signal?: AbortSignal,
): Promise<GitFailure | null> {
  const shape = refNameShapeProblem(name);
  if (shape !== null) return { code: "invalid-request", message: shape };

  const format = await options.runner.run([...formatArgv(kind, name)], { cwd: options.cwd, signal });
  if (format.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (format.cancelled) return { code: "git-failed", message: "cancelled" };
  if (format.exitCode !== 0) {
    const detail = detailOf(format.stderr);
    return {
      code: "invalid-request",
      message: detail === "" ? `invalid ${kind} name: ${name}` : `invalid ${kind} name: ${name} (${detail})`,
    };
  }

  const exists = await options.runner.run(["show-ref", "--verify", "--quiet", `${REF_PREFIX[kind]}${name}`], {
    cwd: options.cwd,
    signal,
  });
  if (exists.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (exists.cancelled) return { code: "git-failed", message: "cancelled" };
  if (exists.exitCode === 0) return { code: "invalid-request", message: `${kind} already exists: ${name}` };
  if (exists.exitCode === 1) return null;
  const detail = detailOf(exists.stderr);
  return {
    code: "git-failed",
    message: detail === "" ? `the ${kind} namespace could not be checked` : detail,
  };
}
