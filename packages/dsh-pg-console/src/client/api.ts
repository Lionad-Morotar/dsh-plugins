/**
 * The browser half of the `/pg-console/api` contract.
 *
 * Every call resolves to the body the host sent, including domain errors: a
 * rejected credential is an answer, not an exception, and the overview renders
 * it in place. Only protocol failures (a 4xx/5xx with no envelope, a body that
 * is not JSON) throw, because those mean the two halves disagree about the
 * contract and there is nothing on this side to render.
 *
 * `fetch` is a constructor argument so the component tests drive every state
 * without a server; the default is the page's fetch.
 */
import {
  ROUTE_PREFIX,
  type BindingOverrideResponse,
  type BindingResolveResponse,
  type BindingSetResponse,
  type CancelRequest,
  type CancelResponse,
  type CellRequest,
  type CellResponse,
  type CursorPageRequest,
  type CursorPageResponse,
  type DatabasesResponse,
  type DdlKind,
  type DdlResponse,
  type DomainErrorResponse,
  type EntryDeleteResponse,
  type EntrySaveRequest,
  type EntrySaveResponse,
  type EnvCandidatesResponse,
  type ExecuteFailure,
  type ExecuteRequest,
  type ExecuteResponse,
  type ExplainFailure,
  type ExplainRequest,
  type ExplainResponse,
  type HistoryClearResponse,
  type HistoryDeleteResponse,
  type HistoryResponse,
  type InstanceDeleteResponse,
  type InstanceSaveRequest,
  type InstanceSaveResponse,
  type PerfSortColumn,
  type PerfSortOrder,
  type PerfStatsResponse,
  type ProbeRequest,
  type ProbeResponse,
  type RegistryResponse,
  type ReleaseRequest,
  type ReleaseResponse,
  type SchemaDomain,
  type SchemaResponse,
  type SchemaScope,
  type SchemaUnchangedResponse,
  type SessionConfigResponse,
  type SessionConfigSaveResponse,
  type SqlSessionCloseResponse,
  type SqlSessionGetResponse,
  type SqlSessionOpenRequest,
  type SqlSessionOpenResponse,
  type WriteCatalogResponse,
  type WriteFailure,
  type WriteRequest,
  type WriteResponse,
} from "../shared.ts";

/** A protocol failure: the request never reached the contract. */
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/** One `GET schema` call. */
export interface SchemaApiQuery {
  readonly entryId: string;
  readonly domain: SchemaDomain;
  readonly scope: SchemaScope;
  readonly knownVersion?: string;
}

/** One `GET history` call; `before` is the previous page's last id. */
export interface HistoryApiQuery {
  readonly entryId: string;
  readonly limit?: number;
  readonly before?: string;
}

/** One `GET ddl` call. */
export interface DdlApiQuery {
  readonly entryId: string;
  readonly kind: DdlKind;
  readonly schema: string;
  readonly name: string;
  readonly oid?: string;
  readonly args?: string;
  readonly table?: string;
}

/** One `GET perf-stats` call. */
export interface PerfStatsApiQuery {
  readonly entryId: string;
  readonly sort?: PerfSortColumn;
  readonly order?: PerfSortOrder;
  readonly limit?: number;
}

/** Every call the console makes. */
export interface PgConsoleApi {
  registry(): Promise<RegistryResponse>;
  saveInstance(input: InstanceSaveRequest): Promise<InstanceSaveResponse | DomainErrorResponse>;
  deleteInstance(id: string): Promise<InstanceDeleteResponse | DomainErrorResponse>;
  saveEntry(input: EntrySaveRequest): Promise<EntrySaveResponse | DomainErrorResponse>;
  deleteEntry(id: string): Promise<EntryDeleteResponse | DomainErrorResponse>;
  resolveBinding(sessionId: string): Promise<BindingResolveResponse>;
  setBinding(sessionId: string, entryId: string): Promise<BindingSetResponse | DomainErrorResponse>;
  setOverride(sessionId: string, entryId: string | null): Promise<BindingOverrideResponse | DomainErrorResponse>;
  envCandidates(file: string): Promise<EnvCandidatesResponse | DomainErrorResponse>;
  probe(request: ProbeRequest): Promise<ProbeResponse | DomainErrorResponse>;
  databases(instanceId: string): Promise<DatabasesResponse | DomainErrorResponse>;
  schema(query: SchemaApiQuery): Promise<SchemaResponse | SchemaUnchangedResponse | DomainErrorResponse>;
  ddl(query: DdlApiQuery): Promise<DdlResponse | DomainErrorResponse>;
  execute(request: ExecuteRequest): Promise<ExecuteResponse | ExecuteFailure>;
  fetch(request: CursorPageRequest): Promise<CursorPageResponse | DomainErrorResponse>;
  cell(request: CellRequest): Promise<CellResponse | DomainErrorResponse>;
  cancel(request: CancelRequest): Promise<CancelResponse>;
  release(request: ReleaseRequest): Promise<ReleaseResponse>;
  openSqlSession(request: SqlSessionOpenRequest): Promise<SqlSessionOpenResponse | DomainErrorResponse>;
  sqlSession(sqlSessionId: string): Promise<SqlSessionGetResponse | DomainErrorResponse>;
  closeSqlSession(sqlSessionId: string): Promise<SqlSessionCloseResponse>;
  sessionConfig(entryId: string): Promise<SessionConfigResponse | DomainErrorResponse>;
  saveSessionConfig(entryId: string, gucs: Record<string, string>): Promise<SessionConfigSaveResponse | DomainErrorResponse>;
  perfStats(query: PerfStatsApiQuery): Promise<PerfStatsResponse | DomainErrorResponse>;
  explain(request: ExplainRequest): Promise<ExplainResponse | ExplainFailure>;
  history(query: HistoryApiQuery): Promise<HistoryResponse | DomainErrorResponse>;
  deleteHistory(entryId: string, id: string): Promise<HistoryDeleteResponse | DomainErrorResponse>;
  clearHistory(entryId: string): Promise<HistoryClearResponse | DomainErrorResponse>;
  /** The row identity, columns and foreign keys one table's write path needs. */
  writeCatalog(query: { readonly entryId: string; readonly schema: string; readonly table: string }): Promise<WriteCatalogResponse | DomainErrorResponse>;
  write(request: WriteRequest): Promise<WriteResponse | WriteFailure>;
}

/** What a call needs from its environment. */
export interface ApiOptions {
  readonly fetchImpl?: typeof fetch;
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/**
 * Build the API face over one fetch implementation.
 * @param options - fetch override for tests.
 * @returns the API face.
 */
export function createPgConsoleApi(options: ApiOptions = {}): PgConsoleApi {
  const fetchImpl = options.fetchImpl ?? (typeof fetch === "function" ? fetch : undefined);

  async function call<Response>(path: string, init?: { readonly method: "GET" | "POST"; readonly body?: unknown }): Promise<Response> {
    if (fetchImpl === undefined) throw new ApiError(0, "fetch is not available in this host");
    const method = init?.method ?? "GET";
    const response = await fetchImpl(`${ROUTE_PREFIX}/${path}`, {
      method,
      headers:
        method === "POST"
          ? { accept: "application/json", "content-type": "application/json" }
          : { accept: "application/json" },
      cache: "no-store",
      ...(method === "POST" ? { body: JSON.stringify(init?.body ?? {}) } : {}),
    });
    let text: string;
    try {
      text = await response.text();
    } catch (error) {
      throw new ApiError(response.status, messageOf(error));
    }
    let body: unknown;
    try {
      body = text === "" ? undefined : (JSON.parse(text) as unknown);
    } catch {
      throw new ApiError(response.status, `${path}: response is not JSON`);
    }
    if (!response.ok) {
      const message =
        typeof body === "object" && body !== null && typeof (body as { error?: { message?: unknown } }).error?.message === "string"
          ? (body as { error: { message: string } }).error.message
          : `${path}: HTTP ${String(response.status)}`;
      throw new ApiError(response.status, message);
    }
    return body as Response;
  }

  return {
    registry: () => call<RegistryResponse>("registry"),
    saveInstance: input => call<InstanceSaveResponse | DomainErrorResponse>("instance/save", { method: "POST", body: input }),
    deleteInstance: id => call<InstanceDeleteResponse | DomainErrorResponse>("instance/delete", { method: "POST", body: { id } }),
    saveEntry: input => call<EntrySaveResponse | DomainErrorResponse>("entry/save", { method: "POST", body: input }),
    deleteEntry: id => call<EntryDeleteResponse | DomainErrorResponse>("entry/delete", { method: "POST", body: { id } }),
    resolveBinding: sessionId => call<BindingResolveResponse>(`binding/resolve?sessionId=${encodeURIComponent(sessionId)}`),
    setBinding: (sessionId, entryId) =>
      call<BindingSetResponse | DomainErrorResponse>("binding/set", { method: "POST", body: { sessionId, entryId } }),
    setOverride: (sessionId, entryId) =>
      call<BindingOverrideResponse | DomainErrorResponse>("binding/override", { method: "POST", body: { sessionId, entryId } }),
    envCandidates: file => call<EnvCandidatesResponse | DomainErrorResponse>("env/candidates", { method: "POST", body: { file } }),
    probe: request => call<ProbeResponse | DomainErrorResponse>("probe", { method: "POST", body: request }),
    databases: instanceId => call<DatabasesResponse | DomainErrorResponse>(`databases?instanceId=${encodeURIComponent(instanceId)}`),
    schema: query => {
      const params = new URLSearchParams({ entryId: query.entryId, domain: query.domain, scope: query.scope });
      if (query.knownVersion !== undefined) params.set("knownVersion", query.knownVersion);
      return call<SchemaResponse | SchemaUnchangedResponse | DomainErrorResponse>(`schema?${params.toString()}`);
    },
    ddl: query => {
      const params = new URLSearchParams({ entryId: query.entryId, kind: query.kind, schema: query.schema, name: query.name });
      if (query.oid !== undefined) params.set("oid", query.oid);
      if (query.args !== undefined) params.set("args", query.args);
      if (query.table !== undefined) params.set("table", query.table);
      return call<DdlResponse | DomainErrorResponse>(`ddl?${params.toString()}`);
    },
    execute: request => call<ExecuteResponse | ExecuteFailure>("execute", { method: "POST", body: request }),
    fetch: request => call<CursorPageResponse | DomainErrorResponse>("fetch", { method: "POST", body: request }),
    cell: request => call<CellResponse | DomainErrorResponse>("cell", { method: "POST", body: request }),
    cancel: request => call<CancelResponse>("cancel", { method: "POST", body: request }),
    release: request => call<ReleaseResponse>("release", { method: "POST", body: request }),
    openSqlSession: request => call<SqlSessionOpenResponse | DomainErrorResponse>("sql-session/open", { method: "POST", body: request }),
    sqlSession: sqlSessionId =>
      call<SqlSessionGetResponse | DomainErrorResponse>(`sql-session?sqlSessionId=${encodeURIComponent(sqlSessionId)}`),
    closeSqlSession: sqlSessionId =>
      call<SqlSessionCloseResponse>("sql-session/close", { method: "POST", body: { sqlSessionId } }),
    sessionConfig: entryId => call<SessionConfigResponse | DomainErrorResponse>(`session-config?entryId=${encodeURIComponent(entryId)}`),
    saveSessionConfig: (entryId, gucs) =>
      call<SessionConfigSaveResponse | DomainErrorResponse>("session-config/save", { method: "POST", body: { entryId, gucs } }),
    perfStats: query => {
      const params = new URLSearchParams({ entryId: query.entryId });
      if (query.sort !== undefined) params.set("sort", query.sort);
      if (query.order !== undefined) params.set("order", query.order);
      if (query.limit !== undefined) params.set("limit", String(query.limit));
      return call<PerfStatsResponse | DomainErrorResponse>(`perf-stats?${params.toString()}`);
    },
    explain: request => call<ExplainResponse | ExplainFailure>("explain", { method: "POST", body: request }),
    history: query => {
      const params = new URLSearchParams({ entryId: query.entryId });
      if (query.limit !== undefined) params.set("limit", String(query.limit));
      if (query.before !== undefined) params.set("before", query.before);
      return call<HistoryResponse | DomainErrorResponse>(`history?${params.toString()}`);
    },
    deleteHistory: (entryId, id) => call<HistoryDeleteResponse | DomainErrorResponse>("history/delete", { method: "POST", body: { entryId, id } }),
    clearHistory: entryId => call<HistoryClearResponse | DomainErrorResponse>("history/clear", { method: "POST", body: { entryId } }),
    writeCatalog: query => {
      const params = new URLSearchParams({ entryId: query.entryId, schema: query.schema, table: query.table });
      return call<WriteCatalogResponse | DomainErrorResponse>(`write-catalog?${params.toString()}`);
    },
    write: request => call<WriteResponse | WriteFailure>("write", { method: "POST", body: request }),
  };
}
