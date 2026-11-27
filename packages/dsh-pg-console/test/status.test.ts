/**
 * `GET status` against a fake driver.
 *
 * The status card is the overview's "what am I talking to" answer: version,
 * installed capabilities, database counters and pool pressure. The suite pins
 * the counters key set (a misspelt projection key is a silent undefined on a
 * card, not a type error at the server) and the two failure shapes: an entry
 * that does not exist, and a server that does not answer.
 */
import { describe, expect, it } from "vitest";

import { createPerfService } from "../src/host/perf.ts";
import type { StatusResponse } from "../src/shared.ts";
import { PoolError } from "../src/host/pool.ts";
import { fakeClient, fakeHistory, fakePools, fakeRegistry, fakeSession } from "./support/perf-harness.ts";

function pgError(code: string, message = "boom"): Error {
  const error = new Error(message);
  (error as { code?: string }).code = code;
  return error;
}

const EXTENSIONS = [
  ["pg_stat_statements", "1.10", "public"],
  ["plpgsql", "1.0", "pg_catalog"],
  ["vector", "0.8.0", "public"],
];

const COUNTERS = ["appdb", "12345678", "100", "2", "30", "400", "11", "22", "33", "44", "55"];

function serviceFor(answer: (query: { readonly text: string }) => { readonly rows: readonly (readonly unknown[])[] } | Error) {
  const client = fakeClient(query => {
    if (query.text === "SHOW server_version") return { rows: [["16.14"]] };
    if (query.text === "SHOW server_version_num") return { rows: [["160014"]] };
    if (query.text.includes("from pg_extension")) return { rows: EXTENSIONS };
    if (query.text.includes("current_setting('is_superuser')")) return { rows: [[true, true]] };
    if (query.text.includes("from pg_stat_database")) return answer(query);
    return { rows: [] };
  });
  const session = fakeSession(fakeClient(() => ({ rows: [] })).client, { entryId: "entry-1" });
  const service = createPerfService({
    registry: fakeRegistry({ entryId: "entry-1" }),
    pools: fakePools({ clients: [client.client], stats: { max: 4, total: 2, idle: 1, waiting: 0 } }),
    sessions: session.registry,
    sessionDefaults: async () => ({}),
    history: fakeHistory(),
  });
  return { service, client };
}

describe("GET status", () => {
  it("answers version, capabilities, counters and pool pressure", async () => {
    const { service } = serviceFor(() => ({ rows: [COUNTERS] }));
    const answer = (await service.status("entry-1")) as StatusResponse;
    expect(answer.ok).toBe(true);
    expect(answer.reachable).toBe(true);
    expect(answer.entry).toMatchObject({ id: "entry-1", database: "sandbox", readOnly: false });
    expect(answer.server?.version).toBe("16.14");
    expect(answer.server?.versionNum).toBe("160014");
    expect(answer.server?.extensions).toEqual([
      { name: "pg_stat_statements", version: "1.10", schema: "public" },
      { name: "plpgsql", version: "1.0", schema: "pg_catalog" },
      { name: "vector", version: "0.8.0", schema: "public" },
    ]);
    expect(answer.server?.capabilities).toEqual({
      statStatements: { installed: true, readableText: true },
      vector: { installed: true, version: "0.8.0" },
    });
    const counters = answer.server?.database.counters as unknown as Record<string, unknown>;
    expect(Object.keys(counters)).toEqual([
      "xactCommit",
      "xactRollback",
      "blksRead",
      "blksHit",
      "tupReturned",
      "tupFetched",
      "tupInserted",
      "tupUpdated",
      "tupDeleted",
    ]);
    for (const field of [
      "xactCommit",
      "xactRollback",
      "blksRead",
      "blksHit",
      "tupReturned",
      "tupFetched",
      "tupInserted",
      "tupUpdated",
      "tupDeleted",
    ]) {
      expect(typeof counters[field], field).toBe("string");
    }
    expect(counters.xactCommit).toBe("100");
    expect(typeof answer.server?.version).toBe("string");
    expect(typeof answer.server?.versionNum).toBe("string");
    expect(typeof answer.server?.database.sizeBytes).toBe("string");
    expect(typeof answer.server?.capabilities.statStatements.installed).toBe("boolean");
    expect(typeof answer.server?.capabilities.statStatements.readableText).toBe("boolean");
    expect(answer.server?.database.sizeBytes).toBe("12345678");
    expect(answer.pool).toEqual({ max: 4, total: 2, idle: 1, waiting: 0, pinnedSessions: 1 });
  });

  it("answers reachable:false with the gateway envelope when no connection can be had", async () => {
    const client = fakeClient(() => ({ rows: [] }));
    const service = createPerfService({
      registry: fakeRegistry({ entryId: "entry-1" }),
      pools: fakePools({ clients: [client.client], acquireError: new PoolError("driver-unavailable", "no driver") }),
      sessions: fakeSession(client.client).registry,
      sessionDefaults: async () => ({}),
      history: fakeHistory(),
    });
    const answer = (await service.status("entry-1")) as StatusResponse;
    expect(answer.ok).toBe(true);
    expect(answer.reachable).toBe(false);
    expect(answer.error).toMatchObject({ kind: "gateway", code: "driver-unavailable" });
  });

  it("answers reachable:false with the pg envelope when a status query fails", async () => {
    const { service } = serviceFor(() => pgError("42501", "permission denied for pg_stat_database"));
    const answer = (await service.status("entry-1")) as StatusResponse;
    expect(answer.reachable).toBe(false);
    expect(answer.error).toMatchObject({ kind: "pg", sqlState: "42501" });
  });

  it("refuses an unknown entry", async () => {
    const { service } = serviceFor(() => ({ rows: [COUNTERS] }));
    const answer = await service.status("ghost");
    expect(answer).toMatchObject({ ok: false, error: { kind: "gateway", code: "entry-not-found" } });
  });
});
