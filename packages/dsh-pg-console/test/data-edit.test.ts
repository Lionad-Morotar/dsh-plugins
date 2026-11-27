/**
 * The staging model behind the data grid's write path.
 *
 * These are the judgements the review panel shows before anything reaches a
 * connection: required fields, value shapes, cross-staged foreign keys, the
 * delete-suppresses-edit rule and the INSERT → UPDATE → DELETE order. The
 * component suite drives the same model through the UI.
 */
import { describe, expect, it } from "vitest";

import type { ColumnDescriptor, WriteCatalogColumnWire } from "../src/shared.ts";
import {
  EMPTY_STAGING,
  buildPlanView,
  editableColumns,
  formatForInput,
  parseEditedValue,
  previewStatement,
  stagedCount,
  withCellEdit,
  withDraft,
  withDraftValue,
  withRowDeleted,
  type Staging,
  type TableCatalogFacts,
} from "../src/client/data/edit.ts";

function column(overrides: Partial<WriteCatalogColumnWire> & { readonly name: string }): WriteCatalogColumnWire {
  return {
    attnum: 1,
    type: "text",
    cast: "text",
    notNull: false,
    default: null,
    identity: "",
    generated: "",
    ...overrides,
  };
}

const columns: readonly WriteCatalogColumnWire[] = [
  column({ name: "id", attnum: 1, type: "uuid", cast: "uuid", notNull: true, default: "gen_random_uuid()" }),
  column({ name: "title", attnum: 2, notNull: true }),
  column({ name: "qty", attnum: 3, type: "integer", cast: "integer", notNull: true, default: "0" }),
  column({ name: "done", attnum: 4, type: "bool", cast: "boolean" }),
  column({ name: "tags", attnum: 5, type: "text[]", cast: "text[]" }),
  column({ name: "payload", attnum: 6, type: "jsonb", cast: "jsonb" }),
  column({ name: "seq", attnum: 7, type: "bigint", cast: "bigint", notNull: true, identity: "a" }),
  column({ name: "total", attnum: 8, type: "integer", cast: "integer", generated: "s", notNull: true }),
];

const catalog: TableCatalogFacts = { key: { kind: "primary", columns: ["id"] }, columns, foreignKeys: [] };

const descriptors: readonly ColumnDescriptor[] = columns.slice(0, 6).map((item, index) => ({
  name: item.name,
  oid: 25,
  typeName: item.type,
  tableOid: 1,
  columnAttnum: index + 1,
}));

const rows = [
  ["u1", "first", 3, true, ["a"], { nested: 1 }],
  ["u2", "second", 4, false, [], null],
] as const;

function staging(overrides: Partial<Staging> = {}): Staging {
  return { ...EMPTY_STAGING, ...overrides };
}

describe("staging model: drafts", () => {
  it("builds an insert intent with parsed values and omits defaults", () => {
    let state = withDraft(staging(), "draft-1");
    state = withDraftValue(state, "draft-1", "title", "buy milk");
    state = withDraftValue(state, "draft-1", "qty", "3");
    state = withDraftValue(state, "draft-1", "done", "true");
    state = withDraftValue(state, "draft-1", "tags", '["x","y"]');
    state = withDraftValue(state, "draft-1", "payload", '{"a":1}');
    const plan = buildPlanView({ schema: "public", table: "todos", catalog, descriptors, rows, staging: state });
    expect(plan.blocked).toBe(false);
    expect(plan.intents).toHaveLength(1);
    expect(plan.intents[0]).toMatchObject({
      op: "insert",
      schema: "public",
      table: "todos",
      values: { title: "buy milk", qty: "3", done: true, tags: ["x", "y"], payload: { a: 1 } },
    });
    expect(plan.previews[0]?.statement).toBe(
      'INSERT INTO "public"."todos" ("title", "qty", "done", "tags", "payload") VALUES ($1::text, $2::integer, $3::boolean, $4::text[], $5::jsonb) RETURNING "id"',
    );
  });

  it("blocks a draft missing a required column and names it", () => {
    let state = withDraft(staging(), "draft-1");
    state = withDraftValue(state, "draft-1", "qty", "1");
    const plan = buildPlanView({ schema: "public", table: "todos", catalog, descriptors, rows, staging: state });
    expect(plan.blocked).toBe(true);
    expect(plan.previews[0]).toMatchObject({ missingFields: ["title"], statement: undefined });
    expect(plan.previews[0]?.problems[0]).toContain("必填字段缺失");
  });

  it("blocks a draft whose value does not parse", () => {
    let state = withDraft(staging(), "draft-1");
    state = withDraftValue(state, "draft-1", "title", "x");
    state = withDraftValue(state, "draft-1", "done", "yes");
    const plan = buildPlanView({ schema: "public", table: "todos", catalog, descriptors, rows, staging: state });
    expect(plan.blocked).toBe(true);
    expect(plan.previews[0]?.invalidFields).toEqual(["done"]);
  });

  it("refuses a draft that references another drafted row", () => {
    const selfRef: TableCatalogFacts = {
      ...catalog,
      foreignKeys: [{ name: "parent", columns: ["title"], refSchema: "public", refTable: "todos", refColumns: ["id"] }],
    };
    let state = withDraft(staging(), "draft-1");
    state = withDraftValue(state, "draft-1", "title", "parent");
    state = withDraftValue(state, "draft-1", "id", "u9");
    state = withDraft(state, "draft-2");
    // The second draft's FK column is `title` pointing at the first draft's id.
    state = withDraftValue(state, "draft-2", "title", "u9");
    state = withDraftValue(state, "draft-2", "qty", "1");
    const plan = buildPlanView({ schema: "public", table: "todos", catalog: selfRef, descriptors, rows, staging: state });
    expect(plan.blocked).toBe(true);
    expect(plan.previews.some(preview => preview.crossStagedFk === true)).toBe(true);
  });
});

describe("staging model: row edits", () => {
  it("builds an update with the key from the row and the original values", () => {
    let state = withCellEdit(staging(), 0, "title", "renamed");
    state = withCellEdit(state, 0, "qty", "9");
    const plan = buildPlanView({ schema: "public", table: "todos", catalog, descriptors, rows, staging: state });
    expect(plan.blocked).toBe(false);
    expect(plan.intents[0]).toEqual({
      op: "update",
      schema: "public",
      table: "todos",
      key: { id: "u1" },
      set: { title: "renamed", qty: "9" },
      original: { title: "first", qty: 3 },
    });
    expect(plan.previews[0]?.statement).toContain('"title" IS NOT DISTINCT FROM $4::text');
  });

  it("stages an explicit NULL cell and refuses it on a NOT NULL column", () => {
    const nullable = withCellEdit(staging(), 0, "done", null);
    const ok = buildPlanView({ schema: "public", table: "todos", catalog, descriptors, rows, staging: nullable });
    expect(ok.intents[0]).toMatchObject({ set: { done: null }, original: { done: true } });

    const notNull = withCellEdit(staging(), 0, "title", null);
    const blocked = buildPlanView({ schema: "public", table: "todos", catalog, descriptors, rows, staging: notNull });
    expect(blocked.blocked).toBe(true);
    expect(blocked.previews[0]?.invalidFields).toEqual(["title"]);
  });

  it("treats a deleted row as a DELETE and drops its staged edits", () => {
    let state = withCellEdit(staging(), 1, "title", "edited then deleted");
    state = withRowDeleted(state, 1);
    const plan = buildPlanView({ schema: "public", table: "todos", catalog, descriptors, rows, staging: state });
    expect(plan.intents).toEqual([{ op: "delete", schema: "public", table: "todos", key: { id: "u2" } }]);
    // The staged counter must not claim an edit the batch will never run.
    expect(stagedCount(state)).toBe(1);
  });

  it("orders INSERT → UPDATE → DELETE", () => {
    let state = withCellEdit(staging(), 0, "title", "edited");
    state = withRowDeleted(state, 1);
    state = withDraft(state, "draft-1");
    state = withDraftValue(state, "draft-1", "title", "new");
    const plan = buildPlanView({ schema: "public", table: "todos", catalog, descriptors, rows, staging: state });
    expect(plan.intents.map(intent => intent.op)).toEqual(["insert", "update", "delete"]);
    expect(plan.previews.map(preview => preview.intentIndex)).toEqual([0, 1, 2]);
  });
});

describe("value parsing and formatting", () => {
  it("formats wire values for the edit input", () => {
    expect(formatForInput(null, column({ name: "x" }))).toBe("");
    expect(formatForInput({ a: 1 }, column({ name: "x", type: "jsonb" }))).toBe('{"a":1}');
    expect(formatForInput(["a"], column({ name: "x", type: "text[]" }))).toBe('["a"]');
    expect(formatForInput(3, column({ name: "x", type: "integer" }))).toBe("3");
  });

  it("parses every family and refuses the obvious mismatches", () => {
    expect(parseEditedValue("12", column({ name: "n", type: "integer" }))).toEqual({ ok: true, value: "12" });
    expect(parseEditedValue("1.5", column({ name: "n", type: "numeric" }))).toEqual({ ok: true, value: "1.5" });
    expect(parseEditedValue("abc", column({ name: "n", type: "integer" })).ok).toBe(false);
    expect(parseEditedValue("true", column({ name: "b", type: "bool" }))).toEqual({ ok: true, value: true });
    expect(parseEditedValue("[1,2]", column({ name: "v", type: "vector(2)" }))).toEqual({ ok: true, value: [1, 2] });
    expect(parseEditedValue("\\x00ff", column({ name: "b", type: "bytea" }))).toEqual({ ok: true, value: "\\x00ff" });
    expect(parseEditedValue("calm", column({ name: "e", type: "mood", enumLabels: ["calm", "busy"] })).ok).toBe(true);
    expect(parseEditedValue("angry", column({ name: "e", type: "mood", enumLabels: ["calm", "busy"] })).ok).toBe(false);
    expect(parseEditedValue("", column({ name: "t", type: "timestamptz" })).ok).toBe(false);
    // `format_type` spells timestamptz out; the empty-string rule must hold there too.
    expect(parseEditedValue("", column({ name: "t", type: "timestamp with time zone" })).ok).toBe(false);
    expect(parseEditedValue("2026-01-01 00:00:00+00", column({ name: "t", type: "timestamp with time zone" })).ok).toBe(true);
  });

  it("keeps values out of the preview text", () => {
    const plan = buildPlanView({
      schema: "public",
      table: "todos",
      catalog,
      descriptors,
      rows,
      staging: withCellEdit(staging(), 0, "title", "secret-value"),
    });
    expect(plan.previews[0]?.statement).toContain("$1::text");
    expect(plan.previews[0]?.statement).not.toContain("secret-value");
  });

  it("never offers generated or identity-ALWAYS columns for editing", () => {
    expect(editableColumns(columns).map(item => item.name)).not.toContain("seq");
    expect(editableColumns(columns).map(item => item.name)).not.toContain("total");
  });

  it("counts staged things and keeps the helpers immutable", () => {
    const base = staging();
    const next = withRowDeleted(withCellEdit(withDraft(base, "draft-1"), 0, "title", "x"), 1);
    expect(stagedCount(next)).toBe(3);
    expect(stagedCount(base)).toBe(0);
    expect(next).not.toBe(base);
  });

  it("previews a delete with the identity alone", () => {
    const plan = buildPlanView({
      schema: "public",
      table: "todos",
      catalog,
      descriptors,
      rows,
      staging: withRowDeleted(staging(), 0),
    });
    expect(plan.previews[0]?.statement).toBe('DELETE FROM "public"."todos" WHERE "id" = $1::uuid');
  });

  it("returns no intents for an empty staging", () => {
    const plan = buildPlanView({ schema: "public", table: "todos", catalog, descriptors, rows, staging: staging() });
    expect(plan.intents).toEqual([]);
    expect(plan.blocked).toBe(false);
    expect(previewStatement).toBeTypeOf("function");
  });
});
