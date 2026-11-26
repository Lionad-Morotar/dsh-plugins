/**
 * The sample result the first slice's panel renders.
 *
 * It is deliberately a mixed bag rather than a pretty one: every scalar kind
 * the renderer classifies (text, numbers, bigint, numeric, boolean, NULL,
 * bytea), a nested JSON value and an array. If the row primitive can draw this
 * faithfully it can draw a query result; the following slices replace the data
 * source, not the renderer.
 *
 * Kept in `src/` rather than `test/` because the standalone preview page and the
 * tests both consume it, and a fixture that drifts from the preview would make
 * the screenshot evidence a lie.
 */
import { buildResult, type ContainerItem, type ResultColumn } from "./inspector/items.ts";

export const DEMO_COLUMNS: readonly ResultColumn[] = [
  { name: "id", dataType: "int4" },
  { name: "name", dataType: "text" },
  { name: "active", dataType: "bool" },
  { name: "score", dataType: "numeric" },
  { name: "total", dataType: "int8" },
  { name: "tags", dataType: "text[]" },
  { name: "meta", dataType: "jsonb" },
  { name: "payload", dataType: "bytea" },
];

/** Rows in column order; the renderer keys cells by position, not name. */
export const DEMO_ROWS: readonly (readonly unknown[])[] = [
  [1, "alpha", true, "12.50", "9007199254740993", ["pg", "console"], { owner: "lionad", pinned: true }, new Uint8Array([0xde, 0xad, 0xbe, 0xef])],
  [2, "beta", false, null, "0", [], { owner: null, notes: ["first", "second"] }, new Uint8Array()],
  [3, "gamma", true, "-0.001", "42", ["nested", ["a", "b"]], null, null],
];

/**
 * Build the demo result tree.
 * @returns the root row the panel hands to the renderer.
 */
export function demoResult(): ContainerItem {
  return buildResult(DEMO_COLUMNS, DEMO_ROWS);
}
