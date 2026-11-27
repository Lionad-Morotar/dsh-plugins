/**
 * The schema outline, as pure grouping rules.
 *
 * What matters here is that every clickable row carries the identity its DDL
 * needs and that the counts the tab shows are the counts the payload holds:
 * tables exclude views, enum labels collapse into one row, and a function row
 * keeps its oid + argument signature.
 */
import { describe, expect, it } from "vitest";

import type { SchemaTreeWire } from "../src/shared.ts";
import { buildOutline, extensionSection, tableCount } from "../src/client/schema/model.ts";

function tree(): SchemaTreeWire {
  return {
    tables: [
      { schema: "public", name: "agents", kind: "r", comment: "registered agents" },
      { schema: "public", name: "agent_overview", kind: "v", comment: null },
      { schema: "public", name: "agent_rollup", kind: "m", comment: null },
      { schema: "drizzle", name: "__drizzle_migrations", kind: "r", comment: null },
    ],
    columns: [
      { schema: "public", table: "agents", name: "id", type: "uuid", notNull: true, default: "gen_random_uuid()", identity: "", generated: "", comment: null },
      { schema: "public", table: "agents", name: "name", type: "text", notNull: true, default: null, identity: "", generated: "", comment: null },
    ],
    constraints: [{ schema: "public", table: "agents", name: "agents_pkey", kind: "p", def: "PRIMARY KEY (id)", oid: "1001" }],
    indexes: [{ schema: "public", table: "agents", name: "agents_name_idx", def: "CREATE INDEX ..." }],
    functions: [
      { schema: "public", name: "agent_count", args: "", result: "bigint", kind: "f", oid: "2001", def: "..." },
      { schema: "public", name: "purge", args: "integer", result: "void", kind: "p", oid: "2002", def: "..." },
      { schema: "public", name: "avg", args: "double precision", result: "double precision", kind: "a", oid: "2003", def: null },
    ],
    enums: [
      { schema: "public", name: "chat_role", label: "user", ord: 1 },
      { schema: "public", name: "chat_role", label: "assistant", ord: 2 },
    ],
    sequences: [{ schema: "public", name: "agents_seq", dataType: "bigint", comment: null }],
    triggers: [{ schema: "public", table: "agents", name: "agents_touch", def: "CREATE TRIGGER ..." }],
    types: [{ schema: "public", name: "vector", kind: "b", comment: null }],
  };
}

function section(outline: ReturnType<typeof buildOutline>, id: string) {
  const found = outline.find(candidate => candidate.id === id);
  if (found === undefined) throw new Error(`no section ${id}`);
  return found;
}

describe("buildOutline", () => {
  it("counts real tables only, in both schemas", () => {
    expect(tableCount(tree())).toBe(2);
    expect(section(buildOutline(tree()), "tables").rows).toHaveLength(2);
  });

  it("separates views and materialized views from tables", () => {
    const outline = buildOutline(tree());
    expect(section(outline, "views").rows.map(row => row.label)).toEqual(["public.agent_overview"]);
    expect(section(outline, "matviews").rows.map(row => row.label)).toEqual(["public.agent_rollup"]);
  });

  it("hangs columns, constraints and indexes off their table", () => {
    // Rows sort by schema first, so the drizzle table leads; find the public one.
    const table = section(buildOutline(tree()), "tables").rows.find(row => row.label === "public.agents");
    expect(table?.label).toBe("public.agents");
    expect(table?.ddl).toEqual({ kind: "table", schema: "public", name: "agents" });
    expect(table?.children?.map(child => child.id)).toEqual([
      "column:public::agents:id",
      "column:public::agents:name",
      "constraint:public::agents:agents_pkey",
      "index:public::agents:agents_name_idx",
    ]);
    const constraint = table?.children?.find(child => child.id.includes("constraint"));
    expect(constraint?.ddl).toEqual({ kind: "constraint", schema: "public", name: "agents_pkey", table: "agents" });
    const index = table?.children?.find(child => child.id.includes("index"));
    expect(index?.ddl).toEqual({ kind: "index", schema: "public", name: "agents_name_idx" });
  });

  it("keeps a function's oid and argument signature and maps procedures", () => {
    const rows = section(buildOutline(tree()), "functions").rows;
    const byLabel = (label: string) => rows.find(row => row.label === label);
    expect(byLabel("public.agent_count()")?.ddl).toEqual({ kind: "function", schema: "public", name: "agent_count", oid: "2001", args: "" });
    expect(byLabel("public.purge(integer)")?.ddl?.kind).toBe("procedure");
    expect(byLabel("public.avg(double precision)")?.ddl?.kind).toBe("function");
    expect(byLabel("public.avg(double precision)")?.detail).toContain("aggregate");
  });

  it("collapses enum labels into one row and lists them in order", () => {
    const rows = section(buildOutline(tree()), "enums").rows;
    expect(rows).toHaveLength(1);
    expect(rows[0]?.detail).toBe("user | assistant");
    expect(rows[0]?.ddl).toEqual({ kind: "enum", schema: "public", name: "chat_role" });
  });

  it("keeps sequence, trigger and type nodes clickable", () => {
    const outline = buildOutline(tree());
    expect(section(outline, "sequences").rows[0]?.ddl).toEqual({ kind: "sequence", schema: "public", name: "agents_seq" });
    expect(section(outline, "triggers").rows[0]?.ddl).toEqual({ kind: "trigger", schema: "public", name: "agents_touch", table: "agents" });
    expect(section(outline, "types").rows[0]?.ddl).toEqual({ kind: "type", schema: "public", name: "vector" });
  });

  it("builds the extensions section without a DDL identity", () => {
    const sectionValue = extensionSection({ extensions: [{ name: "vector", version: "0.8.2", schema: "public" }] });
    expect(sectionValue.titleKey).toBe("pg-console.schemaGroupExtensions");
    expect(sectionValue.rows[0]).toMatchObject({ label: "vector", detail: "0.8.2 · public" });
    expect(sectionValue.rows[0]?.ddl).toBeUndefined();
  });
});
