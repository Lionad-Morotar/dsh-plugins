/**
 * Git domain vocabulary shared by the parsers, the lane layout and the two
 * read endpoints.
 *
 * Everything here is plain JSON: the host half returns these values over the
 * Typert gateway, so no `Date`, `Map` or branded class may appear in a field.
 */

/** One commit as `git log --pretty=format:%H|%P|%an|%at|%s` spells it. */
export interface GitCommit {
  readonly hash: string;
  readonly parents: readonly string[];
  readonly author: string;
  /** Commit time in Unix seconds (`%at`). */
  readonly time: number;
  readonly subject: string;
}

/** A decorative ref, either attached to a commit or listed on its own. */
export type GitRefKind = "branch" | "remote" | "tag";

export interface GitRef {
  readonly kind: GitRefKind;
  readonly name: string;
  readonly head: boolean;
}

export interface GitRefEntry extends GitRef {
  /** Full object id; short forms are a presentation concern. */
  readonly hash: string;
}

/** Working-tree state of one path, in the vocabulary the panel colours by. */
export type GitChangeStatus =
  | "added"
  | "modified"
  | "deleted"
  | "renamed"
  | "copied"
  | "typechange"
  | "untracked"
  | "conflicted";

export interface GitChange {
  readonly path: string;
  /** Present on a rename or copy: the path the entry came from. */
  readonly origPath?: string;
  readonly status: GitChangeStatus;
  /** Index-side change when true, worktree-side change when false. */
  readonly staged: boolean;
  readonly isDirectory: boolean;
  /** Raw porcelain columns, kept so the panel can distinguish MM from M. */
  readonly index: string;
  readonly worktree: string;
}

/** Branch facts from the porcelain v2 header. */
export interface GitBranchState {
  readonly hash: string | null;
  readonly branch: string | null;
  readonly detached: boolean;
  readonly upstream?: string;
  readonly ahead?: number;
  readonly behind?: number;
}

export interface GitHead {
  readonly hash: string | null;
  readonly branch: string | null;
  readonly detached: boolean;
  readonly upstream?: string;
  readonly ahead?: number;
  readonly behind?: number;
}

/** One history row after lane assignment. */
export interface GitCommitNode extends GitCommit {
  readonly refs: readonly GitRef[];
}

/** Line counts for one changed path, as `git diff --numstat` reports them. */
export interface GitChangeStat {
  readonly path: string;
  /** Null for a binary file, which git reports as `-`. */
  readonly additions: number | null;
  readonly deletions: number | null;
}

/** Snapshot counts, cheap enough to compute on first paint. */
export interface GitCounts {
  readonly commits: number;
  readonly branches: number;
  readonly changes: number;
}

/**
 * Everything the Git view needs for its first paint: where the repository is,
 * which branch is checked out, the working tree, and the newest history page.
 */
/**
 * One configured remote, as `git remote -v` reports it.
 *
 * The URL is kept exactly as git printed it, scp-style and https alike:
 * normalizing it is the client's job, because only the client knows which
 * provider's URL shape it is building.
 */
export interface GitRemote {
  readonly name: string;
  readonly url: string;
}

export interface GitSnapshot {
  /** Absolute worktree root reported by `git rev-parse --show-toplevel`. */
  readonly root: string;
  readonly isRepository: boolean;
  readonly head: GitHead | null;
  readonly branches: readonly GitRefEntry[];
  readonly changes: readonly GitChange[];
  readonly commits: readonly GitCommitNode[];
  readonly lanes: readonly import("./lanes.ts").LaneRow[];
  readonly counts: GitCounts;
  /** Raw `git status --porcelain=v2 -z` bytes; the panel groups them itself. */
  readonly status: string;
  /** Per-path line counts for tracked changes; untracked paths are absent. */
  readonly stats: readonly GitChangeStat[];
  /**
   * Configured remotes, one entry per name, sorted by name.
   *
   * A remote with distinct fetch and push URLs appears once, carrying its fetch
   * URL: that is the one a link to the code should name.
   */
  readonly remotes: readonly GitRemote[];
}

export type GitFailureCode =
  | "git-unavailable"
  | "timeout"
  | "git-failed"
  | "invalid-request"
  | "not-implemented"
  | "internal"
  | "not-found"
  | "too-large";

export interface GitFailure {
  readonly code: GitFailureCode;
  readonly message: string;
}

export type GitSnapshotResult =
  | { readonly ok: true; readonly snapshot: GitSnapshot }
  | { readonly ok: false; readonly error: GitFailure };

export interface GitSnapshotRequest {
  /** Session whose working directory backs this call; resolved server-side. */
  readonly sessionId: string;
  /** Absolute directory override; when absent the session's cwd is used. */
  readonly cwd?: string;
  /** Newest commits to include; clamped by the service config. */
  readonly maxCommits?: number;
}

export interface GitQueryRequest {
  /** Session whose working directory backs this call; resolved server-side. */
  readonly sessionId: string;
  /** Branch, tag or commit to walk; `--all` when absent. */
  readonly ref?: string;
  readonly search?: string;
  readonly author?: string;
  readonly skip?: number;
  readonly limit?: number;
  /** Absolute directory override; when absent the session's cwd is used. */
  readonly cwd?: string;
}

export interface GitQueryPage {
  readonly commits: readonly GitCommit[];
  readonly lanes: readonly import("./lanes.ts").LaneRow[];
  readonly hasMore: boolean;
  /**
   * Commits the scoped ref holds, on the first page of a scoped query only.
   *
   * Absent for the all-refs walk (the snapshot already carries that count) and
   * for later pages (the caller has it), so a reader never pays a second
   * `rev-list` per page for a number already on screen.
   */
  readonly total?: number;
}

export type GitQueryResult =
  | { readonly ok: true; readonly page: GitQueryPage }
  | { readonly ok: false; readonly error: GitFailure };

/** One file changed by a commit, with its line counts. */
export interface GitCommitFile {
  readonly path: string;
  /** Present on a rename or copy: the path the entry came from. */
  readonly origPath?: string;
  readonly status: GitChangeStatus;
  readonly additions: number | null;
  readonly deletions: number | null;
}

/** Everything the commit detail panel shows for one commit. */
export interface GitCommitDetail extends GitCommit {
  /** Full commit message body, without the subject line. */
  readonly body: string;
  /** Files changed against the first parent; empty for a merge with no diff. */
  readonly files: readonly GitCommitFile[];
}

export interface GitCommitRequest {
  /** Session whose working directory backs this call; resolved server-side. */
  readonly sessionId: string;
  /** Full or abbreviated object id. */
  readonly hash: string;
  /** Absolute directory override; when absent the session's cwd is used. */
  readonly cwd?: string;
}

export type GitCommitResult =
  | { readonly ok: true; readonly detail: GitCommitDetail }
  | { readonly ok: false; readonly error: GitFailure };

/** One page request for a file as a specific commit holds it. */
export interface GitShowRequest {
  /** Session whose working directory backs this call; resolved server-side. */
  readonly sessionId: string;
  /** Commit object id, 4-64 hexadecimal digits. */
  readonly hash: string;
  /** Repository-relative path. */
  readonly path: string;
  /** First line of the page, 1-based; defaults to 1. */
  readonly offset?: number;
  /** Largest line count of the page; defaults to 200 and caps at 5000. */
  readonly limit?: number;
  /** Absolute directory override; when absent the session's cwd is used. */
  readonly cwd?: string;
}

/** One page of a commit-version file, or the reason there is no text page. */
export interface GitBlobPage {
  readonly path: string;
  /** Complete object id of the blob that was read. */
  readonly revision: string;
  /** `first-parent` when the commit deleted the path and the parent kept it. */
  readonly source: "commit" | "first-parent";
  /** First line of the page, 1-based. */
  readonly offset: number;
  /** Lines held by this page; `0` for binary, submodule or past-the-end. */
  readonly lines: number;
  readonly text: string;
  readonly eof: boolean;
  /** Complete blob size in bytes. */
  readonly bytes: number;
  readonly binary: boolean;
  readonly kind: "text" | "binary" | "submodule";
}

export type GitShowResult =
  | { readonly ok: true; readonly page: GitBlobPage }
  | { readonly ok: false; readonly error: GitFailure };

/**
 * The fields every action request carries.
 *
 * There is deliberately no `cwd` and no free-form argv: the host resolves the
 * worktree from the session, the hash must be a complete object id, and the
 * operation is what selects the one command this endpoint is allowed to build.
 * `expectedHead` and `expectedBranch` are optional preconditions: when present
 * the host refuses the action unless the repository still looks the way the
 * client last saw it.
 *
 * The ref edits name a ref rather than a commit, but still carry the commit
 * their chip sat on: it proves the request addresses a commit this repository
 * really has, which is what keeps a stale page from deleting a ref by name in a
 * repository the reader has since left.
 */
export interface GitRunBase {
  readonly sessionId: string;
  readonly hash: string;
  readonly expectedHead?: string;
  readonly expectedBranch?: string;
}

/**
 * The one action whose target the host resolves itself.
 *
 * A tag checkout names a tag because the tag can be rewritten between the
 * snapshot and the click; a client-side peel would then check out a commit the
 * tag no longer points at. No object id travels with it, so it cannot extend
 * `GitRunBase`, but it is still one member of the closed union.
 */
export interface TagCheckoutRequest {
  readonly sessionId: string;
  readonly operation: "checkout-tag";
  /** Tag name without the `refs/tags/` prefix. */
  readonly name: string;
  readonly expectedHead?: string;
  /**
   * No object id travels with this request: the host resolves the tag itself.
   *
   * The field is spelled optional-never rather than omitted so code that reads
   * the closed union in one expression can still see (and prove the absence
   * of) the field every other operation carries.
   */
  readonly hash?: never;
}

/**
 * Every operation the action endpoint speaks.
 *
 * A tag checkout's result reports `checkout`, the operation that actually moved
 * HEAD, rather than the name that chose it; the name is still accepted here
 * because it is a discriminant of the request union.
 */
export type GitRunOperation =
  | "add-tag"
  | "checkout-tag"
  | "create-branch"
  | "checkout"
  | "cherry-pick"
  | "revert"
  | "merge"
  | "rebase"
  | "reset"
  | "delete-tag"
  | "rename-branch"
  | "delete-branch";

/**
 * One closed action request.
 *
 * The union is the whole contract: a client can choose an operation and fill
 * its fields, but cannot smuggle a revision expression in place of an object id
 * or a ref name, and cannot name a directory to run in.
 *
 * The three ref edits spell their target as a name: `delete-tag` and
 * `delete-branch` name the one ref they remove, and `rename-branch` carries the
 * old name in `from` and the new one in `name`, the same order `git branch -m`
 * takes them in.
 *
 * The tag checkout stands outside `GitRunBase` because it names no commit at
 * all: the host resolves the tag at action time, after the queue and the
 * preconditions have been read.
 */
export type GitRunRequest =
  | TagCheckoutRequest
  | (GitRunBase & {
      readonly operation: "add-tag";
      readonly name: string;
      readonly kind: "lightweight" | "annotated";
      readonly message?: string;
    })
  | (GitRunBase & { readonly operation: "create-branch"; readonly name: string; readonly checkout: boolean })
  | (GitRunBase & { readonly operation: "checkout" })
  | (GitRunBase & { readonly operation: "cherry-pick"; readonly mainline?: number })
  | (GitRunBase & { readonly operation: "revert"; readonly mainline?: number })
  | (GitRunBase & { readonly operation: "merge"; readonly noFastForward: boolean })
  | (GitRunBase & { readonly operation: "rebase" })
  | (GitRunBase & { readonly operation: "reset"; readonly mode: "soft" | "mixed" | "hard" })
  | (GitRunBase & { readonly operation: "delete-tag"; readonly name: string })
  | (GitRunBase & { readonly operation: "rename-branch"; readonly from: string; readonly name: string })
  | (GitRunBase & { readonly operation: "delete-branch"; readonly name: string });

/** How far an action got; `partial` means it moved but needs the reader's help. */
export type GitRunOutcome = "success" | "noop" | "conflict" | "empty" | "partial";

/**
 * What one action produced.
 *
 * A business failure still says whether the repository was touched:
 * `unchanged` is a refusal the client can retry or re-enter, `unknown` means the
 * action may have stopped mid-way and the panel should reload before offering
 * anything else.
 */
export type GitRunResult =
  | {
      readonly ok: true;
      readonly outcome: GitRunOutcome;
      readonly operation: GitRunOperation;
      readonly headBefore: string | null;
      readonly headAfter: string | null;
      readonly conflictedPaths: readonly string[];
      readonly message?: string;
    }
  | { readonly ok: false; readonly error: GitFailure; readonly repository: "unchanged" | "unknown" };

/** One local branch as the branch switcher lists it. */
export interface GitBranch {
  readonly name: string;
  readonly hash: string;
  /** True for the branch HEAD points at; false for every branch when detached. */
  readonly current: boolean;
  /** Absolute path of another worktree holding this branch; absent when free. */
  readonly worktreePath?: string;
  /** Upstream as git spells it (`origin/main`); absent when the branch has none. */
  readonly upstream?: string;
}

/**
 * Working-tree dirtiness of the session worktree, next to the branch inventory.
 *
 * Line counts cover tracked paths only: git has no line count for a file before
 * it enters the index, so untracked files are reported as a count instead of
 * pretending their contents were measured.
 */
export interface GitWorktreeDirty {
  readonly dirty: boolean;
  /** Sum of added lines across tracked changes (`git diff HEAD --numstat`). */
  readonly additions: number;
  /** Sum of deleted lines across tracked changes. */
  readonly deletions: number;
  /** Tracked paths with any modification (porcelain v2 non-`?` entries). */
  readonly trackedFiles: number;
  /** Untracked paths (`?` records). Their lines are not counted. */
  readonly untrackedFiles: number;
}

/**
 * Line delta between HEAD and the branch it tracks.
 *
 * The pair comes from `git diff --numstat @{upstream} HEAD`, so the numbers
 * describe the net difference between the two tips, not just the commits this
 * branch added: a branch that is only behind still shows the lines it is
 * missing as deletions.
 */
export interface GitBranchChanges {
  readonly additions: number;
  readonly deletions: number;
}

/**
 * How far the current branch has drifted from the branch it tracks.
 *
 * Only the checked-out branch carries this reading. `behind` counts commits the
 * upstream has that HEAD does not (`↓`), `ahead` counts the other direction
 * (`↑`). `changes` is absent when the optional line probe timed out or produced
 * too much output: the commit counts still stand on their own.
 */
export interface GitBranchDivergence {
  /** Upstream as git spells it (`origin/main`). */
  readonly upstream: string;
  readonly behind: number;
  readonly ahead: number;
  readonly changes?: GitBranchChanges;
}

/**
 * Branch inventory for one session working directory.
 *
 * `headHash` is the short object id only when HEAD is detached: on a branch the
 * client already has `current`, and an unborn repository has no commit to show.
 */
export interface GitBranchList {
  readonly root: string;
  readonly isRepository: boolean;
  readonly detached: boolean;
  readonly headHash: string | null;
  readonly branches: readonly GitBranch[];
  /** Current working-tree state, so the header can show `+N -M` before a switch. */
  readonly worktree: GitWorktreeDirty;
  /** Drift of the current branch from its upstream; absent without one. */
  readonly diverge?: GitBranchDivergence;
}

export type GitBranchListResult =
  | { readonly ok: true; readonly list: GitBranchList }
  | { readonly ok: false; readonly error: GitFailure };

export interface GitBranchListRequest {
  /** Session whose working directory backs this call; resolved server-side. */
  readonly sessionId: string;
  /** Absolute directory override; when absent the session's cwd is used. */
  readonly cwd?: string;
}

/** Ask one worktree to check out a branch it already has. */
export interface GitSwitchRequest {
  /** Session whose working directory backs this call; resolved server-side. */
  readonly sessionId: string;
  /** Local branch name without the `refs/heads/` prefix. */
  readonly name: string;
  /** Absolute directory override; when absent the session's cwd is used. */
  readonly cwd?: string;
}

/**
 * What the automatic stash did around one successful switch.
 *
 * A switch is not atomic when the worktree is dirty: the changes are parked in
 * a stash entry first and applied back afterwards. `restored` and `conflict`
 * describe that second half; a conflict keeps the entry so nothing is lost.
 */
export interface GitSwitchStashOutcome {
  /** A stash entry was created before switching. */
  readonly stashed: boolean;
  /** The stash was applied back after switching. */
  readonly restored: boolean;
  /** The restore failed and left conflicts; the stash entry is kept. */
  readonly conflict?: boolean;
  /** Readable summary of the restore failure, for the popover. */
  readonly message?: string;
}

export type GitSwitchResult =
  | { readonly ok: true; readonly branch: string; readonly stash: GitSwitchStashOutcome }
  | { readonly ok: false; readonly error: GitFailure };
