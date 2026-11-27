/**
 * The protocol selection contract (ticket 03 R1/R3, ticket 11 D group).
 *
 * Both paths get one test each, as the slice's acceptance requires:
 *
 * - a statement without parameters goes out on the extended protocol first
 *   (through a server-side cursor), and
 * - a Parse refusal of 42601 in an idle session is consumed internally and the
 *   text is re-run on the simple protocol, while the same refusal inside the
 *   reader's own transaction is *not* retried and answers 25P02.
 *
 * The scripted driver in `support/execute-harness.ts` answers by text and
 * records what the engine sent, so the assertions are about the protocol choice
 * itself rather than about a server.
 */
import { describe, expect, it } from "vitest";

import { createExecutionService } from "../src/host/execute.ts";
import { createTypeNames } from "../src/host/serialize.ts";
import type { PoolRegistry } from "../src/host/pool.ts";
import { createSqlSessionRegistry } from "../src/host/session.ts";
import { harness, intFields, makeCursorClass, makeFakeClient, request, type Sent } from "./support/execute-harness.ts";

const parseRefusal = (): Error =>
  Object.assign(new Error("cannot insert multiple commands into a prepared statement"), { code: "42601" });

describe("extended-first", () => {
  it("runs a parameterless statement through the extended protocol (a cursor), not as raw text", async () => {
    const test = harness({ extended: () => ({ rows: [[1]], fields: intFields }) });
    const answer = await test.service.execute(request());
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.body.results).toHaveLength(1);
    expect(answer.body.results[0]?.rows).toEqual([[1]]);
    // The statement itself went out as a cursor (extended); the only text
    // queries in front of it are the gateway's own BEGIN and budgets.
    const cursorCalls = test.sent.filter(entry => entry.kind === "cursor");
    expect(cursorCalls).toHaveLength(1);
    expect(cursorCalls[0]?.sql).toBe("SELECT 1");
    // Positional rows are only possible when the driver is asked for arrays;
    // its default record mode drops the first of two same-named columns.
    expect(cursorCalls[0]?.rowMode).toBe("array");
    expect(test.sent.some(entry => entry.kind === "text" && entry.sql === "SELECT 1")).toBe(false);
    // The gateway's own transaction is closed before the answer: a session left
    // in T would make the next execution take the reader-transaction branch.
    const texts = test.sent.filter((entry): entry is Extract<Sent, { kind: "text" }> => entry.kind === "text").map(entry => entry.sql);
    expect(texts).toContain("COMMIT");
    expect(answer.body.session?.transaction.status).toBe("I");
  });

  it("runs parameterised SQL through the extended protocol and never retries it on simple", async () => {
    const test = harness({ extended: () => parseRefusal() });
    const answer = await test.service.execute(request({ sql: "SELECT $1; SELECT $2", params: [1, 2] }));
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.body.error).toMatchObject({ kind: "pg", sqlState: "42601" });
    // A parameterised Parse refusal is the reader's error, not a fallback cue.
    expect(test.sent.some(entry => entry.kind === "text" && entry.sql === "SELECT $1; SELECT $2")).toBe(false);
  });

  it("reports a truncated page when the cursor has more rows", async () => {
    const rows = Array.from({ length: 5 }, (_, index) => [index]);
    const test = harness({ extended: () => ({ rows, fields: intFields }) });
    const answer = await test.service.execute(request({ options: { rowLimit: 2 } }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.body.results[0]?.rows).toHaveLength(2);
    expect(answer.body.results[0]?.truncated).toEqual({ rows: true, cells: 0 });
    expect(answer.body.cursor).toEqual({ hasMore: true });
  });
});

describe("42601 fallback", () => {
  it("re-runs multi-statement text on the simple protocol when the session is idle", async () => {
    const test = harness({
      extended: () => parseRefusal(),
      simple: () => [
        { command: "SELECT", rowCount: 1, rows: [[1]], fields: intFields as never },
        { command: "SELECT", rowCount: 1, rows: [[2]], fields: intFields as never },
      ],
    });
    const answer = await test.service.execute(request({ sql: "SELECT 1; SELECT 2" }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.body.results.map(result => result.command)).toEqual(["SELECT", "SELECT"]);
    expect(answer.body.results.map(result => result.rows[0])).toEqual([[1], [2]]);
    // The fallback went out as text, and the gateway rolled its own aborted
    // transaction back before retrying (its own, not the reader's).
    const texts = test.sent.filter((entry): entry is Extract<Sent, { kind: "text" }> => entry.kind === "text");
    expect(texts.map(entry => entry.sql)).toContain("SELECT 1; SELECT 2");
    expect(texts.map(entry => entry.sql)).toContain("ROLLBACK");
    expect(texts.find(entry => entry.sql === "SELECT 1; SELECT 2")?.rowMode).toBe("array");
    // No budget was requested, so R14 says the gateway issues no SET at all:
    // the session's own value (the pinned baseline or the reader's saved
    // default) governs the retry. A SET LOCAL would have died with the rollback
    // anyway, and re-applying a built-in default at session scope would have
    // silently overridden that saved value.
    expect(texts.map(entry => entry.sql)).not.toContain("SHOW statement_timeout");
    expect(texts.map(entry => entry.sql)).not.toContain("SHOW lock_timeout");
    expect(texts.filter(entry => entry.sql.includes("set_config("))).toHaveLength(0);
    expect(answer.body.notices?.some(notice => notice.message.includes("simple protocol"))).toBe(true);
    // The session is idle again after the gateway closed its own transaction.
    expect(answer.body.session?.transaction.status).toBe("I");
  });

  it("does not fall back inside the reader's own transaction and answers 25P02", async () => {
    const test = harness({ extended: () => parseRefusal(), simple: () => [{ command: "SELECT", rowCount: 0, fields: [] }] });
    // The reader opened a transaction first.
    test.client._txStatus = "T";
    const answer = await test.service.execute(request({ sql: "SELECT 1; SELECT 2" }));
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.body.error).toMatchObject({ kind: "pg", sqlState: "25P02" });
    // No simple retry, and crucially no ROLLBACK of the reader's transaction.
    const texts = test.sent.filter((entry): entry is Extract<Sent, { kind: "text" }> => entry.kind === "text").map(entry => entry.sql);
    expect(texts).not.toContain("SELECT 1; SELECT 2");
    expect(texts).not.toContain("ROLLBACK");
  });

  it("runs a single statement inside the reader's transaction without opening its own", async () => {
    const test = harness({ extended: () => ({ rows: [[1]], fields: intFields }) });
    test.client._txStatus = "T";
    const answer = await test.service.execute(request({ sql: "SELECT 1" }));
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    const texts = test.sent.filter((entry): entry is Extract<Sent, { kind: "text" }> => entry.kind === "text").map(entry => entry.sql);
    expect(texts).not.toContain("BEGIN");
    expect(texts).not.toContain("COMMIT");
    // The session still reports the reader's open transaction.
    expect(answer.body.session?.transaction.status).toBe("T");
  });
});

describe("pinned connections", () => {
  it("reuses one connection for the same entry and chat session", async () => {
    const test = harness({ extended: () => ({ rows: [[1]], fields: intFields }) });
    const first = await test.service.execute(request({ executionId: "e1" }));
    const second = await test.service.execute(request({ executionId: "e2" }));
    expect(first.ok && second.ok).toBe(true);
    if (!first.ok || !second.ok) return;
    expect(first.body.session?.sqlSessionId).toBe("sql-1");
    expect(second.body.session?.sqlSessionId).toBe("sql-1");
  });

  it("refuses an explicit sqlSessionId that belongs to another entry", async () => {
    const test = harness({ extended: () => ({ rows: [], fields: [] }) });
    await test.service.execute(request({ executionId: "e1" }));
    const answer = await test.service.execute(request({ executionId: "e2", sqlSessionId: "sql-1", entryId: "entry-2" }));
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.body.error).toMatchObject({ kind: "gateway", code: "sql-session-not-found" });
  });
});

describe("failures", () => {
  it("names a missing entry instead of dialling", async () => {
    const sent: Sent[] = [];
    const trace = { acquires: 0, poolReleases: 0, cancels: 0, clientReleases: 0, clientDestroys: 0 };
    const client = makeFakeClient({ script: {}, sent, trace });
    const pools: PoolRegistry = {
      acquire: async () => client,
      cancel: async () => true,
      release: async () => undefined,
      stats: () => ({ max: 4, total: 0, idle: 0, waiting: 0 }),
      typeNames: () => createTypeNames(),
      closeAll: async () => undefined,
    };
    const service = createExecutionService({
      pools,
      sessions: createSqlSessionRegistry({ pools }),
      deps: {
        entryRecord: async () => undefined,
        connectionTarget: async () => ({ host: "db", port: 5432, user: "u", password: "p", database: "d", ssl: "disable" }),
        cursorLoader: async () => makeCursorClass({}, sent, []),
      },
    });
    const answer = await service.execute(request());
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.body.error).toMatchObject({ kind: "gateway", code: "entry-not-found" });
  });

  it("passes a server error through with its fields", async () => {
    const failure = Object.assign(new Error('relation "nope" does not exist'), { code: "42P01", severity: "ERROR", position: "15" });
    const test = harness({ extended: () => failure });
    const answer = await test.service.execute(request({ sql: "SELECT * FROM nope" }));
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.body.error).toMatchObject({ kind: "pg", sqlState: "42P01", position: "15", severity: "ERROR" });
  });
});
