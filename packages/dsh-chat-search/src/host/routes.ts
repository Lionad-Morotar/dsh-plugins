/**
 * The `/chat-search/api` route.
 *
 * Dispatch is split from transport, same as the workbench's other host halves:
 * `handleSearchRequest` is the wire contract as a pure function, so every status
 * code and body shape is testable without a live server, and the prefix
 * registration below is a thin adapter that reads a body, calls it and
 * serialises the answer.
 *
 * Two conventions, both inherited from `dsh-review-map`:
 *
 * A domain failure is a 200. "This session id is unknown" and "this session has
 * no searchable text" are states the client renders, and a 4xx would make it
 * treat them as broken requests. Only a malformed request is a 4xx, and only a
 * dependency that threw is a 500.
 *
 * Every path is same-origin relative. The GUI port changes on every host boot,
 * so nothing here may compose an absolute URL.
 */
import type { IncomingMessage, ServerResponse } from "node:http";

import {
  DEFAULT_MAX_HITS,
  MAX_HITS_CEILING,
  compilePattern,
  searchEvents,
  type ScanBudget,
  type SearchHit,
  type SearchMode,
  type StopReason,
} from "./search.ts";

/** Prefix the host registers; the suffix is dispatched inside the handler. */
export const ROUTE_PREFIX = "/chat-search/api";

/** Suffix of the one route this prefix serves. */
export const SEARCH_SUFFIX = "/search";

/** Structural slice of the webServer service. */
export interface WebServerFace {
  register(route: {
    readonly kind: "exact" | "prefix";
    readonly path: string;
    readonly handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void>;
  }): () => void;
}

/** Everything the route needs from the host-half assembly. */
export interface SearchRouteDeps {
  /**
   * Read one session's complete event log.
   *
   * Injected rather than imported so the route can be tested against a fake log
   * and so a host whose `sessionQuery` is a different backend still works: the
   * only contract relied on is "give me the events".
   * @param sessionId - the session to read.
   * @returns the raw event log.
   */
  readSessionEvents(sessionId: string): Promise<readonly unknown[]>;
  /** Budget overrides from the loader row; absent means the built-in defaults. */
  readonly budget?: ScanBudget;
  /** Clock for the wall-clock budget, injected so tests need no real waiting. */
  readonly now?: () => number;
  /** Override for the per-unit text ceiling; absent means the built-in default. */
  readonly maxUnitChars?: number;
}

/** One request, as the pure handler sees it. */
export interface SearchRouteRequest {
  readonly method: string;
  readonly url: string;
  readonly body: string | undefined;
}

/** One response, as the pure handler produces it. */
export interface SearchRouteResponse {
  readonly status: number;
  readonly body: unknown;
}

/** The successful body. */
export interface SearchResponseBody {
  readonly total: number;
  readonly truncated: boolean;
  readonly hits: SearchHit[];
  readonly scannedEvents: number;
  /** Characters of text actually searched. */
  readonly scannedChars: number;
  /**
   * Characters of text the session holds in total.
   *
   * Sent alongside `scannedChars` so the panel can state coverage ("searched
   * 8.2 of 29.4 MiB") instead of leaving a short count unexplained. Without it a
   * budgeted scan is indistinguishable from a session that simply has few hits.
   */
  readonly totalChars: number;
  /** Which bound cut the scan, or null when the whole log was searched. */
  readonly stopReason: StopReason | null;
  /** True when at least one message was longer than the per-unit ceiling. */
  readonly unitTruncated: boolean;
  readonly degraded: boolean;
}

/** A request-level failure. */
interface FailureBody {
  readonly error: string;
  readonly message?: string;
}

/**
 * Build a failure body.
 * @param error - the wire error code the client switches on.
 * @param message - detail for a log; the client renders its own copy from the code.
 * @param status - the HTTP status.
 * @returns the response.
 */
function fail(error: string, status = 400, message?: string): SearchRouteResponse {
  const body: FailureBody = message === undefined ? { error } : { error, message };
  return { status, body };
}

/** Read a string field, or undefined when it is absent or not a string. */
function stringField(record: Record<string, unknown>, key: string): string | undefined {
  const value = record[key];
  return typeof value === "string" ? value : undefined;
}

/** Read a boolean field, defaulting when absent or not a boolean. */
function booleanField(record: Record<string, unknown>, key: string, fallback: boolean): boolean {
  const value = record[key];
  return typeof value === "boolean" ? value : fallback;
}

/**
 * Read `maxHits`, clamped to the ceiling.
 *
 * A caller asking for more than {@link MAX_HITS_CEILING} gets the ceiling rather
 * than an error: the number is a preference about response size, not a statement
 * about what the request means, and refusing it would break a client over a
 * detail it cannot observe.
 * @param record - the parsed body.
 * @returns the effective cap.
 */
function maxHitsOf(record: Record<string, unknown>): number {
  const raw = record["maxHits"];
  if (typeof raw !== "number" || !Number.isFinite(raw) || raw <= 0) return DEFAULT_MAX_HITS;
  return Math.min(Math.trunc(raw), MAX_HITS_CEILING);
}

/**
 * Read `mode`, defaulting to literal.
 * @param record - the parsed body.
 * @returns the mode, or undefined when the value is present but not one this host serves.
 */
function modeOf(record: Record<string, unknown>): SearchMode | undefined {
  const raw = record["mode"];
  if (raw === undefined) return "literal";
  if (raw === "literal" || raw === "regex") return raw;
  return undefined;
}

/**
 * Answer one search request.
 *
 * @param deps - the injected session reader.
 * @param request - method, url and raw body.
 * @returns status plus the JSON-serialisable body.
 */
export async function handleSearchRequest(
  deps: SearchRouteDeps,
  request: SearchRouteRequest,
): Promise<SearchRouteResponse> {
  const method = request.method.toUpperCase();
  if (method !== "POST") return fail("method-not-allowed", 405);

  const path = new URL(request.url, "http://chat-search.local").pathname;
  if (path !== `${ROUTE_PREFIX}${SEARCH_SUFFIX}`) return fail("not-found", 404);

  let parsed: unknown;
  try {
    parsed = JSON.parse(request.body ?? "");
  } catch {
    return fail("invalid-json", 400, "request body is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return fail("invalid-json", 400, "request body must be a JSON object");
  }
  const record = parsed as Record<string, unknown>;

  const sessionId = stringField(record, "sessionId");
  if (sessionId === undefined || sessionId === "") return fail("missing-session-id");

  const pattern = stringField(record, "pattern");
  if (pattern === undefined || pattern.trim() === "") return fail("empty-pattern");

  const mode = modeOf(record);
  if (mode === undefined) return fail("invalid-mode", 400, "mode must be literal or regex");

  const compiled = compilePattern(
    pattern,
    mode,
    booleanField(record, "caseSensitive", false),
    booleanField(record, "wholeWord", false),
  );
  if ("error" in compiled) return fail(compiled.error, 400, compiled.message);

  let events: readonly unknown[];
  try {
    events = await deps.readSessionEvents(sessionId);
  } catch (error) {
    // An unreadable session is a state, not a broken request: the client shows
    // "this session could not be read" and keeps the panel usable.
    return {
      status: 200,
      body: {
        total: 0,
        truncated: false,
        hits: [],
        scannedEvents: 0,
        scannedChars: 0,
        totalChars: 0,
        stopReason: null,
        unitTruncated: false,
        degraded: true,
      } satisfies SearchResponseBody,
    };
  }

  const result = searchEvents(events, {
    regex: compiled.regex,
    maxHits: maxHitsOf(record),
    ...(deps.budget === undefined ? {} : { budget: deps.budget }),
    ...(deps.now === undefined ? {} : { now: deps.now }),
    ...(deps.maxUnitChars === undefined ? {} : { maxUnitChars: deps.maxUnitChars }),
  });
  return {
    status: 200,
    body: {
      total: result.total,
      truncated: result.truncated,
      hits: result.hits,
      scannedEvents: result.scannedEvents,
      scannedChars: result.scannedChars,
      totalChars: result.totalChars,
      stopReason: result.stopReason,
      unitTruncated: result.unitTruncated,
      degraded: false,
    } satisfies SearchResponseBody,
  };
}

/**
 * Read a request body as text.
 * @param req - the incoming request.
 * @returns the body, empty string when there is none.
 */
async function readBody(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : (chunk as Buffer));
  }
  return Buffer.concat(chunks).toString("utf8");
}

/**
 * Register the prefix route on one web server.
 *
 * `no-store` because every answer is a live scan of a session log that is still
 * being appended to; a cached hit list would point the client at offsets that no
 * longer exist.
 * @param webServer - the host's web server service.
 * @param deps - the injected session reader.
 * @returns the disposer that removes the route.
 */
export function registerSearchRoutes(webServer: WebServerFace, deps: SearchRouteDeps): () => void {
  return webServer.register({
    kind: "prefix",
    path: ROUTE_PREFIX,
    handler: async (req, res) => {
      const response = await handleSearchRequest(deps, {
        method: req.method ?? "GET",
        url: req.url ?? "/",
        body: await readBody(req),
      });
      const text = JSON.stringify(response.body);
      res.writeHead(response.status, {
        "content-type": "application/json; charset=utf-8",
        "content-length": Buffer.byteLength(text),
        "cache-control": "no-store",
      });
      res.end(text);
    },
  });
}
