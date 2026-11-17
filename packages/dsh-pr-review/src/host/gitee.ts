/**
 * The Gitee HTTP client: one origin, GET only, one token per request.
 *
 * The posture is the code's, not the caller's: the method is pinned to GET
 * here, the paths come from the contract's two builders, and the token rides
 * the query string to exactly one origin. Nothing this module returns carries
 * the token or the request URL: an upstream message can quote the URL it was
 * given, so error answers are codes and the raw body never leaves this module.
 *
 * Three budgets bound one read, because a review panel is interactive and the
 * platform is remote: a deadline (AbortController), an output byte cap read
 * incrementally rather than after the fact, and a bounded 429 backoff that
 * honors Retry-After. The rate limit headers the CLI documents do not actually
 * arrive (live-verified), so the backoff is the only quota defense.
 */
import {
  PER_PAGE,
  commentsPath,
  comparePath,
  contentsPath,
  giteeUrl,
  pullPath,
  pullsPath,
} from "./contract.ts";
import { assembleTextDiff, overBudget, wholeFileLines } from "./diff.ts";
import type {
  CommentsResult,
  CompareCommit,
  CompareFile,
  CompareFileStatus,
  CompareFilesResult,
  CompareResult,
  FileDiffResult,
  PrComment,
  PrReviewErrorCode,
  PullAssignee,
  PullDetail,
  PullDetailResult,
  PullListResult,
  PullRef,
  PullState,
  PullSummary,
} from "../shared.ts";

/** Default deadline for one upstream read. */
const TIMEOUT_MS = 15_000;

/** Default output budget: a full page of pulls is a few hundred KB. */
const MAX_BYTES = 4 * 1024 * 1024;

/** Default base delay for the 429 backoff; doubles per retry. */
const RETRY_DELAY_MS = 1_000;

/** Default retry budget for a 429. */
const MAX_RETRIES = 2;

/** What the client may be tuned with; every seam is injectable for tests. */
export interface GiteeClientOptions {
  readonly fetchImpl?: typeof fetch;
  readonly timeoutMs?: number;
  readonly maxBytes?: number;
  readonly retryDelayMs?: number;
  readonly maxRetries?: number;
  readonly sleep?: (ms: number) => Promise<void>;
  /** How many pull spines the per-instance cache keeps; least-recently-used evicts. */
  readonly cacheMaxPrs?: number;
}

/**
 * How many pull spines one client caches by default.
 *
 * A review is interactive and reads one pull at a time; a handful of spines
 * covers stepping between a few pulls without re-reading, while the bound keeps
 * the compare payloads (a few hundred KB each) from accumulating without limit.
 */
const DEFAULT_CACHE_MAX_PRS = 8;

/** One contents read: the decoded text when the bytes are UTF-8, and the size. */
export type ContentsResult =
  | { readonly ok: true; readonly text: string | undefined; readonly size: number | null }
  | { readonly ok: false; readonly error: PrReviewErrorCode };

/** The reads this package serves; all GET, all against the one origin. */
export interface GiteeClient {
  listPulls(owner: string, repo: string, state: PullState, token: string, signal?: AbortSignal): Promise<PullListResult>;
  getPull(owner: string, repo: string, number: number, token: string, signal?: AbortSignal): Promise<PullDetailResult>;
  /** One file's bytes at a pinned ref, decoded when they are text. */
  contents(owner: string, repo: string, path: string, ref: string, token: string, signal?: AbortSignal): Promise<ContentsResult>;
  /**
   * The pull's three-dot file list, from the cached spine (pull detail + compare).
   * `refresh` re-reads the spine even when cached; the UI's re-read action sets it.
   */
  listFiles(owner: string, repo: string, number: number, token: string, signal?: AbortSignal, refresh?: boolean): Promise<CompareFilesResult>;
  /**
   * One changed file's diff: the cached compare's patch, contents for the whole
   * file. The spine is read once per pull and reused across files; `refresh`
   * re-reads it. The diff a file renders is unchanged by the caching.
   */
  fileDiff(owner: string, repo: string, number: number, path: string, token: string, signal?: AbortSignal, refresh?: boolean): Promise<FileDiffResult>;
  /** The pull's review comments, flat; threading is the client's reading. */
  listComments(owner: string, repo: string, number: number, token: string, signal?: AbortSignal): Promise<CommentsResult>;
}

/** One upstream read's outcome: a parsed body or a wire code. */
type ReadOutcome = { readonly ok: true; readonly body: unknown } | { readonly ok: false; readonly error: "unauthorized" | "not-found" | "rate-limited" | "too-large" | "timeout" | "upstream" };

/**
 * One pull's cached read spine: the pinned detail and the compare it names.
 *
 * The raw compare file records ride along because the patch string a diff is
 * assembled from lives there, not in the wire projection (`CompareFile` drops
 * it). The head sha is the pull's own, so the compare range and every contents
 * read stay pinned to the commit the review opened.
 */
type PrSpine = {
  readonly pull: PullDetail;
  readonly compare: CompareResult;
  readonly rawFiles: ReadonlyMap<string, Record<string, unknown>>;
};

/** A spine read's outcome; the error codes are the wire's own. */
type SpineOutcome = { readonly ok: true; readonly spine: PrSpine } | { readonly ok: false; readonly error: PrReviewErrorCode };

const defaultSleep = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

/** A record, or undefined; the one narrowing step every field read goes through. */
function asRecord(value: unknown): Record<string, unknown> | undefined {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
}

function stringOf(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/** One head/base end as the wire carries it; missing fields read as empty. */
function refOf(value: unknown): PullRef {
  const record = asRecord(value);
  return { ref: stringOf(record?.ref), sha: stringOf(record?.sha), label: stringOf(record?.label) };
}

/** Reviewers with their acceptance state; entries without a login are dropped. */
function assigneesOf(value: unknown): PullAssignee[] {
  if (!Array.isArray(value)) return [];
  const assignees: PullAssignee[] = [];
  for (const entry of value) {
    const record = asRecord(entry);
    const login = stringOf(record?.login);
    if (record === undefined || login === "") continue;
    assignees.push({ login, accept: record.accept === true });
  }
  return assignees;
}

/**
 * Project one raw pull into the wire shape, or drop it.
 *
 * A row without a positive integer number is not a pull request this panel
 * can address, so it is skipped rather than rendered broken; one malformed
 * entry must not take the rest of the list down with it.
 *
 * Exported because the preview's fixture runtime answers through the same
 * projection the host does: one implementation of raw-to-wire, so the mock
 * cannot drift from the real read. This module imports no Node builtin, so the
 * browser bundle can share it.
 * @param raw - one element of the platform's answer.
 * @returns the summary, or undefined.
 */
export function projectPull(raw: unknown): PullSummary | undefined {
  const record = asRecord(raw);
  if (record === undefined) return undefined;
  const number = record.number;
  if (typeof number !== "number" || !Number.isInteger(number) || number <= 0) return undefined;
  const user = asRecord(record.user);
  const mergeable = record.mergeable;
  return {
    number,
    title: stringOf(record.title),
    authorLogin: stringOf(user?.login),
    authorName: stringOf(user?.name),
    state: stringOf(record.state),
    draft: record.draft === true,
    mergeable: typeof mergeable === "boolean" ? mergeable : null,
    head: refOf(record.head),
    base: refOf(record.base),
    createdAt: stringOf(record.created_at),
    updatedAt: stringOf(record.updated_at),
    assignees: assigneesOf(record.assignees),
  };
}

/** The compare statuses this package models; anything else stays a row. */
const COMPARE_STATUSES: readonly CompareFileStatus[] = ["added", "modified", "removed", "renamed"];

/** One count the wire may spell as a number or a numeric string. */
function countOf(value: unknown): number {
  const parsed = typeof value === "number" ? value : Number.parseInt(stringOf(value), 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

/** One compare file row, or undefined when it has no filename to address. */
function projectCompareFile(record: Record<string, unknown> | undefined): CompareFile | undefined {
  if (record === undefined) return undefined;
  const filename = stringOf(record.filename);
  if (filename === "") return undefined;
  const status = stringOf(record.status);
  return {
    filename,
    status: (COMPARE_STATUSES as readonly string[]).includes(status) ? (status as CompareFileStatus) : "unknown",
    additions: countOf(record.additions),
    deletions: countOf(record.deletions),
    truncated: record.truncated === true,
  };
}

/**
 * Project one raw compare body into the wire shape, or refuse it.
 *
 * Exported for the same reason as `projectPull`: the preview answers through
 * the host's own projection, so the mock cannot drift from the real read.
 * @param raw - the compare endpoint's body.
 * @returns the comparison, or undefined when the body is not one.
 */
export function projectCompare(raw: unknown): CompareResult | undefined {
  const record = asRecord(raw);
  if (record === undefined || !Array.isArray(record.files)) return undefined;
  const files: CompareFile[] = [];
  for (const entry of record.files) {
    const file = projectCompareFile(asRecord(entry));
    if (file !== undefined) files.push(file);
  }
  const commits: CompareCommit[] = [];
  if (Array.isArray(record.commits)) {
    for (const entry of record.commits) {
      const commit = asRecord(entry);
      const sha = stringOf(commit?.sha);
      if (sha === "") continue;
      const message = stringOf(asRecord(commit?.commit)?.message) || stringOf(commit?.message);
      commits.push({ sha, message });
    }
  }
  return {
    files,
    mergeBaseSha: stringOf(asRecord(record.merge_base_commit)?.sha),
    truncated: record.truncated === true,
    ...(Array.isArray(record.commits) ? { commits } : {}),
  };
}

/**
 * Decode one contents body: base64 into UTF-8 text, with the declared size.
 *
 * A binary file's bytes are not UTF-8, and the decode says so (text undefined)
 * rather than replacement characters: the caller reports a size, not mojibake.
 * Whitespace is stripped first because a base64 body may arrive line-wrapped.
 * @param raw - the contents endpoint's body.
 * @returns the text and size, or undefined when the body is not a contents record.
 */
export function contentsText(raw: unknown): { readonly text: string | undefined; readonly size: number | null } | undefined {
  const record = asRecord(raw);
  // An error body is a record too; only a body carrying the contents fields
  // is a file answer. Without this check a 200 error shape would read as an
  // empty binary file.
  if (record === undefined || (!("content" in record) && !("encoding" in record))) return undefined;
  const sizeValue = record.size;
  const size = typeof sizeValue === "number" && Number.isFinite(sizeValue) && sizeValue >= 0 ? sizeValue : null;
  if (record.encoding !== "base64" || typeof record.content !== "string") return { text: undefined, size };
  try {
    const binary = atob(record.content.replace(/\s/gu, ""));
    const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
    return { text: new TextDecoder("utf-8", { fatal: true }).decode(bytes), size };
  } catch {
    return { text: undefined, size };
  }
}

/**
 * Project one raw comment into the wire shape, or drop it.
 *
 * A comment without a positive integer id cannot be replied to or addressed,
 * so it is skipped rather than rendered broken. The anchor is read from the
 * fields, not from `comment_type`: live reads show general comments carrying
 * `pr_comment` too, and a path without a positive new-side line anchors
 * nothing. A missing reply link reads as a root; an orphan link is kept as
 * sent, because the client tolerates a parent the page never carried.
 *
 * Exported for the same reason as projectPull: the preview's fixture runtime
 * answers through the host's own projection.
 * @param raw - one element of the comments endpoint's answer.
 * @returns the comment, or undefined.
 */
export function projectComment(raw: unknown): PrComment | undefined {
  const record = asRecord(raw);
  if (record === undefined) return undefined;
  const id = record.id;
  if (typeof id !== "number" || !Number.isInteger(id) || id <= 0) return undefined;
  const user = asRecord(record.user);
  const path = typeof record.path === "string" && record.path !== "" ? record.path : null;
  const newLineValue = record.new_line;
  const newLine = typeof newLineValue === "number" && Number.isInteger(newLineValue) && newLineValue > 0
    ? newLineValue
    : null;
  const replyValue = record.in_reply_to_id;
  const inReplyToId = typeof replyValue === "number" && Number.isInteger(replyValue) && replyValue > 0
    ? replyValue
    : null;
  return {
    id,
    path,
    newLine,
    body: stringOf(record.body),
    authorLogin: stringOf(user?.login),
    authorName: stringOf(user?.name),
    createdAt: stringOf(record.created_at),
    inReplyToId,
  };
}

/**
 * Read one response body under the byte budget.
 *
 * The cap is enforced while reading, not after: a body that declares or grows
 * past the budget is abandoned mid-stream, so a hostile or broken upstream
 * cannot spend the host's memory before the check runs.
 */
async function readBounded(response: Response, maxBytes: number): Promise<string | undefined> {
  const declared = Number(response.headers.get("content-length") ?? "");
  if (Number.isFinite(declared) && declared > maxBytes) return undefined;
  const reader = response.body?.getReader();
  if (reader === undefined) return undefined;
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value === undefined) continue;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => undefined);
      return undefined;
    }
    chunks.push(value);
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(merged);
}

/**
 * Build the client.
 * @param options - the injectable seams and budgets.
 * @returns the read layer: list, detail, contents, file list and file diff.
 */
export function createGiteeClient(options: GiteeClientOptions = {}): GiteeClient {
  const fetchImpl = options.fetchImpl ?? fetch;
  const timeoutMs = options.timeoutMs ?? TIMEOUT_MS;
  const maxBytes = options.maxBytes ?? MAX_BYTES;
  const retryDelayMs = options.retryDelayMs ?? RETRY_DELAY_MS;
  const maxRetries = options.maxRetries ?? MAX_RETRIES;
  const sleep = options.sleep ?? defaultSleep;
  const cacheMaxPrs = options.cacheMaxPrs ?? DEFAULT_CACHE_MAX_PRS;

  /**
   * The per-instance spine cache, keyed by pull (owner/repo/number), never by
   * token. The assembly creates one client, so this lives across requests: a
   * review reads the spine once and every file reuses it. A Map in insertion
   * order is the LRU — a hit re-inserts at the tail, eviction drops the head.
   * In-flight reads are cached as promises so concurrent files share one read.
   */
  const spines = new Map<string, Promise<SpineOutcome>>();

  function spineKey(owner: string, repo: string, number: number): string {
    return `${owner}/${repo}/${String(number)}`;
  }

  /** Read the pull detail and the three-dot compare it names; the uncached spine. */
  async function loadSpine(owner: string, repo: string, number: number, token: string, signal?: AbortSignal): Promise<SpineOutcome> {
    const detail = await readPull(owner, repo, number, token, signal);
    if (!detail.ok) return detail;
    const path = comparePath(owner, repo, detail.pull.base.sha, detail.pull.head.sha);
    if (path === undefined) return { ok: false, error: "bad-request" };
    const outcome = await read(path, token, signal);
    if (!outcome.ok) return outcome;
    const compare = projectCompare(outcome.body);
    if (compare === undefined) return { ok: false, error: "upstream" };
    const rawFiles = new Map<string, Record<string, unknown>>();
    const record = asRecord(outcome.body);
    if (Array.isArray(record?.files)) {
      for (const entry of record.files) {
        const fileRecord = asRecord(entry);
        const filename = stringOf(fileRecord?.filename);
        // First record wins, matching the find() the uncached per-file read used.
        if (fileRecord !== undefined && filename !== "" && !rawFiles.has(filename)) rawFiles.set(filename, fileRecord);
      }
    }
    return { ok: true, spine: { pull: detail.pull, compare, rawFiles } };
  }

  /**
   * The cached spine read. `refresh` drops the entry first, so the re-read
   * validates the head sha against the platform and re-pins the compare to it.
   * A failed read is dropped rather than kept, so a retry can succeed.
   */
  function readSpine(owner: string, repo: string, number: number, token: string, signal: AbortSignal | undefined, refresh: boolean): Promise<SpineOutcome> {
    const key = spineKey(owner, repo, number);
    if (refresh) spines.delete(key);
    const hit = spines.get(key);
    if (hit !== undefined) {
      spines.delete(key);
      spines.set(key, hit);
      return hit;
    }
    const request = loadSpine(owner, repo, number, token, signal);
    spines.set(key, request);
    while (spines.size > cacheMaxPrs) {
      const oldest = spines.keys().next().value;
      if (oldest === undefined) break;
      spines.delete(oldest);
    }
    void request.then(outcome => {
      if (!outcome.ok && spines.get(key) === request) spines.delete(key);
    });
    return request;
  }

  /**
   * One GET under the three budgets, with the 429 backoff.
   * @param path - a path from the contract's builders.
   * @param token - the PAT, host memory only.
   * @param signal - caller cancellation, when there is one.
   * @returns the parsed body or a wire code; never the URL or the token.
   */
  async function read(path: string, token: string, signal?: AbortSignal): Promise<ReadOutcome> {
    const url = giteeUrl(path, token);
    for (let attempt = 0; ; attempt += 1) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      const combined = signal === undefined ? controller.signal : AbortSignal.any([controller.signal, signal]);
      let response: Response;
      try {
        response = await fetchImpl(url, { method: "GET", signal: combined, headers: { accept: "application/json" } });
      } catch {
        // Our own deadline is a different fact from a network failure, and the
        // caller renders different copy for each.
        return { ok: false, error: controller.signal.aborted ? "timeout" : "upstream" };
      } finally {
        clearTimeout(timer);
      }

      if (response.status === 429) {
        if (attempt >= maxRetries) return { ok: false, error: "rate-limited" };
        const retryAfter = Number(response.headers.get("retry-after") ?? "");
        const delay = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : retryDelayMs * 2 ** attempt;
        await sleep(delay);
        continue;
      }
      if (response.status === 401 || response.status === 403) return { ok: false, error: "unauthorized" };
      if (response.status === 404) return { ok: false, error: "not-found" };
      if (!response.ok) return { ok: false, error: "upstream" };

      let text: string | undefined;
      try {
        text = await readBounded(response, maxBytes);
      } catch {
        // A connection dropped mid-body is an upstream failure; our own
        // deadline firing mid-body is still a timeout.
        return { ok: false, error: controller.signal.aborted ? "timeout" : "upstream" };
      }
      if (text === undefined) return { ok: false, error: "too-large" };
      try {
        return { ok: true, body: JSON.parse(text) as unknown };
      } catch {
        return { ok: false, error: "upstream" };
      }
    }
  }

  /** One pull's detail; shared by the detail route and the two compositions. */
  async function readPull(owner: string, repo: string, number: number, token: string, signal?: AbortSignal): Promise<PullDetailResult> {
    const path = pullPath(owner, repo, number);
    if (path === undefined) return { ok: false, error: "bad-request" };
    const outcome = await read(path, token, signal);
    if (!outcome.ok) return outcome;
    const summary = projectPull(outcome.body);
    if (summary === undefined) return { ok: false, error: "upstream" };
    const record = asRecord(outcome.body);
    const detail: PullDetail = { ...summary, body: stringOf(record?.body) };
    return { ok: true, pull: detail };
  }

  /** One contents read under the same budgets as every other read. */
  async function readContents(owner: string, repo: string, path: string, ref: string, token: string, signal?: AbortSignal): Promise<ContentsResult> {
    const built = contentsPath(owner, repo, path, ref);
    if (built === undefined) return { ok: false, error: "bad-request" };
    const outcome = await read(built, token, signal);
    if (!outcome.ok) return outcome;
    const decoded = contentsText(outcome.body);
    if (decoded === undefined) return { ok: false, error: "upstream" };
    return { ok: true, text: decoded.text, size: decoded.size };
  }

  /** The whole new side when it can be established; undefined is the hunk fallback. */
  async function readWholeFile(owner: string, repo: string, path: string, ref: string, token: string, signal?: AbortSignal): Promise<readonly string[] | undefined> {
    const contents = await readContents(owner, repo, path, ref, token, signal);
    if (!contents.ok || contents.text === undefined) return undefined;
    return wholeFileLines(contents.text);
  }

  return {
    async listPulls(owner, repo, state, token, signal) {
      const path = pullsPath(owner, repo, state);
      if (path === undefined) return { ok: false, error: "bad-request" };
      const outcome = await read(path, token, signal);
      if (!outcome.ok) return outcome;
      if (!Array.isArray(outcome.body)) return { ok: false, error: "upstream" };
      const pulls: PullSummary[] = [];
      for (const raw of outcome.body) {
        const pull = projectPull(raw);
        if (pull !== undefined) pulls.push(pull);
      }
      // Gitee sends no total; a full page is the only honest truncation signal.
      return { ok: true, pulls, truncated: outcome.body.length >= PER_PAGE };
    },

    getPull: readPull,

    contents: readContents,

    async listComments(owner, repo, number, token, signal) {
      const path = commentsPath(owner, repo, number);
      if (path === undefined) return { ok: false, error: "bad-request" };
      const outcome = await read(path, token, signal);
      if (!outcome.ok) return outcome;
      if (!Array.isArray(outcome.body)) return { ok: false, error: "upstream" };
      const comments: PrComment[] = [];
      for (const raw of outcome.body) {
        const comment = projectComment(raw);
        if (comment !== undefined) comments.push(comment);
      }
      return { ok: true, comments };
    },

    async listFiles(owner, repo, number, token, signal, refresh) {
      // The spine is cached per pull: the shas come from the pull itself, not
      // from branch names, so the range stays pinned to the commit the review
      // opened. The file list and every file's diff share this one read.
      const outcome = await readSpine(owner, repo, number, token, signal, refresh === true);
      if (!outcome.ok) return outcome;
      return { ok: true, ...outcome.spine.compare };
    },

    async fileDiff(owner, repo, number, path, token, signal, refresh) {
      const outcome = await readSpine(owner, repo, number, token, signal, refresh === true);
      if (!outcome.ok) return outcome;
      const { pull, rawFiles } = outcome.spine;
      const fileRecord = rawFiles.get(path);
      const file = projectCompareFile(fileRecord);
      // A path this pull does not change is a question the compare cannot
      // answer; the client renders it as a bad request, not an empty diff.
      if (file === undefined || fileRecord === undefined) return { ok: false, error: "bad-request" };

      const patch = typeof fileRecord.patch === "string" ? fileRecord.patch : "";
      // A deleted file has no new side: its whole text lives at the base.
      const ref = file.status === "removed" ? pull.base.sha : pull.head.sha;

      if (patch === "") {
        // No patch is the platform's binary signal. The size is the only fact
        // worth reporting; a contents read that fails leaves it unknown rather
        // than failing the whole diff.
        const contents = await readContents(owner, repo, path, ref, token, signal);
        return { ok: true, diff: { kind: "binary", path, bytes: contents.ok ? contents.size : null } };
      }

      if (file.status === "removed" || file.status === "added") {
        const contents = await readContents(owner, repo, path, ref, token, signal);
        if (!contents.ok) return contents;
        if (contents.text === undefined) return { ok: true, diff: { kind: "binary", path, bytes: contents.size } };
        const lines = wholeFileLines(contents.text);
        if (lines === undefined) return { ok: false, error: "too-large" };
        return { ok: true, diff: { kind: file.status === "removed" ? "deleted" : "added", path, lines } };
      }

      // A truncated patch has no whole file to read; spending the contents
      // request on it would buy nothing and cost quota.
      const full = file.truncated || overBudget(patch)
        ? undefined
        : await readWholeFile(owner, repo, path, ref, token, signal);
      return { ok: true, diff: assembleTextDiff(path, file, patch, full) };
    },
  };
}