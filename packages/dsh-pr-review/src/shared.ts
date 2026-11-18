/**
 * Values both halves of the package agree on.
 *
 * The view identity lives here rather than in the client entry because the
 * build script, the tests and the host all key on the same literals, and a
 * second spelling of any of them is a tab that silently never appears.
 *
 * The wire vocabulary is deliberately code-only: a domain failure carries an
 * error code the client maps to its own copy, never a prose message. Prose
 * from the host would put the sentence in two places, and an upstream message
 * could carry the request URL, which carries the token.
 */

/** Loader row name; must match `package.json#name` and the patch row id. */
export const PACKAGE_NAME = "dsh-pr-review";

/** Host slot the review view registers into, beside files, Git and PR. */
export const VIEW_SLOT = "conversation.view";

/** Cell id inside that list slot. */
export const VIEW_ID = "pr-review";

/**
 * Tab order in the conversation view row.
 *
 * Files 100, Git 110, PR 115, PR review 116, arch 120, board 130, review 140:
 * the remote review tab sits immediately after the local range comparison,
 * because the two are the same reading at two distances.
 */
export const VIEW_ORDER = 116;

/** Locale namespace owned by the client half. */
export const LOCALE_NAMESPACE = "pr-review";

/**
 * Prefix the host half registers and the client half fetches under.
 *
 * Relative on purpose: the GUI port changes on every host boot, so a composed
 * absolute URL would be stale by the time a tab reads it.
 */
export const ROUTE_PREFIX = "/pr-review/api";

/**
 * The credential record address: this package's own scope plus the platform
 * id. Both segments obey the seam's key grammar (`^[a-z][a-z0-9-]*$`), so a
 * record configured under this id has a legal write path and can be read back
 * at runtime; a domain-bearing id like `gitee.com` would be rejected by
 * `credentialKey` and never storable. The platform host is implied by the
 * plugin's purpose, so the id need not carry the domain. The seam brands this
 * string at runtime; the brand is nominal, so the host half passes the literal
 * and never imports the seam's runtime code.
 */
export const CREDENTIAL_KEY = "dsh-pr-review/gitee";

/** Gitee API v5 base; the only origin this package talks to. */
export const GITEE_API_BASE = "https://gitee.com/api/v5";

/**
 * Every way a review read can fail.
 *
 * Wire values, not prose: the client maps each to its own copy, so a new code
 * without a matching translation is a blank panel rather than a wrong sentence.
 * `no-credential` is a domain state (200), not a broken request: the reader can
 * fix it by configuring a token, and the panel says so.
 */
export type PrReviewErrorCode =
  | "no-credential"
  | "unauthorized"
  | "not-found"
  | "rate-limited"
  | "too-large"
  | "timeout"
  | "upstream"
  | "bad-request"
  | "unreadable";

/** Presence and writability of the stored credential; never the value. */
export interface CredentialStatus {
  readonly configured: boolean;
  readonly writable: boolean;
}

/**
 * Why the workspace could not name a default repository.
 *
 * Domain states, not broken requests: each keeps the panel's manual input
 * alive without an error sentence. `no-session` and `no-cwd` are about the
 * conversation, `no-repo` and `no-remote` about its workspace, `unreadable`
 * about the git read itself.
 */
export type RepoDefaultErrorCode = "no-session" | "no-cwd" | "no-repo" | "no-remote" | "unreadable";

/** The session workspace's default Gitee repository, or a domain failure. */
export type RepoDefaultResult =
  | { readonly ok: true; readonly owner: string; readonly repo: string }
  | { readonly ok: false; readonly error: RepoDefaultErrorCode };

/** One end of a pull request: the branch and the commit it is pinned at. */
export interface PullRef {
  readonly ref: string;
  readonly sha: string;
  /** Gitee's own `owner:ref` spelling, kept for display. */
  readonly label: string;
}

/** One reviewer's acceptance state; Gitee models review as per-assignee booleans. */
export interface PullAssignee {
  readonly login: string;
  readonly accept: boolean;
}

/**
 * One pull request as the list renders it.
 *
 * `mergeable` is null when the platform did not answer it: a false would claim
 * a conflict the read never established.
 */
export interface PullSummary {
  readonly number: number;
  readonly title: string;
  readonly authorLogin: string;
  readonly authorName: string;
  /** Gitee's own state word: open, closed or merged. */
  readonly state: string;
  readonly draft: boolean;
  readonly mergeable: boolean | null;
  readonly head: PullRef;
  readonly base: PullRef;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly assignees: readonly PullAssignee[];
}

/**
 * One pull request with the meta the list summary lacks; the detail pane's
 * reading. `labels` are the platform's label names, `testers` carry the same
 * per-person accept state as assignees, and `mergeable` (inherited) is the
 * platform's verdict the detail head renders as a conflict state when false.
 */
export interface PullDetail extends PullSummary {
  readonly body: string;
  readonly labels: readonly string[];
  readonly testers: readonly PullAssignee[];
}

/** The list's answer. `truncated` is inferred from a full page; Gitee sends no total. */
export type PullListResult =
  | { readonly ok: true; readonly pulls: readonly PullSummary[]; readonly truncated: boolean }
  | { readonly ok: false; readonly error: PrReviewErrorCode };

/** The detail's answer. */
export type PullDetailResult =
  | { readonly ok: true; readonly pull: PullDetail }
  | { readonly ok: false; readonly error: PrReviewErrorCode };

/**
 * What happened to one path between the merge base and the head.
 *
 * Gitee's compare spells a deletion `removed` (the pulls/files endpoint's
 * boolean flags do not); `unknown` keeps a status this package does not model
 * as a row rather than dropping a file the reader cannot see.
 */
export type CompareFileStatus = "added" | "modified" | "removed" | "renamed" | "unknown";

/**
 * One changed file as the three-dot compare reports it.
 *
 * The counts arrive as strings on the wire and are parsed here once, so the
 * client sorts on numbers. `truncated` is the platform's own admission that
 * this file's patch was cut; the whole-file read is skipped for it.
 */
export interface CompareFile {
  readonly filename: string;
  readonly status: CompareFileStatus;
  readonly additions: number;
  readonly deletions: number;
  readonly truncated: boolean;
}

/** One commit in the compare's range; the message is the subject line. */
export interface CompareCommit {
  readonly sha: string;
  readonly message: string;
}

/**
 * The three-dot comparison's answer: the file set is merge-base..head, so the
 * base branch's own later commits are not this pull's changes.
 */
export interface CompareResult {
  readonly files: readonly CompareFile[];
  readonly mergeBaseSha: string;
  /** The platform cut the comparison itself, not just one patch. */
  readonly truncated: boolean;
  readonly commits?: readonly CompareCommit[];
}

/** The file list's answer. */
export type CompareFilesResult =
  | ({ readonly ok: true } & CompareResult)
  | { readonly ok: false; readonly error: PrReviewErrorCode };

/** One diff row: which side it belongs to, and its number on each side. */
export interface DiffLine {
  readonly kind: "add" | "del" | "context";
  readonly oldLine: number | null;
  readonly newLine: number | null;
  readonly text: string;
}

/** One parsed `@@` block with absolute line numbers on both sides. */
export interface DiffHunk {
  readonly oldStart: number;
  readonly oldLines: number;
  readonly newStart: number;
  readonly newLines: number;
  readonly heading?: string;
  readonly lines: readonly DiffLine[];
}

/**
 * One file's diff, in whichever shape the read could establish.
 *
 * - `text` has two sides: hunks, plus the whole new side (`full`) when the
 *   patch is complete and the contents read covered it. Without `full` the
 *   reader gets hunks only, which is the honest degradation.
 * - `deleted` has one side (the old one, read at the base sha): a hunk list of
 *   "everything removed" would force the reader to reassemble a file the
 *   platform can hand over intact.
 * - `added` has one side (the new one): drawn as a plain file, no sign column.
 * - `binary` reports a size, or null when even the size could not be read.
 */
export type FileDiff =
  | {
      readonly kind: "text";
      readonly path: string;
      readonly hunks: readonly DiffHunk[];
      readonly truncated: boolean;
      readonly full?: readonly string[];
    }
  | { readonly kind: "deleted"; readonly path: string; readonly lines: readonly string[] }
  | { readonly kind: "added"; readonly path: string; readonly lines: readonly string[] }
  | { readonly kind: "binary"; readonly path: string; readonly bytes: number | null };

/** The single file diff's answer. */
export type FileDiffResult =
  | { readonly ok: true; readonly diff: FileDiff }
  | { readonly ok: false; readonly error: PrReviewErrorCode };

/**
 * One review comment as the wire carries it.
 *
 * Gitee's comments endpoint has no resolved field, so none is invented here:
 * a thread is open because the platform says nothing else. The anchor is the
 * pair (path, newLine) on the diff's new side; a comment without both is a
 * PR-level general comment. Live reads show `comment_type: "pr_comment"` on
 * general comments too, so the anchor fields — not the type word — decide
 * where a comment lands.
 */
export interface PrComment {
  readonly id: number;
  /** Repository-relative path, or null for a general comment. */
  readonly path: string | null;
  /** New-side line number, or null when the comment anchors no line. */
  readonly newLine: number | null;
  readonly body: string;
  readonly authorLogin: string;
  readonly authorName: string;
  readonly createdAt: string;
  /** The comment this one replies to, or null for a root (or an orphan). */
  readonly inReplyToId: number | null;
}

/** The comments answer: a flat list; threads are the client's reading of it. */
export type CommentsResult =
  | { readonly ok: true; readonly comments: readonly PrComment[] }
  | { readonly ok: false; readonly error: PrReviewErrorCode };

/** The states the list route accepts; Gitee's own filter vocabulary. */
export const PULL_STATES = ["open", "closed", "merged", "all"] as const;

export type PullState = (typeof PULL_STATES)[number];

/**
 * One owner or repository segment, or undefined when it cannot be one.
 *
 * The segment becomes part of an upstream URL path, so anything that could
 * climb out of it or inject a query is refused here rather than escaped later:
 * a whitelist of the characters Gitee names allow is smaller than the list of
 * tricks it would have to survive.
 * @param raw - the segment as the caller spelled it.
 * @returns the segment, or undefined.
 */
export function repoSegment(raw: string): string | undefined {
  if (raw === "." || raw === "..") return undefined;
  return /^[A-Za-z0-9_.-]+$/u.test(raw) ? raw : undefined;
}

/**
 * One pull number, or undefined when it is not a positive integer.
 * @param raw - the number as a query value or a number.
 * @returns the integer, or undefined.
 */
export function pullNumber(raw: string | number): number | undefined {
  const value = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isInteger(value) || value <= 0 || value > Number.MAX_SAFE_INTEGER) return undefined;
  return value;
}

/**
 * One state filter, defaulting to the open list a review queue starts on.
 * @param raw - the query value, or null when absent.
 * @returns the state, or undefined when it is not one Gitee filters by.
 */
export function pullStateOf(raw: string | null): PullState | undefined {
  if (raw === null || raw === "") return "open";
  return (PULL_STATES as readonly string[]).includes(raw) ? (raw as PullState) : undefined;
}

/**
 * Whether a string can be a commit sha in an upstream URL.
 *
 * Hexadecimal only, 4 to 64 characters: revision syntax (`HEAD`, `main..x`)
 * and query injection never reach the compare or contents path.
 * @param raw - the candidate.
 * @returns true when it is a sha this package will address.
 */
export function isSha(raw: string): boolean {
  return /^[0-9a-fA-F]{4,64}$/u.test(raw);
}

/**
 * One repository-relative file path, or undefined when it cannot be one.
 *
 * The path becomes part of the contents URL, so an absolute path, a `..` that
 * climbs out, or a NUL is refused here rather than escaped later. Interior
 * `.` and cancelling `..` segments are normalized, and backslashes are read
 * as separators so a Windows-spelled escape cannot slip past the check.
 *
 * Pure string logic on purpose: this module is shared with the browser half,
 * which has no `node:path`.
 * @param raw - the path as the caller spelled it.
 * @returns the normalized relative path, or undefined.
 */
export function safeRelativePath(raw: string): string | undefined {
  if (raw === "" || raw.includes("\0")) return undefined;
  const unified = raw.split("\\").join("/");
  if (unified.startsWith("/")) return undefined;
  const kept: string[] = [];
  for (const part of unified.split("/")) {
    if (part === "" || part === ".") continue;
    if (part === "..") {
      if (kept.length === 0) return undefined;
      kept.pop();
      continue;
    }
    kept.push(part);
  }
  return kept.length === 0 ? undefined : kept.join("/");
}