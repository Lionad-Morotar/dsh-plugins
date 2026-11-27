/**
 * The write path: staged intents in, one explicit transaction out.
 *
 * Ticket 10 pinned the mechanism and ticket 11 pinned the wire shape; this
 * module is the one place both are implemented:
 *
 * - The client sends a closed union of intents. There is no SQL text member, so
 *   a value can never be interpolated into a statement; every value travels as
 *   an extended-protocol parameter with an explicit cast taken from the
 *   catalog.
 * - The catalog is the authority the gateway re-validates against: identifiers,
 *   row identity (primary key first, then an eligible unique key), writable
 *   relations, identity/generated columns, required columns and foreign keys.
 *   The browser makes the same judgements for its review panel, but this side
 *   never trusts it.
 * - One review submission is one explicit transaction on the pinned SQL session
 *   (`BEGIN` → statements → `COMMIT`/`ROLLBACK`). Any failure rolls the whole
 *   batch back and reports the failed index; an UPDATE that matched no row is a
 *   conflict, not a quiet no-op.
 * - `repository` answers whether the target database was touched: `unchanged`
 *   when the rollback was confirmed, `unknown` when the connection died before
 *   it could be.
 *
 * The read-only entry flag is an accident guard (ticket 10 Q8/R6), not a
 * security boundary: the pool turns it into `default_transaction_read_only = on`
 * (so a write batch meets 25006), the SQL-session face refuses the six mode
 * statements that would turn it off, and the real boundary is a database role.
 * That is why this module does not pretend a readOnly entry is unwritable by
 * construction — it lets the server refuse, and reports 25006 honestly.
 */
import type {
  CancelRequest,
  CancelResponse,
  ConnectionTarget,
  DomainErrorResponse,
  GatewayErrorWire,
  HistorySource,
  NoticeWire,
  PgErrorWire,
  SqlSessionWire,
  TransactionStatus,
  WriteCatalogColumnWire,
  WriteCatalogFkWire,
  WriteCatalogKeyWire,
  WriteCatalogResponse,
  WriteFailure,
  WriteForbiddenReason,
  WriteIntent,
  WriteIntentOp,
  WriteOptions,
  WriteRequest,
  WriteResponse,
  WriteResultWire,
} from "../shared.ts";
import { toDomainError, type DriverResultFace } from "./execute.ts";
import type { HistoryRecorderFace } from "./history-recorder.ts";
import type { PoolClientFace, PoolLease, PoolRegistry } from "./pool.ts";
import { PoolError } from "./pool.ts";
import type { SqlSessionRecord, SqlSessionRegistry } from "./session.ts";

/** How one column's value is encoded for the wire and validated before it. */
type ColumnKind = "json" | "vector" | "array" | "bytea" | "bool" | "number" | "enum" | "scalar";

/** One column with everything validation, encoding and the review panel need. */
export interface WriteColumnFacts {
  readonly name: string;
  readonly attnum: number;
  /** `format_type` spelling, for display and for builtin cast targets. */
  readonly type: string;
  /** The cast target appended to the parameter; always schema-qualified for user types. */
  readonly cast: string;
  readonly notNull: boolean;
  readonly default: string | null;
  readonly identity: "" | "a" | "d";
  readonly generated: "" | "s";
  readonly kind: ColumnKind;
  readonly enumLabels?: readonly string[];
}

/** One table's catalog facts. */
export interface WriteTableFacts {
  readonly schema: string;
  readonly table: string;
  readonly relkind: string;
  readonly key: WriteCatalogKeyWire | null;
  readonly columns: readonly WriteColumnFacts[];
  readonly foreignKeys: readonly WriteCatalogFkWire[];
}

/** `GET write-catalog` query. */
export interface WriteCatalogQuery {
  readonly entryId: string;
  readonly schema: string;
  readonly table: string;
}

/** Why a batch was refused before it reached a connection. */
export interface WritePlanProblem {
  readonly reason:
    | "empty-intents"
    | "unknown-table"
    | "relkind"
    | "no-row-identity"
    | "unknown-column"
    | "generated-column"
    | "missing-fields"
    | "null-not-allowed"
    | "row-identity"
    | "guard-missing"
    | "duplicate-row"
    | "cross-staged-fk"
    | "value-shape";
  readonly message: string;
  readonly intentIndex?: number;
  readonly columns?: readonly string[];
}

/** One generated statement; `values` are the extended-protocol parameters. */
export interface PlannedStatement {
  readonly intentIndex: number;
  readonly op: WriteIntentOp;
  readonly sql: string;
  readonly values: readonly unknown[];
  readonly returningColumns: readonly string[];
}

/** The plan a batch produces, or the reason it cannot. */
export type WritePlan = { readonly ok: true; readonly statements: readonly PlannedStatement[] } | { readonly ok: false; readonly problem: WritePlanProblem };

/** The service face the routes and the host assembly use. */
export interface WriteService {
  write(request: WriteRequest): Promise<{ readonly ok: boolean; readonly body: WriteResponse | WriteFailure }>;
  catalog(query: WriteCatalogQuery): Promise<WriteCatalogResponse | DomainErrorResponse>;
  /** Best-effort CancelRequest for a running batch. */
  cancel(request: CancelRequest): Promise<CancelResponse>;
  /** Whether this execution id is live or recently settled (duplicate guard). */
  executionExists(executionId: string): boolean;
  close(): Promise<void>;
}

/** What the write service needs from the registry. */
export interface WriteDeps {
  readonly entryRecord: (entryId: string) => Promise<{ readonly readOnly: boolean } | undefined>;
  readonly connectionTarget: (entryId: string) => Promise<ConnectionTarget | DomainErrorResponse>;
  /** Pin/reuse the SQL session through the session service (defaults applied once). */
  readonly openSession: (lease: PoolLease, dshSessionId: string) => Promise<SqlSessionRecord>;
  /**
   * Settle gateway-owned cursors before a write batch starts.
   *
   * A REPL cursor can hold a gateway-owned transaction on the pinned connection;
   * `BEGIN` inside it would answer "already a transaction in progress". The
   * execution engine owns those portals, so the assembly hands its settle
   * function in rather than duplicating the bookkeeping here.
   */
  readonly settleCursors?: (sqlSessionId: string) => Promise<void>;
  /** The session's workspace realpath, recorded on the history entry. */
  readonly workspaceOf?: (sessionId: string) => Promise<string | undefined>;
  /** Clock and id seam for tests. */
  readonly now?: () => number;
}

/** How many settled execution ids stay remembered for the duplicate guard. */
const SETTLED_ID_LIMIT = 64;

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function sqlStateOf(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : undefined;
}

/** A SQLSTATE class that means the connection, not the statement, failed. */
function connectionLost(sqlState: string | undefined): boolean {
  if (sqlState === undefined) return false;
  return sqlState.startsWith("08") || ["57P01", "57P02", "57P03", "57P04", "40003"].includes(sqlState);
}

function gatewayError(code: GatewayErrorWire["code"], message: string, context?: Record<string, string>): DomainErrorResponse {
  return { ok: false, error: { kind: "gateway", code, message, ...(context === undefined ? {} : { context }) } };
}

/** Quote one SQL identifier. */
export function quoteIdent(name: string): string {
  return `"${name.replace(/"/gu, '""')}"`;
}

/** The key that names one table in the per-batch catalog map. */
export function tableKey(schema: string, table: string): string {
  return `${schema}\u0000${table}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function arrayOfNames(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(item => String(item));
  if (typeof value === "string") {
    try {
      const parsed: unknown = JSON.parse(value);
      return Array.isArray(parsed) ? parsed.map(item => String(item)) : [];
    } catch {
      return [];
    }
  }
  return [];
}

/**
 * Build a PostgreSQL array literal for one `[]` parameter.
 *
 * The literal is data, not SQL: it travels as the parameter value and the
 * explicit `::text[]`-style cast decides how it is read. Quoting every element
 * is valid for numeric arrays too, so one spelling covers every element type.
 */
export function pgArrayLiteral(values: readonly unknown[]): string {
  const items = values.map(value => {
    if (value === null || value === undefined) return "NULL";
    return `"${String(value).replace(/\\/gu, "\\\\").replace(/"/gu, '\\"')}"`;
  });
  return `{${items.join(",")}}`;
}

/** Classify a column from its catalog type facts. */
function columnKindOf(typname: string, typtype: string, typcategory: string): ColumnKind {
  if (typname === "json" || typname === "jsonb") return "json";
  if (typname === "vector" || typname === "halfvec" || typname === "sparsevec") return "vector";
  if (typcategory === "A") return "array";
  if (typname === "bytea") return "bytea";
  if (typname === "bool") return "bool";
  if (["int2", "int4", "int8", "float4", "float8", "numeric", "oid"].includes(typname)) return "number";
  if (typtype === "e") return "enum";
  return "scalar";
}

/**
 * The cast target for one column.
 *
 * User-defined types and array elements are schema-qualified and quoted, so the
 * cast resolves no matter what `search_path` the pinned session carries; builtin
 * types use `format_type` so typmods survive (`vector(1024)`, `numeric(12,2)`).
 */
function castOf(column: {
  readonly type: string;
  readonly typname: string;
  readonly typtype: string;
  readonly typcategory: string;
  readonly typschema: string;
  readonly elemname?: string | undefined;
  readonly elemtyptype?: string | undefined;
  readonly elemschema?: string | undefined;
}): string {
  const userType = (name: string, typtype: string, schema: string): string => (typtype === "e" || typtype === "c" || typtype === "d" || typtype === "r" ? `${quoteIdent(schema)}.${quoteIdent(name)}` : name);
  if (column.typcategory === "A" && column.elemname !== undefined) {
    const element = userType(column.elemname, column.elemtyptype ?? "", column.elemschema ?? "public");
    return element === column.elemname ? column.type : `${element}[]`;
  }
  if (column.typtype === "e" || column.typtype === "c" || column.typtype === "d" || column.typtype === "r") {
    return `${quoteIdent(column.typschema)}.${quoteIdent(column.typname)}`;
  }
  return column.type;
}

/** The catalog SQL: relation, columns, unique indexes and foreign keys. */
const RELATION_SQL = `select c.oid::text as oid, c.relkind::text as relkind
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = $1 and c.relname = $2`;

const COLUMN_SQL = `select a.attnum as attnum, a.attname as name,
       pg_catalog.format_type(a.atttypid, a.atttypmod) as type,
       t.typname as typname, t.typtype::text as typtype, t.typcategory::text as typcategory,
       tn.nspname as typschema,
       et.typname as elemname, et.typtype::text as elemtyptype, etn.nspname as elemschema,
       a.attnotnull as notnull,
       pg_get_expr(d.adbin, d.adrelid) as "default",
       a.attidentity::text as identity, a.attgenerated::text as generated,
       (select to_json(array_agg(e.enumlabel order by e.enumsortorder))::text from pg_enum e where e.enumtypid = t.oid) as enumlabels
from pg_attribute a
join pg_type t on t.oid = a.atttypid
join pg_namespace tn on tn.oid = t.typnamespace
left join pg_type et on et.oid = t.typelem and t.typcategory = 'A'
left join pg_namespace etn on etn.oid = et.typnamespace
left join pg_attrdef d on d.adrelid = a.attrelid and d.adnum = a.attnum
where a.attrelid = $1 and a.attnum > 0 and not a.attisdropped
order by a.attnum`;

const UNIQUE_SQL = `select i.indexrelid::text as oid, i.indisprimary as primary_key,
       i.indpred is null as no_predicate, i.indexprs is null as no_expression,
       i.indimmediate as immediate,
       i.indnkeyatts as nkey, to_json(string_to_array(i.indkey::text, ' ')::int2[])::text as indkey
from pg_index i
where i.indrelid = $1 and i.indisunique
order by i.indisprimary desc, i.indexrelid`;

const FK_SQL = `select k.conname as name,
       (select to_json(array_agg(a.attname order by u.ord))::text
          from unnest(k.conkey) with ordinality u(attnum, ord)
          join pg_attribute a on a.attrelid = k.conrelid and a.attnum = u.attnum) as columns,
       rn.nspname as refschema, rc.relname as reftable,
       (select to_json(array_agg(a.attname order by u.ord))::text
          from unnest(k.confkey) with ordinality u(attnum, ord)
          join pg_attribute a on a.attrelid = k.confrelid and a.attnum = u.attnum) as refcolumns
from pg_constraint k
join pg_class rc on rc.oid = k.confrelid
join pg_namespace rn on rn.oid = rc.relnamespace
where k.conrelid = $1 and k.contype = 'f'
order by k.conname`;

function rowsOf(result: unknown): Record<string, unknown>[] {
  const rows = (result as { readonly rows?: unknown }).rows;
  return Array.isArray(rows) ? rows.filter(isRecord) : [];
}

/**
 * Load one table's catalog facts.
 *
 * `client` may be a stateless pooled connection or the pinned session; the
 * queries are plain catalog reads and the casts are search_path independent, so
 * either answers the same facts.
 * @param client - the connection to read through.
 * @param schema - the table's schema.
 * @param table - the table's name.
 * @returns the facts, or undefined when the relation does not exist.
 */
export async function loadTableFacts(client: PoolClientFace, schema: string, table: string): Promise<WriteTableFacts | undefined> {
  const relation = rowsOf(await client.query({ text: RELATION_SQL, values: [schema, table] }))[0];
  if (relation === undefined) return undefined;
  const oid = String(relation.oid);
  const relkind = String(relation.relkind);

  const columns = rowsOf(await client.query({ text: COLUMN_SQL, values: [oid] })).map(row => {
    const typname = String(row.typname);
    const typtype = String(row.typtype);
    const typcategory = String(row.typcategory);
    const kind = columnKindOf(typname, typtype, typcategory);
    const labels = arrayOfNames(row.enumlabels);
    return {
      name: String(row.name),
      attnum: Number(row.attnum),
      type: String(row.type),
      cast: castOf({
        type: String(row.type),
        typname,
        typtype,
        typcategory,
        typschema: String(row.typschema),
        elemname: row.elemname === null || row.elemname === undefined ? undefined : String(row.elemname),
        elemtyptype: row.elemtyptype === null || row.elemtyptype === undefined ? undefined : String(row.elemtyptype),
        elemschema: row.elemschema === null || row.elemschema === undefined ? undefined : String(row.elemschema),
      }),
      notNull: row.notnull === true,
      default: row.default === null || row.default === undefined ? null : String(row.default),
      identity: (String(row.identity ?? "") as "" | "a" | "d") ?? "",
      generated: (String(row.generated ?? "") as "" | "s") ?? "",
      kind,
      ...(labels.length === 0 ? {} : { enumLabels: labels }),
    } satisfies WriteColumnFacts;
  });

  const byAttnum = new Map(columns.map(column => [column.attnum, column]));
  const indexes = rowsOf(await client.query({ text: UNIQUE_SQL, values: [oid] }));
  let key: WriteCatalogKeyWire | null = null;
  for (const index of indexes) {
    if (key !== null && index.primary_key !== true) break;
    // A deferrable unique constraint does not identify a row at statement time
    // (its uniqueness lands at COMMIT), so it is not a row identity.
    if (index.no_predicate !== true || index.no_expression !== true || index.immediate !== true) continue;
    const attnums = arrayOfNames(index.indkey)
      .slice(0, Number(index.nkey))
      .map(Number);
    if (attnums.length === 0) continue;
    const keyColumns = attnums.map(attnum => byAttnum.get(attnum));
    if (keyColumns.some(column => column === undefined || !column.notNull)) continue;
    key = { kind: index.primary_key === true ? "primary" : "unique", columns: keyColumns.map(column => (column as WriteColumnFacts).name) };
    if (index.primary_key === true) break;
  }

  const foreignKeys = rowsOf(await client.query({ text: FK_SQL, values: [oid] })).map(row => ({
    name: String(row.name),
    columns: arrayOfNames(row.columns),
    refSchema: String(row.refschema),
    refTable: String(row.reftable),
    refColumns: arrayOfNames(row.refcolumns),
  }));

  return { schema, table, relkind, key, columns, foreignKeys };
}

/** The wire projection of one table's facts. */
export function catalogWire(facts: WriteTableFacts): WriteCatalogResponse["catalog"] {
  const columns: WriteCatalogColumnWire[] = facts.columns.map(column => ({
    name: column.name,
    attnum: column.attnum,
    type: column.type,
    cast: column.cast,
    notNull: column.notNull,
    default: column.default,
    identity: column.identity,
    generated: column.generated,
    ...(column.enumLabels === undefined ? {} : { enumLabels: column.enumLabels }),
  }));
  const reason: WriteForbiddenReason | undefined = facts.relkind !== "r" ? "relkind" : facts.key === null ? "no-row-identity" : undefined;
  return {
    schema: facts.schema,
    table: facts.table,
    relkind: facts.relkind,
    writable: reason === undefined,
    ...(reason === undefined ? {} : { reason }),
    key: facts.key,
    columns,
    foreignKeys: facts.foreignKeys,
  };
}

/** Encode one value against its column, or say why the shape is wrong. */
export function encodeValue(value: unknown, column: WriteColumnFacts): { readonly ok: true; readonly value: unknown } | { readonly ok: false } {
  if (value === null) return { ok: true, value: null };
  switch (column.kind) {
    case "json":
      if (typeof value === "string") return { ok: true, value };
      if (typeof value === "object") return { ok: true, value: JSON.stringify(value) };
      return { ok: true, value: JSON.stringify(value) };
    case "bytea":
      return typeof value === "string" ? { ok: true, value } : { ok: false };
    case "vector":
      if (typeof value === "string") return { ok: true, value };
      if (Array.isArray(value) && value.every(item => typeof item === "number" && Number.isFinite(item))) {
        return { ok: true, value: `[${value.map(item => String(item)).join(",")}]` };
      }
      return { ok: false };
    case "array":
      if (typeof value === "string") return { ok: true, value };
      if (Array.isArray(value)) return { ok: true, value: pgArrayLiteral(value) };
      return { ok: false };
    case "bool":
      return typeof value === "boolean" ? { ok: true, value } : { ok: false };
    case "number":
      return typeof value === "number" || typeof value === "string" ? { ok: true, value } : { ok: false };
    case "enum":
      return typeof value === "string" ? { ok: true, value } : { ok: false };
    default:
      return typeof value === "string" || typeof value === "number" || typeof value === "boolean" ? { ok: true, value } : { ok: false };
  }
}

/** Compare two staged values for the cross-staged FK check. */
function sameValue(left: unknown, right: unknown): boolean {
  if (left === right) return true;
  if (typeof left === "object" || typeof right === "object") return JSON.stringify(left) === JSON.stringify(right);
  return String(left) === String(right);
}

function columnMap(facts: WriteTableFacts): Map<string, WriteColumnFacts> {
  return new Map(facts.columns.map(column => [column.name, column]));
}

function sortedKey(key: Readonly<Record<string, unknown>>, columns: readonly string[]): string {
  return JSON.stringify(columns.map(name => [name, key[name] ?? null]));
}

/** Whether a table may be written at all (relkind and row identity). */
function writableProblem(facts: WriteTableFacts | undefined, intent: WriteIntent, index: number): WritePlanProblem | undefined {
  if (facts === undefined) {
    return { reason: "unknown-table", message: `table ${intent.schema}.${intent.table} is not in the catalog`, intentIndex: index };
  }
  if (facts.relkind !== "r") {
    return {
      reason: "relkind",
      message: `${intent.schema}.${intent.table} is relkind ${facts.relkind}; only ordinary tables are writable`,
      intentIndex: index,
    };
  }
  if (facts.key === null) {
    return {
      reason: "no-row-identity",
      message: `${intent.schema}.${intent.table} has no primary key and no eligible unique key; rows cannot be identified`,
      intentIndex: index,
    };
  }
  return undefined;
}

/**
 * Turn a batch of intents into parameterised statements, or refuse it.
 *
 * Pure: the catalogs are injected, so the whole validation and SQL generation
 * surface is testable without a server. The rules are ticket 10's:
 * INSERT omits defaults and returns the identity; UPDATE guards every edited
 * column with `IS NOT DISTINCT FROM`; DELETE's predicate is the identity alone.
 * @param intents - the request's intents, in request order.
 * @param catalogs - the loaded facts, keyed by `tableKey`.
 * @returns the plan or the first problem found.
 */
export function planBatch(intents: readonly WriteIntent[], catalogs: ReadonlyMap<string, WriteTableFacts>): WritePlan {
  if (intents.length === 0) return { ok: false, problem: { reason: "empty-intents", message: "a write batch needs at least one intent" } };

  const seenRows = new Map<string, { readonly op: WriteIntentOp; readonly index: number }>();
  for (const [index, intent] of intents.entries()) {
    const facts = catalogs.get(tableKey(intent.schema, intent.table));
    const basic = writableProblem(facts, intent, index);
    if (basic !== undefined) return { ok: false, problem: basic };
    const table = facts as WriteTableFacts;
    const columns = columnMap(table);
    const key = table.key as WriteCatalogKeyWire;
    const keyColumns = [...key.columns].sort();

    const checkColumns = (values: Readonly<Record<string, unknown>>): WritePlanProblem | undefined => {
      for (const name of Object.keys(values)) {
        if (!columns.has(name)) {
          return { reason: "unknown-column", message: `${intent.schema}.${intent.table} has no column ${name}`, intentIndex: index, columns: [name] };
        }
      }
      return undefined;
    };
    const checkValues = (values: Readonly<Record<string, unknown>>, allowNull: boolean): WritePlanProblem | undefined => {
      for (const [name, value] of Object.entries(values)) {
        const column = columns.get(name) as WriteColumnFacts;
        if (value === null && !allowNull && column.notNull) {
          return { reason: "null-not-allowed", message: `${name} is NOT NULL`, intentIndex: index, columns: [name] };
        }
        if (!encodeValue(value, column).ok) {
          return {
            reason: "value-shape",
            message: `${name} expects a ${column.type} value`,
            intentIndex: index,
            columns: [name],
          };
        }
      }
      return undefined;
    };
    const checkKey = (provided: Readonly<Record<string, unknown>>): WritePlanProblem | undefined => {
      const providedColumns = Object.keys(provided).sort();
      if (providedColumns.length !== keyColumns.length || providedColumns.some((name, position) => name !== keyColumns[position])) {
        return {
          reason: "row-identity",
          message: `the key must be exactly (${key.columns.join(", ")}) for ${intent.schema}.${intent.table}`,
          intentIndex: index,
          columns: key.columns,
        };
      }
      return checkValues(provided, false);
    };
    const forbiddenWrite = (values: Readonly<Record<string, unknown>>): WritePlanProblem | undefined => {
      for (const name of Object.keys(values)) {
        const column = columns.get(name) as WriteColumnFacts;
        if (column.generated !== "" || column.identity === "a") {
          return {
            reason: "generated-column",
            message: `${name} is ${column.generated !== "" ? "a generated column" : "GENERATED ALWAYS AS IDENTITY"} and cannot be written`,
            intentIndex: index,
            columns: [name],
          };
        }
      }
      return undefined;
    };

    if (intent.op === "insert") {
      const problem = checkColumns(intent.values) ?? forbiddenWrite(intent.values) ?? checkValues(intent.values, false);
      if (problem !== undefined) return { ok: false, problem };
      const missing = table.columns
        .filter(column => column.notNull && column.default === null && column.identity === "" && column.generated === "")
        .map(column => column.name)
        .filter(name => !(name in intent.values));
      if (missing.length > 0) {
        return {
          ok: false,
          problem: {
            reason: "missing-fields",
            message: `required columns are missing: ${missing.join(", ")}`,
            intentIndex: index,
            columns: missing,
          },
        };
      }
    } else if (intent.op === "update") {
      const identity = checkKey(intent.key);
      if (identity !== undefined) return { ok: false, problem: identity };
      const setColumns = Object.keys(intent.set);
      if (setColumns.length === 0) {
        return { ok: false, problem: { reason: "row-identity", message: "an update needs at least one edited column", intentIndex: index } };
      }
      const problem = checkColumns(intent.set) ?? forbiddenWrite(intent.set) ?? checkValues(intent.set, false);
      if (problem !== undefined) return { ok: false, problem };
      const originalColumns = Object.keys(intent.original).sort();
      const editedColumns = [...setColumns].sort();
      if (originalColumns.length !== editedColumns.length || originalColumns.some((name, position) => name !== editedColumns[position])) {
        return {
          ok: false,
          problem: {
            reason: "guard-missing",
            message: "every edited column needs its pre-edit value in original",
            intentIndex: index,
            columns: editedColumns,
          },
        };
      }
      const guard = checkValues(intent.original, true);
      if (guard !== undefined) return { ok: false, problem: guard };
    } else {
      const identity = checkKey(intent.key);
      if (identity !== undefined) return { ok: false, problem: identity };
    }

    if (intent.op !== "insert") {
      const rowKey = `${intent.schema}\u0000${intent.table}\u0000${sortedKey(intent.key, key.columns)}`;
      const previous = seenRows.get(rowKey);
      if (previous !== undefined) {
        return {
          ok: false,
          problem: {
            reason: "duplicate-row",
            message: `the batch touches the same row identity twice (${previous.op} at ${String(previous.index)})`,
            intentIndex: index,
          },
        };
      }
      seenRows.set(rowKey, { op: intent.op, index });
    }
  }

  // Cross-staged-row foreign keys (ticket 10 Q5): v1 does not resolve
  // dependencies between staged inserts, so a staged row that points at another
  // staged row is refused instead of failing later at 23503.
  for (const [index, intent] of intents.entries()) {
    if (intent.op !== "insert") continue;
    const facts = catalogs.get(tableKey(intent.schema, intent.table)) as WriteTableFacts;
    for (const fk of facts.foreignKeys) {
      const referenced = fk.columns.map(name => intent.values[name]);
      if (referenced.some(value => value === undefined || value === null)) continue;
      for (const [otherIndex, other] of intents.entries()) {
        if (otherIndex === index || other.op !== "insert") continue;
        if (other.schema !== fk.refSchema || other.table !== fk.refTable) continue;
        if (!fk.refColumns.every(name => name in other.values)) continue;
        if (fk.refColumns.every((name, position) => sameValue(other.values[name], referenced[position]))) {
          return {
            ok: false,
            problem: {
              reason: "cross-staged-fk",
              message: `${fk.columns.join(", ")} references another row staged in this batch; v1 cannot resolve that dependency`,
              intentIndex: index,
              columns: fk.columns,
            },
          };
        }
      }
    }
  }

  const ordered = [
    ...intents.map((intent, index) => ({ intent, index })).filter(entry => entry.intent.op === "insert"),
    ...intents.map((intent, index) => ({ intent, index })).filter(entry => entry.intent.op === "update"),
    ...intents.map((intent, index) => ({ intent, index })).filter(entry => entry.intent.op === "delete"),
  ];

  const statements: PlannedStatement[] = [];
  for (const { intent, index } of ordered) {
    const facts = catalogs.get(tableKey(intent.schema, intent.table)) as WriteTableFacts;
    const columns = columnMap(facts);
    const key = facts.key as WriteCatalogKeyWire;
    const target = `${quoteIdent(intent.schema)}.${quoteIdent(intent.table)}`;
    const values: unknown[] = [];
    const bind = (value: unknown, column: WriteColumnFacts): string => {
      const encoded = encodeValue(value, column);
      // Every value in this map was shape-checked above; a failure here would be
      // a programming error, not a client error.
      if (!encoded.ok) throw new Error(`value for ${column.name} was not validated`);
      values.push(encoded.value);
      return `$${String(values.length)}::${column.cast}`;
    };

    if (intent.op === "insert") {
      const names = facts.columns.filter(column => column.name in intent.values).map(column => column.name);
      const placeholders = names.map(name => bind(intent.values[name], columns.get(name) as WriteColumnFacts));
      const head =
        names.length === 0
          ? `INSERT INTO ${target} DEFAULT VALUES`
          : `INSERT INTO ${target} (${names.map(quoteIdent).join(", ")}) VALUES (${placeholders.join(", ")})`;
      const sql = `${head} RETURNING ${key.columns.map(quoteIdent).join(", ")}`;
      statements.push({ intentIndex: index, op: "insert", sql, values, returningColumns: key.columns });
    } else if (intent.op === "update") {
      const setNames = facts.columns.filter(column => column.name in intent.set).map(column => column.name);
      const assignments = setNames.map(name => `${quoteIdent(name)} = ${bind(intent.set[name], columns.get(name) as WriteColumnFacts)}`);
      const conditions = key.columns.map(name => `${quoteIdent(name)} = ${bind(intent.key[name], columns.get(name) as WriteColumnFacts)}`);
      for (const name of setNames) {
        conditions.push(`${quoteIdent(name)} IS NOT DISTINCT FROM ${bind(intent.original[name], columns.get(name) as WriteColumnFacts)}`);
      }
      const sql = `UPDATE ${target} SET ${assignments.join(", ")} WHERE ${conditions.join(" AND ")}`;
      statements.push({ intentIndex: index, op: "update", sql, values, returningColumns: [] });
    } else {
      const conditions = key.columns.map(name => `${quoteIdent(name)} = ${bind(intent.key[name], columns.get(name) as WriteColumnFacts)}`);
      const sql = `DELETE FROM ${target} WHERE ${conditions.join(" AND ")}`;
      statements.push({ intentIndex: index, op: "delete", sql, values, returningColumns: [] });
    }
  }

  return { ok: true, statements };
}

/** The batch text one history record keeps: every generated statement, no values. */
export function batchText(statements: readonly PlannedStatement[]): string {
  return statements.map(statement => statement.sql).join(";\n");
}

/* ------------------------------------------------------------------ parsing */

function nonEmptyString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

function readValueMap(value: unknown): Record<string, unknown> | undefined {
  if (!isRecord(value)) return undefined;
  return value;
}

function readOptions(value: unknown): WriteOptions | undefined | null {
  if (value === undefined || value === null) return undefined;
  if (!isRecord(value)) return null;
  const options: { statementTimeoutMs?: number; lockTimeoutMs?: number } = {};
  for (const name of ["statementTimeoutMs", "lockTimeoutMs"] as const) {
    const raw = value[name];
    if (raw === undefined) continue;
    if (typeof raw !== "number" || !Number.isInteger(raw) || raw <= 0) return null;
    options[name] = raw;
  }
  return options;
}

/**
 * Parse one `POST write` body.
 *
 * Shape problems are protocol errors (400). The union is enforced here: an
 * unknown `op` is a broken request, and the only fields a member carries are
 * the ones the union names — there is no place for SQL text to enter.
 * @param body - the request body.
 * @returns the parsed request or a message naming the shape problem.
 */
export function readWriteRequest(body: unknown): WriteRequest | string {
  if (!isRecord(body)) return "body must be an object";
  const entryId = nonEmptyString(body.entryId);
  if (entryId === undefined) return "entryId is required";
  const sessionId = nonEmptyString(body.sessionId);
  if (sessionId === undefined) return "sessionId is required";
  const executionId = nonEmptyString(body.executionId);
  if (executionId === undefined) return "executionId is required";
  const sqlSessionId = body.sqlSessionId === undefined ? undefined : body.sqlSessionId;
  if (sqlSessionId !== undefined && typeof sqlSessionId !== "string") return "sqlSessionId must be a string";
  const options = readOptions(body.options);
  if (options === null) return "options must carry positive integers";
  if (!Array.isArray(body.intents) || body.intents.length === 0) return "intents must be a non-empty array";

  const intents: WriteIntent[] = [];
  for (const [index, raw] of body.intents.entries()) {
    if (!isRecord(raw)) return `intents[${String(index)}] must be an object`;
    const op = raw.op;
    if (op !== "insert" && op !== "update" && op !== "delete") return `intents[${String(index)}].op must be insert, update or delete`;
    const schema = nonEmptyString(raw.schema);
    const table = nonEmptyString(raw.table);
    if (schema === undefined) return `intents[${String(index)}].schema is required`;
    if (table === undefined) return `intents[${String(index)}].table is required`;
    if (op === "insert") {
      const values = readValueMap(raw.values);
      if (values === undefined) return `intents[${String(index)}].values must be an object`;
      intents.push({ op, schema, table, values });
      continue;
    }
    const key = readValueMap(raw.key);
    if (key === undefined) return `intents[${String(index)}].key must be an object`;
    if (op === "update") {
      const set = readValueMap(raw.set);
      const original = readValueMap(raw.original);
      if (set === undefined) return `intents[${String(index)}].set must be an object`;
      if (original === undefined) return `intents[${String(index)}].original must be an object`;
      intents.push({ op, schema, table, key, set, original });
      continue;
    }
    intents.push({ op, schema, table, key });
  }

  return {
    entryId,
    sessionId,
    executionId,
    ...(sqlSessionId === undefined || sqlSessionId === "" ? {} : { sqlSessionId }),
    intents,
    ...(options === undefined ? {} : { options }),
  };
}

/* ------------------------------------------------------------------- service */

/** What the service needs from the host assembly. */
export interface WriteServiceOptions {
  readonly pools: PoolRegistry;
  readonly sessions: SqlSessionRegistry;
  readonly history: HistoryRecorderFace;
  readonly deps: WriteDeps;
  /** Id generator for internal bookkeeping (tests only). */
  readonly newId?: () => string;
}

/** One running batch, so `POST cancel` can find its connection. */
interface RunningWrite {
  readonly executionId: string;
  readonly lease: PoolLease;
  readonly client: PoolClientFace;
  cancelRequested: boolean;
}

/** A statement that matched no row; the batch is a conflict, not a success. */
class WriteConflictError extends Error {
  readonly intentIndex: number;

  constructor(intentIndex: number) {
    super("the row was changed or removed by another session");
    this.name = "WriteConflictError";
    this.intentIndex = intentIndex;
  }
}

/** Collect server notices for one batch, when the client supports the event. */
function collectNotices(client: PoolClientFace): { readonly notices: NoticeWire[]; readonly stop: () => void } {
  const notices: NoticeWire[] = [];
  const listener = (value: unknown): void => {
    if (!isRecord(value)) return;
    const message = typeof value.message === "string" ? value.message : undefined;
    if (message === undefined) return;
    notices.push({
      severity: typeof value.severity === "string" ? value.severity : "NOTICE",
      message,
      ...(typeof value.code === "string" ? { code: value.code } : {}),
    });
  };
  client.on?.("notice", listener as (value: never) => void);
  return {
    notices,
    stop: () => {
      client.removeListener?.("notice", listener as (value: never) => void);
    },
  };
}

/** Read one server setting's current value off a client (array rows). */
async function showSetting(client: PoolClientFace, name: string): Promise<string | undefined> {
  const result = (await client.query({ text: `SHOW ${name}`, rowMode: "array" })) as { readonly rows?: readonly unknown[] };
  const row = result.rows?.[0];
  return Array.isArray(row) && typeof row[0] === "string" ? row[0] : undefined;
}

/** Bounded COMMIT/ROLLBACK, the way a dead socket needs. */
async function settle(client: PoolClientFace, sql: "COMMIT" | "ROLLBACK"): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<false>(resolve => {
    timer = setTimeout(() => resolve(false), 5_000);
    timer.unref?.();
  });
  const settled = await Promise.race([client.query(sql).then(() => true).catch(() => false), deadline]);
  if (timer !== undefined) clearTimeout(timer);
  return settled;
}

/**
 * Build the write service.
 * @param options - pools, sessions, history, the registry seams and a clock.
 * @returns the service the routes call.
 */
export function createWriteService(options: WriteServiceOptions): WriteService {
  const { pools, sessions, history, deps } = options;
  const now = deps.now ?? ((): number => Date.now());
  const running = new Map<string, RunningWrite>();
  const settledIds = new Set<string>();

  const rememberSettled = (executionId: string): void => {
    settledIds.add(executionId);
    while (settledIds.size > SETTLED_ID_LIMIT) {
      const oldest = settledIds.values().next().value;
      if (oldest === undefined) break;
      settledIds.delete(oldest);
    }
  };

  const leaseFor = async (entryId: string): Promise<PoolLease | DomainErrorResponse> => {
    const entry = await deps.entryRecord(entryId);
    if (entry === undefined) return gatewayError("entry-not-found", `no entry ${entryId}`);
    const target = await deps.connectionTarget(entryId);
    if ("ok" in target) return target;
    return { entryId, target, readOnly: entry.readOnly };
  };

  const failureOf = (error: unknown, extra: { readonly failedIndex?: number; readonly repository: "unchanged" | "unknown"; readonly executionId?: string; readonly results?: readonly WriteResultWire[]; readonly session?: SqlSessionWire; readonly notices?: readonly NoticeWire[]; readonly durationMs?: number; readonly historyId?: string }): WriteFailure => {
    // Some call sites already hold a built gateway envelope (leases, session
    // refusals); only a thrown value has to be folded.
    const alreadyEnvelope =
      isRecord(error) && (error as { readonly ok?: unknown }).ok === false && isRecord((error as { readonly error?: unknown }).error);
    const envelope = alreadyEnvelope
      ? (error as unknown as DomainErrorResponse)
      : error instanceof WriteConflictError
        ? gatewayError("write-conflict", `${error.message}; refresh the grid and resubmit`, { reason: "row-not-matched", intentIndex: String(error.intentIndex) })
        : toDomainError(error);
    return {
      ...envelope,
      repository: extra.repository,
      ...(extra.failedIndex === undefined ? {} : { failedIndex: extra.failedIndex }),
      ...(extra.executionId === undefined ? {} : { executionId: extra.executionId }),
      ...(extra.results === undefined || extra.results.length === 0 ? {} : { results: extra.results }),
      ...(extra.session === undefined ? {} : { session: extra.session }),
      ...(extra.notices === undefined || extra.notices.length === 0 ? {} : { notices: extra.notices }),
      ...(extra.durationMs === undefined ? {} : { durationMs: extra.durationMs }),
      ...(extra.historyId === undefined ? {} : { historyId: extra.historyId }),
    };
  };

  const sessionWire = (record: SqlSessionRecord): SqlSessionWire => {
    const actual = sessions.transactionStatus(record);
    const status: TransactionStatus = actual === "T" && record.gatewayTransaction ? "I" : actual;
    return { sqlSessionId: record.sqlSessionId, transaction: { status } };
  };

  /** Record one write attempt; a recorder failure must never mask the answer. */
  const recordHistory = async (input: {
    readonly entryId: string;
    readonly sessionId: string;
    readonly startedAt: number;
    readonly sql: string;
    readonly status: "ok" | "error" | "canceled";
    readonly statementCount: number;
    readonly rowCount?: number;
    readonly sqlState?: string;
    readonly errorMessage?: string;
  }): Promise<string | undefined> => {
    try {
      const workspace = deps.workspaceOf === undefined ? undefined : await deps.workspaceOf(input.sessionId).catch(() => undefined);
      const record = await history.record({
        entryId: input.entryId,
        startedAt: input.startedAt,
        durationMs: Math.max(0, now() - input.startedAt),
        sql: input.sql,
        source: "data-write" satisfies HistorySource,
        status: input.status,
        statementCount: input.statementCount,
        parameterized: true,
        ...(input.rowCount === undefined ? {} : { rowCount: input.rowCount }),
        ...(input.sqlState === undefined ? {} : { sqlState: input.sqlState }),
        ...(input.errorMessage === undefined ? {} : { errorMessage: input.errorMessage }),
        ...(workspace === undefined ? {} : { workspace }),
      });
      return record.id;
    } catch {
      return undefined;
    }
  };

  return {
    executionExists(executionId) {
      return running.has(executionId) || settledIds.has(executionId);
    },

    async catalog(query) {
      const lease = await leaseFor(query.entryId);
      if ("ok" in lease) return lease;
      let client: PoolClientFace;
      try {
        client = await pools.acquire(lease);
      } catch (error) {
        if (error instanceof PoolError) return gatewayError(error.code, error.message);
        return toDomainError(error);
      }
      try {
        const facts = await loadTableFacts(client, query.schema, query.table);
        if (facts === undefined) {
          return gatewayError("invalid-write-intent", `table ${query.schema}.${query.table} is not in the catalog`, { reason: "unknown-table" });
        }
        return { ok: true, catalog: catalogWire(facts) };
      } catch (error) {
        if (error instanceof PoolError) return gatewayError(error.code, error.message);
        return toDomainError(error);
      } finally {
        client.release();
      }
    },

    async write(request) {
      const startedAt = now();
      const lease = await leaseFor(request.entryId);
      if ("ok" in lease) return { ok: false, body: failureOf(lease, { repository: "unchanged", executionId: request.executionId }) };

      // Pin (or reuse) the session before anything else: the catalog read, the
      // transaction and the response all have to describe one connection.
      let session: SqlSessionRecord | undefined;
      const explicit = request.sqlSessionId === undefined ? undefined : sessions.byId(request.sqlSessionId);
      if (request.sqlSessionId !== undefined && (explicit === undefined || explicit.entryId !== request.entryId)) {
        return {
          ok: false,
          body: failureOf(gatewayError("sql-session-not-found", `no SQL session ${request.sqlSessionId} on entry ${request.entryId}`), {
            repository: "unchanged",
            executionId: request.executionId,
          }),
        };
      }
      try {
        session = explicit ?? (await deps.openSession(lease, request.sessionId));
      } catch (error) {
        if (error instanceof PoolError) {
          return { ok: false, body: failureOf(gatewayError(error.code, error.message), { repository: "unchanged", executionId: request.executionId }) };
        }
        return { ok: false, body: failureOf(error, { repository: "unchanged", executionId: request.executionId }) };
      }
      // The pin can predate a readOnly flip on the entry. The GUC is the layer
      // that makes the database refuse the write, and it was applied when the
      // connection was checked out; a pin from the writable pool would carry
      // `off`. Re-pin through the readOnly pool before doing anything else, so
      // an entry edited to read-only cannot be written through an old session.
      if (lease.readOnly) {
        const pinned = await showSetting(session.client, "default_transaction_read_only").catch(() => undefined);
        if (pinned !== "on") {
          try {
            await sessions.close(session.sqlSessionId);
            session = await deps.openSession(lease, request.sessionId);
          } catch (error) {
            if (error instanceof PoolError) {
              return { ok: false, body: failureOf(gatewayError(error.code, error.message), { repository: "unchanged", executionId: request.executionId }) };
            }
            return { ok: false, body: failureOf(error, { repository: "unchanged", executionId: request.executionId }) };
          }
        }
      }

      if (session.degraded !== undefined) {
        const failed = session.degraded.failedGuc;
        return {
          ok: false,
          body: failureOf(
            gatewayError(
              "sql-session-degraded",
              `SQL session ${session.sqlSessionId} is blocked: the saved default ${failed.name} could not be applied (${failed.message}). ` +
                "Fix or clear that default in the session panel, then reopen the session.",
              { failedGuc: failed.name, ...(failed.sqlState === undefined ? {} : { sqlState: failed.sqlState }) },
            ),
            { repository: "unchanged", executionId: request.executionId, session: sessionWire(session) },
          ),
        };
      }

      // A cursor's gateway-owned transaction is settled first (it belongs to the
      // gateway, not the reader); a reader's own T/E transaction is never touched.
      if (sessions.transactionStatus(session) !== "I") {
        if (session.gatewayTransaction && deps.settleCursors !== undefined) {
          await deps.settleCursors(session.sqlSessionId);
        }
        if (sessions.transactionStatus(session) !== "I") {
          return {
            ok: false,
            body: failureOf(
              gatewayError(
                "write-requires-idle-session",
                "the SQL session has an open transaction; COMMIT or ROLLBACK it in the session panel, then submit again",
                { sqlSessionId: session.sqlSessionId },
              ),
              { repository: "unchanged", executionId: request.executionId, session: sessionWire(session) },
            ),
          };
        }
      }

      const client = session.client;
      sessions.touch(session);
      session.busy = true;
      const { notices, stop } = collectNotices(client);
      let executed: WriteResultWire[] = [];
      let statementCount = 0;
      let batchSql = "";
      let historyId: string | undefined;
      /** A session whose connection died is forgotten, not touched again. */
      let sessionDiscarded = false;
      const record: RunningWrite = { executionId: request.executionId, lease, client, cancelRequested: false };
      running.set(request.executionId, record);

      try {
        // The catalogs are read on this session, before BEGIN, so a validation
        // refusal never opens a transaction (ticket 08 S10's review assertion).
        const catalogs = new Map<string, WriteTableFacts>();
        const wanted = new Map<string, { readonly schema: string; readonly table: string }>();
        for (const intent of request.intents) wanted.set(tableKey(intent.schema, intent.table), { schema: intent.schema, table: intent.table });
        for (const { schema, table } of wanted.values()) {
          const facts = await loadTableFacts(client, schema, table);
          if (facts !== undefined) catalogs.set(tableKey(schema, table), facts);
        }

        const plan = planBatch(request.intents, catalogs);
        if (!plan.ok) {
          const problem = plan.problem;
          historyId = await recordHistory({
            entryId: request.entryId,
            sessionId: request.sessionId,
            startedAt,
            sql: "",
            status: "error",
            statementCount: 0,
            errorMessage: problem.message,
          });
          // Table-level refusals are `write-forbidden` (the grid should never
          // have offered the affordance); malformed intents are
          // `invalid-write-intent`. Both are pre-transaction answers.
          const forbidden =
            problem.reason === "no-row-identity" || problem.reason === "relkind" || problem.reason === "generated-column";
          return {
            ok: false,
            body: failureOf(
              gatewayError(forbidden ? "write-forbidden" : "invalid-write-intent", problem.message, {
                reason: problem.reason,
                ...(problem.intentIndex === undefined ? {} : { intentIndex: String(problem.intentIndex) }),
                ...(problem.columns === undefined ? {} : { columns: problem.columns.join(",") }),
              }),
              {
                repository: "unchanged",
                ...(problem.intentIndex === undefined ? {} : { failedIndex: problem.intentIndex }),
                executionId: request.executionId,
                session: sessionWire(session),
                durationMs: Math.max(0, now() - startedAt),
                ...(historyId === undefined ? {} : { historyId }),
              },
            ),
          };
        }

        const statements = plan.statements;
        batchSql = batchText(statements);

        // One explicit transaction (ticket 10 Q3). `gatewayTransaction` keeps
        // GET sql-session honest while the batch runs: the reader has no open
        // transaction, the gateway does.
        session.gatewayTransaction = true;
        let rollbackConfirmed = true;
        let failure: unknown;
        let failedIndex: number | undefined;
        /** The statement on the wire, so a failure names the intent it came from. */
        let current: PlannedStatement | undefined;
        try {
          await client.query("BEGIN");
          if (request.options?.statementTimeoutMs !== undefined) {
            await client.query({ text: "SELECT set_config('statement_timeout', $1, true)", values: [String(request.options.statementTimeoutMs)] });
          }
          if (request.options?.lockTimeoutMs !== undefined) {
            await client.query({ text: "SELECT set_config('lock_timeout', $1, true)", values: [String(request.options.lockTimeoutMs)] });
          }
          for (const statement of statements) {
            current = statement;
            const result = (await client.query({ text: statement.sql, values: [...statement.values], rowMode: "array" })) as DriverResultFace;
            current = undefined;
            const rowCount = typeof result.rowCount === "number" ? result.rowCount : null;
            if (statement.op === "update" && rowCount === 0) throw new WriteConflictError(statement.intentIndex);
            const returning = statement.returningColumns.length === 0 ? undefined : returningRow(result, statement.returningColumns);
            executed = [
              ...executed,
              {
                intentIndex: statement.intentIndex,
                op: statement.op,
                command: typeof result.command === "string" ? result.command : statement.op.toUpperCase(),
                rowCount,
                ...(returning === undefined ? {} : { returning }),
              },
            ];
            statementCount += 1;
          }
          await client.query("COMMIT");
        } catch (error) {
          failure = error;
          failedIndex = error instanceof WriteConflictError ? error.intentIndex : current?.intentIndex;
          const sqlState = sqlStateOf(error);
          rollbackConfirmed = connectionLost(sqlState) ? false : await settle(client, "ROLLBACK");
          if (!rollbackConfirmed) {
            // The connection's transaction state is unknown: keeping it pinned
            // would hand the next write a dead socket. Forget the session and
            // destroy its client; the answer still says repository unknown.
            sessions.discard(session.sqlSessionId);
            sessionDiscarded = true;
          }
        } finally {
          session.gatewayTransaction = false;
        }

        if (failure === undefined) {
          const rowTotal = executed.reduce((total, result) => total + (result.rowCount ?? 0), 0);
          historyId = await recordHistory({
            entryId: request.entryId,
            sessionId: request.sessionId,
            startedAt,
            sql: batchSql,
            status: "ok",
            statementCount,
            rowCount: rowTotal,
          });
          const body: WriteResponse = {
            ok: true,
            executionId: request.executionId,
            results: executed,
            session: sessionWire(session),
            ...(notices.length === 0 ? {} : { notices }),
            durationMs: Math.max(0, now() - startedAt),
            historyId: historyId ?? "",
          };
          return { ok: true, body };
        }

        const canceled = record.cancelRequested && sqlStateOf(failure) === "57014";
        const sqlState = sqlStateOf(failure);
        historyId = await recordHistory({
          entryId: request.entryId,
          sessionId: request.sessionId,
          startedAt,
          sql: batchSql,
          status: canceled ? "canceled" : "error",
          statementCount,
          ...(sqlState === undefined ? {} : { sqlState }),
          errorMessage: messageOf(failure),
        });
        const failureEnvelope = failureOf(failure, {
          repository: rollbackConfirmed ? "unchanged" : "unknown",
          ...(failedIndex === undefined ? {} : { failedIndex }),
          executionId: request.executionId,
          results: executed,
          session: sessionWire(session),
          notices,
          durationMs: Math.max(0, now() - startedAt),
          ...(historyId === undefined ? {} : { historyId }),
        });
        const marked: WriteFailure =
          canceled && failureEnvelope.error.kind === "pg"
            ? { ...failureEnvelope, error: { ...failureEnvelope.error, canceled: true } as PgErrorWire }
            : failureEnvelope;
        return { ok: false, body: marked };
      } catch (error) {
        // Catalog read or infrastructure failure before/around the transaction.
        if (error instanceof PoolError) {
          return { ok: false, body: failureOf(gatewayError(error.code, error.message), { repository: "unchanged", executionId: request.executionId }) };
        }
        historyId =
          historyId ??
          (await recordHistory({
            entryId: request.entryId,
            sessionId: request.sessionId,
            startedAt,
            sql: batchSql,
            status: "error",
            statementCount,
            errorMessage: messageOf(error),
          }));
        return {
          ok: false,
          body: failureOf(error, {
            repository: "unchanged",
            executionId: request.executionId,
            results: executed,
            session: sessionWire(session),
            notices,
            durationMs: Math.max(0, now() - startedAt),
            ...(historyId === undefined ? {} : { historyId }),
          }),
        };
      } finally {
        stop();
        running.delete(request.executionId);
        rememberSettled(request.executionId);
        session.busy = false;
        // A discarded session was forgotten by the registry; touching it would
        // schedule an idle timer on a record nothing can reach again.
        if (!sessionDiscarded) sessions.touch(session);
      }
    },

    async cancel(request) {
      const record = running.get(request.executionId);
      if (record === undefined) return { ok: true, accepted: false };
      const accepted = await pools.cancel(record.lease, record.client);
      if (accepted) record.cancelRequested = true;
      return { ok: true, accepted };
    },

    async close() {
      running.clear();
    },
  };
}

/** Map an INSERT's RETURNING row onto the key column names. */
function returningRow(result: DriverResultFace, columns: readonly string[]): Record<string, unknown> | undefined {
  const row = result.rows?.[0];
  if (!Array.isArray(row)) return undefined;
  const returning: Record<string, unknown> = {};
  for (const [index, name] of columns.entries()) returning[name] = row[index];
  return returning;
}
