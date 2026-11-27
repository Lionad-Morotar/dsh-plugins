/**
 * The `/pg-console/api` routes.
 *
 * Dispatch is a pure function over (deps, request) so every status code, every
 * envelope and every cascade count is testable without a live server; the
 * registration below is a thin adapter that only reads the body and writes JSON.
 * That split is the same one `dsh-testboard` uses, and it exists because the
 * wire contract is the product here: a regression in an error shape is a
 * regression the reader sees.
 *
 * Status semantics (ticket 11):
 * - 200 with `{ok:true,...}` or `{ok:false,error:{kind:"pg"|"gateway",...}}` —
 *   a database or gateway answer, including rejections. The client decides by
 *   the envelope, not by the status.
 * - 400/404/405/413 with `{error:{kind:"protocol",message}}` — the request
 *   itself was wrong. The client decides by the status.
 */
import type { IncomingMessage, ServerResponse } from "node:http";

import type {
  BindingOverrideRequest,
  BindingSetRequest,
  CancelRequest,
  CancelResponse,
  CellRequest,
  CellResponse,
  CursorPageRequest,
  CursorPageResponse,
  DdlKind,
  DomainErrorResponse,
  EntrySaveRequest,
  EnvCandidateWire,
  EnvCandidatesRequest,
  ExecuteFailure,
  ExecuteOptions,

  ExecuteRequest,
  ExecuteResponse,
  ExecutionSource,
  ExplainOptions,
  ExplainRequest,
  HistoryQuery,
  IdRequest,
  InstanceSaveRequest,
  ProtocolErrorResponse,
  ReleaseRequest,
  ReleaseResponse,
  SslMode,
  SchemaDomain,
  SchemaScope,
} from "../shared.ts";
import { EXPLAIN_OPTION_NAMES, PERF_MAX_LIMIT, PERF_SORT_COLUMNS } from "../shared.ts";
import type { HistoryService } from "./history.ts";
import type { IntrospectService } from "./introspect.ts";
import type { PerfService } from "./perf.ts";
import { isPerfSortColumn } from "./perf.ts";
import { ROUTE_PREFIX } from "../shared.ts";
import { EnvError, type ResolvedEnv } from "./env.ts";
import type { RegistryService } from "./registry.ts";
import type { SessionService } from "./session-service.ts";
import type { ProbeOptions as PgProbeOptions } from "./pg.ts";
import { readWriteRequest, type WriteService } from "./write.ts";

/** Structural slice of the webServer service. */
export interface WebServerFace {
  register(route: {
    readonly kind: "exact" | "prefix";
    readonly path: string;
    readonly handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void>;
  }): () => void;
}

/** One request, as the pure handler sees it. */
export interface RouteRequest {
  readonly method: string;
  readonly url: string;
  readonly body?: unknown;
}

/** One response, as the pure handler produces it. */
export interface RouteResponse {
  readonly status: number;
  readonly body: unknown;
}

/** Cap for one request body; the largest body this surface accepts is an instance. */
export const MAX_BODY_BYTES = 1024 * 1024;

/** What the routes need from the host-half assembly. */
export interface PgConsoleRouteDeps {
  readonly registry: RegistryService;
  /** Read an env file into masked candidates. */
  readonly envCandidates: (file: string) => Promise<readonly EnvCandidateWire[]>;
  /** Resolve one env reference to connection fields. */
  readonly resolveEnv: (file: string, key: string) => Promise<ResolvedEnv>;
  /** One-shot server probe. */
  readonly probe: (
    target: ConnTarget,
    database: string | undefined,
    options: PgProbeOptions,
  ) => Promise<{ readonly ok: boolean; readonly body: unknown }>;
  /** Non-template database listing. */
  readonly listDatabases: (target: ConnTarget, options: PgProbeOptions) => Promise<{ readonly ok: boolean; readonly body: unknown }>;
  /** Schema introspection and the DDL preview. */
  readonly introspect: IntrospectService;

  /** Query statistics, EXPLAIN and the status card (C group's last three). */
  readonly perf: PerfService;

  /** SQL session and session defaults (E group). */
  readonly session: SessionService;

  /** Query history (F group): read, delete one, clear one entry. */
  readonly history: HistoryService;

  /** Run one SQL submission (D group). */
  readonly execute: (
    request: ExecuteRequest,
  ) => Promise<{ readonly ok: boolean; readonly body: ExecuteResponse | ExecuteFailure | DomainErrorResponse }>;
  /** Take the next page of one retained server-side cursor (D group). */
  readonly fetch: (request: CursorPageRequest) => Promise<{ readonly ok: boolean; readonly body: CursorPageResponse | DomainErrorResponse }>;
  /** Read one retained cell by position (D group). */
  readonly cell: (request: CellRequest) => Promise<{ readonly ok: boolean; readonly body: CellResponse | DomainErrorResponse }>;
  /** Ask the server to cancel one running execution (D group). */
  readonly cancel: (request: CancelRequest) => Promise<CancelResponse>;
  /** Drop one execution's cursor and retained values (D group). */
  readonly release: (request: ReleaseRequest) => Promise<ReleaseResponse>;
  /** Whether an execution id is already registered; a duplicate is a 400. */
  readonly executionExists: (executionId: string) => boolean;
  /** The write path (G group) and the metadata its review panel reads. */
  readonly write: WriteService;
  /** The package version reported by `GET health`. */
  readonly version: string;
}

/** The fields a connection dials with (re-exported for the deps signature). */
export interface ConnTarget {
  readonly host: string;
  readonly port: number;
  readonly user: string;
  readonly password: string;
  readonly database: string;
  readonly ssl: SslMode;
}

function protocol(status: number, message: string): RouteResponse {
  return { status, body: { error: { kind: "protocol", message } } satisfies ProtocolErrorResponse };
}

function domain(body: DomainErrorResponse): RouteResponse {
  return { status: 200, body };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nonEmptyString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

function optionalString(value: unknown): string | undefined | null {
  if (value === undefined || value === null) return undefined;
  return typeof value === "string" ? value : null;
}

function portOf(value: unknown): number | undefined | null {
  if (value === undefined) return undefined;
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 65535) return null;
  return value;
}

function sslOf(value: unknown): SslMode | undefined | null {
  if (value === undefined) return undefined;
  return value === "disable" || value === "prefer" || value === "require" ? value : null;
}

type CredentialInput =
  | { readonly kind: "inline"; readonly password: string }
  | { readonly kind: "env"; readonly file: string; readonly key?: string };

function credentialOf(value: unknown): CredentialInput | undefined | null {
  if (value === undefined || value === null) return undefined;
  if (!isRecord(value)) return null;
  if (value.kind === "inline") {
    if (typeof value.password !== "string") return null;
    return { kind: "inline", password: value.password };
  }
  if (value.kind === "env") {
    const file = nonEmptyString(value.file);
    if (file === undefined || !file.startsWith("/")) return null;
    const key = optionalString(value.key);
    if (key === null) return null;
    return { kind: "env", file, ...(key === undefined || key === "" ? {} : { key }) };
  }
  return null;
}

/** Parse one instance-save body, or explain what was wrong with it. */
export function readInstanceSave(body: unknown): InstanceSaveRequest | string {
  if (!isRecord(body)) return "body must be an object";
  const id = optionalString(body.id);
  if (id === null) return "id must be a string";
  const label = nonEmptyString(body.label);
  if (label === undefined) return "label is required";
  const host = nonEmptyString(body.host);
  if (host === undefined) return "host is required";
  const user = nonEmptyString(body.user);
  if (user === undefined) return "user is required";
  const port = portOf(body.port);
  if (port === null) return "port must be an integer between 1 and 65535";
  const ssl = sslOf(body.ssl);
  if (ssl === null) return "ssl must be disable, prefer or require";
  const credential = credentialOf(body.credential);
  if (credential === null) return "credential must be {kind:'inline',password} or {kind:'env',file,key?}";
  return {
    ...(id === undefined || id === "" ? {} : { id }),
    label,
    host,
    ...(port === undefined ? {} : { port }),
    user,
    ...(credential === undefined ? {} : { credential }),
    ...(ssl === undefined ? {} : { ssl }),
  };
}

/** Parse one entry-save body. */
export function readEntrySave(body: unknown): EntrySaveRequest | string {
  if (!isRecord(body)) return "body must be an object";
  const id = optionalString(body.id);
  if (id === null) return "id must be a string";
  const instanceId = nonEmptyString(body.instanceId);
  if (instanceId === undefined) return "instanceId is required";
  const database = nonEmptyString(body.database);
  if (database === undefined) return "database is required";
  const label = optionalString(body.label);
  if (label === null) return "label must be a string";
  const searchPath = optionalString(body.searchPath);
  if (searchPath === null) return "searchPath must be a string";
  const readOnly = body.readOnly;
  if (readOnly !== undefined && typeof readOnly !== "boolean") return "readOnly must be a boolean";
  return {
    ...(id === undefined || id === "" ? {} : { id }),
    instanceId,
    database,
    ...(label === undefined || label === "" ? {} : { label }),
    ...(readOnly === undefined ? {} : { readOnly }),
    ...(searchPath === undefined || searchPath === "" ? {} : { searchPath }),
  };
}

/** Read the `sessionId` query parameter. */
function sessionIdOf(url: URL): string | undefined {
  return nonEmptyString(url.searchParams.get("sessionId"));
}

/**
 * Read a positive-integer query parameter.
 *
 * A present-but-malformed value is the client's request being wrong (null),
 * which the route answers 400; an absent one is undefined and the service's
 * default applies. `Number("1e3")` would accept forms the contract does not, so
 * the digits are checked before the conversion.
 */
function positiveIntParam(url: URL, name: string): number | undefined | null {
  const raw = url.searchParams.get(name);
  if (raw === null || raw === "") return undefined;
  if (!/^[0-9]+$/u.test(raw)) return null;
  const value = Number(raw);
  if (!Number.isInteger(value) || value <= 0) return null;
  return value;
}

const EXECUTION_SOURCES: readonly ExecutionSource[] = ["repl", "editor", "data-read"];

function positiveIntOf(value: unknown): number | undefined | null {
  if (value === undefined) return undefined;
  if (typeof value !== "number" || !Number.isInteger(value) || value <= 0) return null;
  return value;
}

function optionsOf(value: unknown): ExecuteOptions | undefined | null {
  if (value === undefined || value === null) return undefined;
  if (!isRecord(value)) return null;
  const rowLimit = positiveIntOf(value.rowLimit);
  if (rowLimit === null) return null;
  const cellByteLimit = positiveIntOf(value.cellByteLimit);
  if (cellByteLimit === null) return null;
  const statementTimeoutMs = positiveIntOf(value.statementTimeoutMs);
  if (statementTimeoutMs === null) return null;
  const lockTimeoutMs = positiveIntOf(value.lockTimeoutMs);
  if (lockTimeoutMs === null) return null;
  return {
    ...(rowLimit === undefined ? {} : { rowLimit }),
    ...(cellByteLimit === undefined ? {} : { cellByteLimit }),
    ...(statementTimeoutMs === undefined ? {} : { statementTimeoutMs }),
    ...(lockTimeoutMs === undefined ? {} : { lockTimeoutMs }),
  };
}

/** Parse one execute body, or explain what was wrong with it. */
export function readExecute(body: unknown): ExecuteRequest | string {
  if (!isRecord(body)) return "body must be an object";
  const entryId = nonEmptyString(body.entryId);
  if (entryId === undefined) return "entryId is required";
  const sessionId = nonEmptyString(body.sessionId);
  if (sessionId === undefined) return "sessionId is required";
  const executionId = nonEmptyString(body.executionId);
  if (executionId === undefined) return "executionId is required";
  const sql = nonEmptyString(body.sql);
  if (sql === undefined) return "sql is required";
  const source = body.source;
  if (typeof source !== "string" || !EXECUTION_SOURCES.includes(source as ExecutionSource)) {
    return "source must be repl, editor or data-read";
  }
  const params = body.params;
  if (params !== undefined && !Array.isArray(params)) return "params must be an array";
  const sqlSessionId = optionalString(body.sqlSessionId);
  if (sqlSessionId === null) return "sqlSessionId must be a string";
  const options = optionsOf(body.options);
  if (options === null) return "options must carry positive integers";
  return {
    entryId,
    sessionId,
    executionId,
    sql,
    source: source as ExecutionSource,
    ...(params === undefined ? {} : { params: params as readonly unknown[] }),
    ...(sqlSessionId === undefined || sqlSessionId === "" ? {} : { sqlSessionId }),
    ...(options === undefined ? {} : { options }),
  };
}

/**
 * Parse one explain body.
 *
 * Shape problems are protocol errors (400); a well-formed request whose option
 * combination the server cannot honour is a semantic refusal the service
 * answers 200 with `invalid-explain-options`, because the reader asked for
 * something the product refuses rather than sending a broken request.
 */
export function readExplain(body: unknown): ExplainRequest | string {
  if (!isRecord(body)) return "body must be an object";
  const entryId = nonEmptyString(body.entryId);
  if (entryId === undefined) return "entryId is required";
  const sessionId = optionalString(body.sessionId);
  if (sessionId === null) return "sessionId must be a string";
  const executionId = nonEmptyString(body.executionId);
  if (executionId === undefined) return "executionId is required";
  const sql = nonEmptyString(body.sql);
  if (sql === undefined) return "sql is required";
  if (body.source !== "perf") return "source must be perf";
  const analyze = body.analyze;
  if (analyze !== undefined && typeof analyze !== "boolean") return "analyze must be a boolean";
  const params = body.params;
  if (params !== undefined && !Array.isArray(params)) return "params must be an array";
  if (body.options !== undefined && !isRecord(body.options)) return "options must be an object";
  const options: Record<string, boolean> = {};
  if (isRecord(body.options)) {
    for (const [name, value] of Object.entries(body.options)) {
      if (!(EXPLAIN_OPTION_NAMES as readonly string[]).includes(name)) return `unknown explain option ${name}`;
      if (typeof value !== "boolean") return `options.${name} must be a boolean`;
      options[name] = value;
    }
  }
  return {
    entryId,
    executionId,
    sql,
    source: "perf",
    ...(sessionId === undefined || sessionId === "" ? {} : { sessionId }),
    ...(analyze === undefined ? {} : { analyze }),
    ...(params === undefined ? {} : { params: params as readonly unknown[] }),
    ...(Object.keys(options).length === 0 ? {} : { options: options as ExplainOptions }),
  };
}

/** Parse one cell body. */
export function readCell(body: unknown): CellRequest | string {
  if (!isRecord(body)) return "body must be an object";
  const executionId = nonEmptyString(body.executionId);
  if (executionId === undefined) return "executionId is required";
  const row = body.row;
  const column = body.column;
  if (typeof row !== "number" || !Number.isInteger(row) || row < 0) return "row must be a non-negative integer";
  if (typeof column !== "number" || !Number.isInteger(column) || column < 0) return "column must be a non-negative integer";
  const result = body.result;
  if (result !== undefined && (typeof result !== "number" || !Number.isInteger(result) || result < 0)) {
    return "result must be a non-negative integer";
  }
  return { executionId, row, column, ...(result === undefined ? {} : { result }) };
}

/** The executionId every lifecycle body carries. */
function executionIdOf(body: unknown): string | undefined {
  return isRecord(body) ? nonEmptyString(body.executionId) : undefined;
}

/**
 * Read one session-default map.
 *
 * Shape failures are protocol errors (400); a well-formed map with a name
 * outside the whitelist is a semantic refusal the service answers 200 with
 * `invalid-guc`, because the reader asked for something the product refuses
 * rather than sending a broken request.
 * @param value - the body's `gucs` field.
 * @returns the map, or a message naming the shape problem.
 */
export function readGucMap(value: unknown): Record<string, string> | string {
  if (value === undefined) return {};
  if (!isRecord(value)) return "gucs must be an object of string values";
  const gucs: Record<string, string> = {};
  for (const [name, entry] of Object.entries(value)) {
    if (typeof entry !== "string") return `gucs.${name} must be a string`;
    gucs[name] = entry;
  }
  return gucs;
}

/** Convert an env failure into the gateway envelope. */
const SCHEMA_DOMAINS: readonly SchemaDomain[] = ["tree", "fk", "completion", "extensions"];

/** The eleven kinds `GET ddl` renders. */
const DDL_KINDS: readonly DdlKind[] = [
  "table",
  "view",
  "matview",
  "function",
  "procedure",
  "index",
  "constraint",
  "trigger",
  "sequence",
  "enum",
  "type",
];

function schemaDomainOf(value: string | null): SchemaDomain | null {
  return SCHEMA_DOMAINS.find(domain => domain === value) ?? null;
}

/** Absent scope is the default (`public`); an unknown value is a protocol error. */
function schemaScopeOf(value: string | null): SchemaScope | undefined | null {
  if (value === null || value === "") return undefined;
  return value === "public" || value === "all" ? value : null;
}

function ddlKindOf(value: string | null): DdlKind | null {
  return DDL_KINDS.find(kind => kind === value) ?? null;
}

/** Convert an env failure into the gateway envelope. */
function envFailure(error: EnvError): DomainErrorResponse {
  return { ok: false, error: { kind: "gateway", code: error.code, message: error.message, context: error.context } };
}

/**
 * Answer one request against the gateway's dependencies.
 * @param deps - the host-half assembly.
 * @param request - method, url and the already-parsed body.
 * @returns the status and body to send.
 */
export async function handleRequest(deps: PgConsoleRouteDeps, request: RouteRequest): Promise<RouteResponse> {
  const url = new URL(request.url, "http://pg-console.local");
  const suffix = url.pathname.slice(ROUTE_PREFIX.length).replace(/^\/+/u, "").replace(/\/+$/u, "");
  const method = request.method.toUpperCase();

  try {
    if (suffix === "health") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on health`);
      return { status: 200, body: { ok: true, version: deps.version } };
    }

    if (suffix === "registry") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on registry`);
      return { status: 200, body: await deps.registry.read() };
    }

    if (suffix === "instance/save") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on instance/save`);
      const input = readInstanceSave(request.body);
      if (typeof input === "string") return protocol(400, input);
      if (input.id === undefined && input.credential === undefined) return protocol(400, "a new instance needs a credential");
      return { status: 200, body: await deps.registry.saveInstance(input) };
    }

    if (suffix === "instance/delete") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on instance/delete`);
      const id = isRecord(request.body) ? nonEmptyString(request.body.id) : undefined;
      if (id === undefined) return protocol(400, "id is required");
      const body: IdRequest = { id };
      return { status: 200, body: await deps.registry.deleteInstance(body.id) };
    }

    if (suffix === "entry/save") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on entry/save`);
      const input = readEntrySave(request.body);
      if (typeof input === "string") return protocol(400, input);
      return { status: 200, body: await deps.registry.saveEntry(input) };
    }

    if (suffix === "entry/delete") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on entry/delete`);
      const id = isRecord(request.body) ? nonEmptyString(request.body.id) : undefined;
      if (id === undefined) return protocol(400, "id is required");
      return { status: 200, body: await deps.registry.deleteEntry(id) };
    }

    if (suffix === "binding/resolve") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on binding/resolve`);
      const sessionId = sessionIdOf(url);
      if (sessionId === undefined) return protocol(400, "sessionId query parameter is required");
      return { status: 200, body: await deps.registry.resolveBinding(sessionId) };
    }

    if (suffix === "binding/set") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on binding/set`);
      const body = request.body;
      if (!isRecord(body)) return protocol(400, "body must be an object");
      const sessionId = nonEmptyString(body.sessionId);
      const entryId = nonEmptyString(body.entryId);
      if (sessionId === undefined) return protocol(400, "sessionId is required");
      if (entryId === undefined) return protocol(400, "entryId is required");
      const input: BindingSetRequest = { sessionId, entryId };
      const answer = await deps.registry.setBinding(input.sessionId, input.entryId);
      if ("protocol" in answer) return protocol(400, answer.protocol);
      return { status: 200, body: answer };
    }

    if (suffix === "binding/override") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on binding/override`);
      const body = request.body;
      if (!isRecord(body)) return protocol(400, "body must be an object");
      const sessionId = nonEmptyString(body.sessionId);
      if (sessionId === undefined) return protocol(400, "sessionId is required");
      if (body.entryId !== null && nonEmptyString(body.entryId) === undefined) {
        return protocol(400, "entryId must be a string or null");
      }
      const input: BindingOverrideRequest = { sessionId, entryId: body.entryId === null ? null : nonEmptyString(body.entryId) ?? null };
      return { status: 200, body: await deps.registry.setOverride(input.sessionId, input.entryId) };
    }

    if (suffix === "env/candidates") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on env/candidates`);
      const body = request.body;
      const file = isRecord(body) ? nonEmptyString(body.file) : undefined;
      if (file === undefined) return protocol(400, "file is required");
      const input: EnvCandidatesRequest = { file };
      try {
        return { status: 200, body: { ok: true, candidates: await deps.envCandidates(input.file) } };
      } catch (error) {
        if (error instanceof EnvError) return domain(envFailure(error));
        throw error;
      }
    }

    if (suffix === "probe") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on probe`);
      return await handleProbe(deps, request.body);
    }

    if (suffix === "databases") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on databases`);
      const instanceId = nonEmptyString(url.searchParams.get("instanceId"));
      if (instanceId === undefined) return protocol(400, "instanceId query parameter is required");
      const instance = await deps.registry.instanceRecord(instanceId);
      if (instance === undefined) {
        return domain({ ok: false, error: { kind: "gateway", code: "instance-not-found", message: `no instance ${instanceId}` } });
      }
      const target = await deps.registry.connectionTarget(instance);
      if ("ok" in target) return domain(target);
      return { status: 200, body: (await deps.listDatabases(target, {})).body };
    }

    if (suffix === "status") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on status`);
      const entryId = nonEmptyString(url.searchParams.get("entryId"));
      if (entryId === undefined) return protocol(400, "entryId query parameter is required");
      return { status: 200, body: await deps.perf.status(entryId) };
    }

    if (suffix === "perf-stats") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on perf-stats`);
      const entryId = nonEmptyString(url.searchParams.get("entryId"));
      if (entryId === undefined) return protocol(400, "entryId query parameter is required");
      const sortParam = url.searchParams.get("sort");
      if (sortParam !== null && sortParam !== "" && !isPerfSortColumn(sortParam)) {
        return protocol(400, `sort must be one of ${PERF_SORT_COLUMNS.join(", ")}`);
      }
      const orderParam = url.searchParams.get("order");
      if (orderParam !== null && orderParam !== "" && orderParam !== "asc" && orderParam !== "desc") {
        return protocol(400, "order must be asc or desc");
      }
      const limitParam = url.searchParams.get("limit");
      let limit: number | undefined;
      if (limitParam !== null && limitParam !== "") {
        const parsed = Number(limitParam);
        if (!Number.isInteger(parsed) || parsed < 1 || parsed > PERF_MAX_LIMIT) {
          return protocol(400, `limit must be an integer between 1 and ${String(PERF_MAX_LIMIT)}`);
        }
        limit = parsed;
      }
      return {
        status: 200,
        body: await deps.perf.perfStats({
          entryId,
          ...(sortParam === null || sortParam === "" ? {} : { sort: sortParam }),
          ...(orderParam === null || orderParam === "" ? {} : { order: orderParam }),
          ...(limit === undefined ? {} : { limit }),
        }),
      };
    }

    if (suffix === "explain") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on explain`);
      const input = readExplain(request.body);
      if (typeof input === "string") return protocol(400, input);
      // The id is the client's handle on a running explain; reusing one would
      // make the cancel ledger ambiguous (ticket 11: protocol error).
      if (deps.executionExists(input.executionId)) {
        return protocol(400, `executionId ${input.executionId} is already registered`);
      }
      return { status: 200, body: await deps.perf.explain(input) };
    }

    if (suffix === "execute") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on execute`);
      const input = readExecute(request.body);
      if (typeof input === "string") return protocol(400, input);
      // The id is the client's handle on a running/retained execution; reusing
      // one would silently orphan the old record (ticket 11: protocol error).
      if (deps.executionExists(input.executionId)) {
        return protocol(400, `executionId ${input.executionId} is already registered`);
      }
      // Domain answers — including a database error — are HTTP 200 (ticket 11);
      // the envelope, not the status, tells the client what happened.
      const answer = await deps.execute(input);
      return { status: 200, body: answer.body };
    }

    if (suffix === "fetch") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on fetch`);
      const executionId = executionIdOf(request.body);
      if (executionId === undefined) return protocol(400, "executionId is required");
      const answer = await deps.fetch({ executionId });
      return { status: 200, body: answer.body };
    }

    if (suffix === "cell") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on cell`);
      const input = readCell(request.body);
      if (typeof input === "string") return protocol(400, input);
      const answer = await deps.cell(input);
      return { status: 200, body: answer.body };
    }

    if (suffix === "cancel") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on cancel`);
      const executionId = executionIdOf(request.body);
      if (executionId === undefined) return protocol(400, "executionId is required");
      return { status: 200, body: await deps.cancel({ executionId }) };
    }

    if (suffix === "release") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on release`);
      const executionId = executionIdOf(request.body);
      if (executionId === undefined) return protocol(400, "executionId is required");
      return { status: 200, body: await deps.release({ executionId }) };
    }

    if (suffix === "sql-session/open") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on sql-session/open`);
      if (!isRecord(request.body)) return protocol(400, "body must be an object");
      const entryId = nonEmptyString(request.body.entryId);
      const sessionId = nonEmptyString(request.body.sessionId);
      if (entryId === undefined) return protocol(400, "entryId is required");
      if (sessionId === undefined) return protocol(400, "sessionId is required");
      return { status: 200, body: await deps.session.open({ entryId, sessionId }) };
    }

    if (suffix === "sql-session") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on sql-session`);
      const sqlSessionId = nonEmptyString(url.searchParams.get("sqlSessionId"));
      if (sqlSessionId === undefined) return protocol(400, "sqlSessionId query parameter is required");
      return { status: 200, body: await deps.session.get(sqlSessionId) };
    }

    if (suffix === "sql-session/close") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on sql-session/close`);
      const sqlSessionId = isRecord(request.body) ? nonEmptyString(request.body.sqlSessionId) : undefined;
      if (sqlSessionId === undefined) return protocol(400, "sqlSessionId is required");
      return { status: 200, body: await deps.session.close(sqlSessionId) };
    }

    if (suffix === "session-config") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on session-config`);
      const entryId = nonEmptyString(url.searchParams.get("entryId"));
      if (entryId === undefined) return protocol(400, "entryId query parameter is required");
      return { status: 200, body: await deps.session.readConfig(entryId) };
    }

    if (suffix === "session-config/save") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on session-config/save`);
      if (!isRecord(request.body)) return protocol(400, "body must be an object");
      const entryId = nonEmptyString(request.body.entryId);
      if (entryId === undefined) return protocol(400, "entryId is required");
      const gucs = readGucMap(request.body.gucs);
      if (typeof gucs === "string") return protocol(400, gucs);
      return { status: 200, body: await deps.session.saveConfig(entryId, gucs) };
    }

    if (suffix === "history") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on history`);
      const entryId = nonEmptyString(url.searchParams.get("entryId"));
      if (entryId === undefined) return protocol(400, "entryId query parameter is required");
      const limit = positiveIntParam(url, "limit");
      if (limit === null) return protocol(400, "limit must be a positive integer");
      // `before` is an opaque id, so an empty string means "no cursor" rather
      // than an id that cannot match.
      const before = nonEmptyString(url.searchParams.get("before"));
      const query: HistoryQuery = {
        entryId,
        ...(limit === undefined ? {} : { limit }),
        ...(before === undefined ? {} : { before }),
      };
      return { status: 200, body: await deps.history.read(query) };
    }

    if (suffix === "history/delete") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on history/delete`);
      const body = request.body;
      if (!isRecord(body)) return protocol(400, "body must be an object");
      const entryId = nonEmptyString(body.entryId);
      const id = nonEmptyString(body.id);
      if (entryId === undefined) return protocol(400, "entryId is required");
      if (id === undefined) return protocol(400, "id is required");
      return { status: 200, body: await deps.history.delete({ entryId, id }) };
    }

    if (suffix === "history/clear") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on history/clear`);
      const entryId = isRecord(request.body) ? nonEmptyString(request.body.entryId) : undefined;
      if (entryId === undefined) return protocol(400, "entryId is required");
      return { status: 200, body: await deps.history.clear(entryId) };
    }

    if (suffix === "schema") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on schema`);
      const entryId = nonEmptyString(url.searchParams.get("entryId"));
      if (entryId === undefined) return protocol(400, "entryId query parameter is required");
      const domain = schemaDomainOf(url.searchParams.get("domain"));
      if (domain === null) return protocol(400, `domain must be one of ${SCHEMA_DOMAINS.join(", ")}`);
      const scope = schemaScopeOf(url.searchParams.get("scope"));
      if (scope === null) return protocol(400, "scope must be public or all");
      const knownVersion = nonEmptyString(url.searchParams.get("knownVersion"));
      return {
        status: 200,
        body: await deps.introspect.schema({
          entryId,
          domain,
          scope: scope ?? "public",
          ...(knownVersion === undefined ? {} : { knownVersion }),
        }),
      };
    }

    if (suffix === "ddl") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on ddl`);
      const entryId = nonEmptyString(url.searchParams.get("entryId"));
      if (entryId === undefined) return protocol(400, "entryId query parameter is required");
      const kind = ddlKindOf(url.searchParams.get("kind"));
      if (kind === null) return protocol(400, `kind must be one of ${DDL_KINDS.join(", ")}`);
      const schema = nonEmptyString(url.searchParams.get("schema"));
      if (schema === undefined) return protocol(400, "schema query parameter is required");
      const name = nonEmptyString(url.searchParams.get("name"));
      if (name === undefined) return protocol(400, "name query parameter is required");
      const oid = nonEmptyString(url.searchParams.get("oid"));
      const table = nonEmptyString(url.searchParams.get("table"));
      // `args` keeps the empty string: a zero-argument function's identity
      // signature is "", and dropping it would turn a precise request into an
      // ambiguous one.
      const argsParam = url.searchParams.get("args");
      const args = argsParam === null ? undefined : argsParam;
      return {
        status: 200,
        body: await deps.introspect.ddl({
          entryId,
          kind,
          schema,
          name,
          ...(oid === undefined ? {} : { oid }),
          ...(args === undefined ? {} : { args }),
          ...(table === undefined ? {} : { table }),
        }),
      };
    }

    if (suffix === "write-catalog") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on write-catalog`);
      const entryId = nonEmptyString(url.searchParams.get("entryId"));
      if (entryId === undefined) return protocol(400, "entryId query parameter is required");
      const schema = nonEmptyString(url.searchParams.get("schema"));
      if (schema === undefined) return protocol(400, "schema query parameter is required");
      const table = nonEmptyString(url.searchParams.get("table"));
      if (table === undefined) return protocol(400, "table query parameter is required");
      return { status: 200, body: await deps.write.catalog({ entryId, schema, table }) };
    }

    if (suffix === "write") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on write`);
      const input = readWriteRequest(request.body);
      if (typeof input === "string") return protocol(400, input);
      if (deps.executionExists(input.executionId)) {
        return protocol(400, `executionId ${input.executionId} is already registered`);
      }
      const answer = await deps.write.write(input);
      return { status: 200, body: answer.body };
    }

    return protocol(404, `no pg-console route for ${method} ${url.pathname}`);
  } catch (error) {
    // A dependency that threw is a host bug, not a client error; answering 500
    // keeps it out of the unhandled path while naming the failure.
    return protocol(500, error instanceof Error ? error.message : String(error));
  }
}

/** Resolve an unsaved instance shape into the fields a probe dials with. */
async function inlineTarget(
  deps: PgConsoleRouteDeps,
  instance: Record<string, unknown>,
  database: string | undefined,
): Promise<ConnTarget | DomainErrorResponse> {
  const host = nonEmptyString(instance.host);
  const user = nonEmptyString(instance.user);
  if (host === undefined || user === undefined) return { ok: false, error: { kind: "gateway", code: "connect-failed", message: "host and user are required" } };
  const port = portOf(instance.port);
  const ssl = sslOf(instance.ssl) ?? "prefer";
  const credential = credentialOf(instance.credential);
  if (credential === undefined || credential === null) {
    return { ok: false, error: { kind: "gateway", code: "connect-failed", message: "credential is required" } };
  }
  if (credential.kind === "inline") {
    return { host, port: port ?? 5432, user, password: credential.password, database: database ?? "", ssl };
  }
  try {
    const resolved = await deps.resolveEnv(credential.file, credential.key ?? "DATABASE_URL");
    return { host, port: port ?? 5432, user, password: resolved.password, database: database ?? resolved.database, ssl };
  } catch (error) {
    if (error instanceof EnvError) return envFailure(error);
    throw error;
  }
}

/** `POST probe`, in both the saved-instance and unsaved-instance forms. */
async function handleProbe(deps: PgConsoleRouteDeps, body: unknown): Promise<RouteResponse> {
  if (!isRecord(body)) return protocol(400, "body must be an object");
  const database = optionalString(body.database);
  if (database === null) return protocol(400, "database must be a string");
  const timeout = isRecord(body.options) ? body.options.connectTimeoutMs : undefined;
  if (timeout !== undefined && (typeof timeout !== "number" || timeout <= 0)) {
    return protocol(400, "options.connectTimeoutMs must be a positive number");
  }
  const options: PgProbeOptions = timeout === undefined ? {} : { connectTimeoutMs: timeout };

  const instanceId = nonEmptyString(body.instanceId);
  if (instanceId !== undefined) {
    const record = await deps.registry.instanceRecord(instanceId);
    if (record === undefined) {
      return domain({ ok: false, error: { kind: "gateway", code: "instance-not-found", message: `no instance ${instanceId}` } });
    }
    const target = await deps.registry.connectionTarget(record, database === "" ? undefined : database);
    if ("ok" in target) return domain(target);
    const answer = await deps.probe(target, database === "" ? undefined : database, options);
    return { status: 200, body: answer.body };
  }

  if (!isRecord(body.instance)) return protocol(400, "instanceId or instance is required");
  const target = await inlineTarget(deps, body.instance, database === "" ? undefined : database);
  if ("ok" in target) return domain(target);
  const answer = await deps.probe(target, database === "" ? undefined : database, options);
  return { status: 200, body: answer.body };
}

/**
 * Register `/pg-console/api` on one web server.
 * @param webServer - the server to mount on.
 * @param deps - the host-half assembly.
 * @returns the disposer that unregisters the prefix.
 */
export function registerPgConsoleRoutes(webServer: WebServerFace, deps: PgConsoleRouteDeps): () => void {
  return webServer.register({
    kind: "prefix",
    path: ROUTE_PREFIX,
    handler: async (req, res) => {
      let body: unknown;
      try {
        body = await readJsonBody(req);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        // Too large is a size refusal (413); anything else is malformed JSON,
        // which is the client's request being wrong (400).
        sendJson(res, message.includes("too large") ? 413 : 400, { error: { kind: "protocol", message } });
        return;
      }
      const response = await handleRequest(deps, { method: req.method ?? "GET", url: req.url ?? "/", body });
      sendJson(res, response.status, response.body);
    },
  });
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(text),
    "cache-control": "no-store",
  });
  res.end(text);
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  if (req.method !== "POST") return undefined;
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk as string);
    size += buffer.byteLength;
    if (size > MAX_BODY_BYTES) throw new Error("request body too large");
    chunks.push(buffer);
  }
  if (chunks.length === 0) return {};
  const text = Buffer.concat(chunks).toString("utf8");
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new Error("request body is not JSON");
  }
}
