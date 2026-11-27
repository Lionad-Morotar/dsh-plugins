/**
 * The row model, as data.
 *
 * These assertions are the contract the following slices build on: the REPL and
 * the data grid will hand this module column descriptors and rows, and the
 * renderer will read the tree it produces. So the tests pin the things a
 * refactor could silently change — the shape of a NULL, the bracket rows, the
 * positional cell identity that keeps duplicate column names apart — rather than
 * the implementation that happens to produce them.
 */
import { describe, expect, it } from "vitest";

import {
  buildItem,
  buildResult,
  classifyScalar,
  collectExpanded,
  ItemType,
  isContainer,
  toggleExpanded,
  truncationOf,
  visibleRows,
  type ContainerItem,
  type ResultColumn,
} from "../src/client/inspector/items.ts";

const COLUMNS: readonly ResultColumn[] = [
  { name: "id", dataType: "int4" },
  { name: "label", dataType: "text" },
  { name: "meta", dataType: "jsonb" },
];

describe("classifyScalar", () => {
  it("maps the PostgreSQL names the console meets to their rendering kind", () => {
    expect(classifyScalar("int4", 1)).toBe("number");
    expect(classifyScalar("int8", "9007199254740993")).toBe("bigint");
    expect(classifyScalar("numeric(12,2)", "12.50")).toBe("numeric");
    expect(classifyScalar("bool", true)).toBe("boolean");
    expect(classifyScalar("text", "alpha")).toBe("string");
    expect(classifyScalar("timestamptz", "2026-11-27T00:00:00Z")).toBe("temporal");
    expect(classifyScalar("bytea", "\\xdead")).toBe("bytes");
    expect(classifyScalar("vector(1024)", "[1,2]")).toBe("vector");
  });

  it("strips a schema qualifier and a typmod before comparing", () => {
    expect(classifyScalar("pg_catalog.int8", "1")).toBe("bigint");
    expect(classifyScalar("public.vector(1024)", "[1,2]")).toBe("vector");
  });

  it("reports NULL before looking at the type", () => {
    expect(classifyScalar("int4", null)).toBe("null");
    expect(classifyScalar("jsonb", null)).toBe("null");
  });

  it("falls back to the neutral kind for a type it has never seen", () => {
    expect(classifyScalar("tsvector", "a:1")).toBe("unknown");
  });
});

describe("buildItem", () => {
  const base = { id: ".0", parent: null, depth: 0, dataType: "jsonb" };

  it("draws NULL as a scalar rather than an empty object", () => {
    const item = buildItem(base, null, false);
    expect(item.type).toBe(ItemType.Scalar);
    if (item.type !== ItemType.Scalar) throw new Error("unreachable");
    expect(item.valueKind).toBe("null");
  });

  it("builds an array container whose entries keep their order and commas", () => {
    const item = buildItem(base, ["a", "b"], false) as ContainerItem;
    expect(item.type).toBe(ItemType.Array);
    expect(item.open).toBe("[");
    expect(item.close).toBe("]");
    expect(item.entries.map(entry => entry.id)).toEqual([".0.0", ".0.1"]);
    expect(item.entries.map(entry => entry.comma)).toEqual([true, false]);
    expect(item.entries[0]?.depth).toBe(1);
  });

  it("builds an object container whose entries carry the field name as a label", () => {
    const item = buildItem(base, { owner: "lionad", pinned: true }, false) as ContainerItem;
    expect(item.type).toBe(ItemType.Object);
    expect(item.entries.map(entry => entry.label)).toEqual(["owner", "pinned"]);
  });

  it("keeps Dates and byte buffers as scalars", () => {
    const date = buildItem({ ...base, dataType: "timestamptz" }, new Date("2026-11-27T00:00:00Z"), false);
    expect(date.type).toBe(ItemType.Scalar);
    const bytes = buildItem({ ...base, dataType: "bytea" }, new Uint8Array([1, 2]), false);
    expect(bytes.type).toBe(ItemType.Scalar);
    if (bytes.type !== ItemType.Scalar) throw new Error("unreachable");
    expect(bytes.valueKind).toBe("bytes");
  });
});

describe("buildResult", () => {
  it("makes a root array of positional rows", () => {
    const root = buildResult(COLUMNS, [[1, "alpha", { ok: true }]]);
    expect(root.type).toBe(ItemType.Array);
    expect(root.entries).toHaveLength(1);
    const row = root.entries[0] as ContainerItem;
    expect(row.type).toBe(ItemType.Object);
    expect(row.entries.map(entry => entry.label)).toEqual(["id", "label", "meta"]);
    expect(row.entries.map(entry => entry.id)).toEqual([".0.0", ".0.1", ".0.2"]);
  });

  it("keeps two same-named columns as two cells", () => {
    // A JOIN of two tables both holding `id` must not collapse into one cell.
    const columns: readonly ResultColumn[] = [
      { name: "id", dataType: "int4" },
      { name: "id", dataType: "int8" },
    ];
    const root = buildResult(columns, [[1, "2"]]);
    const row = root.entries[0] as ContainerItem;
    expect(row.entries).toHaveLength(2);
    expect(row.entries[0]?.id).not.toBe(row.entries[1]?.id);
    expect(row.entries[0]?.dataType).toBe("int4");
    expect(row.entries[1]?.dataType).toBe("int8");
  });

  it("marks every row but the last with a trailing comma", () => {
    const root = buildResult([{ name: "id", dataType: "int4" }], [[1], [2], [3]]);
    expect(root.entries.map(entry => entry.comma)).toEqual([true, true, false]);
  });
});

describe("collectExpanded", () => {
  it("opens the root and the containers above the requested depth", () => {
    const root = buildResult(COLUMNS, [[1, "alpha", { ok: true }]]);
    // Depth 2 opens the root (0) and each row (1), leaving the jsonb (2) closed.
    const expanded = collectExpanded(root, 2);
    expect(expanded.has(".")).toBe(true);
    expect(expanded.has(".0")).toBe(true);
    expect(expanded.has(".0.2")).toBe(false);

    const deep = collectExpanded(root, 3);
    expect(deep.has(".0.2")).toBe(true);
  });

  it("opens nothing at depth 0", () => {
    const root = buildResult(COLUMNS, [[1, "alpha", null]]);
    expect(collectExpanded(root, 0).size).toBe(0);
  });
});

describe("visibleRows", () => {
  const root = buildResult(COLUMNS, [[1, "alpha", { ok: true }]]);

  it("shows a collapsed container as its opening row only", () => {
    const rows = visibleRows(root, new Set());
    expect(rows).toHaveLength(1);
    expect(rows[0]?.id).toBe(".");
    expect(rows[0]?.type).toBe(ItemType.Array);
  });

  it("interleaves children and the closing bracket when expanded", () => {
    const rows = visibleRows(root, collectExpanded(root, 2));
    expect(rows.map(row => row.id)).toEqual([".", ".0", ".0.0", ".0.1", ".0.2", ".0#close", ".#close"]);
    // The closing row borrows the container's depth and comma, and carries the
    // closing bracket as its text.
    const rowClose = rows.find(row => row.id === ".0#close");
    expect(rowClose?.type).toBe(ItemType.Other);
    if (rowClose?.type !== ItemType.Other) throw new Error("unreachable");
    expect(rowClose.text).toBe("}");
    expect(rowClose.depth).toBe(1);
  });

  it("drops the subtree of a collapsed container and restores it when reopened", () => {
    const open = collectExpanded(root, 2);
    const collapsed = toggleExpanded(open, ".0");
    expect(visibleRows(root, collapsed).map(row => row.id)).toEqual([".", ".0", ".#close"]);
    const reopened = toggleExpanded(collapsed, ".0");
    expect(visibleRows(root, reopened)).toHaveLength(visibleRows(root, open).length);
  });
});

describe("toggleExpanded", () => {
  it("returns a new set instead of mutating the input", () => {
    const before = new Set(["."]);
    const after = toggleExpanded(before, ".0");
    expect(before.has(".0")).toBe(false);
    expect(after.has(".0")).toBe(true);
    expect(after).not.toBe(before);
  });
});

describe("isContainer", () => {
  it("recognises the two container types and nothing else", () => {
    const object = buildItem({ id: ".", parent: null, depth: 0, dataType: "jsonb" }, { a: 1 }, false);
    const scalar = buildItem({ id: ".", parent: null, depth: 0, dataType: "jsonb" }, 1, false);
    expect(isContainer(object)).toBe(true);
    expect(isContainer(scalar)).toBe(false);
  });
});

describe("truncation", () => {
  it("reads the wire's $trunc envelope and draws it as one scalar row, not a tree", () => {
    const envelope = { $trunc: { kind: "text" as const, full: 100_000, head: "abc" } };
    expect(truncationOf(envelope)).toEqual({ kind: "text", full: 100_000, head: "abc" });
    expect(truncationOf("complete")).toBeUndefined();
    expect(truncationOf({ $trunc: { kind: "other", full: 1, head: "" } })).toBeUndefined();
    const item = buildItem({ id: ".", parent: null, depth: 2, dataType: "text" }, envelope, false);
    expect(item.type).toBe(ItemType.Scalar);
    if (item.type !== ItemType.Scalar) throw new Error("unreachable");
    expect(item.valueKind).toBe("truncated");
    expect(item.truncation?.full).toBe(100_000);
  });
});
