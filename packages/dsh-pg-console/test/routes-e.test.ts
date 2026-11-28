/**
 * The E group's wire boundary.
 *
 * Shapes are the subject: required fields, method mismatches, and the line
 * between a malformed body (400) and a semantic refusal (200 with the gateway
 * envelope). The gate that refuses a non-whitelisted GUC lives in the service,
 * so this suite only proves the request reaches it intact — including the
 * empty map, which is how the panel clears a saved default.
 */
import { describe, expect, it, vi } from "vitest";

import type { SessionConfigSaveRequest } from "../src/shared.ts";
import { handleRequest, readGucMap, type PgConsoleRouteDeps } from "../src/host/routes.ts";
import type { RegistryService } from "../src/host/registry.ts";
import type { SessionService } from "../src/host/session-service.ts";
import { unusedPerfService } from "./support/perf-stub.ts";
import { unusedHistoryService } from "./support/history-stub.ts";
import { unusedWriteService } from "./support/write-stub.ts";

function deps(session: Partial<SessionService>): PgConsoleRouteDeps {
  return {
    registry: {} as unknown as RegistryService,
    introspect: {
      schema: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
      ddl: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
    },
    perf: unusedPerfService(),
    session: {
      openFor: async () => {
        throw new Error("not used");
      },
      open: async () => ({ ok: false, error: { kind: "gateway", code: "sql-session-not-found", message: "not used" } }),
      get: async () => ({ ok: false, error: { kind: "gateway", code: "sql-session-not-found", message: "not used" } }),
      close: async () => ({ ok: true }),
      readConfig: async () => ({ ok: false, error: { kind: "gateway", code: "entry-not-found", message: "not used" } }),
      saveConfig: async () => ({ ok: false, error: { kind: "gateway", code: "entry-not-found", message: "not used" } }),
      resolve: async () => ({}),
      apply: async () => ({ applied: {} }),
      ...session,
    },
    history: unusedHistoryService(),
    envCandidates: async () => [],
    resolveEnv: async () => {
      throw new Error("not used");
    },
    probe: async () => ({ ok: true, body: {} }),
    listDatabases: async () => ({ ok: true, body: {} }),
    execute: async () => ({ ok: false, body: { ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } } }),
    fetch: async () => ({ ok: false, body: { ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } } }),
    cell: async () => ({ ok: false, body: { ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } } }),
    cancel: async () => ({ ok: true, accepted: false }),
    release: async () => ({ ok: true }),
    executionExists: () => false,
    write: unusedWriteService(),
    version: "0.1.0",
  };
}

const url = (suffix: string): string => `/pg-console/api/${suffix}`;

describe("POST sql-session/open", () => {
  it("forwards entry and DSH session and returns the service answer at 200", async () => {
    const open = vi.fn(async () => ({ ok: true as const, sqlSessionId: "sql-1", gucs: { search_path: "public" }, transaction: { status: "I" as const }, backendPid: 42 }));
    const answer = await handleRequest(deps({ open }), { method: "POST", url: url("sql-session/open"), body: { entryId: "entry-1", sessionId: "chat-1" } });
    expect(answer.status).toBe(200);
    expect(open).toHaveBeenCalledWith({ entryId: "entry-1", sessionId: "chat-1" });
    expect(answer.body).toMatchObject({ ok: true, sqlSessionId: "sql-1" });
  });

  it("requires both fields and the POST method", async () => {
    const open = vi.fn();
    expect((await handleRequest(deps({ open }), { method: "POST", url: url("sql-session/open"), body: { entryId: "entry-1" } })).status).toBe(400);
    expect((await handleRequest(deps({ open }), { method: "GET", url: url("sql-session/open") })).status).toBe(405);
    expect(open).not.toHaveBeenCalled();
  });
});

describe("GET sql-session", () => {
  it("requires sqlSessionId and passes it through", async () => {
    const get = vi.fn(async () => ({ ok: true as const, entryId: "entry-1", state: "idle" as const, gucs: {}, transaction: { status: "I" as const } }));
    const answer = await handleRequest(deps({ get }), { method: "GET", url: url("sql-session?sqlSessionId=sql-1") });
    expect(answer.status).toBe(200);
    expect(get).toHaveBeenCalledWith("sql-1");
    expect((await handleRequest(deps({ get }), { method: "GET", url: url("sql-session") })).status).toBe(400);
  });
});

describe("POST sql-session/close", () => {
  it("is a POST with a sqlSessionId and is idempotent at the service", async () => {
    const close = vi.fn(async () => ({ ok: true as const }));
    const answer = await handleRequest(deps({ close }), { method: "POST", url: url("sql-session/close"), body: { sqlSessionId: "sql-1" } });
    expect(answer).toEqual({ status: 200, body: { ok: true } });
    expect(close).toHaveBeenCalledWith("sql-1");
    expect((await handleRequest(deps({ close }), { method: "POST", url: url("sql-session/close"), body: {} })).status).toBe(400);
  });
});

describe("GET session-config", () => {
  it("requires entryId and returns the stored map with its tier", async () => {
    const readConfig = vi.fn(async () => ({ ok: true as const, gucs: { statement_timeout: "5s" }, storage: "domain" as const }));
    const answer = await handleRequest(deps({ readConfig }), { method: "GET", url: url("session-config?entryId=entry-1") });
    expect(answer.status).toBe(200);
    expect(readConfig).toHaveBeenCalledWith("entry-1");
    expect((await handleRequest(deps({ readConfig }), { method: "GET", url: url("session-config") })).status).toBe(400);
  });
});

describe("POST session-config/save", () => {
  it("passes the map through, including an empty map that clears it", async () => {
    const saveConfig = vi.fn(async (_entryId: string, _gucs: SessionConfigSaveRequest["gucs"]) => ({ ok: true as const, storage: "domain" as const, applied: [] }));
    const saved = await handleRequest(deps({ saveConfig }), {
      method: "POST",
      url: url("session-config/save"),
      body: { entryId: "entry-1", gucs: { search_path: "public, drizzle" } },
    });
    expect(saved.status).toBe(200);
    expect(saveConfig).toHaveBeenCalledWith("entry-1", { search_path: "public, drizzle" });

    await handleRequest(deps({ saveConfig }), { method: "POST", url: url("session-config/save"), body: { entryId: "entry-1", gucs: {} } });
    expect(saveConfig).toHaveBeenLastCalledWith("entry-1", {});
  });

  it("sends a non-whitelisted name to the service rather than failing the shape", async () => {
    const saveConfig = vi.fn(async () => ({ ok: false as const, error: { kind: "gateway" as const, code: "invalid-guc" as const, message: "refused" } }));
    const answer = await handleRequest(deps({ saveConfig }), {
      method: "POST",
      url: url("session-config/save"),
      body: { entryId: "entry-1", gucs: { default_transaction_read_only: "off" } },
    });
    expect(answer.status).toBe(200);
    expect(answer.body).toMatchObject({ ok: false, error: { code: "invalid-guc" } });
    expect(saveConfig).toHaveBeenCalled();
  });

  it("rejects a non-string value as a protocol error", async () => {
    const saveConfig = vi.fn();
    const answer = await handleRequest(deps({ saveConfig }), {
      method: "POST",
      url: url("session-config/save"),
      body: { entryId: "entry-1", gucs: { statement_timeout: 5000 } },
    });
    expect(answer.status).toBe(400);
    expect(saveConfig).not.toHaveBeenCalled();
  });
});

describe("readGucMap", () => {
  it("treats an absent field as the empty map and names the offending value", () => {
    expect(readGucMap(undefined)).toEqual({});
    expect(readGucMap({})).toEqual({});
    expect(readGucMap({ role: "sandbox_role" })).toEqual({ role: "sandbox_role" });
    expect(readGucMap({ role: 3 })).toContain("gucs.role");
    expect(readGucMap([1, 2])).toContain("gucs must be an object");
  });
});
