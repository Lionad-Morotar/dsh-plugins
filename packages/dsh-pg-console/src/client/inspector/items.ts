/**
 * The row model behind the result renderer, extracted from the vendored
 * inspector and rewritten without MobX.
 *
 * What changed against the source primitive, and why:
 *
 * - **State is data, not a model.** The source kept a mutable `_items` array and
 *   spliced children in and out on expand/collapse. Here a container owns its
 *   children and visibility is derived: `visibleRows(root, expanded)` is a pure
 *   function of the tree and a set of expanded ids. Expanding cannot corrupt the
 *   tree, collapsing cannot lose rows, and the whole thing is testable without a
 *   React root or a store.
 * - **No codec layer.** The upstream source walked its own codec tree to learn a value's
 *   shape and type name. PostgreSQL hands the client column descriptors and
 *   values, so shape comes from the value itself and colour comes from the
 *   column's type name (`classifyScalar`).
 * - **Parent is an id, not an object reference.** The model stays serialisable,
 *   which keeps the tests plain data comparisons and leaves room for a future
 *   paged result without cycles.
 *
 * The vocabulary (open/close bracket rows, trailing commas, per-row depth) is
 * kept from the source so the vendored SCSS still describes it.
 */

/** What a row is. `Other` is the closing-bracket row, exactly as in the source. */
export enum ItemType {
  Object = "object",
  Array = "array",
  Scalar = "scalar",
  Other = "other",
}

/** How a scalar is drawn; derived from the column's PostgreSQL type name. */
export type ScalarKind =
  | "null"
  | "boolean"
  | "number"
  | "bigint"
  | "numeric"
  | "string"
  | "temporal"
  | "bytes"
  | "vector"
  | "truncated"
  | "unknown";

/** The wire's `$trunc` payload, repeated here so the renderer stays client-local. */
export interface CellTruncation {
  readonly kind: "text" | "bytes";
  readonly full: number;
  readonly head: string;
}

/**
 * Read a `$trunc` envelope out of a cell value.
 *
 * The gateway sends the envelope instead of a value too large for the inline
 * wire; the row must say "truncated" rather than draw the head as if it were
 * the whole value.
 * @param value - one cell value.
 * @returns the truncation facts, or undefined when the value is complete.
 */
export function truncationOf(value: unknown): CellTruncation | undefined {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return undefined;
  const envelope = (value as Record<string, unknown>)["$trunc"];
  if (typeof envelope !== "object" || envelope === null) return undefined;
  const kind = (envelope as { kind?: unknown }).kind;
  const full = (envelope as { full?: unknown }).full;
  const head = (envelope as { head?: unknown }).head;
  if ((kind !== "text" && kind !== "bytes") || typeof full !== "number" || typeof head !== "string") return undefined;
  return { kind, full, head };
}

/** Fields every row carries. */
export interface ItemBase {
  /** Stable identity: the path from the root, e.g. `.0.3`. */
  readonly id: string;
  /** Id of the row that contains this one, or null for the root. */
  readonly parent: string | null;
  /** Nesting level; the root is 0. */
  readonly depth: number;
  /** Field name shown before the value, when the row came from a named slot. */
  readonly label?: string;
  /** PostgreSQL type name driving the scalar colour. */
  readonly dataType: string;
  /** Whether a comma follows this row in its container. */
  readonly comma: boolean;
}

/** An object or array row; its children exist whether or not it is expanded. */
export interface ContainerItem extends ItemBase {
  readonly type: ItemType.Object | ItemType.Array;
  readonly entries: readonly Item[];
  readonly open: string;
  readonly close: string;
}

/** A leaf row. */
export interface ScalarItem extends ItemBase {
  readonly type: ItemType.Scalar;
  readonly value: unknown;
  readonly valueKind: ScalarKind;
  /** Present when the wire carried a `$trunc` envelope instead of the value. */
  readonly truncation?: CellTruncation;
}

/** The closing bracket, and any future non-value row. */
export interface OtherItem extends ItemBase {
  readonly type: ItemType.Other;
  readonly text: string;
}

/** Any row. */
export type Item = ContainerItem | ScalarItem | OtherItem;

/** A column descriptor as the wire carries it. */
export interface ResultColumn {
  readonly name: string;
  readonly dataType: string;
}

/**
 * Classify a scalar by its PostgreSQL type name.
 *
 * Type names arrive unqualified (`int4`) or schema-qualified (`pg_catalog.int4`)
 * and may carry a typmod (`numeric(12,2)`, `vector(1024)`), so the comparison is
 * on the bare name with aliases folded in. Everything unknown still renders; it
 * just takes the neutral colour rather than guessing a semantic one.
 * @param dataType - the column's PostgreSQL type name.
 * @param value - the value, used to recognise JSON handed over as a string.
 * @returns the rendering kind.
 */
export function classifyScalar(dataType: string, value: unknown): ScalarKind {
  if (value === null || value === undefined) return "null";
  const base = dataType.toLowerCase().replace(/^[a-z_]+\./u, "").replace(/\(.*\)$/u, "").trim();
  if (base === "bool" || base === "boolean") return "boolean";
  if (base === "bytea") return "bytes";
  if (base === "int8" || base === "bigint" || base === "bigserial") return "bigint";
  if (base === "numeric" || base === "decimal" || base === "money") return "numeric";
  if (
    base === "int2" ||
    base === "int4" ||
    base === "smallint" ||
    base === "integer" ||
    base === "serial" ||
    base === "float4" ||
    base === "float8" ||
    base === "real" ||
    base === "double precision"
  ) {
    return "number";
  }
  if (base === "date" || base === "time" || base === "timetz" || base === "timestamp" || base === "timestamptz" || base === "interval") {
    return "temporal";
  }
  if (base === "vector" || base === "halfvec" || base === "sparsevec") return "vector";
  if (base === "json" || base === "jsonb") return typeof value === "string" ? "string" : "unknown";
  if (base === "text" || base === "varchar" || base === "character varying" || base === "char" || base === "bpchar" || base === "name" || base === "uuid" || base === "citext") {
    return "string";
  }
  return "unknown";
}

/**
 * Build a row for one value.
 *
 * `null` is a scalar, not a container: the source drew it as `{}` and that is
 * the one place the console deliberately differs, because PostgreSQL's NULL is
 * a value and the grid must be able to tell it apart from an empty JSON object.
 *
 * @param base - identity, nesting and type facts decided by the caller.
 * @param value - the value to describe.
 * @param comma - whether a comma follows this row.
 * @returns the row.
 */
export function buildItem(
  base: { id: string; parent: string | null; depth: number; label?: string; dataType: string },
  value: unknown,
  comma: boolean,
): Item {
  const truncation = truncationOf(value);
  if (truncation !== undefined) {
    return { ...base, type: ItemType.Scalar, value, valueKind: "truncated", truncation, comma };
  }
  if (Array.isArray(value)) {
    return {
      ...base,
      type: ItemType.Array,
      entries: value.map((entry, index) =>
        buildItem(
          { id: `${base.id}.${String(index)}`, parent: base.id, depth: base.depth + 1, dataType: base.dataType },
          entry,
          index < value.length - 1,
        ),
      ),
      open: "[",
      close: "]",
      comma,
    };
  }
  // Dates and byte buffers are values even though `typeof` calls them objects;
  // letting them fall into the container branch would draw an empty `{}`.
  if (value instanceof Date) {
    return {
      ...base,
      type: ItemType.Scalar,
      value,
      valueKind: "temporal",
      comma,
    };
  }
  if (value instanceof Uint8Array) {
    return {
      ...base,
      type: ItemType.Scalar,
      value,
      valueKind: "bytes",
      comma,
    };
  }
  if (typeof value === "object" && value !== null) {
    const entries = Object.entries(value);
    return {
      ...base,
      type: ItemType.Object,
      entries: entries.map(([field, entry], index) =>
        buildItem(
          {
            id: `${base.id}.${String(index)}`,
            parent: base.id,
            depth: base.depth + 1,
            label: field,
            // Nested values inherit the container's type name; only the leaf
            // colour depends on it, and a JSON object's leaves are JSON too.
            dataType: base.dataType,
          },
          entry,
          index < entries.length - 1,
        ),
      ),
      open: "{",
      close: "}",
      comma,
    };
  }
  return {
    ...base,
    type: ItemType.Scalar,
    value,
    valueKind: classifyScalar(base.dataType, value),
    comma,
  };
}

/**
 * Build the row tree for a result set: a root array whose entries are one
 * object per row, whose entries are cells labelled by column name.
 *
 * This is the shape the REPL and the data grid will share. Building it once per
 * result keeps expansion state addressable by a stable path (`.<row>.<column>`)
 * instead of by array position.
 *
 * Rows are positional arrays, not records: a JOIN can produce two columns with
 * the same name, and a record would silently keep only the last one. Cells are
 * built from the column descriptor at the same index, so duplicate names stay
 * two distinct rows that happen to share a label.
 *
 * @param columns - column descriptors, in result order.
 * @param rows - row values, in the same order as the columns.
 * @returns the root array row.
 */
export function buildResult(columns: readonly ResultColumn[], rows: readonly (readonly unknown[])[]): ContainerItem {
  return {
    id: ".",
    parent: null,
    depth: 0,
    dataType: "record[]",
    comma: false,
    type: ItemType.Array,
    open: "[",
    close: "]",
    entries: rows.map((row, index) => ({
      id: `.${String(index)}`,
      parent: ".",
      depth: 1,
      label: `#${String(index + 1)}`,
      dataType: "record",
      comma: index < rows.length - 1,
      type: ItemType.Object,
      open: "{",
      close: "}",
      entries: columns.map((column, columnIndex) =>
        buildItem(
          {
            id: `.${String(index)}.${String(columnIndex)}`,
            parent: `.${String(index)}`,
            depth: 2,
            label: column.name,
            dataType: column.dataType,
          },
          row[columnIndex],
          columnIndex < columns.length - 1,
        ),
      ),
    })),
  };
}

/**
 * The set of ids expanded when a result is first shown: the root and every
 * container above `depth`.
 * @param root - the row tree.
 * @param depth - how many levels to open; 0 shows only the root row.
 * @returns the initial expanded ids.
 */
export function collectExpanded(root: Item, depth: number): Set<string> {
  const expanded = new Set<string>();
  const visit = (item: Item): void => {
    if (item.type !== ItemType.Object && item.type !== ItemType.Array) return;
    if (item.depth >= depth) return;
    expanded.add(item.id);
    for (const entry of item.entries) visit(entry);
  };
  visit(root);
  return expanded;
}

/**
 * Toggle one row's expansion without mutating the input set.
 * @param expanded - current ids.
 * @param id - the row to toggle.
 * @returns a new set.
 */
export function toggleExpanded(expanded: ReadonlySet<string>, id: string): Set<string> {
  const next = new Set(expanded);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

/** The closing-bracket row of a container. */
export function closingRow(item: ContainerItem): OtherItem {
  return {
    id: `${item.id}#close`,
    parent: item.parent,
    depth: item.depth,
    dataType: item.dataType,
    comma: item.comma,
    type: ItemType.Other,
    text: item.close,
  };
}

/**
 * Flatten the tree into the rows a reader can see, in display order.
 *
 * A collapsed container contributes one row (its opening line); an expanded one
 * contributes its opening row, its visible children, then its closing row. This
 * is the whole of "expand/collapse" — there is no second copy of the tree to
 * keep in sync.
 *
 * @param root - the row tree.
 * @param expanded - ids whose children are visible.
 * @returns the visible rows, top to bottom.
 */
export function visibleRows(root: Item, expanded: ReadonlySet<string>): Item[] {
  const rows: Item[] = [];
  const visit = (item: Item): void => {
    rows.push(item);
    if (item.type !== ItemType.Object && item.type !== ItemType.Array) return;
    if (!expanded.has(item.id)) return;
    for (const entry of item.entries) visit(entry);
    rows.push(closingRow(item));
  };
  visit(root);
  return rows;
}

/** Whether a row can be expanded. */
export function isContainer(item: Item): item is ContainerItem {
  return item.type === ItemType.Object || item.type === ItemType.Array;
}
