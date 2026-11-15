/**
 * The action endpoint's front door: validate, serialize, verify, dispatch.
 *
 * The wire can carry anything, so the union in `types.ts` is checked at runtime
 * too. Six boundaries are enforced here before a command is built:
 *
 * - the operation is one of the twelve names, and every one of them is
 *   implemented (five ref writes, three HEAD moves, the two history replays and
 *   the two integrations), so an unknown name is the only refusal this boundary
 *   can produce;
 * - the hash is a complete object id, never a revision expression, for every
 *   operation whose target the client already resolved;
 * - a tag checkout names a tag instead, and the host peels it (`./refs.ts`), so
 *   a tag rewritten since the page load still lands where it points now;
 * - a replay's `mainline` is a positive integer, before any command sees it;
 * - the target object really is a commit (`git cat-file -t`), so a tree or blob
 *   cannot become a tag target;
 * - `expectedHead` / `expectedBranch`, when present, still match the repository.
 *
 * The worktree root is resolved once and used as the queue key, so two actions
 * in one checkout cannot interleave even though they arrive on separate
 * requests. Nothing here trusts a client-supplied directory: the protocol has
 * no `cwd` field at all.
 */
import { fail } from "../failure.ts";
import type { GitRunner, GitRunResult as GitCommandResult } from "../git.ts";
import { checkoutCommit, createBranchAndCheckout } from "../switch.ts";
import type { GitFailure, GitFailureCode, GitRunOperation, GitRunRequest, GitRunResult } from "../types.ts";
import { replayCommit } from "./history.ts";
import { integrateBranch, type IntegrateRequest } from "./integrate.ts";
import { enqueueGitAction, readWorktreeRoot } from "./queue.ts";
import { addTag, createBranch, deleteBranch, deleteTag, peelTag, renameBranch } from "./refs.ts";
import { resetBranch, type ResetMode } from "./reset.ts";
import { readActionState } from "./state.ts";

export interface GitActionOptions {
  readonly runner: GitRunner;
  readonly cwd: string;
}

/**
 * The one action whose target the host resolves itself.
 *
 * Every other operation names an object id the client already had: a commit row
 * the reader pointed at. A tag checkout names a tag, because a tag can be
 * rewritten between the snapshot and the click, and a client-side peel would
 * then check out a commit the tag no longer points at. So no hash travels here.
 * `GitRunRequest` describes the wire's closed union for the operations that do
 * name one, and this interface is what the endpoint accepts on top of it.
 */
export interface TagCheckoutRequest {
  readonly sessionId: string;
  readonly operation: "checkout-tag";
  /** Tag name without the `refs/tags/` prefix. */
  readonly name: string;
  readonly expectedHead?: string;
}

/** Every operation the endpoint accepts, including the one above the wire union. */
type ActionOperation = GitRunOperation | "checkout-tag";

const OPERATIONS: readonly ActionOperation[] = [
  "add-tag",
  "create-branch",
  "checkout",
  "checkout-tag",
  "cherry-pick",
  "revert",
  "merge",
  "rebase",
  "reset",
  "delete-tag",
  "rename-branch",
  "delete-branch",
];

/**
 * A complete object id, lower or upper case.
 *
 * SHA-1 and SHA-256 repositories both exist, so both lengths are accepted; an
 * abbreviation is not. Anything shorter would let a client address an object
 * that a concurrent write could later turn into a different one.
 */
const FULL_HASH = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;

/** The one-line refusal shape, with the repository left exactly as it was. */
function refusal(code: GitFailureCode, message: string, repository: "unchanged" | "unknown" = "unchanged"): GitRunResult {
  return { ...fail(code, message), repository };
}

function recordOf(request: unknown): Record<string, unknown> | null {
  return request !== null && typeof request === "object" ? (request as Record<string, unknown>) : null;
}

/** Fields every operation shares, checked before anything touches a repository. */
function baseProblem(record: Record<string, unknown>): string | null {
  const { sessionId, hash, operation } = record;
  if (typeof sessionId !== "string" || sessionId === "") return "sessionId must be a non-empty string";
  if (typeof operation !== "string" || !(OPERATIONS as readonly string[]).includes(operation)) {
    return "unknown operation";
  }
  // The tag checkout is the one operation with no id to check: it names a tag
  // and the host resolves it after the preconditions below have been compared.
  if (operation !== "checkout-tag" && (typeof hash !== "string" || !FULL_HASH.test(hash))) {
    return "hash must be a full hexadecimal commit id";
  }
  if (record.expectedHead !== undefined && typeof record.expectedHead !== "string") {
    return "expectedHead must be a string";
  }
  if (record.expectedBranch !== undefined && typeof record.expectedBranch !== "string") {
    return "expectedBranch must be a string";
  }
  return null;
}

function addTagProblem(record: Record<string, unknown>): string | null {
  if (typeof record.name !== "string" || record.name === "") return "name must be a non-empty string";
  if (record.kind !== "lightweight" && record.kind !== "annotated") {
    return 'kind must be "lightweight" or "annotated"';
  }
  if (record.message !== undefined && typeof record.message !== "string") return "message must be a string";
  if (record.kind === "annotated" && (typeof record.message !== "string" || record.message.trim() === "")) {
    return "an annotated tag needs a non-empty message";
  }
  return null;
}

function createBranchProblem(record: Record<string, unknown>): string | null {
  if (typeof record.name !== "string" || record.name === "") return "name must be a non-empty string";
  if (typeof record.checkout !== "boolean") return "checkout must be a boolean";
  return null;
}

/** A ref edit names one ref, so the name is the only field it adds. */
function refEditProblem(record: Record<string, unknown>): string | null {
  if (typeof record.name !== "string" || record.name === "") return "name must be a non-empty string";
  return null;
}

/** A rename carries both ends: the branch as it is, and the name it should take. */
function renameBranchProblem(record: Record<string, unknown>): string | null {
  if (typeof record.from !== "string" || record.from === "") return "from must be a non-empty string";
  return refEditProblem(record);
}

/**
 * A reset's mode is not optional: it is the whole promise of the action, and a
 * missing flag must not fall back to git's default (`--mixed`) or, worse, to
 * the destructive one.
 */
function resetProblem(record: Record<string, unknown>): string | null {
  if (record.mode !== "soft" && record.mode !== "mixed" && record.mode !== "hard") {
    return 'mode must be "soft", "mixed" or "hard"';
  }
  return null;
}

/**
 * A replay's mainline is optional, but when it is there it must be a parent
 * index. The upper bound needs the commit's real parent list, so that half is
 * checked once the commit itself has been proven to exist.
 */
function replayProblem(record: Record<string, unknown>): string | null {
  if (record.mainline === undefined) return null;
  if (typeof record.mainline !== "number" || !Number.isInteger(record.mainline) || record.mainline < 1) {
    return "mainline must be a positive integer";
  }
  return null;
}

/** Turn a lost probe into the failure vocabulary instead of a thrown error. */
function commandFailure(result: GitCommandResult): GitFailure | null {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  return null;
}

/**
 * Run one action.
 *
 * The failure union carries `repository: "unknown"` whenever the action may
 * have stopped after starting to write; a refusal decided before the write says
 * `unchanged`, which is what lets the client keep the reader's context.
 */
export async function runGitAction(
  options: GitActionOptions,
  request: GitRunRequest | TagCheckoutRequest,
  signal?: AbortSignal,
): Promise<GitRunResult> {
  const record = recordOf(request);
  if (record === null) return refusal("invalid-request", "request must be an object");
  const base = baseProblem(record);
  if (base !== null) return refusal("invalid-request", base);

  const operation = record.operation as ActionOperation;
  if (operation === "add-tag") {
    const problem = addTagProblem(record);
    if (problem !== null) return refusal("invalid-request", problem);
  } else if (operation === "create-branch") {
    const problem = createBranchProblem(record);
    if (problem !== null) return refusal("invalid-request", problem);
  } else if (operation === "delete-tag" || operation === "delete-branch" || operation === "checkout-tag") {
    const problem = refEditProblem(record);
    if (problem !== null) return refusal("invalid-request", problem);
  } else if (operation === "rename-branch") {
    const problem = renameBranchProblem(record);
    if (problem !== null) return refusal("invalid-request", problem);
  } else if (operation === "cherry-pick" || operation === "revert") {
    const problem = replayProblem(record);
    if (problem !== null) return refusal("invalid-request", problem);
  } else if (operation === "merge") {
    // The choice is not optional: the host builds one command, and a missing
    // flag must not be guessed from the presence or absence of a field.
    if (typeof record.noFastForward !== "boolean") return refusal("invalid-request", "noFastForward must be a boolean");
  } else if (operation === "reset") {
    const problem = resetProblem(record);
    if (problem !== null) return refusal("invalid-request", problem);
  }

  const readRoot = await readWorktreeRoot(options.runner, options.cwd, signal);
  if (!readRoot.ok) return refusal(readRoot.failure.code, readRoot.failure.message, "unknown");
  const root = readRoot.root;

  return enqueueGitAction(root, async (): Promise<GitRunResult> => {
    const read = await readActionState({ runner: options.runner, cwd: root }, signal);
    if (!read.ok) return refusal(read.error.code, read.error.message, "unknown");
    const state = read.state;

    if (record.expectedHead !== undefined && state.head !== (record.expectedHead as string).toLowerCase()) {
      return refusal(
        "invalid-request",
        `HEAD moved: expected ${String(record.expectedHead)}, found ${state.head ?? "none"}`,
      );
    }
    if (record.expectedBranch !== undefined && state.branch !== record.expectedBranch) {
      return refusal(
        "invalid-request",
        `branch moved: expected ${String(record.expectedBranch)}, found ${state.branch ?? "none"}`,
      );
    }

    // The tag checkout resolves its own target: a tag rewritten after the page
    // loaded must land on the commit it names now. The move itself is the one
    // `switch.ts` owns, so the park/restore/refuse path is not repeated here.
    // Its result names `checkout`, which is the operation that really ran; the
    // tag is only how the commit was chosen.
    if (operation === "checkout-tag") {
      const tag = await peelTag({ runner: options.runner, cwd: root }, { name: record.name as string }, signal);
      if (!tag.ok) return refusal(tag.error.code, tag.error.message);
      return checkoutCommit(
        { runner: options.runner, cwd: root, head: state.head },
        { hash: tag.hash },
        signal,
      );
    }

    // Every other operation names an id the client already had, and the base
    // check proved it is a complete one before the queue was entered.
    const hash = (record.hash as string).toLowerCase();
    const kind = await options.runner.run(["cat-file", "-t", hash], { cwd: root, signal });
    const kindFailure = commandFailure(kind);
    if (kindFailure !== null) return refusal(kindFailure.code, kindFailure.message, "unknown");
    if (kind.exitCode !== 0) return refusal("invalid-request", `commit not found: ${hash}`);
    const objectType = kind.stdout.trim();
    if (objectType !== "commit") {
      return refusal("invalid-request", `object is not a commit: ${objectType === "" ? "unknown" : objectType}`);
    }

    if (operation === "add-tag") {
      return addTag(
        { runner: options.runner, cwd: root, head: state.head },
        {
          hash,
          name: record.name as string,
          kind: record.kind as "lightweight" | "annotated",
          ...(typeof record.message === "string" ? { message: record.message } : {}),
        },
        signal,
      );
    }
    if (operation === "create-branch") {
      // The flag is what separates "write a ref" from "write a ref and move
      // HEAD"; the ref-only path never takes the stash or touches the worktree.
      if (record.checkout === true) {
        return createBranchAndCheckout(
          { runner: options.runner, cwd: root, head: state.head },
          { hash, name: record.name as string },
          signal,
        );
      }
      return createBranch(
        { runner: options.runner, cwd: root, head: state.head },
        { hash, name: record.name as string },
        signal,
      );
    }
    // The three ref edits name a ref rather than a commit; the hash they carry
    // is only the commit their chip sat on, already proven to exist above.
    if (operation === "delete-tag") {
      return deleteTag(
        { runner: options.runner, cwd: root, head: state.head },
        { name: record.name as string },
        signal,
      );
    }
    if (operation === "delete-branch") {
      return deleteBranch(
        { runner: options.runner, cwd: root, head: state.head, branch: state.branch },
        { name: record.name as string },
        signal,
      );
    }
    if (operation === "rename-branch") {
      return renameBranch(
        { runner: options.runner, cwd: root, head: state.head },
        { from: record.from as string, name: record.name as string },
        signal,
      );
    }
    if (operation === "merge" || operation === "rebase") {
      const integrate: IntegrateRequest =
        operation === "rebase"
          ? { operation, hash }
          : { operation, hash, noFastForward: record.noFastForward === true };
      return integrateBranch(
        {
          runner: options.runner,
          cwd: root,
          head: state.head,
          branch: state.branch,
          dirty: state.dirty,
          sequence: state.sequence,
        },
        integrate,
        signal,
      );
    }
    if (operation === "reset") {
      return resetBranch(
        { runner: options.runner, cwd: root, head: state.head, branch: state.branch },
        {
          mode: record.mode as ResetMode,
          hash,
          // Soft and mixed never read this field; hard treats its absence as a
          // refusal, so it is only forwarded when the client actually sent it.
          ...(typeof record.expectedBranch === "string" ? { expectedBranch: record.expectedBranch } : {}),
        },
        signal,
      );
    }
    if (operation === "cherry-pick" || operation === "revert") {
      return replayCommit(
        {
          runner: options.runner,
          cwd: root,
          head: state.head,
          dirty: state.dirty,
          sequence: state.sequence,
        },
        {
          operation,
          hash,
          ...(typeof record.mainline === "number" ? { mainline: record.mainline } : {}),
        },
        signal,
      );
    }
    return checkoutCommit({ runner: options.runner, cwd: root, head: state.head }, { hash }, signal);
  });
}
