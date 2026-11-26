/**
 * The driver seam: what a probe asks the server, and how failures are folded.
 *
 * A fake driver is enough here because the product decision is the envelope,
 * not the wire: a refused socket must not be dressed up as a database error, a
 * 28P01 must keep its SQLSTATE so the overview can point at the credential, and
 * `prefer` must make exactly one extra attempt when the server refuses plain.
 * The real driver is exercised by the browser acceptance, where a live server
 * exists.
 */
import { describe, expect, it } from "vitest";

import type { ConnectionTarget } from "../src/shared.ts";
import { listDatabases, probeConnection, sslOption, toPgFailure, type PgClientFace, type PgModuleFace } from "../src/host/pg.ts";

interface Attempt {
  readonly error?: unknown;
  readonly version?: string;
  readonly databases?: readonly string[];
}

/** A driver whose nth client follows the nth attempt script. */
function scriptedDriver(attempts: readonly Attempt[]): { readonly module: PgModuleFace; readonly configs: Record<string, unknown>[] } {
  const configs: Record<string, unknown>[] = [];
  let call = 0;
  class Client implements PgClientFace {
    private readonly attempt: Attempt | undefined;

    constructor(config: Record<string, unknown>) {
      configs.push(config);
      this.attempt = attempts[call];
      call += 1;
    }

    on(): void {
      // No error events in the fake.
    }

    async connect(): Promise<void> {
      if (this.attempt?.error !== undefined) throw this.attempt.error;
    }

    async query(text: string): Promise<{ rows: readonly unknown[] }> {
      if (text.startsWith("SHOW")) return { rows: [{ server_version: this.attempt?.version ?? "16.14" }] };
      return { rows: (this.attempt?.databases ?? ["appdb"]).map(datname => ({ datname })) };
    }

    async end(): Promise<void> {
      // nothing to close
    }
  }
  return { module: { Client }, configs };
}

const target: ConnectionTarget = {
  host: "127.0.0.1",
  port: 15432,
  user: "appuser",
  password: "pw",
  database: "",
  ssl: "disable",
};

describe("sslOption", () => {
  it("maps disable and require, and leaves prefer to the caller", () => {
    expect(sslOption("disable")).toBe(false);
    expect(sslOption("require")).toEqual({ rejectUnauthorized: false });
    expect(sslOption("prefer")).toBeUndefined();
  });
});

describe("toPgFailure", () => {
  it("keeps a server error as a pg envelope with its SQLSTATE and fields", () => {
    const failure = toPgFailure(
      Object.assign(new Error("password authentication failed for user \"appuser\""), {
        code: "28P01",
        severity: "FATAL",
        routine: "auth_failed",
      }),
    );
    expect(failure.ok).toBe(false);
    if (failure.ok) return;
    expect(failure.error).toMatchObject({ kind: "pg", sqlState: "28P01", severity: "FATAL", routine: "auth_failed" });
  });

  it("reports a refused socket as connect-failed, keeping the Node code", () => {
    const failure = toPgFailure(Object.assign(new Error("connect ECONNREFUSED 127.0.0.1:15432"), { code: "ECONNREFUSED" }));
    expect(failure.error).toMatchObject({ kind: "gateway", code: "connect-failed", context: { code: "ECONNREFUSED" } });
  });
});

describe("probeConnection", () => {
  it("reads the version and, when a database was named, lists the databases", async () => {
    const driver = scriptedDriver([{ version: "16.14", databases: ["appdb", "postgres"] }]);
    const answer = await probeConnection(target, undefined, { loadDriver: async () => driver.module });
    expect(answer).toEqual({ ok: true, body: { ok: true, serverVersion: "16.14" } });

    const withDatabase = scriptedDriver([{ version: "16.14", databases: ["appdb", "postgres"] }]);
    const listed = await probeConnection(target, "appdb", { loadDriver: async () => withDatabase.module });
    expect(listed).toEqual({
      ok: true,
      body: { ok: true, serverVersion: "16.14", databases: [{ name: "appdb" }, { name: "postgres" }] },
    });
    expect(withDatabase.configs[0]).toMatchObject({ database: "appdb", connectionTimeoutMillis: 5000 });
  });

  it("passes a 28P01 through unchanged", async () => {
    const error = Object.assign(new Error("password authentication failed"), { code: "28P01", severity: "FATAL" });
    const driver = scriptedDriver([{ error }]);
    const answer = await probeConnection(target, undefined, { loadDriver: async () => driver.module });
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.body).toMatchObject({ ok: false, error: { kind: "pg", sqlState: "28P01" } });
  });

  it("answers driver-unavailable when the module cannot be imported", async () => {
    const answer = await probeConnection(target, undefined, { loadDriver: async () => undefined });
    expect(answer.ok).toBe(false);
    if (answer.ok) return;
    expect(answer.body).toMatchObject({ ok: false, error: { kind: "gateway", code: "driver-unavailable" } });
  });

  it("maps the ssl preference onto the driver config", async () => {
    const disabled = scriptedDriver([{}]);
    await probeConnection(target, undefined, { loadDriver: async () => disabled.module });
    expect(disabled.configs[0]?.ssl).toBe(false);

    const required = scriptedDriver([{}]);
    await probeConnection({ ...target, ssl: "require" }, undefined, { loadDriver: async () => required.module });
    expect(required.configs[0]?.ssl).toEqual({ rejectUnauthorized: false });

    const preferred = scriptedDriver([{}]);
    await probeConnection({ ...target, ssl: "prefer" }, undefined, { loadDriver: async () => preferred.module });
    expect("ssl" in (preferred.configs[0] ?? {})).toBe(false);
  });

  it("retries once with TLS when the server refuses plain under prefer", async () => {
    const refusal = Object.assign(new Error('no pg_hba.conf entry for host "127.0.0.1", user "appuser", database "postgres", no encryption'), {
      code: "28000",
    });
    const driver = scriptedDriver([{ error: refusal }, { version: "16.14" }]);
    const answer = await probeConnection({ ...target, ssl: "prefer" }, undefined, { loadDriver: async () => driver.module });
    expect(answer).toMatchObject({ ok: true });
    expect(driver.configs).toHaveLength(2);
    expect(driver.configs[1]?.ssl).toEqual({ rejectUnauthorized: false });
  });

  it("does not retry a bad password", async () => {
    const error = Object.assign(new Error("password authentication failed"), { code: "28P01" });
    const driver = scriptedDriver([{ error }, { version: "16.14" }]);
    const answer = await probeConnection({ ...target, ssl: "prefer" }, undefined, { loadDriver: async () => driver.module });
    expect(answer).toMatchObject({ ok: false });
    expect(driver.configs).toHaveLength(1);
  });
});

describe("listDatabases", () => {
  it("lists from postgres and reports it as the maintenance database", async () => {
    const driver = scriptedDriver([{ databases: ["appdb", "postgres", "template1"] }]);
    const answer = await listDatabases(target, { loadDriver: async () => driver.module });
    expect(answer).toEqual({
      ok: true,
      body: { ok: true, maintenanceDb: "postgres", databases: [{ name: "appdb" }, { name: "postgres" }, { name: "template1" }] },
    });
  });

  it("falls back to template1 when postgres does not exist", async () => {
    const missing = Object.assign(new Error('database "postgres" does not exist'), { code: "3D000" });
    const driver = scriptedDriver([{ error: missing }, { databases: ["appdb"] }]);
    const answer = await listDatabases(target, { loadDriver: async () => driver.module });
    expect(answer).toMatchObject({ ok: true, body: { maintenanceDb: "template1" } });
  });

  it("does not fall back on a server answer other than a missing database", async () => {
    const denied = Object.assign(new Error("password authentication failed"), { code: "28P01" });
    const driver = scriptedDriver([{ error: denied }, { databases: ["appdb"] }]);
    const answer = await listDatabases(target, { loadDriver: async () => driver.module });
    expect(answer).toMatchObject({ ok: false, body: { error: { kind: "pg", sqlState: "28P01" } } });
    expect(driver.configs).toHaveLength(1);
  });

  it("answers maintenance-db-unavailable when no maintenance database answers", async () => {
    const refused = Object.assign(new Error("connect ECONNREFUSED"), { code: "ECONNREFUSED" });
    const driver = scriptedDriver([{ error: refused }, { error: refused }]);
    const answer = await listDatabases(target, { loadDriver: async () => driver.module });
    expect(answer).toMatchObject({ ok: false, body: { error: { kind: "gateway", code: "maintenance-db-unavailable" } } });
  });
});
