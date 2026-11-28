/**
 * The session-default and read-only-guard contracts against a real server.
 *
 * The unit suites prove the statement shapes; only PostgreSQL can answer the
 * parts this slice is actually about: `set_config` really keeps a comma list a
 * list, `SET ROLE`/`RESET ROLE` really change the identity the next statement
 * runs as, a dropped role really makes the next application fail, the server's
 * ReadyForQuery really walks I → T → E → I, and a per-execution budget really
 * dies with its transaction.
 *
 * Gated on `PG_CONSOLE_SANDBOX_URL`, which only `scripts/sandbox.mjs` sets.
 */
import { afterEach, describe, expect, it } from "vitest";

import type { ConnectionTarget, ExecuteFailure, ExecuteResponse } from "../../src/shared.ts";
import { createExecutionService, type ExecutionService } from "../../src/host/execute.ts";
import { createPoolRegistry, type PoolLease, type PoolRegistry } from "../../src/host/pool.ts";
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
  readonly pools: PoolRegistry;
  readonly sessions: ReturnType<typeof createSqlSessionRegistry>;
  readonly service: ReturnType<typeof createSessionService>;
  readonly execution: ExecutionService;
  readonly entry: EntryRecord;
  readonly lease: PoolLease;
}

let counter = 0;
const stacks: Stack[] = [];

function makeStack(options: { readonly readOnly?: boolean; readonly searchPath?: string } = {}): Stack {
  const store = createMemoryStore();
  const pools = createPoolRegistry();
  let execution: ExecutionService | undefined;
  const sessions = createSqlSessionRegistry({
    pools,
    beforeClose: async record => {
      await execution?.releaseSession(record.sqlSessionId);
    },
  });
  const entry: EntryRecord = {
    id: ENTRY_ID,
    instanceId: INSTANCE_ID,
    database: (target as ConnectionTarget).database,
    readOnly: options.readOnly ?? false,
    ...(options.searchPath === undefined ? {} : { searchPath: options.searchPath }),
  };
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
  const service = createSessionService({ registry, pools, sessions, store });
  execution = createExecutionService({
    pools,
    sessions,
    deps: {
      entryRecord: async () => ({ readOnly: entry.readOnly }),
      connectionTarget: async () => target as ConnectionTarget,
      openSession: (lease, dshSessionId) => service.openFor(lease, dshSessionId),
    },
  });
  const stack: Stack = {
    store,
    pools,
    sessions,
    service,
    execution,
    entry,
    lease: { entryId: entry.id, target: target as ConnectionTarget, readOnly: entry.readOnly },
  };
  stacks.push(stack);
  return stack;
}

afterEach(async () => {
  for (const stack of stacks.splice(0)) await stack.execution.close();
});

function executionId(): string {
  counter += 1;
  return `sandbox-s6-${String(counter)}`;
}

async function run(
  stack: Stack,
  sql: string,
  options: { readonly session: string; readonly source?: "repl" | "editor"; readonly statementTimeoutMs?: number; readonly rowLimit?: number } ,
): Promise<ExecuteResponse | ExecuteFailure> {
  const answer = await stack.execution.execute({
    entryId: ENTRY_ID,
    sessionId: options.session,
    executionId: executionId(),
    sql,
    source: options.source ?? "repl",
    ...(options.statementTimeoutMs === undefined && options.rowLimit === undefined
      ? {}
      : {
          options: {
            ...(options.statementTimeoutMs === undefined ? {} : { statementTimeoutMs: options.statementTimeoutMs }),
            ...(options.rowLimit === undefined ? {} : { rowLimit: options.rowLimit }),
          },
        }),
  });
  return answer.body;
}

function cell(answer: ExecuteResponse | ExecuteFailure, row = 0, column = 0): unknown {
  if (!answer.ok) throw new Error(`expected ok, got ${answer.error.message}`);
  return answer.results[0]?.rows[row]?.[column];
}

async function runOnPool(stack: Stack, sql: string): Promise<void> {
  const client = await stack.pools.acquire(stack.lease);
  try {
    await client.query(sql);
  } finally {
    client.release();
  }
}

describe.skipIf(!enabled)("sandbox session defaults", () => {
  it("keeps both search_path values as lists and reports them through SHOW and current_schemas", async () => {
    const stack = makeStack();
    await stack.service.saveConfig(ENTRY_ID, { search_path: '"$user", public' });
    const first = await stack.service.open({ entryId: ENTRY_ID, sessionId: "sp-1" });
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.gucs.search_path).toBe('"$user", public');
    expect(cell(await run(stack, "SHOW search_path", { session: "sp-1" }))).toBe('"$user", public');
    // `::text` because this driver leaves `name[]` as the server's literal
    // (`{public}`) rather than a parsed array; the literal is exactly the
    // readback the decision pinned.
    expect(cell(await run(stack, "SELECT current_schemas(false)::text", { session: "sp-1" }))).toBe("{public}");

    await stack.service.saveConfig(ENTRY_ID, { search_path: "public, drizzle" });
    const second = await stack.service.open({ entryId: ENTRY_ID, sessionId: "sp-2" });
    expect(second.ok).toBe(true);
    if (!second.ok) return;
    expect(second.gucs.search_path).toBe("public, drizzle");
    expect(cell(await run(stack, "SHOW search_path", { session: "sp-2" }))).toBe("public, drizzle");
    expect(cell(await run(stack, "SELECT current_schemas(false)::text", { session: "sp-2" }))).toBe("{public,drizzle}");
  });

  it("applies and resets a role through SET ROLE/RESET ROLE", async () => {
    const stack = makeStack();
    await stack.service.saveConfig(ENTRY_ID, { role: "sandbox_role" });
    await stack.service.open({ entryId: ENTRY_ID, sessionId: "role-1" });
    expect(cell(await run(stack, "SELECT current_user", { session: "role-1" }))).toBe("sandbox_role");
    expect(cell(await run(stack, "SHOW role", { session: "role-1" }))).toBe("sandbox_role");

    await stack.service.saveConfig(ENTRY_ID, {});
    expect(cell(await run(stack, "SELECT current_user", { session: "role-1" }))).toBe((target as ConnectionTarget).user);
    expect(cell(await run(stack, "SHOW role", { session: "role-1" }))).toBe("none");
  });

  it("fails closed when a saved role disappears, and refuses to execute until it is cleared", async () => {
    const stack = makeStack();
    await runOnPool(stack, "DROP ROLE IF EXISTS sandbox_temp_role");
    await runOnPool(stack, "CREATE ROLE sandbox_temp_role");
    await stack.service.saveConfig(ENTRY_ID, { role: "sandbox_temp_role" });
    await runOnPool(stack, "DROP ROLE sandbox_temp_role");

    const opened = await stack.service.open({ entryId: ENTRY_ID, sessionId: "fail-closed-1" });
    expect(opened.ok).toBe(true);
    if (!opened.ok) return;
    expect(opened.degraded?.failedGuc.name).toBe("role");
    const refused = await run(stack, "SELECT 1", { session: "fail-closed-1" });
    expect(refused.ok).toBe(false);
    if (refused.ok) return;
    expect(refused.error).toMatchObject({ kind: "gateway", code: "sql-session-degraded" });

    // Clearing the default is the documented exit; the next execution works.
    await stack.service.saveConfig(ENTRY_ID, {});
    const recovered = await run(stack, "SELECT 42", { session: "fail-closed-1" });
    expect(cell(recovered)).toBe(42);
  });

  it("applies statement_timeout as a default while a per-execution budget leaves it alone", async () => {
    const stack = makeStack();
    await stack.service.saveConfig(ENTRY_ID, { statement_timeout: "5s" });
    const opened = await stack.service.open({ entryId: ENTRY_ID, sessionId: "timeout-1" });
    if (!opened.ok) throw new Error("open refused");
    // GET reads outside any executor transaction, so it sees the session value
    // rather than a per-execution SET LOCAL.
    const before = await stack.service.get(opened.sqlSessionId);
    expect(before.ok && before.gucs.statement_timeout).toBe("5s");

    const timed = await run(stack, "SELECT pg_sleep(1)", { session: "timeout-1", statementTimeoutMs: 200 });
    expect(timed.ok).toBe(false);
    if (timed.ok) return;
    expect(timed.error).toMatchObject({ kind: "pg", sqlState: "57014" });

    const after = await stack.service.get(opened.sqlSessionId);
    expect(after.ok && after.gucs.statement_timeout).toBe("5s");
    // The literal SHOW on the pinned connection agrees, outside the executor.
    const record = stack.sessions.byId(opened.sqlSessionId);
    const shown = await record?.client.query({ text: "SHOW statement_timeout", rowMode: "array" });
    expect((shown as { rows: unknown[][] }).rows[0]?.[0]).toBe("5s");
  });

  it("stops applying a cleared default and returns the session to the connection baseline", async () => {
    const stack = makeStack();
    const opened = await stack.service.open({ entryId: ENTRY_ID, sessionId: "clear-1" });
    if (!opened.ok) throw new Error("open refused");
    const baselineWorkMem = cell(await run(stack, "SHOW work_mem", { session: "clear-1" }));

    await stack.service.saveConfig(ENTRY_ID, { work_mem: "16MB", statement_timeout: "7s" });
    expect(cell(await run(stack, "SHOW work_mem", { session: "clear-1" }))).toBe("16MB");
    expect(cell(await run(stack, "SHOW statement_timeout", { session: "clear-1" }))).toBe("7s");

    await stack.service.saveConfig(ENTRY_ID, {});
    expect(cell(await run(stack, "SHOW work_mem", { session: "clear-1" }))).toBe(baselineWorkMem);
    const status = await stack.service.get(opened.sqlSessionId);
    expect(status.ok && status.gucs.statement_timeout).toBe("30s");
  });

  it("keeps a console SET in the runtime and never writes it to the saved map", async () => {
    const stack = makeStack();
    const opened = await stack.service.open({ entryId: ENTRY_ID, sessionId: "runtime-1" });
    if (!opened.ok) throw new Error("open refused");
    expect((await run(stack, "SET statement_timeout = '2s'", { session: "runtime-1" })).ok).toBe(true);
    const status = await stack.service.get(opened.sqlSessionId);
    expect(status.ok && status.gucs.statement_timeout).toBe("2s");
    expect(await stack.store.loadSessionConfig(ENTRY_ID)).toBeUndefined();
  });

  it("does not leak a closed session's applied defaults into the next session's connection", async () => {
    const stack = makeStack();
    await stack.service.saveConfig(ENTRY_ID, { role: "sandbox_role", search_path: "drizzle, public" });
    const opened = await stack.service.open({ entryId: ENTRY_ID, sessionId: "leak-1" });
    if (!opened.ok) throw new Error("open refused");
    expect(cell(await run(stack, "SELECT current_user", { session: "leak-1" }))).toBe("sandbox_role");
    await stack.service.close(opened.sqlSessionId);

    // Clear the saved defaults, then pin again: the connection must be clean.
    await stack.service.saveConfig(ENTRY_ID, {});
    const reopened = await stack.service.open({ entryId: ENTRY_ID, sessionId: "leak-1" });
    if (!reopened.ok) throw new Error("reopen refused");
    expect(cell(await run(stack, "SELECT current_user", { session: "leak-1" }))).toBe((target as ConnectionTarget).user);
    expect(cell(await run(stack, "SHOW search_path", { session: "leak-1" }))).toBe('"$user", public');
  });
});

describe.skipIf(!enabled)("sandbox read-only guard", () => {
  const refused: readonly string[] = [
    "SET default_transaction_read_only = off",
    "RESET default_transaction_read_only",
    "SET transaction_read_only = off",
    "SET SESSION CHARACTERISTICS AS TRANSACTION READ WRITE",
    "SET TRANSACTION READ WRITE",
    "BEGIN READ WRITE",
    "RESET ALL",
  ];

  it("refuses the six shapes and RESET ALL without ever pinning a session", async () => {
    const stack = makeStack({ readOnly: true });
    for (const sql of refused) {
      const answer = await run(stack, sql, { session: "guard-1" });
      expect(answer.ok).toBe(false);
      if (answer.ok) continue;
      expect(answer.error).toMatchObject({ kind: "gateway", code: "read-only-guard" });
    }
    expect(stack.sessions.size()).toBe(0);
    // The entry's guard is still on when a real statement finally runs.
    expect(cell(await run(stack, "SHOW transaction_read_only", { session: "guard-1" }))).toBe("on");
  });

  it("still allows ordinary session settings on a read-only entry", async () => {
    const stack = makeStack({ readOnly: true });
    const answer = await run(stack, "SET search_path = public", { session: "guard-2" });
    expect(answer.ok).toBe(true);
  });
});

describe.skipIf(!enabled)("sandbox session state", () => {
  it("walks the transaction states I, T, E and back to I", async () => {
    const stack = makeStack();
    const opened = await stack.service.open({ entryId: ENTRY_ID, sessionId: "tx-1" });
    if (!opened.ok) throw new Error("open refused");
    expect(await stack.service.get(opened.sqlSessionId)).toMatchObject({ state: "idle", transaction: { status: "I" } });

    expect((await run(stack, "BEGIN", { session: "tx-1" })).ok).toBe(true);
    expect(await stack.service.get(opened.sqlSessionId)).toMatchObject({ state: "in-transaction", transaction: { status: "T" } });
    expect((await run(stack, "COMMIT", { session: "tx-1" })).ok).toBe(true);
    expect(await stack.service.get(opened.sqlSessionId)).toMatchObject({ state: "idle", transaction: { status: "I" } });

    expect((await run(stack, "BEGIN", { session: "tx-1" })).ok).toBe(true);
    const failed = await run(stack, "SELECT 1/0", { session: "tx-1" });
    expect(failed.ok).toBe(false);
    expect(await stack.service.get(opened.sqlSessionId)).toMatchObject({ state: "failed-transaction", transaction: { status: "E" } });

    expect((await run(stack, "ROLLBACK", { session: "tx-1" })).ok).toBe(true);
    expect(await stack.service.get(opened.sqlSessionId)).toMatchObject({ state: "idle", transaction: { status: "I" } });
  });

  it("settles a retained cursor before closing the session", async () => {
    const stack = makeStack();
    const opened = await stack.service.open({ entryId: ENTRY_ID, sessionId: "close-1" });
    if (!opened.ok) throw new Error("open refused");
    const paged = await run(stack, "SELECT g FROM generate_series(1, 200) g", { session: "close-1", rowLimit: 10 });
    expect(paged.ok && paged.cursor?.hasMore).toBe(true);
    if (!paged.ok) return;

    expect(await stack.service.close(opened.sqlSessionId)).toMatchObject({ ok: true });
    const after = await stack.execution.fetch({ executionId: paged.executionId });
    expect(after.ok).toBe(false);
    if (after.ok) return;
    expect(after.body.error).toMatchObject({ kind: "gateway", code: "cursor-released" });

    // The DSH session can pin a fresh connection and keep working.
    const reopened = await stack.service.open({ entryId: ENTRY_ID, sessionId: "close-1" });
    expect(reopened.ok).toBe(true);
    expect(cell(await run(stack, "SELECT 7", { session: "close-1" }))).toBe(7);
  });
});

describe.skipIf(!enabled)("sandbox validation", () => {
  it("refuses a non-whitelisted name and an invalid value without persisting anything", async () => {
    const stack = makeStack();
    expect(await stack.service.saveConfig(ENTRY_ID, { default_transaction_read_only: "off" })).toMatchObject({
      ok: false,
      error: { kind: "gateway", code: "invalid-guc" },
    });
    expect(await stack.service.saveConfig(ENTRY_ID, { statement_timeout: "soon" })).toMatchObject({
      ok: false,
      error: { kind: "gateway", code: "invalid-guc" },
    });
    expect(await stack.store.loadSessionConfig(ENTRY_ID)).toBeUndefined();
  });
});
