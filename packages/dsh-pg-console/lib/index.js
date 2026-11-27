import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);

// src/index.ts
import { realpath } from "node:fs/promises";

// src/host/env.ts
import { readFile, stat } from "node:fs/promises";
var MAX_ENV_BYTES = 1024 * 1024;
var EnvError = class extends Error {
  code;
  context;
  constructor(code, message, context = {}) {
    super(message);
    this.name = "EnvError";
    this.code = code;
    this.context = context;
  }
};
var KEY_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/u;
var URL_PATTERN = /^postgres(?:ql)?:\/\//iu;
function errorCode(error) {
  return typeof error === "object" && error !== null && "code" in error ? error.code : void 0;
}
async function readEnvText(file) {
  let size;
  try {
    const info = await stat(file);
    if (!info.isFile()) {
      throw new EnvError("env-file-not-found", `${file} is not a regular file`, { file });
    }
    size = info.size;
  } catch (error) {
    if (error instanceof EnvError) throw error;
    const code = errorCode(error);
    throw new EnvError(
      "env-file-not-found",
      code === "ENOENT" ? `${file} does not exist` : `cannot read ${file}: ${error instanceof Error ? error.message : String(error)}`,
      { file }
    );
  }
  if (size > MAX_ENV_BYTES) {
    throw new EnvError("env-parse-failed", `${file} is larger than ${String(MAX_ENV_BYTES)} bytes`, { file });
  }
  try {
    return await readFile(file, "utf8");
  } catch (error) {
    throw new EnvError(
      "env-file-not-found",
      `cannot read ${file}: ${error instanceof Error ? error.message : String(error)}`,
      { file }
    );
  }
}
function parseEnvEntries(text) {
  const byKey = /* @__PURE__ */ new Map();
  const lines = text.replace(/^﻿/u, "").split(/\r?\n/u);
  for (const rawLine of lines) {
    let line = rawLine.trim();
    if (line === "" || line.startsWith("#")) continue;
    if (line.startsWith("export ")) line = line.slice("export ".length).trim();
    const equals = line.indexOf("=");
    if (equals <= 0) continue;
    const key = line.slice(0, equals).trim();
    if (!KEY_PATTERN.test(key)) continue;
    let value = line.slice(equals + 1).trim();
    if (value.length >= 2) {
      const first = value[0];
      const last = value[value.length - 1];
      if (first === "'" && last === "'" || first === '"' && last === '"') value = value.slice(1, -1);
    }
    if (!URL_PATTERN.test(value)) continue;
    byKey.set(key, value);
  }
  return [...byKey.entries()].map(([key, value]) => ({ key, value }));
}
function decodeComponent(value) {
  try {
    return { text: decodeURIComponent(value) };
  } catch {
    return { parseError: "malformed percent-encoding" };
  }
}
function parseUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return { parseError: "value is not a valid URL" };
  }
  if (url.protocol !== "postgres:" && url.protocol !== "postgresql:") {
    return { parseError: `unsupported scheme ${url.protocol}` };
  }
  const host = url.hostname;
  if (host === "") return { parseError: "URL has no host" };
  const user = decodeComponent(url.username);
  if ("parseError" in user) return { parseError: user.parseError };
  if (user.text === "") return { parseError: "URL has no user" };
  const database = decodeComponent(url.pathname.replace(/^\//u, ""));
  if ("parseError" in database) return { parseError: database.parseError };
  const password = decodeComponent(url.password);
  if ("parseError" in password) return { parseError: password.parseError };
  const port = url.port === "" ? 5432 : Number(url.port);
  return {
    host,
    port: Number.isInteger(port) && port > 0 && port <= 65535 ? port : 5432,
    user: user.text,
    password: password.text,
    database: database.text
  };
}
function isParseFailure(value) {
  return "parseError" in value;
}
async function readEnvCandidates(file) {
  const entries = parseEnvEntries(await readEnvText(file));
  return entries.map((entry) => {
    const parsed = parseUrl(entry.value);
    if (isParseFailure(parsed)) {
      return { key: entry.key, host: "", port: 5432, database: "", user: "", hasPassword: false, parseError: parsed.parseError };
    }
    return {
      key: entry.key,
      host: parsed.host,
      port: parsed.port,
      database: parsed.database,
      user: parsed.user,
      hasPassword: parsed.password !== ""
    };
  });
}
async function resolveEnvReference(file, key) {
  const entries = parseEnvEntries(await readEnvText(file));
  const entry = entries.find((candidate) => candidate.key === key);
  if (entry === void 0) {
    throw new EnvError("env-parse-failed", `${file} has no PostgreSQL URL under ${key}`, { file, key });
  }
  const parsed = parseUrl(entry.value);
  if (isParseFailure(parsed)) {
    throw new EnvError("env-parse-failed", `${key} in ${file}: ${parsed.parseError}`, { file, key });
  }
  return parsed;
}

// src/host/pg.ts
var cachedDriver = null;
async function loadPgModule() {
  if (cachedDriver !== null) return cachedDriver ?? void 0;
  try {
    const specifier = "pg";
    const module = await import(specifier);
    cachedDriver = module.default ?? module;
  } catch {
    cachedDriver = void 0;
  }
  return cachedDriver ?? void 0;
}
function sslOption(mode) {
  if (mode === "disable") return false;
  if (mode === "require") return { rejectUnauthorized: false };
  return void 0;
}
function sqlStateOf(error) {
  if (typeof error !== "object" || error === null) return void 0;
  const code = error.code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : void 0;
}
function stringField(error, field) {
  if (typeof error !== "object" || error === null) return void 0;
  const value = error[field];
  return typeof value === "string" && value !== "" ? value : void 0;
}
function toPgFailure(error) {
  const message = error instanceof Error ? error.message : String(error);
  const retryWithTls = /SSL required|no encryption/iu.test(message);
  const sqlState = sqlStateOf(error);
  if (sqlState !== void 0) {
    const wire = {
      kind: "pg",
      message,
      sqlState,
      severity: stringField(error, "severity"),
      detail: stringField(error, "detail"),
      hint: stringField(error, "hint"),
      position: stringField(error, "position"),
      internalPosition: stringField(error, "internalPosition"),
      internalQuery: stringField(error, "internalQuery"),
      where: stringField(error, "where"),
      schema: stringField(error, "schema"),
      table: stringField(error, "table"),
      column: stringField(error, "column"),
      dataType: stringField(error, "dataType"),
      constraint: stringField(error, "constraint"),
      file: stringField(error, "file"),
      line: stringField(error, "line"),
      routine: stringField(error, "routine")
    };
    return { ok: false, error: wire, retryWithTls };
  }
  const code = stringField(error, "code");
  const context = {};
  if (code !== void 0) context.code = code;
  return {
    ok: false,
    error: { kind: "gateway", code: "connect-failed", message, context },
    retryWithTls
  };
}
var DEFAULT_CONNECT_TIMEOUT_MS = 5e3;
function clientConfig(target, ssl, connectTimeoutMs) {
  return {
    host: target.host,
    port: target.port,
    user: target.user,
    password: target.password,
    database: target.database,
    ...ssl === void 0 ? {} : { ssl },
    connectionTimeoutMillis: connectTimeoutMs,
    application_name: "dsh-pg-console"
  };
}
async function withPgClient(target, options, run) {
  const driver = await (options.loadDriver ?? loadPgModule)();
  if (driver === void 0) {
    return {
      ok: false,
      error: {
        kind: "gateway",
        code: "driver-unavailable",
        message: "the pg driver could not be loaded on the host"
      },
      retryWithTls: false
    };
  }
  const connectTimeoutMs = options.connectTimeoutMs ?? DEFAULT_CONNECT_TIMEOUT_MS;
  const attempt = async (ssl) => {
    const client = new driver.Client(clientConfig(target, ssl, connectTimeoutMs));
    client.on("error", () => void 0);
    try {
      await client.connect();
      return { ok: true, value: await run(client) };
    } catch (error) {
      return toPgFailure(error);
    } finally {
      await client.end().catch(() => void 0);
    }
  };
  if (target.ssl !== "prefer") return await attempt(sslOption(target.ssl));
  const plain = await attempt(void 0);
  if (plain.ok) return plain;
  return plain.retryWithTls ? await attempt({ rejectUnauthorized: false }) : plain;
}
async function probeConnection(target, database, options = {}) {
  const connected = { ...target, database: database ?? (target.database !== "" ? target.database : "postgres") };
  const answer = await withPgClient(connected, options, async (client) => {
    const version = await client.query("SHOW server_version");
    const row = version.rows[0];
    const serverVersion = typeof row === "object" && row !== null && typeof row.server_version === "string" ? row.server_version : "";
    if (database === void 0) return { serverVersion };
    const databases = await client.query("SELECT datname FROM pg_database WHERE datistemplate = false ORDER BY datname");
    return {
      serverVersion,
      databases: databases.rows.map(nameOf).filter((name2) => name2 !== void 0)
    };
  });
  if (!answer.ok) return { ok: false, body: { ok: false, error: answer.error } };
  return { ok: true, body: { ok: true, ...answer.value } };
}
function nameOf(row) {
  if (typeof row !== "object" || row === null) return void 0;
  const datname = row.datname;
  return typeof datname === "string" ? { name: datname } : void 0;
}
async function listDatabases(target, options = {}) {
  const candidates = ["postgres", "template1"];
  let lastFailure;
  for (const database of candidates) {
    const attempt = await withPgClient({ ...target, database }, options, async (client) => {
      const result = await client.query("SELECT datname FROM pg_database WHERE datistemplate = false ORDER BY datname");
      return result.rows.map(nameOf).filter((name2) => name2 !== void 0);
    });
    if (attempt.ok) {
      return {
        ok: true,
        body: { ok: true, databases: attempt.value, maintenanceDb: database }
      };
    }
    lastFailure = attempt;
    if (attempt.error.kind === "pg" && attempt.error.sqlState !== "3D000") {
      return { ok: false, body: { ok: false, error: attempt.error } };
    }
  }
  const detail = lastFailure === void 0 ? "no maintenance database could be reached" : lastFailure.error.message;
  return {
    ok: false,
    body: {
      ok: false,
      error: { kind: "gateway", code: "maintenance-db-unavailable", message: detail }
    }
  };
}

// src/host/introspect.ts
function scopeSql(scope, column) {
  return scope === "public" ? `${column} = 'public'` : `${column} not in ('pg_catalog', 'information_schema') and ${column} not like 'pg_temp%' and ${column} not like 'pg_toast%'`;
}
var FINGERPRINT_SQL = `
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
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function rowsOf(result) {
  return result.rows.filter(isRecord);
}
function textOf(row, key) {
  const value = row[key];
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}
function textOrNull(row, key) {
  const value = row[key];
  return typeof value === "string" ? value : null;
}
function boolOf(row, key) {
  return row[key] === true;
}
function numberOf(row, key) {
  const value = row[key];
  return typeof value === "number" ? value : Number(value ?? 0);
}
function numberArrayOf(row, key) {
  const value = row[key];
  return Array.isArray(value) ? value.map((item) => Number(item)) : [];
}
function parseArrayLiteral(text) {
  const body = text.startsWith("{") && text.endsWith("}") ? text.slice(1, -1) : text;
  if (body === "") return [];
  const out = [];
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
function textArrayOf(row, key) {
  const value = row[key];
  if (Array.isArray(value)) return value.map((item) => String(item));
  if (typeof value === "string") return parseArrayLiteral(value);
  return [];
}
function quoteIdent(name2) {
  return `"${name2.replace(/"/gu, '""')}"`;
}
function quoteLiteral(value) {
  return `'${value.replace(/'/gu, "''")}'`;
}
function qualified(schema, name2) {
  return `${quoteIdent(schema)}.${quoteIdent(name2)}`;
}
function statementBody(text) {
  return text.trim().replace(/;+$/u, "");
}
function refuse(code, message, extra = {}) {
  return {
    ok: false,
    error: {
      kind: "gateway",
      code,
      message,
      ...extra.context === void 0 ? {} : { context: extra.context },
      ...extra.candidates === void 0 ? {} : { candidates: extra.candidates }
    }
  };
}
function undefinedObject(message) {
  return refuse("undefined-object", message);
}
function ambiguousObject(message, candidates) {
  return refuse("ambiguous-object", message, { candidates });
}
async function loadTree(client, scope) {
  const ns = scopeSql(scope, "n.nspname");
  const indexNs = scopeSql(scope, "schemaname");
  const tables = await client.query(
    `select n.nspname as "schema", c.relname as "name", c.relkind::text as "kind",
            obj_description(c.oid, 'pg_class') as "comment"
     from pg_class c join pg_namespace n on n.oid = c.relnamespace
     where ${ns} and c.relkind in ('r','v','m','p')
     order by 1, 2`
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
     order by 1, 2, a.attnum`
  );
  const constraints = await client.query(
    `select n.nspname as "schema", c.relname as "table", k.conname as "name",
            k.contype::text as "kind", pg_get_constraintdef(k.oid) as "def", k.oid::text as "oid"
     from pg_constraint k
     join pg_class c on c.oid = k.conrelid
     join pg_namespace n on n.oid = c.relnamespace
     where ${ns}
     order by 1, 2, 3`
  );
  const indexes = await client.query(
    `select schemaname as "schema", tablename as "table", indexname as "name", indexdef as "def"
     from pg_indexes where ${indexNs}
     order by 1, 2, 3`
  );
  const functions = await client.query(
    `select n.nspname as "schema", p.proname as "name",
            pg_get_function_arguments(p.oid) as "args",
            pg_get_function_result(p.oid) as "result",
            p.prokind::text as "kind", p.oid::text as "oid",
            case when p.prokind in ('f','p') then pg_get_functiondef(p.oid) else null end as "def"
     from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where ${ns}
     order by 1, 2`
  );
  const enums = await client.query(
    `select n.nspname as "schema", t.typname as "name", e.enumlabel as "label", e.enumsortorder as "ord"
     from pg_enum e
     join pg_type t on t.oid = e.enumtypid
     join pg_namespace n on n.oid = t.typnamespace
     where ${ns}
     order by 1, 2, 4`
  );
  const sequences = await client.query(
    `select s.schemaname as "schema", s.sequencename as "name", s.data_type::text as "dataType",
            obj_description(c.oid, 'pg_class') as "comment"
     from pg_sequences s
     join pg_namespace n on n.nspname = s.schemaname
     join pg_class c on c.relnamespace = n.oid and c.relname = s.sequencename and c.relkind = 'S'
     where ${ns}
     order by 1, 2`
  );
  const triggers = await client.query(
    `select n.nspname as "schema", c.relname as "table", t.tgname as "name",
            pg_get_triggerdef(t.oid) as "def"
     from pg_trigger t
     join pg_class c on c.oid = t.tgrelid
     join pg_namespace n on n.oid = c.relnamespace
     where ${ns} and not t.tgisinternal
     order by 1, 2, 3`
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
     order by 1, 2`
  );
  return {
    tables: rowsOf(tables).map((row) => ({
      schema: textOf(row, "schema"),
      name: textOf(row, "name"),
      kind: textOf(row, "kind") ?? "r",
      comment: textOrNull(row, "comment")
    })),
    columns: rowsOf(columns).map((row) => ({
      schema: textOf(row, "schema"),
      table: textOf(row, "table"),
      name: textOf(row, "name"),
      type: textOf(row, "type"),
      notNull: boolOf(row, "notNull"),
      default: textOrNull(row, "default"),
      identity: textOf(row, "identity") ?? "",
      generated: textOf(row, "generated") ?? "",
      comment: textOrNull(row, "comment")
    })),
    constraints: rowsOf(constraints).map((row) => ({
      schema: textOf(row, "schema"),
      table: textOf(row, "table"),
      name: textOf(row, "name"),
      kind: textOf(row, "kind") ?? "c",
      def: textOf(row, "def"),
      oid: textOf(row, "oid")
    })),
    indexes: rowsOf(indexes).map((row) => ({
      schema: textOf(row, "schema"),
      table: textOf(row, "table"),
      name: textOf(row, "name"),
      def: textOf(row, "def")
    })),
    functions: rowsOf(functions).map((row) => ({
      schema: textOf(row, "schema"),
      name: textOf(row, "name"),
      args: textOf(row, "args"),
      result: textOf(row, "result"),
      kind: textOf(row, "kind") ?? "f",
      oid: textOf(row, "oid"),
      def: textOrNull(row, "def")
    })),
    enums: rowsOf(enums).map((row) => ({
      schema: textOf(row, "schema"),
      name: textOf(row, "name"),
      label: textOf(row, "label"),
      ord: numberOf(row, "ord")
    })),
    sequences: rowsOf(sequences).map((row) => ({
      schema: textOf(row, "schema"),
      name: textOf(row, "name"),
      dataType: textOf(row, "dataType"),
      comment: textOrNull(row, "comment")
    })),
    triggers: rowsOf(triggers).map((row) => ({
      schema: textOf(row, "schema"),
      table: textOf(row, "table"),
      name: textOf(row, "name"),
      def: textOf(row, "def")
    })),
    types: rowsOf(types).map((row) => ({
      schema: textOf(row, "schema"),
      name: textOf(row, "name"),
      kind: textOf(row, "kind") ?? "b",
      comment: textOrNull(row, "comment")
    }))
  };
}
async function loadFk(client, scope) {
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
     order by 1, 2, 3`
  );
  return {
    edges: rowsOf(result).map((row) => ({
      schema: textOf(row, "schema"),
      table: textOf(row, "table"),
      name: textOf(row, "name"),
      cols: numberArrayOf(row, "cols"),
      refSchema: textOf(row, "refSchema"),
      refTable: textOf(row, "refTable"),
      refCols: numberArrayOf(row, "refCols")
    }))
  };
}
async function loadCompletion(client, scope) {
  const ns = scopeSql(scope, "n.nspname");
  const result = await client.query(
    `select n.nspname as "schema", c.relname as "table",
            array_agg(a.attname::text order by a.attnum) as "columns"
     from pg_attribute a
     join pg_class c on c.oid = a.attrelid
     join pg_namespace n on n.oid = c.relnamespace
     where ${ns} and c.relkind in ('r','v','m','p') and a.attnum > 0 and not a.attisdropped
     group by 1, 2
     order by 1, 2`
  );
  const nested = {};
  for (const row of rowsOf(result)) {
    const schema = textOf(row, "schema");
    const table = textOf(row, "table");
    (nested[schema] ??= {})[table] = textArrayOf(row, "columns");
  }
  return nested;
}
async function loadExtensions(client) {
  const result = await client.query(
    `select e.extname as "name", e.extversion as "version", n.nspname as "schema"
     from pg_extension e join pg_namespace n on n.oid = e.extnamespace
     order by 1`
  );
  return {
    extensions: rowsOf(result).map((row) => ({
      name: textOf(row, "name"),
      version: textOf(row, "version"),
      schema: textOf(row, "schema")
    }))
  };
}
async function loadDomain(client, domain2, scope) {
  switch (domain2) {
    case "tree":
      return { domain: domain2, data: await loadTree(client, scope) };
    case "fk":
      return { domain: domain2, data: await loadFk(client, scope) };
    case "completion":
      return { domain: domain2, data: await loadCompletion(client, scope) };
    case "extensions":
      return { domain: domain2, data: await loadExtensions(client) };
  }
}
async function fingerprint(client) {
  const result = await client.query(FINGERPRINT_SQL);
  const row = rowsOf(result)[0];
  return row === void 0 ? "" : textOf(row, "fingerprint");
}
async function resolveRelation(client, query, relkinds) {
  const result = await client.query(
    `select c.oid::text as "oid", c.relkind::text as "kind", obj_description(c.oid, 'pg_class') as "comment"
     from pg_class c join pg_namespace n on n.oid = c.relnamespace
     where n.nspname = $1 and c.relname = $2 and c.relkind in (${relkinds.map((kind) => `'${kind}'`).join(",")})`,
    [query.schema, query.name]
  );
  const row = rowsOf(result)[0];
  if (row === void 0) {
    return undefinedObject(`no ${query.kind} ${query.schema}.${query.name}`);
  }
  return { oid: textOf(row, "oid"), relkind: textOf(row, "kind"), comment: textOrNull(row, "comment") };
}
async function tableDdl(client, query, oid, comment) {
  const columns = await client.query(
    `select a.attname as "name", format_type(a.atttypid, a.atttypmod) as "type",
            a.attnotnull as "notNull", pg_get_expr(d.adbin, d.adrelid) as "default",
            a.attidentity::text as "identity", a.attgenerated::text as "generated",
            col_description(a.attrelid, a.attnum) as "comment"
     from pg_attribute a
     left join pg_attrdef d on d.adrelid = a.attrelid and d.adnum = a.attnum
     where a.attrelid = $1::oid and a.attnum > 0 and not a.attisdropped
     order by a.attnum`,
    [oid]
  );
  const constraints = await client.query(
    `select k.conname as "name", pg_get_constraintdef(k.oid) as "def"
     from pg_constraint k where k.conrelid = $1::oid order by k.conname`,
    [oid]
  );
  const indexes = await client.query(
    `select ic.relname as "name", pg_get_indexdef(i.indexrelid) as "def"
     from pg_index i join pg_class ic on ic.oid = i.indexrelid
     where i.indrelid = $1::oid
       and not exists (select 1 from pg_constraint k where k.conindid = i.indexrelid)
     order by 1`,
    [oid]
  );
  const partkey = await client.query(
    `select case when c.relkind = 'p' then pg_get_partkeydef(c.oid) else null end as "partkey"
     from pg_class c where c.oid = $1::oid`,
    [oid]
  );
  const lines = [];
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
  const partkeyText = partkeyRow === void 0 ? null : textOrNull(partkeyRow, "partkey");
  const statements = [
    `CREATE TABLE ${qualified(query.schema, query.name)} (
${lines.join(",\n")}
)${partkeyText === null ? "" : `
PARTITION BY ${partkeyText}`};`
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
        `COMMENT ON COLUMN ${qualified(query.schema, query.name)}.${quoteIdent(textOf(row, "name"))} IS ${quoteLiteral(columnComment)};`
      );
    }
  }
  return statements.join("\n\n");
}
async function viewDdl(client, query, oid, comment) {
  const result = await client.query(`select pg_get_viewdef($1::oid, true) as "def"`, [oid]);
  const row = rowsOf(result)[0];
  const body = row === void 0 ? "" : statementBody(textOf(row, "def"));
  const keyword = query.kind === "matview" ? "CREATE MATERIALIZED VIEW" : "CREATE VIEW";
  const statements = [`${keyword} ${qualified(query.schema, query.name)} AS
${body};`];
  if (comment !== null) {
    statements.push(`COMMENT ON ${query.kind === "matview" ? "MATERIALIZED VIEW" : "VIEW"} ${qualified(query.schema, query.name)} IS ${quoteLiteral(comment)};`);
  }
  return statements.join("\n\n");
}
async function resolveRoutine(client, query) {
  const kinds = query.kind === "procedure" ? ["p"] : ["f", "a", "w"];
  const result = await client.query(
    `select p.oid::text as "oid", p.prokind::text as "kind",
            pg_get_function_identity_arguments(p.oid) as "args",
            case when p.prokind in ('f','p') then pg_get_functiondef(p.oid) else null end as "def"
     from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = $1 and p.proname = $2 and p.prokind in (${kinds.map((kind) => `'${kind}'`).join(",")})
     order by p.oid`,
    [query.schema, query.name]
  );
  let rows = rowsOf(result).map((row) => ({
    oid: textOf(row, "oid"),
    kind: textOf(row, "kind"),
    args: textOf(row, "args"),
    def: textOrNull(row, "def")
  }));
  if (query.oid !== void 0) {
    rows = rows.filter((row) => row.oid === query.oid);
    if (rows.length === 0) {
      return undefinedObject(`no ${query.kind} ${query.schema}.${query.name} with oid ${query.oid}`);
    }
    return rows;
  }
  if (query.args !== void 0) {
    rows = rows.filter((row) => row.args === query.args);
    if (rows.length === 0) {
      return undefinedObject(`no ${query.kind} ${query.schema}.${query.name}(${query.args})`);
    }
    return rows;
  }
  if (rows.length === 0) return undefinedObject(`no ${query.kind} ${query.schema}.${query.name}`);
  if (rows.length > 1) {
    return ambiguousObject(
      `${rows.length} overloads of ${query.schema}.${query.name} match; pass oid or args`,
      rows.map((row) => ({ oid: row.oid, args: row.args }))
    );
  }
  return rows;
}
function routineDdl(query, row) {
  if (row.def === null) {
    const kindName = row.kind === "a" ? "an aggregate function" : row.kind === "w" ? "a window function" : "a routine";
    return refuse(
      "ddl-unavailable",
      `${query.schema}.${query.name} is ${kindName}; PostgreSQL has no definition function for it`,
      { context: { prokind: row.kind } }
    );
  }
  return {
    object: {
      kind: query.kind,
      schema: query.schema,
      name: query.name,
      oid: row.oid,
      ...row.args === "" ? {} : { args: row.args }
    },
    ddl: `${statementBody(row.def)};`,
    source: "catalog-function"
  };
}
async function indexDdl(client, query) {
  const result = await client.query(
    `select c.oid::text as "oid", pg_get_indexdef(c.oid) as "def"
     from pg_class c join pg_namespace n on n.oid = c.relnamespace
     where n.nspname = $1 and c.relname = $2 and c.relkind = 'i'`,
    [query.schema, query.name]
  );
  const row = rowsOf(result)[0];
  if (row === void 0) return undefinedObject(`no index ${query.schema}.${query.name}`);
  return {
    object: { kind: "index", schema: query.schema, name: query.name, oid: textOf(row, "oid") },
    ddl: `${statementBody(textOf(row, "def"))};`,
    source: "catalog-function"
  };
}
async function resolvePerTable(client, query, source) {
  const sql = source === "pg_constraint" ? `select k.oid::text as "oid", k.conrelid::text as "relid", n.nspname as "schema",
                c.relname as "table", k.conname as "name", pg_get_constraintdef(k.oid) as "def"
         from pg_constraint k
         join pg_class c on c.oid = k.conrelid
         join pg_namespace n on n.oid = c.relnamespace
         where n.nspname = $1 and k.conname = $2
         order by 1` : `select t.oid::text as "oid", t.tgrelid::text as "relid", n.nspname as "schema",
                c.relname as "table", t.tgname as "name", pg_get_triggerdef(t.oid) as "def"
         from pg_trigger t
         join pg_class c on c.oid = t.tgrelid
         join pg_namespace n on n.oid = c.relnamespace
         where n.nspname = $1 and t.tgname = $2 and not t.tgisinternal
         order by 1`;
  const result = await client.query(sql, [query.schema, query.name]);
  let rows = rowsOf(result).map((row) => ({
    oid: textOf(row, "oid"),
    relid: textOf(row, "relid"),
    schema: textOf(row, "schema"),
    table: textOf(row, "table"),
    name: textOf(row, "name"),
    def: textOf(row, "def")
  }));
  if (query.table !== void 0) {
    rows = rows.filter((row) => row.table === query.table);
    if (rows.length === 0) {
      return undefinedObject(`no ${query.kind} ${query.schema}.${query.name} on table ${query.table}`);
    }
    return rows[0];
  }
  if (rows.length === 0) return undefinedObject(`no ${query.kind} ${query.schema}.${query.name}`);
  if (rows.length > 1) {
    return ambiguousObject(
      `${rows.length} tables carry a ${query.kind} named ${query.schema}.${query.name}; pass table`,
      rows.map((row) => ({ relid: row.relid, schema: row.schema, name: row.name, table: row.table }))
    );
  }
  return rows[0];
}
async function sequenceDdl(client, query, oid, comment) {
  const values = await client.query(
    `select s.data_type::text as "dataType", s.start_value::text as "start",
            s.min_value::text as "min", s.max_value::text as "max",
            s.increment_by::text as "increment", s.cycle as "cycle", s.cache_size::text as "cache"
     from pg_sequences s join pg_namespace n on n.nspname = s.schemaname
     where n.nspname = $1 and s.sequencename = $2`,
    [query.schema, query.name]
  );
  const owner = await client.query(
    `select tn.nspname as "schema", tc.relname as "table", a.attname as "column"
     from pg_depend d
     join pg_class tc on tc.oid = d.refobjid
     join pg_namespace tn on tn.oid = tc.relnamespace
     join pg_attribute a on a.attrelid = d.refobjid and a.attnum = d.refobjsubid
     where d.objid = $1::oid and d.classid = 'pg_class'::regclass
       and d.refclassid = 'pg_class'::regclass and d.deptype = 'a'`,
    [oid]
  );
  const row = rowsOf(values)[0];
  if (row === void 0) return `-- sequence ${query.schema}.${query.name} disappeared during introspection`;
  const lines = [
    `CREATE SEQUENCE ${qualified(query.schema, query.name)}`,
    `    AS ${textOf(row, "dataType")}`,
    `    START WITH ${textOf(row, "start")}`,
    `    INCREMENT BY ${textOf(row, "increment")}`,
    `    MINVALUE ${textOf(row, "min")}`,
    `    MAXVALUE ${textOf(row, "max")}`,
    `    CACHE ${textOf(row, "cache")}`,
    `    ${boolOf(row, "cycle") ? "CYCLE" : "NO CYCLE"};`
  ];
  const ownerRow = rowsOf(owner)[0];
  if (ownerRow !== void 0) {
    lines.push(
      `ALTER SEQUENCE ${qualified(query.schema, query.name)} OWNED BY ${qualified(textOf(ownerRow, "schema"), textOf(ownerRow, "table"))}.${quoteIdent(textOf(ownerRow, "column"))};`
    );
  }
  if (comment !== null) {
    lines.push(`COMMENT ON SEQUENCE ${qualified(query.schema, query.name)} IS ${quoteLiteral(comment)};`);
  }
  return lines.join("\n");
}
async function enumDdl(client, query) {
  const result = await client.query(
    `select e.enumlabel as "label"
     from pg_type t
     join pg_namespace n on n.oid = t.typnamespace
     left join pg_enum e on e.enumtypid = t.oid
     where n.nspname = $1 and t.typname = $2 and t.typtype = 'e'
     order by e.enumsortorder`,
    [query.schema, query.name]
  );
  const rows = rowsOf(result);
  if (rows.length === 0) return undefinedObject(`no enum ${query.schema}.${query.name}`);
  const labels = rows.map((row) => textOrNull(row, "label")).filter((label) => label !== null);
  const body = labels.map((label) => `  ${quoteLiteral(label)}`).join(",\n");
  return {
    object: { kind: "enum", schema: query.schema, name: query.name },
    ddl: `CREATE TYPE ${qualified(query.schema, query.name)} AS ENUM (
${body}
);`,
    source: "reconstructed"
  };
}
async function typeDdl(client, query) {
  const result = await client.query(
    `select t.oid::text as "oid", t.typrelid::text as "relid", t.typtype::text as "kind",
            format_type(t.typbasetype, t.typtypmod) as "basetype",
            t.typnotnull as "notNull", t.typdefault as "default",
            obj_description(t.oid, 'pg_type') as "comment"
     from pg_type t join pg_namespace n on n.oid = t.typnamespace
     where n.nspname = $1 and t.typname = $2 and t.typtype in ('b','c','d','r','m')`,
    [query.schema, query.name]
  );
  const row = rowsOf(result)[0];
  if (row === void 0) return undefinedObject(`no type ${query.schema}.${query.name}`);
  const oid = textOf(row, "oid");
  const kind = textOf(row, "kind");
  const comment = textOrNull(row, "comment");
  const statements = [];
  if (kind === "c") {
    const attributes = await client.query(
      `select a.attname as "name", format_type(a.atttypid, a.atttypmod) as "type"
       from pg_attribute a
       where a.attrelid = $1::oid and a.attnum > 0 and not a.attisdropped
       order by a.attnum`,
      [textOf(row, "relid")]
    );
    const body = rowsOf(attributes).map((attribute) => `  ${quoteIdent(textOf(attribute, "name"))} ${textOf(attribute, "type")}`).join(",\n");
    statements.push(`CREATE TYPE ${qualified(query.schema, query.name)} AS (
${body}
);`);
  } else if (kind === "d") {
    const constraints = await client.query(
      `select k.conname as "name", pg_get_constraintdef(k.oid) as "def"
       from pg_constraint k where k.contypid = $1::oid order by k.conname`,
      [oid]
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
    const kindName = kind === "b" ? "base" : kind === "r" ? "range" : "multirange";
    statements.push(
      `-- ${query.schema}.${query.name} is a ${kindName} type.`,
      `-- PostgreSQL stores no SQL definition for ${kindName} types; the extension or C code owns it.`
    );
    if (comment !== null) {
      statements.push(`COMMENT ON TYPE ${qualified(query.schema, query.name)} IS ${quoteLiteral(comment)};`);
    }
  }
  if (comment !== null && statements.every((statement) => !statement.startsWith("COMMENT"))) {
    statements.push(`COMMENT ON TYPE ${qualified(query.schema, query.name)} IS ${quoteLiteral(comment)};`);
  }
  return {
    object: { kind: "type", schema: query.schema, name: query.name, oid },
    ddl: statements.join("\n"),
    source: "reconstructed"
  };
}
async function renderDdl(client, query) {
  switch (query.kind) {
    case "table": {
      const relation = await resolveRelation(client, query, ["r", "p"]);
      if ("ok" in relation) return relation;
      return {
        object: { kind: query.kind, schema: query.schema, name: query.name, oid: relation.oid },
        ddl: await tableDdl(client, query, relation.oid, relation.comment),
        source: "reconstructed"
      };
    }
    case "view":
    case "matview": {
      const relation = await resolveRelation(client, query, [query.kind === "view" ? "v" : "m"]);
      if ("ok" in relation) return relation;
      return {
        object: { kind: query.kind, schema: query.schema, name: query.name, oid: relation.oid },
        ddl: await viewDdl(client, query, relation.oid, relation.comment),
        source: "catalog-function"
      };
    }
    case "sequence": {
      const relation = await resolveRelation(client, query, ["S"]);
      if ("ok" in relation) return relation;
      return {
        object: { kind: query.kind, schema: query.schema, name: query.name, oid: relation.oid },
        ddl: await sequenceDdl(client, query, relation.oid, relation.comment),
        source: "reconstructed"
      };
    }
    case "function":
    case "procedure": {
      const routine = await resolveRoutine(client, query);
      if (!Array.isArray(routine)) return routine;
      return routineDdl(query, routine[0]);
    }
    case "index":
      return await indexDdl(client, query);
    case "constraint": {
      const found = await resolvePerTable(client, query, "pg_constraint");
      if ("ok" in found) return found;
      const table = found;
      return {
        object: { kind: query.kind, schema: query.schema, name: query.name, oid: table.oid, table: table.table },
        ddl: `ALTER TABLE ${qualified(table.schema, table.table)} ADD CONSTRAINT ${quoteIdent(table.name)} ${statementBody(table.def)};`,
        source: "catalog-function"
      };
    }
    case "trigger": {
      const found = await resolvePerTable(client, query, "pg_trigger");
      if ("ok" in found) return found;
      const table = found;
      return {
        object: { kind: query.kind, schema: query.schema, name: query.name, oid: table.oid, table: table.table },
        ddl: `${statementBody(table.def)};`,
        source: "catalog-function"
      };
    }
    case "enum":
      return await enumDdl(client, query);
    case "type":
      return await typeDdl(client, query);
  }
}
function createIntrospectService(deps) {
  const served = /* @__PURE__ */ new Map();
  async function targetFor(entryId) {
    const entry = await deps.registry.entryRecord(entryId);
    if (entry === void 0) return refuse("entry-not-found", `no entry ${entryId}`);
    const instance = await deps.registry.instanceRecord(entry.instanceId);
    if (instance === void 0) return refuse("instance-not-found", `no instance ${entry.instanceId}`);
    return await deps.registry.connectionTarget(instance, entry.database);
  }
  return {
    async schema(query) {
      const target = await targetFor(query.entryId);
      if ("ok" in target) return target;
      const key = `${query.domain}:${query.scope}`;
      const answer = await withPgClient(target, { loadDriver: deps.loadDriver }, async (client) => {
        const version = await fingerprint(client);
        if (query.knownVersion !== void 0 && query.knownVersion === version && served.get(query.entryId)?.get(key) === version) {
          return { unchanged: true, version };
        }
        const domainData = await loadDomain(client, query.domain, query.scope);
        return { unchanged: false, version, domainData };
      });
      if (!answer.ok) return { ok: false, error: answer.error };
      if (answer.value.unchanged) {
        return { ok: true, version: answer.value.version, scope: query.scope, unchanged: true };
      }
      const versions = served.get(query.entryId) ?? /* @__PURE__ */ new Map();
      versions.set(key, answer.value.version);
      served.set(query.entryId, versions);
      const data = answer.value.domainData;
      return { ok: true, version: answer.value.version, scope: query.scope, ...data };
    },
    async ddl(query) {
      const target = await targetFor(query.entryId);
      if ("ok" in target) return target;
      const answer = await withPgClient(target, { loadDriver: deps.loadDriver }, async (client) => await renderDdl(client, query));
      if (!answer.ok) return { ok: false, error: answer.error };
      const rendered = answer.value;
      if ("ok" in rendered) return rendered;
      return { ok: true, ddl: rendered.ddl, source: rendered.source, object: rendered.object };
    }
  };
}

// src/shared.ts
var PACKAGE_NAME = "dsh-pg-console";
var ROUTE_PREFIX = "/pg-console/api";
var HOST_VERSION = "0.1.0";
var HEALTH_PATH = `${ROUTE_PREFIX}/health`;
var DEFAULT_ROW_LIMIT = 500;
var DEFAULT_STATEMENT_TIMEOUT_MS = 3e4;
var DEFAULT_LOCK_TIMEOUT_MS = 5e3;
var RETAINED_EXECUTIONS = 32;

// src/host/serialize.ts
var TIMESTAMPTZ_OID = 1184;
var TIMESTAMP_OID = 1114;
var BYTEA_OID = 17;
var RAW_TEXT_OIDS = /* @__PURE__ */ new Set([TIMESTAMPTZ_OID, TIMESTAMP_OID, BYTEA_OID]);
function createTypeParserTable(source) {
  return {
    getTypeParser(oid, format) {
      if ((format === void 0 || format === "text") && RAW_TEXT_OIDS.has(oid)) {
        return (value) => value;
      }
      return source.getTypeParser(oid, format);
    }
  };
}
function timestamptzToIsoUtc(text) {
  const match = /^(\d{4,})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})(\.\d+)?([+-])(\d{2})(?::?(\d{2}))?(?::?(\d{2}))?$/u.exec(
    text.trim()
  );
  if (match === null) return text;
  const [, year, month, day, hour, minute, second, fraction, sign, offsetHour, offsetMinute, offsetSecond] = match;
  const offsetMs = (Number(offsetHour ?? "0") * 3600 + Number(offsetMinute ?? "0") * 60 + Number(offsetSecond ?? "0")) * 1e3 * (sign === "-" ? -1 : 1);
  const utcMs = Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second)) - offsetMs;
  const iso = new Date(utcMs).toISOString();
  if (fraction === void 0) return iso;
  const digits = fraction.slice(1);
  const filled = digits.length >= 3 ? digits.slice(0, 6) : digits.padEnd(3, "0");
  return iso.replace(/\.\d{3}Z$/u, `.${filled}Z`);
}
function parseVectorText(text) {
  const trimmed = text.trim();
  if (!trimmed.startsWith("[") || !trimmed.endsWith("]")) return text;
  const body = trimmed.slice(1, -1).trim();
  if (body === "") return [];
  const parts = body.split(",");
  const numbers = [];
  for (const part of parts) {
    const value = Number(part.trim());
    if (!Number.isFinite(value)) return text;
    numbers.push(value);
  }
  return numbers;
}
function bareTypeName(typeName) {
  return typeName.toLowerCase().replace(/^[a-z_]+\./u, "").replace(/\(.*\)$/u, "").trim();
}
function serializeCell(value, typeName) {
  if (typeof value !== "string") return value;
  const base = bareTypeName(typeName);
  if (base === "timestamptz") return timestamptzToIsoUtc(value);
  if (base === "vector" || base === "halfvec" || base === "sparsevec") return parseVectorText(value);
  return value;
}
var FALLBACK_TYPE_NAMES = [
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
  [3802, "jsonb"]
];
function createTypeNames(builtins) {
  const names = new Map(FALLBACK_TYPE_NAMES);
  if (builtins === void 0) return names;
  for (const [name2, oid] of Object.entries(builtins)) {
    if (typeof oid === "number") names.set(oid, name2.toLowerCase());
  }
  return names;
}
function typeNameOf(field, names) {
  const fromTable = names.get(field.dataTypeID);
  if (fromTable !== void 0) return fromTable;
  const fromDriver = field.type?.name;
  return typeof fromDriver === "string" && fromDriver !== "" ? fromDriver : `oid:${String(field.dataTypeID)}`;
}

// src/host/pool.ts
var POOL_MAX = 4;
var POOL_IDLE_MS = 3e4;
var POOL_CONNECT_TIMEOUT_MS = 5e3;
var PoolError = class extends Error {
  code;
  context;
  constructor(code, message, context) {
    super(message);
    this.name = "PoolError";
    this.code = code;
    if (context !== void 0) this.context = context;
  }
};
function poolFingerprint(target, readOnly) {
  return [target.host, String(target.port), target.user, target.database, target.ssl, target.password, readOnly ? "ro" : "rw"].join("\0");
}
function createPoolRegistry(options = {}) {
  const pools = /* @__PURE__ */ new Map();
  let driverPromise;
  let loadedDriver;
  const driver = async () => {
    const answer = options.loadDriver !== void 0 ? await options.loadDriver() : await (async () => {
      driverPromise ??= (async () => {
        try {
          const specifier = "pg";
          const module = await import(specifier);
          return module.default ?? module;
        } catch {
          return void 0;
        }
      })();
      return await driverPromise;
    })();
    if (answer !== void 0) loadedDriver = answer;
    return answer;
  };
  const create = async (lease) => {
    const loaded = await driver();
    if (loaded === void 0 || typeof loaded.Pool !== "function") {
      throw new PoolError("driver-unavailable", "the pg driver could not be loaded on the host");
    }
    const types = loaded.types === void 0 ? void 0 : createTypeParserTable(loaded.types);
    const pool = new loaded.Pool({
      host: lease.target.host,
      port: lease.target.port,
      user: lease.target.user,
      password: lease.target.password,
      database: lease.target.database,
      ...lease.target.ssl === "disable" ? { ssl: false } : {},
      ...lease.target.ssl === "require" ? { ssl: { rejectUnauthorized: false } } : {},
      max: POOL_MAX,
      idleTimeoutMillis: POOL_IDLE_MS,
      connectionTimeoutMillis: POOL_CONNECT_TIMEOUT_MS,
      application_name: "dsh-pg-console",
      ...types === void 0 ? {} : { types }
    });
    pool.on("error", () => void 0);
    return { fingerprint: poolFingerprint(lease.target, lease.readOnly), pool };
  };
  const applyGuard = async (client, lease) => {
    if (!lease.readOnly) return;
    await client.query("SET default_transaction_read_only = on");
  };
  return {
    async acquire(lease) {
      const fingerprint2 = poolFingerprint(lease.target, lease.readOnly);
      const existing = pools.get(lease.entryId);
      let record = existing;
      if (record !== void 0 && record.fingerprint !== fingerprint2) {
        pools.delete(lease.entryId);
        await record.pool.end().catch(() => void 0);
        record = void 0;
      }
      if (record === void 0) {
        record = await create(lease);
        pools.set(lease.entryId, record);
      }
      let client;
      try {
        client = await record.pool.connect();
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new PoolError("pool-exhausted", message, { entryId: lease.entryId });
      }
      try {
        await applyGuard(client, lease);
      } catch (error) {
        client.release(true);
        throw error;
      }
      return client;
    },
    async release(entryId) {
      const record = pools.get(entryId);
      if (record === void 0) return;
      pools.delete(entryId);
      await record.pool.end().catch(() => void 0);
    },
    stats(entryId) {
      const record = pools.get(entryId);
      if (record === void 0) return { max: POOL_MAX, total: 0, idle: 0, waiting: 0 };
      return {
        max: POOL_MAX,
        total: record.pool.totalCount ?? 0,
        idle: record.pool.idleCount ?? 0,
        waiting: record.pool.waitingCount ?? 0
      };
    },
    typeNames() {
      return createTypeNames(loadedDriver?.types?.builtins);
    },
    async closeAll() {
      const records = [...pools.values()];
      pools.clear();
      await Promise.all(records.map((record) => record.pool.end().catch(() => void 0)));
    }
  };
}

// src/host/execute.ts
var CURSOR_CLOSE_TIMEOUT_MS = 250;
var cachedCursor = null;
async function loadCursorModule() {
  if (cachedCursor !== null) return cachedCursor ?? void 0;
  try {
    const specifier = "pg-cursor";
    const module = await import(specifier);
    cachedCursor = module.default ?? module;
  } catch {
    cachedCursor = void 0;
  }
  return cachedCursor ?? void 0;
}
function sqlStateOf2(error) {
  if (typeof error !== "object" || error === null) return void 0;
  const code = error.code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : void 0;
}
function stringField2(error, field) {
  if (typeof error !== "object" || error === null) return void 0;
  const value = error[field];
  return typeof value === "string" && value !== "" ? value : void 0;
}
function toDomainError(error) {
  const message = error instanceof Error ? error.message : String(error);
  const sqlState = sqlStateOf2(error);
  if (sqlState !== void 0) {
    const wire = {
      kind: "pg",
      message,
      sqlState,
      severity: stringField2(error, "severity"),
      detail: stringField2(error, "detail"),
      hint: stringField2(error, "hint"),
      position: stringField2(error, "position"),
      internalPosition: stringField2(error, "internalPosition"),
      internalQuery: stringField2(error, "internalQuery"),
      where: stringField2(error, "where"),
      schema: stringField2(error, "schema"),
      table: stringField2(error, "table"),
      column: stringField2(error, "column"),
      dataType: stringField2(error, "dataType"),
      constraint: stringField2(error, "constraint"),
      file: stringField2(error, "file"),
      line: stringField2(error, "line"),
      routine: stringField2(error, "routine")
    };
    return { ok: false, error: wire };
  }
  return { ok: false, error: { kind: "gateway", code: "driver-unavailable", message } };
}
function gatewayError(code, message, context) {
  return { ok: false, error: { kind: "gateway", code, message, ...context === void 0 ? {} : { context } } };
}
function readPage(cursor, rows) {
  return new Promise((resolve, reject) => {
    cursor.read(rows, (error, pageRows, result) => {
      if (error !== null && error !== void 0) {
        reject(error);
        return;
      }
      resolve({ rows: pageRows ?? [], result: result ?? {} });
    });
  });
}
function closeCursor(cursor) {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, CURSOR_CLOSE_TIMEOUT_MS);
    try {
      const answer = cursor.close(() => {
        clearTimeout(timer);
        resolve();
      });
      if (answer instanceof Promise) void answer.catch(() => void 0);
    } catch {
      clearTimeout(timer);
      resolve();
    }
  });
}
function toResultSet(result, rows, rowLimit, forceTruncated, names = createTypeNames()) {
  const fields = result.fields ?? [];
  const columns = fields.map((field) => {
    const descriptor = {
      name: field.name,
      oid: field.dataTypeID,
      typeName: typeNameOf(field, names),
      ...typeof field.tableID === "number" && field.tableID !== 0 ? { tableOid: field.tableID } : {},
      ...typeof field.columnID === "number" && field.columnID !== 0 ? { columnAttnum: field.columnID } : {}
    };
    return descriptor;
  });
  const page = rows.slice(0, rowLimit);
  const truncated = forceTruncated || rows.length > page.length;
  const wireRows = page.map((row) => {
    const values = Array.isArray(row) ? row : [row];
    return values.map((value, index) => serializeCell(value, columns[index]?.typeName ?? ""));
  });
  return {
    command: typeof result.command === "string" ? result.command : "",
    rowCount: typeof result.rowCount === "number" ? result.rowCount : null,
    rows: wireRows,
    columns,
    ...truncated ? { truncated: { rows: true, cells: 0 } } : {}
  };
}
function collectNotices(client) {
  const notices = [];
  const listener = (notice) => {
    if (typeof notice !== "object" || notice === null) return;
    const severity = stringField2(notice, "severity") ?? "NOTICE";
    const message = stringField2(notice, "message") ?? "";
    const code = stringField2(notice, "code");
    notices.push({ severity, message, ...code === void 0 ? {} : { code } });
  };
  client.on?.("notice", listener);
  return { notices, stop: () => client.removeListener?.("notice", listener) };
}
function createExecutionService(options) {
  const { pools, sessions, deps } = options;
  const now = deps.now ?? (() => Date.now());
  const cursorLoader = deps.cursorLoader ?? loadCursorModule;
  const retained = /* @__PURE__ */ new Map();
  const retain = (record) => {
    retained.set(record.executionId, record);
    while (retained.size > RETAINED_EXECUTIONS) {
      const oldest = retained.keys().next().value;
      if (oldest === void 0) break;
      retained.delete(oldest);
    }
  };
  const leaseFor = async (entryId) => {
    const entry = await deps.entryRecord(entryId);
    if (entry === void 0) return gatewayError("entry-not-found", `no entry ${entryId}`);
    const target = await deps.connectionTarget(entryId);
    if ("ok" in target) return target;
    return { entryId, target, readOnly: entry.readOnly };
  };
  const runExtended = async (client, sql, params, rowLimit) => {
    const Cursor = await cursorLoader();
    if (Cursor === void 0) throw new PoolError("driver-unavailable", "pg-cursor could not be loaded on the host");
    const cursor = new Cursor(sql, [...params], { rowMode: "array" });
    void client.query(cursor);
    const page = await readPage(cursor, rowLimit);
    const hasMore = cursor.state !== "done";
    await closeCursor(cursor);
    return { result: page.result, rows: page.rows, hasMore };
  };
  const runSimple = async (client, sql, rowLimit) => {
    const raw = await client.query({ text: sql, rowMode: "array" });
    const results = Array.isArray(raw) ? raw : [raw];
    return results.map((result) => toResultSet(result, result.rows ?? [], rowLimit, false, pools.typeNames()));
  };
  const budgetsOf = (request) => ({
    statement: String(request.options?.statementTimeoutMs ?? DEFAULT_STATEMENT_TIMEOUT_MS),
    lock: String(request.options?.lockTimeoutMs ?? DEFAULT_LOCK_TIMEOUT_MS)
  });
  const applyBudgets = async (client, request) => {
    const budgets = budgetsOf(request);
    await client.query({
      text: "SELECT set_config('statement_timeout', $1, true), set_config('lock_timeout', $2, true)",
      values: [budgets.statement, budgets.lock]
    });
  };
  const firstCell = (result) => {
    const rows = result.rows;
    if (!Array.isArray(rows) || rows.length === 0) return void 0;
    const row = rows[0];
    return Array.isArray(row) && typeof row[0] === "string" ? row[0] : void 0;
  };
  const applySessionBudgets = async (client, request) => {
    const previous = {
      statement: firstCell(await client.query({ text: "SHOW statement_timeout", rowMode: "array" })),
      lock: firstCell(await client.query({ text: "SHOW lock_timeout", rowMode: "array" }))
    };
    const budgets = budgetsOf(request);
    await client.query({
      text: "SELECT set_config('statement_timeout', $1, false), set_config('lock_timeout', $2, false)",
      values: [budgets.statement, budgets.lock]
    });
    return async () => {
      const restore = async (name2, value) => {
        if (value === void 0) {
          await client.query(`RESET ${name2}`);
          return;
        }
        await client.query({ text: `SELECT set_config('${name2}', $1, false)`, values: [value] });
      };
      await restore("statement_timeout", previous.statement).catch(() => void 0);
      await restore("lock_timeout", previous.lock).catch(() => void 0);
    };
  };
  const runOwned = async (client, request, rowLimit, notices) => {
    await client.query("BEGIN");
    try {
      await applyBudgets(client, request);
      const single = await runExtendedSingle(client, request, rowLimit);
      await client.query("COMMIT");
      return { results: [single.result], hasMore: single.hasMore };
    } catch (error) {
      const sqlState = sqlStateOf2(error);
      await client.query("ROLLBACK").catch(() => void 0);
      if (sqlState === "42601" && request.params === void 0) {
        notices.push({
          severity: "NOTICE",
          message: "the statement contains multiple commands; re-ran it on the simple protocol"
        });
        const restore = await applySessionBudgets(client, request);
        try {
          return { results: await runSimple(client, request.sql, rowLimit), hasMore: false };
        } finally {
          await restore();
        }
      }
      throw error;
    }
  };
  const runExtendedSingle = async (client, request, rowLimit) => {
    const page = await runExtended(client, request.sql, request.params ?? [], rowLimit);
    return { result: toResultSet(page.result, page.rows, rowLimit, page.hasMore, pools.typeNames()), hasMore: page.hasMore };
  };
  const runInUserTransaction = async (client, request, rowLimit) => {
    try {
      const single = await runExtendedSingle(client, request, rowLimit);
      return { results: [single.result], hasMore: single.hasMore };
    } catch (error) {
      if (sqlStateOf2(error) === "42601" && request.params === void 0) {
        throw Object.assign(new Error("current transaction is aborted, commands ignored until end of transaction block"), {
          code: "25P02",
          severity: "ERROR"
        });
      }
      throw error;
    }
  };
  return {
    async execute(request) {
      const lease = await leaseFor(request.entryId);
      if ("ok" in lease) return { ok: false, body: lease };
      const rowLimit = request.options?.rowLimit ?? DEFAULT_ROW_LIMIT;
      const startedAt = now();
      let client;
      let sqlSession;
      let statelessStatus = "I";
      if (request.source === "data-read") {
        try {
          client = await pools.acquire(lease);
        } catch (error) {
          if (error instanceof PoolError) return { ok: false, body: gatewayError(error.code, error.message) };
          return { ok: false, body: toDomainError(error) };
        }
      } else {
        const explicit = request.sqlSessionId === void 0 ? void 0 : sessions.byId(request.sqlSessionId);
        if (request.sqlSessionId !== void 0 && (explicit === void 0 || explicit.entryId !== request.entryId)) {
          return {
            ok: false,
            body: gatewayError("sql-session-not-found", `no SQL session ${request.sqlSessionId} on entry ${request.entryId}`)
          };
        }
        try {
          sqlSession = explicit ?? await sessions.ensure(lease, request.sessionId);
        } catch (error) {
          if (error instanceof PoolError) return { ok: false, body: gatewayError(error.code, error.message) };
          return { ok: false, body: toDomainError(error) };
        }
        sqlSession.lastUsedAt = now();
        client = sqlSession.client;
      }
      const { notices, stop } = collectNotices(client);
      try {
        const before = sqlSession === void 0 ? statelessStatus : sessions.transactionStatus(sqlSession);
        const inUserTransaction = sqlSession !== void 0 && before !== "I";
        const outcome = inUserTransaction ? await runInUserTransaction(client, request, rowLimit) : await runOwned(client, request, rowLimit, notices);
        const durationMs = Math.max(0, now() - startedAt);
        statelessStatus = "I";
        const after = sqlSession === void 0 ? statelessStatus : sessions.transactionStatus(sqlSession);
        retain({ executionId: request.executionId, entryId: request.entryId, results: outcome.results, createdAt: now() });
        const body = {
          ok: true,
          executionId: request.executionId,
          results: outcome.results,
          ...outcome.hasMore ? { cursor: { hasMore: true } } : {},
          ...sqlSession === void 0 ? {} : { session: { sqlSessionId: sqlSession.sqlSessionId, transaction: { status: after } } },
          ...notices.length === 0 ? {} : { notices },
          durationMs
        };
        return { ok: true, body };
      } catch (error) {
        if (error instanceof PoolError) return { ok: false, body: gatewayError(error.code, error.message) };
        return { ok: false, body: toDomainError(error) };
      } finally {
        stop();
        if (request.source === "data-read") client.release();
      }
    },
    async cell(request) {
      const record = retained.get(request.executionId);
      if (record === void 0) return { ok: false, body: gatewayError("execution-not-found", `no execution ${request.executionId}`) };
      const row = record.results[0]?.rows[request.row];
      if (row === void 0) return { ok: false, body: gatewayError("execution-not-found", `row ${String(request.row)} is not retained`) };
      if (request.column < 0 || request.column >= row.length) {
        return { ok: false, body: gatewayError("execution-not-found", `column ${String(request.column)} is not in the row`) };
      }
      const body = { ok: true, value: row[request.column] };
      return { ok: true, body };
    },
    async releaseEntry(entryId) {
      const sqlSessions = await sessions.closeForEntry(entryId);
      let executions = 0;
      for (const [executionId, record] of retained) {
        if (record.entryId === entryId) {
          retained.delete(executionId);
          executions += 1;
        }
      }
      await pools.release(entryId);
      return { executions, sqlSessions };
    },
    async close() {
      await sessions.closeAll();
      retained.clear();
      await pools.closeAll();
    }
  };
}

// src/host/registry.ts
import { randomUUID } from "node:crypto";
function refuse2(code, message, context) {
  return { ok: false, error: { kind: "gateway", code, message, ...context === void 0 ? {} : { context } } };
}
function envRefusal(error) {
  return refuse2(error.code, error.message, error.context);
}
async function toWireInstance(record) {
  if (record.credential.kind === "inline") {
    return {
      id: record.id,
      label: record.label,
      host: record.host,
      port: record.port,
      user: record.user,
      ssl: record.ssl,
      credential: { kind: "inline", hasPassword: record.credential.password !== "" }
    };
  }
  let hasPassword = false;
  try {
    hasPassword = (await resolveEnvReference(record.credential.file, record.credential.key)).password !== "";
  } catch {
  }
  return {
    id: record.id,
    label: record.label,
    host: record.host,
    port: record.port,
    user: record.user,
    ssl: record.ssl,
    credential: { kind: "env", file: record.credential.file, key: record.credential.key, hasPassword }
  };
}
function toWireEntry(record) {
  return {
    id: record.id,
    instanceId: record.instanceId,
    database: record.database,
    ...record.label === void 0 ? {} : { label: record.label },
    readOnly: record.readOnly,
    ...record.searchPath === void 0 ? {} : { searchPath: record.searchPath }
  };
}
function createRegistryService(options) {
  const { store, hooks } = options;
  const newId = options.newId ?? (() => randomUUID());
  const overrides = /* @__PURE__ */ new Map();
  let ready;
  const prepare = () => {
    ready ??= (async () => {
      const entries = await store.loadEntries();
      await store.sweepOrphans(entries.map((entry) => entry.id));
    })().catch(() => void 0);
    return ready;
  };
  const findEntry = async (id) => {
    const entries = await store.loadEntries();
    return entries.find((entry) => entry.id === id);
  };
  const findInstance = async (id) => {
    const instances = await store.loadInstances();
    return instances.find((instance) => instance.id === id);
  };
  const dropOverridesFor = (entryId) => {
    for (const [sessionId, overridden] of overrides) {
      if (overridden === entryId) overrides.delete(sessionId);
    }
  };
  const cascadeEntry = async (entry) => {
    const history = await store.countHistory(entry.id);
    const sessionConfig = await store.countSessionConfig(entry.id);
    const released = await hooks.releaseEntry(entry.id);
    await store.deleteEntry(entry.id);
    dropOverridesFor(entry.id);
    return { history, sessionConfig, released };
  };
  const service = {
    async read() {
      await prepare();
      const [instances, entries, bindings] = await Promise.all([
        store.loadInstances(),
        store.loadEntries(),
        store.loadBindings()
      ]);
      return {
        ok: true,
        instances: await Promise.all(instances.map(toWireInstance)),
        entries: entries.map(toWireEntry),
        bindings: bindings.map((binding) => ({ workspacePath: binding.workspacePath, entryId: binding.entryId })),
        storage: store.tier
      };
    },
    async saveInstance(input) {
      await prepare();
      const existing = input.id === void 0 ? void 0 : await findInstance(input.id);
      if (input.id !== void 0 && existing === void 0) {
        return refuse2("instance-not-found", `no instance ${input.id}`);
      }
      if (existing === void 0 && input.credential === void 0) {
        return refuse2("env-parse-failed", "a new instance needs a credential");
      }
      let credential = existing?.credential;
      if (input.credential !== void 0) {
        if (input.credential.kind === "inline") {
          credential = { kind: "inline", password: input.credential.password };
        } else {
          const key = input.credential.key ?? "DATABASE_URL";
          try {
            await resolveEnvReference(input.credential.file, key);
          } catch (error) {
            if (error instanceof EnvError) return envRefusal(error);
            throw error;
          }
          credential = { kind: "env", file: input.credential.file, key };
        }
      }
      if (credential === void 0) return refuse2("env-parse-failed", "a new instance needs a credential");
      const record = {
        id: existing?.id ?? newId(),
        label: input.label,
        host: input.host,
        port: input.port ?? 5432,
        user: input.user,
        ssl: input.ssl ?? "prefer",
        credential
      };
      await store.putInstance(record);
      return { ok: true, instance: await toWireInstance(record) };
    },
    async deleteInstance(id) {
      await prepare();
      const instance = await findInstance(id);
      if (instance === void 0) return refuse2("instance-not-found", `no instance ${id}`);
      const children = (await store.loadEntries()).filter((entry) => entry.instanceId === id);
      let history = 0;
      let sessionConfig = 0;
      for (const entry of children) {
        const counts = await cascadeEntry(entry);
        history += counts.history;
        sessionConfig += counts.sessionConfig;
      }
      await store.deleteInstance(id);
      return { ok: true, cascaded: { entries: children.length, history, sessionConfig } };
    },
    async saveEntry(input) {
      await prepare();
      const instance = await findInstance(input.instanceId);
      if (instance === void 0) return refuse2("instance-not-found", `no instance ${input.instanceId}`);
      const existing = input.id === void 0 ? void 0 : await findEntry(input.id);
      if (input.id !== void 0 && existing === void 0) {
        return refuse2("entry-not-found", `no entry ${input.id}`);
      }
      const record = {
        id: existing?.id ?? newId(),
        instanceId: input.instanceId,
        database: input.database,
        ...input.label === void 0 || input.label === "" ? {} : { label: input.label },
        readOnly: input.readOnly ?? existing?.readOnly ?? false,
        ...input.searchPath === void 0 || input.searchPath === "" ? {} : { searchPath: input.searchPath }
      };
      await store.putEntry(record);
      return { ok: true, entry: toWireEntry(record) };
    },
    async deleteEntry(id) {
      await prepare();
      const entry = await findEntry(id);
      if (entry === void 0) return refuse2("entry-not-found", `no entry ${id}`);
      const counts = await cascadeEntry(entry);
      return { ok: true, cascaded: { history: counts.history, sessionConfig: counts.sessionConfig }, released: counts.released };
    },
    async resolveBinding(sessionId) {
      await prepare();
      const workspacePath = await hooks.resolveWorkspace(sessionId).catch(() => void 0);
      if (workspacePath === void 0) {
        return { ok: true, entryId: null, source: "none", workspacePath: null, reason: "no-session" };
      }
      const overridden = overrides.get(sessionId);
      if (overridden !== void 0 && await findEntry(overridden) !== void 0) {
        return { ok: true, entryId: overridden, source: "override", workspacePath };
      }
      if (overridden !== void 0) overrides.delete(sessionId);
      const binding = (await store.loadBindings()).find((candidate) => candidate.workspacePath === workspacePath);
      if (binding !== void 0 && await findEntry(binding.entryId) !== void 0) {
        return { ok: true, entryId: binding.entryId, source: "workspace", workspacePath };
      }
      return { ok: true, entryId: null, source: "none", workspacePath };
    },
    async setBinding(sessionId, entryId) {
      await prepare();
      const entry = await findEntry(entryId);
      if (entry === void 0) return refuse2("entry-not-found", `no entry ${entryId}`);
      const workspacePath = await hooks.resolveWorkspace(sessionId).catch(() => void 0);
      if (workspacePath === void 0) {
        return { ok: false, protocol: "sessionId does not resolve to a workspace" };
      }
      await store.putBinding(workspacePath, entryId);
      return { ok: true, workspacePath, entryId };
    },
    async setOverride(sessionId, entryId) {
      await prepare();
      if (entryId === null) {
        overrides.delete(sessionId);
        return { ok: true, entryId: null };
      }
      const entry = await findEntry(entryId);
      if (entry === void 0) return refuse2("entry-not-found", `no entry ${entryId}`);
      overrides.set(sessionId, entryId);
      return { ok: true, entryId };
    },
    async instanceRecord(id) {
      await prepare();
      return await findInstance(id);
    },
    async entryRecord(id) {
      await prepare();
      return await findEntry(id);
    },
    async connectionTarget(instance, database) {
      if (instance.credential.kind === "inline") {
        return {
          host: instance.host,
          port: instance.port,
          user: instance.user,
          password: instance.credential.password,
          database: database ?? "",
          ssl: instance.ssl
        };
      }
      try {
        const resolved = await resolveEnvReference(instance.credential.file, instance.credential.key);
        return {
          host: instance.host,
          port: instance.port,
          user: instance.user,
          password: resolved.password,
          database: database ?? resolved.database,
          ssl: instance.ssl
        };
      } catch (error) {
        if (error instanceof EnvError) return envRefusal(error);
        throw error;
      }
    },
    async close() {
      await store.close();
    }
  };
  return service;
}

// src/host/routes.ts
var MAX_BODY_BYTES = 1024 * 1024;
function protocol(status, message) {
  return { status, body: { error: { kind: "protocol", message } } };
}
function domain(body) {
  return { status: 200, body };
}
function isRecord2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function nonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : void 0;
}
function optionalString(value) {
  if (value === void 0 || value === null) return void 0;
  return typeof value === "string" ? value : null;
}
function portOf(value) {
  if (value === void 0) return void 0;
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 65535) return null;
  return value;
}
function sslOf(value) {
  if (value === void 0) return void 0;
  return value === "disable" || value === "prefer" || value === "require" ? value : null;
}
function credentialOf(value) {
  if (value === void 0 || value === null) return void 0;
  if (!isRecord2(value)) return null;
  if (value.kind === "inline") {
    if (typeof value.password !== "string") return null;
    return { kind: "inline", password: value.password };
  }
  if (value.kind === "env") {
    const file = nonEmptyString(value.file);
    if (file === void 0 || !file.startsWith("/")) return null;
    const key = optionalString(value.key);
    if (key === null) return null;
    return { kind: "env", file, ...key === void 0 || key === "" ? {} : { key } };
  }
  return null;
}
function readInstanceSave(body) {
  if (!isRecord2(body)) return "body must be an object";
  const id = optionalString(body.id);
  if (id === null) return "id must be a string";
  const label = nonEmptyString(body.label);
  if (label === void 0) return "label is required";
  const host = nonEmptyString(body.host);
  if (host === void 0) return "host is required";
  const user = nonEmptyString(body.user);
  if (user === void 0) return "user is required";
  const port = portOf(body.port);
  if (port === null) return "port must be an integer between 1 and 65535";
  const ssl = sslOf(body.ssl);
  if (ssl === null) return "ssl must be disable, prefer or require";
  const credential = credentialOf(body.credential);
  if (credential === null) return "credential must be {kind:'inline',password} or {kind:'env',file,key?}";
  return {
    ...id === void 0 || id === "" ? {} : { id },
    label,
    host,
    ...port === void 0 ? {} : { port },
    user,
    ...credential === void 0 ? {} : { credential },
    ...ssl === void 0 ? {} : { ssl }
  };
}
function readEntrySave(body) {
  if (!isRecord2(body)) return "body must be an object";
  const id = optionalString(body.id);
  if (id === null) return "id must be a string";
  const instanceId = nonEmptyString(body.instanceId);
  if (instanceId === void 0) return "instanceId is required";
  const database = nonEmptyString(body.database);
  if (database === void 0) return "database is required";
  const label = optionalString(body.label);
  if (label === null) return "label must be a string";
  const searchPath = optionalString(body.searchPath);
  if (searchPath === null) return "searchPath must be a string";
  const readOnly = body.readOnly;
  if (readOnly !== void 0 && typeof readOnly !== "boolean") return "readOnly must be a boolean";
  return {
    ...id === void 0 || id === "" ? {} : { id },
    instanceId,
    database,
    ...label === void 0 || label === "" ? {} : { label },
    ...readOnly === void 0 ? {} : { readOnly },
    ...searchPath === void 0 || searchPath === "" ? {} : { searchPath }
  };
}
function sessionIdOf(url) {
  return nonEmptyString(url.searchParams.get("sessionId"));
}
var EXECUTION_SOURCES = ["repl", "editor", "data-read"];
function positiveIntOf(value) {
  if (value === void 0) return void 0;
  if (typeof value !== "number" || !Number.isInteger(value) || value <= 0) return null;
  return value;
}
function optionsOf(value) {
  if (value === void 0 || value === null) return void 0;
  if (!isRecord2(value)) return null;
  const rowLimit = positiveIntOf(value.rowLimit);
  if (rowLimit === null) return null;
  const cellByteLimit = positiveIntOf(value.cellByteLimit);
  if (cellByteLimit === null) return null;
  const statementTimeoutMs = positiveIntOf(value.statementTimeoutMs);
  if (statementTimeoutMs === null) return null;
  const lockTimeoutMs = positiveIntOf(value.lockTimeoutMs);
  if (lockTimeoutMs === null) return null;
  return {
    ...rowLimit === void 0 ? {} : { rowLimit },
    ...cellByteLimit === void 0 ? {} : { cellByteLimit },
    ...statementTimeoutMs === void 0 ? {} : { statementTimeoutMs },
    ...lockTimeoutMs === void 0 ? {} : { lockTimeoutMs }
  };
}
function readExecute(body) {
  if (!isRecord2(body)) return "body must be an object";
  const entryId = nonEmptyString(body.entryId);
  if (entryId === void 0) return "entryId is required";
  const sessionId = nonEmptyString(body.sessionId);
  if (sessionId === void 0) return "sessionId is required";
  const executionId = nonEmptyString(body.executionId);
  if (executionId === void 0) return "executionId is required";
  const sql = nonEmptyString(body.sql);
  if (sql === void 0) return "sql is required";
  const source = body.source;
  if (typeof source !== "string" || !EXECUTION_SOURCES.includes(source)) {
    return "source must be repl, editor or data-read";
  }
  const params = body.params;
  if (params !== void 0 && !Array.isArray(params)) return "params must be an array";
  const sqlSessionId = optionalString(body.sqlSessionId);
  if (sqlSessionId === null) return "sqlSessionId must be a string";
  const options = optionsOf(body.options);
  if (options === null) return "options must carry positive integers";
  return {
    entryId,
    sessionId,
    executionId,
    sql,
    source,
    ...params === void 0 ? {} : { params },
    ...sqlSessionId === void 0 || sqlSessionId === "" ? {} : { sqlSessionId },
    ...options === void 0 ? {} : { options }
  };
}
function readCell(body) {
  if (!isRecord2(body)) return "body must be an object";
  const executionId = nonEmptyString(body.executionId);
  if (executionId === void 0) return "executionId is required";
  const row = body.row;
  const column = body.column;
  if (typeof row !== "number" || !Number.isInteger(row) || row < 0) return "row must be a non-negative integer";
  if (typeof column !== "number" || !Number.isInteger(column) || column < 0) return "column must be a non-negative integer";
  return { executionId, row, column };
}
var SCHEMA_DOMAINS = ["tree", "fk", "completion", "extensions"];
var DDL_KINDS = [
  "table",
  "view",
  "matview",
  "function",
  "procedure",
  "index",
  "constraint",
  "trigger",
  "sequence",
  "enum",
  "type"
];
function schemaDomainOf(value) {
  return SCHEMA_DOMAINS.find((domain2) => domain2 === value) ?? null;
}
function schemaScopeOf(value) {
  if (value === null || value === "") return void 0;
  return value === "public" || value === "all" ? value : null;
}
function ddlKindOf(value) {
  return DDL_KINDS.find((kind) => kind === value) ?? null;
}
function envFailure(error) {
  return { ok: false, error: { kind: "gateway", code: error.code, message: error.message, context: error.context } };
}
async function handleRequest(deps, request) {
  const url = new URL(request.url, "http://pg-console.local");
  const suffix = url.pathname.slice(ROUTE_PREFIX.length).replace(/^\/+/u, "").replace(/\/+$/u, "");
  const method = request.method.toUpperCase();
  try {
    if (suffix === "health") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on health`);
      return { status: 200, body: { ok: true, version: deps.version } };
    }
    if (suffix === "registry") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on registry`);
      return { status: 200, body: await deps.registry.read() };
    }
    if (suffix === "instance/save") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on instance/save`);
      const input = readInstanceSave(request.body);
      if (typeof input === "string") return protocol(400, input);
      if (input.id === void 0 && input.credential === void 0) return protocol(400, "a new instance needs a credential");
      return { status: 200, body: await deps.registry.saveInstance(input) };
    }
    if (suffix === "instance/delete") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on instance/delete`);
      const id = isRecord2(request.body) ? nonEmptyString(request.body.id) : void 0;
      if (id === void 0) return protocol(400, "id is required");
      const body = { id };
      return { status: 200, body: await deps.registry.deleteInstance(body.id) };
    }
    if (suffix === "entry/save") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on entry/save`);
      const input = readEntrySave(request.body);
      if (typeof input === "string") return protocol(400, input);
      return { status: 200, body: await deps.registry.saveEntry(input) };
    }
    if (suffix === "entry/delete") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on entry/delete`);
      const id = isRecord2(request.body) ? nonEmptyString(request.body.id) : void 0;
      if (id === void 0) return protocol(400, "id is required");
      return { status: 200, body: await deps.registry.deleteEntry(id) };
    }
    if (suffix === "binding/resolve") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on binding/resolve`);
      const sessionId = sessionIdOf(url);
      if (sessionId === void 0) return protocol(400, "sessionId query parameter is required");
      return { status: 200, body: await deps.registry.resolveBinding(sessionId) };
    }
    if (suffix === "binding/set") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on binding/set`);
      const body = request.body;
      if (!isRecord2(body)) return protocol(400, "body must be an object");
      const sessionId = nonEmptyString(body.sessionId);
      const entryId = nonEmptyString(body.entryId);
      if (sessionId === void 0) return protocol(400, "sessionId is required");
      if (entryId === void 0) return protocol(400, "entryId is required");
      const input = { sessionId, entryId };
      const answer = await deps.registry.setBinding(input.sessionId, input.entryId);
      if ("protocol" in answer) return protocol(400, answer.protocol);
      return { status: 200, body: answer };
    }
    if (suffix === "binding/override") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on binding/override`);
      const body = request.body;
      if (!isRecord2(body)) return protocol(400, "body must be an object");
      const sessionId = nonEmptyString(body.sessionId);
      if (sessionId === void 0) return protocol(400, "sessionId is required");
      if (body.entryId !== null && nonEmptyString(body.entryId) === void 0) {
        return protocol(400, "entryId must be a string or null");
      }
      const input = { sessionId, entryId: body.entryId === null ? null : nonEmptyString(body.entryId) ?? null };
      return { status: 200, body: await deps.registry.setOverride(input.sessionId, input.entryId) };
    }
    if (suffix === "env/candidates") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on env/candidates`);
      const body = request.body;
      const file = isRecord2(body) ? nonEmptyString(body.file) : void 0;
      if (file === void 0) return protocol(400, "file is required");
      const input = { file };
      try {
        return { status: 200, body: { ok: true, candidates: await deps.envCandidates(input.file) } };
      } catch (error) {
        if (error instanceof EnvError) return domain(envFailure(error));
        throw error;
      }
    }
    if (suffix === "probe") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on probe`);
      return await handleProbe(deps, request.body);
    }
    if (suffix === "databases") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on databases`);
      const instanceId = nonEmptyString(url.searchParams.get("instanceId"));
      if (instanceId === void 0) return protocol(400, "instanceId query parameter is required");
      const instance = await deps.registry.instanceRecord(instanceId);
      if (instance === void 0) {
        return domain({ ok: false, error: { kind: "gateway", code: "instance-not-found", message: `no instance ${instanceId}` } });
      }
      const target = await deps.registry.connectionTarget(instance);
      if ("ok" in target) return domain(target);
      return { status: 200, body: (await deps.listDatabases(target, {})).body };
    }
    if (suffix === "execute") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on execute`);
      const input = readExecute(request.body);
      if (typeof input === "string") return protocol(400, input);
      const answer = await deps.execute(input);
      return { status: 200, body: answer.body };
    }
    if (suffix === "cell") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on cell`);
      const input = readCell(request.body);
      if (typeof input === "string") return protocol(400, input);
      const answer = await deps.cell(input);
      return { status: 200, body: answer.body };
    }
    if (suffix === "schema") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on schema`);
      const entryId = nonEmptyString(url.searchParams.get("entryId"));
      if (entryId === void 0) return protocol(400, "entryId query parameter is required");
      const domain2 = schemaDomainOf(url.searchParams.get("domain"));
      if (domain2 === null) return protocol(400, `domain must be one of ${SCHEMA_DOMAINS.join(", ")}`);
      const scope = schemaScopeOf(url.searchParams.get("scope"));
      if (scope === null) return protocol(400, "scope must be public or all");
      const knownVersion = nonEmptyString(url.searchParams.get("knownVersion"));
      return {
        status: 200,
        body: await deps.introspect.schema({
          entryId,
          domain: domain2,
          scope: scope ?? "public",
          ...knownVersion === void 0 ? {} : { knownVersion }
        })
      };
    }
    if (suffix === "ddl") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on ddl`);
      const entryId = nonEmptyString(url.searchParams.get("entryId"));
      if (entryId === void 0) return protocol(400, "entryId query parameter is required");
      const kind = ddlKindOf(url.searchParams.get("kind"));
      if (kind === null) return protocol(400, `kind must be one of ${DDL_KINDS.join(", ")}`);
      const schema = nonEmptyString(url.searchParams.get("schema"));
      if (schema === void 0) return protocol(400, "schema query parameter is required");
      const name2 = nonEmptyString(url.searchParams.get("name"));
      if (name2 === void 0) return protocol(400, "name query parameter is required");
      const oid = nonEmptyString(url.searchParams.get("oid"));
      const table = nonEmptyString(url.searchParams.get("table"));
      const argsParam = url.searchParams.get("args");
      const args = argsParam === null ? void 0 : argsParam;
      return {
        status: 200,
        body: await deps.introspect.ddl({
          entryId,
          kind,
          schema,
          name: name2,
          ...oid === void 0 ? {} : { oid },
          ...args === void 0 ? {} : { args },
          ...table === void 0 ? {} : { table }
        })
      };
    }
    return protocol(404, `no pg-console route for ${method} ${url.pathname}`);
  } catch (error) {
    return protocol(500, error instanceof Error ? error.message : String(error));
  }
}
async function inlineTarget(deps, instance, database) {
  const host = nonEmptyString(instance.host);
  const user = nonEmptyString(instance.user);
  if (host === void 0 || user === void 0) return { ok: false, error: { kind: "gateway", code: "connect-failed", message: "host and user are required" } };
  const port = portOf(instance.port);
  const ssl = sslOf(instance.ssl) ?? "prefer";
  const credential = credentialOf(instance.credential);
  if (credential === void 0 || credential === null) {
    return { ok: false, error: { kind: "gateway", code: "connect-failed", message: "credential is required" } };
  }
  if (credential.kind === "inline") {
    return { host, port: port ?? 5432, user, password: credential.password, database: database ?? "", ssl };
  }
  try {
    const resolved = await deps.resolveEnv(credential.file, credential.key ?? "DATABASE_URL");
    return { host, port: port ?? 5432, user, password: resolved.password, database: database ?? resolved.database, ssl };
  } catch (error) {
    if (error instanceof EnvError) return envFailure(error);
    throw error;
  }
}
async function handleProbe(deps, body) {
  if (!isRecord2(body)) return protocol(400, "body must be an object");
  const database = optionalString(body.database);
  if (database === null) return protocol(400, "database must be a string");
  const timeout = isRecord2(body.options) ? body.options.connectTimeoutMs : void 0;
  if (timeout !== void 0 && (typeof timeout !== "number" || timeout <= 0)) {
    return protocol(400, "options.connectTimeoutMs must be a positive number");
  }
  const options = timeout === void 0 ? {} : { connectTimeoutMs: timeout };
  const instanceId = nonEmptyString(body.instanceId);
  if (instanceId !== void 0) {
    const record = await deps.registry.instanceRecord(instanceId);
    if (record === void 0) {
      return domain({ ok: false, error: { kind: "gateway", code: "instance-not-found", message: `no instance ${instanceId}` } });
    }
    const target2 = await deps.registry.connectionTarget(record, database === "" ? void 0 : database);
    if ("ok" in target2) return domain(target2);
    const answer2 = await deps.probe(target2, database === "" ? void 0 : database, options);
    return { status: 200, body: answer2.body };
  }
  if (!isRecord2(body.instance)) return protocol(400, "instanceId or instance is required");
  const target = await inlineTarget(deps, body.instance, database === "" ? void 0 : database);
  if ("ok" in target) return domain(target);
  const answer = await deps.probe(target, database === "" ? void 0 : database, options);
  return { status: 200, body: answer.body };
}
function registerPgConsoleRoutes(webServer, deps) {
  return webServer.register({
    kind: "prefix",
    path: ROUTE_PREFIX,
    handler: async (req, res) => {
      let body;
      try {
        body = await readJsonBody(req);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        sendJson(res, message.includes("too large") ? 413 : 400, { error: { kind: "protocol", message } });
        return;
      }
      const response = await handleRequest(deps, { method: req.method ?? "GET", url: req.url ?? "/", body });
      sendJson(res, response.status, response.body);
    }
  });
}
function sendJson(res, status, body) {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(text),
    "cache-control": "no-store"
  });
  res.end(text);
}
async function readJsonBody(req) {
  if (req.method !== "POST") return void 0;
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.byteLength;
    if (size > MAX_BODY_BYTES) throw new Error("request body too large");
    chunks.push(buffer);
  }
  if (chunks.length === 0) return {};
  const text = Buffer.concat(chunks).toString("utf8");
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("request body is not JSON");
  }
}

// src/host/session.ts
function readTransactionStatus(client) {
  const value = client._txStatus;
  return value === "I" || value === "T" || value === "E" ? value : null;
}
function sessionKey(entryId, dshSessionId) {
  return `${entryId}\0${dshSessionId}`;
}
function createSqlSessionRegistry(options) {
  const { pools } = options;
  const newId = options.newId ?? (() => `sql-${Math.random().toString(36).slice(2, 10)}`);
  const now = options.now ?? (() => Date.now());
  const byKey = /* @__PURE__ */ new Map();
  const byId = /* @__PURE__ */ new Map();
  const forget = (record) => {
    byKey.delete(sessionKey(record.entryId, record.dshSessionId));
    byId.delete(record.sqlSessionId);
  };
  const closeRecord = async (record) => {
    forget(record);
    const status = readTransactionStatus(record.client);
    try {
      if (status === "T" || status === "E") await record.client.query("ROLLBACK");
    } catch {
    }
    record.client.release();
  };
  return {
    async ensure(lease, dshSessionId) {
      const key = sessionKey(lease.entryId, dshSessionId);
      const existing = byKey.get(key);
      if (existing !== void 0) {
        existing.lastUsedAt = now();
        return existing;
      }
      const client = await pools.acquire(lease);
      const record = {
        sqlSessionId: newId(),
        entryId: lease.entryId,
        dshSessionId,
        client,
        backendPid: typeof client.processID === "number" ? client.processID : void 0,
        lastUsedAt: now()
      };
      byKey.set(key, record);
      byId.set(record.sqlSessionId, record);
      return record;
    },
    byId(sqlSessionId) {
      return byId.get(sqlSessionId);
    },
    transactionStatus(record) {
      return readTransactionStatus(record.client) ?? "I";
    },
    async close(sqlSessionId) {
      const record = byId.get(sqlSessionId);
      if (record === void 0) return false;
      await closeRecord(record);
      return true;
    },
    async closeForEntry(entryId) {
      const records = [...byId.values()].filter((record) => record.entryId === entryId);
      await Promise.all(records.map((record) => closeRecord(record)));
      return records.length;
    },
    async closeAll() {
      const records = [...byId.values()];
      await Promise.all(records.map((record) => closeRecord(record)));
    },
    size() {
      return byId.size;
    }
  };
}

// src/host/storage.ts
import { randomUUID as randomUUID2 } from "node:crypto";
import { mkdir, readFile as readFile2, rename, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, dirname, join } from "node:path";
import { z } from "zod";
var PG_CONSOLE_DOMAIN_NAME = "dsh_pg_console";
var INSTANCE_TABLE = "instances";
var ENTRY_TABLE = "entries";
var BINDING_TABLE = "bindings";
var HISTORY_TABLE = "history";
var SESSION_CONFIG_TABLE = "session_config";
var sslSchema = z.enum(["disable", "prefer", "require"]);
var credentialSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("inline"), password: z.string() }),
  z.object({ kind: z.literal("env"), file: z.string(), key: z.string() })
]);
var instanceSchema = z.object({
  id: z.string(),
  label: z.string(),
  host: z.string(),
  port: z.number().int(),
  user: z.string(),
  ssl: sslSchema,
  credential: credentialSchema
});
var entrySchema = z.object({
  id: z.string(),
  instanceId: z.string(),
  database: z.string(),
  label: z.string().optional(),
  readOnly: z.boolean(),
  searchPath: z.string().optional()
});
var bindingSchema = z.object({ version: z.literal(1), entryId: z.string() });
var PG_CONSOLE_DOMAIN_SPEC = {
  name: PG_CONSOLE_DOMAIN_NAME,
  version: 1,
  invalidRecords: "backup-and-skip",
  tables: {
    [INSTANCE_TABLE]: { valueSchema: instanceSchema },
    [ENTRY_TABLE]: { valueSchema: entrySchema },
    [BINDING_TABLE]: { valueSchema: bindingSchema },
    [HISTORY_TABLE]: { valueSchema: z.unknown() },
    [SESSION_CONFIG_TABLE]: { valueSchema: z.unknown() }
  }
};
function emptyDocument() {
  return { version: 1, instances: [], entries: [], bindings: {}, history: {}, sessionConfig: {} };
}
function historyCount(record) {
  if (typeof record !== "object" || record === null) return 0;
  const items = record.items;
  return Array.isArray(items) ? items.length : 0;
}
function sessionConfigCount(record) {
  if (typeof record !== "object" || record === null) return 0;
  const gucs = record.gucs;
  return typeof gucs === "object" && gucs !== null && Object.keys(gucs).length > 0 ? 1 : 0;
}
function createQueue() {
  let tail = Promise.resolve();
  return (operation) => {
    const result = tail.then(operation);
    tail = result.then(
      () => void 0,
      () => void 0
    );
    return result;
  };
}
function createDocumentStore(tier, read, write) {
  const enqueue = createQueue();
  let cached;
  const load = async () => {
    cached ??= await read();
    return cached;
  };
  const mutate = async (change) => {
    await enqueue(async () => {
      const document = await load();
      change(document);
      await write(document);
    });
  };
  return {
    tier,
    async loadInstances() {
      return (await load()).instances;
    },
    async loadEntries() {
      return (await load()).entries;
    },
    async loadBindings() {
      const document = await load();
      return Object.entries(document.bindings).map(([workspacePath, entryId]) => ({ workspacePath, entryId }));
    },
    async putInstance(record) {
      await mutate((document) => {
        document.instances = [...document.instances.filter((instance) => instance.id !== record.id), record];
      });
    },
    async deleteInstance(id) {
      await mutate((document) => {
        document.instances = document.instances.filter((instance) => instance.id !== id);
      });
    },
    async putEntry(record) {
      await mutate((document) => {
        document.entries = [...document.entries.filter((entry) => entry.id !== record.id), record];
      });
    },
    async deleteEntry(id) {
      await mutate((document) => {
        document.entries = document.entries.filter((entry) => entry.id !== id);
        delete document.history[id];
        delete document.sessionConfig[id];
        for (const [workspacePath, entryId] of Object.entries(document.bindings)) {
          if (entryId === id) delete document.bindings[workspacePath];
        }
      });
    },
    async putBinding(workspacePath, entryId) {
      await mutate((document) => {
        document.bindings[workspacePath] = entryId;
      });
    },
    async deleteBinding(workspacePath) {
      await mutate((document) => {
        delete document.bindings[workspacePath];
      });
    },
    async countHistory(entryId) {
      return historyCount((await load()).history[entryId]);
    },
    async deleteHistory(entryId) {
      await mutate((document) => {
        delete document.history[entryId];
      });
    },
    async countSessionConfig(entryId) {
      return sessionConfigCount((await load()).sessionConfig[entryId]);
    },
    async deleteSessionConfig(entryId) {
      await mutate((document) => {
        delete document.sessionConfig[entryId];
      });
    },
    async sweepOrphans(entryIds) {
      const known = new Set(entryIds);
      let history = 0;
      let sessionConfig = 0;
      await mutate((document) => {
        for (const key of Object.keys(document.history)) {
          if (known.has(key)) continue;
          history += 1;
          delete document.history[key];
        }
        for (const key of Object.keys(document.sessionConfig)) {
          if (known.has(key)) continue;
          sessionConfig += 1;
          delete document.sessionConfig[key];
        }
      });
      return { history, sessionConfig };
    },
    async close() {
    }
  };
}
function registryConfigPath(home = homedir()) {
  return join(home, ".data", "dsh-pg-console", "registry.json");
}
function errorCode2(error) {
  return typeof error === "object" && error !== null && "code" in error ? error.code : void 0;
}
async function openFileStore(path) {
  const read = async () => {
    let text;
    try {
      text = await readFile2(path, "utf8");
    } catch (error) {
      if (errorCode2(error) === "ENOENT") return emptyDocument();
      throw error;
    }
    const parsed = JSON.parse(text);
    return parseRegistryDocument(parsed);
  };
  const write = async (document) => {
    const directory = dirname(path);
    const temporary = join(directory, `.${basename(path)}.tmp-${String(process.pid)}-${randomUUID2()}`);
    try {
      await mkdir(directory, { recursive: true });
      await writeFile(temporary, `${JSON.stringify(document, null, 2)}
`, {
        encoding: "utf8",
        mode: 384,
        flag: "wx"
      });
      await rename(temporary, path);
    } finally {
      await rm(temporary, { force: true }).catch(() => void 0);
    }
  };
  return createDocumentStore("data", read, write);
}
function parseRegistryDocument(value) {
  if (typeof value !== "object" || value === null) throw new Error("registry: document must be an object");
  const document = value;
  if (document.version !== 1) throw new Error("registry: version must be 1");
  const instances = Array.isArray(document.instances) ? document.instances.map((item) => instanceSchema.parse(item)) : [];
  const entries = Array.isArray(document.entries) ? document.entries.map((item) => entrySchema.parse(item)) : [];
  const bindings = {};
  if (typeof document.bindings === "object" && document.bindings !== null) {
    for (const [key, entryId] of Object.entries(document.bindings)) {
      if (typeof entryId === "string") bindings[key] = entryId;
    }
  }
  const history = {};
  if (typeof document.history === "object" && document.history !== null) Object.assign(history, document.history);
  const sessionConfig = {};
  if (typeof document.sessionConfig === "object" && document.sessionConfig !== null) {
    Object.assign(sessionConfig, document.sessionConfig);
  }
  return { version: 1, instances, entries, bindings, history, sessionConfig };
}
function createMemoryStore() {
  const document = emptyDocument();
  return createDocumentStore("memory", async () => document, async () => void 0);
}
async function openDomainStore(storageDomain) {
  const domain2 = await storageDomain.open(PG_CONSOLE_DOMAIN_SPEC);
  const instanceTable = domain2.table(INSTANCE_TABLE);
  const entryTable = domain2.table(ENTRY_TABLE);
  const bindingTable = domain2.table(BINDING_TABLE);
  const historyTable = domain2.table(HISTORY_TABLE);
  const sessionConfigTable = domain2.table(SESSION_CONFIG_TABLE);
  const instances = /* @__PURE__ */ new Map();
  for (const [key, value] of instanceTable.entries()) instances.set(key, instanceSchema.parse(value));
  const entries = /* @__PURE__ */ new Map();
  for (const [key, value] of entryTable.entries()) entries.set(key, entrySchema.parse(value));
  const bindings = /* @__PURE__ */ new Map();
  for (const [key, value] of bindingTable.entries()) bindings.set(key, bindingSchema.parse(value).entryId);
  const enqueue = createQueue();
  return {
    tier: "domain",
    async loadInstances() {
      return [...instances.values()];
    },
    async loadEntries() {
      return [...entries.values()];
    },
    async loadBindings() {
      return [...bindings.entries()].map(([workspacePath, entryId]) => ({ workspacePath, entryId }));
    },
    async putInstance(record) {
      await enqueue(async () => {
        instances.set(record.id, record);
        await instanceTable.put(record.id, record);
      });
    },
    async deleteInstance(id) {
      await enqueue(async () => {
        instances.delete(id);
        await instanceTable.delete(id);
      });
    },
    async putEntry(record) {
      await enqueue(async () => {
        entries.set(record.id, record);
        await entryTable.put(record.id, record);
      });
    },
    async deleteEntry(id) {
      await enqueue(async () => {
        entries.delete(id);
        await entryTable.delete(id);
        await historyTable.delete(id);
        await sessionConfigTable.delete(id);
        for (const [workspacePath, entryId] of bindings) {
          if (entryId !== id) continue;
          bindings.delete(workspacePath);
          await bindingTable.delete(workspacePath);
        }
      });
    },
    async putBinding(workspacePath, entryId) {
      await enqueue(async () => {
        bindings.set(workspacePath, entryId);
        await bindingTable.put(workspacePath, { version: 1, entryId });
      });
    },
    async deleteBinding(workspacePath) {
      await enqueue(async () => {
        bindings.delete(workspacePath);
        await bindingTable.delete(workspacePath);
      });
    },
    async countHistory(entryId) {
      return historyCount(historyTable.get(entryId));
    },
    async deleteHistory(entryId) {
      await historyTable.delete(entryId);
    },
    async countSessionConfig(entryId) {
      return sessionConfigCount(sessionConfigTable.get(entryId));
    },
    async deleteSessionConfig(entryId) {
      await sessionConfigTable.delete(entryId);
    },
    async sweepOrphans(entryIds) {
      const known = new Set(entryIds);
      let history = 0;
      let sessionConfig = 0;
      for (const [key] of historyTable.entries()) {
        if (known.has(key)) continue;
        history += 1;
        await historyTable.delete(key);
      }
      for (const [key] of sessionConfigTable.entries()) {
        if (known.has(key)) continue;
        sessionConfig += 1;
        await sessionConfigTable.delete(key);
      }
      return { history, sessionConfig };
    },
    async close() {
      await domain2.close();
    }
  };
}
async function openRegistryStore(options) {
  let degradedFromDomain;
  if (options.storageDomain !== void 0) {
    try {
      return { store: await openDomainStore(options.storageDomain) };
    } catch (error) {
      degradedFromDomain = error instanceof Error ? error.message : String(error);
    }
  }
  try {
    const store = await openFileStore(options.configPath ?? registryConfigPath());
    await store.loadInstances();
    return { store, degradedFromDomain };
  } catch {
    return { store: createMemoryStore(), degradedFromDomain };
  }
}

// src/index.ts
var name = PACKAGE_NAME;
var inject = ["sessions", "sessionPersistence"];
var WEB_SERVER_POLL_MS = 250;
var WEB_SERVER_WAIT_MS = 15e3;
function readService(ctx, serviceName) {
  const value = ctx.get?.(serviceName);
  return value === null ? void 0 : value;
}
async function sessionWorkspace(sessionId, sessions, persistence) {
  const live = sessions?.get(sessionId)?.header?.cwd;
  let directory = typeof live === "string" && live !== "" ? live : void 0;
  if (directory === void 0) {
    try {
      const persisted = (await persistence?.stat(sessionId))?.header?.cwd;
      if (typeof persisted === "string" && persisted !== "") directory = persisted;
    } catch {
    }
  }
  if (directory === void 0) return void 0;
  try {
    return await realpath(directory);
  } catch {
    return directory;
  }
}
function whenWebServer(host, register) {
  const found = () => readService(host, "webServer");
  const present = found();
  if (present !== void 0) {
    register(present);
    return;
  }
  const startedAt = Date.now();
  const timer = setInterval(() => {
    const webServer = found();
    if (webServer === void 0) {
      if (Date.now() - startedAt > WEB_SERVER_WAIT_MS) clearInterval(timer);
      return;
    }
    clearInterval(timer);
    register(webServer);
  }, WEB_SERVER_POLL_MS);
}
function apply(ctx) {
  const host = ctx;
  whenWebServer(host, (webServer) => {
    const sessions = readService(host, "sessions");
    const persistence = readService(host, "sessionPersistence");
    const storageDomain = readService(host, "storageDomain");
    void (async () => {
      const opened = await openRegistryStore({ storageDomain });
      const pools = createPoolRegistry();
      const sqlSessions = createSqlSessionRegistry({ pools });
      let execution;
      const registry = createRegistryService({
        store: opened.store,
        hooks: {
          resolveWorkspace: (sessionId) => sessionWorkspace(sessionId, sessions, persistence),
          // Deleting an entry must also let go of anything pinned to it: the
          // SQL session holds a connection, and retained rows belong to
          // executions that pointed at the entry.
          releaseEntry: (entryId) => execution === void 0 ? { executions: 0, sqlSessions: 0 } : execution.releaseEntry(entryId)
        }
      });
      execution = createExecutionService({
        pools,
        sessions: sqlSessions,
        deps: {
          entryRecord: async (entryId) => {
            const entry = await registry.entryRecord(entryId);
            return entry === void 0 ? void 0 : { readOnly: entry.readOnly };
          },
          connectionTarget: async (entryId) => {
            const entry = await registry.entryRecord(entryId);
            if (entry === void 0) {
              return { ok: false, error: { kind: "gateway", code: "entry-not-found", message: `no entry ${entryId}` } };
            }
            const instance = await registry.instanceRecord(entry.instanceId);
            if (instance === void 0) {
              return {
                ok: false,
                error: { kind: "gateway", code: "instance-not-found", message: `no instance ${entry.instanceId}` }
              };
            }
            return await registry.connectionTarget(instance, entry.database);
          }
        }
      });
      const deps = {
        registry,
        introspect: createIntrospectService({ registry }),
        envCandidates: readEnvCandidates,
        resolveEnv: resolveEnvReference,
        probe: (target, database, options) => probeConnection(target, database, options),
        listDatabases: (target, options) => listDatabases(target, options),
        execute: (request) => execution.execute(request),
        cell: (request) => execution.cell(request),
        version: HOST_VERSION
      };
      const unregister = registerPgConsoleRoutes(webServer, deps);
      host.effect?.(() => async () => {
        unregister();
        await execution?.close();
        await registry.close();
      });
    })();
  });
}
var index_default = { name, inject, apply };
export {
  PACKAGE_NAME,
  apply,
  index_default as default,
  inject,
  name,
  sessionWorkspace
};
