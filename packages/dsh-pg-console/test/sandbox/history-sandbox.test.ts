/**
 * Query history against a real PostgreSQL server.
 *
 * The unit suites prove the record shape, the budgets and the keyset walk with
 * a scripted store. What only a server can answer is that the facts being
 * recorded are the real ones: a five-row select really reports five rows, a
 * three-command simple batch really reports three statements, a missing
 * relation really reports 42P01, a cancelled sleep really reports 57014 with
 * the cancel ledger's mark, and a 40 KiB statement really runs while the stored
 * text is cut at 32 KiB.
 *
 * Gated on `PG_CONSOLE_SANDBOX_URL`, which only `scripts/sandbox.mjs` sets.
 */
import { afterEach, describe, expect, it } from "vitest";

import type { ConnectionTarget, ExecuteFailure, ExecuteResponse, HistoryItem } from "../../src/shared.ts";
import { createExecutionService, type ExecutionService } from "../../src/host/execute.ts";
import { createHistoryService, type HistoryService } from "../../src/host/history.ts";
import { withPgClient } from "../../src/host/pg.ts";
import { createPoolRegistry } from "../../src/host/pool.ts";
import type { RegistryService } from "../../src/host/registry.ts";
import { createSqlSessionRegistry } from "../../src/host/session.ts";
import { createSessionService } from "../../src/host/session-service.ts";
import { createMemoryStore, type EntryRecord, type InstanceRecord, type RegistryStore } from "../../src/host/storage.ts";

const dsn = process.env.PG_CONSOLE_SANDBOX_URL;
const enabled = typeof dsn === "string" && dsn !== "";

function targetOf(value: string): ConnectionTarget {
  const parsed = new URL(value);
  return {
    host: parsed.hostname,
    port: Number(parsed.port === "" ? "5432" : parsed.port),
    user: decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
    database: parsed.pathname.replace(/^\//u, ""),
    ssl: "disable",
  };
}

const target = enabled ? targetOf(dsn as string) : undefined;
const ENTRY_ID = "sandbox-entry";
const INSTANCE_ID = "sandbox-instance";

interface Stack {
  readonly store: RegistryStore;
  readonly history: HistoryService;
  readonly execution: ExecutionService;
  readonly close: () => Promise<void>;
}

let counter = 0;
const stacks: Stack[] = [];

/**
 * Wait until the sleep really is a running backend.
 *
 * `cancel` finds the execution's token as soon as the request is registered,
 * but a token whose statement has not reached the server yet cancels nothing:
 * the pool is what decides when the statement starts, so a fixed delay races
 * it under load. Polling `pg_stat_activity` states the precondition instead.
 */
async function waitForRunningSleep(): Promise<void> {
  const answer = await withPgClient(target as ConnectionTarget, {}, async client => {
    for (let attempt = 0; attempt < 100; attempt += 1) {
      const result = await client.query(
        // `pid <> pg_backend_pid()` keeps this poll from matching itself: its
        // own text contains the LIKE pattern and would otherwise answer "yes"
        // before the statement under test has started.
        "select count(*)::int as n from pg_stat_activity where pid <> pg_backend_pid() and state = 'active' and query like '%pg_sleep(10)%'",
      );
      const row = result.rows[0] as { n?: number } | undefined;
      if ((row?.n ?? 0) > 0) return true;
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    return false;
  });
  if (!answer.ok || !answer.value) throw new Error("the cancelled statement never reached an active backend");
}

/** One real stack: memory-tier store, real history service, real engine, real server. */
function makeStack(): Stack {
  const store = createMemoryStore();
  const pools = createPoolRegistry();
  const sessions = createSqlSessionRegistry({ pools });
  const entry: EntryRecord = { id: ENTRY_ID, instanceId: INSTANCE_ID, database: (target as ConnectionTarget).database, readOnly: false };
  const instance: InstanceRecord = {
    id: INSTANCE_ID,
    label: "sandbox",
    host: (target as ConnectionTarget).host,
    port: (target as ConnectionTarget).port,
    user: (target as ConnectionTarget).user,
    ssl: "disable",
    credential: { kind: "inline", password: (target as ConnectionTarget).password },
  };
  const registry = {
    entryRecord: async (id: string) => (id === entry.id ? entry : undefined),
    instanceRecord: async (id: string) => (id === instance.id ? instance : undefined),
    connectionTarget: async () => target as ConnectionTarget,
  } as unknown as RegistryService;
  const sessionService = createSessionService({ registry, pools, sessions, store });
  const history = createHistoryService({
    store,
    entryExists: async entryId => entryId === entry.id,
    resolveWorkspace: async () => "/Users/example/sandbox",
  });
  const execution = createExecutionService({
    pools,
    sessions,
    deps: {
      history,
      entryRecord: async () => ({ readOnly: entry.readOnly }),
      connectionTarget: async () => target as ConnectionTarget,
      openSession: (lease, dshSessionId) => sessionService.openFor(lease, dshSessionId),
    },
  });
  const stack: Stack = {
    store,
    history,
    execution,
    close: async () => {
      await execution.close();
    },
  };
  stacks.push(stack);
  return stack;
}

afterEach(async () => {
  for (const stack of stacks.splice(0)) await stack.close();
});

async function run(
  stack: Stack,
  sql: string,
  options: { readonly params?: readonly unknown[]; readonly source?: "repl" | "editor" | "data-read" } = {},
): Promise<ExecuteResponse | ExecuteFailure> {
  counter += 1;
  const answer = await stack.execution.execute({
    entryId: ENTRY_ID,
    sessionId: "sandbox-session",
    executionId: `sandbox-s8-${String(counter)}`,
    sql,
    source: options.source ?? "repl",
    ...(options.params === undefined ? {} : { params: options.params }),
  });
  return answer.body;
}

async function page(stack: Stack, query: { readonly limit?: number; readonly before?: string } = {}): Promise<readonly HistoryItem[]> {
  const answer = await stack.history.read({ entryId: ENTRY_ID, ...query });
  if (!("items" in answer)) throw new Error(`expected a page, got ${answer.error.message}`);
  return answer.items;
}

describe.skipIf(!enabled)("history against a real server", () => {
  it("records a settled select with the server's row count and returns its id", async () => {
    const stack = makeStack();
    const answer = await run(stack, "select generate_series(1, 5) as n");
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.historyId).toBeDefined();

    const items = await page(stack);
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      id: answer.historyId,
      source: "repl",
      status: "ok",
      rowCount: 5,
      sql: "select generate_series(1, 5) as n",
      workspace: "/Users/example/sandbox",
    });
    expect(items[0]?.durationMs).toBeGreaterThanOrEqual(0);
    expect(items[0]?.statementCount).toBeUndefined();
    // The stored entry is the wire entry: no rows, no parameters.
    expect(Object.keys(items[0] ?? {})).not.toContain("rows");
    expect(Object.keys(items[0] ?? {})).not.toContain("params");
  });

  it("counts a three-command simple batch as three statements", async () => {
    const stack = makeStack();
    const answer = await run(stack, "select 1; select 2; select 3");
    expect(answer.ok).toBe(true);
    const items = await page(stack);
    expect(items[0]).toMatchObject({ status: "ok", statementCount: 3, rowCount: 3 });
  });

  it("records a failing statement with its SQLSTATE and message", async () => {
    const stack = makeStack();
    const answer = await run(stack, "select * from sandbox_missing_table");
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.historyId).toBeDefined();
    const items = await page(stack);
    expect(items[0]).toMatchObject({ status: "error", sqlState: "42P01", id: answer.historyId });
    expect(items[0]?.errorMessage).toContain("sandbox_missing_table");
  });

  it("records a cancelled statement as canceled, not as an error", async () => {
    const stack = makeStack();
    counter += 1;
    const executionId = `sandbox-s8-cancel-${String(counter)}`;
    const running = stack.execution.execute({
      entryId: ENTRY_ID,
      sessionId: "sandbox-session",
      executionId,
      sql: "select pg_sleep(10)",
      source: "repl",
    });
    // Cancel only once the statement is running; see waitForRunningSleep.
    await waitForRunningSleep();
    const accepted = await stack.execution.cancel({ executionId });
    expect(accepted.accepted).toBe(true);
    const answer = await running;
    expect(answer.ok).toBe(false);
    const items = await page(stack);
    expect(items[0]).toMatchObject({ status: "canceled", sqlState: "57014" });
  });

  it("runs a 40 KiB statement and stores the first 32 KiB with the original size", async () => {
    const stack = makeStack();
    const literal = "x".repeat(40_000);
    const sql = `select length('${literal}') as size`;
    const answer = await run(stack, sql);
    expect(answer.ok).toBe(true);
    const items = await page(stack);
    expect(Buffer.byteLength(items[0]?.sql ?? "", "utf8")).toBeLessThanOrEqual(32 * 1024);
    expect(items[0]?.sqlTruncated?.originalBytes).toBe(Buffer.byteLength(sql, "utf8"));
  });

  it("does not store parameter values", async () => {
    const stack = makeStack();
    const answer = await run(stack, "select $1::text as secret", { params: ["hunter2-do-not-store"], source: "editor" });
    expect(answer.ok).toBe(true);
    const items = await page(stack);
    expect(items[0]).toMatchObject({ source: "editor", parameterized: true, sql: "select $1::text as secret" });
    expect(JSON.stringify(items[0])).not.toContain("hunter2");
  });

  it("pages three entries newest-first and deletes or clears them", async () => {
    const stack = makeStack();
    await run(stack, "select 1 as one");
    await run(stack, "select 2 as two");
    await run(stack, "select 3 as three");

    const first = await page(stack, { limit: 2 });
    expect(first.map(item => item.sql)).toEqual(["select 3 as three", "select 2 as two"]);
    const second = await page(stack, { limit: 2, before: first.at(-1)?.id });
    expect(second.map(item => item.sql)).toEqual(["select 1 as one"]);

    const removed = await stack.history.delete({ entryId: ENTRY_ID, id: first[0]?.id ?? "" });
    expect(removed).toEqual({ ok: true });
    expect((await page(stack)).map(item => item.sql)).toEqual(["select 2 as two", "select 1 as one"]);

    const cleared = await stack.history.clear(ENTRY_ID);
    expect(cleared).toEqual({ ok: true, deleted: 2 });
    expect(await page(stack)).toEqual([]);
  });

  it("keeps the entry's record bounded on a real chain of large statements", async () => {
    const stack = makeStack();
    const literal = "y".repeat(33_000);
    for (let index = 0; index < 34; index += 1) {
      await run(stack, `select ${String(index)} as n, length('${literal}') as size`);
    }
    const record = await stack.store.loadHistory(ENTRY_ID);
    expect(record).toBeDefined();
    expect(Buffer.byteLength(JSON.stringify(record), "utf8")).toBeLessThanOrEqual(1024 * 1024);
    expect(record?.items.length).toBeLessThan(34);
  });
});
