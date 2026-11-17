/**
 * The read state: per-repository watermarks that decide which pulls are unread.
 *
 * A pull is unread when nobody has opened it, or when its activity moved past
 * the watermark the last read wrote: a newer `updated_at` instant, a different
 * head commit, or a comment id beyond the recorded comment watermark. Opening
 * a pull in the view writes its current facts, which is what clears the badge
 * one selection at a time.
 *
 * The marks persist in one localStorage document keyed by repository, the way
 * dsh-better keeps its layout widths: a page reload keeps the queue read, and
 * a corrupt or hostile document degrades to "nothing read" rather than a
 * crashed tab. The latest pull list per repository stays in memory only; the
 * startup half re-reads it once from the host route, so the badge works before
 * the view is ever mounted.
 */
import type { PullSummary } from "../shared.ts";

/** The storage key; one document for every repository this reader reviews. */
export const READ_STATE_KEY = "dsh-pr-review.read-state";

/** How many repositories and per-repo marks the document keeps. */
const MAX_REPOS = 40;
const MAX_MARKS = 500;

/** The watermark one read wrote: the pull's facts at the moment it was seen. */
export interface ReadMark {
  /** The pull's updated_at, compared as an instant rather than a spelling. */
  readonly at: string;
  /** The head commit the read saw; a force-push changes it without a clock bump. */
  readonly sha: string;
  /** The highest comment id the read saw, when the view had loaded comments. */
  readonly comments?: number;
}

/**
 * Whether one pull has activity the reader has not seen.
 *
 * Instants are compared, not strings: Gitee sends offsets, and two spellings
 * of one moment must not make a read pull unread again. The comment watermark
 * only judges when both sides recorded one; the list route carries no comment
 * count, so the startup judgment rides the clock and the head alone.
 * @param pull - the pull as the list sent it.
 * @param mark - the watermark the last read wrote, if any.
 * @param comments - a fresh highest comment id, when the caller has one.
 * @returns true when the pull should count as unread.
 */
export function isPullUnread(pull: PullSummary, mark: ReadMark | undefined, comments?: number): boolean {
  if (mark === undefined) return true;
  const activity = Date.parse(pull.updatedAt);
  const readAt = Date.parse(mark.at);
  if (Number.isFinite(activity) && Number.isFinite(readAt) && activity > readAt) return true;
  if (pull.head.sha !== mark.sha) return true;
  if (comments !== undefined && mark.comments !== undefined && comments > mark.comments) return true;
  return false;
}

/**
 * The unread count of one queue: open pulls only, keyed by number.
 *
 * Closed and merged pulls left the review queue; counting them would badge a
 * tab for work that is already done.
 * @param pulls - the list as the platform sent it.
 * @param marks - the repository's watermarks, keyed by pull number.
 * @returns how many pulls are unread.
 */
export function countUnreadPulls(
  pulls: readonly PullSummary[],
  marks: Readonly<Record<string, ReadMark>>,
): number {
  let count = 0;
  for (const pull of pulls) {
    if (pull.state !== "open") continue;
    if (isPullUnread(pull, marks[String(pull.number)])) count += 1;
  }
  return count;
}

/** What the entry and the view drive. */
export interface ReadStateStore {
  /** The repository's watermarks, keyed by pull number. */
  marksFor(repo: string): Readonly<Record<string, ReadMark>>;
  /** Write the pull's current facts as the watermark; clears its unread. */
  markRead(repo: string, pull: PullSummary, comments?: number): void;
  /** Cache a fresh list and make the repository the one the badge reads. */
  rememberPulls(repo: string, pulls: readonly PullSummary[]): void;
  /** The repository the badge reads; undefined before the first load. */
  lastRepo(): string | undefined;
  /** The unread count of the last repository's cached list. */
  unreadCount(): number;
}

/** The persisted document shape; versioned so a future shape can refuse this one. */
interface ReadStateDocument {
  version: 1;
  lastRepo?: string;
  repos: Record<string, Record<string, ReadMark>>;
}

/** Narrow one stored mark; a hostile shape loses its bad fields, not the tab. */
function normalizeMark(raw: unknown): ReadMark | undefined {
  if (typeof raw !== "object" || raw === null) return undefined;
  const record = raw as Record<string, unknown>;
  if (typeof record.at !== "string" || typeof record.sha !== "string") return undefined;
  const comments = typeof record.comments === "number" && Number.isFinite(record.comments)
    ? record.comments
    : undefined;
  return comments === undefined ? { at: record.at, sha: record.sha } : { at: record.at, sha: record.sha, comments };
}

/** Read the document, dropping anything that is not the shape this version wrote. */
function readDocument(storage: Storage | undefined): ReadStateDocument {
  const empty: ReadStateDocument = { version: 1, repos: {} };
  if (storage === undefined) return empty;
  let raw: string | null = null;
  try {
    raw = storage.getItem(READ_STATE_KEY);
  } catch {
    return empty;
  }
  if (raw === null) return empty;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return empty;
  }
  if (typeof parsed !== "object" || parsed === null) return empty;
  const record = parsed as Record<string, unknown>;
  if (record.version !== 1 || typeof record.repos !== "object" || record.repos === null) return empty;
  const repos: Record<string, Record<string, ReadMark>> = {};
  for (const [repo, marks] of Object.entries(record.repos as Record<string, unknown>)) {
    if (typeof marks !== "object" || marks === null) continue;
    const kept: Record<string, ReadMark> = {};
    for (const [number, mark] of Object.entries(marks as Record<string, unknown>)) {
      const normalized = normalizeMark(mark);
      if (normalized !== undefined) kept[number] = normalized;
    }
    repos[repo] = kept;
  }
  const lastRepo = typeof record.lastRepo === "string" && record.lastRepo !== "" ? record.lastRepo : undefined;
  return lastRepo === undefined ? { version: 1, repos } : { version: 1, lastRepo, repos };
}

/**
 * Build the store over one storage.
 *
 * A storage that refuses reads or writes (a private window) degrades to an
 * in-memory store: the badge still works for this page, it just does not
 * survive the reload. Nothing here throws into the tab.
 * @param storage - the persistence face; defaults to the page's localStorage.
 * @returns the store.
 */
export function createReadStateStore(
  storage: Storage | undefined = typeof localStorage === "undefined" ? undefined : localStorage,
): ReadStateStore {
  const doc = readDocument(storage);
  const lists = new Map<string, readonly PullSummary[]>();

  const persist = (): void => {
    if (storage === undefined) return;
    // Cap the document: the newest repositories survive, the oldest fall out.
    const repos = Object.keys(doc.repos);
    while (repos.length > MAX_REPOS) {
      const oldest = repos.shift();
      if (oldest !== undefined) delete doc.repos[oldest];
    }
    try {
      storage.setItem(READ_STATE_KEY, JSON.stringify(doc));
    } catch {
      // Quota or privacy mode: the in-memory state still serves this page.
    }
  };

  const marksOf = (repo: string): Record<string, ReadMark> => {
    let marks = doc.repos[repo];
    if (marks === undefined) {
      marks = {};
      doc.repos[repo] = marks;
    }
    return marks;
  };

  return {
    marksFor: repo => doc.repos[repo] ?? {},

    markRead(repo, pull, comments) {
      const marks = marksOf(repo);
      const previous = marks[String(pull.number)];
      const watermark = comments ?? previous?.comments;
      marks[String(pull.number)] = watermark === undefined
        ? { at: pull.updatedAt, sha: pull.head.sha }
        : { at: pull.updatedAt, sha: pull.head.sha, comments: watermark };
      const numbers = Object.keys(marks);
      while (numbers.length > MAX_MARKS) {
        const oldest = numbers.shift();
        if (oldest !== undefined) delete marks[oldest];
      }
      persist();
    },

    rememberPulls(repo, pulls) {
      lists.set(repo, pulls);
      doc.lastRepo = repo;
      marksOf(repo);
      persist();
    },

    lastRepo: () => doc.lastRepo,

    unreadCount() {
      const repo = doc.lastRepo;
      if (repo === undefined) return 0;
      const pulls = lists.get(repo);
      if (pulls === undefined) return 0;
      return countUnreadPulls(pulls, doc.repos[repo] ?? {});
    },
  };
}
