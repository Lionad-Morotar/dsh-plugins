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
  giteeUrl,
  pullPath,
  pullsPath,
} from "./contract.ts";
import type {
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
}

/** The two reads this slice serves. */
export interface GiteeClient {
  listPulls(owner: string, repo: string, state: PullState, token: string, signal?: AbortSignal): Promise<PullListResult>;
  getPull(owner: string, repo: string, number: number, token: string, signal?: AbortSignal): Promise<PullDetailResult>;
}

/** One upstream read's outcome: a parsed body or a wire code. */
type ReadOutcome = { readonly ok: true; readonly body: unknown } | { readonly ok: false; readonly error: "unauthorized" | "not-found" | "rate-limited" | "too-large" | "timeout" | "upstream" };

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
 * @returns the two reads.
 */
export function createGiteeClient(options: GiteeClientOptions = {}): GiteeClient {
  const fetchImpl = options.fetchImpl ?? fetch;
  const timeoutMs = options.timeoutMs ?? TIMEOUT_MS;
  const maxBytes = options.maxBytes ?? MAX_BYTES;
  const retryDelayMs = options.retryDelayMs ?? RETRY_DELAY_MS;
  const maxRetries = options.maxRetries ?? MAX_RETRIES;
  const sleep = options.sleep ?? defaultSleep;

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

    async getPull(owner, repo, number, token, signal) {
      const path = pullPath(owner, repo, number);
      if (path === undefined) return { ok: false, error: "bad-request" };
      const outcome = await read(path, token, signal);
      if (!outcome.ok) return outcome;
      const summary = projectPull(outcome.body);
      if (summary === undefined) return { ok: false, error: "upstream" };
      const record = asRecord(outcome.body);
      const detail: PullDetail = { ...summary, body: stringOf(record?.body) };
      return { ok: true, pull: detail };
    },
  };
}