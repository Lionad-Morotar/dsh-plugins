/**
 * Session defaults: the whitelist, validation and the application mechanism.
 *
 * The assertions are the ticket-09/11 contract stated as behaviour: the list
 * GUC keeps its commas, `role` never goes through `set_config`, values reach
 * the server as parameters rather than concatenated SQL, application follows
 * the whitelist order and stops at the first refusal.
 */
import { describe, expect, it } from "vitest";

import { SESSION_GUC_WHITELIST } from "../src/shared.ts";
import type { PoolClientFace } from "../src/host/pool.ts";
import { applySessionDefaults, loadGucSettings, quoteIdent, readEffectiveGucs, validateGucs } from "../src/host/guc.ts";

interface SentQuery {
  readonly sql: string;
  readonly values?: readonly unknown[];
  readonly rowMode?: string;
}

/** One scripted connection with catalog rows and per-statement answers. */
function fakeClient(options: {
  readonly settings?: readonly (readonly unknown[])[];
  readonly hasRole?: boolean | Error;
  readonly failOn?: { readonly sql: string; readonly error: Error };
  readonly effective?: readonly string[];
} = {}): { client: PoolClientFace; sent: SentQuery[] } {
  const sent: SentQuery[] = [];
  const client: PoolClientFace = {
    async query(config: unknown): Promise<unknown> {
      if (typeof config === "string") {
        sent.push({ sql: config });
        if (options.failOn !== undefined && config.includes(options.failOn.sql)) throw options.failOn.error;
        return { command: "SET", rowCount: null, rows: [], fields: [] };
      }
      const record = config as { text: string; values?: readonly unknown[]; rowMode?: string };
      sent.push({ sql: record.text, ...(record.values === undefined ? {} : { values: record.values }), ...(record.rowMode === undefined ? {} : { rowMode: record.rowMode }) });
      if (record.text.includes("FROM pg_settings")) {
        return { command: "SELECT", rowCount: options.settings?.length ?? 0, rows: options.settings ?? [], fields: [] };
      }
      if (record.text.includes("pg_has_role")) {
        if (options.hasRole instanceof Error) throw options.hasRole;
        return { command: "SELECT", rowCount: 1, rows: [[options.hasRole ?? true]], fields: [] };
      }
      if (record.text.startsWith("SELECT current_setting(")) {
        return { command: "SELECT", rowCount: 1, rows: [options.effective ?? SESSION_GUC_WHITELIST.map(name => `${name}-value`)], fields: [] };
      }
      if (options.failOn !== undefined && record.text.includes(options.failOn.sql)) throw options.failOn.error;
      return { command: "SELECT", rowCount: 1, rows: [[record.values?.[1] ?? ""]], fields: [] };
    },
    release(): void {
      // nothing to release in this fake
    },
  };
  return { client, sent };
}

const catalog = [
  ["search_path", "string", null, null],
  ["statement_timeout", "integer", "ms", null],
  ["lock_timeout", "integer", "ms", null],
  ["idle_in_transaction_session_timeout", "integer", "ms", null],
  ["default_transaction_isolation", "enum", null, ["serializable", "repeatable read", "read committed", "read uncommitted"]],
  ["TimeZone", "string", null, null],
  ["work_mem", "integer", "kB", null],
];

describe("session-default whitelist", () => {
  it("pins the eight names and refuses everything else without touching the server", async () => {
    expect(SESSION_GUC_WHITELIST).toEqual([
      "search_path",
      "role",
      "statement_timeout",
      "lock_timeout",
      "idle_in_transaction_session_timeout",
      "default_transaction_isolation",
      "TimeZone",
      "work_mem",
    ]);
    const { client, sent } = fakeClient();
    const answer = await validateGucs(client, { default_transaction_read_only: "off" });
    expect(answer).toMatchObject({ ok: false, name: "default_transaction_read_only" });
    expect(sent).toHaveLength(0);
  });
});

describe("value validation", () => {
  it("accepts the pinned shapes and rejects garbage per vartype", async () => {
    const { client } = fakeClient({ settings: catalog });
    expect(await validateGucs(client, { statement_timeout: "5s", work_mem: "64MB", TimeZone: "UTC", search_path: '"$user", public' })).toEqual({ ok: true });
    expect(await validateGucs(client, { statement_timeout: "soon" })).toMatchObject({ ok: false, name: "statement_timeout" });
    expect(await validateGucs(client, { default_transaction_isolation: "chaos" })).toMatchObject({ ok: false, name: "default_transaction_isolation" });
    expect(await validateGucs(client, { TimeZone: "  " })).toMatchObject({ ok: false, name: "TimeZone" });
  });

  it("checks role membership and reports a missing role as invalid rather than crashing", async () => {
    const member = fakeClient({ settings: catalog, hasRole: true });
    expect(await validateGucs(member.client, { role: "sandbox_role" })).toEqual({ ok: true });

    const outsider = fakeClient({ settings: catalog, hasRole: false });
    expect(await validateGucs(outsider.client, { role: "admin" })).toMatchObject({ ok: false, name: "role" });

    const missing = fakeClient({ settings: catalog, hasRole: Object.assign(new Error('role "ghost" does not exist'), { code: "22023" }) });
    expect(await validateGucs(missing.client, { role: "ghost" })).toMatchObject({ ok: false, name: "role" });
  });

  it("reads the catalog in one query and keeps enumvals", async () => {
    const { client, sent } = fakeClient({ settings: catalog });
    const settings = await loadGucSettings(client, ["statement_timeout", "default_transaction_isolation", "role"]);
    expect(settings.get("statement_timeout")?.unit).toBe("ms");
    expect(settings.get("default_transaction_isolation")?.enumvals).toContain("read committed");
    // `role` has no pg_settings row, so it is never asked for.
    expect(sent[0]?.values).toEqual([["statement_timeout", "default_transaction_isolation"]]);
  });
});

describe("applying defaults", () => {
  it("sends the ordinary GUCs as set_config parameters in whitelist order", async () => {
    const { client, sent } = fakeClient();
    const outcome = await applySessionDefaults(client, {
      work_mem: "8MB",
      search_path: '"$user", public',
      statement_timeout: "5s",
    });
    expect(outcome).toEqual({
      applied: { search_path: '"$user", public', statement_timeout: "5s", work_mem: "8MB" },
    });
    const writes = sent.filter(entry => entry.sql === "SELECT set_config($1, $2, false)");
    expect(writes.map(entry => entry.values)).toEqual([
      ["search_path", '"$user", public'],
      ["statement_timeout", "5s"],
      ["work_mem", "8MB"],
    ]);
    // The list value is one parameter, never concatenated into the statement.
    expect(writes[0]?.sql).not.toContain("search_path");
  });

  it("applies role as SET ROLE with a quoted identifier and never through set_config", async () => {
    const { client, sent } = fakeClient();
    await applySessionDefaults(client, { role: 'odd "role"' });
    expect(sent.map(entry => entry.sql)).toEqual(['SET ROLE "odd ""role"""']);
    expect(sent.some(entry => entry.values?.includes("role"))).toBe(false);
  });

  it("stops at the first refusal and names the GUC that failed", async () => {
    const failure = Object.assign(new Error("permission denied to set role"), { code: "42501" });
    const { client, sent } = fakeClient({ failOn: { sql: "SET ROLE", error: failure } });
    const outcome = await applySessionDefaults(client, { search_path: "public", role: "admin", statement_timeout: "5s" });
    expect(outcome.applied).toEqual({ search_path: "public" });
    expect(outcome.failedGuc).toMatchObject({ name: "role", sqlState: "42501" });
    // Later names were not attempted.
    expect(sent.some(entry => entry.values?.[0] === "statement_timeout")).toBe(false);
  });
});

describe("reading effective values", () => {
  it("asks once for all eight values and maps them by whitelist position", async () => {
    const { client, sent } = fakeClient({ effective: ["\"$user\", public", "none", "30s", "5s", "0", "read committed", "Asia/Shanghai", "4MB"] });
    const gucs = await readEffectiveGucs(client);
    expect(sent).toHaveLength(1);
    expect(sent[0]?.sql).toContain("current_setting('role')");
    expect(gucs).toEqual({
      search_path: '"$user", public',
      role: "none",
      statement_timeout: "30s",
      lock_timeout: "5s",
      idle_in_transaction_session_timeout: "0",
      default_transaction_isolation: "read committed",
      TimeZone: "Asia/Shanghai",
      work_mem: "4MB",
    });
  });
});

describe("quoteIdent", () => {
  it("quotes and doubles inner quotes", () => {
    expect(quoteIdent("plain")).toBe('"plain"');
    expect(quoteIdent('a"b')).toBe('"a""b"');
  });
});
