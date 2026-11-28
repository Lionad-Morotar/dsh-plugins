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
import { unusedPerfService } from "./support/perf-stub.ts";
import { unusedHistoryService } from "./support/history-stub.ts";
import { unusedSessionService } from "./support/session-stub.ts";
import { unusedWriteService } from "./support/write-stub.ts";

function deps(overrides: Partial<PgConsoleRouteDeps> = {}): PgConsoleRouteDeps {
  const registry = createRegistryService({
    store: createMemoryStore(),
    hooks: { resolveWorkspace: async () => undefined, releaseEntry: () => ({ executions: 0, sqlSessions: 0 }) },
  });
  return {
    registry,
    perf: unusedPerfService(),
    session: unusedSessionService(),
    history: unusedHistoryService(),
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
    fetch: async () => ({ ok: true, body: { ok: true, rows: [], hasMore: false } }),
    cell: async (request: CellRequest) => ({ ok: true, body: { ok: true, value: `${String(request.row)}:${String(request.column)}` } }),
    cancel: async () => ({ ok: true, accepted: true }),
    release: async () => ({ ok: true }),
    executionExists: () => false,
    write: unusedWriteService(),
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

describe("POST fetch, cancel and release", () => {
  it("dispatches fetch to the engine and keeps its domain rejection at HTTP 200", async () => {
    const fetch = vi.fn(async () => ({ ok: true as const, body: { ok: true as const, rows: [[1]], hasMore: true } }));
    const answer = await handleRequest(deps({ fetch }), {
      method: "POST",
      url: "/pg-console/api/fetch",
      body: { executionId: "exec-1" },
    });
    expect(answer.status).toBe(200);
    expect(answer.body).toEqual({ ok: true, rows: [[1]], hasMore: true });
    expect(fetch).toHaveBeenCalledWith({ executionId: "exec-1" });

    const refused = await handleRequest(
      deps({ fetch: async () => ({ ok: false, body: { ok: false, error: { kind: "gateway", code: "cursor-released", message: "gone" } } }) }),
      { method: "POST", url: "/pg-console/api/fetch", body: { executionId: "exec-1" } },
    );
    expect(refused.status).toBe(200);
    expect(refused.body).toMatchObject({ ok: false, error: { code: "cursor-released" } });
  });

  it("rejects a fetch body without an executionId as a protocol error", async () => {
    const answer = await handleRequest(deps(), { method: "POST", url: "/pg-console/api/fetch", body: {} });
    expect(answer.status).toBe(400);
    expect(answer.body).toMatchObject({ error: { kind: "protocol" } });
  });

  it("dispatches cancel and release", async () => {
    const cancel = vi.fn(async () => ({ ok: true as const, accepted: false }));
    const release = vi.fn(async () => ({ ok: true as const, alreadyReleased: true }));
    const cancelled = await handleRequest(deps({ cancel }), { method: "POST", url: "/pg-console/api/cancel", body: { executionId: "exec-1" } });
    expect(cancelled.status).toBe(200);
    expect(cancelled.body).toEqual({ ok: true, accepted: false });
    expect(cancel).toHaveBeenCalledWith({ executionId: "exec-1" });
    const released = await handleRequest(deps({ release }), { method: "POST", url: "/pg-console/api/release", body: { executionId: "exec-1" } });
    expect(released.status).toBe(200);
    expect(released.body).toEqual({ ok: true, alreadyReleased: true });
    expect(release).toHaveBeenCalledWith({ executionId: "exec-1" });
  });

  it("rejects the wrong method on the three lifecycle endpoints", async () => {
    for (const suffix of ["fetch", "cancel", "release"]) {
      const answer = await handleRequest(deps(), { method: "GET", url: `/pg-console/api/${suffix}` });
      expect(answer.status).toBe(405);
    }
  });

  it("refuses a duplicate executionId registration as a 400 before executing", async () => {
    const execute = vi.fn(deps().execute);
    const answer = await handleRequest(deps({ execute, executionExists: id => id === "exec-1" }), {
      method: "POST",
      url: "/pg-console/api/execute",
      body: validExecute,
    });
    expect(answer.status).toBe(400);
    expect(execute).not.toHaveBeenCalled();
  });
});

describe("the parsers", () => {
  it("accept a source-less execute only when every required field is present", () => {
    expect(typeof readExecute(validExecute)).toBe("object");
    expect(typeof readExecute({ ...validExecute, source: undefined })).toBe("string");
    expect(typeof readCell({ executionId: "e", row: 0, column: 0 })).toBe("object");
    expect(typeof readCell({ executionId: "e", row: 0, column: 0, result: 1 })).toBe("object");
    expect(typeof readCell({ executionId: "e", row: 0, column: 0, result: -1 })).toBe("string");
  });
});
