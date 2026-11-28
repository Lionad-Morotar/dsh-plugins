/**
 * The performance surface against a real server.
 *
 * Only PostgreSQL can answer the parts this slice is about: whether
 * `pg_stat_statements` returns the pinned column types, whether a login without
 * `pg_read_all_stats` really gets the text-restricted answer, whether the
 * ANALYZE envelope really rolls its writes back, and whether copying
 * `search_path` onto the dedicated connection really changes which table the
 * plan scans.
 *
 * Gated on `PG_CONSOLE_SANDBOX_URL`, which only `scripts/sandbox.mjs` sets.
 */
import { afterAll, describe, expect, it } from "vitest";

import type { ConnectionTarget, ExplainFailure, ExplainResponse, PerfStatsResponse, StatusResponse } from "../../src/shared.ts";
import { createHistoryService, type HistoryService } from "../../src/host/history.ts";
import { createPerfService, type PerfService } from "../../src/host/perf.ts";
import { createPoolRegistry, type PoolRegistry } from "../../src/host/pool.ts";
import type { RegistryService } from "../../src/host/registry.ts";
import { createSqlSessionRegistry, type SqlSessionRegistry } from "../../src/host/session.ts";
import { createMemoryStore } from "../../src/host/storage.ts";

const dsn = process.env.PG_CONSOLE_SANDBOX_URL;
const enabled = typeof dsn === "string" && dsn !== "";

function targetOf(value: string, user?: string): ConnectionTarget {
  const parsed = new URL(value);
  return {
    host: parsed.hostname,
    port: Number(parsed.port === "" ? "5432" : parsed.port),
    user: user ?? decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
    database: parsed.pathname.replace(/^\//u, ""),
    ssl: "disable",
  };
}

interface Stack {
  readonly service: PerfService;
  readonly pools: PoolRegistry;
  readonly sessions: SqlSessionRegistry;
  readonly history: HistoryService;
  readonly target: ConnectionTarget;
}

function makeStack(options: { readonly defaults?: () => Promise<Record<string, string>> } = {}): Stack {
  const target = targetOf(dsn as string);
  const limited = targetOf(dsn as string, "sandbox_limited");
  const pools = createPoolRegistry();
  const sessions = createSqlSessionRegistry({ pools });
  const instances = new Map([
    [
      "instance-super",
      { id: "instance-super", label: "sandbox", host: target.host, port: target.port, user: target.user, ssl: "disable" as const, credential: { kind: "inline" as const, password: target.password } },
    ],
    [
      "instance-limited",
      { id: "instance-limited", label: "sandbox-limited", host: limited.host, port: limited.port, user: limited.user, ssl: "disable" as const, credential: { kind: "inline" as const, password: limited.password } },
    ],
  ]);
  const entries = new Map([
    ["sandbox", { id: "sandbox", instanceId: "instance-super", database: target.database, readOnly: false }],
    ["sandbox-limited", { id: "sandbox-limited", instanceId: "instance-limited", database: limited.database, readOnly: false }],
  ]);
  const registry = {
    entryRecord: async (id: string) => entries.get(id),
    instanceRecord: async (id: string) => instances.get(id),
    connectionTarget: async (instance: { host: string; port: number; user: string; credential: { password: string } }, database?: string) => {
      const { password } = instance.credential;
      return { host: instance.host, port: instance.port, user: instance.user, password, database: database ?? target.database, ssl: "disable" as const };
    },
  } as unknown as RegistryService;

  const store = createMemoryStore();
  const history = createHistoryService({ store, entryExists: async () => true });
  const service = createPerfService({
    registry,
    pools,
    sessions,
    sessionDefaults: options.defaults ?? (async () => ({})),
    history,
  });
  return { service, pools, sessions, history, target };
}

const stacks: Stack[] = [];

function stack(options: { readonly defaults?: () => Promise<Record<string, string>> } = {}): Stack {
  const made = makeStack(options);
  stacks.push(made);
  return made;
}

afterAll(async () => {
  // A pinned SQL session keeps a pooled client checked out; `pool.end()` waits
  // for it forever, so sessions go first.
  await Promise.all(
    stacks.map(async made => {
      await made.sessions.closeAll();
      await made.pools.closeAll();
    }),
  );
});

/** Every Plan node in one EXPLAIN JSON answer. */
function planNodes(value: readonly unknown[]): Record<string, unknown>[] {
  const entry = value[0] as { Plan?: unknown } | undefined;
  const out: Record<string, unknown>[] = [];
  const visit = (node: unknown): void => {
    if (typeof node !== "object" || node === null) return;
    const record = node as Record<string, unknown>;
    if (typeof record["Node Type"] === "string") out.push(record);
    if (Array.isArray(record.Plans)) for (const child of record.Plans) visit(child);
  };
  visit(entry?.Plan);
  return out;
}

describe.skipIf(!enabled)("the performance surface", () => {
  it("reads pg_stat_statements with the pinned types and sorts on the server", async () => {
    const { service } = stack();
    const answer = (await service.perfStats({ entryId: "sandbox", sort: "calls", order: "asc" })) as PerfStatsResponse;
    expect(answer.ok).toBe(true);
    expect(answer.total).toBeGreaterThanOrEqual(answer.rows.length);
    expect(answer.rows.length).toBeGreaterThan(0);
    const row = answer.rows[0] as unknown as Record<string, unknown>;
    for (const field of [
      "queryid",
      "query",
      "calls",
      "rows",
      "shared_blks_hit",
      "shared_blks_read",
      "shared_blks_dirtied",
      "shared_blks_written",
      "temp_blks_read",
      "temp_blks_written",
    ]) {
      expect(typeof row[field], field).toBe("string");
    }
    for (const field of ["total_exec_time", "mean_exec_time", "min_exec_time", "max_exec_time", "blk_read_time", "blk_write_time"]) {
      expect(typeof row[field], field).toBe("number");
    }
    expect(typeof row.toplevel).toBe("boolean");
    expect(answer.degraded).toBeUndefined();
    const calls = answer.rows.map(item => Number(item.calls));
    expect(calls).toEqual([...calls].sort((left, right) => left - right));
  });

  it("marks a login without pg_read_all_stats as text-restricted but still returns rows", async () => {
    const { service } = stack();
    const answer = (await service.perfStats({ entryId: "sandbox-limited" })) as PerfStatsResponse;
    expect(answer.ok).toBe(true);
    expect(answer.rows.length).toBeGreaterThan(0);
    expect(answer.degraded).toEqual({ reason: "text-restricted" });
  });

  it("runs a plain EXPLAIN without ANALYZE and records the envelope text", async () => {
    const { service, history } = stack();
    const answer = (await service.explain({
      entryId: "sandbox",
      executionId: "ex-plain",
      sql: "select count(*) from perf_fixture",
      source: "perf",
    })) as ExplainResponse;
    expect(answer.ok).toBe(true);
    expect(answer.analyzed).toBe(false);
    expect(answer.plan).toHaveLength(1);
    const nodes = planNodes(answer.plan);
    expect(nodes.length).toBeGreaterThan(0);
    expect(nodes.every(node => node["Actual Total Time"] === undefined)).toBe(true);
    const page = await history.read({ entryId: "sandbox" });
    const items = "ok" in page && page.ok ? page.items : [];
    expect(items[0]).toMatchObject({
      id: answer.historyId,
      source: "perf",
      status: "ok",
      sql: "EXPLAIN (FORMAT JSON) select count(*) from perf_fixture",
    });
  });

  it("rolls ANALYZE back so the statement leaves no row behind", async () => {
    const { service, pools, target } = stack();
    const answer = (await service.explain({
      entryId: "sandbox",
      executionId: "ex-insert",
      sql: "insert into perf_fixture values (999999, true, 'ghost')",
      source: "perf",
      analyze: true,
    })) as ExplainResponse;
    expect(answer.ok).toBe(true);
    expect(answer.analyzed).toBe(true);
    const client = await pools.acquire({ entryId: "sandbox", target, readOnly: false });
    try {
      const result = (await client.query({ text: "select count(*)::int as n from perf_fixture where id = 999999", rowMode: "array" })) as {
        rows: readonly (readonly unknown[])[];
      };
      expect(result.rows[0]?.[0]).toBe(0);
    } finally {
      client.release();
    }
  });

  it("copies search_path onto the dedicated connection, so the plan scans the other schema", async () => {
    const { service } = stack({ defaults: async () => ({ search_path: "perf_schema" }) });
    const answer = (await service.explain({
      entryId: "sandbox",
      executionId: "ex-guc",
      sql: "select count(*) from perf_fixture",
      source: "perf",
      analyze: true,
    })) as ExplainResponse;
    expect(answer.ok).toBe(true);
    const scan = planNodes(answer.plan).find(node => node["Node Type"] === "Seq Scan");
    expect(scan?.["Relation Name"]).toBe("perf_fixture");
    // The shadow table holds ten rows; the public one holds five hundred.
    expect(scan?.["Actual Rows"]).toBe(10);
  });

  it("copies a live session's effective GUCs, leaving an inactive role alone", async () => {
    const { service, sessions, target } = stack();
    const session = await sessions.ensure({ entryId: "sandbox", target, readOnly: false }, "dsh-live");
    // A plain session has never run SET ROLE, and its search_path is changed by
    // the reader, not by any saved default. The ANALYZE copy must take exactly
    // this context.
    await session.client.query("SET search_path TO perf_schema");
    const answer = (await service.explain({
      entryId: "sandbox",
      executionId: "ex-live-guc",
      sql: "select count(*) from perf_fixture",
      source: "perf",
      analyze: true,
      sessionId: "dsh-live",
    })) as ExplainResponse;
    expect(answer.ok).toBe(true);
    const scan = planNodes(answer.plan).find(node => node["Node Type"] === "Seq Scan");
    expect(scan?.["Relation Name"]).toBe("perf_fixture");
    // The shadow table holds ten rows; the public one holds five hundred.
    expect(scan?.["Actual Rows"]).toBe(10);
    const role = (await session.client.query({ text: "select current_setting('role')", rowMode: "array" })) as {
      rows: readonly (readonly unknown[])[];
    };
    expect(role.rows[0]?.[0]).toBe("none");
    await sessions.close(session.sqlSessionId);
  });

  it("writes a failed explain to history with its SQLSTATE and history id", async () => {
    const { service, history } = stack();
    const answer = (await service.explain({
      entryId: "sandbox",
      executionId: "ex-missing",
      sql: "select * from no_such_table",
      source: "perf",
      analyze: true,
    })) as ExplainFailure;
    expect(answer.ok).toBe(false);
    expect(answer.error).toMatchObject({ kind: "pg", sqlState: "42P01" });
    expect(answer.historyId).toBeDefined();
    const page = await history.read({ entryId: "sandbox" });
    const items = "ok" in page && page.ok ? page.items : [];
    expect(items[0]).toMatchObject({
      id: answer.historyId,
      source: "perf",
      status: "error",
      sqlState: "42P01",
      sql: "EXPLAIN (ANALYZE, FORMAT JSON) select * from no_such_table",
    });
  });

  it("fails closed when a saved default cannot be applied", async () => {
    const { service, history } = stack({ defaults: async () => ({ work_mem: "not-a-size" }) });
    const answer = (await service.explain({
      entryId: "sandbox",
      executionId: "ex-bad-guc",
      sql: "select 1",
      source: "perf",
      analyze: true,
    })) as ExplainFailure;
    expect(answer.ok).toBe(false);
    expect(answer.error).toMatchObject({ kind: "gateway", code: "defaults-apply-failed" });
    const page = await history.read({ entryId: "sandbox" });
    const items = "ok" in page && page.ok ? page.items : [];
    expect(items[0]?.status).toBe("error");
  });

  it("answers the status card with counters and capabilities", async () => {
    const { service } = stack();
    const answer = (await service.status("sandbox")) as StatusResponse;
    expect(answer.ok).toBe(true);
    expect(answer.reachable).toBe(true);
    expect(answer.server?.capabilities.statStatements).toEqual({ installed: true, readableText: true });
    expect(answer.server?.database.counters.xactCommit).toMatch(/^[0-9]+$/u);
    expect(answer.server?.database.sizeBytes).toMatch(/^[0-9]+$/u);
    expect(answer.pool.max).toBe(4);
  });
});
