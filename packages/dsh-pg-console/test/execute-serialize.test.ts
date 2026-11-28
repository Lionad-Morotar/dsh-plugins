/**
 * The serialisation contract (ticket 03 Q7 / ticket 11 wire section).
 *
 * These are the assertions that keep a "convenient" refactor from quietly
 * losing precision or shifting a timestamp: bigint and numeric stay strings,
 * timestamptz becomes ISO 8601 UTC with its microseconds intact, timestamp is
 * passed through verbatim, bytea keeps its hex spelling, and a vector becomes
 * an array of numbers.
 */
import { describe, expect, it } from "vitest";

import { bareTypeName, createTypeNames, createTypeParserTable, serializeCell, timestamptzToIsoUtc, typeNameOf } from "../src/host/serialize.ts";
import { toResultSet } from "../src/host/execute.ts";

describe("createTypeParserTable", () => {
  it("returns the server text for timestamptz, timestamp and bytea, and the driver's parser otherwise", () => {
    const asked: number[] = [];
    const table = createTypeParserTable({
      getTypeParser(oid) {
        asked.push(oid);
        return (value: unknown) => `default:${String(value)}`;
      },
    });
    const timestamptz = table.getTypeParser(1184, "text");
    const timestamp = table.getTypeParser(1114, "text");
    const bytea = table.getTypeParser(17, "text");
    expect(timestamptz("2026-11-27 08:20:35.123456+08")).toBe("2026-11-27 08:20:35.123456+08");
    expect(timestamp("2026-11-27 08:20:35")).toBe("2026-11-27 08:20:35");
    expect(bytea("\\x00ff")).toBe("\\x00ff");
    expect(asked).toEqual([]);
    // Everything else keeps the driver's default (numeric → string is default
    // and is exactly what this console wants).
    expect(table.getTypeParser(1700, "text")(12.5)).toBe("default:12.5");
    expect(asked).toEqual([1700]);
  });

  it("leaves binary format to the driver", () => {
    const table = createTypeParserTable({ getTypeParser: () => () => "binary-default" });
    expect(table.getTypeParser(1184, "binary")("x")).toBe("binary-default");
  });
});

describe("timestamptzToIsoUtc", () => {
  it("converts a positive offset to UTC, keeping microseconds", () => {
    expect(timestamptzToIsoUtc("2026-11-27 08:20:35.123456+08")).toBe("2026-11-27T00:20:35.123456Z");
  });

  it("converts a negative offset and a half-hour offset", () => {
    expect(timestamptzToIsoUtc("2026-11-27 08:20:35-05")).toBe("2026-11-27T13:20:35.000Z");
    expect(timestamptzToIsoUtc("2026-11-27 08:20:35+05:30")).toBe("2026-11-27T02:50:35.000Z");
  });

  it("crosses a date boundary and pads a short fraction to milliseconds", () => {
    expect(timestamptzToIsoUtc("2026-01-01 00:30:00.5+08")).toBe("2025-12-31T16:30:00.500Z");
  });

  it("returns an unrecognised spelling unchanged rather than guessing", () => {
    expect(timestamptzToIsoUtc("27/11/2026 08:20:35 GMT")).toBe("27/11/2026 08:20:35 GMT");
  });
});

describe("serializeCell", () => {
  it("keeps bigint and numeric digits as strings", () => {
    expect(serializeCell("9223372036854775807", "int8")).toBe("9223372036854775807");
    expect(serializeCell("12345678901234567890.123456789", "numeric")).toBe("12345678901234567890.123456789");
  });

  it("normalises timestamptz and passes timestamp through", () => {
    expect(serializeCell("2026-11-27 08:20:35.000001+08", "timestamptz")).toBe("2026-11-27T00:20:35.000001Z");
    expect(serializeCell("2026-11-27 08:20:35", "timestamp")).toBe("2026-11-27 08:20:35");
  });

  it("keeps the bytea hex spelling", () => {
    expect(serializeCell("\\xdeadbeef", "bytea")).toBe("\\xdeadbeef");
  });

  it("parses a vector literal into numbers and leaves other shapes as text", () => {
    expect(serializeCell("[1,2.5,-3]", "vector")).toEqual([1, 2.5, -3]);
    expect(serializeCell("[0.1,0.2]", "vector(3)")).toEqual([0.1, 0.2]);
    expect(serializeCell("{1:2}/4", "sparsevec")).toBe("{1:2}/4");
  });

  it("does not touch non-string values", () => {
    expect(serializeCell(42, "int4")).toBe(42);
    expect(serializeCell(true, "bool")).toBe(true);
    expect(serializeCell({ a: 1 }, "jsonb")).toEqual({ a: 1 });
    expect(serializeCell(null, "text")).toBeNull();
  });
});

describe("bareTypeName / typeNameOf", () => {
  it("folds schema qualification and typmod", () => {
    expect(bareTypeName("pg_catalog.int4")).toBe("int4");
    expect(bareTypeName("numeric(12,2)")).toBe("numeric");
  });

  it("names a column from the OID table and falls back to the OID", () => {
    const names = createTypeNames();
    expect(typeNameOf({ name: "a", dataTypeID: 23, type: { name: "int4" } }, names)).toBe("int4");
    expect(typeNameOf({ name: "at", dataTypeID: 1184 }, names)).toBe("timestamptz");
    expect(typeNameOf({ name: "v", dataTypeID: 999999 }, names)).toBe("oid:999999");
    // The driver's own table wins when present, so a future builtin still gets
    // its real name instead of an OID.
    expect(typeNameOf({ name: "x", dataTypeID: 4242 }, createTypeNames({ MYTYPE: 4242 }))).toBe("mytype");
  });
});

describe("toResultSet", () => {
  const fields = [
    { name: "id", dataTypeID: 23, tableID: 16384, columnID: 1, type: { name: "int4" } },
    { name: "ratio", dataTypeID: 1700, tableID: 16384, columnID: 2, type: { name: "numeric" } },
    { name: "at", dataTypeID: 1184, type: { name: "timestamptz" } },
    { name: "blob", dataTypeID: 17, type: { name: "bytea" } },
  ];

  it("keeps columns and rows in result order with matching lengths", () => {
    const result = toResultSet(
      { command: "SELECT", rowCount: 2, fields },
      [
        [1, "2.50", "2026-11-27 08:20:35+08", "\\x00"],
        [2, "3.75", "2026-11-27 09:00:00.25+08", "\\xff"],
      ],
      500,
      false,
    );
    expect(result.columns.map(column => column.name)).toEqual(["id", "ratio", "at", "blob"]);
    expect(result.rows).toHaveLength(2);
    for (const row of result.rows) expect(row).toHaveLength(result.columns.length);
    expect(result.columns[0]).toEqual({ name: "id", oid: 23, typeName: "int4", tableOid: 16384, columnAttnum: 1 });
    expect(result.rows[0]).toEqual([1, "2.50", "2026-11-27T00:20:35.000Z", "\\x00"]);
    expect(result.command).toBe("SELECT");
    expect(result.rowCount).toBe(2);
    expect(result.truncated).toBeUndefined();
  });

  it("keeps two same-named columns as two values (JOIN case)", () => {
    const result = toResultSet(
      {
        command: "SELECT",
        rowCount: 1,
        fields: [
          { name: "id", dataTypeID: 23, tableID: 1, columnID: 1, type: { name: "int4" } },
          { name: "id", dataTypeID: 23, tableID: 2, columnID: 1, type: { name: "int4" } },
        ],
      },
      [[7, 9]],
      500,
      false,
    );
    expect(result.columns.map(column => column.name)).toEqual(["id", "id"]);
    // Positional rows are the whole point: a record would have collapsed these.
    expect(result.rows[0]).toEqual([7, 9]);
  });

  it("marks a truncated page and keeps only the page", () => {
    const result = toResultSet({ command: "SELECT", rowCount: 10, fields }, [[1, "1", "2026-01-01 00:00:00+00", "\\x"]], 1, true);
    expect(result.rows).toHaveLength(1);
    expect(result.truncated).toEqual({ rows: true, cells: 0 });
  });

  it("reports a null rowCount for a statement that returns no row set", () => {
    const result = toResultSet({ command: "BEGIN", rowCount: null, fields: [] }, [], 500, false);
    expect(result.rowCount).toBeNull();
    expect(result.rows).toEqual([]);
  });
});
