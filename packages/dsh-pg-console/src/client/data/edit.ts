/**
 * The data grid's write staging: edits in, intents and review problems out.
 *
 * The grid never sends SQL. It stages cell edits, drafted rows and deletions as
 * runtime UI state, and this module turns that state into the closed union the
 * gateway accepts. The same pass produces the review panel's per-statement
 * preview and its problems, which is what lets the reader see a missing required
 * field or a cross-staged foreign key *before* anything reaches the database
 * (ticket 10 Q5/Q6, ticket 08 S10's review assertion).
 *
 * Everything here is pure: the component owns the state, this module owns the
 * judgements, and the unit suite pins them.
 */
import type { ColumnDescriptor, Row, WriteCatalogColumnWire, WriteCatalogFkWire, WriteCatalogKeyWire, WriteIntent } from "../../shared.ts";

/** One staged cell value: the reader's text, or an explicit NULL. */
export type EditedCell = string | null;

/** One row drafted for INSERT. Blank fields are absent (server default or NULL). */
export interface DraftRow {
  readonly id: string;
  readonly values: Readonly<Record<string, string>>;
}

/** Everything the reader has staged against one table. */
export interface Staging {
  /** Grid row index → column name → edited text. */
  readonly edits: Readonly<Record<number, Readonly<Record<string, EditedCell>>>>;
  readonly drafts: readonly DraftRow[];
  /** Grid row indexes staged for DELETE. A deleted row's edits are ignored. */
  readonly deleted: readonly number[];
}

/** The empty staging, reused so a cleared table does not allocate a new shape. */
export const EMPTY_STAGING: Staging = { edits: {}, drafts: [], deleted: [] };

/** How many things the reader has staged (a row edit counts once). */
export function stagedCount(staging: Staging): number {
  return Object.keys(staging.edits).length + staging.drafts.length + staging.deleted.length;
}

/** The catalog facts the staging needs. */
export interface TableCatalogFacts {
  readonly key: WriteCatalogKeyWire;
  readonly columns: readonly WriteCatalogColumnWire[];
  readonly foreignKeys: readonly WriteCatalogFkWire[];
}

/** One preview row shown in the review panel. */
export interface IntentPreview {
  readonly op: "insert" | "update" | "delete";
  /** What this intent targets, in reader words. */
  readonly label: string;
  /** The statement with placeholders; absent when the intent cannot be built. */
  readonly statement?: string;
  /** Human-readable reasons the intent cannot be submitted. */
  readonly problems: readonly string[];
  readonly missingFields: readonly string[];
  readonly invalidFields: readonly string[];
  /** Set when a drafted row references another drafted row. */
  readonly crossStagedFk?: boolean;
  /** The request-order index this intent will occupy. */
  readonly intentIndex?: number;
}

/** The plan the review panel and the submit button share. */
export interface WritePlanView {
  readonly intents: readonly WriteIntent[];
  readonly previews: readonly IntentPreview[];
  /** True when any preview carries a problem. */
  readonly blocked: boolean;
}

/** The build inputs: the table, the grid window and the staging. */
export interface BuildPlanInput {
  readonly schema: string;
  readonly table: string;
  readonly catalog: TableCatalogFacts;
  readonly descriptors: readonly ColumnDescriptor[];
  readonly rows: readonly Row[];
  readonly staging: Staging;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** The grid column index for one catalog column name, when the window has it. */
function indexOfColumn(descriptors: readonly ColumnDescriptor[], name: string): number | undefined {
  const index = descriptors.findIndex(descriptor => descriptor.name === name);
  return index < 0 ? undefined : index;
}

/** Quote an identifier for the preview text; the host quotes for real. */
function quote(name: string): string {
  return `"${name.replace(/"/gu, '""')}"`;
}

/** The display form one wire value takes in the edit input. */
export function formatForInput(value: unknown, _column?: WriteCatalogColumnWire): string {
  if (value === null || value === undefined) return "";
  if (isRecord(value) || Array.isArray(value)) return JSON.stringify(value);
  return String(value);
}

/**
 * Parse one edited value for a column.
 *
 * A blank input means different things in the two editors, so the caller says
 * which one it is: a cell edit to a text column may legitimately become the
 * empty string, while a blank field in a drafted row means "not provided" and
 * is handled before this function is called.
 */
export function parseEditedValue(text: string, column: WriteCatalogColumnWire): { readonly ok: true; readonly value: unknown } | { readonly ok: false } {
  const type = column.type.toLowerCase();
  const bare = type.replace(/^[a-z_][a-z0-9_$]*\./u, "").replace(/\(.*\)$/u, "").trim();
  if (bare === "json" || bare === "jsonb") {
    try {
      return { ok: true, value: JSON.parse(text) as unknown };
    } catch {
      return { ok: false };
    }
  }
  if (bare.endsWith("[]")) {
    try {
      const parsed: unknown = JSON.parse(text);
      if (!Array.isArray(parsed)) return { ok: false };
      return { ok: true, value: parsed };
    } catch {
      return { ok: false };
    }
  }
  if (bare === "vector" || bare === "halfvec" || bare === "sparsevec") {
    const body = text.trim().replace(/^\[/u, "").replace(/\]$/u, "");
    if (body === "") return { ok: true, value: [] };
    const parts = body.split(",").map(part => part.trim());
    const numbers = parts.map(part => Number(part));
    if (numbers.some(value => !Number.isFinite(value))) return { ok: false };
    return { ok: true, value: numbers };
  }
  if (bare === "bytea") {
    return text.startsWith("\\x") ? { ok: true, value: text } : { ok: false };
  }
  if (bare === "bool" || bare === "boolean") {
    if (text === "true") return { ok: true, value: true };
    if (text === "false") return { ok: true, value: false };
    return { ok: false };
  }
  if (["int2", "int4", "int8", "float4", "float8", "numeric", "oid", "integer", "bigint", "smallint", "real", "double precision"].includes(bare)) {
    if (!/^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/u.test(text.trim())) return { ok: false };
    // Bigint and numeric keep their decimal spelling; the host casts it back.
    return { ok: true, value: text.trim() };
  }
  if (
    [
      "date",
      "time",
      "timetz",
      "timestamp",
      "timestamptz",
      "interval",
      "time with time zone",
      "time without time zone",
      "timestamp with time zone",
      "timestamp without time zone",
    ].includes(bare)
  ) {
    return text.trim() === "" ? { ok: false } : { ok: true, value: text.trim() };
  }
  if (column.enumLabels !== undefined) {
    return column.enumLabels.includes(text) ? { ok: true, value: text } : { ok: false };
  }
  return { ok: true, value: text };
}

/** The raw value a cell edit stages, or a parse failure. */
function stagedValue(cell: EditedCell, column: WriteCatalogColumnWire): { readonly ok: true; readonly value: unknown } | { readonly ok: false } {
  if (cell === null) {
    return column.notNull ? { ok: false } : { ok: true, value: null };
  }
  return parseEditedValue(cell, column);
}

/** The statement preview for one intent, with placeholders and casts. */
export function previewStatement(
  intent: WriteIntent,
  catalog: TableCatalogFacts,
): string {
  const columns = new Map(catalog.columns.map(column => [column.name, column]));
  const target = `${quote(intent.schema)}.${quote(intent.table)}`;
  const keyColumns = catalog.key.columns;
  let position = 0;
  const bind = (name: string): string => {
    position += 1;
    return `$${String(position)}::${columns.get(name)?.cast ?? "text"}`;
  };
  if (intent.op === "insert") {
    const names = catalog.columns.filter(column => column.name in intent.values).map(column => column.name);
    const placeholders = names.map(bind);
    const head = names.length === 0
      ? `INSERT INTO ${target} DEFAULT VALUES`
      : `INSERT INTO ${target} (${names.map(quote).join(", ")}) VALUES (${placeholders.join(", ")})`;
    return `${head} RETURNING ${keyColumns.map(quote).join(", ")}`;
  }
  if (intent.op === "update") {
    const setNames = catalog.columns.filter(column => column.name in intent.set).map(column => column.name);
    const assignments = setNames.map(name => `${quote(name)} = ${bind(name)}`);
    const conditions = keyColumns.map(name => `${quote(name)} = ${bind(name)}`);
    for (const name of setNames) conditions.push(`${quote(name)} IS NOT DISTINCT FROM ${bind(name)}`);
    return `UPDATE ${target} SET ${assignments.join(", ")} WHERE ${conditions.join(" AND ")}`;
  }
  return `DELETE FROM ${target} WHERE ${keyColumns.map(name => `${quote(name)} = ${bind(name)}`).join(" AND ")}`;
}

/** The key values of one grid row, or the names that are not in the window. */
function keyOf(row: Row, descriptors: readonly ColumnDescriptor[], keyColumns: readonly string[]): { readonly values: Record<string, unknown>; readonly missing: string[] } {
  const values: Record<string, unknown> = {};
  const missing: string[] = [];
  for (const name of keyColumns) {
    const index = indexOfColumn(descriptors, name);
    if (index === undefined) {
      missing.push(name);
      continue;
    }
    values[name] = row[index];
  }
  return { values, missing };
}

/**
 * Turn the staging into intents plus the review panel's previews.
 *
 * Order is INSERT → UPDATE → DELETE (ticket 10 Q5). Deleted rows contribute no
 * edits (delete suppresses same-row edits). A problem is attached to the intent
 * that caused it; `blocked` is what the submit button reads.
 */
export function buildPlanView(input: BuildPlanInput): WritePlanView {
  const { catalog, descriptors, rows, staging } = input;
  const columns = new Map(catalog.columns.map(column => [column.name, column]));
  const deleted = new Set(staging.deleted);
  const intents: WriteIntent[] = [];
  const previews: IntentPreview[] = [];
  const draftIntents: Array<{ readonly draft: DraftRow; readonly intentIndex: number; readonly values: Record<string, unknown>; readonly problems: string[]; readonly invalid: string[] }> = [];

  for (const draft of staging.drafts) {
    const values: Record<string, unknown> = {};
    const problems: string[] = [];
    const invalid: string[] = [];
    for (const [name, text] of Object.entries(draft.values)) {
      const column = columns.get(name);
      if (column === undefined || text.trim() === "") continue;
      const parsed = parseEditedValue(text, column);
      if (!parsed.ok) {
        invalid.push(name);
        continue;
      }
      values[name] = parsed.value;
    }
    const missing = catalog.columns
      .filter(column => column.notNull && column.default === null && column.identity === "" && column.generated === "" && !(column.name in values))
      .map(column => column.name);
    if (missing.length > 0) problems.push(`必填字段缺失：${missing.join(", ")}`);
    if (invalid.length > 0) problems.push(`值格式不正确：${invalid.join(", ")}`);
    const intent: WriteIntent = { op: "insert", schema: input.schema, table: input.table, values };
    const intentIndex = intents.length;
    intents.push(intent);
    draftIntents.push({ draft, intentIndex, values, problems, invalid });
    previews.push({
      op: "insert",
      label: `新增行 ${draft.id}`,
      statement: problems.length === 0 ? previewStatement(intent, catalog) : undefined,
      problems,
      missingFields: missing,
      invalidFields: invalid,
      intentIndex,
    });
  }

  for (const [rowIndexText, edits] of Object.entries(staging.edits)) {
    const rowIndex = Number(rowIndexText);
    if (deleted.has(rowIndex)) continue;
    const row = rows[rowIndex];
    if (row === undefined) continue;
    const key = keyOf(row, descriptors, catalog.key.columns);
    const set: Record<string, unknown> = {};
    const original: Record<string, unknown> = {};
    const problems: string[] = [];
    const invalid: string[] = [];
    for (const [name, cell] of Object.entries(edits)) {
      const column = columns.get(name);
      const index = indexOfColumn(descriptors, name);
      if (column === undefined || index === undefined) {
        invalid.push(name);
        continue;
      }
      const parsed = stagedValue(cell, column);
      if (!parsed.ok) {
        invalid.push(name);
        continue;
      }
      set[name] = parsed.value;
      original[name] = row[index] ?? null;
    }
    if (key.missing.length > 0) problems.push(`行标识列不在当前结果里：${key.missing.join(", ")}`);
    if (Object.keys(set).length === 0 && invalid.length === 0) continue;
    if (invalid.length > 0) problems.push(`值格式不正确或不允许为空：${invalid.join(", ")}`);
    const intent: WriteIntent = {
      op: "update",
      schema: input.schema,
      table: input.table,
      key: key.values,
      set,
      original,
    };
    const intentIndex = intents.length;
    intents.push(intent);
    const keyText = catalog.key.columns.map(name => `${name}=${String(key.values[name] ?? "?")}`).join(", ");
    previews.push({
      op: "update",
      label: `第 ${String(rowIndex + 1)} 行（${keyText}）`,
      statement: problems.length === 0 ? previewStatement(intent, catalog) : undefined,
      problems,
      missingFields: [],
      invalidFields: invalid,
      intentIndex,
    });
  }

  for (const rowIndex of staging.deleted) {
    const row = rows[rowIndex];
    if (row === undefined) continue;
    const key = keyOf(row, descriptors, catalog.key.columns);
    const problems = key.missing.length > 0 ? [`行标识列不在当前结果里：${key.missing.join(", ")}`] : [];
    const intent: WriteIntent = { op: "delete", schema: input.schema, table: input.table, key: key.values };
    const intentIndex = intents.length;
    intents.push(intent);
    const keyText = catalog.key.columns.map(name => `${name}=${String(key.values[name] ?? "?")}`).join(", ");
    previews.push({
      op: "delete",
      label: `第 ${String(rowIndex + 1)} 行（${keyText}）`,
      statement: problems.length === 0 ? previewStatement(intent, catalog) : undefined,
      problems,
      missingFields: [],
      invalidFields: [],
      intentIndex,
    });
  }

  // Cross-staged foreign keys: a drafted row that points at another drafted row
  // cannot be resolved in v1 (ticket 10 Q5), so the review refuses it instead of
  // letting the database answer 23503 after a rollback.
  for (const entry of draftIntents) {
    for (const fk of catalog.foreignKeys) {
      const referenced = fk.columns.map(name => entry.values[name]);
      if (referenced.some(value => value === undefined || value === null)) continue;
      for (const other of draftIntents) {
        if (other === entry) continue;
        if (fk.refTable !== input.table || fk.refSchema !== input.schema) continue;
        if (!fk.refColumns.every(name => name in other.values)) continue;
        const matches = fk.refColumns.every((name, position) => {
          const left = other.values[name];
          const right = referenced[position];
          return typeof left === "object" || typeof right === "object" ? JSON.stringify(left) === JSON.stringify(right) : String(left) === String(right);
        });
        if (matches) {
          const preview = previews[entry.intentIndex];
          if (preview !== undefined) {
            previews[entry.intentIndex] = {
              ...preview,
              statement: undefined,
              crossStagedFk: true,
              problems: [...preview.problems, `${fk.columns.join(", ")} 引用了本批另一条新增行，v1 不支持跨暂存行引用`],
            };
          }
        }
      }
    }
  }

  return {
    intents,
    previews,
    blocked: previews.some(preview => preview.problems.length > 0),
  };
}

/** The catalog columns a reader may edit (not generated, not identity ALWAYS). */
export function editableColumns(columns: readonly WriteCatalogColumnWire[]): readonly WriteCatalogColumnWire[] {
  return columns.filter(column => column.generated === "" && column.identity !== "a");
}

/** Empty staging with one more draft, using a stable id. */
export function withDraft(staging: Staging, id: string): Staging {
  return { ...staging, drafts: [...staging.drafts, { id, values: {} }] };
}

/** Set one draft field. */
export function withDraftValue(staging: Staging, id: string, column: string, text: string): Staging {
  return {
    ...staging,
    drafts: staging.drafts.map(draft => (draft.id === id ? { ...draft, values: { ...draft.values, [column]: text } } : draft)),
  };
}

/** Drop one draft. */
export function withoutDraft(staging: Staging, id: string): Staging {
  return { ...staging, drafts: staging.drafts.filter(draft => draft.id !== id) };
}

/** Stage one cell edit. */
export function withCellEdit(staging: Staging, rowIndex: number, column: string, cell: EditedCell): Staging {
  return {
    ...staging,
    edits: { ...staging.edits, [rowIndex]: { ...(staging.edits[rowIndex] ?? {}), [column]: cell } },
  };
}

/**
 * Stage or unstage one row's deletion.
 *
 * Deleting a row drops its staged cell edits: a deleted row's edits are never
 * submitted, and keeping them would make the staged counter claim work that
 * cannot happen.
 */
export function withRowDeleted(staging: Staging, rowIndex: number): Staging {
  if (staging.deleted.includes(rowIndex)) {
    return { ...staging, deleted: staging.deleted.filter(index => index !== rowIndex) };
  }
  const edits = { ...staging.edits };
  delete edits[rowIndex];
  return { ...staging, edits, deleted: [...staging.deleted, rowIndex] };
}
