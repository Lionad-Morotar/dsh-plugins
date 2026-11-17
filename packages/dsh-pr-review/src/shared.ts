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

/** One pull request with its description; the detail pane's reading. */
export interface PullDetail extends PullSummary {
  readonly body: string;
}

/** The list's answer. `truncated` is inferred from a full page; Gitee sends no total. */
export type PullListResult =
  | { readonly ok: true; readonly pulls: readonly PullSummary[]; readonly truncated: boolean }
  | { readonly ok: false; readonly error: PrReviewErrorCode };

/** The detail's answer. */
export type PullDetailResult =
  | { readonly ok: true; readonly pull: PullDetail }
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