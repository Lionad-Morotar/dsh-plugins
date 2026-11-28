/**
 * The schema tree, as pure data.
 *
 * The tree is a list of sections with rows; a row may carry the identity a DDL
 * preview needs. Keeping this out of the component means the grouping rules
 * (which relation kind lands in which section, how enum labels collapse into
 * one row) are testable without a DOM, and the component only renders.
 *
 * Every clickable row carries the full identity: a function row passes its oid
 * and argument signature, a constraint or trigger row passes its table. That is
 * the same identity `GET ddl` requires — a name alone is ambiguous for all
 * three, and the tree knows which overload/table the reader clicked.
 */
import type { DdlKind, SchemaExtensionsWire, SchemaTreeWire } from "../../shared.ts";
import type { DdlApiQuery } from "../api.ts";
import type { CopyKey } from "../copy.ts";

/** The identity half of a DDL request; the panel adds the selected entry. */
export type OutlineDdl = Omit<DdlApiQuery, "entryId">;

/** One row in the outline. Children are only used under tables. */
export interface OutlineRow {
  readonly id: string;
  readonly label: string;
  /** Secondary text: a column type, a function result, an enum's labels. */
  readonly detail?: string;
  /** Present when the row opens a DDL preview. */
  readonly ddl?: OutlineDdl;
  readonly children?: readonly OutlineRow[];
}

/** One titled group of rows. */
export interface OutlineSection {
  readonly id: string;
  readonly titleKey: CopyKey;
  readonly rows: readonly OutlineRow[];
}

/**
 * Key separator for composed ids.
 *
 * A NUL would be the collision-proof choice, but these ids travel through
 * `data-pgc-*` attributes, and HTML attribute values have no defined behaviour
 * for NUL. `::` is safe there and cannot collide with the ids the outline
 * builds (kind + schema + table + name + oid).
 */
const SEP = "::";

function tableKey(schema: string, table: string): string {
  return `${schema}${SEP}${table}`;
}

function pushInto<Value>(map: Map<string, Value[]>, key: string, value: Value): void {
  const list = map.get(key);
  if (list === undefined) map.set(key, [value]);
  else list.push(value);
}

function byName(left: { readonly schema: string; readonly name: string }, right: { readonly schema: string; readonly name: string }): number {
  return left.schema === right.schema ? left.name.localeCompare(right.name) : left.schema.localeCompare(right.schema);
}

/** A function row's display label: name plus its identity arguments. */
function routineLabel(name: string, args: string): string {
  return args === "" ? `${name}()` : `${name}(${args})`;
}

/** The kind a routine row opens: procedures are their own DDL kind. */
function routineKind(kind: string): DdlKind {
  return kind === "p" ? "procedure" : "function";
}

/**
 * Build the sections from one tree payload.
 *
 * Tables carry their columns, constraints and indexes as children: that is the
 * only route by which a constraint or an index has a clickable node, and both
 * are DDL kinds the preview must cover.
 */
export function buildOutline(tree: SchemaTreeWire): OutlineSection[] {
  const columns = new Map<string, SchemaTreeWire["columns"][number][]>();
  for (const column of tree.columns) pushInto(columns, tableKey(column.schema, column.table), column);
  const constraints = new Map<string, SchemaTreeWire["constraints"][number][]>();
  for (const constraint of tree.constraints) pushInto(constraints, tableKey(constraint.schema, constraint.table), constraint);
  const indexes = new Map<string, SchemaTreeWire["indexes"][number][]>();
  for (const index of tree.indexes) pushInto(indexes, tableKey(index.schema, index.table), index);

  const tables = tree.tables.filter(table => table.kind === "r" || table.kind === "p").sort(byName);
  const views = tree.tables.filter(table => table.kind === "v").sort(byName);
  const matviews = tree.tables.filter(table => table.kind === "m").sort(byName);

  const tableRows: OutlineRow[] = tables.map(table => {
    const key = tableKey(table.schema, table.name);
    const tableColumns = (columns.get(key) ?? []).map(column => ({
      id: `column:${key}:${column.name}`,
      label: column.name,
      detail: `${column.type}${column.notNull ? " NOT NULL" : ""}${column.identity === "" ? "" : column.identity === "a" ? " IDENTITY ALWAYS" : " IDENTITY BY DEFAULT"}${column.generated === "s" ? " GENERATED" : ""}`,
    }));
    const tableConstraints: OutlineRow[] = (constraints.get(key) ?? []).map(constraint => ({
      id: `constraint:${key}:${constraint.name}`,
      label: constraint.name,
      detail: constraint.def,
      ddl: { kind: "constraint", schema: constraint.schema, name: constraint.name, table: constraint.table },
    }));
    const tableIndexes: OutlineRow[] = (indexes.get(key) ?? []).map(index => ({
      id: `index:${key}:${index.name}`,
      label: index.name,
      detail: index.def,
      ddl: { kind: "index", schema: index.schema, name: index.name },
    }));
    return {
      id: `table:${key}`,
      label: `${table.schema}.${table.name}`,
      detail: table.comment ?? undefined,
      ddl: { kind: "table", schema: table.schema, name: table.name },
      children: [...tableColumns, ...tableConstraints, ...tableIndexes],
    };
  });

  const relationRow = (kind: DdlKind) => (table: SchemaTreeWire["tables"][number]): OutlineRow => ({
    id: `${kind}:${tableKey(table.schema, table.name)}`,
    label: `${table.schema}.${table.name}`,
    detail: table.comment ?? undefined,
    ddl: { kind, schema: table.schema, name: table.name },
  });

  const sequenceRows: OutlineRow[] = tree.sequences
    .slice()
    .sort(byName)
    .map(sequence => ({
      id: `sequence:${sequence.schema}${SEP}${sequence.name}`,
      label: `${sequence.schema}.${sequence.name}`,
      detail: sequence.dataType,
      ddl: { kind: "sequence", schema: sequence.schema, name: sequence.name },
    }));

  const functionRows: OutlineRow[] = tree.functions
    .slice()
    .sort((left, right) => byName(left, right) || left.args.localeCompare(right.args))
    .map(routine => ({
      id: `routine:${routine.schema}${SEP}${routine.name}${SEP}${routine.oid}`,
      label: `${routine.schema}.${routineLabel(routine.name, routine.args)}`,
      detail: `${routine.result}${routine.kind === "a" ? " · aggregate" : routine.kind === "w" ? " · window" : routine.kind === "p" ? " · procedure" : ""}`,
      ddl: { kind: routineKind(routine.kind), schema: routine.schema, name: routine.name, oid: routine.oid, args: routine.args },
    }));

  const triggerRows: OutlineRow[] = tree.triggers
    .slice()
    .sort((left, right) => byName({ schema: left.schema, name: `${left.table}.${left.name}` }, { schema: right.schema, name: `${right.table}.${right.name}` }))
    .map(trigger => ({
      id: `trigger:${trigger.schema}${SEP}${trigger.table}${SEP}${trigger.name}`,
      label: `${trigger.schema}.${trigger.table}.${trigger.name}`,
      ddl: { kind: "trigger", schema: trigger.schema, name: trigger.name, table: trigger.table },
    }));

  const enumsByName = new Map<string, { schema: string; name: string; labels: string[] }>();
  for (const label of tree.enums) {
    const key = `${label.schema}${SEP}${label.name}`;
    const entry = enumsByName.get(key);
    if (entry === undefined) enumsByName.set(key, { schema: label.schema, name: label.name, labels: [label.label] });
    else entry.labels.push(label.label);
  }
  const enumRows: OutlineRow[] = [...enumsByName.values()]
    .sort(byName)
    .map(entry => ({
      id: `enum:${entry.schema}${SEP}${entry.name}`,
      label: `${entry.schema}.${entry.name}`,
      detail: entry.labels.join(" | "),
      ddl: { kind: "enum", schema: entry.schema, name: entry.name },
    }));

  const typeRows: OutlineRow[] = tree.types
    .slice()
    .sort(byName)
    .map(type => ({
      id: `type:${type.schema}${SEP}${type.name}`,
      label: `${type.schema}.${type.name}`,
      detail: type.kind,
      ddl: { kind: "type", schema: type.schema, name: type.name },
    }));

  return [
    { id: "tables", titleKey: "pg-console.schemaGroupTables", rows: tableRows },
    { id: "views", titleKey: "pg-console.schemaGroupViews", rows: views.map(relationRow("view")) },
    { id: "matviews", titleKey: "pg-console.schemaGroupMatviews", rows: matviews.map(relationRow("matview")) },
    { id: "sequences", titleKey: "pg-console.schemaGroupSequences", rows: sequenceRows },
    { id: "functions", titleKey: "pg-console.schemaGroupFunctions", rows: functionRows },
    { id: "triggers", titleKey: "pg-console.schemaGroupTriggers", rows: triggerRows },
    { id: "enums", titleKey: "pg-console.schemaGroupEnums", rows: enumRows },
    { id: "types", titleKey: "pg-console.schemaGroupTypes", rows: typeRows },
  ];
}

/** The extensions section: a read-only capability list, never a management面. */
export function extensionSection(extensions: SchemaExtensionsWire): OutlineSection {
  return {
    id: "extensions",
    titleKey: "pg-console.schemaGroupExtensions",
    rows: extensions.extensions.map(extension => ({
      id: `extension:${extension.name}`,
      label: extension.name,
      detail: `${extension.version} · ${extension.schema}`,
    })),
  };
}

/** How many tables one tree payload holds, counting only real relations. */
export function tableCount(tree: SchemaTreeWire): number {
  return tree.tables.filter(table => table.kind === "r" || table.kind === "p").length;
}
