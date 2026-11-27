/**
 * The write path against a real PostgreSQL 16.
 *
 * This is the slice's integration acceptance: staged intents become one
 * explicit transaction on a pinned connection, row identity resolves PK first
 * (composite included) and then an eligible unique key, the UPDATE guard turns
 * `rowCount = 0` into a conflict, INSERT omits defaults and returns the
 * identity, generated columns are refused, a failed batch reports the failed
 * index and statement count with `repository: "unchanged"`, and a readOnly
 * entry refuses writes at the GUC (25006) while the SQL-session guard refuses
 * the six mode statements and RESET ALL before the database is touched.
 *
 * Gated on `PG_CONSOLE_SANDBOX_URL`, which only `scripts/sandbox.mjs` sets.
 */
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { ConnectionTarget, ExecuteRequest, WriteFailure, WriteIntent, WriteRequest, WriteResponse } from "../../src/shared.ts";
import { createExecutionService, type ExecutionService } from "../../src/host/execute.ts";
import { createPoolRegistry, type PoolClientFace, type PoolLease, type PoolRegistry } from "../../src/host/pool.ts";
import type { RegistryService } from "../../src/host/registry.ts";
import { createSessionService, type SessionService } from "../../src/host/session-service.ts";
import { createSqlSessionRegistry, type SqlSessionRegistry } from "../../src/host/session.ts";
import { createMemoryStore, type EntryRecord, type HistoryItemRecord, type RegistryStore } from "../../src/host/storage.ts";
import { createWriteService, type WriteService } from "../../src/host/write.ts";
import type { HistoryRecorderFace } from "../../src/host/history-recorder.ts";
import type { HistoryRecordInput } from "../../src/host/history-recorder.ts";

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

const superTarget = enabled ? targetOf(dsn as string) : undefined;
const limitedTarget = enabled ? targetOf(dsn as string, "sandbox_limited") : undefined;

const entries: Record<string, EntryRecord> = {
  rw: { id: "rw", instanceId: "i1", database: "sandbox", readOnly: false },
  ro: { id: "ro", instanceId: "i1", database: "sandbox", readOnly: true },
  limited: { id: "limited", instanceId: "i1", database: "sandbox", readOnly: false },
};

let pools: PoolRegistry;
let sessions: SqlSessionRegistry;
let sessionService: SessionService;
let execution: ExecutionService;
let write: WriteService;
let history: HistoryRecordInput[];
let counter = 0;

beforeEach(() => {
  pools = createPoolRegistry();
  sessions = createSqlSessionRegistry({ pools, newId: () => `sql-${String((counter += 1))}` });
  const registry = {
    entryRecord: async (id: string) => entries[id],
    instanceRecord: async () => ({ id: "i1" }),
    connectionTarget: async (entryId: string) => {
      const target = entryId === "limited" ? limitedTarget : superTarget;
      return target as ConnectionTarget;
    },
  } as unknown as RegistryService;
  const store = createMemoryStore() as RegistryStore;
  sessionService = createSessionService({ registry, pools, sessions, store });
  execution = createExecutionService({
    pools,
    sessions,
    deps: {
      entryRecord: async entryId => {
        const entry = entries[entryId];
        return entry === undefined ? undefined : { readOnly: entry.readOnly };
      },
      connectionTarget: async entryId => (entryId === "limited" ? (limitedTarget as ConnectionTarget) : (superTarget as ConnectionTarget)),
      sessionDefaults: sessionService,
      openSession: (lease, dshSessionId) => sessionService.openFor(lease, dshSessionId),
    },
  });
  history = [];
  const recorder: HistoryRecorderFace = {
    read: async () => [],
    record: async input => {
      history.push(input);
      return { id: `hist-${String(history.length)}` } as HistoryItemRecord;
    },
  };
  write = createWriteService({
    pools,
    sessions,
    history: recorder,
    deps: {
      entryRecord: async entryId => {
        const entry = entries[entryId];
        return entry === undefined ? undefined : { readOnly: entry.readOnly };
      },
      connectionTarget: async entryId => (entryId === "limited" ? (limitedTarget as ConnectionTarget) : (superTarget as ConnectionTarget)),
      openSession: (lease, dshSessionId) => sessionService.openFor(lease, dshSessionId),
      settleCursors: async sqlSessionId => {
        await execution.releaseSession(sqlSessionId);
      },
    },
  });
});

afterEach(async () => {
  await execution.close();
  await sessions.closeAll();
  await pools.closeAll();
});

function leaseOf(entryId: string): PoolLease {
  const target = entryId === "limited" ? (limitedTarget as ConnectionTarget) : (superTarget as ConnectionTarget);
  return { entryId, target, readOnly: entries[entryId]?.readOnly ?? false };
}

/** One direct read/write on a pooled connection, for assertions only. */
async function sql(entryId: string, text: string, values?: readonly unknown[]): Promise<Record<string, unknown>[]> {
  const client: PoolClientFace = await pools.acquire(leaseOf(entryId));
  try {
    const result = (await client.query({ text, values: values ?? [] })) as { rows?: Record<string, unknown>[] };
    return result.rows ?? [];
  } finally {
    client.release();
  }
}

function request(intents: readonly WriteIntent[], overrides: Partial<WriteRequest> = {}): WriteRequest {
  counter += 1;
  return { entryId: "rw", sessionId: "sandbox-write", executionId: `exec-${String(counter)}`, intents, ...overrides };
}

async function run(intents: readonly WriteIntent[], overrides: Partial<WriteRequest> = {}): Promise<WriteResponse | WriteFailure> {
  return (await write.write(request(intents, overrides))).body;
}

function failureOf(body: WriteResponse | WriteFailure): WriteFailure {
  if (body.ok) throw new Error(`expected a failure, got ${JSON.stringify(body)}`);
  return body;
}

function successOf(body: WriteResponse | WriteFailure): WriteResponse {
  if (!body.ok) throw new Error(`expected success, got ${JSON.stringify(body)}`);
  return body;
}

describe.skipIf(!enabled)("write path on a real server", () => {
  it("commits a staged insert, update and delete in one batch", async () => {
    const answer = successOf(
      await run([
        { op: "insert", schema: "public", table: "write_defaults", values: {} },
        { op: "update", schema: "public", table: "write_parent", key: { id: 1 }, set: { label: "renamed" }, original: { label: "parent" } },
        { op: "delete", schema: "public", table: "write_child", key: { id: 10 } },
      ]),
    );
    expect(answer.results.map(result => result.op)).toEqual(["insert", "update", "delete"]);
    expect(answer.results[0]?.returning?.id).toEqual(expect.any(String));
    expect(answer.session.transaction.status).toBe("I");

    const defaults = await sql("rw", "select note, created_at is not null as stamped from write_defaults where id = $1", [answer.results[0]?.returning?.id]);
    expect(defaults[0]).toMatchObject({ note: "seed", stamped: true });
    expect((await sql("rw", "select label from write_parent where id = 1"))[0]?.label).toBe("renamed");
    expect(await sql("rw", "select id from write_child where id = 10")).toHaveLength(0);
    expect(history[0]).toMatchObject({ source: "data-write", parameterized: true, status: "ok", statementCount: 3 });
    expect(history[0]?.sql).toContain("$1::");
  });

  it("updates a composite primary key row and a unique-key fallback row", async () => {
    const composite = successOf(
      await run([
        {
          op: "update",
          schema: "public",
          table: "write_composite",
          key: { id: "11111111-1111-1111-1111-111111111111", tenant: "acme" },
          set: { qty: 5, tags: ["x", "y"], meta: { changed: true } },
          original: { qty: 1, tags: ["a", "b"], meta: { n: 1 } },
        },
      ]),
    );
    expect(composite.results[0]?.rowCount).toBe(1);
    const row = (await sql("rw", "select qty, tags, meta from write_composite where tenant = 'acme'"))[0];
    expect(row?.qty).toBe(5);
    expect(row?.tags).toEqual(["x", "y"]);
    expect(row?.meta).toEqual({ changed: true });

    const fallback = successOf(
      await run([{ op: "update", schema: "public", table: "write_alt", key: { code: "alt-1" }, set: { label: "updated" }, original: { label: "one" } }]),
    );
    expect(fallback.results[0]?.rowCount).toBe(1);
    expect((await sql("rw", "select label from write_alt where code = 'alt-1'"))[0]?.label).toBe("updated");
  });

  it("refuses tables without a usable row identity", async () => {
    for (const intent of [
      { op: "insert", schema: "public", table: "write_bare", values: { note: "x" } },
      { op: "insert", schema: "public", table: "write_partial", values: { code: "p", flag: true } },
      { op: "insert", schema: "public", table: "write_nullable", values: { code: "n" } },
    ] as const) {
      const failure = failureOf(await run([intent]));
      expect(failure.error).toMatchObject({ kind: "gateway", code: "write-forbidden", context: { reason: "no-row-identity" } });
      expect(failure.repository).toBe("unchanged");
    }
  });

  it("turns a stale original value into a conflict and leaves the row alone", async () => {
    await sql("rw", "insert into write_composite (id, tenant, qty) values ('22222222-2222-2222-2222-222222222222', 'acme', 1)");
    await sql("rw", "update write_composite set qty = 2 where id = '22222222-2222-2222-2222-222222222222'");
    const failure = failureOf(
      await run([
        {
          op: "update",
          schema: "public",
          table: "write_composite",
          key: { id: "22222222-2222-2222-2222-222222222222", tenant: "acme" },
          set: { qty: 9 },
          original: { qty: 1 },
        },
      ]),
    );
    expect(failure.error).toMatchObject({ kind: "gateway", code: "write-conflict" });
    expect(failure.failedIndex).toBe(0);
    expect(failure.repository).toBe("unchanged");
    expect((await sql("rw", "select qty from write_composite where id = '22222222-2222-2222-2222-222222222222'"))[0]?.qty).toBe(2);
  });

  it("rolls a failed batch back and reports the executed count", async () => {
    const failure = failureOf(
      await run([
        { op: "insert", schema: "public", table: "write_child", values: { id: 20, parent_id: 1, note: "ok" } },
        { op: "insert", schema: "public", table: "write_child", values: { id: 21, parent_id: 999, note: "bad" } },
      ]),
    );
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "23503" });
    expect(failure.failedIndex).toBe(1);
    expect(failure.repository).toBe("unchanged");
    expect((failure.results ?? []).map(result => result.intentIndex)).toEqual([0]);
    expect(await sql("rw", "select id from write_child where id in (20, 21)")).toHaveLength(0);
    expect(history[0]).toMatchObject({ status: "error", statementCount: 1, sqlState: "23503" });
  });

  it("refuses generated and identity-ALWAYS columns", async () => {
    for (const intent of [
      { op: "insert", schema: "public", table: "write_generated", values: { id: 1, parts: 2, total: 4 } },
      { op: "update", schema: "public", table: "write_generated", key: { id: 1 }, set: { total: 5 }, original: { total: 4 } },
      { op: "insert", schema: "public", table: "write_identity", values: { id: "7", note: "x" } },
    ] as const) {
      const failure = failureOf(await run([intent]));
      expect(failure.error).toMatchObject({ kind: "gateway", code: "write-forbidden", context: { reason: "generated-column" } });
    }
  });

  it("refuses a draft that references another draft before any transaction", async () => {
    const failure = failureOf(
      await run([
        { op: "insert", schema: "public", table: "write_parent", values: { id: 500, label: "staged parent" } },
        { op: "insert", schema: "public", table: "write_child", values: { id: 5001, parent_id: 500, note: "staged child" } },
      ]),
    );
    expect(failure.error).toMatchObject({ kind: "gateway", code: "invalid-write-intent", context: { reason: "cross-staged-fk" } });
    expect(failure.repository).toBe("unchanged");
    expect(await sql("rw", "select id from write_parent where id = 500")).toHaveLength(0);
    expect(history[0]).toMatchObject({ status: "error", statementCount: 0 });
  });

  it("refuses a missing required column before any transaction", async () => {
    const failure = failureOf(await run([{ op: "insert", schema: "public", table: "write_parent", values: { label: "no id" } }]));
    expect(failure.error).toMatchObject({ kind: "gateway", code: "invalid-write-intent", context: { reason: "missing-fields", columns: "id" } });
    expect(failure.repository).toBe("unchanged");
  });

  it("maps a restricted role's refused write to 42501", async () => {
    const failure = failureOf(
      await run([{ op: "insert", schema: "public", table: "write_parent", values: { id: 30, label: "denied" } }], { entryId: "limited" }),
    );
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "42501" });
    expect(failure.repository).toBe("unchanged");
    expect(await sql("rw", "select id from write_parent where id = 30")).toHaveLength(0);
  });

  it("refuses a write on a read-only entry at the GUC (25006)", async () => {
    const failure = failureOf(
      await run([{ op: "insert", schema: "public", table: "write_parent", values: { id: 40, label: "read only" } }], { entryId: "ro" }),
    );
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "25006" });
    expect(failure.repository).toBe("unchanged");
    expect(await sql("rw", "select id from write_parent where id = 40")).toHaveLength(0);
  });

  it("refuses the six mode statements and RESET ALL on the read-only SQL-session face", async () => {
    const forms = [
      "SET default_transaction_read_only = off",
      "RESET default_transaction_read_only",
      "SET TRANSACTION READ WRITE",
      "SET SESSION CHARACTERISTICS AS TRANSACTION READ WRITE",
      "SET transaction_read_only = off",
      "BEGIN READ WRITE",
      "RESET ALL",
    ];
    for (const [index, form] of forms.entries()) {
      const answer = await execution.execute({
        entryId: "ro",
        sessionId: "guard-session",
        executionId: `guard-${String(index)}`,
        sql: `${form}; INSERT INTO write_parent (id, label) VALUES (9001, 'bypass')`,
        source: "repl",
      } satisfies ExecuteRequest);
      expect(answer.body).toMatchObject({ ok: false, error: { kind: "gateway", code: "read-only-guard" } });
      const rows = await sql("rw", "select id from write_parent where id = 9001");
      expect(rows).toHaveLength(0);
    }
    expect((await sql("rw", "show default_transaction_read_only"))[0]?.default_transaction_read_only).toBe("off");
  });
});
