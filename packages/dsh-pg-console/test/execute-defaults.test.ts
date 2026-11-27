/**
 * Session defaults on both execution paths.
 *
 * Ticket 11 rev3's rule is that a stateless data read applies the same session
 * defaults as a pinned session, and that the borrowed connection is put back
 * before it returns to the pool. These cases pin that contract at the driver
 * seam: which statements the engine sends, in which order, and what the reader
 * gets back when a setting is refused.
 */
import { describe, expect, it } from "vitest";

import type { ExecuteFailure, ExecuteResponse } from "../src/shared.ts";
import { harness, request, type Sent } from "./support/execute-harness.ts";

const CONFIG = {
  version: 1 as const,
  gucs: { search_path: "public, drizzle", work_mem: "8MB", role: "sandbox_limited" },
};

function texts(sent: readonly Sent[]): Array<{ sql: string; values?: readonly unknown[] }> {
  return sent.filter(item => item.kind === "text").map(item => ({ sql: item.sql, ...(item.values === undefined ? {} : { values: item.values }) }));
}

function indexOfText(sent: readonly Sent[], needle: string): number {
  return texts(sent).findIndex(item => item.sql.includes(needle));
}

describe("session defaults", () => {
  it("applies the stored defaults to a stateless read and restores the connection afterwards", async () => {
    const h = harness({ extended: () => ({ rows: [[1]], fields: [{ name: "n", dataTypeID: 23 }] }) }, { searchPath: `"$user", public`, sessionConfig: CONFIG });
    const answer = (await h.service.execute(request({ source: "data-read" }))).body as ExecuteResponse;
    expect(answer.ok).toBe(true);

    const log = texts(h.sent);
    // The stored search_path wins over the entry's own field.
    expect(log).toContainEqual({ sql: "SELECT set_config($1, $2, false)", values: ["search_path", "public, drizzle"] });
    expect(log).toContainEqual({ sql: "SELECT set_config($1, $2, false)", values: ["work_mem", "8MB"] });
    expect(log.some(item => item.sql === 'SET ROLE "sandbox_limited"')).toBe(true);

    // The connection went back to the pool with its own values restored.
    expect(log).toContainEqual({ sql: "SELECT set_config($1, $2, false)", values: ["search_path", `"$user", public`] });
    expect(log).toContainEqual({ sql: "SELECT set_config($1, $2, false)", values: ["work_mem", "4MB"] });
    expect(log.some(item => item.sql === "RESET ROLE")).toBe(true);
    expect(h.trace.clientReleases).toBe(1);
    // Restore happens after the gateway settled its transaction.
    expect(indexOfText(h.sent, "COMMIT")).toBeLessThan(indexOfText(h.sent, "RESET ROLE"));
  });

  it("uses the entry's searchPath when no stored default overrides it", async () => {
    const h = harness({ extended: () => ({ rows: [], fields: [] }) }, { searchPath: "public, drizzle" });
    await h.service.execute(request({ source: "data-read" }));
    expect(texts(h.sent)).toContainEqual({ sql: "SELECT set_config($1, $2, false)", values: ["search_path", "public, drizzle"] });
  });

  it("sends no configuration statements when the entry has no defaults", async () => {
    const h = harness({ extended: () => ({ rows: [], fields: [] }) });
    await h.service.execute(request({ source: "data-read" }));
    expect(texts(h.sent).filter(item => item.sql.includes("set_config($1, $2, false)") || item.sql.startsWith("SET ROLE"))).toEqual([]);
  });

  it("keeps the defaults while a stateless cursor is open and restores them on release", async () => {
    const h = harness(
      { extended: () => ({ rows: [[1], [2], [3]], fields: [{ name: "n", dataTypeID: 23 }] }) },
      { sessionConfig: CONFIG },
    );
    const first = (await h.service.execute(request({ source: "data-read", options: { rowLimit: 1 } }))).body as ExecuteResponse;
    expect(first.ok).toBe(true);
    expect(first.cursor).toEqual({ hasMore: true });
    expect(texts(h.sent).some(item => item.sql === "RESET ROLE")).toBe(false);
    expect(h.trace.clientReleases).toBe(0);

    const page = await h.service.fetch({ executionId: "exec-1" });
    expect(page.ok).toBe(true);
    expect(h.trace.clientReleases).toBe(0);

    await h.service.release({ executionId: "exec-1" });
    expect(texts(h.sent).some(item => item.sql === "RESET ROLE")).toBe(true);
    expect(h.trace.clientReleases).toBe(1);
  });

  it("applies the defaults once per pinned session and restores them when the session closes", async () => {
    const h = harness({ extended: () => ({ rows: [[1]], fields: [] }) }, { sessionConfig: CONFIG });
    await h.service.execute(request());
    const afterFirst = texts(h.sent).filter(item => item.sql.includes("set_config($1, $2, false)") || item.sql.startsWith("SET ROLE")).length;

    await h.service.execute(request({ executionId: "exec-2", sql: "SELECT 2" }));
    const afterSecond = texts(h.sent).filter(item => item.sql.includes("set_config($1, $2, false)") || item.sql.startsWith("SET ROLE")).length;
    expect(afterSecond).toBe(afterFirst);

    await h.sessions.close("sql-1");
    expect(texts(h.sent).some(item => item.sql === "RESET ROLE")).toBe(true);
    expect(h.trace.clientReleases).toBe(1);
  });

  it("answers defaults-apply-failed with the setting that refused, before running user SQL", async () => {
    const h = harness(
      { extended: () => ({ rows: [[1]], fields: [] }) },
      {
        sessionConfig: CONFIG,
        failSetting: (name, value) =>
          name === "work_mem" ? Object.assign(new Error(`invalid value for parameter "work_mem": "${value}"`), { code: "22023" }) : undefined,
      },
    );
    const answer = (await h.service.execute(request({ source: "data-read" }))).body as ExecuteFailure;
    expect(answer.ok).toBe(false);
    expect(answer.error).toMatchObject({
      kind: "gateway",
      code: "defaults-apply-failed",
      context: { guc: "work_mem", sqlState: "22023", entryId: "entry-1" },
    });
    expect(h.sent.some(item => item.kind === "cursor")).toBe(false);
    // The half-configured connection is discarded, not pooled.
    expect(h.trace.clientReleases).toBe(1);
  });

  it("discards the pinned connection when its defaults application fails", async () => {
    const h = harness(
      { extended: () => ({ rows: [[1]], fields: [] }) },
      {
        sessionConfig: CONFIG,
        failSetting: name => (name === "work_mem" ? Object.assign(new Error("boom"), { code: "22023" }) : undefined),
      },
    );
    await h.service.execute(request());
    expect(h.trace.clientDestroys).toBe(1);
    // The session is gone; a retry pins a fresh connection.
    expect(h.sessions.size()).toBe(0);
  });

  it("lets a configured statement_timeout win over the gateway's ceiling", async () => {
    const configured = { version: 1 as const, gucs: { statement_timeout: "5min", lock_timeout: "2min" } };
    const h = harness({ extended: () => ({ rows: [[1]], fields: [] }) }, { sessionConfig: configured });
    await h.service.execute(request({ source: "data-read" }));
    expect(texts(h.sent)).toContainEqual({
      sql: "SELECT set_config('statement_timeout', $1, true), set_config('lock_timeout', $2, true)",
      values: ["5min", "2min"],
    });
  });

  it("still lets a request option override the configured budget", async () => {
    const configured = { version: 1 as const, gucs: { statement_timeout: "5min", lock_timeout: "2min" } };
    const h = harness({ extended: () => ({ rows: [[1]], fields: [] }) }, { sessionConfig: configured });
    await h.service.execute(request({ source: "data-read", options: { statementTimeoutMs: 1500 } }));
    expect(texts(h.sent)).toContainEqual({
      sql: "SELECT set_config('statement_timeout', $1, true), set_config('lock_timeout', $2, true)",
      values: ["1500", "2min"],
    });
  });

  it("discards a connection whose defaults could not be restored", async () => {
    const h = harness(
      { extended: () => ({ rows: [[1]], fields: [] }) },
      {
        sessionConfig: CONFIG,
        // The applied value is 8MB; the restore writes the previous 4MB back.
        failSetting: (name, value) => (name === "work_mem" && value === "4MB" ? new Error("restore refused") : undefined),
      },
    );
    const answer = (await h.service.execute(request({ source: "data-read" }))).body as ExecuteResponse;
    expect(answer.ok).toBe(true);
    expect(h.trace.clientReleases).toBe(1);
    expect(h.trace.clientDestroys).toBe(1);
  });

  it("discards a released cursor's connection when its restore fails", async () => {
    const h = harness(
      { extended: () => ({ rows: [[1], [2]], fields: [{ name: "n", dataTypeID: 23 }] }) },
      {
        sessionConfig: CONFIG,
        failSetting: (name, value) => (name === "work_mem" && value === "4MB" ? new Error("restore refused") : undefined),
      },
    );
    await h.service.execute(request({ source: "data-read", options: { rowLimit: 1 } }));
    await h.service.release({ executionId: "exec-1" });
    expect(h.trace.clientDestroys).toBe(1);
  });

  it("blocks a pinned session fail-closed after its defaults were refused", async () => {
    const h = harness(
      { extended: () => ({ rows: [[1]], fields: [] }) },
      {
        sessionConfig: CONFIG,
        failSetting: name => (name === "work_mem" ? Object.assign(new Error("boom"), { code: "22023" }) : undefined),
      },
    );
    const first = (await h.service.execute(request())).body as ExecuteFailure;
    expect(first.ok).toBe(false);
    expect(first.error).toMatchObject({ kind: "gateway", code: "defaults-apply-failed" });

    const second = (await h.service.execute(request({ executionId: "exec-2", sql: "SELECT 2" }))).body as ExecuteFailure;
    expect(second.ok).toBe(false);
    expect(second.error).toMatchObject({ kind: "gateway", code: "defaults-apply-failed", context: { guc: "work_mem" } });
    // Neither attempt reached the user's SQL.
    expect(h.sent.some(item => item.kind === "cursor")).toBe(false);
  });
});
