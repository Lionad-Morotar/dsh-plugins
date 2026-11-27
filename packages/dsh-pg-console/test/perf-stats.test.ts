/**
 * `GET perf-stats` against a fake driver.
 *
 * The suite pins the wire field set (ticket 11 R3's closed list), the sort
 * whitelist (no request string ever reaches the ORDER BY), and the three
 * degraded answers. A live server cannot prove the last part without three
 * broken installations, which is why the unit suite owns it and the sandbox
 * suite only proves the real restricted role.
 */
import { describe, expect, it } from "vitest";

import { createPerfService } from "../src/host/perf.ts";
import { fakeClient, fakeHistory, fakePools, fakeRegistry, fakeSession } from "./support/perf-harness.ts";
import type { PerfStatsResponse } from "../src/shared.ts";

function pgError(code: string, message = "boom"): Error {
  const error = new Error(message);
  (error as { code?: string }).code = code;
  return error;
}

const ROW = [7, "123", "select 1", "10", 12.5, 1.25, 0.5, 3.5, "42", true, "5", "6", "7", "8", "9", "10", 0.25, 0.5];

function serviceFor(
  statsAnswer: (query: { readonly text: string }) => { readonly rows: readonly (readonly unknown[])[] } | Error,
  options: { readonly readable?: boolean; readonly session?: boolean } = {},
) {
  const client = fakeClient(query => {
    if (query.text.includes("from pg_stat_statements")) return statsAnswer(query);
    if (query.text.includes("current_setting('is_superuser')")) return { rows: [[options.readable ?? true, options.readable ?? true]] };
    return { rows: [] };
  });
  const session = fakeSession(fakeClient(() => ({ rows: [] })).client, { entryId: "entry-1" });
  const history = fakeHistory();
  const pools = fakePools({ clients: [client.client] });
  const service = createPerfService({
    registry: fakeRegistry({ entryId: "entry-1" }),
    pools,
    sessions: options.session === true ? session.registry : ({ find: () => undefined, list: () => [] } as never),
    sessionDefaults: async () => ({}),
    history,
  });
  return { service, client, pools, history };
}

describe("GET perf-stats", () => {
  it("answers the closed field set with bigint strings and double numbers", async () => {
    const { service } = serviceFor(() => ({ rows: [ROW] }));
    const answer = (await service.perfStats({ entryId: "entry-1" })) as PerfStatsResponse;
    expect(answer.ok).toBe(true);
    expect(answer.rows).toHaveLength(1);
    const row = answer.rows[0] as unknown as Record<string, unknown>;
    // Key-set assertion, not one key at a time: a misspelt projection key turns
    // into a silent `undefined` that a point assertion cannot see.
    expect(Object.keys(row)).toEqual([
      "queryid",
      "query",
      "calls",
      "total_exec_time",
      "mean_exec_time",
      "min_exec_time",
      "max_exec_time",
      "rows",
      "toplevel",
      "shared_blks_hit",
      "shared_blks_read",
      "shared_blks_dirtied",
      "shared_blks_written",
      "temp_blks_read",
      "temp_blks_written",
      "blk_read_time",
      "blk_write_time",
    ]);
    // Every field's wire type, not only a representative sample: a bigint that
    // silently became a JSON number and a double that became a string both pass
    // a key-set assertion.
    for (const field of [
      "queryid",
      "query",
      "calls",
      "rows",
      "shared_blks_hit",
      "shared_blks_read",
      "shared_blks_dirtied",
      "shared_blks_written",
      "temp_blks_read",
      "temp_blks_written",
    ]) {
      expect(typeof row[field], field).toBe("string");
    }
    for (const field of ["total_exec_time", "mean_exec_time", "min_exec_time", "max_exec_time", "blk_read_time", "blk_write_time"]) {
      expect(typeof row[field], field).toBe("number");
    }
    expect(typeof row.toplevel).toBe("boolean");
    expect(row.queryid).toBe("123");
    expect(row.calls).toBe("10");
    expect(row.total_exec_time).toBe(12.5);
    expect(row.toplevel).toBe(true);
    expect(answer.total).toBe(7);
    expect(answer.degraded).toBeUndefined();
  });

  it("orders by a whitelisted column and passes the page size as a parameter", async () => {
    const { service, client } = serviceFor(() => ({ rows: [ROW] }));
    await service.perfStats({ entryId: "entry-1", sort: "rows", order: "asc", limit: 25 });
    const statsQuery = client.queries.find(query => query.text.includes("from pg_stat_statements"));
    // The text cast in the select list must not capture the sort: `rows` is
    // bigint, and a lexicographic sort would put 14 before 2.
    expect(statsQuery?.text).toContain("order by pg_stat_statements.rows asc nulls last");
    expect(statsQuery?.values).toEqual([25]);
  });

  it("defaults to total_exec_time descending with a 100-row page", async () => {
    const { service, client } = serviceFor(() => ({ rows: [] }));
    const answer = (await service.perfStats({ entryId: "entry-1" })) as PerfStatsResponse;
    const statsQuery = client.queries.find(query => query.text.includes("from pg_stat_statements"));
    expect(statsQuery?.text).toContain("order by total_exec_time desc nulls last");
    expect(statsQuery?.values).toEqual([100]);
    expect(answer.total).toBe(0);
    expect(answer.rows).toEqual([]);
  });

  it("turns a missing extension into the extension-not-installed degraded answer", async () => {
    const { service } = serviceFor(() => pgError("42P01", 'relation "pg_stat_statements" does not exist'));
    const answer = (await service.perfStats({ entryId: "entry-1" })) as PerfStatsResponse;
    expect(answer).toMatchObject({ ok: true, rows: [], total: 0, degraded: { reason: "extension-not-installed", sqlState: "42P01" } });
  });

  it("turns a module that is not preloaded into module-error", async () => {
    const { service } = serviceFor(() => pgError("55000", "pg_stat_statements must be loaded via shared_preload_libraries"));
    const answer = (await service.perfStats({ entryId: "entry-1" })) as PerfStatsResponse;
    expect(answer.degraded).toEqual({ reason: "module-error", sqlState: "55000" });
  });

  it("turns a permission refusal on the view into text-restricted", async () => {
    const { service } = serviceFor(() => pgError("42501", "permission denied for view pg_stat_statements"));
    const answer = (await service.perfStats({ entryId: "entry-1" })) as PerfStatsResponse;
    expect(answer.degraded).toEqual({ reason: "text-restricted", sqlState: "42501" });
  });

  it("still returns rows when the login cannot read other roles' texts", async () => {
    const { service } = serviceFor(() => ({ rows: [ROW] }), { readable: false });
    const answer = (await service.perfStats({ entryId: "entry-1" })) as PerfStatsResponse;
    expect(answer.ok).toBe(true);
    expect(answer.rows).toHaveLength(1);
    expect(answer.degraded).toEqual({ reason: "text-restricted" });
  });

  it("refuses an unknown entry before opening a connection", async () => {
    const { service } = serviceFor(() => ({ rows: [] }));
    const answer = await service.perfStats({ entryId: "ghost" });
    expect(answer).toMatchObject({ ok: false, error: { kind: "gateway", code: "entry-not-found" } });
  });
});
