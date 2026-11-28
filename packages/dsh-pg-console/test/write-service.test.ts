/**
 * The write service over a scripted driver.
 *
 * The subject is the batch lifecycle: one explicit transaction, per-statement
 * results, the failed index and statement count on a rollback, `repository`
 * semantics, the cancel ledger, and the history record the gateway writes.
 * PostgreSQL itself is the sandbox suite's job; here a fake client answers the
 * catalog reads and the generated statements so every branch is reachable.
 */
import { describe, expect, it } from "vitest";

import type { ConnectionTarget, WriteFailure, WriteIntent, WriteRequest, WriteResponse } from "../src/shared.ts";
import { createSqlSessionRegistry } from "../src/host/session.ts";
import type { PoolClientFace, PoolLease, PoolRegistry } from "../src/host/pool.ts";
import { createWriteService, type WriteService } from "../src/host/write.ts";
import type { HistorySink } from "../src/host/history.ts";
import type { HistorySettlement } from "../src/host/history.ts";
import type { HistoryItemRecord } from "../src/host/storage.ts";

const target: ConnectionTarget = { host: "db", port: 5432, user: "u", password: "p", database: "d", ssl: "disable" };

interface FakeColumn {
  readonly name: string;
  readonly attnum: number;
  readonly type?: string;
  readonly cast?: string;
  readonly notNull?: boolean;
  readonly default?: string | null;
  readonly identity?: "" | "a" | "d";
  readonly generated?: "" | "s";
}

interface FakeTable {
  readonly relkind?: string;
  readonly columns: readonly FakeColumn[];
  readonly key?: { readonly kind: "primary" | "unique"; readonly columns: readonly string[] } | null;
  readonly fks?: readonly { readonly name: string; readonly columns: readonly string[]; readonly refSchema: string; readonly refTable: string; readonly refColumns: readonly string[] }[];
}

const todos: FakeTable = {
  columns: [
    { name: "id", attnum: 1, type: "uuid", cast: "uuid", notNull: true, default: "gen_random_uuid()" },
    { name: "title", attnum: 2, type: "text", cast: "text", notNull: true },
    { name: "note", attnum: 3, type: "text", cast: "text" },
  ],
  key: { kind: "primary", columns: ["id"] },
};

type StatementAnswer = { readonly rowCount?: number | null; readonly command?: string; readonly rows?: readonly unknown[] } | Error | "pending";

interface HarnessOptions {
  readonly readOnly?: boolean;
  readonly tables?: Readonly<Record<string, FakeTable>>;
  /** Answer the Nth generated statement (0-based, only INSERT/UPDATE/DELETE). */
  readonly statements?: (index: number, sql: string, values: readonly unknown[]) => StatementAnswer;
  /** Initial ReadyForQuery indicator. */
  readonly txStatus?: "I" | "T" | "E";
  readonly gatewayTransaction?: boolean;
  /** Called when the service settles a gateway-owned cursor transaction. */
  readonly settle?: (client: FakeClient) => void;
  readonly onQuery?: (text: string, values: readonly unknown[] | undefined) => void;
  /** Make BEGIN fail, the way an already-open transaction would. */
  readonly failBegin?: boolean;
  /** What `SHOW default_transaction_read_only` answers on the pinned client. */
  readonly pinnedReadOnly?: "on" | "off";
}

interface FakeClient extends PoolClientFace {
  _txStatus: "I" | "T" | "E";
  readonly sent: { readonly text: string; readonly values?: readonly unknown[] }[];
}

interface Harness {
  readonly service: WriteService;
  readonly client: FakeClient;
  readonly history: HistorySettlement[];
  readonly settled: string[];
  readonly canceled: { count: number };
  readonly acquires: { count: number };
  readonly sessions: ReturnType<typeof createSqlSessionRegistry>;
}

function makeHarness(options: HarnessOptions = {}): Harness {
  const tables = options.tables ?? { "public.todos": todos };
  const sent: { text: string; values?: readonly unknown[] }[] = [];
  const history: HistorySettlement[] = [];
  const settled: string[] = [];
  const canceled = { count: 0 };
  const acquires = { count: 0 };
  let statementIndex = 0;
  let pending: { resolve: (value: unknown) => void; reject: (error: unknown) => void } | undefined;
  const client: FakeClient = {
    _txStatus: options.txStatus ?? "I",
    sent,
    async query(config: unknown): Promise<unknown> {
      const record = config as { readonly text?: string; readonly values?: readonly unknown[] };
      const text = typeof config === "string" ? config : typeof record.text === "string" ? record.text : "";
      const values = typeof config === "string" ? undefined : record.values;
      sent.push({ text, ...(values === undefined ? {} : { values }) });
      options.onQuery?.(text, values);
      if (text === "BEGIN" || text === "COMMIT" || text === "ROLLBACK") {
        if (text === "BEGIN" && options.failBegin === true) {
          throw Object.assign(new Error("there is already a transaction in progress"), { code: "25001" });
        }
        client._txStatus = text === "BEGIN" ? "T" : "I";
        return { command: text, rowCount: null, rows: [] };
      }
      if (text.startsWith("SELECT set_config(")) return { command: "SELECT", rowCount: 1, rows: [[]] };
      if (text.startsWith("SHOW ")) {
        const name = text.slice(5).trim();
        const value = name === "default_transaction_read_only" ? (options.pinnedReadOnly ?? "on") : "5s";
        return { command: "SHOW", rowCount: 1, rows: [[value]] };
      }
      if (text.startsWith("select c.oid::text as oid")) {
        const [schema, table] = [String(values?.[0]), String(values?.[1])];
        const facts = tables[`${schema}.${table}`];
        return { rows: facts === undefined ? [] : [{ oid: `${schema}.${table}`, relkind: facts.relkind ?? "r" }] };
      }
      if (text.startsWith("select a.attnum as attnum")) {
        const facts = tables[String(values?.[0])];
        return {
          rows: (facts?.columns ?? []).map(column => ({
            attnum: column.attnum,
            name: column.name,
            type: column.type ?? "text",
            typname: (column.type ?? "text").replace(/\(.*\)$/u, ""),
            typtype: "b",
            typcategory: "S",
            typschema: "pg_catalog",
            elemname: null,
            elemtyptype: null,
            elemschema: null,
            notnull: column.notNull ?? false,
            default: column.default ?? null,
            identity: column.identity ?? "",
            generated: column.generated ?? "",
            enumlabels: null,
          })),
        };
      }
      if (text.startsWith("select i.indexrelid::text as oid")) {
        const facts = tables[String(values?.[0])];
        if (facts?.key === null || facts?.key === undefined) return { rows: [] };
        const attnums = facts.key.columns.map(name => facts.columns.find(column => column.name === name)?.attnum ?? 1);
        return {
          rows: [
            {
              oid: "9",
              primary_key: facts.key.kind === "primary",
              no_predicate: true,
              no_expression: true,
              immediate: true,
              nkey: attnums.length,
              indkey: JSON.stringify(attnums),
            },
          ],
        };
      }
      if (text.startsWith("select k.conname as name")) {
        const facts = tables[String(values?.[0])];
        return { rows: (facts?.fks ?? []).map(fk => ({ ...fk, columns: JSON.stringify(fk.columns), refcolumns: JSON.stringify(fk.refColumns) })) };
      }
      const answer = options.statements?.(statementIndex, text, values ?? []) ?? { rowCount: 1, command: "SELECT 1", rows: [] };
      statementIndex += 1;
      if (answer === "pending") {
        return await new Promise((resolve, reject) => {
          pending = { resolve, reject };
        });
      }
      if (answer instanceof Error) throw answer;
      return { command: answer.command ?? "SELECT 1", rowCount: answer.rowCount ?? 1, rows: answer.rows ?? [] };
    },
    release() {
      // no pooling in this harness
    },
    on() {
      return client;
    },
    removeListener() {
      return client;
    },
  };
  (client as unknown as { resolvePending: (answer: { rows?: unknown[]; rowCount?: number; error?: Error }) => void }).resolvePending = answer => {
    if (pending === undefined) throw new Error("no pending statement");
    if (answer.error !== undefined) pending.reject(answer.error);
    else pending.resolve({ command: "INSERT 0 1", rowCount: answer.rowCount ?? 1, rows: answer.rows ?? [] });
    pending = undefined;
  };

  const pools: PoolRegistry = {
    acquire: async (_lease: PoolLease) => {
      acquires.count += 1;
      return client;
    },
    release: async () => undefined,
    cancel: async () => {
      canceled.count += 1;
      return true;
    },
    stats: () => ({ max: 4, total: 1, idle: 1, waiting: 0 }),
    typeNames: () => new Map(),
    closeAll: async () => undefined,
  };
  let sessionSequence = 0;
  const sessions = createSqlSessionRegistry({ pools, newId: () => `sql-${String((sessionSequence += 1))}` });
  const recorder: HistorySink = {
    record: async input => {
      history.push(input);
      return `hist-${String(history.length)}`;
    },
  };
  const service = createWriteService({
    pools,
    sessions,
    history: recorder,
    deps: {
      entryRecord: async () => ({ readOnly: options.readOnly ?? false }),
      connectionTarget: async () => target,
      openSession: async (lease, dshSessionId) => {
        const record = await sessions.ensure(lease, dshSessionId);
        if (options.gatewayTransaction === true) record.gatewayTransaction = true;
        return record;
      },
      settleCursors: async sqlSessionId => {
        settled.push(sqlSessionId);
        client._txStatus = "I";
        const record = sessions.byId(sqlSessionId);
        if (record !== undefined) record.gatewayTransaction = false;
        options.settle?.(client);
      },
      workspaceOf: async () => "/work/space",
      now: () => 1_000,
    },
  });
  return { service, client, history, settled, canceled, acquires, sessions };
}

function insert(title: string): WriteIntent {
  return { op: "insert", schema: "public", table: "todos", values: { title } };
}

function request(overrides: Partial<WriteRequest> = {}): WriteRequest {
  return { entryId: "entry-1", sessionId: "session-a", executionId: "exec-1", intents: [insert("one")], ...overrides };
}

function failureOf(body: WriteResponse | WriteFailure): WriteFailure {
  if (body.ok) throw new Error("expected a failure");
  return body;
}

function successOf(body: WriteResponse | WriteFailure): WriteResponse {
  if (!body.ok) throw new Error(`expected success, got ${JSON.stringify(body)}`);
  return body;
}

describe("write service: one transaction per submission", () => {
  it("runs INSERT → UPDATE → DELETE inside one BEGIN/COMMIT and returns per-intent results", async () => {
    const harness = makeHarness({
      statements: () => ({ rowCount: 1, command: "INSERT 0 1", rows: [["id-1"]] }),
    });
    const answer = successOf(
      (
        await harness.service.write(
          request({
            intents: [
              insert("one"),
              { op: "update", schema: "public", table: "todos", key: { id: "id-1" }, set: { title: "two" }, original: { title: "one" } },
              { op: "delete", schema: "public", table: "todos", key: { id: "id-2" } },
            ],
          }),
        )
      ).body,
    );
    const text = harness.client.sent.map(entry => entry.text);
    // The catalog reads come first; the transaction wraps only the statements.
    expect(text.filter(entry => ["BEGIN", "COMMIT", "ROLLBACK"].includes(entry))).toEqual(["BEGIN", "COMMIT"]);
    const begin = text.indexOf("BEGIN");
    expect(text.findIndex(entry => entry.includes("INSERT INTO"))).toBeGreaterThan(begin);
    expect(text.findIndex(entry => entry.startsWith("UPDATE"))).toBeGreaterThan(begin);
    expect(text.findIndex(entry => entry.startsWith("DELETE"))).toBeGreaterThan(begin);
    expect(answer.results.map(result => result.op)).toEqual(["insert", "update", "delete"]);
    expect(answer.results[0]?.returning).toEqual({ id: "id-1" });
    expect(answer.results.map(result => result.intentIndex)).toEqual([0, 1, 2]);
    expect(answer.session.transaction.status).toBe("I");
    expect(answer.historyId).toBe("hist-1");
    const recorded = harness.history[0];
    expect(recorded).toMatchObject({
      source: "data-write",
      parameterized: true,
      status: "ok",
      statementCount: 3,
      rowCount: 3,
    });
    // Workspace provenance belongs to the history service now: the write path
    // settles facts and names the session, and the service resolves the path.
    expect(recorded?.dshSessionId).toBe("session-a");
    expect(recorded?.sql).toContain("$1::text");
    expect(recorded?.sql).not.toContain("one");
  });

  it("runs on an explicit sqlSessionId and refuses one owned by another entry", async () => {
    const harness = makeHarness();
    const first = successOf((await harness.service.write(request())).body);
    const acquiresAfterFirst = harness.acquires.count;
    const second = successOf(
      (await harness.service.write(request({ sqlSessionId: first.session.sqlSessionId, sessionId: "another-dsh-session" }))).body,
    );
    expect(second.session.sqlSessionId).toBe(first.session.sqlSessionId);
    // The explicit pin is reused; no second connection is taken.
    expect(harness.acquires.count).toBe(acquiresAfterFirst);

    const other = await harness.sessions.ensure({ entryId: "entry-2", target, readOnly: false }, "session-2");
    const failure = failureOf((await harness.service.write(request({ sqlSessionId: other.sqlSessionId }))).body);
    expect(failure.error).toMatchObject({ kind: "gateway", code: "sql-session-not-found" });
    expect(failure.repository).toBe("unchanged");
  });

  it("settles a gateway-owned cursor transaction before BEGIN", async () => {
    const harness = makeHarness({ txStatus: "T", gatewayTransaction: true });
    const answer = (await harness.service.write(request())).body;
    expect(answer.ok).toBe(true);
    expect(harness.settled).toEqual(["sql-1"]);
    expect(harness.client.sent.map(entry => entry.text).filter(entry => entry === "BEGIN")).toHaveLength(1);
  });

  it("refuses a reader's own open transaction without touching it", async () => {
    const harness = makeHarness({ txStatus: "T", gatewayTransaction: false });
    const failure = failureOf((await harness.service.write(request())).body);
    expect(failure.error).toMatchObject({ kind: "gateway", code: "write-requires-idle-session" });
    expect(failure.repository).toBe("unchanged");
    expect(harness.client.sent.some(entry => entry.text === "BEGIN")).toBe(false);
    expect(harness.client.sent.some(entry => entry.text === "ROLLBACK")).toBe(false);
  });
});

describe("write service: failures", () => {
  it("rolls the whole batch back and reports the failed index and executed count", async () => {
    const harness = makeHarness({
      statements: index => (index === 1 ? Object.assign(new Error("duplicate key value violates unique constraint"), { code: "23505" }) : { rowCount: 1, command: "INSERT 0 1", rows: [["id-1"]] }),
    });
    const failure = failureOf(
      (
        await harness.service.write(
          request({
            intents: [insert("one"), insert("two")],
          }),
        )
      ).body,
    );
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "23505" });
    expect(failure.failedIndex).toBe(1);
    expect(failure.repository).toBe("unchanged");
    expect(failure.results).toHaveLength(1);
    expect(harness.client.sent.map(entry => entry.text)).toContain("ROLLBACK");
    expect(harness.history[0]).toMatchObject({ source: "data-write", status: "error", statementCount: 1, sqlState: "23505", parameterized: true });
    expect(failure.historyId).toBe("hist-1");
  });

  it("turns an UPDATE that matched no row into a conflict", async () => {
    const harness = makeHarness({ statements: () => ({ rowCount: 0, command: "UPDATE 0" }) });
    const failure = failureOf(
      (
        await harness.service.write(
          request({
            intents: [{ op: "update", schema: "public", table: "todos", key: { id: "id-1" }, set: { title: "x" }, original: { title: "y" } }],
          }),
        )
      ).body,
    );
    expect(failure.error).toMatchObject({ kind: "gateway", code: "write-conflict", context: { reason: "row-not-matched", intentIndex: "0" } });
    expect(failure.failedIndex).toBe(0);
    expect(failure.repository).toBe("unchanged");
    expect(harness.history[0]?.status).toBe("error");
  });

  it("answers repository unknown when the connection died", async () => {
    const harness = makeHarness({
      statements: index => (index === 0 ? Object.assign(new Error("connection terminated"), { code: "08006" }) : { rowCount: 1 }),
    });
    const failure = failureOf((await harness.service.write(request())).body);
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "08006" });
    expect(failure.repository).toBe("unknown");
    expect(harness.client.sent.some(entry => entry.text === "ROLLBACK")).toBe(false);
    // The dead pin is forgotten, not handed to the next write.
    expect(harness.sessions.size()).toBe(0);
    expect(harness.sessions.byId("sql-1")).toBeUndefined();
  });

  it("maps a read-only transaction refusal (25006) through the pg envelope", async () => {
    const harness = makeHarness({
      readOnly: true,
      statements: () => Object.assign(new Error("cannot execute INSERT in a read-only transaction"), { code: "25006" }),
    });
    const failure = failureOf((await harness.service.write(request())).body);
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "25006" });
    expect(failure.repository).toBe("unchanged");
    // The pin already had the GUC on; no re-pin was needed.
    expect(harness.acquires.count).toBe(1);
  });

  it("re-pins through the read-only pool when the pin predates the readOnly flag", async () => {
    const harness = makeHarness({
      readOnly: true,
      pinnedReadOnly: "off",
      statements: () => Object.assign(new Error("cannot execute INSERT in a read-only transaction"), { code: "25006" }),
    });
    const failure = failureOf((await harness.service.write(request())).body);
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "25006" });
    // One acquire for the stale pin, one for the read-only re-pin.
    expect(harness.acquires.count).toBe(2);
    expect(failure.session?.sqlSessionId).toBe("sql-2");
  });

  it("refuses an invalid batch before BEGIN and still records the audit entry", async () => {
    const harness = makeHarness();
    const failure = failureOf(
      (
        await harness.service.write(
          request({
            intents: [{ op: "insert", schema: "public", table: "todos", values: { note: "no title" } }],
          }),
        )
      ).body,
    );
    expect(failure.error).toMatchObject({ kind: "gateway", code: "invalid-write-intent", context: { reason: "missing-fields", intentIndex: "0" } });
    expect(failure.failedIndex).toBe(0);
    expect(failure.repository).toBe("unchanged");
    expect(harness.client.sent.some(entry => entry.text === "BEGIN")).toBe(false);
    expect(harness.history[0]).toMatchObject({ status: "error", statementCount: 0, parameterized: true });
  });

  it("cancels a running batch and marks the 57014 as reader-canceled", async () => {
    const harness = makeHarness({ statements: () => "pending" });
    const pending = harness.service.write(request());
    const deadline = Date.now() + 1_000;
    while (!harness.client.sent.some(entry => entry.text.startsWith("INSERT")) && Date.now() < deadline) {
      await new Promise(resolve => setTimeout(resolve, 5));
    }
    const accepted = await harness.service.cancel({ executionId: "exec-1" });
    expect(accepted.accepted).toBe(true);
    (harness.client as unknown as { resolvePending: (answer: { error?: Error }) => void }).resolvePending({
      error: Object.assign(new Error("canceling statement due to user request"), { code: "57014" }),
    });
    const failure = failureOf((await pending).body);
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "57014", canceled: true });
    expect(failure.repository).toBe("unchanged");
    expect(harness.history[0]?.status).toBe("canceled");
  });

  it("names no intent when the transaction itself could not start", async () => {
    const harness = makeHarness({ failBegin: true });
    const failure = failureOf((await harness.service.write(request())).body);
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "25001" });
    expect(failure.failedIndex).toBeUndefined();
    expect(failure.repository).toBe("unchanged");
  });

  it("answers write-forbidden for a table without a row identity", async () => {
    const harness = makeHarness({
      tables: { "public.bare": { columns: [{ name: "note", attnum: 1 }], key: null } },
    });
    const failure = failureOf(
      (await harness.service.write(request({ intents: [{ op: "insert", schema: "public", table: "bare", values: { note: "x" } }] }))).body,
    );
    expect(failure.error).toMatchObject({ kind: "gateway", code: "write-forbidden", context: { reason: "no-row-identity" } });
    expect(harness.client.sent.some(entry => entry.text === "BEGIN")).toBe(false);
  });

  it("refuses an unknown table before any connection work", async () => {
    const harness = makeHarness();
    const failure = failureOf(
      (
        await harness.service.write(
          request({ intents: [{ op: "delete", schema: "public", table: "ghosts", key: { id: "1" } }] }),
        )
      ).body,
    );
    expect(failure.error).toMatchObject({ kind: "gateway", code: "invalid-write-intent", context: { reason: "unknown-table" } });
    expect(harness.client.sent.some(entry => entry.text === "BEGIN")).toBe(false);
  });
});
