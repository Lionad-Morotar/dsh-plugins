/**
 * The sample result the first slice's panel renders.
 *
 * It is deliberately a mixed bag rather than a pretty one: every scalar kind
 * the renderer classifies (text, numbers, bigint, numeric, boolean, NULL,
 * bytea), a nested JSON value and an array. If the row primitive can draw this
 * faithfully it can draw a query result; the following slices replace the data
 * source, not the renderer.
 *
 * Kept in `src/` rather than `test/` because the standalone preview page and the
 * tests both consume it, and a fixture that drifts from the preview would make
 * the screenshot evidence a lie.
 */
import type {
  BindingResolveResponse,
  DatabasesResponse,
  DdlResponse,
  DomainErrorResponse,
  EntryDeleteResponse,
  EnvCandidatesResponse,
  HistoryClearResponse,
  HistoryDeleteResponse,
  HistoryItem,
  HistoryResponse,
  InstanceDeleteResponse,
  InstanceSaveResponse,
  ProbeResponse,
  RegistryResponse,
  SchemaResponse,
  SchemaTreeWire,
  SchemaUnchangedResponse,
} from "../shared.ts";
import type { PgConsoleApi } from "./api.ts";
import { buildResult, type ContainerItem, type ResultColumn } from "./inspector/items.ts";

export const DEMO_COLUMNS: readonly ResultColumn[] = [
  { name: "id", dataType: "int4" },
  { name: "name", dataType: "text" },
  { name: "active", dataType: "bool" },
  { name: "score", dataType: "numeric" },
  { name: "total", dataType: "int8" },
  { name: "tags", dataType: "text[]" },
  { name: "meta", dataType: "jsonb" },
  { name: "payload", dataType: "bytea" },
];

/** Rows in column order; the renderer keys cells by position, not name. */
export const DEMO_ROWS: readonly (readonly unknown[])[] = [
  [1, "alpha", true, "12.50", "9007199254740993", ["pg", "console"], { owner: "lionad", pinned: true }, new Uint8Array([0xde, 0xad, 0xbe, 0xef])],
  [2, "beta", false, null, "0", [], { owner: null, notes: ["first", "second"] }, new Uint8Array()],
  [3, "gamma", true, "-0.001", "42", ["nested", ["a", "b"]], null, null],
];

/**
 * Build the demo result tree.
 * @returns the root row the panel hands to the renderer.
 */
export function demoResult(): ContainerItem {
  return buildResult(DEMO_COLUMNS, DEMO_ROWS);
}

/** A registry with one instance, two entries and a workspace binding. */
export function demoRegistry(): RegistryResponse {
  return {
    ok: true,
    storage: "domain",
    instances: [
      {
        id: "inst-demo",
        label: "本地开发库",
        host: "127.0.0.1",
        port: 15432,
        user: "appuser",
        ssl: "prefer",
        credential: { kind: "env", file: "/Users/example/project/.env.local", key: "DATABASE_URL", hasPassword: true },
      },
    ],
    entries: [
      { id: "entry-app", instanceId: "inst-demo", database: "appdb", readOnly: true, label: "主库" },
      { id: "entry-obs", instanceId: "inst-demo", database: "agent_obs", readOnly: true },
    ],
    bindings: [{ workspacePath: "/Users/example/project", entryId: "entry-app" }],
  };
}

/** A small catalog for the preview page: one of each tree family. */
export function demoSchemaTree(): SchemaTreeWire {
  return {
    tables: [
      { schema: "public", name: "agents", kind: "r", comment: "registered agents" },
      { schema: "public", name: "agent_tools", kind: "r", comment: null },
      { schema: "public", name: "agent_overview", kind: "v", comment: null },
      { schema: "public", name: "agent_rollup", kind: "m", comment: null },
    ],
    columns: [
      { schema: "public", table: "agents", name: "id", type: "uuid", notNull: true, default: "gen_random_uuid()", identity: "", generated: "", comment: null },
      { schema: "public", table: "agents", name: "name", type: "text", notNull: true, default: null, identity: "", generated: "", comment: null },
      { schema: "public", table: "agent_tools", name: "tool", type: "text", notNull: true, default: null, identity: "", generated: "", comment: null },
    ],
    constraints: [
      { schema: "public", table: "agents", name: "agents_pkey", kind: "p", def: "PRIMARY KEY (id)", oid: "1001" },
      { schema: "public", table: "agent_tools", name: "agent_tools_pkey", kind: "p", def: "PRIMARY KEY (tool)", oid: "1002" },
    ],
    indexes: [{ schema: "public", table: "agents", name: "agents_name_idx", def: "CREATE INDEX agents_name_idx ON public.agents USING btree (name)" }],
    functions: [
      { schema: "public", name: "agent_count", args: "", result: "bigint", kind: "f", oid: "2001", def: "CREATE FUNCTION public.agent_count() RETURNS bigint LANGUAGE sql AS $$ SELECT count(*) FROM public.agents $$" },
    ],
    enums: [{ schema: "public", name: "chat_role", label: "user", ord: 1 }, { schema: "public", name: "chat_role", label: "assistant", ord: 2 }],
    sequences: [{ schema: "public", name: "agents_seq", dataType: "bigint", comment: null }],
    triggers: [{ schema: "public", table: "agents", name: "agents_touch", def: "CREATE TRIGGER agents_touch BEFORE UPDATE ON public.agents FOR EACH ROW EXECUTE FUNCTION public.touch()" }],
    types: [{ schema: "public", name: "vector", kind: "b", comment: null }],
  };
}

/** Demo DDL for the preview, keyed by the request identity. */
function demoDdl(kind: string, schema: string, name: string): DdlResponse {
  if (kind === "table") {
    return {
      ok: true,
      source: "reconstructed",
      object: { kind: "table", schema, name },
      ddl: `CREATE TABLE "${schema}"."${name}" (\n  "id" uuid DEFAULT gen_random_uuid() NOT NULL,\n  "name" text NOT NULL,\n  CONSTRAINT "${name}_pkey" PRIMARY KEY ("id")\n);`,
    };
  }
  return {
    ok: true,
    source: "reconstructed",
    object: { kind: "sequence", schema, name },
    ddl: `CREATE SEQUENCE "${schema}"."${name}"\n    AS bigint\n    START WITH 1\n    INCREMENT BY 1\n    NO CYCLE;`,
  };
}

/**
 * An in-memory stand-in for the host gateway, used by the standalone preview.
 *
 * It exists so the overview can be looked at without a DSH profile; the states
 * it can reach are the happy path and the masked-candidate path. Error states
 * are exercised by the component tests, which can make any call fail.
 * @returns the API face.
 */
export function createDemoApi(): PgConsoleApi {
  const registry = demoRegistry();
  const binding: BindingResolveResponse = {
    ok: true,
    entryId: "entry-app",
    source: "workspace",
    workspacePath: "/Users/example/project",
  };
  return {
    registry: async () => registry,
    saveInstance: async (): Promise<InstanceSaveResponse | DomainErrorResponse> => ({
      ok: true,
      instance: demoRegistry().instances[0] as InstanceSaveResponse["instance"],
    }),
    deleteInstance: async (): Promise<InstanceDeleteResponse | DomainErrorResponse> => ({
      ok: true,
      cascaded: { entries: 2, history: 0, sessionConfig: 0 },
    }),
    saveEntry: async () => ({ ok: false, error: { kind: "gateway", code: "entry-not-found", message: "demo" } }),
    deleteEntry: async (): Promise<EntryDeleteResponse | DomainErrorResponse> => ({
      ok: true,
      cascaded: { history: 0, sessionConfig: 0 },
      released: { executions: 0, sqlSessions: 0 },
    }),
    resolveBinding: async () => binding,
    setBinding: async () => ({ ok: true, workspacePath: "/Users/example/project", entryId: "entry-app" }),
    setOverride: async (_sessionId, entryId) => ({ ok: true, entryId }),
    envCandidates: async (): Promise<EnvCandidatesResponse | DomainErrorResponse> => ({
      ok: true,
      candidates: [
        { key: "DATABASE_URL", host: "127.0.0.1", port: 15432, database: "appdb", user: "appuser", hasPassword: true },
        { key: "REMOTE_URL", host: "db.example.com", port: 5432, database: "appdb", user: "appuser", hasPassword: true },
      ],
    }),
    probe: async (): Promise<ProbeResponse | DomainErrorResponse> => ({ ok: true, serverVersion: "16.14 (demo)" }),
    databases: async (): Promise<DatabasesResponse | DomainErrorResponse> => ({
      ok: true,
      maintenanceDb: "postgres",
      databases: ["agent_obs", "appdb", "goose_probe", "postgres"].map(name => ({ name })),
    }),
    schema: async (query): Promise<SchemaResponse | SchemaUnchangedResponse | DomainErrorResponse> => {
      if (query.domain === "tree") {
        return { ok: true, version: "demo-fingerprint", scope: query.scope, domain: "tree", data: demoSchemaTree() };
      }
      if (query.domain === "extensions") {
        return {
          ok: true,
          version: "demo-fingerprint",
          scope: query.scope,
          domain: "extensions",
          data: {
            extensions: [
              { name: "plpgsql", version: "1.0", schema: "pg_catalog" },
              { name: "vector", version: "0.8.2", schema: "public" },
            ],
          },
        };
      }
      if (query.domain === "fk") {
        return { ok: true, version: "demo-fingerprint", scope: query.scope, domain: "fk", data: { edges: [] } };
      }
      return { ok: true, version: "demo-fingerprint", scope: query.scope, domain: "completion", data: { public: { agents: ["id", "name"] } } };
    },
    ddl: async (query): Promise<DdlResponse | DomainErrorResponse> => demoDdl(query.kind, query.schema, query.name),
    execute: async request => ({
      ok: true,
      executionId: request.executionId,
      results: [
        {
          command: "SELECT",
          rowCount: 2,
          rows: [
            [42, "3.14", "demo"],
            [null, "0", "second row"],
          ],
          columns: [
            { name: "id", oid: 23, typeName: "int4" },
            { name: "ratio", oid: 1700, typeName: "numeric" },
            { name: "label", oid: 25, typeName: "text" },
          ],
        },
      ],
      session: { sqlSessionId: "sql-demo", transaction: { status: "I" } },
      durationMs: 3,
    }),
    fetch: async () => ({ ok: true, rows: [], hasMore: false }),
    cell: async () => ({ ok: true, value: null }),
    cancel: async () => ({ ok: true, accepted: false }),
    release: async () => ({ ok: true, alreadyReleased: true }),
    sessionConfig: async () => ({ ok: true, gucs: { search_path: "public" }, storage: "memory" }),
    saveSessionConfig: async () => ({ ok: true, storage: "memory", applied: [] }),
    perfStats: async () => ({ ok: true, rows: [], total: 0 }),
    explain: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "the preview has no gateway" } }),
    writeCatalog: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "the preview has no gateway" } }),
    write: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "the preview has no gateway" }, repository: "unchanged" }),
    openSqlSession: async () => ({
      ok: true,
      sqlSessionId: "sql-demo",
      gucs: demoGucs(),
      transaction: { status: "I" },
      backendPid: 4242,
    }),
    sqlSession: async () => ({
      ok: true,
      entryId: "entry-app",
      state: "idle",
      gucs: demoGucs(),
      transaction: { status: "I" },
      backendPid: 4242,
      idleSince: Date.now(),
    }),
    closeSqlSession: async () => ({ ok: true }),
    history: async (): Promise<HistoryResponse | DomainErrorResponse> => ({
      ok: true,
      items: demoHistory(),
      total: demoHistory().length,
      hasMore: false,
      storage: "memory",
    }),
    deleteHistory: async (): Promise<HistoryDeleteResponse | DomainErrorResponse> => ({ ok: true }),
    clearHistory: async (): Promise<HistoryClearResponse | DomainErrorResponse> => ({ ok: true, deleted: demoHistory().length }),
  };
}

/**
 * One demo history page, one entry per source.
 *
 * The five sources are here on purpose: the preview is where a reader can see
 * the loadability rule in action — `data-write` and the parameterised editor
 * entry carry no load button, and the write entry says why.
 */
function demoHistory(): HistoryItem[] {
  const at = Date.now();
  return [
    {
      id: "demo-h-5",
      startedAt: at - 12_000,
      durationMs: 41,
      sql: "EXPLAIN (FORMAT JSON, ANALYZE) SELECT * FROM agents WHERE active",
      source: "perf",
      status: "ok",
      rowCount: 1,
      workspace: "/Users/example/project",
    },
    {
      id: "demo-h-4",
      startedAt: at - 60_000,
      durationMs: 87,
      sql: 'UPDATE public.agents SET name = $1 WHERE id = $2;\nUPDATE public.agents SET active = $3 WHERE id = $2;',
      source: "data-write",
      status: "ok",
      rowCount: 2,
      parameterized: true,
      statementCount: 2,
      workspace: "/Users/example/project",
    },
    {
      id: "demo-h-3",
      startedAt: at - 120_000,
      durationMs: 14,
      sql: "SELECT id, name FROM agents LIMIT 500",
      source: "data-read",
      status: "ok",
      rowCount: 500,
      resultTruncated: true,
      workspace: "/Users/example/project",
    },
    {
      id: "demo-h-2",
      startedAt: at - 300_000,
      durationMs: 22,
      sql: "SELECT * FROM agents WHERE id = $1",
      source: "editor",
      status: "error",
      sqlState: "42P01",
      errorMessage: 'relation "agents" does not exist',
      parameterized: true,
    },
    {
      id: "demo-h-1",
      startedAt: at - 900_000,
      durationMs: 5,
      sql: "SHOW search_path",
      source: "repl",
      status: "ok",
      rowCount: 1,
      workspace: "/Users/example/project",
    },
  ];
}

/** The demo session's effective values, so the preview shows a populated grid. */
function demoGucs(): Record<string, string> {
  return {
    search_path: "public",
    role: "none",
    statement_timeout: "30s",
    lock_timeout: "5s",
    idle_in_transaction_session_timeout: "0",
    default_transaction_isolation: "read committed",
    TimeZone: "Asia/Shanghai",
    work_mem: "4MB",
  };
}
