/**
 * The E group's service: open, read, close and the session-default contract.
 *
 * The subject is the behaviour ticket 09 pinned, not the storage mechanics:
 * a new session takes the saved defaults once, an explicit save applies them to
 * idle sessions and leaves a reader's transaction alone, a failed application
 * degrades the session and the state endpoint says so, and closing a session
 * settles its cursors before the connection goes back.
 */
import { describe, expect, it } from "vitest";

import { SESSION_GUC_WHITELIST, type ConnectionTarget } from "../src/shared.ts";
import type { PoolClientFace, PoolLease, PoolRegistry } from "../src/host/pool.ts";
import type { RegistryService } from "../src/host/registry.ts";
import { createSessionService } from "../src/host/session-service.ts";
import { createSqlSessionRegistry } from "../src/host/session.ts";
import { createMemoryStore, type EntryRecord, type InstanceRecord, type RegistryStore } from "../src/host/storage.ts";

const entry: EntryRecord = { id: "entry-1", instanceId: "inst-1", database: "appdb", readOnly: false, searchPath: "legacy_path" };
const instance: InstanceRecord = {
  id: "inst-1",
  label: "local",
  host: "127.0.0.1",
  port: 15432,
  user: "sandbox",
  ssl: "disable",
  credential: { kind: "inline", password: "pw" },
};
const target: ConnectionTarget = { host: "127.0.0.1", port: 15432, user: "sandbox", password: "pw", database: "appdb", ssl: "disable" };

interface SentQuery {
  readonly sql: string;
  readonly values?: readonly unknown[];
}

/** One scripted pinned connection that keeps its own GUC state. */
function makeClient(options: { readonly failRole?: Error; readonly pid?: number } = {}): {
  client: PoolClientFace & { _txStatus?: string };
  sent: SentQuery[];
  values: Record<string, string>;
} {
  const sent: SentQuery[] = [];
  const values: Record<string, string> = {
    search_path: '"$user", public',
    role: "none",
    statement_timeout: "30s",
    lock_timeout: "5s",
    idle_in_transaction_session_timeout: "0",
    default_transaction_isolation: "read committed",
    TimeZone: "UTC",
    work_mem: "4MB",
  };
  const client = {
    _txStatus: "I",
    processID: options.pid ?? 4242,
    async query(config: unknown): Promise<unknown> {
      if (typeof config === "string") {
        sent.push({ sql: config });
        if (config.startsWith("SET ROLE")) {
          if (options.failRole !== undefined) throw options.failRole;
          values.role = config.slice("SET ROLE ".length).replace(/^"|"$/gu, "");
          return { command: "SET", rowCount: null, rows: [], fields: [] };
        }
        if (config.startsWith("RESET ")) {
          const name = config.slice("RESET ".length);
          if (name === "ROLE") values.role = "none";
          else values[name] = name === "work_mem" ? "4MB" : name === "search_path" ? '"$user", public' : values[name] ?? "";
          return { command: "RESET", rowCount: null, rows: [], fields: [] };
        }
        if (config === "ROLLBACK") {
          client._txStatus = "I";
          return { command: "ROLLBACK", rowCount: null, rows: [], fields: [] };
        }
        if (config === "COMMIT") {
          client._txStatus = "I";
          return { command: "COMMIT", rowCount: null, rows: [], fields: [] };
        }
        return { command: "SET", rowCount: null, rows: [], fields: [] };
      }
      const record = config as { text: string; values?: readonly unknown[]; rowMode?: string };
      sent.push({ sql: record.text, ...(record.values === undefined ? {} : { values: record.values }) });
      if (record.text.includes("FROM pg_settings")) {
        const wanted = Array.isArray(record.values?.[0]) ? (record.values?.[0] as readonly string[]) : [];
        const catalog: readonly (readonly unknown[])[] = [
          ["search_path", "string", null, null],
          ["statement_timeout", "integer", "ms", null],
          ["lock_timeout", "integer", "ms", null],
          ["idle_in_transaction_session_timeout", "integer", "ms", null],
          ["default_transaction_isolation", "enum", null, ["read committed", "serializable"]],
          ["TimeZone", "string", null, null],
          ["work_mem", "integer", "kB", null],
        ];
        return { command: "SELECT", rowCount: wanted.length, rows: catalog.filter(row => wanted.includes(String(row[0]))), fields: [] };
      }
      if (record.text.includes("pg_has_role")) {
        return { command: "SELECT", rowCount: 1, rows: [[true]], fields: [] };
      }
      if (record.text === "SELECT set_config($1, $2, false)") {
        const name = String(record.values?.[0] ?? "");
        values[name] = String(record.values?.[1] ?? "");
        return { command: "SELECT", rowCount: 1, rows: [[values[name]]], fields: [] };
      }
      if (record.text.startsWith("SELECT current_setting(")) {
        return { command: "SELECT", rowCount: 1, rows: [SESSION_GUC_WHITELIST.map(name => values[name] ?? "")], fields: [] };
      }
      return { command: "SELECT", rowCount: 0, rows: [], fields: [] };
    },
    release(): void {
      // nothing to release in this fake
    },
  };
  return { client, sent, values };
}

interface Harness {
  readonly service: ReturnType<typeof createSessionService>;
  readonly store: RegistryStore;
  readonly sessions: ReturnType<typeof createSqlSessionRegistry>;
  readonly clients: ReturnType<typeof makeClient>[];
  readonly acquired: PoolLease[];
  readonly closeOrder: string[];
}

function harness(options: { readonly failRole?: Error; readonly acquireDelayMs?: number } = {}): Harness {
  const store = createMemoryStore();
  const clients: ReturnType<typeof makeClient>[] = [];
  const acquired: PoolLease[] = [];
  const closeOrder: string[] = [];
  const pools: PoolRegistry = {
    async acquire(lease) {
      acquired.push(lease);
      if (options.acquireDelayMs !== undefined) await new Promise(resolve => setTimeout(resolve, options.acquireDelayMs));
      const next = makeClient(options.failRole === undefined ? {} : { failRole: options.failRole });
      clients.push(next);
      return next.client;
    },
    release: async () => undefined,
    cancel: async () => false,
    stats: () => ({ max: 4, total: 0, idle: 0, waiting: 0 }),
    typeNames: () => new Map(),
    closeAll: async () => undefined,
  };
  const sessions = createSqlSessionRegistry({
    pools,
    beforeClose: async () => {
      closeOrder.push("cursors");
    },
  });
  const registry = {
    entryRecord: async (id: string) => (id === entry.id ? entry : undefined),
    instanceRecord: async (id: string) => (id === instance.id ? instance : undefined),
    connectionTarget: async () => target,
  } as unknown as RegistryService;
  const service = createSessionService({ registry, pools, sessions, store });
  return { service, store, sessions, clients, acquired, closeOrder };
}

describe("opening a SQL session", () => {
  it("applies the saved defaults once and reports the effective values", async () => {
    const h = harness();
    await h.store.putSessionConfig(entry.id, {
      version: 1,
      gucs: { search_path: '"$user", public', statement_timeout: "5s", role: "sandbox_role" },
    });
    const answer = await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.transaction).toEqual({ status: "I" });
    expect(answer.backendPid).toBe(4242);
    expect(answer.gucs).toMatchObject({ search_path: '"$user", public', statement_timeout: "5s", role: "sandbox_role" });
    expect(answer.degraded).toBeUndefined();
    const writes = h.clients[0]?.sent.filter(query => query.sql === "SELECT set_config($1, $2, false)");
    expect(writes?.map(query => query.values)).toEqual([
      ["search_path", '"$user", public'],
      ["statement_timeout", "5s"],
    ]);
    expect(h.clients[0]?.sent.map(query => query.sql)).toContain('SET ROLE "sandbox_role"');
  });

  it("prefers the saved search_path over the entry's older fallback, and falls back when the map has none", async () => {
    const h = harness();
    await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    expect(h.clients[0]?.values.search_path).toBe("legacy_path");

    await h.store.putSessionConfig(entry.id, { version: 1, gucs: { search_path: "public, drizzle" } });
    const fresh = harness();
    await fresh.store.putSessionConfig(entry.id, { version: 1, gucs: { search_path: "public, drizzle" } });
    await fresh.service.open({ entryId: entry.id, sessionId: "chat-1" });
    expect(fresh.clients[0]?.values.search_path).toBe("public, drizzle");
  });

  it("reuses an existing session without re-applying defaults over the reader's runtime SETs", async () => {
    const h = harness();
    await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    const first = h.sessions.find(entry.id, "chat-1");
    first?.client.query({ text: "SELECT set_config($1, $2, false)", values: ["statement_timeout", "1s"] });
    const writesBefore = h.clients[0]?.sent.filter(query => query.sql === "SELECT set_config($1, $2, false)").length;
    await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    expect(h.sessions.size()).toBe(1);
    const writesAfter = h.clients[0]?.sent.filter(query => query.sql === "SELECT set_config($1, $2, false)").length;
    expect(writesAfter).toBe(writesBefore);
  });

  it("shares one in-flight open between concurrent first calls", async () => {
    const h = harness({ acquireDelayMs: 20 });
    const [first, second] = await Promise.all([
      h.service.open({ entryId: entry.id, sessionId: "chat-1" }),
      h.service.open({ entryId: entry.id, sessionId: "chat-1" }),
    ]);
    expect(first.ok && second.ok).toBe(true);
    if (!first.ok || !second.ok) return;
    expect(second.sqlSessionId).toBe(first.sqlSessionId);
    expect(h.clients).toHaveLength(1);
  });

  it("degrades a session whose role default cannot be applied", async () => {
    const denial = Object.assign(new Error("permission denied to set role"), { code: "42501" });
    const h = harness({ failRole: denial });
    await h.store.putSessionConfig(entry.id, { version: 1, gucs: { role: "admin", statement_timeout: "5s" } });
    const answer = await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.degraded?.failedGuc).toMatchObject({ name: "role", sqlState: "42501" });
    // The later statement_timeout was not attempted after the refusal.
    expect(h.clients[0]?.sent.some(query => query.values?.[0] === "statement_timeout")).toBe(false);
  });
});

describe("reading a session", () => {
  it("maps I/T/E and busy onto the closed state vocabulary", async () => {
    const h = harness();
    const opened = await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    if (!opened.ok) throw new Error("open refused");
    const record = h.sessions.byId(opened.sqlSessionId);
    if (record === undefined) throw new Error("session missing");

    expect(await h.service.get(opened.sqlSessionId)).toMatchObject({ state: "idle", transaction: { status: "I" } });

    const indicator = record.client as { _txStatus?: string };
    indicator._txStatus = "T";
    const inTransaction = await h.service.get(opened.sqlSessionId);
    expect(inTransaction).toMatchObject({ state: "in-transaction", transaction: { status: "T" } });

    indicator._txStatus = "E";
    expect(await h.service.get(opened.sqlSessionId)).toMatchObject({ state: "failed-transaction", transaction: { status: "E" } });

    indicator._txStatus = "I";
    record.busy = true;
    const busy = await h.service.get(opened.sqlSessionId);
    expect(busy).toMatchObject({ state: "active", gucsStale: true });

    record.degraded = { failedGuc: { name: "role", message: "denied" } };
    expect(await h.service.get(opened.sqlSessionId)).toMatchObject({ state: "degraded" });
  });

  it("answers sql-session-not-found for an unknown id", async () => {
    const h = harness();
    expect(await h.service.get("missing")).toMatchObject({ ok: false, error: { kind: "gateway", code: "sql-session-not-found" } });
  });
});

describe("saving defaults", () => {
  it("refuses a name outside the whitelist without persisting anything", async () => {
    const h = harness();
    const answer = await h.service.saveConfig(entry.id, { default_transaction_read_only: "off" });
    expect(answer).toMatchObject({ ok: false, error: { kind: "gateway", code: "invalid-guc" } });
    expect(await h.store.loadSessionConfig(entry.id)).toBeUndefined();
  });

  it("persists and applies to an idle session, and clearing restores the entry fallback", async () => {
    const h = harness();
    const opened = await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    if (!opened.ok) throw new Error("open refused");

    const saved = await h.service.saveConfig(entry.id, { search_path: "public, drizzle", statement_timeout: "7s" });
    expect(saved).toMatchObject({ ok: true, storage: "memory" });
    if (!saved.ok) return;
    expect(saved.applied).toEqual([{ sqlSessionId: opened.sqlSessionId, ok: true }]);
    expect(await h.store.loadSessionConfig(entry.id)).toEqual({
      version: 1,
      gucs: { search_path: "public, drizzle", statement_timeout: "7s" },
    });

    const cleared = await h.service.saveConfig(entry.id, {});
    expect(cleared.ok).toBe(true);
    expect(await h.store.loadSessionConfig(entry.id)).toBeUndefined();
    const status = await h.service.get(opened.sqlSessionId);
    expect(status.ok && status.gucs.search_path).toBe("legacy_path");
  });

  it("resets every applied default that the new map no longer names", async () => {
    const h = harness();
    const opened = await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    if (!opened.ok) throw new Error("open refused");
    await h.service.saveConfig(entry.id, { work_mem: "16MB", statement_timeout: "7s", search_path: "drizzle" });
    expect(h.clients[0]?.values.work_mem).toBe("16MB");
    expect(h.clients[0]?.values.statement_timeout).toBe("7s");

    // Only statement_timeout remains; work_mem must stop applying and the
    // cleared search_path falls back to the entry's own searchPath.
    await h.service.saveConfig(entry.id, { statement_timeout: "7s" });
    expect(h.clients[0]?.values.work_mem).toBe("4MB");
    expect(h.clients[0]?.values.search_path).toBe("legacy_path");
    expect(h.clients[0]?.sent.map(query => query.sql)).toContain("RESET work_mem");
    const status = await h.service.get(opened.sqlSessionId);
    expect(status.ok && status.gucs.work_mem).toBe("4MB");
  });

  it("leaves a reader's own SET alone when the matching default is removed", async () => {
    const h = harness();
    await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    await h.service.saveConfig(entry.id, { work_mem: "16MB" });
    const client = h.clients[0];
    if (client === undefined) throw new Error("no client");

    // The reader runs `SET work_mem = '32MB'` in the console after the panel
    // applied its own value; that is runtime state, not the panel's to undo.
    client.values.work_mem = "32MB";

    await h.service.saveConfig(entry.id, {});
    expect(client.values.work_mem).toBe("32MB");
    expect(client.sent.map(query => query.sql)).not.toContain("RESET work_mem");
  });

  it("returns a cleared timeout to the connection baseline rather than the server default", async () => {
    const h = harness();
    await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    await h.service.saveConfig(entry.id, { statement_timeout: "7s" });
    await h.service.saveConfig(entry.id, {});
    const write = h.clients[0]?.sent.find(query => query.values?.[0] === "statement_timeout" && query.values?.[1] === "30000");
    expect(write).toBeDefined();
  });

  it("resets a gateway-applied role when the map no longer names one", async () => {
    const h = harness();
    const opened = await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    if (!opened.ok) throw new Error("open refused");
    await h.service.saveConfig(entry.id, { role: "sandbox_role" });
    expect(h.clients[0]?.values.role).toBe("sandbox_role");

    await h.service.saveConfig(entry.id, {});
    expect(h.clients[0]?.values.role).toBe("none");
    expect(h.clients[0]?.sent.map(query => query.sql)).toContain("RESET ROLE");
    const status = await h.service.get(opened.sqlSessionId);
    expect(status.ok && status.gucs.role).toBe("none");
  });

  it("leaves a busy or in-transaction session alone and says so", async () => {
    const h = harness();
    const opened = await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    if (!opened.ok) throw new Error("open refused");
    const record = h.sessions.byId(opened.sqlSessionId);
    if (record === undefined) throw new Error("session missing");
    record.busy = true;
    const saved = await h.service.saveConfig(entry.id, { statement_timeout: "2s" });
    expect(saved.ok).toBe(true);
    if (!saved.ok) return;
    expect(saved.applied[0]).toMatchObject({ sqlSessionId: opened.sqlSessionId, ok: false });
    expect(saved.applied[0]?.failedGuc?.message).toContain("busy");
  });

  it("answers entry-not-found for a missing entry", async () => {
    const h = harness();
    expect(await h.service.saveConfig("missing", {})).toMatchObject({ ok: false, error: { kind: "gateway", code: "entry-not-found" } });
    expect(await h.service.readConfig("missing")).toMatchObject({ ok: false, error: { kind: "gateway", code: "entry-not-found" } });
  });

  it("reads an empty config with the storage tier", async () => {
    const h = harness();
    expect(await h.service.readConfig(entry.id)).toEqual({ ok: true, gucs: {}, storage: "memory" });
  });
});

describe("closing a session", () => {
  it("is idempotent and reports a rollback when a transaction was open", async () => {
    const h = harness();
    const opened = await h.service.open({ entryId: entry.id, sessionId: "chat-1" });
    if (!opened.ok) throw new Error("open refused");
    const record = h.sessions.byId(opened.sqlSessionId);
    if (record === undefined) throw new Error("session missing");
    (record.client as { _txStatus?: string })._txStatus = "T";
    expect(await h.service.close(opened.sqlSessionId)).toEqual({ ok: true, rolledBack: true });
    expect(await h.service.close(opened.sqlSessionId)).toEqual({ ok: true });
    expect(h.closeOrder).toContain("cursors");
    expect(h.clients[0]?.sent.map(query => query.sql)).toContain("ROLLBACK");
  });
});
