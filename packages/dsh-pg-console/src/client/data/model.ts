/**
 * The data grid's pure model: what a cell is, and how it reads.
 *
 * The grid is driven by the result's column descriptors, never by object keys.
 * PostgreSQL happily returns two columns called `id` from a join, and a plain
 * object would keep only the last one; the descriptor at the same index is the
 * only thing that can say what a value is (ticket 11's positional rows).
 *
 * Type classification is keyed on the PostgreSQL type name, not on the
 * JavaScript shape. A `jsonb` column may hold an object, an array *or* a
 * string scalar (the reference corpus has all three), and a bytea value is a
 * string that must never be mistaken for text. The one exception is a value
 * the driver has already parsed into an object with no type information —
 * that can only be JSON, so it takes the JSON viewer.
 *
 * Truncation envelopes (`{$trunc}`) are not values: they carry a preview and a
 * true size, and the host still holds the whole value. The viewer of a
 * truncated cell is decided by its column, and "load full value" replaces the
 * envelope with the real one.
 */
import type { CellTruncation, ColumnDescriptor, SchemaColumnWire, SchemaEnumWire, SchemaTreeWire } from "../../shared.ts";

/** The six viewers the registry ships (ticket 07). */
export type ViewerId = "text" | "hex" | "json" | "vector" | "array" | "time";

/** What a cell renderer needs to know about its column. */
export interface ColumnMeta {
  readonly name: string;
  /** The driver's display name (`int4`, `oid:12345`). */
  readonly typeName: string;
  /** `format_type`'s spelling (`vector(1024)`, `text[]`, `chat_role`) when the catalog knows it. */
  readonly formatType?: string;
  /** Labels of an enum type, when this column is one. */
  readonly enumLabels?: readonly string[];
}

/** A `$trunc` envelope on the wire. */
export interface TruncationEnvelope {
  readonly $trunc: CellTruncation;
}

/** Whether a wire value is a truncation envelope. */
export function isTruncationEnvelope(value: unknown): value is TruncationEnvelope {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const envelope = (value as { $trunc?: unknown }).$trunc;
  return typeof envelope === "object" && envelope !== null;
}

/** The bare type name: no schema prefix, no typmod. */
export function bareType(typeName: string): string {
  return typeName
    .toLowerCase()
    .replace(/^[a-z_][a-z0-9_$]*\./u, "")
    .replace(/\(.*\)$/u, "")
    .trim();
}

const TIME_TYPES = new Set(["date", "time", "timetz", "timestamp", "timestamptz", "interval"]);

/** Whether a bare type name is a PostgreSQL array type (`text[]`). */
export function isArrayType(typeName: string): boolean {
  return typeName.endsWith("[]");
}

/** Whether a bare type name is one of pgvector's vector types. */
export function isVectorType(typeName: string): boolean {
  return typeName === "vector" || typeName === "halfvec" || typeName === "sparsevec";
}

/**
 * Classify one value into the viewer that owns it.
 * @param value - the wire value (envelope or real).
 * @param column - the column facts.
 * @returns the viewer id.
 */
export function classifyCell(value: unknown, column: ColumnMeta): ViewerId {
  const bare = bareType(column.formatType ?? column.typeName);
  if (bare === "bytea") return "hex";
  if (isVectorType(bare)) return "vector";
  if (isArrayType(bare)) return "array";
  if (TIME_TYPES.has(bare)) return "time";
  if (bare === "json" || bare === "jsonb") return "json";
  if (isTruncationEnvelope(value)) {
    // The envelope's `kind` is a preview unit, not the viewer: a truncated
    // jsonb arrives as bytes but is still a JSON document.
    return "text";
  }
  if (column.enumLabels !== undefined) return "text";
  if (typeof value === "object" && value !== null) return "json";
  return "text";
}

/** Bytes represented by a PostgreSQL `\x…` bytea spelling. */
export function byteaLength(hex: string): number {
  const body = hex.startsWith("\\x") ? hex.slice(2) : hex;
  return Math.floor(body.length / 2);
}

/** The first `bytes` of a bytea value, still in its `\x…` spelling. */
export function byteaPrefix(hex: string, bytes = 8): string {
  const body = hex.startsWith("\\x") ? hex.slice(2) : hex;
  const prefix = body.slice(0, bytes * 2);
  return `\\x${prefix}${body.length > prefix.length ? "…" : ""}`;
}

/** A human byte size (`4.5 MB`, `29.3 KB`, `12 B`). */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${String(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** A vector's dimension count and a short head for the grid. */
export function vectorSummary(value: readonly unknown[]): { readonly dims: number; readonly head: string } {
  const numbers = value.filter((item): item is number => typeof item === "number");
  const head = numbers
    .slice(0, 3)
    .map(item => (Number.isInteger(item) ? String(item) : item.toFixed(6).replace(/0+$/u, "").replace(/\.$/u, "")))
    .join(", ");
  return { dims: numbers.length, head };
}

/** Quote one element of a PostgreSQL array literal. */
function arrayElement(value: unknown): string {
  if (value === null || value === undefined) return "NULL";
  const text = typeof value === "string" ? value : String(value);
  if (text === "" || /[{},"\\\s]/u.test(text) || /^null$/iu.test(text)) {
    return `"${text.replace(/\\/gu, "\\\\").replace(/"/gu, '\\"')}"`;
  }
  return text;
}

/**
 * Spell a JavaScript array the way PostgreSQL prints it.
 *
 * The wire carries text[] as a JSON array (the driver parses the server's
 * literal), which loses the literal the reader would see in psql. The detail
 * drawer shows both so the two can be compared; this function is the only
 * place that reconstruction happens.
 * @param values - the parsed array.
 * @returns the `{…}` literal.
 */
export function pgArrayLiteral(values: readonly unknown[]): string {
  return `{${values.map(arrayElement).join(",")}}`;
}

/** A short single-line preview of arbitrary text. */
export function textPreview(value: unknown, limit = 120): string {
  if (value === null || value === undefined) return "NULL";
  const text = typeof value === "string" ? value : String(value);
  const oneLine = text.replace(/\s+/gu, " ").trim();
  return oneLine.length > limit ? `${oneLine.slice(0, limit)}…` : oneLine;
}

/** The JSON kind of a value, for the tree's labels and the typeof dispatch. */
export function jsonKind(value: unknown): "object" | "array" | "string" | "number" | "boolean" | "null" {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value === "object" ? "object" : typeof value === "string" ? "string" : typeof value === "number" ? "number" : "boolean";
}

/** A label for one value in the tree (`{…} 12 keys`, `[…] 3 items`, `"text"`). */
export function jsonPreview(value: unknown): string {
  const kind = jsonKind(value);
  if (kind === "object") {
    const keys = Object.keys(value as Record<string, unknown>);
    return `{…} ${String(keys.length)} ${keys.length === 1 ? "key" : "keys"}`;
  }
  if (kind === "array") return `[…] ${String((value as unknown[]).length)} items`;
  if (kind === "string") {
    const text = value as string;
    return JSON.stringify(text.length > 40 ? `${text.slice(0, 40)}…` : text);
  }
  if (kind === "null") return "null";
  return String(value);
}

/**
 * Render a UTC instant in the browser's own time zone.
 *
 * The server normalises timestamptz to ISO 8601 UTC (ticket 03), so the grid
 * is the layer that localises it. A string that is not a parseable instant is
 * returned unchanged rather than guessed at.
 * @param value - the ISO UTC string.
 * @returns the local `YYYY-MM-DD HH:mm:ss` spelling.
 */
export function formatLocalTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const pad = (part: number): string => String(part).padStart(2, "0");
  return `${String(date.getFullYear())}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

/** A cell's grid summary: the text plus an optional badge. */
export interface CellSummary {
  readonly text: string;
  readonly badge?: string;
  readonly mono?: boolean;
}

/** The viewer's own summary of one value (without the truncation badge). */
export function summarize(viewer: ViewerId, value: unknown, column: ColumnMeta): CellSummary {
  switch (viewer) {
    case "hex": {
      if (typeof value !== "string") return { text: textPreview(value), mono: true };
      return { text: byteaPrefix(value), badge: formatBytes(byteaLength(value)), mono: true };
    }
    case "vector": {
      if (!Array.isArray(value)) return { text: textPreview(value), mono: true };
      const summary = vectorSummary(value);
      return { text: `[${summary.head}${summary.dims > 3 ? ", …" : ""}]`, badge: `${String(summary.dims)} dims`, mono: true };
    }
    case "array": {
      if (!Array.isArray(value)) return { text: textPreview(value), mono: true };
      const head = value.slice(0, 3).map(item => (item === null ? "NULL" : String(item)));
      return { text: `[${head.join(", ")}${value.length > 3 ? ", …" : ""}]`, badge: `${String(value.length)} items`, mono: true };
    }
    case "time": {
      if (typeof value !== "string") return { text: textPreview(value) };
      return { text: formatLocalTime(value), badge: bareType(column.formatType ?? column.typeName) };
    }
    case "json": {
      const kind = jsonKind(value);
      if (kind === "object") {
        const keys = Object.keys(value as Record<string, unknown>);
        return { text: `{ ${keys.slice(0, 3).join(", ")}${keys.length > 3 ? ", …" : ""} }`, badge: `${String(keys.length)} keys`, mono: true };
      }
      if (kind === "array") {
        return { text: `[${String((value as unknown[]).length)} items]`, badge: "jsonb", mono: true };
      }
      // A jsonb string scalar is text, not a document (ticket 07's typeof rule).
      return { text: textPreview(value), badge: "jsonb string" };
    }
    case "text":
    default: {
      if (column.enumLabels !== undefined && typeof value === "string") {
        return { text: value, badge: bareType(column.formatType ?? column.typeName) };
      }
      return { text: textPreview(value) };
    }
  }
}

/** The summary of a wire cell, including the truncation envelope's own badge. */
export function summarizeCell(value: unknown, column: ColumnMeta): CellSummary & { readonly viewer: ViewerId } {
  const viewer = classifyCell(value, column);
  if (isTruncationEnvelope(value)) {
    const truncation = value.$trunc;
    return {
      viewer,
      text: textPreview(truncation.head, 160),
      badge: truncation.kind === "text" ? `${String(truncation.full)} chars` : formatBytes(truncation.full),
    };
  }
  return { ...summarize(viewer, value, column), viewer };
}

/** Group the catalog's enum labels by type name. */
export function enumLabelsByName(enums: readonly SchemaEnumWire[]): ReadonlyMap<string, readonly string[]> {
  const byName = new Map<string, string[]>();
  for (const label of enums) {
    const list = byName.get(label.name) ?? [];
    list.push(label.label);
    byName.set(label.name, list);
  }
  return byName;
}

/** The catalog columns of one table, keyed by name (unique inside a table). */
export function tableColumns(tree: SchemaTreeWire, schema: string, table: string): ReadonlyMap<string, SchemaColumnWire> {
  const map = new Map<string, SchemaColumnWire>();
  for (const column of tree.columns) {
    if (column.schema !== schema || column.table !== table) continue;
    map.set(column.name, column);
  }
  return map;
}

/**
 * Resolve one result column's metadata.
 *
 * The result descriptor is the identity (its `typeName` is what the driver
 * knows); the catalog adds `format_type` (which keeps `vector(1024)` and
 * `text[]`) and the enum labels. A column name that is not in the catalog is
 * left with the descriptor alone — a computed column is not an error.
 * @param descriptor - the result's column descriptor.
 * @param catalog - the table's columns, by name.
 * @param enums - enum labels by type name.
 * @returns the metadata the viewers classify on.
 */
export function columnMeta(
  descriptor: ColumnDescriptor,
  catalog: ReadonlyMap<string, SchemaColumnWire>,
  enums: ReadonlyMap<string, readonly string[]>,
): ColumnMeta {
  const fromCatalog = catalog.get(descriptor.name);
  const formatType = fromCatalog?.type;
  const typeName = formatType ?? descriptor.typeName;
  const bare = bareType(typeName);
  const labels = enums.get(bare);
  return {
    name: descriptor.name,
    typeName: descriptor.typeName,
    ...(formatType === undefined ? {} : { formatType }),
    ...(labels === undefined ? {} : { enumLabels: labels }),
  };
}

/** Quote one identifier for the generated `SELECT *` statement. */
export function quoteIdent(name: string): string {
  return `"${name.replace(/"/gu, '""')}"`;
}

/** The statement the grid runs for one table. */
export function selectAllSql(schema: string, table: string): string {
  return `SELECT * FROM ${quoteIdent(schema)}.${quoteIdent(table)}`;
}
