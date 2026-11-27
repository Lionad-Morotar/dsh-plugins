/**
 * The write planner: catalog facts in, parameterised statements or a refusal out.
 *
 * Everything ticket 10 pinned about row identity, generated columns, required
 * fields, guard coverage and statement order is asserted here without a server;
 * the sandbox suite proves the generated SQL against a real PostgreSQL. The
 * closed-union parser is here too, because "there is no place for SQL text to
 * enter" is a property of this boundary.
 */
import { describe, expect, it } from "vitest";

import { isHistoryLoadable } from "../src/shared.ts";
import {
  batchText,
  encodeValue,
  planBatch,
  readWriteRequest,
  tableKey,
  type WriteColumnFacts,
  type WriteTableFacts,
} from "../src/host/write.ts";

function column(overrides: Partial<WriteColumnFacts> & { readonly name: string }): WriteColumnFacts {
  return {
    attnum: 1,
    type: "text",
    cast: "text",
    notNull: false,
    default: null,
    identity: "",
    generated: "",
    kind: "scalar",
    ...overrides,
  };
}

function table(overrides: Partial<WriteTableFacts> & { readonly table: string }): WriteTableFacts {
  return {
    schema: "public",
    relkind: "r",
    key: { kind: "primary", columns: ["id"] },
    columns: [column({ name: "id", attnum: 1, type: "uuid", cast: "uuid", notNull: true })],
    foreignKeys: [],
    ...overrides,
  };
}

function catalogsOf(tables: readonly WriteTableFacts[]): Map<string, WriteTableFacts> {
  return new Map(tables.map(facts => [tableKey(facts.schema, facts.table), facts]));
}

const todos = table({
  table: "todos",
  columns: [
    column({ name: "id", attnum: 1, type: "uuid", cast: "uuid", notNull: true, default: "gen_random_uuid()" }),
    column({ name: "title", attnum: 2, type: "text", cast: "text", notNull: true }),
    column({ name: "note", attnum: 3, type: "text", cast: "text" }),
    column({ name: "created_at", attnum: 4, type: "timestamptz", cast: "timestamp with time zone", notNull: true, default: "now()" }),
    column({ name: "parts", attnum: 5, type: "integer", cast: "integer", notNull: true }),
    column({ name: "total", attnum: 6, type: "integer", cast: "integer", generated: "s", notNull: true }),
    column({ name: "seq", attnum: 7, type: "bigint", cast: "bigint", identity: "a", notNull: true }),
  ],
});

describe("write planner: row identity", () => {
  it("uses a composite primary key in catalog order", () => {
    const events = table({
      table: "events",
      key: { kind: "primary", columns: ["tenant", "id"] },
      columns: [
        column({ name: "id", attnum: 1, type: "uuid", cast: "uuid", notNull: true }),
        column({ name: "tenant", attnum: 2, type: "text", cast: "text", notNull: true }),
        column({ name: "note", attnum: 3, type: "text", cast: "text" }),
      ],
    });
    const plan = planBatch(
      [{ op: "update", schema: "public", table: "events", key: { tenant: "acme", id: "u1" }, set: { note: "x" }, original: { note: null } }],
      catalogsOf([events]),
    );
    expect(plan.ok).toBe(true);
    if (!plan.ok) return;
    expect(plan.statements[0]?.sql).toBe(
      'UPDATE "public"."events" SET "note" = $1::text WHERE "tenant" = $2::text AND "id" = $3::uuid AND "note" IS NOT DISTINCT FROM $4::text',
    );
    expect(plan.statements[0]?.values).toEqual(["x", "acme", "u1", null]);
  });

  it("falls back to an eligible unique key and refuses a table with none", () => {
    const tags = table({
      table: "tags",
      key: { kind: "unique", columns: ["code"] },
      columns: [column({ name: "code", attnum: 1, notNull: true }), column({ name: "label", attnum: 2 })],
    });
    const plan = planBatch([{ op: "delete", schema: "public", table: "tags", key: { code: "t1" } }], catalogsOf([tags]));
    expect(plan.ok).toBe(true);
    if (plan.ok) expect(plan.statements[0]?.sql).toBe('DELETE FROM "public"."tags" WHERE "code" = $1::text');

    const bare = table({ table: "bare", key: null, columns: [column({ name: "note" })] });
    const refused = planBatch([{ op: "insert", schema: "public", table: "bare", values: { note: "x" } }], catalogsOf([bare]));
    expect(refused.ok).toBe(false);
    if (!refused.ok) expect(refused.problem.reason).toBe("no-row-identity");
  });

  it("refuses a key set that is not exactly the catalog's identity", () => {
    const plan = planBatch([{ op: "delete", schema: "public", table: "todos", key: { title: "x" } }], catalogsOf([todos]));
    expect(plan.ok).toBe(false);
    if (!plan.ok) expect(plan.problem).toMatchObject({ reason: "row-identity", intentIndex: 0, columns: ["id"] });
  });

  it("refuses relations that are not ordinary tables", () => {
    const view = table({ table: "v_todos", relkind: "v" });
    const plan = planBatch([{ op: "insert", schema: "public", table: "v_todos", values: { title: "x" } }], catalogsOf([view]));
    expect(plan.ok).toBe(false);
    if (!plan.ok) expect(plan.problem.reason).toBe("relkind");
  });
});

describe("write planner: insert", () => {
  it("omits default, identity and generated columns and returns the identity", () => {
    const plan = planBatch(
      [{ op: "insert", schema: "public", table: "todos", values: { title: "buy", parts: 2 } }],
      catalogsOf([todos]),
    );
    expect(plan.ok).toBe(true);
    if (!plan.ok) return;
    const statement = plan.statements[0];
    // Column order follows the catalog, never the object key order.
    expect(statement?.sql).toBe('INSERT INTO "public"."todos" ("title", "parts") VALUES ($1::text, $2::integer) RETURNING "id"');
    expect(statement?.values).toEqual(["buy", 2]);
    expect(statement?.returningColumns).toEqual(["id"]);
  });

  it("writes DEFAULT VALUES for a row that is all defaults", () => {
    const defaults = table({
      table: "stamps",
      key: { kind: "primary", columns: ["id"] },
      columns: [column({ name: "id", attnum: 1, type: "uuid", cast: "uuid", notNull: true, default: "gen_random_uuid()" })],
    });
    const plan = planBatch([{ op: "insert", schema: "public", table: "stamps", values: {} }], catalogsOf([defaults]));
    expect(plan.ok).toBe(true);
    if (plan.ok) expect(plan.statements[0]?.sql).toBe('INSERT INTO "public"."stamps" DEFAULT VALUES RETURNING "id"');
  });

  it("refuses identity-ALWAYS and generated columns, but allows BY DEFAULT identity", () => {
    for (const values of [{ seq: "1", title: "x", parts: 1 }, { total: 4, title: "x", parts: 1 }]) {
      const plan = planBatch([{ op: "insert", schema: "public", table: "todos", values }], catalogsOf([todos]));
      expect(plan.ok).toBe(false);
      if (!plan.ok) expect(plan.problem.reason).toBe("generated-column");
    }
    const byDefault = table({
      table: "codes",
      key: { kind: "primary", columns: ["id"] },
      columns: [
        column({ name: "id", attnum: 1, type: "bigint", cast: "bigint", notNull: true, identity: "d" }),
        column({ name: "label", attnum: 2, notNull: true }),
      ],
    });
    const allowed = planBatch([{ op: "insert", schema: "public", table: "codes", values: { id: "7", label: "seven" } }], catalogsOf([byDefault]));
    expect(allowed.ok).toBe(true);
  });

  it("refuses rows missing a required column, and names them", () => {
    const plan = planBatch([{ op: "insert", schema: "public", table: "todos", values: { parts: 2 } }], catalogsOf([todos]));
    expect(plan.ok).toBe(false);
    if (!plan.ok) expect(plan.problem).toMatchObject({ reason: "missing-fields", columns: ["title"], intentIndex: 0 });
  });

  it("refuses an explicit null for a NOT NULL column", () => {
    const plan = planBatch(
      [{ op: "insert", schema: "public", table: "todos", values: { title: null, parts: 1 } }],
      catalogsOf([todos]),
    );
    expect(plan.ok).toBe(false);
    if (!plan.ok) expect(plan.problem).toMatchObject({ reason: "null-not-allowed", columns: ["title"] });
  });
});

describe("write planner: update and delete", () => {
  it("requires a pre-edit value for every edited column", () => {
    const plan = planBatch(
      [{ op: "update", schema: "public", table: "todos", key: { id: "u1" }, set: { title: "new" }, original: {} }],
      catalogsOf([todos]),
    );
    expect(plan.ok).toBe(false);
    if (!plan.ok) expect(plan.problem).toMatchObject({ reason: "guard-missing", columns: ["title"] });
  });

  it("guards every edited column and deletes by identity alone", () => {
    const plan = planBatch(
      [
        { op: "delete", schema: "public", table: "todos", key: { id: "u2" } },
        { op: "update", schema: "public", table: "todos", key: { id: "u1" }, set: { title: "a", note: "b" }, original: { title: "x", note: null } },
      ],
      catalogsOf([todos]),
    );
    expect(plan.ok).toBe(true);
    if (!plan.ok) return;
    // UPDATE runs before DELETE regardless of request order (ticket 10 Q5).
    expect(plan.statements.map(statement => statement.op)).toEqual(["update", "delete"]);
    expect(plan.statements[0]?.sql).toContain('"title" IS NOT DISTINCT FROM $4::text');
    expect(plan.statements[0]?.sql).toContain('"note" IS NOT DISTINCT FROM $5::text');
    expect(plan.statements[0]?.values).toEqual(["a", "b", "u1", "x", null]);
    expect(plan.statements[1]?.sql).toBe('DELETE FROM "public"."todos" WHERE "id" = $1::uuid');
    expect(plan.statements.map(statement => statement.intentIndex)).toEqual([1, 0]);
  });

  it("refuses two intents on the same row identity", () => {
    const duplicateUpdate = planBatch(
      [
        { op: "update", schema: "public", table: "todos", key: { id: "u1" }, set: { title: "a" }, original: { title: "x" } },
        { op: "update", schema: "public", table: "todos", key: { id: "u1" }, set: { note: "b" }, original: { note: "y" } },
      ],
      catalogsOf([todos]),
    );
    expect(duplicateUpdate.ok).toBe(false);
    if (!duplicateUpdate.ok) expect(duplicateUpdate.problem.reason).toBe("duplicate-row");

    const updateThenDelete = planBatch(
      [
        { op: "update", schema: "public", table: "todos", key: { id: "u1" }, set: { title: "a" }, original: { title: "x" } },
        { op: "delete", schema: "public", table: "todos", key: { id: "u1" } },
      ],
      catalogsOf([todos]),
    );
    expect(updateThenDelete.ok).toBe(false);
    if (!updateThenDelete.ok) expect(updateThenDelete.problem.reason).toBe("duplicate-row");
  });
});

describe("write planner: cross-staged foreign keys", () => {
  const parents = table({
    table: "folders",
    key: { kind: "primary", columns: ["id"] },
    columns: [column({ name: "id", attnum: 1, type: "uuid", cast: "uuid", notNull: true, default: "gen_random_uuid()" })],
  });
  const children = table({
    table: "files",
    key: { kind: "primary", columns: ["id"] },
    columns: [
      column({ name: "id", attnum: 1, type: "uuid", cast: "uuid", notNull: true, default: "gen_random_uuid()" }),
      column({ name: "folder_id", attnum: 2, type: "uuid", cast: "uuid" }),
    ],
    foreignKeys: [{ name: "files_folder_fk", columns: ["folder_id"], refSchema: "public", refTable: "folders", refColumns: ["id"] }],
  });

  it("refuses a staged row that points at another staged row", () => {
    const plan = planBatch(
      [
        { op: "insert", schema: "public", table: "folders", values: { id: "f1" } },
        { op: "insert", schema: "public", table: "files", values: { folder_id: "f1" } },
      ],
      catalogsOf([parents, children]),
    );
    expect(plan.ok).toBe(false);
    if (!plan.ok) expect(plan.problem).toMatchObject({ reason: "cross-staged-fk", intentIndex: 1, columns: ["folder_id"] });
  });

  it("allows a reference to an existing row", () => {
    const plan = planBatch([{ op: "insert", schema: "public", table: "files", values: { folder_id: "existing" } }], catalogsOf([parents, children]));
    expect(plan.ok).toBe(true);
  });
});

describe("write planner: value encoding", () => {
  it("casts by catalog type and encodes each family", () => {
    const cases: Array<{ readonly column: WriteColumnFacts; readonly input: unknown; readonly output: unknown }> = [
      { column: column({ name: "j", kind: "json", type: "jsonb", cast: "jsonb" }), input: { a: 1 }, output: '{"a":1}' },
      { column: column({ name: "v", kind: "vector", type: "vector(4)", cast: "vector" }), input: [1, 2, 3, 4], output: "[1,2,3,4]" },
      { column: column({ name: "a", kind: "array", type: "text[]", cast: "text[]" }), input: ["x", 'y"z'], output: '{"x","y\\"z"}' },
      { column: column({ name: "b", kind: "bytea", type: "bytea", cast: "bytea" }), input: "\\x00ff", output: "\\x00ff" },
      { column: column({ name: "n", kind: "number", type: "bigint", cast: "bigint" }), input: "9007199254740993", output: "9007199254740993" },
      { column: column({ name: "t", kind: "scalar", type: "timestamptz", cast: "timestamp with time zone" }), input: "2026-01-01T00:00:00Z", output: "2026-01-01T00:00:00Z" },
    ];
    for (const { column: facts, input, output } of cases) {
      expect(encodeValue(input, facts)).toEqual({ ok: true, value: output });
    }
  });

  it("refuses shapes the column cannot take", () => {
    expect(encodeValue({ a: 1 }, column({ name: "n", kind: "number" })).ok).toBe(false);
    expect(encodeValue("x", column({ name: "b", kind: "bool" })).ok).toBe(false);
    expect(encodeValue("x", column({ name: "v", kind: "vector" })).ok).toBe(true);
    expect(encodeValue(7, column({ name: "a", kind: "array" })).ok).toBe(false);
  });

  it("reports the offending intent for a value-shape problem", () => {
    const plan = planBatch(
      [{ op: "update", schema: "public", table: "todos", key: { id: "u1" }, set: { title: { nested: true } }, original: { title: "x" } }],
      catalogsOf([todos]),
    );
    expect(plan.ok).toBe(false);
    if (!plan.ok) expect(plan.problem).toMatchObject({ reason: "value-shape", columns: ["title"] });
  });
});

describe("closed-union parser", () => {
  const base = { entryId: "e", sessionId: "s", executionId: "x1" };

  it("accepts the three members and keeps no SQL field", () => {
    const parsed = readWriteRequest({
      ...base,
      intents: [
        { op: "insert", schema: "public", table: "t", values: { a: 1 } },
        { op: "update", schema: "public", table: "t", key: { id: 1 }, set: { a: 2 }, original: { a: 1 } },
        { op: "delete", schema: "public", table: "t", key: { id: 1 } },
      ],
    });
    expect(typeof parsed).not.toBe("string");
    if (typeof parsed === "string") return;
    expect(parsed.intents).toHaveLength(3);
    expect(JSON.stringify(parsed)).not.toContain("DELETE FROM");
  });

  it("refuses an op outside the union and a missing intent body", () => {
    expect(readWriteRequest({ ...base, intents: [{ op: "sql", sql: "delete from t" }] })).toContain("op must be");
    expect(readWriteRequest({ ...base, intents: [] })).toContain("non-empty");
    expect(readWriteRequest({ ...base, intents: [{ op: "update", schema: "s", table: "t", key: {}, set: {} }] })).toContain("original");
    expect(readWriteRequest({ entryId: "e", intents: [] })).toContain("sessionId");
    expect(readWriteRequest({ ...base, intents: [{ op: "insert", schema: "s", table: "t", values: 7 }] })).toContain("values");
  });

  it("keeps the batch text free of values", () => {
    const plan = planBatch([{ op: "insert", schema: "public", table: "todos", values: { title: "secret", parts: 2 } }], catalogsOf([todos]));
    expect(plan.ok).toBe(true);
    if (!plan.ok) return;
    const text = batchText(plan.statements);
    expect(text).toContain("$1::text");
    expect(text).not.toContain("secret");
  });
});

describe("history loadability", () => {
  it("never loads a write batch, whatever its parameterized flag says", () => {
    expect(isHistoryLoadable({ source: "data-write", parameterized: true })).toBe(false);
    expect(isHistoryLoadable({ source: "data-write", parameterized: false })).toBe(false);
    expect(isHistoryLoadable({ source: "repl", parameterized: false })).toBe(true);
    expect(isHistoryLoadable({ source: "data-read" })).toBe(true);
    expect(isHistoryLoadable({ source: "editor", parameterized: true })).toBe(false);
  });
});
