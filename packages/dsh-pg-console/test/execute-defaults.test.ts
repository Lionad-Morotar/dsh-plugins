/**
 * Session defaults on the stateless (data-read) path.
 *
 * Ticket 11 rev3's rule is that a stateless data read applies the same session
 * defaults as a pinned session, and that the borrowed connection is put back
 * before it returns to the pool. The pinned half is the session service's
 * (see `session-service.test.ts`); these cases pin the data half at the driver
 * seam: which statements the engine sends, in which order, and what the reader
 * gets back when a setting is refused.
 *
 * The pool clears a connection's role and GUCs on every acquire, so the engine
 * does not issue a second restore of its own; the cases here assert the applied
 * statements and that nothing is sent when the entry configures nothing.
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

function configStatements(sent: readonly Sent[]): Array<{ sql: string; values?: readonly unknown[] }> {
  return texts(sent).filter(item => item.sql.includes("set_config($1, $2, false)") || item.sql.startsWith("SET ROLE"));
}

describe("session defaults", () => {
  it("applies the stored defaults to a stateless read", async () => {
    const h = harness({ extended: () => ({ rows: [[1]], fields: [{ name: "n", dataTypeID: 23 }] }) }, { searchPath: `"$user", public`, sessionConfig: CONFIG });
    const answer = (await h.service.execute(request({ source: "data-read" }))).body as ExecuteResponse;
    expect(answer.ok).toBe(true);

    const log = texts(h.sent);
    // The stored search_path wins over the entry's own field.
    expect(log).toContainEqual({ sql: "SELECT set_config($1, $2, false)", values: ["search_path", "public, drizzle"] });
    expect(log).toContainEqual({ sql: "SELECT set_config($1, $2, false)", values: ["work_mem", "8MB"] });
    expect(log.some(item => item.sql === 'SET ROLE "sandbox_limited"')).toBe(true);

    // The connection went back to the pool once; the pool's per-acquire reset
    // is what keeps the next reader from inheriting the role or the settings.
    expect(h.trace.clientReleases).toBe(1);
    expect(h.trace.clientDestroys).toBe(0);
  });

  it("uses the entry's searchPath when no stored default overrides it", async () => {
    const h = harness({ extended: () => ({ rows: [], fields: [] }) }, { searchPath: "public, drizzle" });
    await h.service.execute(request({ source: "data-read" }));
    expect(texts(h.sent)).toContainEqual({ sql: "SELECT set_config($1, $2, false)", values: ["search_path", "public, drizzle"] });
  });

  it("sends no configuration statements when the entry has no defaults", async () => {
    const h = harness({ extended: () => ({ rows: [], fields: [] }) });
    await h.service.execute(request({ source: "data-read" }));
    expect(configStatements(h.sent)).toEqual([]);
  });

  it("keeps the defaults while a stateless cursor is open", async () => {
    const h = harness(
      { extended: () => ({ rows: [[1], [2], [3]], fields: [{ name: "n", dataTypeID: 23 }] }) },
      { sessionConfig: CONFIG },
    );
    const first = (await h.service.execute(request({ source: "data-read", options: { rowLimit: 1 } }))).body as ExecuteResponse;
    expect(first.ok).toBe(true);
    expect(first.cursor).toEqual({ hasMore: true });
    expect(h.trace.clientReleases).toBe(0);

    const page = await h.service.fetch({ executionId: "exec-1" });
    expect(page.ok).toBe(true);
    expect(h.trace.clientReleases).toBe(0);

    // The portal finished with the final page; the connection goes back once.
    await h.service.release({ executionId: "exec-1" });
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
    expect(h.trace.clientDestroys).toBe(1);
  });

  it("issues no budget statement on the data path, so a configured timeout governs", async () => {
    const configured = { version: 1 as const, gucs: { statement_timeout: "5min", lock_timeout: "2min" } };
    const h = harness({ extended: () => ({ rows: [[1]], fields: [] }) }, { sessionConfig: configured });
    await h.service.execute(request({ source: "data-read" }));
    // The gateway's own SET LOCAL used to overwrite both with 30s/5s; with no
    // request option the connection's configured value is the one that runs.
    expect(texts(h.sent).some(item => item.sql.includes("'statement_timeout'"))).toBe(false);
    expect(texts(h.sent).some(item => item.sql.includes("'lock_timeout'"))).toBe(false);
  });

  it("still applies a request option over the configured budget", async () => {
    const configured = { version: 1 as const, gucs: { statement_timeout: "5min" } };
    const h = harness({ extended: () => ({ rows: [[1]], fields: [] }) }, { sessionConfig: configured });
    await h.service.execute(request({ source: "data-read", options: { statementTimeoutMs: 1500 } }));
    expect(texts(h.sent)).toContainEqual({ sql: "SELECT set_config('statement_timeout', $1, true)", values: ["1500"] });
  });
});
