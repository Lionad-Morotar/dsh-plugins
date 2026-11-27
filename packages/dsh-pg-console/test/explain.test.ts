/**
 * `POST explain` against fake clients.
 *
 * The suite is about the envelope, not about PostgreSQL's planner: which
 * connection runs the statement, what GUCs are copied onto it, whether a
 * transaction is opened and rolled back, and what the history record says.
 * Those are the properties a live server cannot isolate, and the sandbox suite
 * only proves that the real server accepts the shape.
 */
import { describe, expect, it, vi } from "vitest";

import { createPerfService, explainEnvelope, validateExplainOptions } from "../src/host/perf.ts";
import type { ExplainFailure, ExplainResponse, ExplainRequest } from "../src/shared.ts";
import { fakeClient, fakeHistory, fakePools, fakeRegistry, fakeSession } from "./support/perf-harness.ts";

function pgError(code: string, message = "boom"): Error {
  const error = new Error(message);
  (error as { code?: string }).code = code;
  return error;
}

const PLAN = [{ Plan: { "Node Type": "Seq Scan", "Total Cost": 1.5, "Actual Total Time": 0.01, "Actual Loops": 3 } }];

function request(overrides: Partial<ExplainRequest> = {}): ExplainRequest {
  return {
    entryId: "entry-1",
    executionId: "ex-1",
    sql: "select count(*) from sandbox_parent",
    source: "perf",
    ...overrides,
  };
}

describe("the explain envelope", () => {
  it("spells ANALYZE only when it runs, and always asks for JSON", () => {
    expect(explainEnvelope("select 1", true, {})).toBe("EXPLAIN (ANALYZE, FORMAT JSON) select 1");
    expect(explainEnvelope("select 1", false, {})).toBe("EXPLAIN (FORMAT JSON) select 1");
    expect(explainEnvelope("select 1", true, { verbose: true, buffers: false })).toBe(
      "EXPLAIN (ANALYZE, VERBOSE true, BUFFERS false, FORMAT JSON) select 1",
    );
  });

  it("refuses the two option conflicts and unknown names", () => {
    expect(validateExplainOptions(true, { generic_plan: true })).toContain("GENERIC_PLAN");
    expect(validateExplainOptions(false, { wal: true })).toContain("WAL");
    expect(validateExplainOptions(false, { timing: false })).toContain("TIMING");
    expect(validateExplainOptions(false, { nope: true } as never)).toContain("unknown explain option");
    expect(validateExplainOptions(true, { verbose: true, buffers: true })).toBeUndefined();
  });
});

describe("POST explain", () => {
  it("runs ANALYZE on a dedicated connection, copies defaults, and rolls back", async () => {
    const dedicated = fakeClient(query => {
      if (query.text.startsWith("EXPLAIN")) return { rows: [[PLAN]] };
      return { rows: [] };
    });
    const session = fakeSession(fakeClient(() => ({ rows: [] })).client);
    const history = fakeHistory();
    const pools = fakePools({ clients: [dedicated.client] });
    const service = createPerfService({
      registry: fakeRegistry(),
      pools,
      sessions: session.registry,
      sessionDefaults: async () => ({ search_path: "public", statement_timeout: "120000" }),
      workspaceOf: async () => "/workspace/project",
      history,
      now: (() => {
        let clock = 0;
        return () => (clock += 5);
      })(),
    });

    const answer = (await service.explain(request({ analyze: true }))) as ExplainResponse;
    expect(answer.ok).toBe(true);
    expect(answer.analyzed).toBe(true);
    expect(answer.plan).toEqual(PLAN);
    expect(answer.historyId).toBe("hist-1");

    const texts = dedicated.queries.map(query => query.text);
    const applyIndex = texts.findIndex(text => text === "SELECT set_config($1, $2, false)");
    const beginIndex = texts.indexOf("BEGIN");
    const explainIndex = texts.findIndex(text => text.startsWith("EXPLAIN (ANALYZE, FORMAT JSON)"));
    const rollbackIndex = texts.indexOf("ROLLBACK");
    expect(applyIndex).toBeGreaterThanOrEqual(0);
    expect(beginIndex).toBeGreaterThan(applyIndex);
    expect(explainIndex).toBeGreaterThan(beginIndex);
    expect(rollbackIndex).toBeGreaterThan(explainIndex);
    expect(dedicated.queries.find(query => query.text === "SELECT set_config($1, $2, false)")?.values).toEqual([
      "search_path",
      "public",
    ]);
    expect(dedicated.released()).toBe(true);

    expect(history.items).toHaveLength(1);
    expect(history.items[0]).toMatchObject({
      source: "perf",
      status: "ok",
      sql: "EXPLAIN (ANALYZE, FORMAT JSON) select count(*) from sandbox_parent",
    });
    // The field is present as false, which is what the history panel's
    // "loadable" rule keys on; an absent field would read as unknown.
    expect(history.items[0]?.parameterized).toBe(false);
    // No DSH session id means no workspace to name; the recorder must not guess one.
    expect(history.items[0]?.workspace).toBeUndefined();
  });

  it("copies the live session's effective GUCs and never runs on its connection", async () => {
    const sessionClient = fakeClient(query => {
      if (query.text.includes("current_setting")) {
        return { rows: [["sandbox_schema", "none", "30000", "5000", "0", "read committed", "UTC", "4MB"]] };
      }
      return { rows: [] };
    });
    const dedicated = fakeClient(query => (query.text.startsWith("EXPLAIN") ? { rows: [[PLAN]] } : { rows: [] }));
    const session = fakeSession(sessionClient.client);
    const history = fakeHistory();
    const service = createPerfService({
      registry: fakeRegistry(),
      pools: fakePools({ clients: [dedicated.client] }),
      sessions: session.registry,
      sessionDefaults: async () => {
        throw new Error("the live session's values must win");
      },
      workspaceOf: async () => "/workspace/project",
      history,
    });

    const answer = (await service.explain(request({ analyze: true, sessionId: "session-1" }))) as ExplainResponse;
    expect(answer.ok).toBe(true);
    expect(sessionClient.queries.every(query => !query.text.startsWith("EXPLAIN"))).toBe(true);
    expect(dedicated.queries.some(query => query.text === "SELECT set_config($1, $2, false)" && query.values?.[0] === "search_path")).toBe(true);
    // Workspace provenance now belongs to the history service (it resolves the
    // session itself); the perf surface only settles the facts.
    expect(history.items[0]?.source).toBe("perf");
    expect(history.items[0]?.id).toBe(answer.historyId);
  });

  it("never turns the live session's inactive role into SET ROLE on the copy", async () => {
    // `current_setting('role')` answers "none" until something switches role.
    // Copying that literally would make the dedicated connection run
    // `SET ROLE "none"`, which PostgreSQL refuses before the plan starts.
    const sessionClient = fakeClient(query => {
      if (query.text.includes("current_setting")) {
        return { rows: [["sandbox_schema", "none", "30000", "5000", "0", "read committed", "UTC", "4MB"]] };
      }
      return { rows: [] };
    });
    const dedicated = fakeClient(query => (query.text.startsWith("EXPLAIN") ? { rows: [[PLAN]] } : { rows: [] }));
    const session = fakeSession(sessionClient.client);
    const service = createPerfService({
      registry: fakeRegistry(),
      pools: fakePools({ clients: [dedicated.client] }),
      sessions: session.registry,
      sessionDefaults: async () => ({}),
      history: fakeHistory(),
    });

    const answer = (await service.explain(request({ analyze: true, sessionId: "session-1" }))) as ExplainResponse;
    expect(answer.ok).toBe(true);
    expect(dedicated.queries.some(query => query.text.startsWith("SET ROLE"))).toBe(false);
    expect(dedicated.queries.some(query => query.text === "SELECT set_config($1, $2, false)" && query.values?.[0] === "search_path")).toBe(
      true,
    );
  });

  it("refuses a second request that arrives while the same id is reserved", async () => {
    let release: (() => void) | undefined;
    const gate = new Promise<void>(resolve => {
      release = resolve;
    });
    const sessionClient = fakeClient(query => {
      if (query.text.startsWith("EXPLAIN")) {
        return (async () => {
          await gate;
          return { rows: [[PLAN]] };
        })() as unknown as Promise<never>;
      }
      return { rows: [] };
    });
    const session = fakeSession(sessionClient.client);
    const service = createPerfService({
      registry: fakeRegistry(),
      pools: fakePools({ clients: [fakeClient(() => ({ rows: [] })).client] }),
      sessions: session.registry,
      sessionDefaults: async () => ({}),
      history: fakeHistory(),
    });

    // The first call reserves the id before its first await; the second must be
    // refused without touching a connection.
    const first = service.explain(request({ sessionId: "session-1" }));
    const second = (await service.explain(request({ sessionId: "session-1" }))) as ExplainFailure;
    expect(second.ok).toBe(false);
    expect(second.error).toMatchObject({ kind: "gateway", code: "duplicate-execution-id" });

    release?.();
    const answer = (await first) as ExplainResponse;
    expect(answer.ok).toBe(true);
    // The reservation is released with the request: the id is usable again.
    expect(service.executionExists("ex-1")).toBe(false);
    const third = (await service.explain(request({ sessionId: "session-1" }))) as ExplainResponse;
    expect(third.ok).toBe(true);
  });

  it("runs plain EXPLAIN on the reader's pinned connection without a transaction", async () => {
    const sessionClient = fakeClient(query => (query.text.startsWith("EXPLAIN") ? { rows: [[PLAN]] } : { rows: [] }));
    const session = fakeSession(sessionClient.client);
    const pools = fakePools({ clients: [fakeClient(() => ({ rows: [] })).client] });
    const history = fakeHistory();
    const service = createPerfService({
      registry: fakeRegistry(),
      pools,
      sessions: session.registry,
      sessionDefaults: async () => ({}),
      history,
    });

    const answer = (await service.explain(request({ sessionId: "session-1" }))) as ExplainResponse;
    expect(answer.ok).toBe(true);
    expect(answer.analyzed).toBe(false);
    const texts = sessionClient.queries.map(query => query.text);
    expect(texts.some(text => text.startsWith("EXPLAIN (FORMAT JSON)"))).toBe(true);
    expect(texts).not.toContain("BEGIN");
    expect(texts).not.toContain("ROLLBACK");
    expect(history.items[0]?.status).toBe("ok");
  });

  it("records the failure with its SQLSTATE and still returns the history id", async () => {
    const dedicated = fakeClient(query => {
      if (query.text === "BEGIN") return { rows: [] };
      if (query.text.startsWith("EXPLAIN")) return pgError("42P01", 'relation "missing" does not exist');
      return { rows: [] };
    });
    const history = fakeHistory();
    const service = createPerfService({
      registry: fakeRegistry(),
      pools: fakePools({ clients: [dedicated.client] }),
      sessions: fakeSession(fakeClient(() => ({ rows: [] })).client).registry,
      sessionDefaults: async () => ({}),
      history,
    });

    const answer = (await service.explain(request({ analyze: true, sql: "select * from missing" }))) as ExplainFailure;
    expect(answer.ok).toBe(false);
    expect(answer.error).toMatchObject({ kind: "pg", sqlState: "42P01" });
    expect(answer.historyId).toBe("hist-1");
    expect(history.items[0]).toMatchObject({
      source: "perf",
      status: "error",
      sqlState: "42P01",
      sql: "EXPLAIN (ANALYZE, FORMAT JSON) select * from missing",
    });
    expect(dedicated.queries.map(query => query.text)).toContain("ROLLBACK");
  });

  it("marks a parameterized run as not loadable and keeps the placeholders", async () => {
    const dedicated = fakeClient(query => (query.text.startsWith("EXPLAIN") ? { rows: [[PLAN]] } : { rows: [] }));
    const history = fakeHistory();
    const service = createPerfService({
      registry: fakeRegistry(),
      pools: fakePools({ clients: [dedicated.client] }),
      sessions: fakeSession(fakeClient(() => ({ rows: [] })).client).registry,
      sessionDefaults: async () => ({}),
      history,
    });

    await service.explain(request({ analyze: true, sql: "select * from sandbox_parent where id = $1", params: [1] }));
    expect(history.items[0]?.parameterized).toBe(true);
    expect(history.items[0]?.sql).toContain("$1");
    const explainQuery = dedicated.queries.find(query => query.text.startsWith("EXPLAIN"));
    expect(explainQuery?.values).toEqual([1]);
  });

  it("refuses an invalid option combination without opening a connection", async () => {
    const pools = fakePools({ clients: [fakeClient(() => ({ rows: [] })).client] });
    const service = createPerfService({
      registry: fakeRegistry(),
      pools,
      sessions: fakeSession(fakeClient(() => ({ rows: [] })).client).registry,
      sessionDefaults: async () => ({}),
      history: fakeHistory(),
    });
    const answer = (await service.explain(request({ analyze: true, options: { generic_plan: true } }))) as ExplainFailure;
    expect(answer.ok).toBe(false);
    expect(answer.error).toMatchObject({ kind: "gateway", code: "invalid-explain-options" });
    expect(answer.historyId).toBeUndefined();
  });

  it("refuses a degraded session before acquiring a connection", async () => {
    const session = fakeSession(fakeClient(() => ({ rows: [] })).client);
    session.record.degraded = { failedGuc: { name: "role", message: "role missing" } };
    const pools = fakePools({ clients: [fakeClient(() => ({ rows: [] })).client] });
    const service = createPerfService({
      registry: fakeRegistry(),
      pools,
      sessions: session.registry,
      sessionDefaults: async () => ({}),
      history: fakeHistory(),
    });
    const answer = (await service.explain(request({ analyze: true, sessionId: "session-1" }))) as ExplainFailure;
    expect(answer.ok).toBe(false);
    expect(answer.error).toMatchObject({ kind: "gateway", code: "sql-session-degraded" });
    expect(pools.acquires()).toBe(0);
    expect(answer.historyId).toBeUndefined();
  });

  it("cancels a running explain through the shared ledger", async () => {
    let rejectExplain: ((error: Error) => void) | undefined;
    const dedicated = fakeClient(query => {
      if (query.text.startsWith("EXPLAIN")) {
        return new Promise<never>((_resolve, reject) => {
          rejectExplain = reject;
        });
      }
      return { rows: [] };
    });
    const pools = fakePools({ clients: [dedicated.client] });
    const history = fakeHistory();
    const service = createPerfService({
      registry: fakeRegistry(),
      pools,
      sessions: fakeSession(fakeClient(() => ({ rows: [] })).client).registry,
      sessionDefaults: async () => ({}),
      history,
    });

    const pending = service.explain(request({ analyze: true })) as Promise<ExplainFailure>;
    await vi.waitFor(() => expect(service.executionExists("ex-1")).toBe(true));
    expect(pools.cancels()).toBe(0);
    const cancel = await service.cancel("ex-1");
    expect(cancel).toEqual({ ok: true, accepted: true });
    expect(pools.cancels()).toBe(1);

    rejectExplain?.(pgError("57014", "canceling statement due to user request"));
    const answer = await pending;
    expect(answer.ok).toBe(false);
    expect(answer.error).toMatchObject({ kind: "pg", sqlState: "57014", canceled: true });
    expect(history.items[0]?.status).toBe("canceled");
    expect(service.executionExists("ex-1")).toBe(false);
  });
});
