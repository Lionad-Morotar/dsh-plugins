/**
 * The D group's wire boundary.
 *
 * The engine decides what a database error means; this suite decides what a
 * *request* means. Two rules from ticket 11 are the subject: a malformed body is
 * a 400 protocol answer, while a domain rejection — including a database error —
 * is HTTP 200 with the envelope inside.
 */
import { describe, expect, it, vi } from "vitest";

import type { CellRequest, ExecuteRequest } from "../src/shared.ts";
import { handleRequest, readCell, readExecute, type PgConsoleRouteDeps } from "../src/host/routes.ts";
import { createRegistryService } from "../src/host/registry.ts";
import { createMemoryStore } from "../src/host/storage.ts";

function deps(overrides: Partial<PgConsoleRouteDeps> = {}): PgConsoleRouteDeps {
  const registry = createRegistryService({
    store: createMemoryStore(),
    hooks: { resolveWorkspace: async () => undefined, releaseEntry: () => ({ executions: 0, sqlSessions: 0 }) },
  });
  return {
    registry,
    introspect: {
      schema: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
      ddl: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
    },
    envCandidates: async () => [],
    resolveEnv: async () => {
      throw new Error("not used");
    },
    probe: async () => ({ ok: true, body: { ok: true, serverVersion: "16" } }),
    listDatabases: async () => ({ ok: true, body: { ok: true, databases: [], maintenanceDb: "postgres" } }),
    execute: async (request: ExecuteRequest) => ({
      ok: true,
      body: { ok: true, executionId: request.executionId, results: [], durationMs: 1 },
    }),
    cell: async (request: CellRequest) => ({ ok: true, body: { ok: true, value: `${String(request.row)}:${String(request.column)}` } }),
    version: "0.1.0",
    ...overrides,
  };
}

const validExecute = {
  entryId: "entry-1",
  sessionId: "session-a",
  executionId: "exec-1",
  sql: "SELECT 1",
  source: "repl",
};

describe("POST execute", () => {
  it("answers a well-formed request with the engine's body at HTTP 200", async () => {
    const answer = await handleRequest(deps(), { method: "POST", url: "/pg-console/api/execute", body: validExecute });
    expect(answer.status).toBe(200);
    expect(answer.body).toMatchObject({ ok: true, executionId: "exec-1" });
  });

  it("keeps a domain rejection at HTTP 200", async () => {
    const engine = deps({
      execute: async () => ({
        ok: false,
        body: { ok: false, error: { kind: "pg", sqlState: "42601", message: "syntax error" } },
      }),
    });
    const answer = await handleRequest(engine, { method: "POST", url: "/pg-console/api/execute", body: validExecute });
    expect(answer.status).toBe(200);
    expect(answer.body).toMatchObject({ ok: false, error: { kind: "pg", sqlState: "42601" } });
  });

  it("rejects a malformed body as a 400 protocol error", async () => {
    for (const body of [
      {},
      { ...validExecute, sql: "" },
      { ...validExecute, source: "other" },
      { ...validExecute, params: "nope" },
      { ...validExecute, options: { rowLimit: -1 } },
    ]) {
      const answer = await handleRequest(deps(), { method: "POST", url: "/pg-console/api/execute", body });
      expect(answer.status).toBe(400);
      expect(answer.body).toMatchObject({ error: { kind: "protocol" } });
    }
  });

  it("rejects the wrong method", async () => {
    const answer = await handleRequest(deps(), { method: "GET", url: "/pg-console/api/execute" });
    expect(answer.status).toBe(405);
  });

  it("passes params, sqlSessionId and options through to the engine", async () => {
    const execute = vi.fn(deps().execute);
    const answer = await handleRequest(deps({ execute }), {
      method: "POST",
      url: "/pg-console/api/execute",
      body: { ...validExecute, params: [1, "two"], sqlSessionId: "sql-1", options: { rowLimit: 10, statementTimeoutMs: 900 } },
    });
    expect(answer.status).toBe(200);
    expect(execute).toHaveBeenCalledWith({
      entryId: "entry-1",
      sessionId: "session-a",
      executionId: "exec-1",
      sql: "SELECT 1",
      source: "repl",
      params: [1, "two"],
      sqlSessionId: "sql-1",
      options: { rowLimit: 10, statementTimeoutMs: 900 },
    });
  });
});

describe("POST cell", () => {
  it("reads one position", async () => {
    const answer = await handleRequest(deps(), { method: "POST", url: "/pg-console/api/cell", body: { executionId: "exec-1", row: 2, column: 3 } });
    expect(answer.status).toBe(200);
    expect(answer.body).toEqual({ ok: true, value: "2:3" });
  });

  it("rejects a negative or fractional index as a protocol error", async () => {
    for (const body of [
      { executionId: "exec-1", row: -1, column: 0 },
      { executionId: "exec-1", row: 0, column: 1.5 },
      { executionId: "exec-1", row: 0 },
    ]) {
      const answer = await handleRequest(deps(), { method: "POST", url: "/pg-console/api/cell", body });
      expect(answer.status).toBe(400);
    }
  });
});

describe("the parsers", () => {
  it("accept a source-less execute only when every required field is present", () => {
    expect(typeof readExecute(validExecute)).toBe("object");
    expect(typeof readExecute({ ...validExecute, source: undefined })).toBe("string");
    expect(typeof readCell({ executionId: "e", row: 0, column: 0 })).toBe("object");
  });
});
