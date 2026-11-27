/**
 * Session defaults against a real server, on both execution paths.
 *
 * The contract (ticket 11 rev3 / 09 R7) is that a stateless data read and a
 * pinned session apply the same defaults through the same function, so the
 * grid cannot read as the connection user with the server's default schema
 * while the REPL reads as the configured role. This suite is the only place a
 * real `SET ROLE` and a real `search_path` can be observed: the unit suite's
 * driver only records what was sent.
 *
 * Gated on `PG_CONSOLE_SANDBOX_URL`, which only `scripts/sandbox.mjs` sets.
 */
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createExecutionService, type ExecutionService } from "../../src/host/execute.ts";
import { createPoolRegistry, type PoolRegistry } from "../../src/host/pool.ts";
import type { RegistryService } from "../../src/host/registry.ts";
import { createSqlSessionRegistry, type SqlSessionRegistry } from "../../src/host/session.ts";
import { createSessionService, type SessionService } from "../../src/host/session-service.ts";
import type { EntryRecord, RegistryStore, SessionConfigRecord } from "../../src/host/storage.ts";
import type { ConnectionTarget, ExecuteFailure, ExecuteResponse, Row } from "../../src/shared.ts";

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
let sessions: SqlSessionRegistry;
let counter = 0;
/** The mutable entry and defaults the service resolves per execution. */
let entry: EntryRecord;
let config: SessionConfigRecord | undefined;

beforeEach(() => {
  entry = { id: "sandbox", instanceId: "i1", database: "d", readOnly: false, searchPath: "public, drizzle" };
  config = { version: 1, gucs: { role: "sandbox_limited" } };
  pools = createPoolRegistry();
  sessions = createSqlSessionRegistry({ pools, newId: () => "sql-1" });
  // The real service against a real server: a registry and a store that answer
  // from the mutable entry and config above are the only fakes, so both paths
  // run the production wiring (openFor for pins, the same service for reads).
  const registry = {
    entryRecord: async (id: string) => (id === entry.id ? entry : undefined),
    instanceRecord: async () => ({ id: entry.instanceId }),
    connectionTarget: async () => target as ConnectionTarget,
  } as unknown as RegistryService;
  const store = {
    tier: "file",
    loadSessionConfig: async () => config,
    putSessionConfig: async () => undefined,
  } as unknown as RegistryStore;
  const sessionService: SessionService = createSessionService({ registry, pools, sessions, store });
  service = createExecutionService({
    pools,
    sessions,
    deps: {
      entryRecord: async () => entry,
      connectionTarget: async () => target as ConnectionTarget,
      sessionDefaults: sessionService,
      openSession: (lease, dshSessionId) => sessionService.openFor(lease, dshSessionId),
    },
  });
});

afterEach(async () => {
  await service.close();
});

function sessionId(): string {
  counter += 1;
  return `sandbox-defaults-${String(counter)}`;
}

function executionId(): string {
  counter += 1;
  return `sandbox-defaults-exec-${String(counter)}`;
}

async function run(
  sql: string,
  options: { readonly source?: "repl" | "data-read"; readonly session?: string; readonly rowLimit?: number } = {},
): Promise<ExecuteResponse | ExecuteFailure> {
  return (
    await service.execute({
      entryId: "sandbox",
      sessionId: options.session ?? sessionId(),
      executionId: executionId(),
      sql,
      source: options.source ?? "data-read",
      ...(options.rowLimit === undefined ? {} : { options: { rowLimit: options.rowLimit } }),
    })
  ).body;
}

function rowsOf(answer: ExecuteResponse): readonly Row[] {
  return answer.results[0]?.rows ?? [];
}

describe.skipIf(!enabled)("session defaults on a real server", () => {
  it("gives a stateless data read the configured role and search_path", async () => {
    const answer = (await run("SELECT current_user, current_schemas(false), pg_backend_pid()")) as ExecuteResponse;
    expect(answer.ok).toBe(true);
    const row = rowsOf(answer)[0] ?? [];
    expect(row[0]).toBe("sandbox_limited");
    expect(row[1]).toContain("drizzle");
    // An unqualified table that only exists in drizzle resolves through the
    // configured search_path, which is the reader-visible consequence.
    const seeded = (await run("SELECT count(*) FROM seed_items")) as ExecuteResponse;
    expect(rowsOf(seeded)[0]?.[0]).toBe("2");
  });

  it("gives a pinned session the same role and search_path, and restores the connection when it closes", async () => {
    const session = sessionId();
    const pinned = (await run("SELECT current_user, current_schemas(false), pg_backend_pid()", { source: "repl", session })) as ExecuteResponse;
    const dataRead = (await run("SELECT current_user, current_schemas(false)", { source: "data-read" })) as ExecuteResponse;
    // Both paths read the same role and the same schema view.
    expect(rowsOf(pinned)[0]?.[0]).toBe("sandbox_limited");
    expect(rowsOf(pinned)[0]?.[1]).toEqual(rowsOf(dataRead)[0]?.[1]);
    expect(rowsOf(pinned)[0]?.[0]).toBe(rowsOf(dataRead)[0]?.[0]);

    // Closing the pin puts the pooled connection back to the server's own
    // identity; the next pin must not inherit sandbox_limited.
    const pid = rowsOf(pinned)[0]?.[2];
    await sessions.close("sql-1");
    config = undefined;
    entry = { id: "sandbox", instanceId: "i1", database: "d", readOnly: false };
    const fresh = (await run("SELECT current_user, pg_backend_pid()")) as ExecuteResponse;
    expect(rowsOf(fresh)[0]?.[0]).toBe("sandbox");
    expect(rowsOf(fresh)[0]?.[1]).toBe(pid);
  });

  it("restores the connection after a stateless read, so the next read sees the server default", async () => {
    const first = (await run("SELECT current_user, pg_backend_pid()")) as ExecuteResponse;
    const pid = rowsOf(first)[0]?.[1];
    expect(rowsOf(first)[0]?.[0]).toBe("sandbox_limited");

    config = undefined;
    entry = { id: "sandbox", instanceId: "i1", database: "d", readOnly: false };
    const second = (await run("SELECT current_user, pg_backend_pid()")) as ExecuteResponse;
    expect(rowsOf(second)[0]?.[0]).toBe("sandbox");
    // The same pooled connection, so the reset is what changed the answer.
    expect(rowsOf(second)[0]?.[1]).toBe(pid);
  });

  it("keeps the defaults while a cursor is open and restores them when it is released", async () => {
    const paged = (await run("SELECT g, current_user AS u, pg_backend_pid() AS pid FROM generate_series(1, 3) AS g", { rowLimit: 1 })) as ExecuteResponse;
    expect(paged.cursor).toEqual({ hasMore: true });
    const pid = rowsOf(paged)[0]?.[2];
    expect(rowsOf(paged)[0]?.[1]).toBe("sandbox_limited");
    await service.release({ executionId: paged.executionId });

    config = undefined;
    entry = { id: "sandbox", instanceId: "i1", database: "d", readOnly: false };
    const after = (await run("SELECT current_user, pg_backend_pid()")) as ExecuteResponse;
    expect(rowsOf(after)[0]?.[0]).toBe("sandbox");
    expect(rowsOf(after)[0]?.[1]).toBe(pid);
  });

  it("keeps the configured statement_timeout instead of the gateway ceiling", async () => {
    config = { version: 1, gucs: { statement_timeout: "7s", lock_timeout: "3s" } };
    const answer = (await run("SELECT current_setting('statement_timeout'), current_setting('lock_timeout')")) as ExecuteResponse;
    expect(answer.ok).toBe(true);
    // The gateway's own SET LOCAL used to overwrite both with 30s/5s, which
    // made the two whitelisted inputs dead on the data path.
    expect(rowsOf(answer)[0]).toEqual(["7s", "3s"]);
  });

  it("fails closed when a default is refused, and leaves the pool usable", async () => {
    config = { version: 1, gucs: { role: "sandbox_limited", work_mem: "not-a-size" } };
    const refused = (await run("SELECT 1")) as ExecuteFailure;
    expect(refused.ok).toBe(false);
    expect(refused.error).toMatchObject({ kind: "gateway", code: "defaults-apply-failed", context: { guc: "work_mem" } });

    config = undefined;
    entry = { id: "sandbox", instanceId: "i1", database: "d", readOnly: false };
    const usable = (await run("SELECT 1 AS n")) as ExecuteResponse;
    expect(rowsOf(usable)).toEqual([[1]]);
  });
});
