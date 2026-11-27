/**
 * The introspection endpoints against a real PostgreSQL server.
 *
 * The sandbox is the only place this package may run DDL: it creates the three
 * object kinds the reference database does not have (materialized view,
 * procedure, trigger), two pairs of same-name constraints/triggers for the
 * ambiguity branch, and an aggregate for `ddl-unavailable`. The fingerprint
 * test creates a table and expects the next read to notice.
 *
 * Gated on `PG_CONSOLE_SANDBOX_URL`, which only `scripts/sandbox.mjs` sets; a
 * bare `pnpm exec vitest --config vitest.sandbox.config.ts` without the runner
 * skips instead of dialling a guessed database.
 */
import { describe, expect, it } from "vitest";

import { createIntrospectService, type IntrospectService } from "../../src/host/introspect.ts";
import { loadPgModule, withPgClient } from "../../src/host/pg.ts";
import type { RegistryService } from "../../src/host/registry.ts";
import type { ConnectionTarget, DdlResponse, DomainErrorResponse, SchemaResponse, SchemaTreeWire } from "../../src/shared.ts";

const dsn = process.env.PG_CONSOLE_SANDBOX_URL;
const enabled = typeof dsn === "string" && dsn !== "";

function targetOf(value: string): ConnectionTarget {
  const parsed = new URL(value);
  return {
    host: parsed.hostname,
    port: Number(parsed.port === "" ? "5432" : parsed.port),
    user: decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
    database: parsed.pathname.replace(/^\//u, ""),
    ssl: "disable",
  };
}

const target = enabled ? targetOf(dsn as string) : undefined;

function registryStub(connection: ConnectionTarget): RegistryService {
  return {
    entryRecord: async (id: string) => ({ id, instanceId: "sandbox", database: connection.database, readOnly: false }),
    instanceRecord: async () => ({
      id: "sandbox",
      label: "sandbox",
      host: connection.host,
      port: connection.port,
      user: connection.user,
      ssl: "disable" as const,
      credential: { kind: "inline" as const, password: connection.password },
    }),
    connectionTarget: async () => connection,
  } as unknown as RegistryService;
}

const introspect: IntrospectService | undefined =
  target === undefined ? undefined : createIntrospectService({ registry: registryStub(target), loadDriver: loadPgModule });

function treeOf(answer: SchemaResponse | DomainErrorResponse): SchemaTreeWire {
  expect(answer.ok).toBe(true);
  const response = answer as SchemaResponse;
  expect(response.domain).toBe("tree");
  return (response as SchemaResponse & { data: SchemaTreeWire }).data;
}

function ddlOf(answer: DdlResponse | DomainErrorResponse): DdlResponse {
  if (answer.ok === false) throw new Error(`expected DDL, got ${answer.error.kind === "gateway" ? answer.error.code : "pg"}: ${answer.error.message}`);
  return answer;
}

function refusalOf(answer: DdlResponse | DomainErrorResponse): DomainErrorResponse & { readonly error: { readonly code: string; readonly candidates?: readonly unknown[] } } {
  if (answer.ok === true) throw new Error("expected a refusal");
  if (answer.error.kind !== "gateway") throw new Error("expected a gateway refusal");
  return answer as never;
}

describe.skipIf(!enabled)("sandbox introspection", () => {
  it("lists the seeded object families in the tree domain", async () => {
    const answer = await (introspect as IntrospectService).schema({ entryId: "sandbox", domain: "tree", scope: "public" });
    const tree = treeOf(answer as SchemaResponse | DomainErrorResponse);
    const relations = tree.tables.map(table => `${table.schema}.${table.name}:${table.kind}`);
    expect(relations).toContain("public.sandbox_parent:r");
    expect(relations).toContain("public.sandbox_child:r");
    expect(relations).toContain("public.sandbox_rollup:m");
    expect(tree.sequences.map(sequence => sequence.name)).toContain("sandbox_seq");
    expect(tree.triggers.filter(trigger => trigger.name === "same_trigger")).toHaveLength(2);
    expect(tree.functions.find(fn => fn.name === "sandbox_proc")?.kind).toBe("p");
    expect(tree.functions.find(fn => fn.name === "sandbox_sum")?.kind).toBe("a");
    expect(tree.enums.filter(label => label.name === "sandbox_mood").map(label => label.label)).toEqual(["calm", "busy"]);
    expect(tree.types.map(type => type.name)).toContain("sandbox_pair");
  });

  it("renders the DDL kinds the reference database cannot supply", async () => {
    const service = introspect as IntrospectService;
    const matview = ddlOf(await service.ddl({ entryId: "sandbox", kind: "matview", schema: "public", name: "sandbox_rollup" }));
    expect(matview.ddl).toContain('CREATE MATERIALIZED VIEW "public"."sandbox_rollup" AS');
    expect(matview.ddl).toContain("GROUP BY");

    const procedure = ddlOf(await service.ddl({ entryId: "sandbox", kind: "procedure", schema: "public", name: "sandbox_proc" }));
    expect(procedure.ddl).toContain("PROCEDURE public.sandbox_proc");

    const trigger = ddlOf(await service.ddl({ entryId: "sandbox", kind: "trigger", schema: "public", name: "same_trigger", table: "sandbox_parent" }));
    expect(trigger.ddl).toContain("CREATE TRIGGER same_trigger");
    expect(trigger.object.table).toBe("sandbox_parent");

    const sequence = ddlOf(await service.ddl({ entryId: "sandbox", kind: "sequence", schema: "public", name: "sandbox_seq" }));
    expect(sequence.ddl).toContain('CREATE SEQUENCE "public"."sandbox_seq"');
    expect(sequence.ddl).toContain("START WITH 5");
    expect(sequence.ddl).toContain("INCREMENT BY 2");

    const mood = ddlOf(await service.ddl({ entryId: "sandbox", kind: "enum", schema: "public", name: "sandbox_mood" }));
    expect(mood.ddl).toBe('CREATE TYPE "public"."sandbox_mood" AS ENUM (\n  \'calm\',\n  \'busy\'\n);');

    const pair = ddlOf(await service.ddl({ entryId: "sandbox", kind: "type", schema: "public", name: "sandbox_pair" }));
    expect(pair.ddl).toContain('CREATE TYPE "public"."sandbox_pair" AS (');
    expect(pair.ddl).toContain('"x" integer');
  });

  it("reconstructs a table with its primary key, foreign key and check constraint", async () => {
    const service = introspect as IntrospectService;
    const parent = ddlOf(await service.ddl({ entryId: "sandbox", kind: "table", schema: "public", name: "sandbox_parent" }));
    expect(parent.ddl).toContain('CREATE TABLE "public"."sandbox_parent"');
    expect(parent.ddl).toContain('CONSTRAINT "sandbox_parent_pkey" PRIMARY KEY (id)');
    expect(parent.ddl).toContain('CONSTRAINT "same_check" CHECK ((id > 0))');

    const child = ddlOf(await service.ddl({ entryId: "sandbox", kind: "table", schema: "public", name: "sandbox_child" }));
    expect(child.ddl).toContain("REFERENCES sandbox_parent(id)");
  });

  it("refuses same-name constraints and triggers without a table", async () => {
    const service = introspect as IntrospectService;
    const constraint = refusalOf(await service.ddl({ entryId: "sandbox", kind: "constraint", schema: "public", name: "same_check" }));
    expect(constraint.error.code).toBe("ambiguous-object");
    expect(constraint.error.candidates).toHaveLength(2);

    const resolved = ddlOf(await service.ddl({ entryId: "sandbox", kind: "constraint", schema: "public", name: "same_check", table: "sandbox_child" }));
    expect(resolved.ddl).toContain('ALTER TABLE "public"."sandbox_child" ADD CONSTRAINT "same_check"');

    const trigger = refusalOf(await service.ddl({ entryId: "sandbox", kind: "trigger", schema: "public", name: "same_trigger" }));
    expect(trigger.error.code).toBe("ambiguous-object");
    const triggerByTable = ddlOf(await service.ddl({ entryId: "sandbox", kind: "trigger", schema: "public", name: "same_trigger", table: "sandbox_child" }));
    expect(triggerByTable.object.table).toBe("sandbox_child");
  });

  it("resolves a function overload by signature and refuses the bare name", async () => {
    const service = introspect as IntrospectService;
    const ambiguous = refusalOf(await service.ddl({ entryId: "sandbox", kind: "function", schema: "public", name: "sandbox_over" }));
    expect(ambiguous.error.code).toBe("ambiguous-object");
    expect(ambiguous.error.candidates).toHaveLength(2);

    const byArgs = ddlOf(await service.ddl({ entryId: "sandbox", kind: "function", schema: "public", name: "sandbox_over", args: "text" }));
    expect(byArgs.ddl).toContain("sandbox_over(text)");
  });

  it("answers ddl-unavailable for a user aggregate", async () => {
    const service = introspect as IntrospectService;
    const answer = refusalOf(await service.ddl({ entryId: "sandbox", kind: "function", schema: "public", name: "sandbox_sum" }));
    expect(answer.error.code).toBe("ddl-unavailable");
  });

  it("notices a CREATE TABLE through the fingerprint and refreshes the tree", async () => {
    const service = introspect as IntrospectService;
    const before = await service.schema({ entryId: "sandbox", domain: "tree", scope: "public" });
    if (before.ok === false) throw new Error(before.error.message);
    const version = (before as SchemaResponse).version;
    expect(treeOf(before as SchemaResponse).tables.map(table => table.name)).not.toContain("sandbox_fingerprint_probe");

    const created = await withPgClient(target as ConnectionTarget, { loadDriver: loadPgModule }, async client => {
      await client.query("create table sandbox_fingerprint_probe (id integer primary key)");
      return true;
    });
    expect(created.ok).toBe(true);

    const after = await service.schema({ entryId: "sandbox", domain: "tree", scope: "public", knownVersion: version });
    if (after.ok === false) throw new Error(after.error.message);
    expect(after).not.toHaveProperty("unchanged");
    expect((after as SchemaResponse).version).not.toBe(version);
    expect(treeOf(after as SchemaResponse).tables.map(table => table.name)).toContain("sandbox_fingerprint_probe");

    const again = await service.schema({ entryId: "sandbox", domain: "tree", scope: "public", knownVersion: (after as SchemaResponse).version });
    expect(again).toMatchObject({ ok: true, unchanged: true });
  });

  it("notices a CREATE TRIGGER through the fingerprint", async () => {
    const service = introspect as IntrospectService;
    const before = await service.schema({ entryId: "sandbox", domain: "tree", scope: "public" });
    if (before.ok === false) throw new Error(before.error.message);
    const version = (before as SchemaResponse).version;

    const created = await withPgClient(target as ConnectionTarget, { loadDriver: loadPgModule }, async client => {
      await client.query(
        "create trigger sandbox_fingerprint_trigger before update on sandbox_parent for each row execute function sandbox_touch()",
      );
      return true;
    });
    expect(created.ok).toBe(true);

    const after = await service.schema({ entryId: "sandbox", domain: "tree", scope: "public", knownVersion: version });
    if (after.ok === false) throw new Error(after.error.message);
    expect(after).not.toHaveProperty("unchanged");
    expect(treeOf(after as SchemaResponse).triggers.map(trigger => trigger.name)).toContain("sandbox_fingerprint_trigger");
  });

  it("lists extensions as a library-level domain", async () => {
    const service = introspect as IntrospectService;
    const answer = await service.schema({ entryId: "sandbox", domain: "extensions", scope: "public" });
    expect(answer.ok).toBe(true);
    if (answer.ok === false) return;
    const data = (answer as SchemaResponse & { data: { extensions: { name: string }[] } }).data;
    expect(data.extensions.map(extension => extension.name)).toContain("plpgsql");
  });
});
