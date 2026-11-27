/**
 * The execution lifecycle against a real PostgreSQL server.
 *
 * The unit suites prove the protocol choices with a scripted driver; this one
 * proves the parts only a server can answer: a portal really resumes, a
 * CancelRequest really stops a running statement, SET LOCAL really dies with
 * its transaction, BEGIN really stays open, and an implicit transaction really
 * rolls the earlier statements back.
 *
 * Gated on `PG_CONSOLE_SANDBOX_URL`, which only `scripts/sandbox.mjs` sets.
 */
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createExecutionService, type ExecutionService } from "../../src/host/execute.ts";
import { createPoolRegistry, type PoolRegistry } from "../../src/host/pool.ts";
import { createSqlSessionRegistry } from "../../src/host/session.ts";
import type { ConnectionTarget, CursorPageResponse, ExecuteFailure, ExecuteResponse } from "../../src/shared.ts";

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

let service: ExecutionService;
let pools: PoolRegistry;
let counter = 0;

beforeEach(() => {
  pools = createPoolRegistry();
  service = createExecutionService({
    pools,
    sessions: createSqlSessionRegistry({ pools }),
    deps: {
      entryRecord: async () => ({ readOnly: false }),
      connectionTarget: async () => target as ConnectionTarget,
    },
  });
});

afterEach(async () => {
  await service.close();
});

/** A fresh DSH session id per test, so pinned connections do not leak between tests. */
function sessionId(): string {
  counter += 1;
  return `sandbox-${String(counter)}`;
}

function executionId(): string {
  counter += 1;
  return `sandbox-exec-${String(counter)}`;
}

function rowsOf(answer: ExecuteResponse): readonly (readonly unknown[])[] {
  return answer.results[0]?.rows ?? [];
}

async function run(sql: string, options: { readonly session?: string; readonly source?: "repl" | "data-read"; readonly rowLimit?: number; readonly statementTimeoutMs?: number; readonly cellByteLimit?: number } = {}): Promise<ExecuteResponse | ExecuteFailure> {
  const answer = await service.execute({
    entryId: "sandbox",
    sessionId: options.session ?? sessionId(),
    executionId: executionId(),
    sql,
    source: options.source ?? "repl",
    ...(options.rowLimit === undefined && options.statementTimeoutMs === undefined && options.cellByteLimit === undefined
      ? {}
      : {
          options: {
            ...(options.rowLimit === undefined ? {} : { rowLimit: options.rowLimit }),
            ...(options.statementTimeoutMs === undefined ? {} : { statementTimeoutMs: options.statementTimeoutMs }),
            ...(options.cellByteLimit === undefined ? {} : { cellByteLimit: options.cellByteLimit }),
          },
        }),
  });
  return answer.body;
}

async function page(execution: string): Promise<CursorPageResponse> {
  const answer = await service.fetch({ executionId: execution });
  if (!answer.ok) throw new Error(`fetch failed: ${answer.body.error.message}`);
  return answer.body;
}

describe.skipIf(!enabled)("sandbox execution", () => {
  it("continues a server-side cursor to the full result without holding the whole table in the first page", async () => {
    const session = sessionId();
    const first = (await run("SELECT g FROM generate_series(1, 5000) AS g ORDER BY g", { session, rowLimit: 500 })) as ExecuteResponse;
    expect(first.ok).toBe(true);
    expect(first.results[0]?.rows).toHaveLength(500);
    expect(first.cursor).toEqual({ hasMore: true });
    expect(first.results[0]?.rows[0]).toEqual([1]);
    expect(first.results[0]?.rows.at(-1)).toEqual([500]);

    let total = first.results[0]?.rows.length ?? 0;
    let last = 500;
    let hasMore = first.cursor?.hasMore === true;
    let guard = 0;
    while (hasMore && guard < 20) {
      const next = await page(first.executionId);
      total += next.rows.length;
      last = Number(next.rows.at(-1)?.[0] ?? last);
      hasMore = next.hasMore;
      guard += 1;
    }
    expect(total).toBe(5000);
    expect(last).toBe(5000);
    // The exhausted portal is closed; a further fetch says so.
    const exhausted = await service.fetch({ executionId: first.executionId });
    expect(exhausted.ok).toBe(false);
    if (exhausted.ok) return;
    expect(exhausted.body.error).toMatchObject({ kind: "gateway", code: "cursor-released" });
  });

  it("release closes a cursor and keeps the pinned backend for the next statement", async () => {
    const session = sessionId();
    const before = (await run("SELECT pg_backend_pid() AS pid", { session })) as ExecuteResponse;
    const pid = rowsOf(before)[0]?.[0];
    expect(typeof pid).toBe("number");

    const paged = (await run("SELECT g FROM generate_series(1, 5000) AS g", { session, rowLimit: 10 })) as ExecuteResponse;
    expect(paged.cursor).toEqual({ hasMore: true });
    const released = await service.release({ executionId: paged.executionId });
    expect(released.ok).toBe(true);

    const after = (await run("SELECT pg_backend_pid() AS pid", { session })) as ExecuteResponse;
    expect(rowsOf(after)[0]?.[0]).toBe(pid);
    // A released execution keeps answering idempotently.
    const again = await service.release({ executionId: paged.executionId });
    expect(again).toMatchObject({ ok: true, alreadyReleased: true });
  });

  it("release returns a stateless execution's connection to the pool", async () => {
    const first = (await run("SELECT g FROM generate_series(1, 50) AS g", { source: "data-read", rowLimit: 10 })) as ExecuteResponse;
    expect(first.cursor).toEqual({ hasMore: true });
    expect(pools.stats("sandbox").idle).toBe(0);
    await service.release({ executionId: first.executionId });
    expect(pools.stats("sandbox").idle).toBeGreaterThanOrEqual(1);
    // The pooled connection still works for the next stateless read.
    const next = (await run("SELECT 1 AS n", { source: "data-read" })) as ExecuteResponse;
    expect(rowsOf(next)).toEqual([[1]]);
  });

  it("returns the statements before a mid-batch error and rolls their implicit transaction back", async () => {
    const answer = (await run(
      "CREATE TEMP TABLE s5_implicit_probe (x integer); INSERT INTO s5_implicit_probe VALUES (1); SELECT 1/0 AS boom; SELECT 3 AS c",
    )) as ExecuteFailure;
    expect(answer.ok).toBe(false);
    expect(answer.error).toMatchObject({ kind: "pg", sqlState: "22012" });
    // PostgreSQL's tag for a CREATE TEMP TABLE arrives as "CREATE" through the
    // simple protocol; the second tag is the INSERT that followed it.
    expect(answer.results?.map(result => result.command)).toEqual(["CREATE", "INSERT"]);
    expect(answer.results).toHaveLength(2);
    // The failing statement and the one after it produced no result, and the
    // implicit transaction rolled the temp table away.
    const probe = (await run("SELECT to_regclass('pg_temp.s5_implicit_probe') AS table")) as ExecuteResponse;
    expect(rowsOf(probe)).toEqual([[null]]);
  });

  it("leaves the reader's transaction aborted after a multi-statement Parse refusal, and ROLLBACK recovers", async () => {
    const session = sessionId();
    const began = (await run("BEGIN", { session })) as ExecuteResponse;
    expect(began.session?.transaction.status).toBe("T");
    const created = (await run("CREATE TEMP TABLE s5_user_tx_probe (x integer)", { session })) as ExecuteResponse;
    expect(created.ok).toBe(true);

    const aborted = (await run("SELECT 1; SELECT 2", { session })) as ExecuteFailure;
    expect(aborted.ok).toBe(false);
    expect(aborted.error).toMatchObject({ kind: "pg", sqlState: "25P02" });
    expect(aborted.session?.transaction.status).toBe("E");

    // The transaction stays E: the gateway did not roll it back behind the
    // reader's back, and every later statement keeps answering 25P02.
    const still = (await run("SELECT 1", { session })) as ExecuteFailure;
    expect(still.ok).toBe(false);
    expect(still.error).toMatchObject({ kind: "pg", sqlState: "25P02" });
    expect(still.session?.transaction.status).toBe("E");
    const again = (await run("SELECT 1; SELECT 2", { session })) as ExecuteFailure;
    expect(again.error).toMatchObject({ kind: "pg", sqlState: "25P02" });
    expect(again.session?.transaction.status).toBe("E");

    const rolledBack = (await run("ROLLBACK", { session })) as ExecuteResponse;
    expect(rolledBack.ok).toBe(true);
    expect(rolledBack.session?.transaction.status).toBe("I");
    const recovered = (await run("SELECT 42 AS n", { session })) as ExecuteResponse;
    expect(rowsOf(recovered)).toEqual([[42]]);
    // The rolled-back transaction took the temp table with it.
    const probe = (await run("SELECT to_regclass('pg_temp.s5_user_tx_probe') AS table", { session })) as ExecuteResponse;
    expect(rowsOf(probe)).toEqual([[null]]);
  });

  it("maps statement_timeout to 57014 and leaves the session GUC at its previous value", async () => {
    const session = sessionId();
    const before = (await run("SHOW statement_timeout", { session })) as ExecuteResponse;
    const previous = rowsOf(before)[0]?.[0];
    const timed = (await run("SELECT pg_sleep(2)", { session, statementTimeoutMs: 200 })) as ExecuteFailure;
    expect(timed.ok).toBe(false);
    expect(timed.error).toMatchObject({ kind: "pg", sqlState: "57014" });
    expect(timed.error.message).toContain("statement timeout");
    expect((timed.error as { canceled?: boolean }).canceled).toBeUndefined();
    const after = (await run("SHOW statement_timeout", { session })) as ExecuteResponse;
    expect(rowsOf(after)[0]?.[0]).toBe(previous);
  });

  it("cancels a running statement through the cancel ledger and keeps the connection usable", async () => {
    const session = sessionId();
    const cancelTarget = executionId();
    const running = service.execute({
      entryId: "sandbox",
      sessionId: session,
      executionId: cancelTarget,
      sql: "SELECT pg_sleep(10)",
      source: "repl",
      options: { statementTimeoutMs: 30_000 },
    });
    // Give the statement a moment to reach the server before cancelling it.
    await new Promise(resolve => setTimeout(resolve, 400));
    const accepted = await service.cancel({ executionId: cancelTarget });
    expect(accepted.accepted).toBe(true);
    const answer = await running;
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    const failure = answer.body as ExecuteFailure;
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "57014", canceled: true });
    const after = (await run("SELECT 1 AS n", { session })) as ExecuteResponse;
    expect(rowsOf(after)).toEqual([[1]]);
  });

  it("truncates a large cell on the wire and serves the full value from POST cell", async () => {
    const big = (await run("SELECT repeat('x', 200000) AS body, jsonb_build_object('text', repeat('y', 200000)) AS payload", { cellByteLimit: 1024 })) as ExecuteResponse;
    expect(big.ok).toBe(true);
    const cells = rowsOf(big)[0] ?? [];
    const body = cells[0] as { $trunc?: { kind: string; full: number; head: string } };
    expect(body.$trunc).toMatchObject({ kind: "text", full: 200_000 });
    expect(body.$trunc?.head).toHaveLength(2000);
    const payload = cells[1] as { $trunc?: { kind: string; full: number; head: string } };
    expect(payload.$trunc?.kind).toBe("bytes");
    expect(payload.$trunc?.full).toBeGreaterThan(200_000);

    const fullBody = await service.cell({ executionId: big.executionId, row: 0, column: 0 });
    expect(fullBody.ok).toBe(true);
    if (!fullBody.ok) return;
    expect(fullBody.body.value).toBe("x".repeat(200_000));
    const fullPayload = await service.cell({ executionId: big.executionId, row: 0, column: 1 });
    expect(fullPayload.ok).toBe(true);
    if (!fullPayload.ok) return;
    expect((fullPayload.body.value as { text: string }).text).toHaveLength(200_000);
  });
});
