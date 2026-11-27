/**
 * The result serialisation contract, host side.
 *
 * Ticket 03 pinned the shape and ticket 11 pinned the wire fields; this module
 * is where a PostgreSQL value becomes that shape. Two rules drive every branch:
 *
 * - **Precision is never traded for convenience.** `bigint` and `numeric` cross
 *   the wire as strings; a JavaScript number would silently round past
 *   `Number.MAX_SAFE_INTEGER`, and `JSON.stringify` throws on BigInt outright.
 * - **Time keeps the instant, not the local spelling.** `timestamptz` is
 *   normalised to ISO 8601 UTC so the browser can render it in its own zone
 *   once, and `timestamp` (no zone) is passed through exactly as PostgreSQL
 *   printed it, because re-reading it as a local Date would shift it by the
 *   host's offset.
 *
 * A value too large for the inline wire becomes a `$trunc` envelope (ticket 11,
 * the 07 prototype's shape): the cell shows a head and the true size, and the
 * full value stays on the host for `POST cell`. Text is measured in characters,
 * everything else in UTF-8 bytes — the 07 corpus has both a 100 K-character text
 * cell and a 2.4 MB jsonb cell, and the two truncations are honestly different.
 *
 * The three OIDs that need the raw text are intercepted per connection rather
 * than through `pg.types.setTypeParser`, which is process-global: a second
 * plugin using pg in the same host process must not inherit this package's
 * parsing choices.
 */
import type { CellTruncation } from "../shared.ts";
import { TRUNC_HEAD_CHARS } from "../shared.ts";

/** OID of `timestamp with time zone`. */
const TIMESTAMPTZ_OID = 1184;

/** OID of `timestamp without time zone`. */
const TIMESTAMP_OID = 1114;

/** OID of `bytea`. */
const BYTEA_OID = 17;

/**
 * OIDs whose parser returns the server's own text.
 *
 * `timestamp` and `bytea` are handed through unchanged; `timestamptz` is
 * normalised in {@link timestamptzToIsoUtc}. The raw text is what carries the
 * microseconds and the original offset, both of which the Date parser drops.
 */
const RAW_TEXT_OIDS = new Set([TIMESTAMPTZ_OID, TIMESTAMP_OID, BYTEA_OID]);

/** The parser face the driver's `types` option expects. */
export interface TypeParserFace {
  getTypeParser(oid: number, format?: string): (value: unknown) => unknown;
}

/** The default parser source (the driver's own `types` export). */
export interface TypeParserSourceFace {
  getTypeParser(oid: number, format?: string): (value: unknown) => unknown;
}

/**
 * Build a per-connection parser table.
 *
 * Everything not in {@link RAW_TEXT_OIDS} keeps the driver's default behaviour
 * (including `numeric`/`bigint` → string, which is already correct). Binary
 * format is left to the driver: this console only ever reads text results, and
 * pretending to handle binary would corrupt the values it did receive.
 * @param source - the driver's `types` export.
 * @returns the table to pass as the client's `types` option.
 */
export function createTypeParserTable(source: TypeParserSourceFace): TypeParserFace {
  return {
    getTypeParser(oid: number, format?: string) {
      if ((format === undefined || format === "text") && RAW_TEXT_OIDS.has(oid)) {
        return (value: unknown): unknown => value;
      }
      return source.getTypeParser(oid, format);
    },
  };
}

/**
 * Convert a PostgreSQL `timestamptz` text value to ISO 8601 UTC.
 *
 * PostgreSQL prints `2026-11-27 08:20:35.123456+08` under the ISO DateStyle.
 * `Date.parse` would accept the first three fraction digits and drop the rest,
 * so the seconds are converted with `Date.UTC` and the fractional digits are
 * re-attached by string surgery.
 *
 * A value that does not look like that shape is returned unchanged: a wrong
 * instant is worse than an unparsed string the reader can see.
 * @param text - the server's text output.
 * @returns the ISO 8601 UTC representation, or the input when unrecognised.
 */
export function timestamptzToIsoUtc(text: string): string {
  const match = /^(\d{4,})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})(\.\d+)?([+-])(\d{2})(?::?(\d{2}))?(?::?(\d{2}))?$/u.exec(
    text.trim(),
  );
  if (match === null) return text;
  const [, year, month, day, hour, minute, second, fraction, sign, offsetHour, offsetMinute, offsetSecond] = match;
  const offsetMs =
    (Number(offsetHour ?? "0") * 3600 + Number(offsetMinute ?? "0") * 60 + Number(offsetSecond ?? "0")) * 1000 * (sign === "-" ? -1 : 1);
  const utcMs = Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second)) - offsetMs;
  const iso = new Date(utcMs).toISOString();
  if (fraction === undefined) return iso;
  const digits = fraction.slice(1);
  const filled = digits.length >= 3 ? digits.slice(0, 6) : digits.padEnd(3, "0");
  return iso.replace(/\.\d{3}Z$/u, `.${filled}Z`);
}

/**
 * Parse a pgvector text literal into a number array.
 *
 * `[1,2,3]` is what the extension prints; anything else (a future format, a
 * sparse vector's `{1:2}/4` spelling) is passed through as text rather than
 * guessed at.
 * @param text - the column's text value.
 * @returns the numbers, or the input when it is not a plain vector literal.
 */
export function parseVectorText(text: string): readonly number[] | string {
  const trimmed = text.trim();
  if (!trimmed.startsWith("[") || !trimmed.endsWith("]")) return text;
  const body = trimmed.slice(1, -1).trim();
  if (body === "") return [];
  const parts = body.split(",");
  const numbers: number[] = [];
  for (const part of parts) {
    const value = Number(part.trim());
    if (!Number.isFinite(value)) return text;
    numbers.push(value);
  }
  return numbers;
}

/**
 * The bare PostgreSQL type name, stripped of schema and typmod.
 * @param typeName - a wire type name such as `pg_catalog.int4` or `numeric(12,2)`.
 * @returns the bare name.
 */
export function bareTypeName(typeName: string): string {
  return typeName.toLowerCase().replace(/^[a-z_]+\./u, "").replace(/\(.*\)$/u, "").trim();
}

/**
 * Convert one cell value according to its column type.
 *
 * Only the raw-text types need work: everything else arrives from the driver in
 * its final JSON shape (numbers, booleans, objects for jsonb, arrays for arrays).
 * @param value - the value the driver produced.
 * @param typeName - the column's wire type name.
 * @returns the value to put on the wire.
 */
export function serializeCell(value: unknown, typeName: string): unknown {
  if (typeof value !== "string") return value;
  const base = bareTypeName(typeName);
  if (base === "timestamptz") return timestamptzToIsoUtc(value);
  if (base === "vector" || base === "halfvec" || base === "sparsevec") return parseVectorText(value);
  // bytea keeps the server's `\x…` spelling; timestamp keeps its local wall
  // clock; bigint/numeric keep every digit as text.
  return value;
}

/** A full value that did not fit inline, with what `POST cell` needs to serve it. */
export interface TruncatedCell {
  /** What the wire carries in place of the value. */
  readonly wire: { readonly $trunc: CellTruncation };
  /** The full value, kept on the host for `POST cell`. */
  readonly full: unknown;
  /** Bytes the full value costs while retained (not the display size). */
  readonly retainBytes: number;
}

/** UTF-8 byte length without allocating a Buffer for small strings. */
function utf8Bytes(text: string): number {
  return Buffer.byteLength(text, "utf8");
}

/**
 * Truncate one cell that is too large for the inline wire.
 *
 * Text keeps a character count (`full`) because that is the unit the reader
 * typed; jsonb and bytea keep a byte count because their text spelling is not
 * what the reader sees. `head` is a literal prefix of the display text, so a
 * client can show it without inventing anything.
 * @param value - the serialised cell value.
 * @param typeName - the column's wire type name.
 * @param limitBytes - largest value that stays inline.
 * @param headChars - how many characters of the display text the preview keeps.
 * @returns the truncation, or undefined when the value fits.
 */
export function truncateCell(value: unknown, typeName: string, limitBytes: number, headChars = TRUNC_HEAD_CHARS): TruncatedCell | undefined {
  if (limitBytes <= 0) return undefined;
  const head = (text: string): string => (text.length > headChars ? text.slice(0, headChars) : text);
  if (typeof value === "string") {
    const base = bareTypeName(typeName);
    if (base === "bytea" && value.startsWith("\\x")) {
      // The server's hex spelling costs two characters per byte; the reported
      // size is the decoded byte count, the retained size is the hex string
      // the host would keep.
      const bytes = Math.max(0, (value.length - 2) / 2);
      if (bytes <= limitBytes) return undefined;
      const truncation: CellTruncation = { kind: "bytes", full: bytes, head: head(value) };
      return { wire: { $trunc: truncation }, full: value, retainBytes: value.length };
    }
    const bytes = utf8Bytes(value);
    if (bytes <= limitBytes) return undefined;
    const truncation: CellTruncation = { kind: "text", full: value.length, head: head(value) };
    return { wire: { $trunc: truncation }, full: value, retainBytes: bytes };
  }
  if (value === null || typeof value !== "object") return undefined;
  let text: string;
  try {
    text = JSON.stringify(value);
  } catch {
    // A value JSON cannot represent (a cyclic object cannot come out of the
    // driver, but a future parser might) is left alone rather than guessed at.
    return undefined;
  }
  if (typeof text !== "string") return undefined;
  const bytes = utf8Bytes(text);
  if (bytes <= limitBytes) return undefined;
  const truncation: CellTruncation = { kind: "bytes", full: bytes, head: head(text) };
  return { wire: { $trunc: truncation }, full: value, retainBytes: bytes };
}

/**
 * The retention sink `toResultSet` reports truncated cells to.
 *
 * `truncatedCells` is mutable and counts every cell replaced by an envelope in
 * this page; `retain` is called for each of them so the engine can decide
 * whether the full value fits its retention budget.
 */
export interface TruncationSink {
  readonly cellByteLimit: number;
  readonly headChars?: number;
  truncatedCells: number;
  retain?: (row: number, column: number, value: unknown, retainBytes: number) => void;
}

/** The field facts one column descriptor needs, as the driver reports them. */
export interface FieldFace {
  readonly name: string;
  readonly dataTypeID: number;
  readonly tableID?: number;
  readonly columnID?: number;
  readonly type?: { readonly name?: string };
}

/**
 * OIDs this console must name even when the driver's table is unavailable.
 *
 * These are `pg_catalog` builtins with stable OIDs (the same set `pg-types`
 * generates its table from); the driver's own table is preferred at runtime and
 * this one is the fallback, so a fake driver in a test still gets readable
 * names for the types the serialisation contract cares about.
 */
const FALLBACK_TYPE_NAMES: ReadonlyArray<readonly [number, string]> = [
  [16, "bool"],
  [17, "bytea"],
  [18, "char"],
  [19, "name"],
  [20, "int8"],
  [21, "int2"],
  [23, "int4"],
  [25, "text"],
  [26, "oid"],
  [114, "json"],
  [700, "float4"],
  [701, "float8"],
  [1043, "varchar"],
  [1082, "date"],
  [1083, "time"],
  [1114, "timestamp"],
  [1184, "timestamptz"],
  [1186, "interval"],
  [1266, "timetz"],
  [1700, "numeric"],
  [2950, "uuid"],
  [3802, "jsonb"],
];

/** The driver's builtin table, as `pg-types` exports it: UPPER name → OID. */
export type BuiltinTypes = Readonly<Record<string, number>>;

/**
 * Build the OID → display-name table.
 *
 * `pg-types`' table is keyed by upper-case name, so the reverse map is built
 * once here. A name is lower-cased (`INT8` → `int8`) because that is the
 * spelling PostgreSQL itself prints and the one the renderer classifies on.
 * @param builtins - the driver's table, when it is available.
 * @returns the OID → name map.
 */
export function createTypeNames(builtins?: BuiltinTypes): ReadonlyMap<number, string> {
  const names = new Map<number, string>(FALLBACK_TYPE_NAMES);
  if (builtins === undefined) return names;
  for (const [name, oid] of Object.entries(builtins)) {
    if (typeof oid === "number") names.set(oid, name.toLowerCase());
  }
  return names;
}

/**
 * Resolve a column's display type name.
 *
 * The driver's field definitions carry an OID but no name (the name lives in
 * the parser table), so the table does the work. Extension and user types are
 * not in the driver's table; the pool learns their OIDs from `pg_type` on the
 * first connection of an entry and merges them in, which is what lets the
 * serialiser parse a `vector` and lets the grid classify it. A typmod-qualified
 * display name (`vector(1024)`) still comes from the catalog's `format_type` on
 * the client; the wire name stays the bare type.
 * @param field - the driver's field definition.
 * @param names - the OID → name table.
 * @returns the display name.
 */
export function typeNameOf(field: FieldFace, names: ReadonlyMap<number, string>): string {
  const fromTable = names.get(field.dataTypeID);
  if (fromTable !== undefined) return fromTable;
  const fromDriver = field.type?.name;
  return typeof fromDriver === "string" && fromDriver !== "" ? fromDriver : `oid:${String(field.dataTypeID)}`;
}
