/**
 * The F group's wire boundary: three endpoints, two of them writes.
 *
 * Shapes are the subject. A query parameter that is missing or malformed is a
 * protocol error (400); an entry that does not exist is a domain answer (200
 * with `entry-not-found`), because that is something the reader asked about
 * rather than a broken request. The pagination cursor is a string id, and the
 * page size is bounded here so the service never has to invent a clamp.
 */
import { describe, expect, it, vi } from "vitest";

import { handleRequest, type PgConsoleRouteDeps } from "../src/host/routes.ts";
import type { RegistryService } from "../src/host/registry.ts";
import type { HistoryService } from "../src/host/history.ts";
import type { SessionService } from "../src/host/session-service.ts";

const notUsed = { ok: false as const, error: { kind: "gateway" as const, code: "driver-unavailable" as const, message: "not used" } };
const unusedWrite = {
  write: async () => ({ ok: false, body: { ...notUsed, repository: "unknown" as const } }),
  catalog: async () => notUsed,
  cancel: async () => ({ ok: true as const, accepted: false }),
  executionExists: () => false,
  close: async () => undefined,
};

function deps(history: Partial<HistoryService>): PgConsoleRouteDeps {
  return {
    registry: {} as unknown as RegistryService,
    introspect: { schema: async () => notUsed, ddl: async () => notUsed },
    write: unusedWrite,
    perf: {
      perfStats: async () => notUsed,
      explain: async () => notUsed,
      status: async () => notUsed,
      cancel: async () => ({ ok: true as const, accepted: false }),
      executionExists: () => false,
    },
    session: {
      openFor: async () => {
        throw new Error("not used");
      },
      open: async () => notUsed,
      get: async () => notUsed,
      close: async () => ({ ok: true }),
      readConfig: async () => notUsed,
      saveConfig: async () => notUsed,
      resolve: async () => ({}),
      apply: async () => ({ applied: {} }),
    } satisfies SessionService,
    history: {
      record: async () => undefined,
      read: async () => ({ ok: true, items: [], total: 0, hasMore: false, storage: "domain" }),
      delete: async () => ({ ok: true }),
      clear: async () => ({ ok: true, deleted: 0 }),
      ...history,
    },
    envCandidates: async () => [],
    resolveEnv: async () => {
      throw new Error("not used");
    },
    probe: async () => ({ ok: true, body: {} }),
    listDatabases: async () => ({ ok: true, body: {} }),
    execute: async () => ({ ok: false, body: notUsed }),
    fetch: async () => ({ ok: false, body: notUsed }),
    cell: async () => ({ ok: false, body: notUsed }),
    cancel: async () => ({ ok: true, accepted: false }),
    release: async () => ({ ok: true }),
    executionExists: () => false,
    version: "0.1.0",
  };
}

const url = (suffix: string): string => `/pg-console/api/${suffix}`;

describe("GET history", () => {
  it("forwards the entry, the page size and the keyset cursor", async () => {
    const read = vi.fn(async () => ({ ok: true as const, items: [], total: 0, hasMore: false, storage: "data" as const }));
    const answer = await handleRequest(deps({ read }), {
      method: "GET",
      url: url("history?entryId=entry-1&limit=20&before=h-42"),
    });
    expect(answer.status).toBe(200);
    expect(read).toHaveBeenCalledWith({ entryId: "entry-1", limit: 20, before: "h-42" });
  });

  it("defaults the page size and cursor when they are absent", async () => {
    const read = vi.fn(async () => ({ ok: true as const, items: [], total: 0, hasMore: false, storage: "domain" as const }));
    await handleRequest(deps({ read }), { method: "GET", url: url("history?entryId=entry-1") });
    expect(read).toHaveBeenCalledWith({ entryId: "entry-1" });
  });

  it("names a missing entryId as a protocol error", async () => {
    const answer = await handleRequest(deps({}), { method: "GET", url: url("history") });
    expect(answer.status).toBe(400);
    expect(answer.body).toMatchObject({ error: { kind: "protocol" } });
  });

  it("refuses a page size that is not a positive integer", async () => {
    for (const limit of ["0", "-3", "abc", "1.5"]) {
      const answer = await handleRequest(deps({}), { method: "GET", url: url(`history?entryId=entry-1&limit=${limit}`) });
      expect(answer.status).toBe(400);
    }
  });

  it("answers an unknown entry as a 200 domain error, not a broken request", async () => {
    const answer = await handleRequest(
      deps({ read: async () => ({ ok: false, error: { kind: "gateway", code: "entry-not-found", message: "no entry" } }) }),
      { method: "GET", url: url("history?entryId=entry-missing") },
    );
    expect(answer.status).toBe(200);
    expect(answer.body).toMatchObject({ ok: false, error: { code: "entry-not-found" } });
  });

  it("rejects a non-GET method", async () => {
    const answer = await handleRequest(deps({}), { method: "POST", url: url("history?entryId=entry-1"), body: {} });
    expect(answer.status).toBe(405);
  });
});

describe("POST history/delete", () => {
  it("forwards the entry and the item id", async () => {
    const remove = vi.fn(async () => ({ ok: true as const }));
    const answer = await handleRequest(deps({ delete: remove }), {
      method: "POST",
      url: url("history/delete"),
      body: { entryId: "entry-1", id: "h-7" },
    });
    expect(answer.status).toBe(200);
    expect(remove).toHaveBeenCalledWith({ entryId: "entry-1", id: "h-7" });
  });

  it("requires both fields", async () => {
    expect((await handleRequest(deps({}), { method: "POST", url: url("history/delete"), body: { id: "h-7" } })).status).toBe(400);
    expect((await handleRequest(deps({}), { method: "POST", url: url("history/delete"), body: { entryId: "entry-1" } })).status).toBe(400);
  });

  it("passes a history-not-found refusal through at 200", async () => {
    const answer = await handleRequest(
      deps({ delete: async () => ({ ok: false, error: { kind: "gateway", code: "history-not-found", message: "gone" } }) }),
      { method: "POST", url: url("history/delete"), body: { entryId: "entry-1", id: "h-404" } },
    );
    expect(answer.status).toBe(200);
    expect(answer.body).toMatchObject({ ok: false, error: { code: "history-not-found" } });
  });
});

describe("POST history/clear", () => {
  it("forwards the entry and reports the deleted count", async () => {
    const clear = vi.fn(async () => ({ ok: true as const, deleted: 12 }));
    const answer = await handleRequest(deps({ clear }), { method: "POST", url: url("history/clear"), body: { entryId: "entry-1" } });
    expect(answer.status).toBe(200);
    expect(clear).toHaveBeenCalledWith("entry-1");
    expect(answer.body).toEqual({ ok: true, deleted: 12 });
  });

  it("requires the entry", async () => {
    const answer = await handleRequest(deps({}), { method: "POST", url: url("history/clear"), body: {} });
    expect(answer.status).toBe(400);
  });
});
