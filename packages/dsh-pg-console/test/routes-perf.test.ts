/**
 * The C/D wire boundary for status, perf-stats and explain.
 *
 * Shapes are the subject: required query parameters, the sort whitelist, the
 * line between a malformed body (400) and a semantic refusal (200), and the
 * duplicate-id rule. The services are stubs; the behaviour behind them lives in
 * their own suites.
 */
import { describe, expect, it, vi } from "vitest";

import { handleRequest, type PgConsoleRouteDeps } from "../src/host/routes.ts";
import type { PerfService } from "../src/host/perf.ts";
import { unusedPerfService } from "./support/perf-stub.ts";
import { unusedSessionService } from "./support/session-stub.ts";
import { unusedWriteService } from "./support/write-stub.ts";
import type { RegistryService } from "../src/host/registry.ts";

const notUsed = { ok: false as const, error: { kind: "gateway" as const, code: "driver-unavailable" as const, message: "not used" } };

function deps(perf: Partial<PerfService> = {}, executionExists = false): PgConsoleRouteDeps {
  return {
    registry: {} as unknown as RegistryService,
    introspect: {} as never,
    history: {
      record: async () => undefined,
      read: async () => notUsed,
      delete: async () => notUsed,
      clear: async () => notUsed,
    },
    perf: { ...unusedPerfService(), ...perf },
    session: unusedSessionService(),
    envCandidates: async () => [],
    resolveEnv: async () => ({ password: "", database: "" }) as never,
    probe: async () => ({ ok: true, body: {} }),
    listDatabases: async () => ({ ok: true, body: {} }),
    execute: async () => ({ ok: false, body: { ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } } }),
    fetch: async () => ({ ok: false, body: { ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } } }),
    cell: async () => ({ ok: false, body: { ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } } }),
    cancel: async () => ({ ok: true, accepted: false }),
    release: async () => ({ ok: true }),
    executionExists: () => executionExists,
    write: unusedWriteService(),
    version: "0.1.0",
  };
}

function call(d: PgConsoleRouteDeps, method: string, path: string, body?: unknown) {
  return handleRequest(d, { method, url: `/pg-console/api/${path}`, ...(body === undefined ? {} : { body }) });
}

describe("GET status and perf-stats", () => {
  it("requires entryId on both", async () => {
    expect((await call(deps(), "GET", "status")).status).toBe(400);
    expect((await call(deps(), "GET", "perf-stats")).status).toBe(400);
  });

  it("refuses a non-GET method", async () => {
    expect((await call(deps(), "POST", "status")).status).toBe(405);
    expect((await call(deps(), "POST", "perf-stats")).status).toBe(405);
  });

  it("passes a parsed perf query through and validates its parameters", async () => {
    const perfStats = vi.fn(async () => ({ ok: true as const, rows: [], total: 0 }));
    const answer = await call(deps({ perfStats }), "GET", "perf-stats?entryId=e1&sort=rows&order=asc&limit=25");
    expect(answer.status).toBe(200);
    expect(perfStats).toHaveBeenCalledWith({ entryId: "e1", sort: "rows", order: "asc", limit: 25 });

    expect((await call(deps(), "GET", "perf-stats?entryId=e1&sort=query")).status).toBe(400);
    expect((await call(deps(), "GET", "perf-stats?entryId=e1&order=up")).status).toBe(400);
    expect((await call(deps(), "GET", "perf-stats?entryId=e1&limit=0")).status).toBe(400);
    expect((await call(deps(), "GET", "perf-stats?entryId=e1&limit=1001")).status).toBe(400);
    expect((await call(deps(), "GET", "perf-stats?entryId=e1&limit=2.5")).status).toBe(400);
  });
});

describe("POST explain", () => {
  it("parses the request and hands it to the service", async () => {
    const explain = vi.fn(async () => ({ ok: true as const, executionId: "x", plan: [], analyzed: false, durationMs: 1, historyId: "h1" }));
    const answer = await call(deps({ explain }), "POST", "explain", {
      entryId: "e1",
      sessionId: "s1",
      executionId: "x",
      sql: "select 1",
      source: "perf",
      analyze: true,
      options: { verbose: true },
    });
    expect(answer.status).toBe(200);
    expect(explain).toHaveBeenCalledWith({
      entryId: "e1",
      sessionId: "s1",
      executionId: "x",
      sql: "select 1",
      source: "perf",
      analyze: true,
      options: { verbose: true },
    });
  });

  it("refuses shape problems with 400 and semantic ones with the service's 200 envelope", async () => {
    expect((await call(deps(), "POST", "explain", { sql: "select 1", source: "perf" })).status).toBe(400);
    expect((await call(deps(), "POST", "explain", { entryId: "e", executionId: "x", sql: "s", source: "repl" })).status).toBe(400);
    expect((await call(deps(), "POST", "explain", { entryId: "e", executionId: "x", sql: "s", source: "perf", options: { nope: true } })).status).toBe(400);
    expect((await call(deps(), "POST", "explain", { entryId: "e", executionId: "x", sql: "s", source: "perf", options: { wal: "yes" } })).status).toBe(400);

    const invalid = vi.fn(async () => ({ ok: false as const, error: { kind: "gateway" as const, code: "invalid-explain-options" as const, message: "nope" } }));
    const answer = await call(deps({ explain: invalid }), "POST", "explain", {
      entryId: "e",
      executionId: "x",
      sql: "s",
      source: "perf",
      analyze: true,
      options: { generic_plan: true },
    });
    expect(answer).toMatchObject({ status: 200, body: { ok: false, error: { code: "invalid-explain-options" } } });
  });

  it("treats a duplicate execution id as a protocol error", async () => {
    const explain = vi.fn(async () => ({ ok: true as const, executionId: "x", plan: [], analyzed: false, durationMs: 1, historyId: "h1" }));
    const answer = await call(deps({ explain }, true), "POST", "explain", { entryId: "e", executionId: "x", sql: "s", source: "perf" });
    expect(answer.status).toBe(400);
    expect(explain).not.toHaveBeenCalled();
  });

});
