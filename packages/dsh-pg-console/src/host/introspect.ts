/**
 * Schema introspection and the DDL preview.
 *
 * Two endpoints live here, both read-only:
 *
 * - `GET schema` serves four domains (tree, fk, completion, extensions) over
 *   `pg_catalog`. Its version is a fingerprint of the catalog rows, so a client
 *   that sends back the version it cached gets `unchanged` instead of a second
 *   copy of the tree. There is no server-side schema version counter in
 *   PostgreSQL; the fingerprint is the gateway's own judgement, which is why it
 *   covers every user schema regardless of the requested `scope`.
 * - `GET ddl` renders one object. A name alone does not identify a function
 *   overload, a constraint or a trigger, so the request carries the identity
 *   (`oid`/`args` for routines, `table` for per-table objects). Multiple
 *   matches are refused with the candidate list instead of picking one: showing
 *   another object's definition would be a silent lie.
 *
 * Everything is parameterized. The only strings ever interpolated into SQL are
 * the two fixed scope predicates below; schema/table/name values travel as
 * `$n` parameters and are compared by the catalog itself.
 */
import type {
  AmbiguousCandidateWire,
  ConnectionTarget,
  DdlKind,
  DdlObjectWire,
  DdlResponse,
  DomainErrorResponse,
  GatewayCode,
  SchemaCompletionWire,
  SchemaDataWire,
  SchemaDomain,
  SchemaExtensionsWire,
  SchemaFkWire,
  SchemaResponse,
  SchemaScope,
  SchemaTreeWire,
  SchemaUnchangedResponse,
} from "../shared.ts";
import { withPgClient, type PgClientFace, type PgLoader } from "./pg.ts";
import type { RegistryService } from "./registry.ts";

/** What the introspection service needs from the host. */
export interface IntrospectDeps {
  readonly registry: RegistryService;
  /** Driver loader override; the tests inject a fake. */
  readonly loadDriver?: PgLoader;
}

/** One `GET schema` request, already parsed by the route layer. */
export interface SchemaQuery {
  readonly entryId: string;
  readonly domain: SchemaDomain;
  readonly scope: SchemaScope;
  readonly knownVersion?: string;
}

/** One `GET ddl` request, already parsed by the route layer. */
export interface DdlQuery {
  readonly entryId: string;
  readonly kind: DdlKind;
  readonly schema: string;
  readonly name: string;
  readonly oid?: string;
  readonly args?: string;
  readonly table?: string;
}

/** The service face the route layer uses. */
export interface IntrospectService {
  schema(query: SchemaQuery): Promise<SchemaResponse | SchemaUnchangedResponse | DomainErrorResponse>;
  ddl(query: DdlQuery): Promise<DdlResponse | DomainErrorResponse>;
}

/** `public` is one schema; `all` is every schema the reader owns. */
function scopeSql(scope: SchemaScope, column: string): string {
  return scope === "public"
    ? `${column} = 'public'`
    : `${column} not in ('pg_catalog', 'information_schema') and ${column} not like 'pg_temp%' and ${column} not like 'pg_toast%'`;
}

/**
 * The catalog fingerprint.
 *
 * One aggregate over the catalog rows of every user schema: the row hashes are
 * sorted before being combined, so two runs over the same catalog produce the
 * same string (probe: three byte-identical runs, 7.6ms warm on the reference
 * database). Renames, replaced view bodies, default changes, constraint/index
 * changes, trigger definitions and comments are all in the hash. Function
 * bodies are not (only the oid and signature are); the DDL preview reads those
 * live. A user trigger has no row in any other hashed catalog, so `pg_trigger`
 * has its own branch: without it a CREATE TRIGGER would look like `unchanged`.
 */
const FINGERPRINT_SQL = `
with user_ns as (
  select oid from pg_namespace
  where nspname not in ('pg_catalog','information_schema')
    and nspname not like 'pg_temp%' and nspname not like 'pg_toast%'
), user_rel as (
  select c.oid from pg_class c
  where c.relnamespace in (select oid from user_ns)
    and c.relkind in ('r','v','m','p','c','f','i','S')
), user_obj as (
  select oid from user_rel
  union select oid from pg_type where typnamespace in (select oid from user_ns)
  union select oid from pg_proc where pronamespace in (select oid from user_ns)
  union select oid from user_ns
)
select md5(coalesce(string_agg(h, ',' order by h), '')) as fingerprint
from (
  select md5('n:'||oid||':'||nspname) as h from pg_namespace where oid in (select oid from user_ns)
  union all
  select md5('c:'||c.oid||':'||c.relname||':'||c.relkind::text||':'||c.relnamespace||':'||c.relpersistence::text||':'||coalesce(c.reloptions::text,'')||':'||c.reltablespace)
    from pg_class c where c.oid in (select oid from user_rel)
  union all
  select md5('a:'||a.attrelid||':'||a.attnum||':'||a.attname||':'||a.atttypid||':'||a.atttypmod||':'||a.attnotnull||':'||a.atthasdef||':'||a.attidentity::text||':'||a.attgenerated::text||':'||a.attstorage::text||':'||a.attcollation)
    from pg_attribute a
    where a.attrelid in (select oid from user_rel) and a.attnum > 0 and not a.attisdropped
  union all
  select md5('t:'||t.oid||':'||t.typname||':'||t.typtype::text||':'||t.typnamespace)
    from pg_type t where t.typnamespace in (select oid from user_ns)
  union all
  select md5('e:'||e.enumtypid||':'||e.enumsortorder||':'||e.enumlabel)
    from pg_enum e where e.enumtypid in (select oid from pg_type where typnamespace in (select oid from user_ns))
  union all
  select md5('p:'||p.oid||':'||p.proname||':'||p.pronamespace||':'||p.proargtypes::text||':'||p.prorettype||':'||p.prokind::text)
    from pg_proc p where p.pronamespace in (select oid from user_ns)
  union all
  select md5('k:'||k.oid||':'||k.conname||':'||k.contype::text||':'||k.conrelid||':'||k.confrelid||':'||k.conkey::text||':'||k.confkey::text||':'||k.condeferrable||':'||k.condeferred||':'||k.convalidated)
    from pg_constraint k where k.connamespace in (select oid from user_ns)
  union all
  select md5('d:'||d.adrelid||':'||d.adnum||':'||coalesce(pg_get_expr(d.adbin, d.adrelid),''))
    from pg_attrdef d where d.adrelid in (select oid from user_rel)
  union all
  select md5('r:'||r.ev_class||':'||r.oid||':'||coalesce(pg_get_ruledef(r.oid),''))
    from pg_rewrite r where r.ev_class in (select oid from user_rel)
  union all
  select md5('i:'||x.indexrelid||':'||x.indrelid||':'||x.indkey::text||':'||x.indoption::text||':'||x.indcollation::text||':'||x.indisunique||':'||x.indisprimary||':'||x.indisvalid||':'||coalesce(pg_get_expr(x.indexprs, x.indrelid),'')||':'||coalesce(pg_get_expr(x.indpred, x.indrelid),''))
    from pg_index x where x.indrelid in (select oid from user_rel)
  union all
  select md5('tg:'||t.oid||':'||t.tgrelid||':'||t.tgname||':'||t.tgfoid||':'||t.tgtype::text||':'||t.tgenabled::text||':'||coalesce(pg_get_triggerdef(t.oid),''))
    from pg_trigger t
    where t.tgrelid in (select oid from user_rel) and not t.tgisinternal
  union all
  select md5('cm:'||d.classoid||':'||d.objoid||':'||d.objsubid||':'||d.description)
    from pg_description d where d.objoid in (select oid from user_obj)
) parts`;

type Row = Readonly<Record<string, unknown>>;

function isRecord(value: unknown): value is Row {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function rowsOf(result: { readonly rows: readonly unknown[] }): Row[] {
  return result.rows.filter(isRecord);
}

function textOf(row: Row, key: string): string {
  const value = row[key];
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}

function textOrNull(row: Row, key: string): string | null {
  const value = row[key];
  return typeof value === "string" ? value : null;
}

function boolOf(row: Row, key: string): boolean {
  return row[key] === true;
}

function numberOf(row: Row, key: string): number {
  const value = row[key];
  return typeof value === "number" ? value : Number(value ?? 0);
}

function numberArrayOf(row: Row, key: string): number[] {
  const value = row[key];
  return Array.isArray(value) ? value.map(item => Number(item)) : [];
}

/**
 * Parse PostgreSQL's array literal, quotes and escapes included.
 *
 * Column names may contain commas or quotes, so splitting on `,` would corrupt
 * exactly the names a reader is least able to guess.
 */
function parseArrayLiteral(text: string): string[] {
  const body = text.startsWith("{") && text.endsWith("}") ? text.slice(1, -1) : text;
  if (body === "") return [];
  const out: string[] = [];
  let current = "";
  let quoted = false;
  for (let index = 0; index < body.length; index += 1) {
    const char = body[index];
    if (quoted) {
      if (char === "\\") {
        current += body[index + 1] ?? "";
        index += 1;
      } else if (char === '"') {
        if (body[index + 1] === '"') {
          current += '"';
          index += 1;
        } else {
          quoted = false;
        }
      } else {
        current += char ?? "";
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      out.push(current);
      current = "";
    } else {
      current += char ?? "";
    }
  }
  out.push(current);
  return out;
}

/**
 * Read a text array, whether the driver parsed it or handed back its literal.
 *
 * `array_agg(a.attname)` is `name[]`, and `pg-types` registers no parser for
 * that OID, so the value arrives as PostgreSQL's `{a,b}` literal. The query
 * casts to `text[]` (which is parsed), and this helper still accepts the
 * literal: a driver or cast change that silently emptied the completion domain
 * is invisible to a shape test whose fake driver returned a real array.
 */
function textArrayOf(row: Row, key: string): string[] {
  const value = row[key];
  if (Array.isArray(value)) return value.map(item => String(item));
  if (typeof value === "string") return parseArrayLiteral(value);
  return [];
}

/** Quote one identifier the way PostgreSQL echoes it back. */
function quoteIdent(name: string): string {
  return `"${name.replace(/"/gu, '""')}"`;
}

/** Quote one string literal. */
function quoteLiteral(value: string): string {
  return `'${value.replace(/'/gu, "''")}'`;
}

/** One qualified name, quoted. */
function qualified(schema: string, name: string): string {
  return `${quoteIdent(schema)}.${quoteIdent(name)}`;
}

/** Strip the trailing statement terminator a definition function may carry. */
function statementBody(text: string): string {
  return text.trim().replace(/;+$/u, "");
}

function refuse(code: GatewayCode, message: string, extra: { readonly context?: Record<string, string>; readonly candidates?: readonly AmbiguousCandidateWire[] } = {}): DomainErrorResponse {
  return {
    ok: false,
    error: {
      kind: "gateway",
      code,
      message,
      ...(extra.context === undefined ? {} : { context: extra.context }),
      ...(extra.candidates === undefined ? {} : { candidates: extra.candidates }),
    },
  };
}

function undefinedObject(message: string): DomainErrorResponse {
  return refuse("undefined-object", message);
}

function ambiguousObject(message: string, candidates: readonly AmbiguousCandidateWire[]): DomainErrorResponse {
  return refuse("ambiguous-object", message, { candidates });
}

/**
 * The tree domain: nine arrays, one query each.
 *
 * The queries run one after another on the same connection. `pg` queues
 * concurrent calls on one client today but deprecates it (a single connection
 * executes one statement at a time anyway), and the reference probe measured the
 * whole set at ~21ms sequential, so there is nothing to win by overlapping them.
 */
async function loadTree(client: PgClientFace, scope: SchemaScope): Promise<SchemaTreeWire> {
  const ns = scopeSql(scope, "n.nspname");
  const indexNs = scopeSql(scope, "schemaname");

  const tables = await client.query(
    `select n.nspname as "schema", c.relname as "name", c.relkind::text as "kind",
            obj_description(c.oid, 'pg_class') as "comment"
     from pg_class c join pg_namespace n on n.oid = c.relnamespace
     where ${ns} and c.relkind in ('r','v','m','p')
     order by 1, 2`,
  );
  const columns = await client.query(
    `select n.nspname as "schema", c.relname as "table", a.attname as "name",
            format_type(a.atttypid, a.atttypmod) as "type",
            a.attnotnull as "notNull",
            pg_get_expr(d.adbin, d.adrelid) as "default",
            a.attidentity::text as "identity",
            a.attgenerated::text as "generated",
            col_description(c.oid, a.attnum) as "comment"
     from pg_attribute a
     join pg_class c on c.oid = a.attrelid
     join pg_namespace n on n.oid = c.relnamespace
     left join pg_attrdef d on d.adrelid = a.attrelid and d.adnum = a.attnum
     where ${ns} and c.relkind in ('r','v','m','p') and a.attnum > 0 and not a.attisdropped
     order by 1, 2, a.attnum`,
  );
  const constraints = await client.query(
    `select n.nspname as "schema", c.relname as "table", k.conname as "name",
            k.contype::text as "kind", pg_get_constraintdef(k.oid) as "def", k.oid::text as "oid"
     from pg_constraint k
     join pg_class c on c.oid = k.conrelid
     join pg_namespace n on n.oid = c.relnamespace
     where ${ns}
     order by 1, 2, 3`,
  );
  const indexes = await client.query(
    `select schemaname as "schema", tablename as "table", indexname as "name", indexdef as "def"
     from pg_indexes where ${indexNs}
     order by 1, 2, 3`,
  );
  const functions = await client.query(
    `select n.nspname as "schema", p.proname as "name",
            pg_get_function_arguments(p.oid) as "args",
            pg_get_function_result(p.oid) as "result",
            p.prokind::text as "kind", p.oid::text as "oid",
            case when p.prokind in ('f','p') then pg_get_functiondef(p.oid) else null end as "def"
     from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where ${ns}
     order by 1, 2`,
  );
  const enums = await client.query(
    `select n.nspname as "schema", t.typname as "name", e.enumlabel as "label", e.enumsortorder as "ord"
     from pg_enum e
     join pg_type t on t.oid = e.enumtypid
     join pg_namespace n on n.oid = t.typnamespace
     where ${ns}
     order by 1, 2, 4`,
  );
  const sequences = await client.query(
    `select s.schemaname as "schema", s.sequencename as "name", s.data_type::text as "dataType",
            obj_description(c.oid, 'pg_class') as "comment"
     from pg_sequences s
     join pg_namespace n on n.nspname = s.schemaname
     join pg_class c on c.relnamespace = n.oid and c.relname = s.sequencename and c.relkind = 'S'
     where ${ns}
     order by 1, 2`,
  );
  const triggers = await client.query(
    `select n.nspname as "schema", c.relname as "table", t.tgname as "name",
            pg_get_triggerdef(t.oid) as "def"
     from pg_trigger t
     join pg_class c on c.oid = t.tgrelid
     join pg_namespace n on n.oid = c.relnamespace
     where ${ns} and not t.tgisinternal
     order by 1, 2, 3`,
  );
  const types = await client.query(
    `select n.nspname as "schema", t.typname as "name", t.typtype::text as "kind",
            obj_description(t.oid, 'pg_type') as "comment"
     from pg_type t join pg_namespace n on n.oid = t.typnamespace
     where ${ns}
       and t.typtype in ('b','c','d','r','m')
       and t.typcategory <> 'A'
       and (t.typrelid = 0 or exists (
         select 1 from pg_class rc where rc.oid = t.typrelid and rc.relkind = 'c'
       ))
     order by 1, 2`,
  );

  return {
    tables: rowsOf(tables).map(row => ({
      schema: textOf(row, "schema"),
      name: textOf(row, "name"),
      kind: (textOf(row, "kind") as "r" | "v" | "m" | "p") ?? "r",
      comment: textOrNull(row, "comment"),
    })),
    columns: rowsOf(columns).map(row => ({
      schema: textOf(row, "schema"),
      table: textOf(row, "table"),
      name: textOf(row, "name"),
      type: textOf(row, "type"),
      notNull: boolOf(row, "notNull"),
      default: textOrNull(row, "default"),
      identity: (textOf(row, "identity") as "" | "a" | "d") ?? "",
      generated: (textOf(row, "generated") as "" | "s") ?? "",
      comment: textOrNull(row, "comment"),
    })),
    constraints: rowsOf(constraints).map(row => ({
      schema: textOf(row, "schema"),
      table: textOf(row, "table"),
      name: textOf(row, "name"),
      kind: (textOf(row, "kind") as "p" | "u" | "f" | "c" | "t" | "x") ?? "c",
      def: textOf(row, "def"),
      oid: textOf(row, "oid"),
    })),
    indexes: rowsOf(indexes).map(row => ({
      schema: textOf(row, "schema"),
      table: textOf(row, "table"),
      name: textOf(row, "name"),
      def: textOf(row, "def"),
    })),
    functions: rowsOf(functions).map(row => ({
      schema: textOf(row, "schema"),
      name: textOf(row, "name"),
      args: textOf(row, "args"),
      result: textOf(row, "result"),
      kind: (textOf(row, "kind") as "f" | "p" | "a" | "w") ?? "f",
      oid: textOf(row, "oid"),
      def: textOrNull(row, "def"),
    })),
    enums: rowsOf(enums).map(row => ({
      schema: textOf(row, "schema"),
      name: textOf(row, "name"),
      label: textOf(row, "label"),
      ord: numberOf(row, "ord"),
    })),
    sequences: rowsOf(sequences).map(row => ({
      schema: textOf(row, "schema"),
      name: textOf(row, "name"),
      dataType: textOf(row, "dataType"),
      comment: textOrNull(row, "comment"),
    })),
    triggers: rowsOf(triggers).map(row => ({
      schema: textOf(row, "schema"),
      table: textOf(row, "table"),
      name: textOf(row, "name"),
      def: textOf(row, "def"),
    })),
    types: rowsOf(types).map(row => ({
      schema: textOf(row, "schema"),
      name: textOf(row, "name"),
      kind: (textOf(row, "kind") as "b" | "c" | "d" | "r" | "m") ?? "b",
      comment: textOrNull(row, "comment"),
    })),
  };
}

/** The foreign-key edges the graph view consumes. */
async function loadFk(client: PgClientFace, scope: SchemaScope): Promise<SchemaFkWire> {
  const ns = scopeSql(scope, "n.nspname");
  const result = await client.query(
    `select n.nspname as "schema", c.relname as "table", k.conname as "name",
            k.conkey as "cols", fn.nspname as "refSchema",
            fc.relname as "refTable", k.confkey as "refCols"
     from pg_constraint k
     join pg_class c on c.oid = k.conrelid
     join pg_namespace n on n.oid = c.relnamespace
     join pg_class fc on fc.oid = k.confrelid
     join pg_namespace fn on fn.oid = fc.relnamespace
     where k.contype = 'f' and ${ns}
     order by 1, 2, 3`,
  );
  return {
    edges: rowsOf(result).map(row => ({
      schema: textOf(row, "schema"),
      table: textOf(row, "table"),
      name: textOf(row, "name"),
      cols: numberArrayOf(row, "cols"),
      refSchema: textOf(row, "refSchema"),
      refTable: textOf(row, "refTable"),
      refCols: numberArrayOf(row, "refCols"),
    })),
  };
}

/**
 * The completion domain, already nested the way `schemaCompletionSource` wants.
 *
 * Grouped here rather than in the editor so the client has no mapping step to
 * invent later: the wire shape is the extension's own shape.
 */
async function loadCompletion(client: PgClientFace, scope: SchemaScope): Promise<SchemaCompletionWire> {
  const ns = scopeSql(scope, "n.nspname");
  const result = await client.query(
    `select n.nspname as "schema", c.relname as "table",
            array_agg(a.attname::text order by a.attnum) as "columns"
     from pg_attribute a
     join pg_class c on c.oid = a.attrelid
     join pg_namespace n on n.oid = c.relnamespace
     where ${ns} and c.relkind in ('r','v','m','p') and a.attnum > 0 and not a.attisdropped
     group by 1, 2
     order by 1, 2`,
  );
  const nested: Record<string, Record<string, string[]>> = {};
  for (const row of rowsOf(result)) {
    const schema = textOf(row, "schema");
    const table = textOf(row, "table");
    (nested[schema] ??= {})[table] = textArrayOf(row, "columns");
  }
  return nested;
}

/** The installed-extension list; library-level, so `scope` does not apply. */
async function loadExtensions(client: PgClientFace): Promise<SchemaExtensionsWire> {
  const result = await client.query(
    `select e.extname as "name", e.extversion as "version", n.nspname as "schema"
     from pg_extension e join pg_namespace n on n.oid = e.extnamespace
     order by 1`,
  );
  return {
    extensions: rowsOf(result).map(row => ({
      name: textOf(row, "name"),
      version: textOf(row, "version"),
      schema: textOf(row, "schema"),
    })),
  };
}

/** Load one domain's payload. */
async function loadDomain(client: PgClientFace, domain: SchemaDomain, scope: SchemaScope): Promise<SchemaDataWire> {
  switch (domain) {
    case "tree":
      return { domain, data: await loadTree(client, scope) };
    case "fk":
      return { domain, data: await loadFk(client, scope) };
    case "completion":
      return { domain, data: await loadCompletion(client, scope) };
    case "extensions":
      return { domain, data: await loadExtensions(client) };
  }
}

async function fingerprint(client: PgClientFace): Promise<string> {
  const result = await client.query(FINGERPRINT_SQL);
  const row = rowsOf(result)[0];
  return row === undefined ? "" : textOf(row, "fingerprint");
}

/** One resolved catalog object behind a `GET ddl` request. */
interface ResolvedObject {
  readonly object: DdlObjectWire;
  readonly ddl: string;
  readonly source: "catalog-function" | "reconstructed";
}

/** Look up a relation by schema + name and check its relkind. */
async function resolveRelation(
  client: PgClientFace,
  query: DdlQuery,
  relkinds: readonly string[],
): Promise<{ readonly oid: string; readonly relkind: string; readonly comment: string | null } | DomainErrorResponse> {
  const result = await client.query(
    `select c.oid::text as "oid", c.relkind::text as "kind", obj_description(c.oid, 'pg_class') as "comment"
     from pg_class c join pg_namespace n on n.oid = c.relnamespace
     where n.nspname = $1 and c.relname = $2 and c.relkind in (${relkinds.map(kind => `'${kind}'`).join(",")})`,
    [query.schema, query.name],
  );
  const row = rowsOf(result)[0];
  if (row === undefined) {
    return undefinedObject(`no ${query.kind} ${query.schema}.${query.name}`);
  }
  return { oid: textOf(row, "oid"), relkind: textOf(row, "kind"), comment: textOrNull(row, "comment") };
}

/** Rebuild a table definition from the catalog; PostgreSQL has no pg_get_tabledef. */
async function tableDdl(client: PgClientFace, query: DdlQuery, oid: string, comment: string | null): Promise<string> {
  const columns = await client.query(
    `select a.attname as "name", format_type(a.atttypid, a.atttypmod) as "type",
            a.attnotnull as "notNull", pg_get_expr(d.adbin, d.adrelid) as "default",
            a.attidentity::text as "identity", a.attgenerated::text as "generated",
            col_description(a.attrelid, a.attnum) as "comment"
     from pg_attribute a
     left join pg_attrdef d on d.adrelid = a.attrelid and d.adnum = a.attnum
     where a.attrelid = $1::oid and a.attnum > 0 and not a.attisdropped
     order by a.attnum`,
    [oid],
  );
  const constraints = await client.query(
    `select k.conname as "name", pg_get_constraintdef(k.oid) as "def"
     from pg_constraint k where k.conrelid = $1::oid order by k.conname`,
    [oid],
  );
  const indexes = await client.query(
    `select ic.relname as "name", pg_get_indexdef(i.indexrelid) as "def"
     from pg_index i join pg_class ic on ic.oid = i.indexrelid
     where i.indrelid = $1::oid
       and not exists (select 1 from pg_constraint k where k.conindid = i.indexrelid)
     order by 1`,
    [oid],
  );
  const partkey = await client.query(
    `select case when c.relkind = 'p' then pg_get_partkeydef(c.oid) else null end as "partkey"
     from pg_class c where c.oid = $1::oid`,
    [oid],
  );

  const lines: string[] = [];
  for (const row of rowsOf(columns)) {
    const identity = textOf(row, "identity");
    const generated = textOf(row, "generated");
    const fallback = textOrNull(row, "default");
    const parts = [quoteIdent(textOf(row, "name")), textOf(row, "type")];
    if (identity === "a") parts.push("GENERATED ALWAYS AS IDENTITY");
    else if (identity === "d") parts.push("GENERATED BY DEFAULT AS IDENTITY");
    if (generated === "s" && fallback !== null) parts.push(`GENERATED ALWAYS AS (${fallback}) STORED`);
    else if (identity === "" && fallback !== null) parts.push(`DEFAULT ${fallback}`);
    if (boolOf(row, "notNull")) parts.push("NOT NULL");
    lines.push(`  ${parts.join(" ")}`);
  }
  for (const row of rowsOf(constraints)) {
    lines.push(`  CONSTRAINT ${quoteIdent(textOf(row, "name"))} ${textOf(row, "def")}`);
  }

  const partkeyRow = rowsOf(partkey)[0];
  const partkeyText = partkeyRow === undefined ? null : textOrNull(partkeyRow, "partkey");
  const statements = [
    `CREATE TABLE ${qualified(query.schema, query.name)} (\n${lines.join(",\n")}\n)${partkeyText === null ? "" : `\nPARTITION BY ${partkeyText}`};`,
  ];
  for (const row of rowsOf(indexes)) {
    statements.push(`${statementBody(textOf(row, "def"))};`);
  }
  if (comment !== null) {
    statements.push(`COMMENT ON TABLE ${qualified(query.schema, query.name)} IS ${quoteLiteral(comment)};`);
  }
  for (const row of rowsOf(columns)) {
    const columnComment = textOrNull(row, "comment");
    if (columnComment !== null) {
      statements.push(
        `COMMENT ON COLUMN ${qualified(query.schema, query.name)}.${quoteIdent(textOf(row, "name"))} IS ${quoteLiteral(columnComment)};`,
      );
    }
  }
  return statements.join("\n\n");
}

/** Render a view or materialized view through its own definition function. */
async function viewDdl(client: PgClientFace, query: DdlQuery, oid: string, comment: string | null): Promise<string> {
  const result = await client.query(`select pg_get_viewdef($1::oid, true) as "def"`, [oid]);
  const row = rowsOf(result)[0];
  const body = row === undefined ? "" : statementBody(textOf(row, "def"));
  const keyword = query.kind === "matview" ? "CREATE MATERIALIZED VIEW" : "CREATE VIEW";
  const statements = [`${keyword} ${qualified(query.schema, query.name)} AS\n${body};`];
  if (comment !== null) {
    statements.push(`COMMENT ON ${query.kind === "matview" ? "MATERIALIZED VIEW" : "VIEW"} ${qualified(query.schema, query.name)} IS ${quoteLiteral(comment)};`);
  }
  return statements.join("\n\n");
}

/** One routine row, from the identity query. */
interface RoutineRow {
  readonly oid: string;
  readonly kind: string;
  readonly args: string;
  readonly def: string | null;
}

/**
 * Resolve a routine by oid, by argument signature, or (when unique) by name.
 *
 * `schema + name` alone is not an identity: overloads share it. The candidates
 * carry the identity arguments so the reader can pick one in the UI.
 */
async function resolveRoutine(client: PgClientFace, query: DdlQuery): Promise<RoutineRow[] | DomainErrorResponse> {
  const kinds = query.kind === "procedure" ? ["p"] : ["f", "a", "w"];
  const result = await client.query(
    `select p.oid::text as "oid", p.prokind::text as "kind",
            pg_get_function_identity_arguments(p.oid) as "args",
            case when p.prokind in ('f','p') then pg_get_functiondef(p.oid) else null end as "def"
     from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = $1 and p.proname = $2 and p.prokind in (${kinds.map(kind => `'${kind}'`).join(",")})
     order by p.oid`,
    [query.schema, query.name],
  );
  let rows = rowsOf(result).map(row => ({
    oid: textOf(row, "oid"),
    kind: textOf(row, "kind"),
    args: textOf(row, "args"),
    def: textOrNull(row, "def"),
  }));
  if (query.oid !== undefined) {
    rows = rows.filter(row => row.oid === query.oid);
    if (rows.length === 0) {
      return undefinedObject(`no ${query.kind} ${query.schema}.${query.name} with oid ${query.oid}`);
    }
    return rows;
  }
  if (query.args !== undefined) {
    rows = rows.filter(row => row.args === query.args);
    if (rows.length === 0) {
      return undefinedObject(`no ${query.kind} ${query.schema}.${query.name}(${query.args})`);
    }
    return rows;
  }
  if (rows.length === 0) return undefinedObject(`no ${query.kind} ${query.schema}.${query.name}`);
  if (rows.length > 1) {
    return ambiguousObject(
      `${rows.length} overloads of ${query.schema}.${query.name} match; pass oid or args`,
      rows.map(row => ({ oid: row.oid, args: row.args })),
    );
  }
  return rows;
}

/** Render one routine, refusing aggregates and window functions honestly. */
function routineDdl(query: DdlQuery, row: RoutineRow): ResolvedObject | DomainErrorResponse {
  if (row.def === null) {
    const kindName = row.kind === "a" ? "an aggregate function" : row.kind === "w" ? "a window function" : "a routine";
    return refuse(
      "ddl-unavailable",
      `${query.schema}.${query.name} is ${kindName}; PostgreSQL has no definition function for it`,
      { context: { prokind: row.kind } },
    );
  }
  return {
    object: {
      kind: query.kind,
      schema: query.schema,
      name: query.name,
      oid: row.oid,
      ...(row.args === "" ? {} : { args: row.args }),
    } as DdlObjectWire,
    ddl: `${statementBody(row.def)};`,
    source: "catalog-function",
  };
}

/** Render an index through `pg_get_indexdef`. */
async function indexDdl(client: PgClientFace, query: DdlQuery): Promise<ResolvedObject | DomainErrorResponse> {
  const result = await client.query(
    `select c.oid::text as "oid", pg_get_indexdef(c.oid) as "def"
     from pg_class c join pg_namespace n on n.oid = c.relnamespace
     where n.nspname = $1 and c.relname = $2 and c.relkind = 'i'`,
    [query.schema, query.name],
  );
  const row = rowsOf(result)[0];
  if (row === undefined) return undefinedObject(`no index ${query.schema}.${query.name}`);
  return {
    object: { kind: "index", schema: query.schema, name: query.name, oid: textOf(row, "oid") },
    ddl: `${statementBody(textOf(row, "def"))};`,
    source: "catalog-function",
  };
}

/** One constraint or trigger candidate row. */
interface PerTableRow {
  readonly oid: string;
  readonly relid: string;
  readonly schema: string;
  readonly table: string;
  readonly name: string;
  readonly def: string;
}

/**
 * Resolve a per-table object (constraint or trigger).
 *
 * The catalog makes these names unique per table, not per schema. With a table
 * the answer is unique; without one, multiple matches are returned as
 * candidates rather than guessed.
 */
async function resolvePerTable(
  client: PgClientFace,
  query: DdlQuery,
  source: "pg_constraint" | "pg_trigger",
): Promise<PerTableRow | DomainErrorResponse> {
  const sql =
    source === "pg_constraint"
      ? `select k.oid::text as "oid", k.conrelid::text as "relid", n.nspname as "schema",
                c.relname as "table", k.conname as "name", pg_get_constraintdef(k.oid) as "def"
         from pg_constraint k
         join pg_class c on c.oid = k.conrelid
         join pg_namespace n on n.oid = c.relnamespace
         where n.nspname = $1 and k.conname = $2
         order by 1`
      : `select t.oid::text as "oid", t.tgrelid::text as "relid", n.nspname as "schema",
                c.relname as "table", t.tgname as "name", pg_get_triggerdef(t.oid) as "def"
         from pg_trigger t
         join pg_class c on c.oid = t.tgrelid
         join pg_namespace n on n.oid = c.relnamespace
         where n.nspname = $1 and t.tgname = $2 and not t.tgisinternal
         order by 1`;
  const result = await client.query(sql, [query.schema, query.name]);
  let rows = rowsOf(result).map(row => ({
    oid: textOf(row, "oid"),
    relid: textOf(row, "relid"),
    schema: textOf(row, "schema"),
    table: textOf(row, "table"),
    name: textOf(row, "name"),
    def: textOf(row, "def"),
  }));
  if (query.table !== undefined) {
    rows = rows.filter(row => row.table === query.table);
    if (rows.length === 0) {
      return undefinedObject(`no ${query.kind} ${query.schema}.${query.name} on table ${query.table}`);
    }
    return rows[0] as PerTableRow;
  }
  if (rows.length === 0) return undefinedObject(`no ${query.kind} ${query.schema}.${query.name}`);
  if (rows.length > 1) {
    return ambiguousObject(
      `${rows.length} tables carry a ${query.kind} named ${query.schema}.${query.name}; pass table`,
      rows.map(row => ({ relid: row.relid, schema: row.schema, name: row.name, table: row.table })),
    );
  }
  return rows[0] as PerTableRow;
}

/** Rebuild a sequence definition and its ownership from the catalog. */
async function sequenceDdl(client: PgClientFace, query: DdlQuery, oid: string, comment: string | null): Promise<string> {
  const values = await client.query(
    `select s.data_type::text as "dataType", s.start_value::text as "start",
            s.min_value::text as "min", s.max_value::text as "max",
            s.increment_by::text as "increment", s.cycle as "cycle", s.cache_size::text as "cache"
     from pg_sequences s join pg_namespace n on n.nspname = s.schemaname
     where n.nspname = $1 and s.sequencename = $2`,
    [query.schema, query.name],
  );
  const owner = await client.query(
    `select tn.nspname as "schema", tc.relname as "table", a.attname as "column"
     from pg_depend d
     join pg_class tc on tc.oid = d.refobjid
     join pg_namespace tn on tn.oid = tc.relnamespace
     join pg_attribute a on a.attrelid = d.refobjid and a.attnum = d.refobjsubid
     where d.objid = $1::oid and d.classid = 'pg_class'::regclass
       and d.refclassid = 'pg_class'::regclass and d.deptype = 'a'`,
    [oid],
  );
  const row = rowsOf(values)[0];
  if (row === undefined) return `-- sequence ${query.schema}.${query.name} disappeared during introspection`;
  const lines = [
    `CREATE SEQUENCE ${qualified(query.schema, query.name)}`,
    `    AS ${textOf(row, "dataType")}`,
    `    START WITH ${textOf(row, "start")}`,
    `    INCREMENT BY ${textOf(row, "increment")}`,
    `    MINVALUE ${textOf(row, "min")}`,
    `    MAXVALUE ${textOf(row, "max")}`,
    `    CACHE ${textOf(row, "cache")}`,
    `    ${boolOf(row, "cycle") ? "CYCLE" : "NO CYCLE"};`,
  ];
  const ownerRow = rowsOf(owner)[0];
  if (ownerRow !== undefined) {
    lines.push(
      `ALTER SEQUENCE ${qualified(query.schema, query.name)} OWNED BY ${qualified(textOf(ownerRow, "schema"), textOf(ownerRow, "table"))}.${quoteIdent(textOf(ownerRow, "column"))};`,
    );
  }
  if (comment !== null) {
    lines.push(`COMMENT ON SEQUENCE ${qualified(query.schema, query.name)} IS ${quoteLiteral(comment)};`);
  }
  return lines.join("\n");
}

/**
 * Rebuild an enum type from its labels.
 *
 * The join starts at `pg_type` and is a left join on `pg_enum`, because an enum
 * with no labels is legal and must still be found.
 */
async function enumDdl(client: PgClientFace, query: DdlQuery): Promise<ResolvedObject | DomainErrorResponse> {
  const result = await client.query(
    `select e.enumlabel as "label"
     from pg_type t
     join pg_namespace n on n.oid = t.typnamespace
     left join pg_enum e on e.enumtypid = t.oid
     where n.nspname = $1 and t.typname = $2 and t.typtype = 'e'
     order by e.enumsortorder`,
    [query.schema, query.name],
  );
  const rows = rowsOf(result);
  if (rows.length === 0) return undefinedObject(`no enum ${query.schema}.${query.name}`);
  const labels = rows.map(row => textOrNull(row, "label")).filter((label): label is string => label !== null);
  const body = labels.map(label => `  ${quoteLiteral(label)}`).join(",\n");
  return {
    object: { kind: "enum", schema: query.schema, name: query.name },
    ddl: `CREATE TYPE ${qualified(query.schema, query.name)} AS ENUM (\n${body}\n);`,
    source: "reconstructed",
  };
}

/** Rebuild a type definition where PostgreSQL has one to rebuild. */
async function typeDdl(client: PgClientFace, query: DdlQuery): Promise<ResolvedObject | DomainErrorResponse> {
  const result = await client.query(
    `select t.oid::text as "oid", t.typrelid::text as "relid", t.typtype::text as "kind",
            format_type(t.typbasetype, t.typtypmod) as "basetype",
            t.typnotnull as "notNull", t.typdefault as "default",
            obj_description(t.oid, 'pg_type') as "comment"
     from pg_type t join pg_namespace n on n.oid = t.typnamespace
     where n.nspname = $1 and t.typname = $2 and t.typtype in ('b','c','d','r','m')`,
    [query.schema, query.name],
  );
  const row = rowsOf(result)[0];
  if (row === undefined) return undefinedObject(`no type ${query.schema}.${query.name}`);
  const oid = textOf(row, "oid");
  const kind = textOf(row, "kind");
  const comment = textOrNull(row, "comment");
  const statements: string[] = [];

  if (kind === "c") {
    // A composite type's attributes hang off its pg_class row (`typrelid`), not
    // off the pg_type oid: using the type oid would find no attributes at all.
    const attributes = await client.query(
      `select a.attname as "name", format_type(a.atttypid, a.atttypmod) as "type"
       from pg_attribute a
       where a.attrelid = $1::oid and a.attnum > 0 and not a.attisdropped
       order by a.attnum`,
      [textOf(row, "relid")],
    );
    const body = rowsOf(attributes)
      .map(attribute => `  ${quoteIdent(textOf(attribute, "name"))} ${textOf(attribute, "type")}`)
      .join(",\n");
    statements.push(`CREATE TYPE ${qualified(query.schema, query.name)} AS (\n${body}\n);`);
  } else if (kind === "d") {
    const constraints = await client.query(
      `select k.conname as "name", pg_get_constraintdef(k.oid) as "def"
       from pg_constraint k where k.contypid = $1::oid order by k.conname`,
      [oid],
    );
    const head = [`CREATE DOMAIN ${qualified(query.schema, query.name)} AS ${textOf(row, "basetype")}`];
    if (boolOf(row, "notNull")) head.push("NOT NULL");
    const fallback = textOrNull(row, "default");
    if (fallback !== null) head.push(`DEFAULT ${fallback}`);
    for (const constraint of rowsOf(constraints)) {
      head.push(`CONSTRAINT ${quoteIdent(textOf(constraint, "name"))} ${textOf(constraint, "def")}`);
    }
    statements.push(`${head.join("\n    ")};`);
  } else {
    // Base and range types are C-level definitions owned by extensions. There
    // is no SQL body to recover, so the preview says exactly that instead of
    // inventing a CREATE statement that would not mean anything.
    const kindName = kind === "b" ? "base" : kind === "r" ? "range" : "multirange";
    statements.push(
      `-- ${query.schema}.${query.name} is a ${kindName} type.`,
      `-- PostgreSQL stores no SQL definition for ${kindName} types; the extension or C code owns it.`,
    );
    if (comment !== null) {
      statements.push(`COMMENT ON TYPE ${qualified(query.schema, query.name)} IS ${quoteLiteral(comment)};`);
    }
  }
  if (comment !== null && statements.every(statement => !statement.startsWith("COMMENT"))) {
    statements.push(`COMMENT ON TYPE ${qualified(query.schema, query.name)} IS ${quoteLiteral(comment)};`);
  }
  return {
    object: { kind: "type", schema: query.schema, name: query.name, oid },
    ddl: statements.join("\n"),
    source: "reconstructed",
  };
}

/** Render one `GET ddl` request on its own connection. */
async function renderDdl(client: PgClientFace, query: DdlQuery): Promise<ResolvedObject | DomainErrorResponse> {
  switch (query.kind) {
    case "table": {
      const relation = await resolveRelation(client, query, ["r", "p"]);
      if ("ok" in relation) return relation;
      return {
        object: { kind: query.kind, schema: query.schema, name: query.name, oid: relation.oid },
        ddl: await tableDdl(client, query, relation.oid, relation.comment),
        source: "reconstructed",
      };
    }
    case "view":
    case "matview": {
      const relation = await resolveRelation(client, query, [query.kind === "view" ? "v" : "m"]);
      if ("ok" in relation) return relation;
      return {
        object: { kind: query.kind, schema: query.schema, name: query.name, oid: relation.oid },
        ddl: await viewDdl(client, query, relation.oid, relation.comment),
        source: "catalog-function",
      };
    }
    case "sequence": {
      const relation = await resolveRelation(client, query, ["S"]);
      if ("ok" in relation) return relation;
      return {
        object: { kind: query.kind, schema: query.schema, name: query.name, oid: relation.oid },
        ddl: await sequenceDdl(client, query, relation.oid, relation.comment),
        source: "reconstructed",
      };
    }
    case "function":
    case "procedure": {
      const routine = await resolveRoutine(client, query);
      if (!Array.isArray(routine)) return routine;
      return routineDdl(query, routine[0] as RoutineRow);
    }
    case "index":
      return await indexDdl(client, query);
    case "constraint": {
      const found = await resolvePerTable(client, query, "pg_constraint");
      if ("ok" in found) return found;
      const table = found as PerTableRow;
      return {
        object: { kind: query.kind, schema: query.schema, name: query.name, oid: table.oid, table: table.table },
        ddl: `ALTER TABLE ${qualified(table.schema, table.table)} ADD CONSTRAINT ${quoteIdent(table.name)} ${statementBody(table.def)};`,
        source: "catalog-function",
      };
    }
    case "trigger": {
      const found = await resolvePerTable(client, query, "pg_trigger");
      if ("ok" in found) return found;
      const table = found as PerTableRow;
      return {
        object: { kind: query.kind, schema: query.schema, name: query.name, oid: table.oid, table: table.table },
        ddl: `${statementBody(table.def)};`,
        source: "catalog-function",
      };
    }
    case "enum":
      return await enumDdl(client, query);
    case "type":
      return await typeDdl(client, query);
  }
}

/**
 * Build the introspection service.
 * @param deps - the registry (for connection fields) and the driver loader.
 * @returns the service.
 */
export function createIntrospectService(deps: IntrospectDeps): IntrospectService {
  /**
   * The last version served per entry × domain × scope.
   *
   * `knownVersion` alone would be enough to prove the catalog is unchanged, but
   * not that the client's cached payload was for the scope it is asking about
   * now. Tracking what was served per scope makes the short-circuit honest.
   */
  const served = new Map<string, Map<string, string>>();

  async function targetFor(entryId: string): Promise<ConnectionTarget | DomainErrorResponse> {
    const entry = await deps.registry.entryRecord(entryId);
    if (entry === undefined) return refuse("entry-not-found", `no entry ${entryId}`);
    const instance = await deps.registry.instanceRecord(entry.instanceId);
    if (instance === undefined) return refuse("instance-not-found", `no instance ${entry.instanceId}`);
    return await deps.registry.connectionTarget(instance, entry.database);
  }

  return {
    async schema(query) {
      const target = await targetFor(query.entryId);
      if ("ok" in target) return target;
      const key = `${query.domain}:${query.scope}`;
      const answer = await withPgClient(target, { loadDriver: deps.loadDriver }, async client => {
        const version = await fingerprint(client);
        if (query.knownVersion !== undefined && query.knownVersion === version && served.get(query.entryId)?.get(key) === version) {
          return { unchanged: true as const, version };
        }
        const domainData = await loadDomain(client, query.domain, query.scope);
        return { unchanged: false as const, version, domainData };
      });
      if (!answer.ok) return { ok: false, error: answer.error };
      if (answer.value.unchanged) {
        return { ok: true, version: answer.value.version, scope: query.scope, unchanged: true };
      }
      const versions = served.get(query.entryId) ?? new Map<string, string>();
      versions.set(key, answer.value.version);
      served.set(query.entryId, versions);
      const data = answer.value.domainData;
      return { ok: true, version: answer.value.version, scope: query.scope, ...data } as SchemaResponse;
    },

    async ddl(query) {
      const target = await targetFor(query.entryId);
      if ("ok" in target) return target;
      const answer = await withPgClient(target, { loadDriver: deps.loadDriver }, async client => await renderDdl(client, query));
      if (!answer.ok) return { ok: false, error: answer.error };
      const rendered = answer.value;
      if ("ok" in rendered) return rendered;
      return { ok: true, ddl: rendered.ddl, source: rendered.source, object: rendered.object };
    },
  };
}
