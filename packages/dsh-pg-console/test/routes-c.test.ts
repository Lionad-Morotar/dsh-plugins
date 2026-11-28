/**
 * The C group (introspection) as a pure function.
 *
 * These two endpoints carry the whole schema tab's data. What is asserted here
 * is the protocol boundary: required query parameters, the scope default, and
 * the fact that an empty `args=` survives parsing (a zero-argument function's
 * identity signature is the empty string, and dropping it would turn a precise
 * request into an ambiguous one).
 */
import { describe, expect, it, vi } from "vitest";

import type { DdlQuery, SchemaQuery } from "../src/host/introspect.ts";
import { handleRequest, type PgConsoleRouteDeps, type RouteRequest } from "../src/host/routes.ts";
import type { RegistryService } from "../src/host/registry.ts";
import { unusedPerfService } from "./support/perf-stub.ts";
import { unusedHistoryService } from "./support/history-stub.ts";
import { unusedSessionService } from "./support/session-stub.ts";
import { unusedWriteService } from "./support/write-stub.ts";

interface Harness {
  readonly deps: PgConsoleRouteDeps;
  readonly schema: ReturnType<typeof vi.fn>;
  readonly ddl: ReturnType<typeof vi.fn>;
}

function createHarness(): Harness {
  const schema = vi.fn(async (query: SchemaQuery) => ({
    ok: true as const,
    version: "v1",
    scope: query.scope,
    domain: "tree" as const,
    data: { tables: [], columns: [], constraints: [], indexes: [], functions: [], enums: [], sequences: [], triggers: [], types: [] },
  }));
  const ddl = vi.fn(async (query: DdlQuery) => ({
    ok: true as const,
    ddl: `-- ${query.name}`,
    source: "reconstructed" as const,
    object: { kind: query.kind, schema: query.schema, name: query.name },
  }));
  const deps: PgConsoleRouteDeps = {
    registry: {} as unknown as RegistryService,
    perf: unusedPerfService(),
    session: unusedSessionService(),
    history: unusedHistoryService(),
    introspect: { schema, ddl },
    execute: async () => ({ ok: false, body: { ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } } }),
    cell: async () => ({ ok: false, body: { ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } } }),
    fetch: async () => ({ ok: false, body: { ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } } }),
    cancel: async () => ({ ok: true, accepted: false }),
    release: async () => ({ ok: true, alreadyReleased: true }),
    executionExists: () => false,
    envCandidates: async () => [],
    resolveEnv: async () => {
      throw new Error("not used");
    },
    probe: async () => ({ ok: true, body: {} }),
    listDatabases: async () => ({ ok: true, body: {} }),
    write: unusedWriteService(),
    version: "0.1.0",
  };
  return { deps, schema, ddl };
}

function call(deps: PgConsoleRouteDeps, method: string, path: string): Promise<{ status: number; body: unknown }> {
  const request: RouteRequest = { method, url: `/pg-console/api/${path}` };
  return handleRequest(deps, request);
}

describe("GET schema", () => {
  it("requires entryId and domain", async () => {
    const { deps } = createHarness();
    expect((await call(deps, "GET", "schema?domain=tree")).status).toBe(400);
    expect((await call(deps, "GET", "schema?entryId=e1")).status).toBe(400);
  });

  it("rejects an unknown domain or scope", async () => {
    const { deps } = createHarness();
    expect((await call(deps, "GET", "schema?entryId=e1&domain=nope")).status).toBe(400);
    expect((await call(deps, "GET", "schema?entryId=e1&domain=tree&scope=private")).status).toBe(400);
  });

  it("defaults the scope to public and forwards knownVersion", async () => {
    const { deps, schema } = createHarness();
    const answer = await call(deps, "GET", "schema?entryId=e1&domain=tree&knownVersion=abc");
    expect(answer.status).toBe(200);
    expect(schema).toHaveBeenCalledWith({ entryId: "e1", domain: "tree", scope: "public", knownVersion: "abc" });
  });

  it("passes all four domains through", async () => {
    const { deps, schema } = createHarness();
    for (const domain of ["tree", "fk", "completion", "extensions"]) {
      expect((await call(deps, "GET", `schema?entryId=e1&domain=${domain}&scope=all`)).status).toBe(200);
    }
    expect(schema.mock.calls.map(entry => (entry[0] as SchemaQuery).domain)).toEqual(["tree", "fk", "completion", "extensions"]);
    expect(schema.mock.calls.every(entry => (entry[0] as SchemaQuery).scope === "all")).toBe(true);
  });

  it("is GET only", async () => {
    const { deps } = createHarness();
    expect((await call(deps, "POST", "schema?entryId=e1&domain=tree")).status).toBe(405);
  });

  it("returns a domain refusal as a 200 envelope", async () => {
    const harness = createHarness();
    harness.schema.mockResolvedValueOnce({
      ok: false,
      error: { kind: "gateway", code: "entry-not-found", message: "no entry e1" },
    } as never);
    const answer = await call(harness.deps, "GET", "schema?entryId=e1&domain=tree");
    expect(answer).toMatchObject({ status: 200, body: { ok: false, error: { kind: "gateway", code: "entry-not-found" } } });
  });
});

describe("GET ddl", () => {
  it("requires kind, schema and name", async () => {
    const { deps } = createHarness();
    expect((await call(deps, "GET", "ddl?entryId=e1&schema=public&name=agents")).status).toBe(400);
    expect((await call(deps, "GET", "ddl?entryId=e1&kind=table&name=agents")).status).toBe(400);
    expect((await call(deps, "GET", "ddl?entryId=e1&kind=table&schema=public")).status).toBe(400);
    expect((await call(deps, "GET", "ddl?kind=table&schema=public&name=agents")).status).toBe(400);
  });

  it("rejects an unknown kind", async () => {
    const { deps } = createHarness();
    expect((await call(deps, "GET", "ddl?entryId=e1&kind=database&schema=public&name=agents")).status).toBe(400);
  });

  it("forwards the identity parameters", async () => {
    const { deps, ddl } = createHarness();
    const answer = await call(
      deps,
      "GET",
      "ddl?entryId=e1&kind=function&schema=public&name=array_to_vector&oid=28107&args=double+precision%5B%5D%2C+integer%2C+boolean",
    );
    expect(answer.status).toBe(200);
    expect(ddl).toHaveBeenCalledWith({
      entryId: "e1",
      kind: "function",
      schema: "public",
      name: "array_to_vector",
      oid: "28107",
      args: "double precision[], integer, boolean",
    });
  });

  it("keeps an empty args as an argument signature", async () => {
    const { deps, ddl } = createHarness();
    await call(deps, "GET", "ddl?entryId=e1&kind=function&schema=public&name=agent_count&args=");
    expect((ddl.mock.calls[0]?.[0] as DdlQuery).args).toBe("");
  });

  it("forwards table for per-table objects", async () => {
    const { deps, ddl } = createHarness();
    await call(deps, "GET", "ddl?entryId=e1&kind=constraint&schema=public&name=agents_pkey&table=agents");
    expect(ddl).toHaveBeenCalledWith({ entryId: "e1", kind: "constraint", schema: "public", name: "agents_pkey", table: "agents" });
  });

  it("covers all eleven kinds", async () => {
    const { deps, ddl } = createHarness();
    const kinds = ["table", "view", "matview", "function", "procedure", "index", "constraint", "trigger", "sequence", "enum", "type"];
    for (const kind of kinds) {
      const answer = await call(deps, "GET", `ddl?entryId=e1&kind=${kind}&schema=public&name=x`);
      expect(answer.status, kind).toBe(200);
    }
    expect(ddl).toHaveBeenCalledTimes(kinds.length);
  });

  it("is GET only", async () => {
    const { deps } = createHarness();
    expect((await call(deps, "POST", "ddl?entryId=e1&kind=table&schema=public&name=agents")).status).toBe(405);
  });
});
