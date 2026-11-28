/**
 * The introspection contract: shapes, scope, fingerprint short-circuit and the
 * DDL identity rules.
 *
 * The fake driver dispatches on the query text, which keeps the tests about the
 * wire shape rather than about SQL: a query that stops matching its rule fails
 * loudly with an empty result, and the assertions below then name the shape
 * that changed. The real catalog is exercised by the sandbox suite and the
 * browser acceptance, where a server exists.
 */
import { describe, expect, it } from "vitest";

import type {
  ConnectionTarget,
  DomainErrorResponse,
  GatewayErrorWire,
  SchemaCompletionWire,
  SchemaResponse,
  SchemaTreeWire,
} from "../src/shared.ts";
import { createIntrospectService } from "../src/host/introspect.ts";
import type { PgClientFace, PgModuleFace } from "../src/host/pg.ts";
import type { RegistryService } from "../src/host/registry.ts";

interface Rule {
  readonly needle: string;
  readonly rows: readonly unknown[];
}

/** A driver whose every query is answered by the first matching rule. */
class FakeDb {
  readonly queries: { text: string; params?: readonly unknown[] }[] = [];
  readonly rules: Rule[] = [];

  on(needle: string, rows: readonly unknown[]): this {
    this.rules.push({ needle, rows });
    return this;
  }

  answer(text: string): readonly unknown[] {
    for (const rule of this.rules) {
      if (text.includes(rule.needle)) return rule.rows;
    }
    return [];
  }

  module(): PgModuleFace {
    const db = this;
    class Client implements PgClientFace {
      on(): void {
        // no error events
      }

      async connect(): Promise<void> {
        // always connects
      }

      async query(text: string, params?: readonly unknown[]): Promise<{ rows: readonly unknown[] }> {
        db.queries.push({ text, ...(params === undefined ? {} : { params }) });
        return { rows: db.answer(text) };
      }

      async end(): Promise<void> {
        // nothing to close
      }
    }
    return { Client };
  }
}

const target: ConnectionTarget = {
  host: "127.0.0.1",
  port: 15432,
  user: "appuser",
  password: "pw",
  database: "appdb",
  ssl: "disable",
};

/** A registry stub: the service only asks for the entry, its instance and the target. */
function registryStub(overrides: { readonly entry?: boolean } = {}): RegistryService {
  return {
    entryRecord: async (id: string) => (overrides.entry === false ? undefined : { id, instanceId: "inst-1", database: "appdb", readOnly: true }),
    instanceRecord: async () => ({
      id: "inst-1",
      label: "local",
      host: "127.0.0.1",
      port: 15432,
      user: "appuser",
      ssl: "prefer" as const,
      credential: { kind: "inline" as const, password: "pw" },
    }),
    connectionTarget: async () => target,
  } as unknown as RegistryService;
}

function service(db: FakeDb, overrides: { readonly entry?: boolean } = {}) {
  return createIntrospectService({
    registry: registryStub(overrides),
    loadDriver: async () => db.module(),
  });
}

const FINGERPRINT = { needle: "with user_ns as", rows: [{ fingerprint: "v1" }] };

/** The empty answer a query gets when a rule was not installed. */
const emptyTree = (): SchemaTreeWire => ({
  tables: [],
  columns: [],
  constraints: [],
  indexes: [],
  functions: [],
  enums: [],
  sequences: [],
  triggers: [],
  types: [],
});

/** The needle for the tree's table query; whitespace-proof and unique to it. */
const TABLES_NEEDLE = 'select n.nspname as "schema", c.relname as "name", c.relkind::text as "kind"';

function treeDb(): FakeDb {
  return new FakeDb()
    .on(FINGERPRINT.needle, FINGERPRINT.rows)
    .on(TABLES_NEEDLE, [
      { schema: "public", name: "agents", kind: "r", comment: "registered agents" },
      { schema: "public", name: "agent_overview", kind: "v", comment: null },
      { schema: "public", name: "agent_rollup", kind: "m", comment: null },
    ])
    .on("left join pg_attrdef d on d.adrelid = a.attrelid and d.adnum = a.attnum", [
      { schema: "public", table: "agents", name: "id", type: "uuid", notNull: true, default: "gen_random_uuid()", identity: "", generated: "", comment: null },
    ])
    .on('pg_get_constraintdef(k.oid) as "def", k.oid::text as "oid"', [
      { schema: "public", table: "agents", name: "agents_pkey", kind: "p", def: "PRIMARY KEY (id)", oid: "1001" },
    ])
    .on("from pg_indexes where", [
      { schema: "public", table: "agents", name: "agents_name_idx", def: "CREATE INDEX agents_name_idx ON public.agents USING btree (name)" },
    ])
    .on("p.prokind::text as \"kind\", p.oid::text as \"oid\"", [
      {
        schema: "public",
        name: "agent_count",
        args: "",
        result: "bigint",
        kind: "f",
        oid: "2001",
        def: "CREATE FUNCTION public.agent_count() RETURNS bigint LANGUAGE sql AS $$ SELECT 1 $$",
      },
      { schema: "public", name: "avg", args: "double precision", result: "double precision", kind: "a", oid: "2002", def: null },
    ])
    .on("e.enumsortorder as \"ord\"", [{ schema: "public", name: "chat_role", label: "user", ord: 1 }])
    .on('s.data_type::text as "dataType"', [{ schema: "public", name: "agents_seq", dataType: "bigint", comment: null }])
    .on("not t.tgisinternal", [{ schema: "public", table: "agents", name: "agents_touch", def: "CREATE TRIGGER ..." }])
    .on("t.typcategory <> 'A'", [{ schema: "public", name: "vector", kind: "b", comment: null }]);
}

describe("GET schema?domain=tree", () => {
  it("returns the nine arrays with the wire key set", async () => {
    const answer = await service(treeDb()).schema({ entryId: "e1", domain: "tree", scope: "public" });
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    const data = (answer as SchemaResponse & { data: SchemaTreeWire }).data;
    expect(Object.keys(data).sort()).toEqual(["columns", "constraints", "enums", "functions", "indexes", "sequences", "tables", "triggers", "types"]);
    expect(data.tables.map(table => `${table.schema}.${table.name}:${table.kind}`)).toEqual([
      "public.agents:r",
      "public.agent_overview:v",
      "public.agent_rollup:m",
    ]);
    expect(data.columns[0]).toMatchObject({ table: "agents", name: "id", type: "uuid", notNull: true, default: "gen_random_uuid()" });
    expect(data.constraints[0]).toMatchObject({ name: "agents_pkey", kind: "p", oid: "1001" });
    expect(data.functions.map(fn => fn.kind)).toEqual(["f", "a"]);
    expect(data.functions[1]?.def).toBeNull();
    expect(data.enums[0]).toMatchObject({ name: "chat_role", label: "user", ord: 1 });
    expect(data.sequences[0]).toMatchObject({ name: "agents_seq", dataType: "bigint" });
    expect(data.triggers[0]).toMatchObject({ table: "agents", name: "agents_touch" });
    expect(data.types[0]).toMatchObject({ name: "vector", kind: "b" });
    expect(answer).toMatchObject({ version: "v1", scope: "public", domain: "tree" });
  });

  it("filters public schemas for scope=public and every user schema for scope=all", async () => {
    const db = treeDb();
    const introspect = service(db);
    await introspect.schema({ entryId: "e1", domain: "tree", scope: "public" });
    await introspect.schema({ entryId: "e1", domain: "tree", scope: "all" });
    const tables = db.queries.filter(query => query.text.includes(TABLES_NEEDLE));
    expect(tables).toHaveLength(2);
    expect(tables[0]?.text).toContain("n.nspname = 'public'");
    expect(tables[0]?.text).not.toContain("pg_temp%");
    expect(tables[1]?.text).toContain("n.nspname not in ('pg_catalog', 'information_schema')");
    expect(tables[1]?.text).toContain("n.nspname not like 'pg_temp%'");
  });

  it("short-circuits with unchanged when knownVersion still matches the fingerprint", async () => {
    const db = treeDb();
    const introspect = service(db);
    const first = await introspect.schema({ entryId: "e1", domain: "tree", scope: "public" });
    expect(first).toMatchObject({ ok: true, version: "v1" });
    const queriesAfterFirst = db.queries.length;

    const second = await introspect.schema({ entryId: "e1", domain: "tree", scope: "public", knownVersion: "v1" });
    expect(second).toEqual({ ok: true, version: "v1", scope: "public", unchanged: true });
    // Only the fingerprint ran; the nine tree queries were skipped.
    expect(db.queries.length).toBe(queriesAfterFirst + 1);
  });

  it("does not short-circuit a version served for another scope", async () => {
    const db = treeDb();
    const introspect = service(db);
    await introspect.schema({ entryId: "e1", domain: "tree", scope: "public" });
    const answer = await introspect.schema({ entryId: "e1", domain: "tree", scope: "all", knownVersion: "v1" });
    expect(answer).toMatchObject({ ok: true, domain: "tree", scope: "all" });
    expect(answer).not.toHaveProperty("unchanged");
  });

  it("hashes trigger definitions, so a CREATE TRIGGER cannot look unchanged", async () => {
    const db = new FakeDb().on(FINGERPRINT.needle, FINGERPRINT.rows);
    await service(db).schema({ entryId: "e1", domain: "tree", scope: "public" });
    const fingerprintQuery = db.queries.find(query => query.text.includes("with user_ns as"));
    expect(fingerprintQuery?.text).toContain("from pg_trigger t");
    expect(fingerprintQuery?.text).toContain("pg_get_triggerdef(t.oid)");
    expect(fingerprintQuery?.text).toContain("not t.tgisinternal");
  });

  it("re-reads the catalog when the fingerprint moved", async () => {
    const db = treeDb();
    const introspect = service(db);
    await introspect.schema({ entryId: "e1", domain: "tree", scope: "public" });
    db.rules.unshift({ needle: "with user_ns as", rows: [{ fingerprint: "v2" }] });
    const answer = await introspect.schema({ entryId: "e1", domain: "tree", scope: "public", knownVersion: "v1" });
    expect(answer).toMatchObject({ ok: true, domain: "tree", version: "v2" });
    expect(answer).not.toHaveProperty("unchanged");
  });
});

describe("GET schema fk / completion / extensions", () => {
  it("returns foreign-key edges with attribute numbers", async () => {
    const db = new FakeDb().on(FINGERPRINT.needle, FINGERPRINT.rows).on('k.conkey as "cols"', [
      { schema: "public", table: "agent_tools", name: "agent_tools_agent_id_fkey", cols: [2], refSchema: "public", refTable: "agents", refCols: [1] },
    ]);
    const answer = await service(db).schema({ entryId: "e1", domain: "fk", scope: "public" });
    expect(answer).toMatchObject({
      ok: true,
      domain: "fk",
      data: { edges: [{ schema: "public", table: "agent_tools", cols: [2], refSchema: "public", refTable: "agents", refCols: [1] }] },
    });
  });

  it("states the fk wire key set and the scope the answer was computed for", async () => {
    // The graph reads these seven fields by name; a rename is a silent blank
    // node or a link drawn to nowhere. The scope field is part of the contract
    // too: the graph draws 86 nodes for `public` and 87 for `all`, so an answer
    // without its scope would leave the two runs indistinguishable.
    const db = new FakeDb().on(FINGERPRINT.needle, FINGERPRINT.rows).on('k.conkey as "cols"', [
      { schema: "public", table: "agent_tools", name: "agent_tools_agent_id_fkey", cols: [2], refSchema: "public", refTable: "agents", refCols: [1] },
    ]);
    const answer = await service(db).schema({ entryId: "e1", domain: "fk", scope: "all" });
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    expect(answer.scope).toBe("all");
    expect(Object.keys(answer).sort()).toEqual(["data", "domain", "ok", "scope", "version"]);
    const data = (answer as SchemaResponse & { data: { edges: readonly Record<string, unknown>[] } }).data;
    expect(Object.keys(data).sort()).toEqual(["edges"]);
    expect(Object.keys(data.edges[0] ?? {}).sort()).toEqual(["cols", "name", "refCols", "refSchema", "refTable", "schema", "table"]);
    expect(data.edges[0]?.cols).toEqual([2]);
    expect(data.edges[0]?.refCols).toEqual([1]);
  });

  it("filters the fk query by the same scope predicates as the tree", async () => {
    const db = new FakeDb().on(FINGERPRINT.needle, FINGERPRINT.rows);
    const introspect = service(db);
    await introspect.schema({ entryId: "e1", domain: "fk", scope: "public" });
    await introspect.schema({ entryId: "e1", domain: "fk", scope: "all" });
    const fkQueries = db.queries.filter(query => query.text.includes("k.contype = 'f'"));
    expect(fkQueries).toHaveLength(2);
    expect(fkQueries[0]?.text).toContain("n.nspname = 'public'");
    expect(fkQueries[1]?.text).toContain("n.nspname not in ('pg_catalog', 'information_schema')");
  });

  it("returns the completion domain exactly as SchemaCompletionWire nests it", async () => {
    // The ticket pinned this shape and only this shape: schema → table →
    // column-name array, with same-named tables in different schemas kept as
    // separate keys. The client feeds this object straight into lang-sql, so a
    // flat array or a merged table would silently produce no completion.
    const db = new FakeDb().on(FINGERPRINT.needle, FINGERPRINT.rows).on("array_agg(a.attname::text order by a.attnum)", [
      { schema: "public", table: "agents", columns: ["id", "name"] },
      { schema: "drizzle", table: "agents", columns: ["id", "hash"] },
      { schema: "drizzle", table: "__drizzle_migrations", columns: ["id", "hash"] },
      // `array_agg(a.attname)` is `name[]`; without the cast the driver hands
      // back PostgreSQL's literal. Both forms must read the same.
      { schema: "public", table: "odd_names", columns: '{id,"odd,name","said ""hi"""}' },
    ]);
    const answer = await service(db).schema({ entryId: "e1", domain: "completion", scope: "all" });
    const expected: SchemaCompletionWire = {
      public: { agents: ["id", "name"], odd_names: ["id", "odd,name", 'said "hi"'] },
      drizzle: { agents: ["id", "hash"], __drizzle_migrations: ["id", "hash"] },
    };
    expect(answer).toEqual({ ok: true, version: "v1", scope: "all", domain: "completion", data: expected });
  });

  it("lists extensions and ignores scope", async () => {
    const db = new FakeDb().on(FINGERPRINT.needle, FINGERPRINT.rows).on("from pg_extension e", [
      { name: "plpgsql", version: "1.0", schema: "pg_catalog" },
      { name: "vector", version: "0.8.2", schema: "public" },
    ]);
    const introspect = service(db);
    const publicAnswer = await introspect.schema({ entryId: "e1", domain: "extensions", scope: "public" });
    const allAnswer = await introspect.schema({ entryId: "e1", domain: "extensions", scope: "all" });
    expect(publicAnswer).toMatchObject({ ok: true, domain: "extensions", data: { extensions: [{ name: "plpgsql" }, { name: "vector" }] } });
    expect(allAnswer).toMatchObject({ ok: true, domain: "extensions", scope: "all" });
    const extensionQueries = db.queries.filter(query => query.text.includes("from pg_extension e"));
    expect(extensionQueries).toHaveLength(2);
    // The library-level list does not carry a scope predicate: both requests run
    // the identical statement.
    expect(extensionQueries[0]?.text).toBe(extensionQueries[1]?.text);
  });
});

describe("GET schema failures", () => {
  it("answers entry-not-found before dialling", async () => {
    const db = treeDb();
    const answer = await service(db, { entry: false }).schema({ entryId: "missing", domain: "tree", scope: "public" });
    expect(answer).toMatchObject({ ok: false, error: { kind: "gateway", code: "entry-not-found" } });
    expect(db.queries).toHaveLength(0);
  });

  it("answers driver-unavailable when the driver cannot load", async () => {
    const introspect = createIntrospectService({ registry: registryStub(), loadDriver: async () => undefined });
    const answer = await introspect.schema({ entryId: "e1", domain: "tree", scope: "public" });
    expect(answer).toMatchObject({ ok: false, error: { kind: "gateway", code: "driver-unavailable" } });
  });
});

/** A service whose registry resolves and whose driver is scripted per test. */
function ddlService(db: FakeDb) {
  return service(db);
}

function expectRefusal(
  answer: unknown,
  code: string,
): asserts answer is DomainErrorResponse & { readonly error: GatewayErrorWire } {
  const refusal = answer as DomainErrorResponse;
  expect(refusal.ok).toBe(false);
  expect(refusal.error.kind).toBe("gateway");
  if (refusal.error.kind !== "gateway") throw new Error("expected a gateway refusal");
  expect(refusal.error.code).toBe(code);
}

describe("GET ddl table", () => {
  it("reconstructs the table, skips constraint-backed indexes and carries comments", async () => {
    const db = new FakeDb()
      .on("c.relkind in ('r','p')", [{ oid: "9001", kind: "r", comment: "registered agents" }])
      .on("left join pg_attrdef d on d.adrelid = a.attrelid", [
        { name: "id", type: "uuid", notNull: true, default: "gen_random_uuid()", identity: "", generated: "", comment: "primary key" },
        { name: "name", type: "text", notNull: true, default: null, identity: "", generated: "", comment: null },
        { name: "created_at", type: "timestamp with time zone", notNull: false, default: "now()", identity: "", generated: "", comment: null },
      ])
      .on("from pg_constraint k where k.conrelid = $1::oid", [{ name: "agents_pkey", def: "PRIMARY KEY (id)" }])
      .on("from pg_index i join pg_class ic", [{ name: "agents_name_idx", def: "CREATE INDEX agents_name_idx ON public.agents USING btree (name)" }])
      .on("pg_get_partkeydef", [{ partkey: null }]);

    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "table", schema: "public", name: "agents" });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.source).toBe("reconstructed");
    expect(answer.object).toEqual({ kind: "table", schema: "public", name: "agents", oid: "9001" });
    expect(answer.ddl).toContain('CREATE TABLE "public"."agents" (');
    expect(answer.ddl).toContain('"id" uuid DEFAULT gen_random_uuid() NOT NULL');
    expect(answer.ddl).toContain('"name" text NOT NULL');
    expect(answer.ddl).toContain('"created_at" timestamp with time zone DEFAULT now()');
    expect(answer.ddl).toContain('CONSTRAINT "agents_pkey" PRIMARY KEY (id)');
    expect(answer.ddl).toContain("CREATE INDEX agents_name_idx ON public.agents USING btree (name);");
    expect(answer.ddl).toContain('COMMENT ON TABLE "public"."agents" IS \'registered agents\';');
    expect(answer.ddl).toContain('COMMENT ON COLUMN "public"."agents"."id" IS \'primary key\';');
    // A constraint-backed index is the constraint's own; it must not be repeated.
    expect(db.queries.filter(query => query.text.includes("from pg_index i join pg_class ic"))).toHaveLength(1);
  });

  it("renders identity and generated columns instead of a DEFAULT", async () => {
    const db = new FakeDb()
      .on("c.relkind in ('r','p')", [{ oid: "9002", kind: "r", comment: null }])
      .on("left join pg_attrdef d on d.adrelid = a.attrelid", [
        { name: "id", type: "bigint", notNull: true, default: null, identity: "a", generated: "", comment: null },
        { name: "total", type: "numeric", notNull: false, default: "(price * qty)", identity: "", generated: "s", comment: null },
      ])
      .on("from pg_constraint k where k.conrelid = $1::oid", [])
      .on("from pg_index i join pg_class ic", [])
      .on("pg_get_partkeydef", [{ partkey: null }]);
    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "table", schema: "public", name: "orders" });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.ddl).toContain('"id" bigint GENERATED ALWAYS AS IDENTITY NOT NULL');
    expect(answer.ddl).toContain('"total" numeric GENERATED ALWAYS AS ((price * qty)) STORED');
  });

  it("refuses a name that is not a table", async () => {
    const db = new FakeDb().on("c.relkind in ('r','p')", []);
    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "table", schema: "public", name: "agent_overview" });
    expectRefusal(answer, "undefined-object");
  });
});

describe("GET ddl view and index", () => {
  it("renders a view through pg_get_viewdef", async () => {
    const db = new FakeDb()
      .on("c.relkind in ('v')", [{ oid: "9100", kind: "v", comment: null }])
      .on("pg_get_viewdef($1::oid, true)", [{ def: " SELECT id\n   FROM agents;" }]);
    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "view", schema: "public", name: "agent_overview" });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.source).toBe("catalog-function");
    expect(answer.ddl).toBe('CREATE VIEW "public"."agent_overview" AS\nSELECT id\n   FROM agents;');
  });

  it("renders an index through pg_get_indexdef", async () => {
    const db = new FakeDb().on("c.relkind = 'i'", [{ oid: "9200", def: "CREATE INDEX agents_name_idx ON public.agents USING btree (name)" }]);
    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "index", schema: "public", name: "agents_name_idx" });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.object).toEqual({ kind: "index", schema: "public", name: "agents_name_idx", oid: "9200" });
    expect(answer.ddl).toBe("CREATE INDEX agents_name_idx ON public.agents USING btree (name);");
  });
});

describe("GET ddl routines: identity and refusals", () => {
  const overloads = [
    { oid: "28105", kind: "f", args: "double precision", def: "CREATE FUNCTION public.array_to_vector(double precision) RETURNS vector" },
    { oid: "28107", kind: "f", args: "double precision[], integer, boolean", def: "CREATE FUNCTION public.array_to_vector(double precision[], integer, boolean) RETURNS vector" },
  ];
  const routineDb = () => new FakeDb().on("p.prokind in (", overloads);

  it("refuses a name with several overloads and lists oid + args candidates", async () => {
    const answer = await ddlService(routineDb()).ddl({ entryId: "e1", kind: "function", schema: "public", name: "array_to_vector" });
    expectRefusal(answer, "ambiguous-object");
    expect(answer.error.candidates).toEqual([
      { oid: "28105", args: "double precision" },
      { oid: "28107", args: "double precision[], integer, boolean" },
    ]);
  });

  it("resolves an overload by oid", async () => {
    const answer = await ddlService(routineDb()).ddl({ entryId: "e1", kind: "function", schema: "public", name: "array_to_vector", oid: "28107" });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.object).toMatchObject({ kind: "function", oid: "28107", args: "double precision[], integer, boolean" });
    expect(answer.ddl).toContain("double precision[], integer, boolean");
  });

  it("resolves an overload by argument signature", async () => {
    const answer = await ddlService(routineDb()).ddl({
      entryId: "e1",
      kind: "function",
      schema: "public",
      name: "array_to_vector",
      args: "double precision[], integer, boolean",
    });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.object.oid).toBe("28107");
  });

  it("answers undefined-object for an unknown overload or name", async () => {
    const byArgs = await ddlService(routineDb()).ddl({ entryId: "e1", kind: "function", schema: "public", name: "array_to_vector", args: "text" });
    expectRefusal(byArgs, "undefined-object");
    const byOid = await ddlService(routineDb()).ddl({ entryId: "e1", kind: "function", schema: "public", name: "array_to_vector", oid: "1" });
    expectRefusal(byOid, "undefined-object");
    const byName = await ddlService(new FakeDb().on("p.prokind in (", [])).ddl({ entryId: "e1", kind: "function", schema: "public", name: "nope" });
    expectRefusal(byName, "undefined-object");
  });

  it("answers ddl-unavailable for an aggregate, naming the prokind", async () => {
    const db = new FakeDb().on("p.prokind in (", [{ oid: "3001", kind: "a", args: "double precision", def: null }]);
    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "function", schema: "public", name: "avg" });
    expectRefusal(answer, "ddl-unavailable");
    expect(answer.error.context).toEqual({ prokind: "a" });
  });
});

describe("GET ddl constraint and trigger: table optional", () => {
  const constraintDb = () =>
    new FakeDb().on("where n.nspname = $1 and k.conname = $2", [
      { oid: "5001", relid: "9001", schema: "public", table: "agents", name: "same_name", def: "PRIMARY KEY (id)" },
      { oid: "5002", relid: "9002", schema: "public", table: "agent_tools", name: "same_name", def: "UNIQUE (tool)" },
    ]);

  it("refuses without a table and lists relid + table candidates", async () => {
    const answer = await ddlService(constraintDb()).ddl({ entryId: "e1", kind: "constraint", schema: "public", name: "same_name" });
    expectRefusal(answer, "ambiguous-object");
    expect(answer.error.candidates).toEqual([
      { relid: "9001", schema: "public", name: "same_name", table: "agents" },
      { relid: "9002", schema: "public", name: "same_name", table: "agent_tools" },
    ]);
  });

  it("resolves uniquely with a table", async () => {
    const answer = await ddlService(constraintDb()).ddl({ entryId: "e1", kind: "constraint", schema: "public", name: "same_name", table: "agent_tools" });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.object).toMatchObject({ kind: "constraint", table: "agent_tools", oid: "5002" });
    expect(answer.ddl).toBe('ALTER TABLE "public"."agent_tools" ADD CONSTRAINT "same_name" UNIQUE (tool);');
  });

  it("answers undefined-object when the table does not carry that name", async () => {
    const answer = await ddlService(constraintDb()).ddl({ entryId: "e1", kind: "constraint", schema: "public", name: "same_name", table: "missing" });
    expectRefusal(answer, "undefined-object");
  });

  it("renders a trigger and keeps the per-table identity", async () => {
    const db = new FakeDb().on("where n.nspname = $1 and t.tgname = $2", [
      { oid: "6001", relid: "9001", schema: "public", table: "agents", name: "touch", def: "CREATE TRIGGER touch BEFORE UPDATE ON public.agents FOR EACH ROW EXECUTE FUNCTION public.touch()" },
    ]);
    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "trigger", schema: "public", name: "touch", table: "agents" });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.object).toMatchObject({ kind: "trigger", table: "agents", oid: "6001" });
    expect(answer.ddl).toBe("CREATE TRIGGER touch BEFORE UPDATE ON public.agents FOR EACH ROW EXECUTE FUNCTION public.touch();");
  });

  it("refuses an ambiguous trigger name", async () => {
    const db = new FakeDb().on("where n.nspname = $1 and t.tgname = $2", [
      { oid: "6001", relid: "9001", schema: "public", table: "agents", name: "touch", def: "CREATE TRIGGER touch ..." },
      { oid: "6002", relid: "9002", schema: "public", table: "agent_tools", name: "touch", def: "CREATE TRIGGER touch ..." },
    ]);
    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "trigger", schema: "public", name: "touch" });
    expectRefusal(answer, "ambiguous-object");
  });
});

describe("GET ddl sequence, enum, type", () => {
  it("reconstructs a sequence with its ownership", async () => {
    const db = new FakeDb()
      .on("c.relkind in ('S')", [{ oid: "7001", kind: "S", comment: null }])
      .on("s.start_value::text", [
        { dataType: "bigint", start: "1", min: "1", max: "9223372036854775807", increment: "1", cycle: false, cache: "1" },
      ])
      .on("d.deptype = 'a'", [{ schema: "public", table: "agents", column: "id" }]);
    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "sequence", schema: "public", name: "agents_seq" });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.ddl).toContain('CREATE SEQUENCE "public"."agents_seq"');
    expect(answer.ddl).toContain("AS bigint");
    expect(answer.ddl).toContain("MAXVALUE 9223372036854775807");
    expect(answer.ddl).toContain("NO CYCLE;");
    expect(answer.ddl).toContain('ALTER SEQUENCE "public"."agents_seq" OWNED BY "public"."agents"."id";');
  });

  it("rebuilds an enum from its labels in sort order", async () => {
    const db = new FakeDb().on("left join pg_enum e on e.enumtypid = t.oid", [{ label: "user" }, { label: "assistant" }]);
    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "enum", schema: "public", name: "chat_role" });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.ddl).toBe('CREATE TYPE "public"."chat_role" AS ENUM (\n  \'user\',\n  \'assistant\'\n);');
  });

  it("rebuilds a composite type from its attributes", async () => {
    const db = new FakeDb()
      .on("t.typtype in ('b','c','d','r','m')", [{ oid: "8001", relid: "8101", kind: "c", basetype: "-", notNull: false, default: null, comment: null }])
      .on("where a.attrelid = $1::oid and a.attnum > 0", [
        { name: "x", type: "double precision" },
        { name: "y", type: "double precision" },
      ]);
    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "type", schema: "public", name: "point2" });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.ddl).toBe('CREATE TYPE "public"."point2" AS (\n  "x" double precision,\n  "y" double precision\n);');
  });

  it("explains a base type instead of inventing a definition", async () => {
    const db = new FakeDb().on("t.typtype in ('b','c','d','r','m')", [
      { oid: "8002", kind: "b", basetype: "-", notNull: false, default: null, comment: "vector type" },
    ]);
    const answer = await ddlService(db).ddl({ entryId: "e1", kind: "type", schema: "public", name: "vector" });
    expect(answer.ok).toBe(true);
    if (!answer.ok || !("ddl" in answer)) return;
    expect(answer.source).toBe("reconstructed");
    expect(answer.ddl).toContain("-- public.vector is a base type.");
    expect(answer.ddl).toContain("COMMENT ON TYPE");
    expect(answer.ddl).not.toContain("CREATE TYPE");
  });
});

describe("the tree payload does not leak an empty object list into the wire", () => {
  it("keeps empty arrays as arrays", async () => {
    const db = new FakeDb().on(FINGERPRINT.needle, FINGERPRINT.rows);
    const answer = await service(db).schema({ entryId: "e1", domain: "tree", scope: "public" });
    expect(answer.ok).toBe(true);
    if (!answer.ok) return;
    const data = (answer as SchemaResponse & { data: SchemaTreeWire }).data;
    expect(data).toEqual(emptyTree());
  });
});
