/**
 * The wire vocabulary of the x...y comparison.
 *
 * Everything here is plain JSON: the host half returns these values over the
 * Typert gateway, so no `Date`, `Map` or branded class may appear in a field.
 *
 * The three-dot range is the whole point of the vocabulary. `x...y` is not a diff
 * between two tips: it is a diff between the merge base of the two and `y`, with
 * `x`'s own later commits excluded. That is what a branch comparison means, and a
 * two-dot diff against a base that has moved on would report the base's own work
 * as the branch's. `ahead` and `behind` come from the same range, so a reader can
 * say "3 ahead, 12 behind" without a second round trip.
 */

/**
 * Every way a comparison read can fail.
 *
 * Wire values, not prose: the client maps each to its own copy, so a new code
 * without a matching translation is a blank panel rather than a wrong sentence.
 * `no-session` belongs to a route layer that resolves a session before reading
 * git, so it survives here for a future transport that can answer it. `internal`
 * is the endpoint's own catch: the Remote layer has to turn a thrown error into
 * this union rather than reject, and no read-only command produces it.
 */
export type CompareErrorCode =
  | "not-a-repo"
  | "invalid-ref"
  | "no-merge-base"
  | "no-session"
  | "bad-request"
  | "unreadable"
  | "too-large"
  | "internal";

export interface CompareError {
  readonly code: CompareErrorCode;
  /** Detail for a log or a tooltip; never the only thing shown to a reader. */
  readonly message: string;
}

/** One revision as the comparison reads it: what was asked for, and what it is. */
export interface RefReading {
  /** The ref as the caller spelled it, so the panel can echo the request. */
  readonly input: string;
  readonly hash: string;
  readonly short: string;
}

/**
 * One x...y comparison, pinned.
 *
 * `mergeBase` is the third point of the three-dot range and the only honest old
 * side for a review: a two-dot diff against a base that has moved on reports the
 * base's own later commits as this branch's work. `ahead` and `behind` are the
 * two counts from that same range, so a reader can say "3 commits ahead, 12
 * behind" without a second round trip.
 */
export interface CompareReading {
  readonly base: RefReading;
  readonly head: RefReading;
  readonly mergeBase: { readonly hash: string; readonly short: string };
  /** Commits reachable from head but not from base. */
  readonly ahead: number;
  /** Commits reachable from base but not from head. */
  readonly behind: number;
}

/** What a ref name points at, for the picker. */
export type RefKind = "branch" | "remote" | "tag";

export interface RefEntry {
  /** Short name: `main`, `origin/main`, `v1.2.0`. */
  readonly name: string;
  readonly kind: RefKind;
  /** True for the branch the panel would pick as a base by default. */
  readonly isDefault: boolean;
}

/** Where HEAD sits, in the same shape the Git panel uses. */
export interface CompareHead {
  readonly kind: "branch" | "detached";
  /** Branch name, or `HEAD` when detached. */
  readonly ref: string;
  readonly shortHash: string;
}

/** The picker's whole world: what can be compared, and what it defaults to. */
export interface RefListing {
  /** Basename of the repository's top level, for the panel's title. */
  readonly repo: string;
  /**
   * The repository top level as an absolute path, the key the sidebar's
   * per-workspace memory lives under.
   *
   * Optional because a client can outrun its host: the tab keeps working
   * against an older host that predates the field, and its sidebar memory then
   * falls back to the no-repository bucket instead of failing.
   */
  readonly root?: string;
  readonly head: CompareHead;
  /** Sorted: branches, then remotes, then tags, each by name. */
  readonly refs: readonly RefEntry[];
  /** The base a fresh panel starts on; null when the repository names none. */
  readonly defaultBase: string | null;
}

/** One commit in the range. */
export interface CommitEntry {
  readonly hash: string;
  readonly short: string;
  readonly subject: string;
  readonly author: string;
  /** ISO date, `YYYY-MM-DD`. */
  readonly date: string;
  /** Decorations such as `HEAD -> main, origin/main`, when git reports any. */
  readonly refs?: string;
}

/**
 * The commits in a range, newest first.
 *
 * `truncated` is its own field rather than shared with the file list: a range
 * with 400+ commits and a diff with 5000+ lines are two different facts, and one
 * flag for both would tell the reader the wrong one.
 */
export interface CommitList {
  readonly commits: readonly CommitEntry[];
  readonly truncated: boolean;
}

/**
 * What happened to one path between the merge base and the head.
 *
 * `unknown` exists so a status letter this package does not model still produces
 * a row: a file the reader cannot see is worse than one labelled vaguely.
 */
export type CompareFileStatus = "added" | "modified" | "deleted" | "renamed" | "copied" | "type-changed" | "unknown";

/**
 * One path in the comparison.
 *
 * `additions` and `deletions` are null for a binary file: git reports no line
 * counts for one, and a zero would read as "empty file" rather than "not
 * counted".
 */
export interface CompareChangedFile {
  readonly path: string;
  /** The old side's path, on a rename or a copy. */
  readonly oldPath?: string;
  readonly status: CompareFileStatus;
  readonly additions: number | null;
  readonly deletions: number | null;
  readonly binary: boolean;
}

/** Totals over the file list; unknown line counts contribute nothing. */
export interface CompareSummary {
  readonly files: number;
  readonly additions: number;
  readonly deletions: number;
}

/** The changed files of one range, sorted by path. */
export interface CompareFiles {
  readonly files: readonly CompareChangedFile[];
  readonly summary: CompareSummary;
}

/** One line of a hunk. `oldLine`/`newLine` are null where the line does not exist. */
export interface CompareDiffLine {
  readonly kind: "add" | "del" | "context";
  readonly oldLine: number | null;
  readonly newLine: number | null;
  readonly text: string;
}

/** One `@@` block, with the counts git reported rather than the lines seen. */
export interface CompareDiffHunk {
  readonly oldStart: number;
  readonly oldLines: number;
  readonly newStart: number;
  readonly newLines: number;
  /** The text after the closing `@@`, when the diff carries a function name. */
  readonly heading?: string;
  readonly lines: readonly CompareDiffLine[];
}

/**
 * One file's detail.
 *
 * A deleted file carries the merge base's whole text rather than hunks: there is
 * no new side to diff against, and a hunk list of "everything removed" would
 * make the reader's own tooling work to recover what git can hand over intact.
 */
export type CompareFileDiff =
  | {
      readonly kind: "text";
      readonly path: string;
      readonly hunks: readonly CompareDiffHunk[];
      readonly truncated: boolean;
    }
  | { readonly kind: "deleted"; readonly path: string; readonly lines: readonly string[] }
  | { readonly kind: "binary"; readonly path: string; readonly bytes: number | null };

/** The picker's answer. */
export type RefListingResult =
  | { readonly ok: true; readonly listing: RefListing }
  | { readonly ok: false; readonly error: CompareError };

/** The pinned comparison's answer. */
export type CompareReadingResult =
  | { readonly ok: true; readonly reading: CompareReading }
  | { readonly ok: false; readonly error: CompareError };

/** The commit list's answer. */
export type CommitListResult =
  | { readonly ok: true; readonly list: CommitList }
  | { readonly ok: false; readonly error: CompareError };

/** The changed files' answer. */
export type CompareFilesResult =
  | { readonly ok: true; readonly comparison: CompareFiles }
  | { readonly ok: false; readonly error: CompareError };

/** One file's detail answer. */
export type CompareFileDiffResult =
  | { readonly ok: true; readonly diff: CompareFileDiff }
  | { readonly ok: false; readonly error: CompareError };

/**
 * One x...y comparison as the panel renders it: the pinned range, the commits in
 * it, and the files it touches.
 *
 * The three parts are one object rather than three responses because they are
 * one answer to one question. A client that fetched them separately could show a
 * commit list from one range beside a file list from another, and the panel has
 * no way to tell that happened.
 *
 * `reading` is the pin those two lists were read against, not a fourth read: the
 * assembly pins the range once and hands the same reading to both, so the commit
 * list and the file list cannot disagree about which merge base they used.
 */
export interface CompareSnapshot {
  readonly reading: CompareReading;
  readonly commits: CommitList;
  readonly files: CompareFiles;
}

/** The comparison's answer. */
export type CompareSnapshotResult =
  | { readonly ok: true; readonly compare: CompareSnapshot }
  | { readonly ok: false; readonly error: CompareError };

/** The ref picker's request: which session worktree to read. */
export interface GitRefsRequest {
  /** Session whose working directory backs this call; resolved server-side. */
  readonly sessionId: string;
  /** Absolute directory override; when absent the session's cwd is used. */
  readonly cwd?: string;
}

/**
 * One range to compare, as the caller spelled both ends.
 *
 * The spellings are resolved to full object ids before any list is read, so a
 * ref that moves between the pin and the reads cannot split the two lists.
 */
export interface GitCompareRequest {
  /** Session whose working directory backs this call; resolved server-side. */
  readonly sessionId: string;
  /** Absolute directory override; when absent the session's cwd is used. */
  readonly cwd?: string;
  readonly base: string;
  readonly head: string;
}

/** One file inside a range. `path` is repository-relative. */
export interface GitCompareDiffRequest {
  /** Session whose working directory backs this call; resolved server-side. */
  readonly sessionId: string;
  /** Absolute directory override; when absent the session's cwd is used. */
  readonly cwd?: string;
  readonly base: string;
  readonly head: string;
  readonly path: string;
}

/** The ref picker's answer. */
export type GitRefsResult = RefListingResult;

/** The pinned range with both lists read against it. */
export type GitCompareResult = CompareSnapshotResult;

/** One file's detail inside the range. */
export type GitCompareDiffResult = CompareFileDiffResult;
