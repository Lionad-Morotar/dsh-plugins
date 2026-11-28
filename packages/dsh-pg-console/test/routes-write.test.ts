/**
 * The G group's wire boundary.
 *
 * Two facts are the subject: a malformed body is a 400 protocol answer, and a
 * well-formed batch that the gateway refuses is HTTP 200 with the domain
 * envelope (ticket 11's boundary). The write mechanism itself is covered by the
 * planner and service suites.
 */
import { describe, expect, it, vi } from "vitest";

import type { WriteCatalogResponse, WriteFailure, WriteRequest, WriteResponse } from "../src/shared.ts";
import { handleRequest, type PgConsoleRouteDeps } from "../src/host/routes.ts";
import type { WriteService } from "../src/host/write.ts";

function deps(write: Partial<WriteService> = {}, executionExists = false): PgConsoleRouteDeps {
  const service: WriteService = {
    write: async (request: WriteRequest) => ({
      ok: true,
      body: {
        ok: true,
        executionId: request.executionId,
        results: [],
        session: { sqlSessionId: "sql-1", transaction: { status: "I" } },
        durationMs: 1,
        historyId: "hist-1",
      } satisfies WriteResponse,
    }),
    catalog: async query => ({
      ok: true,
      catalog: {
        schema: query.schema,
        table: query.table,
        relkind: "r",
        writable: true,
        key: { kind: "primary", columns: ["id"] },
        columns: [],
        foreignKeys: [],
      },
    } satisfies WriteCatalogResponse),
    cancel: async () => ({ ok: true, accepted: false }),
    executionExists: () => false,
    close: async () => undefined,
    ...write,
  };
  return { write: service, executionExists: () => executionExists } as unknown as PgConsoleRouteDeps;
}

function call(routeDeps: PgConsoleRouteDeps, method: string, path: string, body?: unknown): Promise<{ status: number; body: unknown }> {
  return handleRequest(routeDeps, { method, url: `/pg-console/api/${path}`, body });
}

const batch = {
  entryId: "entry-1",
  sessionId: "session-a",
  executionId: "exec-1",
  intents: [{ op: "insert", schema: "public", table: "todos", values: { title: "one" } }],
};

describe("POST write", () => {
  it("passes the parsed batch to the service and answers 200", async () => {
    const write = vi.fn(async (request: WriteRequest) => ({
      ok: true as const,
      body: {
        ok: true as const,
        executionId: request.executionId,
        results: [{ intentIndex: 0, op: "insert" as const, command: "INSERT 0 1", rowCount: 1, returning: { id: "u1" } }],
        session: { sqlSessionId: "sql-1", transaction: { status: "I" as const } },
        durationMs: 4,
        historyId: "hist-9",
      },
    }));
    const answer = await call(deps({ write }), "POST", "write", batch);
    expect(answer.status).toBe(200);
    expect(write).toHaveBeenCalledWith(expect.objectContaining({ executionId: "exec-1", intents: expect.arrayContaining([expect.objectContaining({ op: "insert" })]) }));
  });

  it("answers a domain refusal with 200 and the envelope inside", async () => {
    const failure: WriteFailure = {
      ok: false,
      error: { kind: "gateway", code: "invalid-write-intent", message: "required columns are missing: title", context: { reason: "missing-fields" } },
      repository: "unchanged",
      failedIndex: 0,
      executionId: "exec-1",
      historyId: "hist-1",
    };
    const answer = await call(deps({ write: async () => ({ ok: false, body: failure }) }), "POST", "write", batch);
    expect(answer.status).toBe(200);
    expect(answer.body).toEqual(failure);
  });

  it("refuses a broken body as a protocol error", async () => {
    const missing = await call(deps(), "POST", "write", { entryId: "e", sessionId: "s", executionId: "x", intents: [] });
    expect(missing.status).toBe(400);
    const rawSql = await call(deps(), "POST", "write", { ...batch, intents: [{ op: "sql", sql: "delete from todos" }] });
    expect(rawSql.status).toBe(400);
    const noOriginal = await call(deps(), "POST", "write", {
      ...batch,
      intents: [{ op: "update", schema: "public", table: "todos", key: { id: 1 }, set: { title: "x" } }],
    });
    expect(noOriginal.status).toBe(400);
  });

  it("refuses a reused execution id as a protocol error", async () => {
    const answer = await call(deps({}, true), "POST", "write", batch);
    expect(answer.status).toBe(400);
    expect((answer.body as { error: { kind: string } }).error.kind).toBe("protocol");
  });

  it("rejects a GET", async () => {
    const answer = await call(deps(), "GET", "write");
    expect(answer.status).toBe(405);
  });
});

describe("GET write-catalog", () => {
  it("answers the catalog for a named table", async () => {
    const answer = await call(deps(), "GET", "write-catalog?entryId=e1&schema=public&table=todos");
    expect(answer.status).toBe(200);
    expect(answer.body).toMatchObject({ ok: true, catalog: { schema: "public", table: "todos", writable: true } });
  });

  it("requires entryId, schema and table", async () => {
    expect((await call(deps(), "GET", "write-catalog?schema=public&table=todos")).status).toBe(400);
    expect((await call(deps(), "GET", "write-catalog?entryId=e1&table=todos")).status).toBe(400);
    expect((await call(deps(), "GET", "write-catalog?entryId=e1&schema=public")).status).toBe(400);
  });

  it("passes a domain refusal through as 200", async () => {
    const answer = await call(
      deps({ catalog: async () => ({ ok: false, error: { kind: "gateway", code: "entry-not-found", message: "no entry e1" } }) }),
      "GET",
      "write-catalog?entryId=e1&schema=public&table=todos",
    );
    expect(answer.status).toBe(200);
    expect(answer.body).toMatchObject({ ok: false, error: { code: "entry-not-found" } });
  });
});
