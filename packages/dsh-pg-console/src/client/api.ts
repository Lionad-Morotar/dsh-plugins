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
  type CellRequest,
  type CellResponse,
  type DatabasesResponse,
  type DomainErrorResponse,
  type EntryDeleteResponse,
  type EntrySaveRequest,
  type EntrySaveResponse,
  type EnvCandidatesResponse,
  type ExecuteRequest,
  type ExecuteResponse,
  type InstanceDeleteResponse,
  type InstanceSaveRequest,
  type InstanceSaveResponse,
  type ProbeRequest,
  type ProbeResponse,
  type RegistryResponse,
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

/** Every call the overview makes. */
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
  execute(request: ExecuteRequest): Promise<ExecuteResponse | DomainErrorResponse>;
  cell(request: CellRequest): Promise<CellResponse | DomainErrorResponse>;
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
    execute: request => call<ExecuteResponse | DomainErrorResponse>("execute", { method: "POST", body: request }),
    cell: request => call<CellResponse | DomainErrorResponse>("cell", { method: "POST", body: request }),
  };
}
