/**
 * The data grid's pure decisions: what a value is, and how it reads.
 *
 * Ticket 07's viewer registry is worth nothing if the classification is wrong:
 * a bytea drawn as text, a jsonb string forced into a tree, or a text[] shown
 * as a JSON array without its PostgreSQL literal are all "renders, but lies".
 * These cases pin the type-keyed dispatch and the exact summaries the grid
 * prints.
 */
import { describe, expect, it } from "vitest";

import {
  bareType,
  byteaLength,
  byteaPrefix,
  classifyCell,
  columnMeta,
  formatBytes,
  formatLocalTime,
  isTruncationEnvelope,
  jsonKind,
  pgArrayLiteral,
  selectAllSql,
  summarizeCell,
  tableColumns,
  vectorSummary,
  type ColumnMeta,
} from "../src/client/data/model.ts";
import { registeredViewerIds } from "../src/client/data/viewers.tsx";

const text: ColumnMeta = { name: "c", typeName: "text" };
const bytea: ColumnMeta = { name: "update", typeName: "bytea" };
const jsonb: ColumnMeta = { name: "payload", typeName: "jsonb" };
const vector: ColumnMeta = { name: "embedding", typeName: "vector", formatType: "vector(1024)" };
const textArray: ColumnMeta = { name: "origins", typeName: "_text", formatType: "text[]" };
const stamp: ColumnMeta = { name: "created_at", typeName: "timestamptz", formatType: "timestamptz" };
const role: ColumnMeta = { name: "role", typeName: "chat_role", formatType: "chat_role", enumLabels: ["user", "assistant"] };

describe("type classification", () => {
  it("keys on the PostgreSQL type, not the JavaScript shape", () => {
    expect(classifyCell("\\x0000", bytea)).toBe("hex");
    expect(classifyCell([1, 2, 3], vector)).toBe("vector");
    expect(classifyCell(["a", "b"], textArray)).toBe("array");
    expect(classifyCell("2026-11-10T18:27:03Z", stamp)).toBe("time");
    expect(classifyCell({ a: 1 }, jsonb)).toBe("json");
    expect(classifyCell([1, 2], jsonb)).toBe("json");
    expect(classifyCell("a string in jsonb", jsonb)).toBe("json");
    expect(classifyCell("plain", text)).toBe("text");
  });

  it("decides a truncated cell by its column, not by the envelope's unit", () => {
    const envelope = { $trunc: { kind: "bytes" as const, full: 2_434_429, head: "{" } };
    expect(classifyCell(envelope, jsonb)).toBe("json");
    expect(classifyCell(envelope, text)).toBe("text");
    expect(classifyCell(envelope, bytea)).toBe("hex");
  });

  it("strips schema and typmod but keeps array brackets", () => {
    expect(bareType("pg_catalog.int4")).toBe("int4");
    expect(bareType("vector(1024)")).toBe("vector");
    expect(bareType("text[]")).toBe("text[]");
    expect(bareType("public.chat_role")).toBe("chat_role");
  });

  it("registers exactly the six viewers the slice ships", () => {
    expect(registeredViewerIds().sort()).toEqual(["array", "hex", "json", "text", "time", "vector"]);
  });
});

describe("summaries", () => {
  it("shows a bytea prefix and its true size", () => {
    expect(byteaLength("\\x0000abcd")).toBe(4);
    expect(byteaPrefix("\\x0000abcd")).toBe("\\x0000abcd");
    expect(byteaPrefix(`\\x${"00".repeat(16)}`)).toBe(`\\x${"00".repeat(8)}…`);
    const summary = summarizeCell("\\x0000abcd", bytea);
    expect(summary.viewer).toBe("hex");
    expect(summary.text).toBe("\\x0000abcd");
    expect(summary.badge).toBe("4 B");
    expect(formatBytes(4_499_923)).toBe("4.3 MB");
  });

  it("summarises a vector by dimension and a short head", () => {
    const values = Array.from({ length: 1024 }, (_, index) => index / 10);
    const summary = vectorSummary(values);
    expect(summary.dims).toBe(1024);
    const cell = summarizeCell(values, vector);
    expect(cell.viewer).toBe("vector");
    expect(cell.badge).toBe("1024 dims");
    expect(cell.text.startsWith("[0, 0.1, 0.2")).toBe(true);
  });

  it("summarises a text[] as an array and keeps the count", () => {
    const cell = summarizeCell(["http://127.0.0.1:3000"], textArray);
    expect(cell.viewer).toBe("array");
    expect(cell.text).toBe("[http://127.0.0.1:3000]");
    expect(cell.badge).toBe("1 items");
  });

  it("dispatches a jsonb string scalar to the text face", () => {
    const cell = summarizeCell("a markdown prompt", jsonb);
    expect(cell.viewer).toBe("json");
    expect(cell.text).toBe("a markdown prompt");
  });

  it("reports a truncation envelope with its true size, not the preview's", () => {
    const cell = summarizeCell({ $trunc: { kind: "text", full: 100_000, head: "first line\nsecond" } }, text);
    expect(cell.text).toBe("first line second");
    expect(cell.badge).toBe("100000 chars");
    expect(isTruncationEnvelope({ $trunc: { kind: "text", full: 1, head: "" } })).toBe(true);
    expect(isTruncationEnvelope({ head: "" })).toBe(false);
  });

  it("renders an enum label as the label, with the type as its badge", () => {
    const cell = summarizeCell("assistant", role);
    expect(cell.text).toBe("assistant");
    expect(cell.badge).toBe("chat_role");
  });
});

describe("array literals", () => {
  it("reconstructs the PostgreSQL spelling of a text[]", () => {
    expect(pgArrayLiteral(["http://127.0.0.1:3000"])).toBe("{http://127.0.0.1:3000}");
    expect(pgArrayLiteral(["https://shushi.86links.cn/auth/callback"])).toBe("{https://shushi.86links.cn/auth/callback}");
  });

  it("quotes only the elements that need it", () => {
    expect(pgArrayLiteral(["a,b", "", "NULL", "x\\y", 'q"z', null])).toBe('{"a,b","","NULL","x\\\\y","q\\"z",NULL}');
  });
});

describe("time", () => {
  it("keeps an unparseable string rather than inventing an instant", () => {
    expect(formatLocalTime("not a time")).toBe("not a time");
  });

  it("localises an ISO UTC instant", () => {
    const local = formatLocalTime("2026-11-10T18:27:03.722Z");
    expect(local).not.toBe("2026-11-10T18:27:03.722Z");
    expect(local).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/u);
  });
});

describe("catalog resolution", () => {
  const tree = {
    tables: [{ schema: "public", name: "chat_messages", kind: "r" as const, comment: null }],
    columns: [
      { schema: "public", table: "chat_messages", name: "role", type: "chat_role", notNull: true, default: null, identity: "" as const, generated: "" as const, comment: null },
      { schema: "public", table: "chat_messages", name: "payload", type: "jsonb", notNull: false, default: null, identity: "" as const, generated: "" as const, comment: null },
    ],
    constraints: [],
    indexes: [],
    functions: [],
    enums: [
      { schema: "public", name: "chat_role", label: "user", ord: 1 },
      { schema: "public", name: "chat_role", label: "assistant", ord: 2 },
    ],
    sequences: [],
    triggers: [],
    types: [],
  };

  it("takes format_type and enum labels from the catalog", () => {
    const columns = tableColumns(tree, "public", "chat_messages");
    const enums = new Map([["chat_role", ["user", "assistant"]]]);
    const meta = columnMeta({ name: "role", oid: 9999, typeName: "oid:9999" }, columns, enums);
    expect(meta.formatType).toBe("chat_role");
    expect(meta.enumLabels).toEqual(["user", "assistant"]);
    const payload = columnMeta({ name: "payload", oid: 3802, typeName: "jsonb" }, columns, enums);
    expect(payload.formatType).toBe("jsonb");
    expect(payload.enumLabels).toBeUndefined();
  });

  it("leaves a computed column with only what the descriptor knows", () => {
    const meta = columnMeta({ name: "count", oid: 20, typeName: "int8" }, new Map(), new Map());
    expect(meta).toEqual({ name: "count", typeName: "int8" });
  });

  it("quotes identifiers in the generated SELECT", () => {
    expect(selectAllSql("public", "agents")).toBe('SELECT * FROM "public"."agents"');
    expect(selectAllSql("weird schema", 'a"b')).toBe('SELECT * FROM "weird schema"."a""b"');
  });
});

describe("json kinds", () => {
  it("names every branch the tree draws", () => {
    expect(jsonKind(null)).toBe("null");
    expect(jsonKind([])).toBe("array");
    expect(jsonKind({})).toBe("object");
    expect(jsonKind("x")).toBe("string");
    expect(jsonKind(1)).toBe("number");
    expect(jsonKind(true)).toBe("boolean");
  });
});
