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

// src/host/history.ts
import { randomUUID } from "node:crypto";

// src/shared.ts
var PACKAGE_NAME = "dsh-pg-console";
var ROUTE_PREFIX = "/pg-console/api";
var HOST_VERSION = "0.1.0";
var HEALTH_PATH = `${ROUTE_PREFIX}/health`;
var DEFAULT_ROW_LIMIT = 500;
var DEFAULT_STATEMENT_TIMEOUT_MS = 3e4;
var DEFAULT_LOCK_TIMEOUT_MS = 5e3;
var RETAINED_EXECUTIONS = 32;
var DEFAULT_CELL_BYTE_LIMIT = 64 * 1024;
var DEFAULT_RETENTION_BYTE_LIMIT = 8 * 1024 * 1024;
var DEFAULT_TOTAL_RETENTION_BYTE_LIMIT = 64 * 1024 * 1024;
var DEFAULT_CURSOR_IDLE_TTL_MS = 6e4;
var RETAINED_RELEASED_IDS = 64;
var TRUNC_HEAD_CHARS = 2e3;
var SESSION_GUC_WHITELIST = [
  "search_path",
  "role",
  "statement_timeout",
  "lock_timeout",
  "idle_in_transaction_session_timeout",
  "default_transaction_isolation",
  "TimeZone",
  "work_mem"
];
var DEFAULT_SESSION_IDLE_TTL_MS = 10 * 6e4;
var PERF_SORT_COLUMNS = ["total_exec_time", "mean_exec_time", "calls", "rows"];
var PERF_DEFAULT_LIMIT = 100;
var PERF_MAX_LIMIT = 1e3;
var EXPLAIN_OPTION_NAMES = [
  "verbose",
  "costs",
  "settings",
  "buffers",
  "wal",
  "timing",
  "summary",
  "generic_plan"
];
var HISTORY_SQL_MAX_BYTES = 32 * 1024;
var HISTORY_ERROR_MAX_BYTES = 2 * 1024;
var HISTORY_MAX_ITEMS = 500;
var HISTORY_MAX_BYTES = 1024 * 1024;
var HISTORY_PAGE_SIZE = 50;
var HISTORY_MAX_PAGE_SIZE = 500;

// src/host/history.ts
function truncateUtf8(text, maxBytes) {
  const originalBytes = Buffer.byteLength(text, "utf8");
  if (originalBytes <= maxBytes) return void 0;
  let used = 0;
  let end = 0;
  for (const character of text) {
    const size = Buffer.byteLength(character, "utf8");
    if (used + size > maxBytes) break;
    used += size;
    end += character.length;
  }
  return { text: text.slice(0, end), originalBytes };
}
function refuse(code, message) {
  return { ok: false, error: { kind: "gateway", code, message } };
}
function recordBytes(record) {
  return Buffer.byteLength(JSON.stringify(record), "utf8");
}
function enforceBudgets(record) {
  const items = [...record.items];
  while (items.length > HISTORY_MAX_ITEMS) items.pop();
  while (items.length > 1 && recordBytes({ version: 1, items }) > HISTORY_MAX_BYTES) items.pop();
  return { version: 1, items };
}
function createHistoryService(options) {
  const { store } = options;
  const newId = options.newId ?? (() => randomUUID());
  const queues = /* @__PURE__ */ new Map();
  const serialise = (entryId, action) => {
    const previous = queues.get(entryId) ?? Promise.resolve();
    const run = previous.then(action, action);
    queues.set(
      entryId,
      run.then(
        () => void 0,
        () => void 0
      )
    );
    return run;
  };
  const itemOf = (settlement, workspace) => {
    const sql = truncateUtf8(settlement.sql, HISTORY_SQL_MAX_BYTES);
    const message = settlement.errorMessage === void 0 ? void 0 : truncateUtf8(settlement.errorMessage, HISTORY_ERROR_MAX_BYTES);
    return {
      id: newId(),
      startedAt: settlement.startedAt,
      durationMs: Math.max(0, Math.round(settlement.durationMs)),
      sql: sql?.text ?? settlement.sql,
      source: settlement.source,
      status: settlement.status,
      ...settlement.sqlState === void 0 ? {} : { sqlState: settlement.sqlState },
      ...settlement.errorMessage === void 0 ? {} : { errorMessage: message?.text ?? settlement.errorMessage },
      ...settlement.rowCount === void 0 ? {} : { rowCount: settlement.rowCount },
      ...settlement.resultTruncated === true ? { resultTruncated: true } : {},
      ...settlement.parameterized === true ? { parameterized: true } : {},
      ...workspace === void 0 ? {} : { workspace },
      ...sql === void 0 ? {} : { sqlTruncated: { originalBytes: sql.originalBytes } },
      // The writer decides whether the count is known: a single statement
      // passes nothing (absence reads as one), while a batch that failed
      // before its first result passes zero — that zero is the honest answer
      // and must survive to the panel.
      ...settlement.statementCount === void 0 ? {} : { statementCount: settlement.statementCount }
    };
  };
  return {
    async record(settlement) {
      try {
        const workspace = await options.resolveWorkspace?.(settlement.dshSessionId).catch(() => void 0);
        const item = itemOf(settlement, workspace);
        let stored = false;
        await serialise(settlement.entryId, async () => {
          if (!await options.entryExists(settlement.entryId)) return;
          const record = await store.loadHistory(settlement.entryId) ?? { version: 1, items: [] };
          await store.putHistory(settlement.entryId, enforceBudgets({ version: 1, items: [item, ...record.items] }));
          stored = true;
        });
        return stored ? item.id : void 0;
      } catch {
        return void 0;
      }
    },
    async read(query) {
      if (!await options.entryExists(query.entryId)) {
        return refuse("entry-not-found", `no entry ${query.entryId}`);
      }
      const record = await store.loadHistory(query.entryId);
      const items = record?.items ?? [];
      const size = Math.min(query.limit ?? HISTORY_PAGE_SIZE, HISTORY_MAX_PAGE_SIZE);
      let start = 0;
      if (query.before !== void 0) {
        const index = items.findIndex((item) => item.id === query.before);
        if (index < 0) {
          return { ok: true, items: [], total: items.length, hasMore: false, storage: store.tier };
        }
        start = index + 1;
      }
      const page = items.slice(start, start + size);
      return {
        ok: true,
        items: page,
        total: items.length,
        hasMore: start + page.length < items.length,
        storage: store.tier
      };
    },
    async delete(request) {
      return await serialise(request.entryId, async () => {
        const record = await store.loadHistory(request.entryId);
        const index = record?.items.findIndex((item) => item.id === request.id) ?? -1;
        if (record === void 0 || index < 0) {
          return refuse("history-not-found", `no history item ${request.id} on entry ${request.entryId}`);
        }
        const items = record.items.filter((item) => item.id !== request.id);
        if (items.length === 0) await store.deleteHistory(request.entryId);
        else await store.putHistory(request.entryId, { version: 1, items });
        return { ok: true };
      });
    },
    async clear(entryId) {
      if (!await options.entryExists(entryId)) {
        return refuse("entry-not-found", `no entry ${entryId}`);
      }
      return await serialise(entryId, async () => {
        const record = await store.loadHistory(entryId);
        const deleted = record?.items.length ?? 0;
        if (deleted > 0) await store.deleteHistory(entryId);
        return { ok: true, deleted };
      });
    }
  };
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
function refuse2(code, message, extra = {}) {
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
  return refuse2("undefined-object", message);
}
function ambiguousObject(message, candidates) {
  return refuse2("ambiguous-object", message, { candidates });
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
    return refuse2(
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
    if (entry === void 0) return refuse2("entry-not-found", `no entry ${entryId}`);
    const instance = await deps.registry.instanceRecord(entry.instanceId);
    if (instance === void 0) return refuse2("instance-not-found", `no instance ${entry.instanceId}`);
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
function utf8Bytes(text) {
  return Buffer.byteLength(text, "utf8");
}
function truncateCell(value, typeName, limitBytes, headChars = TRUNC_HEAD_CHARS) {
  if (limitBytes <= 0) return void 0;
  const head = (text2) => text2.length > headChars ? text2.slice(0, headChars) : text2;
  if (typeof value === "string") {
    const base = bareTypeName(typeName);
    if (base === "bytea" && value.startsWith("\\x")) {
      const bytes3 = Math.max(0, (value.length - 2) / 2);
      if (bytes3 <= limitBytes) return void 0;
      const truncation3 = { kind: "bytes", full: bytes3, head: head(value) };
      return { wire: { $trunc: truncation3 }, full: value, retainBytes: value.length };
    }
    const bytes2 = utf8Bytes(value);
    if (bytes2 <= limitBytes) return void 0;
    const truncation2 = { kind: "text", full: value.length, head: head(value) };
    return { wire: { $trunc: truncation2 }, full: value, retainBytes: bytes2 };
  }
  if (value === null || typeof value !== "object") return void 0;
  let text;
  try {
    text = JSON.stringify(value);
  } catch {
    return void 0;
  }
  if (typeof text !== "string") return void 0;
  const bytes = utf8Bytes(text);
  if (bytes <= limitBytes) return void 0;
  const truncation = { kind: "bytes", full: bytes, head: head(text) };
  return { wire: { $trunc: truncation }, full: value, retainBytes: bytes };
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
  const typesByEntry = /* @__PURE__ */ new Map();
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
  const prepareConnection = async (client, lease) => {
    const statements = [
      // `RESET ALL` covers the run-time parameters (`search_path`, budgets,
      // `TimeZone`), but the current role is not one of them: it has no
      // `pg_settings` row and needs its own reset.
      "RESET ROLE",
      "RESET ALL",
      `SET statement_timeout = ${String(DEFAULT_STATEMENT_TIMEOUT_MS)}`,
      `SET lock_timeout = ${String(DEFAULT_LOCK_TIMEOUT_MS)}`
    ];
    if (lease.readOnly) statements.push("SET default_transaction_read_only = on");
    await client.query(statements.join("; "));
  };
  const learnTypeNames = async (client, entryId) => {
    if (typesByEntry.has(entryId)) return;
    try {
      const answer = await client.query({ text: "SELECT oid, typname FROM pg_type", rowMode: "array" });
      const names = /* @__PURE__ */ new Map();
      for (const row of answer.rows ?? []) {
        const oid = Number(row[0]);
        const name2 = row[1];
        if (Number.isFinite(oid) && typeof name2 === "string" && name2 !== "") names.set(oid, name2);
      }
      typesByEntry.set(entryId, names);
    } catch {
      typesByEntry.set(entryId, /* @__PURE__ */ new Map());
    }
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
        typesByEntry.delete(lease.entryId);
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
        await prepareConnection(client, lease);
        await learnTypeNames(client, lease.entryId);
      } catch (error) {
        client.release(true);
        throw error;
      }
      return client;
    },
    async cancel(lease, client) {
      const processID = client.processID;
      const secretKey = client.secretKey;
      if (typeof processID !== "number" || typeof secretKey !== "number") return false;
      const loaded = await driver();
      const Connection = loaded?.Connection;
      if (typeof Connection !== "function") return false;
      try {
        const connection = new Connection(lease.target.ssl === "require" ? { ssl: { rejectUnauthorized: false } } : { ssl: false });
        connection.on("error", () => void 0);
        connection.on("connect", () => {
          try {
            connection.cancel(processID, secretKey);
          } catch {
          }
          const timer = setTimeout(() => {
            try {
              connection.end();
            } catch {
            }
          }, 50);
          timer.unref?.();
        });
        if (lease.target.host.startsWith("/")) {
          connection.connect(`${lease.target.host}/.s.PGSQL.${String(lease.target.port)}`);
        } else {
          connection.connect(lease.target.port, lease.target.host);
        }
        return true;
      } catch {
        return false;
      }
    },
    async release(entryId) {
      const record = pools.get(entryId);
      if (record === void 0) return;
      pools.delete(entryId);
      typesByEntry.delete(entryId);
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
    typeNames(entryId) {
      const names = new Map(createTypeNames(loadedDriver?.types?.builtins));
      const learned = entryId === void 0 ? void 0 : typesByEntry.get(entryId);
      if (learned !== void 0) {
        for (const [oid, name2] of learned) names.set(oid, name2);
      }
      return names;
    },
    async closeAll() {
      const records = [...pools.values()];
      pools.clear();
      typesByEntry.clear();
      await Promise.all(records.map((record) => record.pool.end().catch(() => void 0)));
    }
  };
}

// src/host/guard.ts
function maskSqlLiterals(sql) {
  return maskSql(sql, true);
}
function maskSql(sql, maskIdentifiers) {
  const out = sql.split("");
  const blank = (start, end) => {
    for (let index2 = start; index2 < end; index2 += 1) {
      if (out[index2] !== "\n" && out[index2] !== "\r") out[index2] = " ";
    }
  };
  let index = 0;
  while (index < sql.length) {
    const char = sql[index] ?? "";
    const next = sql[index + 1] ?? "";
    if (char === "-" && next === "-") {
      const start = index;
      while (index < sql.length && sql[index] !== "\n") index += 1;
      blank(start, index);
      continue;
    }
    if (char === "/" && next === "*") {
      const start = index;
      let depth = 1;
      index += 2;
      while (index < sql.length && depth > 0) {
        if (sql[index] === "/" && sql[index + 1] === "*") {
          depth += 1;
          index += 2;
        } else if (sql[index] === "*" && sql[index + 1] === "/") {
          depth -= 1;
          index += 2;
        } else {
          index += 1;
        }
      }
      blank(start, index);
      continue;
    }
    if (char === "'") {
      const escapeString = index > 0 && (sql[index - 1] === "E" || sql[index - 1] === "e");
      const start = index;
      index += 1;
      while (index < sql.length) {
        const current = sql[index] ?? "";
        if (escapeString && current === "\\") {
          index += 2;
          continue;
        }
        if (current === "'") {
          if (sql[index + 1] === "'") {
            index += 2;
            continue;
          }
          index += 1;
          break;
        }
        index += 1;
      }
      blank(start, index);
      continue;
    }
    if (char === '"') {
      const start = index;
      index += 1;
      while (index < sql.length) {
        if (sql[index] === '"') {
          if (sql[index + 1] === '"') {
            index += 2;
            continue;
          }
          index += 1;
          break;
        }
        index += 1;
      }
      if (maskIdentifiers) blank(start, index);
      continue;
    }
    if (char === "$") {
      const match = /^\$([A-Za-z_][A-Za-z0-9_]*)?\$/u.exec(sql.slice(index));
      if (match !== null) {
        const tag = match[0];
        const start = index;
        const close = sql.indexOf(tag, index + tag.length);
        index = close < 0 ? sql.length : close + tag.length;
        blank(start, index);
        continue;
      }
    }
    index += 1;
  }
  return out.join("");
}
var GUARD_PATTERNS = [
  {
    form: "default_transaction_read_only",
    pattern: /\b(?:set|reset)\s+(?:(?:session|local)\s+)?default_transaction_read_only\b/iu
  },
  {
    form: "transaction_read_only",
    pattern: /\bset\s+(?:(?:session|local)\s+)?transaction_read_only\b/iu
  },
  {
    form: "session_characteristics_read_write",
    pattern: /\bset\s+session\s+characteristics\s+as\s+transaction\s+read\s+write\b/iu
  },
  {
    form: "set_transaction_read_write",
    pattern: /\bset\s+(?:(?:session|local)\s+)?transaction\s+read\s+write\b/iu
  },
  {
    form: "begin_read_write",
    pattern: /\b(?:begin|start\s+transaction)\b[^;]*\bread\s+write\b/iu
  },
  { form: "reset_all", pattern: /\breset\s+all\b/iu }
];
var QUOTED_GUC_PATTERNS = [
  {
    form: "default_transaction_read_only",
    pattern: /\b(?:set|reset)\s+(?:(?:session|local)\s+)?(?:"default_transaction_read_only"|default_transaction_read_only(?!\w))/iu
  },
  {
    form: "transaction_read_only",
    pattern: /\bset\s+(?:(?:session|local)\s+)?(?:"transaction_read_only"|transaction_read_only(?!\w))/iu
  }
];
function readOnlyGuard(sql) {
  const masked = maskSqlLiterals(sql);
  const withIdentifiers = maskSql(sql, false);
  const hit = (form) => ({
    form,
    message: "this connection entry is read-only; the gateway refused a statement that tries to change the read-only mode (readOnly is an accident guard, not a security boundary). Remove the mode change, or register a writable entry."
  });
  for (const { form, pattern } of GUARD_PATTERNS) {
    if (pattern.test(masked)) return hit(form);
  }
  for (const { form, pattern } of QUOTED_GUC_PATTERNS) {
    if (pattern.test(withIdentifiers)) return hit(form);
  }
  return void 0;
}

// src/host/execute.ts
var MULTI_STATEMENT = "multiStatement";
function wasMultiStatement(error) {
  return typeof error === "object" && error !== null && error[MULTI_STATEMENT] === true;
}
var CURSOR_CLOSE_TIMEOUT_MS = 250;
var TRANSACTION_CONTROL = /^(?:begin|start\s+transaction|commit|end|rollback|abort|savepoint|release)\b/iu;
function stripLeadingComments(sql) {
  let rest = sql.trimStart();
  for (; ; ) {
    if (rest.startsWith("--")) {
      const newline = rest.indexOf("\n");
      if (newline < 0) return "";
      rest = rest.slice(newline + 1).trimStart();
      continue;
    }
    if (rest.startsWith("/*")) {
      let depth = 1;
      let index = 2;
      while (index < rest.length && depth > 0) {
        if (rest.startsWith("/*", index)) {
          depth += 1;
          index += 2;
        } else if (rest.startsWith("*/", index)) {
          depth -= 1;
          index += 2;
        } else {
          index += 1;
        }
      }
      if (depth > 0) return "";
      rest = rest.slice(index).trimStart();
      continue;
    }
    return rest;
  }
}
function isTransactionControl(sql) {
  return TRANSACTION_CONTROL.test(stripLeadingComments(sql));
}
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
function toResultSet(result, rows, rowLimit, forceTruncated, names = createTypeNames(), sink) {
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
  const rowsCut = forceTruncated || rows.length > page.length;
  const wireRows = page.map((row, rowIndex) => {
    const values = Array.isArray(row) ? row : [row];
    return values.map((value, columnIndex) => {
      const serialized = serializeCell(value, columns[columnIndex]?.typeName ?? "");
      if (sink === void 0) return serialized;
      const truncation = truncateCell(serialized, columns[columnIndex]?.typeName ?? "", sink.cellByteLimit, sink.headChars);
      if (truncation === void 0) return serialized;
      sink.truncatedCells += 1;
      sink.retain?.(rowIndex, columnIndex, truncation.full, truncation.retainBytes);
      return truncation.wire;
    });
  });
  return {
    command: typeof result.command === "string" ? result.command : "",
    rowCount: typeof result.rowCount === "number" ? result.rowCount : null,
    rows: wireRows,
    columns,
    ...rowsCut || (sink?.truncatedCells ?? 0) > 0 ? { truncated: { rows: rowsCut, cells: sink?.truncatedCells ?? 0 } } : {}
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
function resultList(raw) {
  if (raw === void 0 || raw === null) return [];
  return Array.isArray(raw) ? raw : [raw];
}
function queryConstructorOf(client) {
  const own = client.Query;
  if (typeof own === "function") return own;
  const ctor = client.constructor;
  const inherited = ctor?.Query;
  return typeof inherited === "function" ? inherited : void 0;
}
function isTruncationEnvelope(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  return typeof value["$trunc"] === "object" && value["$trunc"] !== null;
}
function createExecutionService(options) {
  const { pools, sessions, deps } = options;
  const now = deps.now ?? (() => Date.now());
  const openSession = deps.openSession ?? ((lease, dshSessionId) => sessions.ensure(lease, dshSessionId));
  const cursorLoader = deps.cursorLoader ?? loadCursorModule;
  const cursorIdleTtlMs = deps.cursorIdleTtlMs ?? DEFAULT_CURSOR_IDLE_TTL_MS;
  const retentionByteLimit = deps.retentionByteLimit ?? DEFAULT_RETENTION_BYTE_LIMIT;
  const totalRetentionByteLimit = deps.totalRetentionByteLimit ?? DEFAULT_TOTAL_RETENTION_BYTE_LIMIT;
  const defaultCellByteLimit = deps.cellByteLimit ?? DEFAULT_CELL_BYTE_LIMIT;
  const executions = /* @__PURE__ */ new Map();
  const releasedIds = /* @__PURE__ */ new Set();
  const cursorIdsBySession = /* @__PURE__ */ new Map();
  let totalRetainedBytes = 0;
  const rememberReleased = (executionId) => {
    releasedIds.add(executionId);
    while (releasedIds.size > RETAINED_RELEASED_IDS) {
      const oldest = releasedIds.values().next().value;
      if (oldest === void 0) break;
      releasedIds.delete(oldest);
    }
  };
  const leaseFor = async (entryId) => {
    const entry = await deps.entryRecord(entryId);
    if (entry === void 0) return gatewayError("entry-not-found", `no entry ${entryId}`);
    const target = await deps.connectionTarget(entryId);
    if ("ok" in target) return target;
    return { entryId, target, readOnly: entry.readOnly };
  };
  const defaultsFailure = (entryId, failed, message) => gatewayError("defaults-apply-failed", failed?.message ?? message ?? "the saved session defaults could not be applied", {
    entryId,
    guc: failed?.name ?? "session-config",
    ...failed?.sqlState === void 0 ? {} : { sqlState: failed.sqlState }
  });
  const clearRetained = (record) => {
    totalRetainedBytes = Math.max(0, totalRetainedBytes - record.retainedBytes);
    record.retainedBytes = 0;
    record.fullCells.clear();
  };
  const evictRetainedValues = (current, needed) => {
    const candidates = [...executions.values()].filter((record) => record !== current && record.state !== "running" && record.retainedBytes > 0).sort((left, right) => left.createdAt - right.createdAt);
    for (const record of candidates) {
      if (totalRetainedBytes + needed <= totalRetentionByteLimit) return;
      clearRetained(record);
    }
  };
  const sinkFor = (record, resultIndex, cellByteLimit, retainValues = true) => ({
    cellByteLimit,
    truncatedCells: 0,
    retain: (row, column, value, retainBytes) => {
      if (!retainValues) return;
      if (record.retainedBytes + retainBytes > retentionByteLimit) return;
      if (totalRetainedBytes + retainBytes > totalRetentionByteLimit) evictRetainedValues(record, retainBytes);
      if (totalRetainedBytes + retainBytes > totalRetentionByteLimit) return;
      record.fullCells.set(`${String(resultIndex)}:${String(row)}:${String(column)}`, value);
      record.retainedBytes += retainBytes;
      totalRetainedBytes += retainBytes;
    }
  });
  const nextPage = async (cursor, rowLimit, record, resultIndex, cellByteLimit, retainValues = true) => {
    const page = await readPage(cursor, rowLimit);
    const hasMore = cursor.state !== "done";
    const sink = sinkFor(record, resultIndex, cellByteLimit, retainValues);
    const set = toResultSet(page.result, page.rows, rowLimit, hasMore, pools.typeNames(record.entryId), sink);
    return { set, hasMore, truncatedCells: sink.truncatedCells };
  };
  const openCursor = async (client, request) => {
    const Cursor = await cursorLoader();
    if (Cursor === void 0) throw new PoolError("driver-unavailable", "pg-cursor could not be loaded on the host");
    const cursor = new Cursor(request.sql, [...request.params ?? []], { rowMode: "array" });
    void client.query(cursor);
    return cursor;
  };
  const budgetEntries = (request) => {
    const entries = [];
    if (request.options?.statementTimeoutMs !== void 0) {
      entries.push({ name: "statement_timeout", value: String(request.options.statementTimeoutMs) });
    }
    if (request.options?.lockTimeoutMs !== void 0) {
      entries.push({ name: "lock_timeout", value: String(request.options.lockTimeoutMs) });
    }
    return entries;
  };
  const applyBudgets = async (client, request) => {
    const entries = budgetEntries(request);
    if (entries.length === 0) return;
    const parts = entries.map((entry, index) => `set_config('${entry.name}', $${String(index + 1)}, true)`);
    await client.query({ text: `SELECT ${parts.join(", ")}`, values: entries.map((entry) => entry.value) });
  };
  const firstCell = (result) => {
    const rows = result.rows;
    if (!Array.isArray(rows) || rows.length === 0) return void 0;
    const row = rows[0];
    return Array.isArray(row) && typeof row[0] === "string" ? row[0] : void 0;
  };
  const applySessionBudgets = async (client, request) => {
    const entries = budgetEntries(request);
    if (entries.length === 0) return async () => void 0;
    const previous = /* @__PURE__ */ new Map();
    for (const entry of entries) {
      previous.set(entry.name, firstCell(await client.query({ text: `SHOW ${entry.name}`, rowMode: "array" })));
    }
    const parts = entries.map((entry, index) => `set_config('${entry.name}', $${String(index + 1)}, false)`);
    await client.query({ text: `SELECT ${parts.join(", ")}`, values: entries.map((entry) => entry.value) });
    return async () => {
      for (const entry of entries) {
        const value = previous.get(entry.name);
        if (value === void 0) continue;
        await client.query({ text: `SELECT set_config('${entry.name}', $1, false)`, values: [value] }).catch(() => void 0);
      }
    };
  };
  const applyUserBudgets = async (client, request) => {
    const wantsStatement = request.options?.statementTimeoutMs !== void 0;
    const wantsLock = request.options?.lockTimeoutMs !== void 0;
    if (!wantsStatement && !wantsLock) return void 0;
    const entries = [];
    if (wantsStatement) {
      const value = firstCell(await client.query({ text: "SHOW statement_timeout", rowMode: "array" }));
      entries.push({ name: "statement_timeout", value, next: String(request.options?.statementTimeoutMs) });
    }
    if (wantsLock) {
      const value = firstCell(await client.query({ text: "SHOW lock_timeout", rowMode: "array" }));
      entries.push({ name: "lock_timeout", value, next: String(request.options?.lockTimeoutMs) });
    }
    for (const entry of entries) {
      await client.query({ text: `SELECT set_config('${entry.name}', $1, true)`, values: [entry.next] });
    }
    return async () => {
      for (const entry of entries) {
        if (entry.value === void 0) continue;
        await client.query({ text: `SELECT set_config('${entry.name}', $1, true)`, values: [entry.value] }).catch(() => void 0);
      }
    };
  };
  const runSimpleQuery = async (client, sql) => {
    const QueryClass = queryConstructorOf(client);
    if (QueryClass === void 0) {
      try {
        return { ok: true, results: resultList(await client.query({ text: sql, rowMode: "array" })), partial: [] };
      } catch (error) {
        return { ok: false, results: [], partial: [], error };
      }
    }
    const query = new QueryClass({ text: sql, rowMode: "array" });
    const finished = new Promise((resolve, reject) => {
      query.on("end", resolve);
      query.on("error", reject);
    });
    void client.query(query);
    try {
      const results = resultList(await finished);
      return { ok: true, results, partial: [] };
    } catch (error) {
      const partial = resultList(query._results).filter((result) => typeof result.command === "string");
      return { ok: false, results: [], partial, error };
    }
  };
  const simpleResults = (record, raw, rowLimit, cellByteLimit) => raw.map((result, index) => toResultSet(result, result.rows ?? [], rowLimit, false, pools.typeNames(record.entryId), sinkFor(record, index, cellByteLimit)));
  const cellLimitOf = (request) => request.options?.cellByteLimit ?? defaultCellByteLimit;
  const fallbackToSimple = async (client, request, record, rowLimit, notices) => {
    notices.push({ severity: "NOTICE", message: "the statement contains multiple commands; re-ran it on the simple protocol" });
    const restore = await applySessionBudgets(client, request);
    try {
      const simple = await runSimpleQuery(client, request.sql);
      if (simple.ok) {
        return { results: simpleResults(record, simple.results, rowLimit, cellLimitOf(request)), hasMore: false, multiStatement: true };
      }
      return {
        results: simpleResults(record, simple.partial, rowLimit, cellLimitOf(request)),
        hasMore: false,
        failure: simple.error,
        multiStatement: true
      };
    } finally {
      await restore();
    }
  };
  const runGatewayOwned = async (client, request, rowLimit, record, session, stateless, notices) => {
    if (session !== void 0) session.gatewayTransaction = true;
    await client.query("BEGIN");
    let cursor;
    try {
      await applyBudgets(client, request);
      cursor = await openCursor(client, request);
      const page = await nextPage(cursor, rowLimit, record, 0, cellLimitOf(request));
      if (page.hasMore) {
        return {
          results: [page.set],
          hasMore: true,
          cursor: {
            handle: cursor,
            client,
            lease: record.lease,
            session,
            ownership: "gateway",
            stateless,
            rowLimit,
            cellByteLimit: cellLimitOf(request),
            columns: page.set.columns,
            restoreBudgets: void 0
          }
        };
      }
      await closeCursor(cursor);
      await client.query("COMMIT");
      if (session !== void 0) session.gatewayTransaction = false;
      return { results: [page.set], hasMore: false };
    } catch (error) {
      if (cursor !== void 0) await closeCursor(cursor);
      await client.query("ROLLBACK").catch(() => void 0);
      if (session !== void 0) session.gatewayTransaction = false;
      if (sqlStateOf2(error) === "42601" && request.params === void 0) {
        return await fallbackToSimple(client, request, record, rowLimit, notices);
      }
      throw error;
    }
  };
  const runIdleStatement = async (client, request, rowLimit, record, notices) => {
    let cursor;
    try {
      cursor = await openCursor(client, request);
      const page = await nextPage(cursor, rowLimit, record, 0, cellLimitOf(request));
      await closeCursor(cursor);
      return { results: [page.set], hasMore: false };
    } catch (error) {
      if (cursor !== void 0) await closeCursor(cursor);
      if (sqlStateOf2(error) === "42601" && request.params === void 0) {
        return await fallbackToSimple(client, request, record, rowLimit, notices);
      }
      throw error;
    }
  };
  const runInUserTransaction = async (client, request, rowLimit, record, session) => {
    const restore = await applyUserBudgets(client, request);
    let cursor;
    try {
      cursor = await openCursor(client, request);
      const page = await nextPage(cursor, rowLimit, record, 0, cellLimitOf(request));
      if (page.hasMore) {
        return {
          results: [page.set],
          hasMore: true,
          cursor: {
            handle: cursor,
            client,
            lease: record.lease,
            session,
            ownership: "user",
            stateless: false,
            rowLimit,
            cellByteLimit: cellLimitOf(request),
            columns: page.set.columns,
            restoreBudgets: restore
          }
        };
      }
      await closeCursor(cursor);
      return { results: [page.set], hasMore: false };
    } catch (error) {
      if (cursor !== void 0) await closeCursor(cursor);
      if (sqlStateOf2(error) === "42601" && request.params === void 0) {
        throw Object.assign(new Error("current transaction is aborted, commands ignored until end of transaction block"), {
          code: "25P02",
          severity: "ERROR",
          [MULTI_STATEMENT]: true
        });
      }
      throw error;
    } finally {
      if (cursor === void 0 || cursor.state === "done" || cursor.state === "error") await restore?.();
    }
  };
  const retainCursor = (record, cursor) => {
    record.cursor = cursor;
    record.client = void 0;
    if (cursor.session !== void 0) {
      const set = cursorIdsBySession.get(cursor.session.sqlSessionId) ?? /* @__PURE__ */ new Set();
      set.add(record.executionId);
      cursorIdsBySession.set(cursor.session.sqlSessionId, set);
    }
    scheduleExpiry(record);
  };
  const scheduleExpiry = (record) => {
    const cursor = record.cursor;
    if (cursor === void 0) return;
    if (cursor.timer !== void 0) clearTimeout(cursor.timer);
    const elapsed = now() - cursor.lastReadAt;
    const wait = Math.max(0, cursorIdleTtlMs - elapsed);
    const timer = setTimeout(() => {
      void expireCursor(record);
    }, wait);
    timer.unref?.();
    cursor.timer = timer;
  };
  const runExclusive = async (record, action) => {
    const previous = record.lock;
    let release;
    record.lock = new Promise((resolve) => {
      release = resolve;
    });
    await previous;
    try {
      return await action();
    } finally {
      release();
    }
  };
  const settleTransaction = async (client, sql) => {
    let timer;
    const deadline = new Promise((resolve) => {
      timer = setTimeout(() => resolve(false), CURSOR_CLOSE_TIMEOUT_MS);
      timer.unref?.();
    });
    const settled = await Promise.race([client.query(sql).then(() => true).catch(() => false), deadline]);
    if (timer !== void 0) clearTimeout(timer);
    return settled;
  };
  const disposeCursorLocked = async (record, options2) => {
    const cursor = record.cursor;
    if (cursor === void 0) return;
    record.cursor = void 0;
    if (cursor.timer !== void 0) clearTimeout(cursor.timer);
    if (cursor.session !== void 0) {
      const set = cursorIdsBySession.get(cursor.session.sqlSessionId);
      set?.delete(record.executionId);
      if (set !== void 0 && set.size === 0) cursorIdsBySession.delete(cursor.session.sqlSessionId);
    }
    await closeCursor(cursor.handle);
    if (cursor.stateless) {
      const settled = await settleTransaction(cursor.client, options2.abort === true ? "ROLLBACK" : "COMMIT");
      cursor.client.release(!settled);
    } else if (cursor.ownership === "gateway") {
      await settleTransaction(cursor.client, options2.abort === true ? "ROLLBACK" : "COMMIT");
      if (cursor.session !== void 0) cursor.session.gatewayTransaction = false;
    }
    await cursor.restoreBudgets?.();
    if (options2.keepResults !== true) {
      record.results = [];
      clearRetained(record);
    }
  };
  const disposeCursor = async (record, options2) => {
    await runExclusive(record, async () => disposeCursorLocked(record, options2));
  };
  const reclaimStatelessCursors = async (entryId) => {
    const targets = [...executions.values()].filter(
      (record) => record.state === "retained" && record.cursor?.stateless === true && record.lease.entryId === entryId
    );
    for (const target of targets) await disposeCursor(target, { abort: true, keepResults: true });
  };
  const acquireWithRecovery = async (entryId, attempt) => {
    try {
      return await attempt();
    } catch (error) {
      if (error instanceof PoolError && error.code === "pool-exhausted") {
        await reclaimStatelessCursors(entryId);
        return await attempt();
      }
      throw error;
    }
  };
  const expireCursor = async (record) => {
    await runExclusive(record, async () => {
      const cursor = record.cursor;
      if (cursor === void 0) return;
      if (now() - cursor.lastReadAt < cursorIdleTtlMs) {
        scheduleExpiry(record);
        return;
      }
      await disposeCursorLocked(record, { keepResults: true });
    });
  };
  const closeCursorsForSession = async (sqlSessionId) => {
    const ids = [...cursorIdsBySession.get(sqlSessionId) ?? []];
    for (const id of ids) {
      const record = executions.get(id);
      if (record !== void 0) await disposeCursor(record, { keepResults: true });
    }
  };
  const forget = async (record, options2) => {
    await disposeCursor(record, options2);
    if (options2.keepResults !== true) {
      record.results = [];
      clearRetained(record);
    }
    if (record.state === "running") record.releaseRequested = true;
    record.state = "released";
    executions.delete(record.executionId);
    rememberReleased(record.executionId);
  };
  const evictIfNeeded = async () => {
    while (executions.size > RETAINED_EXECUTIONS) {
      const oldest = [...executions.values()].find((record) => record.state !== "running");
      if (oldest === void 0) return;
      await forget(oldest, { abort: true });
    }
  };
  const registerRunning = (request, lease, client, session) => {
    const record = {
      executionId: request.executionId,
      entryId: request.entryId,
      lease,
      source: request.source,
      state: "running",
      cancelRequested: false,
      releaseRequested: false,
      results: [],
      fullCells: /* @__PURE__ */ new Map(),
      retainedBytes: 0,
      cursor: void 0,
      client,
      session,
      lock: Promise.resolve(),
      createdAt: now(),
      lastUsedAt: now()
    };
    executions.set(record.executionId, record);
    return record;
  };
  const sessionWire = (session) => {
    const actual = sessions.transactionStatus(session);
    const status = actual === "T" && session.gatewayTransaction ? "I" : actual;
    return { sqlSessionId: session.sqlSessionId, transaction: { status } };
  };
  const markCanceled = (error, record) => {
    const envelope = toDomainError(error);
    if (record.cancelRequested && envelope.error.kind === "pg" && envelope.error.sqlState === "57014") {
      return { ok: false, error: { ...envelope.error, canceled: true } };
    }
    return envelope;
  };
  const settleHistory = async (request, startedAt, outcome) => {
    if (deps.history === void 0) return void 0;
    const rowCounts = outcome.results.map((result) => result.rowCount).filter((count) => typeof count === "number");
    const sqlState = outcome.error?.kind === "pg" ? outcome.error.sqlState : void 0;
    try {
      return await deps.history.record({
        entryId: request.entryId,
        dshSessionId: request.sessionId,
        sql: request.sql,
        source: request.source,
        status: outcome.status,
        startedAt,
        durationMs: outcome.durationMs,
        // A batch carries the number of statements that produced a result,
        // zero included: a batch that failed on its first command ran none,
        // and omission would read as a single statement.
        ...outcome.multiStatement === true ? { statementCount: outcome.results.length } : {},
        ...rowCounts.length === 0 ? {} : { rowCount: rowCounts.reduce((sum, count) => sum + count, 0) },
        ...outcome.results.some((result) => result.truncated !== void 0) ? { resultTruncated: true } : {},
        ...(request.params?.length ?? 0) > 0 ? { parameterized: true } : {},
        ...sqlState === void 0 ? {} : { sqlState },
        ...outcome.error === void 0 ? {} : { errorMessage: outcome.error.message }
      });
    } catch {
      return void 0;
    }
  };
  return {
    executionExists(executionId) {
      const record = executions.get(executionId);
      return record !== void 0 && record.state !== "released";
    },
    async execute(request) {
      const lease = await leaseFor(request.entryId);
      if ("ok" in lease) return { ok: false, body: lease };
      if (lease.readOnly) {
        const refused = readOnlyGuard(request.sql);
        if (refused !== void 0) {
          return { ok: false, body: gatewayError("read-only-guard", refused.message, { form: refused.form }) };
        }
      }
      const rowLimit = request.options?.rowLimit ?? DEFAULT_ROW_LIMIT;
      const startedAt = now();
      let client;
      let sqlSession;
      if (request.source === "data-read") {
        try {
          client = await acquireWithRecovery(lease.entryId, () => pools.acquire(lease));
        } catch (error) {
          if (error instanceof PoolError) return { ok: false, body: gatewayError(error.code, error.message) };
          return { ok: false, body: toDomainError(error) };
        }
        try {
          const defaults = await deps.sessionDefaults?.resolve(request.entryId);
          if (defaults !== void 0 && Object.keys(defaults).length > 0) {
            const outcome = await deps.sessionDefaults?.apply(client, defaults);
            if (outcome?.failedGuc !== void 0) {
              client.release(true);
              return { ok: false, body: defaultsFailure(request.entryId, outcome.failedGuc) };
            }
          }
        } catch (error) {
          client.release(true);
          return { ok: false, body: defaultsFailure(request.entryId, void 0, error instanceof Error ? error.message : String(error)) };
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
          sqlSession = explicit ?? await acquireWithRecovery(lease.entryId, () => openSession(lease, request.sessionId));
        } catch (error) {
          if (error instanceof PoolError) return { ok: false, body: gatewayError(error.code, error.message) };
          return { ok: false, body: toDomainError(error) };
        }
        if (sqlSession.degraded !== void 0) {
          const failed = sqlSession.degraded.failedGuc;
          return {
            ok: false,
            body: gatewayError(
              "sql-session-degraded",
              `SQL session ${sqlSession.sqlSessionId} is blocked: the saved default ${failed.name} could not be applied (${failed.message}). Fix or clear that default in the session panel, then reopen the session.`,
              { failedGuc: failed.name, ...failed.sqlState === void 0 ? {} : { sqlState: failed.sqlState } }
            )
          };
        }
        await closeCursorsForSession(sqlSession.sqlSessionId);
        sessions.touch(sqlSession);
        client = sqlSession.client;
        sqlSession.busy = true;
      }
      const previous = executions.get(request.executionId);
      if (previous !== void 0) await forget(previous, { abort: true });
      const record = registerRunning(request, lease, client, sqlSession);
      const { notices, stop } = collectNotices(client);
      let keepClient = false;
      try {
        const before = sqlSession === void 0 ? "I" : sessions.transactionStatus(sqlSession);
        const inUserTransaction = sqlSession !== void 0 && before !== "I";
        const control = sqlSession !== void 0 && !inUserTransaction && isTransactionControl(request.sql);
        const outcome = inUserTransaction ? await runInUserTransaction(client, request, rowLimit, record, sqlSession) : control ? await runIdleStatement(client, request, rowLimit, record, notices) : await runGatewayOwned(client, request, rowLimit, record, sqlSession, request.source === "data-read", notices);
        record.state = "retained";
        record.results = outcome.results;
        record.client = void 0;
        record.lastUsedAt = now();
        if (outcome.cursor !== void 0) {
          retainCursor(record, { ...outcome.cursor, lastReadAt: now(), timer: void 0 });
          keepClient = true;
        }
        const durationMs = Math.max(0, now() - startedAt);
        if (outcome.failure !== void 0) {
          const envelope = markCanceled(outcome.failure, record);
          const historyId2 = await settleHistory(request, startedAt, {
            status: envelope.error.kind === "pg" && envelope.error.canceled === true ? "canceled" : "error",
            error: envelope.error,
            results: outcome.results,
            durationMs,
            ...outcome.multiStatement === true ? { multiStatement: true } : {}
          });
          const failure = {
            ok: false,
            error: envelope.error,
            executionId: request.executionId,
            ...historyId2 === void 0 ? {} : { historyId: historyId2 },
            ...outcome.results.length === 0 ? {} : { results: outcome.results },
            ...sqlSession === void 0 ? {} : { session: sessionWire(sqlSession) },
            ...notices.length === 0 ? {} : { notices },
            durationMs
          };
          if (record.releaseRequested) await forget(record, { keepResults: false });
          else await evictIfNeeded();
          return { ok: false, body: failure };
        }
        const historyId = await settleHistory(request, startedAt, {
          status: "ok",
          results: outcome.results,
          durationMs,
          ...outcome.multiStatement === true ? { multiStatement: true } : {}
        });
        const body = {
          ok: true,
          executionId: request.executionId,
          results: outcome.results,
          ...outcome.hasMore ? { cursor: { hasMore: true } } : {},
          ...sqlSession === void 0 ? {} : { session: sessionWire(sqlSession) },
          ...notices.length === 0 ? {} : { notices },
          durationMs,
          ...historyId === void 0 ? {} : { historyId }
        };
        if (record.releaseRequested) await forget(record, { keepResults: false });
        else await evictIfNeeded();
        return { ok: true, body };
      } catch (error) {
        record.state = "retained";
        record.results = [];
        record.client = void 0;
        record.lastUsedAt = now();
        if (record.releaseRequested) await forget(record, { keepResults: false });
        else await evictIfNeeded();
        const durationMs = Math.max(0, now() - startedAt);
        if (error instanceof PoolError) {
          return { ok: false, body: gatewayError(error.code, error.message) };
        }
        const envelope = sqlStateOf2(error) === "57014" ? markCanceled(error, record) : toDomainError(error);
        const historyId = await settleHistory(request, startedAt, {
          status: envelope.error.kind === "pg" && envelope.error.canceled === true ? "canceled" : "error",
          error: envelope.error,
          results: [],
          durationMs,
          ...wasMultiStatement(error) ? { multiStatement: true } : {}
        });
        const failure = {
          ok: false,
          error: envelope.error,
          executionId: request.executionId,
          ...historyId === void 0 ? {} : { historyId },
          ...sqlSession === void 0 ? {} : { session: sessionWire(sqlSession) },
          ...notices.length === 0 ? {} : { notices },
          durationMs
        };
        return { ok: false, body: failure };
      } finally {
        stop();
        if (sqlSession !== void 0) {
          sqlSession.busy = false;
          sessions.touch(sqlSession);
        }
        if (request.source === "data-read" && !keepClient) client.release();
      }
    },
    async fetch(request) {
      const record = executions.get(request.executionId);
      if (record === void 0) {
        return { ok: false, body: gatewayError("execution-not-found", `no execution ${request.executionId}`) };
      }
      const cursor = record.cursor;
      if (cursor === void 0) {
        return { ok: false, body: gatewayError("cursor-released", `execution ${request.executionId} has no open cursor`) };
      }
      if (now() - cursor.lastReadAt >= cursorIdleTtlMs) {
        await disposeCursor(record, { keepResults: true });
        return { ok: false, body: gatewayError("cursor-released", `the cursor for ${request.executionId} expired after ${String(cursorIdleTtlMs)}ms idle`) };
      }
      return await runExclusive(record, async () => {
        const active = record.cursor;
        if (active === void 0) {
          return { ok: false, body: gatewayError("cursor-released", `execution ${request.executionId} has no open cursor`) };
        }
        try {
          const page = await nextPage(active.handle, active.rowLimit, record, 0, active.cellByteLimit, false);
          active.lastReadAt = now();
          if (!page.hasMore) {
            await disposeCursorLocked(record, { keepResults: true });
          } else {
            scheduleExpiry(record);
          }
          const body = {
            ok: true,
            rows: page.set.rows,
            columns: page.set.columns,
            hasMore: page.hasMore,
            ...page.set.truncated === void 0 ? {} : { truncated: page.set.truncated }
          };
          return { ok: true, body };
        } catch (error) {
          await disposeCursorLocked(record, { abort: true, keepResults: true });
          return { ok: false, body: markCanceled(error, record) };
        }
      });
    },
    async cell(request) {
      const record = executions.get(request.executionId);
      if (record === void 0) {
        if (releasedIds.has(request.executionId)) {
          return {
            ok: false,
            body: gatewayError("cell-not-retained", `execution ${request.executionId} was released`, { reason: "execution-released" })
          };
        }
        return { ok: false, body: gatewayError("execution-not-found", `no execution ${request.executionId}`) };
      }
      const resultIndex = request.result ?? 0;
      const set = record.results[resultIndex];
      const row = set?.rows[request.row];
      if (row === void 0) {
        return { ok: false, body: gatewayError("execution-not-found", `row ${String(request.row)} is not retained`) };
      }
      if (request.column < 0 || request.column >= row.length) {
        return { ok: false, body: gatewayError("execution-not-found", `column ${String(request.column)} is not in the row`) };
      }
      const key = `${String(resultIndex)}:${String(request.row)}:${String(request.column)}`;
      const value = row[request.column];
      if (isTruncationEnvelope(value)) {
        if (!record.fullCells.has(key)) {
          return {
            ok: false,
            body: gatewayError("cell-not-retained", "the full value exceeded the retention budget; narrow the query", {
              reason: "beyond-retention-budget"
            })
          };
        }
        return { ok: true, body: { ok: true, value: record.fullCells.get(key) } };
      }
      return { ok: true, body: { ok: true, value } };
    },
    async cancel(request) {
      const record = executions.get(request.executionId);
      if (record === void 0 || record.state !== "running" || record.client === void 0) {
        return { ok: true, accepted: false };
      }
      const accepted = await pools.cancel(record.lease, record.client);
      if (accepted) record.cancelRequested = true;
      return { ok: true, accepted };
    },
    async release(request) {
      const record = executions.get(request.executionId);
      if (record === void 0) return { ok: true, alreadyReleased: true };
      if (record.state === "running") {
        record.releaseRequested = true;
        return { ok: true };
      }
      await forget(record, { keepResults: false });
      return { ok: true };
    },
    async releaseSession(sqlSessionId) {
      await closeCursorsForSession(sqlSessionId);
    },
    async releaseEntry(entryId) {
      const records = [...executions.values()].filter((record) => record.entryId === entryId);
      for (const record of records) await forget(record, { abort: true, keepResults: false });
      const sqlSessions = await sessions.closeForEntry(entryId);
      await pools.release(entryId);
      return { executions: records.length, sqlSessions };
    },
    async close() {
      for (const record of [...executions.values()]) {
        await forget(record, { abort: true, keepResults: false });
      }
      await sessions.closeAll();
      await pools.closeAll();
    }
  };
}

// src/host/guc.ts
function resolveDefaults(entrySearchPath, record) {
  const gucs = { ...record?.gucs ?? {} };
  if (gucs["search_path"] === void 0 && entrySearchPath !== void 0 && entrySearchPath.trim() !== "") {
    gucs["search_path"] = entrySearchPath;
  }
  return gucs;
}
function isSessionGucName(name2) {
  return SESSION_GUC_WHITELIST.includes(name2);
}
function sqlStateOf3(error) {
  if (typeof error !== "object" || error === null) return void 0;
  const code = error.code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : void 0;
}
function messageOf(error) {
  return error instanceof Error ? error.message : String(error);
}
function rowsOf2(result) {
  if (typeof result !== "object" || result === null) return [];
  const rows = result.rows;
  return Array.isArray(rows) ? rows : [];
}
function quoteIdent2(value) {
  return `"${value.replace(/"/gu, '""')}"`;
}
async function loadGucSettings(client, names) {
  const wanted = names.filter((name2) => name2 !== "role" && isSessionGucName(name2));
  const settings = /* @__PURE__ */ new Map();
  if (wanted.length === 0) return settings;
  const result = await client.query({
    text: "SELECT name, vartype, unit, enumvals FROM pg_settings WHERE name = ANY($1::text[])",
    values: [wanted],
    rowMode: "array"
  });
  for (const row of rowsOf2(result)) {
    const name2 = row[0];
    if (typeof name2 !== "string") continue;
    settings.set(name2, {
      name: name2,
      vartype: typeof row[1] === "string" ? row[1] : "",
      ...typeof row[2] === "string" ? { unit: row[2] } : {},
      ...Array.isArray(row[3]) ? { enumvals: row[3].filter((value) => typeof value === "string") } : {}
    });
  }
  return settings;
}
function isBooleanValue(value) {
  return /^(?:true|false|t|f|yes|no|y|n|on|off|1|0)$/iu.test(value.trim());
}
function isNumericValue(value) {
  return /^[+-]?[0-9]+(?:\.[0-9]+)?\s*[a-zA-Z]{0,6}$/u.test(value.trim());
}
async function validateGucs(client, gucs) {
  for (const name2 of Object.keys(gucs)) {
    if (!isSessionGucName(name2)) {
      return { ok: false, name: name2, reason: "not in the session-default whitelist" };
    }
  }
  const settings = await loadGucSettings(client, Object.keys(gucs));
  for (const [name2, value] of Object.entries(gucs)) {
    if (name2 === "role") {
      try {
        const result = await client.query({
          text: "SELECT pg_has_role(current_user, $1, 'MEMBER') AS ok",
          values: [value],
          rowMode: "array"
        });
        const row = rowsOf2(result)[0];
        if (row?.[0] !== true) {
          return { ok: false, name: name2, reason: `the login role is not a member of ${value}` };
        }
      } catch (error) {
        return { ok: false, name: name2, reason: messageOf(error) };
      }
      continue;
    }
    const setting = settings.get(name2);
    if (setting === void 0) {
      return { ok: false, name: name2, reason: "unknown parameter" };
    }
    const trimmed = value.trim();
    if (trimmed === "") {
      return { ok: false, name: name2, reason: "the value is empty; remove the row to clear a default" };
    }
    if (setting.vartype === "bool") {
      if (!isBooleanValue(trimmed)) return { ok: false, name: name2, reason: "not a boolean" };
      continue;
    }
    if (setting.vartype === "enum") {
      const accepted = (setting.enumvals ?? []).map((entry) => entry.toLowerCase());
      if (!accepted.includes(trimmed.toLowerCase())) {
        return { ok: false, name: name2, reason: `must be one of ${(setting.enumvals ?? []).join(", ")}` };
      }
      continue;
    }
    if (setting.vartype === "integer" || setting.vartype === "real") {
      if (!isNumericValue(trimmed)) {
        return { ok: false, name: name2, reason: "not a number (a unit suffix such as ms, s or MB is allowed)" };
      }
      continue;
    }
  }
  return { ok: true };
}
async function applySessionDefaults(client, defaults) {
  const applied = {};
  for (const name2 of SESSION_GUC_WHITELIST) {
    const value = defaults[name2];
    if (value === void 0) continue;
    try {
      if (name2 === "role") {
        await client.query(`SET ROLE ${quoteIdent2(value)}`);
      } else {
        await client.query({ text: "SELECT set_config($1, $2, false)", values: [name2, value] });
      }
      applied[name2] = value;
    } catch (error) {
      return {
        applied,
        failedGuc: {
          name: name2,
          ...sqlStateOf3(error) === void 0 ? {} : { sqlState: sqlStateOf3(error) },
          message: messageOf(error)
        }
      };
    }
  }
  return { applied };
}
async function readEffectiveGucs(client) {
  const columns = SESSION_GUC_WHITELIST.map((name2) => `current_setting('${name2}')`).join(", ");
  const result = await client.query({ text: `SELECT ${columns}`, rowMode: "array" });
  const row = rowsOf2(result)[0] ?? [];
  const gucs = {};
  SESSION_GUC_WHITELIST.forEach((name2, index) => {
    const value = row[index];
    if (value !== void 0 && value !== null) gucs[name2] = String(value);
  });
  return gucs;
}

// src/host/perf.ts
function refuse3(code, message, context) {
  return { ok: false, error: { kind: "gateway", code, message, ...context === void 0 ? {} : { context } } };
}
function sqlStateOf4(error) {
  if (typeof error !== "object" || error === null) return void 0;
  const code = error.code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : void 0;
}
function rowsOf3(result) {
  if (typeof result !== "object" || result === null) return [];
  const rows = result.rows;
  return Array.isArray(rows) ? rows : [];
}
function rowOf(result) {
  return rowsOf3(result)[0] ?? [];
}
function textOf2(value) {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}
function numberOf2(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}
function collectNotices2(client) {
  const notices = [];
  const listener = (notice) => {
    if (typeof notice !== "object" || notice === null) return;
    const record = notice;
    if (typeof record.severity !== "string" || typeof record.message !== "string") return;
    notices.push({
      severity: record.severity,
      message: record.message,
      ...typeof record.code === "string" ? { code: record.code } : {}
    });
  };
  if (client.on !== void 0) client.on("notice", listener);
  return {
    notices,
    stop: () => {
      client.removeListener?.("notice", listener);
    }
  };
}
var PERF_ORDER_BY = {
  total_exec_time: "total_exec_time",
  mean_exec_time: "mean_exec_time",
  calls: "pg_stat_statements.calls",
  rows: "pg_stat_statements.rows"
};
function isPerfSortColumn(value) {
  return PERF_SORT_COLUMNS.includes(value);
}
var CAPABILITY_SQL = `
select current_setting('is_superuser') = 'on' as superuser,
       pg_has_role(current_user, 'pg_read_all_stats', 'MEMBER') as readable`;
function explainEnvelope(sql, analyze, options) {
  const parts = [];
  if (analyze) parts.push("ANALYZE");
  for (const name2 of EXPLAIN_OPTION_NAMES) {
    const value = options[name2];
    if (value === void 0) continue;
    parts.push(`${name2.toUpperCase()} ${value ? "true" : "false"}`);
  }
  parts.push("FORMAT JSON");
  return `EXPLAIN (${parts.join(", ")}) ${sql}`;
}
function validateExplainOptions(analyze, options) {
  for (const key of Object.keys(options)) {
    if (!EXPLAIN_OPTION_NAMES.includes(key)) return `unknown explain option ${key}`;
  }
  for (const name2 of EXPLAIN_OPTION_NAMES) {
    const value = options[name2];
    if (value !== void 0 && typeof value !== "boolean") return `explain option ${name2} must be a boolean`;
  }
  if (analyze && options.generic_plan !== void 0) return "GENERIC_PLAN cannot be combined with ANALYZE";
  if (!analyze && (options.wal !== void 0 || options.timing !== void 0)) {
    return "WAL and TIMING require ANALYZE";
  }
  return void 0;
}
function copyableEffectiveGucs(gucs) {
  const copy = {};
  for (const [name2, value] of Object.entries(gucs)) {
    if (name2 === "role" && value === "none") continue;
    copy[name2] = value;
  }
  return copy;
}
function createPerfService(deps) {
  const { registry, pools, sessions, history } = deps;
  const now = deps.now ?? (() => Date.now());
  const running = /* @__PURE__ */ new Map();
  const reserved = /* @__PURE__ */ new Set();
  const leaseOf = async (entryId) => {
    const entry = await registry.entryRecord(entryId);
    if (entry === void 0) return refuse3("entry-not-found", `no entry ${entryId}`);
    const instance = await registry.instanceRecord(entry.instanceId);
    if (instance === void 0) return refuse3("instance-not-found", `no instance ${entry.instanceId}`);
    const target = await registry.connectionTarget(instance, entry.database);
    if ("ok" in target) return target;
    return { entryId, target, readOnly: entry.readOnly };
  };
  const acquire = async (lease) => {
    try {
      return await pools.acquire(lease);
    } catch (error) {
      if (error instanceof PoolError) return refuse3(error.code, error.message, error.context);
      return toDomainError(error);
    }
  };
  const pinnedSession = (entryId, sessionId) => {
    if (sessionId === void 0) return void 0;
    const record = sessions.find(entryId, sessionId);
    return record === void 0 || record.entryId !== entryId ? void 0 : record;
  };
  const recordHistory = async (input) => {
    const error = input.error;
    return await history.record({
      entryId: input.entryId,
      dshSessionId: input.sessionId ?? "",
      startedAt: input.startedAt,
      durationMs: input.durationMs,
      sql: input.sql,
      source: "perf",
      status: input.status,
      ...error !== void 0 && error.kind === "pg" && error.sqlState !== void 0 ? { sqlState: error.sqlState } : {},
      ...error === void 0 ? {} : { errorMessage: error.message },
      ...input.parameterized === void 0 ? {} : { parameterized: input.parameterized }
    });
  };
  const runExplain = async (client, envelope, params) => {
    const { notices, stop } = collectNotices2(client);
    try {
      const result = await client.query({
        text: envelope,
        ...params === void 0 ? {} : { values: params },
        rowMode: "array"
      });
      const value = rowOf(result)[0];
      const parsed = typeof value === "string" ? JSON.parse(value) : value;
      if (!Array.isArray(parsed)) throw new Error("EXPLAIN did not answer a JSON array");
      return { plan: parsed, notices: { notices, stop } };
    } catch (error) {
      stop();
      throw error;
    }
  };
  return {
    executionExists(executionId) {
      return running.has(executionId);
    },
    async perfStats(query) {
      const lease = await leaseOf(query.entryId);
      if ("ok" in lease) return lease;
      const client = await acquire(lease);
      if ("ok" in client) return client;
      const limit = Math.min(query.limit ?? PERF_DEFAULT_LIMIT, PERF_MAX_LIMIT);
      const orderBy = PERF_ORDER_BY[query.sort ?? "total_exec_time"];
      const direction = query.order === "asc" ? "asc" : "desc";
      const text = `
select count(*) over () as total,
       queryid::text as queryid,
       query,
       calls::text as calls,
       total_exec_time,
       mean_exec_time,
       min_exec_time,
       max_exec_time,
       rows::text as rows,
       toplevel,
       shared_blks_hit::text as shared_blks_hit,
       shared_blks_read::text as shared_blks_read,
       shared_blks_dirtied::text as shared_blks_dirtied,
       shared_blks_written::text as shared_blks_written,
       temp_blks_read::text as temp_blks_read,
       temp_blks_written::text as temp_blks_written,
       blk_read_time,
       blk_write_time
from pg_stat_statements
order by ${orderBy} ${direction} nulls last
limit $1`;
      try {
        let rows;
        try {
          rows = rowsOf3(await client.query({ text, values: [limit], rowMode: "array" }));
        } catch (error) {
          const sqlState = sqlStateOf4(error);
          if (sqlState === "42P01") {
            return { ok: true, rows: [], total: 0, degraded: { reason: "extension-not-installed", sqlState } };
          }
          if (sqlState === "55000") {
            return { ok: true, rows: [], total: 0, degraded: { reason: "module-error", sqlState } };
          }
          if (sqlState === "42501") {
            return { ok: true, rows: [], total: 0, degraded: { reason: "text-restricted", sqlState } };
          }
          throw error;
        }
        const perfRows = rows.map((row) => ({
          queryid: textOf2(row[1]),
          query: textOf2(row[2]),
          calls: textOf2(row[3]),
          total_exec_time: numberOf2(row[4]),
          mean_exec_time: numberOf2(row[5]),
          min_exec_time: numberOf2(row[6]),
          max_exec_time: numberOf2(row[7]),
          rows: textOf2(row[8]),
          toplevel: row[9] === true,
          shared_blks_hit: textOf2(row[10]),
          shared_blks_read: textOf2(row[11]),
          shared_blks_dirtied: textOf2(row[12]),
          shared_blks_written: textOf2(row[13]),
          temp_blks_read: textOf2(row[14]),
          temp_blks_written: textOf2(row[15]),
          blk_read_time: numberOf2(row[16]),
          blk_write_time: numberOf2(row[17])
        }));
        const total = rows.length === 0 ? 0 : Math.trunc(numberOf2(rows[0]?.[0]));
        let readableText = true;
        try {
          const capability = rowOf(await client.query({ text: CAPABILITY_SQL, rowMode: "array" }));
          readableText = capability[0] === true || capability[1] === true;
        } catch {
        }
        return {
          ok: true,
          rows: perfRows,
          total,
          ...readableText ? {} : { degraded: { reason: "text-restricted" } }
        };
      } catch (error) {
        return toDomainError(error);
      } finally {
        client.release();
      }
    },
    async explain(request) {
      if (running.has(request.executionId) || reserved.has(request.executionId)) {
        return refuse3("duplicate-execution-id", `execution ${request.executionId} is already running`);
      }
      reserved.add(request.executionId);
      try {
        return await (async () => {
          const analyze = request.analyze === true;
          const options = request.options ?? {};
          const invalid = validateExplainOptions(analyze, options);
          if (invalid !== void 0) return refuse3("invalid-explain-options", invalid);
          const lease = await leaseOf(request.entryId);
          if ("ok" in lease) return lease;
          const degraded = pinnedSession(request.entryId, request.sessionId)?.degraded;
          if (degraded !== void 0) {
            return refuse3(
              "sql-session-degraded",
              `SQL session is blocked: the saved default ${degraded.failedGuc.name} could not be applied (${degraded.failedGuc.message})`,
              { failedGuc: degraded.failedGuc.name, ...degraded.failedGuc.sqlState === void 0 ? {} : { sqlState: degraded.failedGuc.sqlState } }
            );
          }
          const envelope = explainEnvelope(request.sql, analyze, options);
          const parameterized = request.params !== void 0 && request.params.length > 0;
          const startedAt = now();
          const attemptOn = async (client2) => {
            const record = { executionId: request.executionId, lease, client: client2, cancelRequested: false };
            running.set(request.executionId, record);
            const queryStarted = now();
            let sessionTransaction = false;
            try {
              if (analyze) {
                const pinned2 = pinnedSession(request.entryId, request.sessionId);
                const gucs = pinned2 === void 0 ? await deps.sessionDefaults(request.entryId) : copyableEffectiveGucs(await readEffectiveGucs(pinned2.client));
                const outcome2 = await applySessionDefaults(client2, gucs);
                if (outcome2.failedGuc !== void 0) {
                  const failure = refuse3(
                    "defaults-apply-failed",
                    `the saved default ${outcome2.failedGuc.name} could not be applied (${outcome2.failedGuc.message})`,
                    { failedGuc: outcome2.failedGuc.name, ...outcome2.failedGuc.sqlState === void 0 ? {} : { sqlState: outcome2.failedGuc.sqlState } }
                  );
                  const historyId2 = await recordHistory({
                    entryId: request.entryId,
                    startedAt,
                    durationMs: Math.max(0, now() - queryStarted),
                    sql: envelope,
                    status: "error",
                    error: failure.error,
                    parameterized,
                    ...request.sessionId === void 0 ? {} : { sessionId: request.sessionId }
                  });
                  return { ...failure, executionId: request.executionId, durationMs: Math.max(0, now() - queryStarted), historyId: historyId2 };
                }
                await client2.query("BEGIN");
                sessionTransaction = true;
              }
              const outcome = await runExplain(client2, envelope, request.params);
              const durationMs = Math.max(0, now() - queryStarted);
              outcome.notices.stop();
              const historyId = await recordHistory({
                entryId: request.entryId,
                startedAt,
                durationMs,
                sql: envelope,
                status: record.cancelRequested ? "canceled" : "ok",
                parameterized,
                ...request.sessionId === void 0 ? {} : { sessionId: request.sessionId }
              });
              return {
                ok: true,
                executionId: request.executionId,
                plan: outcome.plan,
                analyzed: analyze,
                durationMs,
                ...outcome.notices.notices.length === 0 ? {} : { notices: outcome.notices.notices },
                historyId
              };
            } catch (error) {
              const durationMs = Math.max(0, now() - queryStarted);
              const failure = toDomainError(error);
              const errorWire = record.cancelRequested && failure.error.kind === "pg" && failure.error.sqlState === "57014" ? { ...failure.error, canceled: true } : failure.error;
              const historyId = await recordHistory({
                entryId: request.entryId,
                startedAt,
                durationMs,
                sql: envelope,
                status: record.cancelRequested ? "canceled" : "error",
                error: errorWire,
                parameterized,
                ...request.sessionId === void 0 ? {} : { sessionId: request.sessionId }
              });
              return {
                ok: false,
                error: errorWire,
                executionId: request.executionId,
                durationMs,
                historyId
              };
            } finally {
              if (sessionTransaction) {
                await client2.query("ROLLBACK").catch(() => void 0);
              }
              if (running.get(request.executionId) === record) running.delete(request.executionId);
            }
          };
          if (analyze) {
            const client2 = await acquire(lease);
            if ("ok" in client2) return client2;
            try {
              return await attemptOn(client2);
            } finally {
              client2.release();
            }
          }
          const pinned = pinnedSession(request.entryId, request.sessionId);
          if (pinned !== void 0) return attemptOn(pinned.client);
          const client = await acquire(lease);
          if ("ok" in client) return client;
          try {
            return await attemptOn(client);
          } finally {
            client.release();
          }
        })();
      } finally {
        reserved.delete(request.executionId);
      }
    },
    async cancel(executionId) {
      const record = running.get(executionId);
      if (record === void 0) return { ok: true, accepted: false };
      record.cancelRequested = true;
      const sent = await pools.cancel(record.lease, record.client).catch(() => false);
      return { ok: true, accepted: sent };
    },
    async status(entryId) {
      const entry = await registry.entryRecord(entryId);
      if (entry === void 0) return refuse3("entry-not-found", `no entry ${entryId}`);
      const instance = await registry.instanceRecord(entry.instanceId);
      if (instance === void 0) return refuse3("instance-not-found", `no instance ${entry.instanceId}`);
      const target = await registry.connectionTarget(instance, entry.database);
      if ("ok" in target) return target;
      const entryWire = {
        id: entry.id,
        instanceId: entry.instanceId,
        database: entry.database,
        ...entry.label === void 0 ? {} : { label: entry.label },
        readOnly: entry.readOnly,
        ...entry.searchPath === void 0 ? {} : { searchPath: entry.searchPath }
      };
      const pool = pools.stats(entryId);
      const poolWire = { ...pool, pinnedSessions: sessions.list(entryId).length };
      const client = await acquire({ entryId, target, readOnly: entry.readOnly });
      if ("ok" in client) {
        return { ok: true, reachable: false, entry: entryWire, pool: poolWire, error: client.error };
      }
      try {
        let version = "";
        let versionNum = "";
        let extensions = [];
        let statStatements = { installed: false, readableText: false };
        let vector = { installed: false };
        let database = { name: entry.database, sizeBytes: "0", counters: emptyCounters() };
        try {
          version = textOf2(rowOf(await client.query({ text: "SHOW server_version", rowMode: "array" }))[0]);
          versionNum = textOf2(rowOf(await client.query({ text: "SHOW server_version_num", rowMode: "array" }))[0]);
          extensions = rowsOf3(
            await client.query({
              text: `
select e.extname, e.extversion, n.nspname
from pg_extension e join pg_namespace n on n.oid = e.extnamespace
order by e.extname`,
              rowMode: "array"
            })
          ).map((row2) => ({ name: textOf2(row2[0]), version: textOf2(row2[1]), schema: textOf2(row2[2]) }));
          const statRow = rowOf(await client.query({ text: CAPABILITY_SQL, rowMode: "array" }));
          statStatements = {
            installed: extensions.some((extension) => extension.name === "pg_stat_statements"),
            readableText: statRow[0] === true || statRow[1] === true
          };
          const vectorRow = extensions.find((extension) => extension.name === "vector");
          vector = vectorRow === void 0 ? { installed: false } : { installed: true, version: vectorRow.version };
          const row = rowOf(
            await client.query({
              text: `
select current_database(),
       pg_database_size(current_database())::text,
       xact_commit::text, xact_rollback::text, blks_read::text, blks_hit::text,
       tup_returned::text, tup_fetched::text, tup_inserted::text, tup_updated::text, tup_deleted::text
from pg_stat_database where datname = current_database()`,
              rowMode: "array"
            })
          );
          database = {
            name: textOf2(row[0]),
            sizeBytes: textOf2(row[1]),
            counters: {
              xactCommit: textOf2(row[2]),
              xactRollback: textOf2(row[3]),
              blksRead: textOf2(row[4]),
              blksHit: textOf2(row[5]),
              tupReturned: textOf2(row[6]),
              tupFetched: textOf2(row[7]),
              tupInserted: textOf2(row[8]),
              tupUpdated: textOf2(row[9]),
              tupDeleted: textOf2(row[10])
            }
          };
        } catch (error) {
          return { ok: true, reachable: false, entry: entryWire, pool: poolWire, error: toDomainError(error).error };
        }
        return {
          ok: true,
          reachable: true,
          entry: entryWire,
          server: {
            version,
            versionNum,
            extensions,
            capabilities: { statStatements, vector },
            database
          },
          pool: poolWire
        };
      } finally {
        client.release();
      }
    }
  };
}
function emptyCounters() {
  return {
    xactCommit: "0",
    xactRollback: "0",
    blksRead: "0",
    blksHit: "0",
    tupReturned: "0",
    tupFetched: "0",
    tupInserted: "0",
    tupUpdated: "0",
    tupDeleted: "0"
  };
}

// src/host/registry.ts
import { randomUUID as randomUUID2 } from "node:crypto";
function refuse4(code, message, context) {
  return { ok: false, error: { kind: "gateway", code, message, ...context === void 0 ? {} : { context } } };
}
function envRefusal(error) {
  return refuse4(error.code, error.message, error.context);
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
  const newId = options.newId ?? (() => randomUUID2());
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
        return refuse4("instance-not-found", `no instance ${input.id}`);
      }
      if (existing === void 0 && input.credential === void 0) {
        return refuse4("env-parse-failed", "a new instance needs a credential");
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
      if (credential === void 0) return refuse4("env-parse-failed", "a new instance needs a credential");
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
      if (instance === void 0) return refuse4("instance-not-found", `no instance ${id}`);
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
      if (instance === void 0) return refuse4("instance-not-found", `no instance ${input.instanceId}`);
      const existing = input.id === void 0 ? void 0 : await findEntry(input.id);
      if (input.id !== void 0 && existing === void 0) {
        return refuse4("entry-not-found", `no entry ${input.id}`);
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
      if (entry === void 0) return refuse4("entry-not-found", `no entry ${id}`);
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
      if (entry === void 0) return refuse4("entry-not-found", `no entry ${entryId}`);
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
      if (entry === void 0) return refuse4("entry-not-found", `no entry ${entryId}`);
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

// src/host/write.ts
var SETTLED_ID_LIMIT = 64;
function messageOf2(error) {
  return error instanceof Error ? error.message : String(error);
}
function sqlStateOf5(error) {
  if (typeof error !== "object" || error === null) return void 0;
  const code = error.code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : void 0;
}
function connectionLost(sqlState) {
  if (sqlState === void 0) return false;
  return sqlState.startsWith("08") || ["57P01", "57P02", "57P03", "57P04", "40003"].includes(sqlState);
}
function gatewayError2(code, message, context) {
  return { ok: false, error: { kind: "gateway", code, message, ...context === void 0 ? {} : { context } } };
}
function quoteIdent3(name2) {
  return `"${name2.replace(/"/gu, '""')}"`;
}
function tableKey(schema, table) {
  return `${schema}\0${table}`;
}
function isRecord2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function arrayOfNames(value) {
  if (Array.isArray(value)) return value.map((item) => String(item));
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed.map((item) => String(item)) : [];
    } catch {
      return [];
    }
  }
  return [];
}
function pgArrayLiteral(values) {
  const items = values.map((value) => {
    if (value === null || value === void 0) return "NULL";
    return `"${String(value).replace(/\\/gu, "\\\\").replace(/"/gu, '\\"')}"`;
  });
  return `{${items.join(",")}}`;
}
function columnKindOf(typname, typtype, typcategory) {
  if (typname === "json" || typname === "jsonb") return "json";
  if (typname === "vector" || typname === "halfvec" || typname === "sparsevec") return "vector";
  if (typcategory === "A") return "array";
  if (typname === "bytea") return "bytea";
  if (typname === "bool") return "bool";
  if (["int2", "int4", "int8", "float4", "float8", "numeric", "oid"].includes(typname)) return "number";
  if (typtype === "e") return "enum";
  return "scalar";
}
function castOf(column) {
  const userType = (name2, typtype, schema) => typtype === "e" || typtype === "c" || typtype === "d" || typtype === "r" ? `${quoteIdent3(schema)}.${quoteIdent3(name2)}` : name2;
  if (column.typcategory === "A" && column.elemname !== void 0) {
    const element = userType(column.elemname, column.elemtyptype ?? "", column.elemschema ?? "public");
    return element === column.elemname ? column.type : `${element}[]`;
  }
  if (column.typtype === "e" || column.typtype === "c" || column.typtype === "d" || column.typtype === "r") {
    return `${quoteIdent3(column.typschema)}.${quoteIdent3(column.typname)}`;
  }
  return column.type;
}
var RELATION_SQL = `select c.oid::text as oid, c.relkind::text as relkind
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = $1 and c.relname = $2`;
var COLUMN_SQL = `select a.attnum as attnum, a.attname as name,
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
var UNIQUE_SQL = `select i.indexrelid::text as oid, i.indisprimary as primary_key,
       i.indpred is null as no_predicate, i.indexprs is null as no_expression,
       i.indimmediate as immediate,
       i.indnkeyatts as nkey, to_json(string_to_array(i.indkey::text, ' ')::int2[])::text as indkey
from pg_index i
where i.indrelid = $1 and i.indisunique
order by i.indisprimary desc, i.indexrelid`;
var FK_SQL = `select k.conname as name,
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
function rowsOf4(result) {
  const rows = result.rows;
  return Array.isArray(rows) ? rows.filter(isRecord2) : [];
}
async function loadTableFacts(client, schema, table) {
  const relation = rowsOf4(await client.query({ text: RELATION_SQL, values: [schema, table] }))[0];
  if (relation === void 0) return void 0;
  const oid = String(relation.oid);
  const relkind = String(relation.relkind);
  const columns = rowsOf4(await client.query({ text: COLUMN_SQL, values: [oid] })).map((row) => {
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
        elemname: row.elemname === null || row.elemname === void 0 ? void 0 : String(row.elemname),
        elemtyptype: row.elemtyptype === null || row.elemtyptype === void 0 ? void 0 : String(row.elemtyptype),
        elemschema: row.elemschema === null || row.elemschema === void 0 ? void 0 : String(row.elemschema)
      }),
      notNull: row.notnull === true,
      default: row.default === null || row.default === void 0 ? null : String(row.default),
      identity: String(row.identity ?? "") ?? "",
      generated: String(row.generated ?? "") ?? "",
      kind,
      ...labels.length === 0 ? {} : { enumLabels: labels }
    };
  });
  const byAttnum = new Map(columns.map((column) => [column.attnum, column]));
  const indexes = rowsOf4(await client.query({ text: UNIQUE_SQL, values: [oid] }));
  let key = null;
  for (const index of indexes) {
    if (key !== null && index.primary_key !== true) break;
    if (index.no_predicate !== true || index.no_expression !== true || index.immediate !== true) continue;
    const attnums = arrayOfNames(index.indkey).slice(0, Number(index.nkey)).map(Number);
    if (attnums.length === 0) continue;
    const keyColumns = attnums.map((attnum) => byAttnum.get(attnum));
    if (keyColumns.some((column) => column === void 0 || !column.notNull)) continue;
    key = { kind: index.primary_key === true ? "primary" : "unique", columns: keyColumns.map((column) => column.name) };
    if (index.primary_key === true) break;
  }
  const foreignKeys = rowsOf4(await client.query({ text: FK_SQL, values: [oid] })).map((row) => ({
    name: String(row.name),
    columns: arrayOfNames(row.columns),
    refSchema: String(row.refschema),
    refTable: String(row.reftable),
    refColumns: arrayOfNames(row.refcolumns)
  }));
  return { schema, table, relkind, key, columns, foreignKeys };
}
function catalogWire(facts) {
  const columns = facts.columns.map((column) => ({
    name: column.name,
    attnum: column.attnum,
    type: column.type,
    cast: column.cast,
    notNull: column.notNull,
    default: column.default,
    identity: column.identity,
    generated: column.generated,
    ...column.enumLabels === void 0 ? {} : { enumLabels: column.enumLabels }
  }));
  const reason = facts.relkind !== "r" ? "relkind" : facts.key === null ? "no-row-identity" : void 0;
  return {
    schema: facts.schema,
    table: facts.table,
    relkind: facts.relkind,
    writable: reason === void 0,
    ...reason === void 0 ? {} : { reason },
    key: facts.key,
    columns,
    foreignKeys: facts.foreignKeys
  };
}
function encodeValue(value, column) {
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
      if (Array.isArray(value) && value.every((item) => typeof item === "number" && Number.isFinite(item))) {
        return { ok: true, value: `[${value.map((item) => String(item)).join(",")}]` };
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
function sameValue(left, right) {
  if (left === right) return true;
  if (typeof left === "object" || typeof right === "object") return JSON.stringify(left) === JSON.stringify(right);
  return String(left) === String(right);
}
function columnMap(facts) {
  return new Map(facts.columns.map((column) => [column.name, column]));
}
function sortedKey(key, columns) {
  return JSON.stringify(columns.map((name2) => [name2, key[name2] ?? null]));
}
function writableProblem(facts, intent, index) {
  if (facts === void 0) {
    return { reason: "unknown-table", message: `table ${intent.schema}.${intent.table} is not in the catalog`, intentIndex: index };
  }
  if (facts.relkind !== "r") {
    return {
      reason: "relkind",
      message: `${intent.schema}.${intent.table} is relkind ${facts.relkind}; only ordinary tables are writable`,
      intentIndex: index
    };
  }
  if (facts.key === null) {
    return {
      reason: "no-row-identity",
      message: `${intent.schema}.${intent.table} has no primary key and no eligible unique key; rows cannot be identified`,
      intentIndex: index
    };
  }
  return void 0;
}
function planBatch(intents, catalogs) {
  if (intents.length === 0) return { ok: false, problem: { reason: "empty-intents", message: "a write batch needs at least one intent" } };
  const seenRows = /* @__PURE__ */ new Map();
  for (const [index, intent] of intents.entries()) {
    const facts = catalogs.get(tableKey(intent.schema, intent.table));
    const basic = writableProblem(facts, intent, index);
    if (basic !== void 0) return { ok: false, problem: basic };
    const table = facts;
    const columns = columnMap(table);
    const key = table.key;
    const keyColumns = [...key.columns].sort();
    const checkColumns = (values) => {
      for (const name2 of Object.keys(values)) {
        if (!columns.has(name2)) {
          return { reason: "unknown-column", message: `${intent.schema}.${intent.table} has no column ${name2}`, intentIndex: index, columns: [name2] };
        }
      }
      return void 0;
    };
    const checkValues = (values, allowNull) => {
      for (const [name2, value] of Object.entries(values)) {
        const column = columns.get(name2);
        if (value === null && !allowNull && column.notNull) {
          return { reason: "null-not-allowed", message: `${name2} is NOT NULL`, intentIndex: index, columns: [name2] };
        }
        if (!encodeValue(value, column).ok) {
          return {
            reason: "value-shape",
            message: `${name2} expects a ${column.type} value`,
            intentIndex: index,
            columns: [name2]
          };
        }
      }
      return void 0;
    };
    const checkKey = (provided) => {
      const providedColumns = Object.keys(provided).sort();
      if (providedColumns.length !== keyColumns.length || providedColumns.some((name2, position) => name2 !== keyColumns[position])) {
        return {
          reason: "row-identity",
          message: `the key must be exactly (${key.columns.join(", ")}) for ${intent.schema}.${intent.table}`,
          intentIndex: index,
          columns: key.columns
        };
      }
      return checkValues(provided, false);
    };
    const forbiddenWrite = (values) => {
      for (const name2 of Object.keys(values)) {
        const column = columns.get(name2);
        if (column.generated !== "" || column.identity === "a") {
          return {
            reason: "generated-column",
            message: `${name2} is ${column.generated !== "" ? "a generated column" : "GENERATED ALWAYS AS IDENTITY"} and cannot be written`,
            intentIndex: index,
            columns: [name2]
          };
        }
      }
      return void 0;
    };
    if (intent.op === "insert") {
      const problem = checkColumns(intent.values) ?? forbiddenWrite(intent.values) ?? checkValues(intent.values, false);
      if (problem !== void 0) return { ok: false, problem };
      const missing = table.columns.filter((column) => column.notNull && column.default === null && column.identity === "" && column.generated === "").map((column) => column.name).filter((name2) => !(name2 in intent.values));
      if (missing.length > 0) {
        return {
          ok: false,
          problem: {
            reason: "missing-fields",
            message: `required columns are missing: ${missing.join(", ")}`,
            intentIndex: index,
            columns: missing
          }
        };
      }
    } else if (intent.op === "update") {
      const identity = checkKey(intent.key);
      if (identity !== void 0) return { ok: false, problem: identity };
      const setColumns = Object.keys(intent.set);
      if (setColumns.length === 0) {
        return { ok: false, problem: { reason: "row-identity", message: "an update needs at least one edited column", intentIndex: index } };
      }
      const problem = checkColumns(intent.set) ?? forbiddenWrite(intent.set) ?? checkValues(intent.set, false);
      if (problem !== void 0) return { ok: false, problem };
      const originalColumns = Object.keys(intent.original).sort();
      const editedColumns = [...setColumns].sort();
      if (originalColumns.length !== editedColumns.length || originalColumns.some((name2, position) => name2 !== editedColumns[position])) {
        return {
          ok: false,
          problem: {
            reason: "guard-missing",
            message: "every edited column needs its pre-edit value in original",
            intentIndex: index,
            columns: editedColumns
          }
        };
      }
      const guard = checkValues(intent.original, true);
      if (guard !== void 0) return { ok: false, problem: guard };
    } else {
      const identity = checkKey(intent.key);
      if (identity !== void 0) return { ok: false, problem: identity };
    }
    if (intent.op !== "insert") {
      const rowKey = `${intent.schema}\0${intent.table}\0${sortedKey(intent.key, key.columns)}`;
      const previous = seenRows.get(rowKey);
      if (previous !== void 0) {
        return {
          ok: false,
          problem: {
            reason: "duplicate-row",
            message: `the batch touches the same row identity twice (${previous.op} at ${String(previous.index)})`,
            intentIndex: index
          }
        };
      }
      seenRows.set(rowKey, { op: intent.op, index });
    }
  }
  for (const [index, intent] of intents.entries()) {
    if (intent.op !== "insert") continue;
    const facts = catalogs.get(tableKey(intent.schema, intent.table));
    for (const fk of facts.foreignKeys) {
      const referenced = fk.columns.map((name2) => intent.values[name2]);
      if (referenced.some((value) => value === void 0 || value === null)) continue;
      for (const [otherIndex, other] of intents.entries()) {
        if (otherIndex === index || other.op !== "insert") continue;
        if (other.schema !== fk.refSchema || other.table !== fk.refTable) continue;
        if (!fk.refColumns.every((name2) => name2 in other.values)) continue;
        if (fk.refColumns.every((name2, position) => sameValue(other.values[name2], referenced[position]))) {
          return {
            ok: false,
            problem: {
              reason: "cross-staged-fk",
              message: `${fk.columns.join(", ")} references another row staged in this batch; v1 cannot resolve that dependency`,
              intentIndex: index,
              columns: fk.columns
            }
          };
        }
      }
    }
  }
  const ordered = [
    ...intents.map((intent, index) => ({ intent, index })).filter((entry) => entry.intent.op === "insert"),
    ...intents.map((intent, index) => ({ intent, index })).filter((entry) => entry.intent.op === "update"),
    ...intents.map((intent, index) => ({ intent, index })).filter((entry) => entry.intent.op === "delete")
  ];
  const statements = [];
  for (const { intent, index } of ordered) {
    const facts = catalogs.get(tableKey(intent.schema, intent.table));
    const columns = columnMap(facts);
    const key = facts.key;
    const target = `${quoteIdent3(intent.schema)}.${quoteIdent3(intent.table)}`;
    const values = [];
    const bind = (value, column) => {
      const encoded = encodeValue(value, column);
      if (!encoded.ok) throw new Error(`value for ${column.name} was not validated`);
      values.push(encoded.value);
      return `$${String(values.length)}::${column.cast}`;
    };
    if (intent.op === "insert") {
      const names = facts.columns.filter((column) => column.name in intent.values).map((column) => column.name);
      const placeholders = names.map((name2) => bind(intent.values[name2], columns.get(name2)));
      const head = names.length === 0 ? `INSERT INTO ${target} DEFAULT VALUES` : `INSERT INTO ${target} (${names.map(quoteIdent3).join(", ")}) VALUES (${placeholders.join(", ")})`;
      const sql = `${head} RETURNING ${key.columns.map(quoteIdent3).join(", ")}`;
      statements.push({ intentIndex: index, op: "insert", sql, values, returningColumns: key.columns });
    } else if (intent.op === "update") {
      const setNames = facts.columns.filter((column) => column.name in intent.set).map((column) => column.name);
      const assignments = setNames.map((name2) => `${quoteIdent3(name2)} = ${bind(intent.set[name2], columns.get(name2))}`);
      const conditions = key.columns.map((name2) => `${quoteIdent3(name2)} = ${bind(intent.key[name2], columns.get(name2))}`);
      for (const name2 of setNames) {
        conditions.push(`${quoteIdent3(name2)} IS NOT DISTINCT FROM ${bind(intent.original[name2], columns.get(name2))}`);
      }
      const sql = `UPDATE ${target} SET ${assignments.join(", ")} WHERE ${conditions.join(" AND ")}`;
      statements.push({ intentIndex: index, op: "update", sql, values, returningColumns: [] });
    } else {
      const conditions = key.columns.map((name2) => `${quoteIdent3(name2)} = ${bind(intent.key[name2], columns.get(name2))}`);
      const sql = `DELETE FROM ${target} WHERE ${conditions.join(" AND ")}`;
      statements.push({ intentIndex: index, op: "delete", sql, values, returningColumns: [] });
    }
  }
  return { ok: true, statements };
}
function batchText(statements) {
  return statements.map((statement) => statement.sql).join(";\n");
}
function nonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : void 0;
}
function readValueMap(value) {
  if (!isRecord2(value)) return void 0;
  return value;
}
function readOptions(value) {
  if (value === void 0 || value === null) return void 0;
  if (!isRecord2(value)) return null;
  const options = {};
  for (const name2 of ["statementTimeoutMs", "lockTimeoutMs"]) {
    const raw = value[name2];
    if (raw === void 0) continue;
    if (typeof raw !== "number" || !Number.isInteger(raw) || raw <= 0) return null;
    options[name2] = raw;
  }
  return options;
}
function readWriteRequest(body) {
  if (!isRecord2(body)) return "body must be an object";
  const entryId = nonEmptyString(body.entryId);
  if (entryId === void 0) return "entryId is required";
  const sessionId = nonEmptyString(body.sessionId);
  if (sessionId === void 0) return "sessionId is required";
  const executionId = nonEmptyString(body.executionId);
  if (executionId === void 0) return "executionId is required";
  const sqlSessionId = body.sqlSessionId === void 0 ? void 0 : body.sqlSessionId;
  if (sqlSessionId !== void 0 && typeof sqlSessionId !== "string") return "sqlSessionId must be a string";
  const options = readOptions(body.options);
  if (options === null) return "options must carry positive integers";
  if (!Array.isArray(body.intents) || body.intents.length === 0) return "intents must be a non-empty array";
  const intents = [];
  for (const [index, raw] of body.intents.entries()) {
    if (!isRecord2(raw)) return `intents[${String(index)}] must be an object`;
    const op = raw.op;
    if (op !== "insert" && op !== "update" && op !== "delete") return `intents[${String(index)}].op must be insert, update or delete`;
    const schema = nonEmptyString(raw.schema);
    const table = nonEmptyString(raw.table);
    if (schema === void 0) return `intents[${String(index)}].schema is required`;
    if (table === void 0) return `intents[${String(index)}].table is required`;
    if (op === "insert") {
      const values = readValueMap(raw.values);
      if (values === void 0) return `intents[${String(index)}].values must be an object`;
      intents.push({ op, schema, table, values });
      continue;
    }
    const key = readValueMap(raw.key);
    if (key === void 0) return `intents[${String(index)}].key must be an object`;
    if (op === "update") {
      const set = readValueMap(raw.set);
      const original = readValueMap(raw.original);
      if (set === void 0) return `intents[${String(index)}].set must be an object`;
      if (original === void 0) return `intents[${String(index)}].original must be an object`;
      intents.push({ op, schema, table, key, set, original });
      continue;
    }
    intents.push({ op, schema, table, key });
  }
  return {
    entryId,
    sessionId,
    executionId,
    ...sqlSessionId === void 0 || sqlSessionId === "" ? {} : { sqlSessionId },
    intents,
    ...options === void 0 ? {} : { options }
  };
}
var WriteConflictError = class extends Error {
  intentIndex;
  constructor(intentIndex) {
    super("the row was changed or removed by another session");
    this.name = "WriteConflictError";
    this.intentIndex = intentIndex;
  }
};
function collectNotices3(client) {
  const notices = [];
  const listener = (value) => {
    if (!isRecord2(value)) return;
    const message = typeof value.message === "string" ? value.message : void 0;
    if (message === void 0) return;
    notices.push({
      severity: typeof value.severity === "string" ? value.severity : "NOTICE",
      message,
      ...typeof value.code === "string" ? { code: value.code } : {}
    });
  };
  client.on?.("notice", listener);
  return {
    notices,
    stop: () => {
      client.removeListener?.("notice", listener);
    }
  };
}
async function showSetting(client, name2) {
  const result = await client.query({ text: `SHOW ${name2}`, rowMode: "array" });
  const row = result.rows?.[0];
  return Array.isArray(row) && typeof row[0] === "string" ? row[0] : void 0;
}
async function settle(client, sql) {
  let timer;
  const deadline = new Promise((resolve) => {
    timer = setTimeout(() => resolve(false), 5e3);
    timer.unref?.();
  });
  const settled = await Promise.race([client.query(sql).then(() => true).catch(() => false), deadline]);
  if (timer !== void 0) clearTimeout(timer);
  return settled;
}
function createWriteService(options) {
  const { pools, sessions, history, deps } = options;
  const now = deps.now ?? (() => Date.now());
  const running = /* @__PURE__ */ new Map();
  const settledIds = /* @__PURE__ */ new Set();
  const rememberSettled = (executionId) => {
    settledIds.add(executionId);
    while (settledIds.size > SETTLED_ID_LIMIT) {
      const oldest = settledIds.values().next().value;
      if (oldest === void 0) break;
      settledIds.delete(oldest);
    }
  };
  const leaseFor = async (entryId) => {
    const entry = await deps.entryRecord(entryId);
    if (entry === void 0) return gatewayError2("entry-not-found", `no entry ${entryId}`);
    const target = await deps.connectionTarget(entryId);
    if ("ok" in target) return target;
    return { entryId, target, readOnly: entry.readOnly };
  };
  const failureOf = (error, extra) => {
    const alreadyEnvelope = isRecord2(error) && error.ok === false && isRecord2(error.error);
    const envelope = alreadyEnvelope ? error : error instanceof WriteConflictError ? gatewayError2("write-conflict", `${error.message}; refresh the grid and resubmit`, { reason: "row-not-matched", intentIndex: String(error.intentIndex) }) : toDomainError(error);
    return {
      ...envelope,
      repository: extra.repository,
      ...extra.failedIndex === void 0 ? {} : { failedIndex: extra.failedIndex },
      ...extra.executionId === void 0 ? {} : { executionId: extra.executionId },
      ...extra.results === void 0 || extra.results.length === 0 ? {} : { results: extra.results },
      ...extra.session === void 0 ? {} : { session: extra.session },
      ...extra.notices === void 0 || extra.notices.length === 0 ? {} : { notices: extra.notices },
      ...extra.durationMs === void 0 ? {} : { durationMs: extra.durationMs },
      ...extra.historyId === void 0 ? {} : { historyId: extra.historyId }
    };
  };
  const sessionWire = (record) => {
    const actual = sessions.transactionStatus(record);
    const status = actual === "T" && record.gatewayTransaction ? "I" : actual;
    return { sqlSessionId: record.sqlSessionId, transaction: { status } };
  };
  const recordHistory = async (input) => {
    try {
      return await history.record({
        entryId: input.entryId,
        dshSessionId: input.sessionId ?? "",
        startedAt: input.startedAt,
        durationMs: Math.max(0, now() - input.startedAt),
        sql: input.sql,
        source: "data-write",
        status: input.status,
        statementCount: input.statementCount,
        parameterized: true,
        ...input.rowCount === void 0 ? {} : { rowCount: input.rowCount },
        ...input.sqlState === void 0 ? {} : { sqlState: input.sqlState },
        ...input.errorMessage === void 0 ? {} : { errorMessage: input.errorMessage }
      });
    } catch {
      return void 0;
    }
  };
  return {
    executionExists(executionId) {
      return running.has(executionId) || settledIds.has(executionId);
    },
    async catalog(query) {
      const lease = await leaseFor(query.entryId);
      if ("ok" in lease) return lease;
      let client;
      try {
        client = await pools.acquire(lease);
      } catch (error) {
        if (error instanceof PoolError) return gatewayError2(error.code, error.message);
        return toDomainError(error);
      }
      try {
        const facts = await loadTableFacts(client, query.schema, query.table);
        if (facts === void 0) {
          return gatewayError2("invalid-write-intent", `table ${query.schema}.${query.table} is not in the catalog`, { reason: "unknown-table" });
        }
        return { ok: true, catalog: catalogWire(facts) };
      } catch (error) {
        if (error instanceof PoolError) return gatewayError2(error.code, error.message);
        return toDomainError(error);
      } finally {
        client.release();
      }
    },
    async write(request) {
      const startedAt = now();
      const lease = await leaseFor(request.entryId);
      if ("ok" in lease) return { ok: false, body: failureOf(lease, { repository: "unchanged", executionId: request.executionId }) };
      let session;
      const explicit = request.sqlSessionId === void 0 ? void 0 : sessions.byId(request.sqlSessionId);
      if (request.sqlSessionId !== void 0 && (explicit === void 0 || explicit.entryId !== request.entryId)) {
        return {
          ok: false,
          body: failureOf(gatewayError2("sql-session-not-found", `no SQL session ${request.sqlSessionId} on entry ${request.entryId}`), {
            repository: "unchanged",
            executionId: request.executionId
          })
        };
      }
      try {
        session = explicit ?? await deps.openSession(lease, request.sessionId);
      } catch (error) {
        if (error instanceof PoolError) {
          return { ok: false, body: failureOf(gatewayError2(error.code, error.message), { repository: "unchanged", executionId: request.executionId }) };
        }
        return { ok: false, body: failureOf(error, { repository: "unchanged", executionId: request.executionId }) };
      }
      if (lease.readOnly) {
        const pinned = await showSetting(session.client, "default_transaction_read_only").catch(() => void 0);
        if (pinned !== "on") {
          try {
            await sessions.close(session.sqlSessionId);
            session = await deps.openSession(lease, request.sessionId);
          } catch (error) {
            if (error instanceof PoolError) {
              return { ok: false, body: failureOf(gatewayError2(error.code, error.message), { repository: "unchanged", executionId: request.executionId }) };
            }
            return { ok: false, body: failureOf(error, { repository: "unchanged", executionId: request.executionId }) };
          }
        }
      }
      if (session.degraded !== void 0) {
        const failed = session.degraded.failedGuc;
        return {
          ok: false,
          body: failureOf(
            gatewayError2(
              "sql-session-degraded",
              `SQL session ${session.sqlSessionId} is blocked: the saved default ${failed.name} could not be applied (${failed.message}). Fix or clear that default in the session panel, then reopen the session.`,
              { failedGuc: failed.name, ...failed.sqlState === void 0 ? {} : { sqlState: failed.sqlState } }
            ),
            { repository: "unchanged", executionId: request.executionId, session: sessionWire(session) }
          )
        };
      }
      if (sessions.transactionStatus(session) !== "I") {
        if (session.gatewayTransaction && deps.settleCursors !== void 0) {
          await deps.settleCursors(session.sqlSessionId);
        }
        if (sessions.transactionStatus(session) !== "I") {
          return {
            ok: false,
            body: failureOf(
              gatewayError2(
                "write-requires-idle-session",
                "the SQL session has an open transaction; COMMIT or ROLLBACK it in the session panel, then submit again",
                { sqlSessionId: session.sqlSessionId }
              ),
              { repository: "unchanged", executionId: request.executionId, session: sessionWire(session) }
            )
          };
        }
      }
      const client = session.client;
      sessions.touch(session);
      session.busy = true;
      const { notices, stop } = collectNotices3(client);
      let executed = [];
      let statementCount = 0;
      let batchSql = "";
      let historyId;
      let sessionDiscarded = false;
      const record = { executionId: request.executionId, lease, client, cancelRequested: false };
      running.set(request.executionId, record);
      try {
        const catalogs = /* @__PURE__ */ new Map();
        const wanted = /* @__PURE__ */ new Map();
        for (const intent of request.intents) wanted.set(tableKey(intent.schema, intent.table), { schema: intent.schema, table: intent.table });
        for (const { schema, table } of wanted.values()) {
          const facts = await loadTableFacts(client, schema, table);
          if (facts !== void 0) catalogs.set(tableKey(schema, table), facts);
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
            errorMessage: problem.message
          });
          const forbidden = problem.reason === "no-row-identity" || problem.reason === "relkind" || problem.reason === "generated-column";
          return {
            ok: false,
            body: failureOf(
              gatewayError2(forbidden ? "write-forbidden" : "invalid-write-intent", problem.message, {
                reason: problem.reason,
                ...problem.intentIndex === void 0 ? {} : { intentIndex: String(problem.intentIndex) },
                ...problem.columns === void 0 ? {} : { columns: problem.columns.join(",") }
              }),
              {
                repository: "unchanged",
                ...problem.intentIndex === void 0 ? {} : { failedIndex: problem.intentIndex },
                executionId: request.executionId,
                session: sessionWire(session),
                durationMs: Math.max(0, now() - startedAt),
                ...historyId === void 0 ? {} : { historyId }
              }
            )
          };
        }
        const statements = plan.statements;
        batchSql = batchText(statements);
        session.gatewayTransaction = true;
        let rollbackConfirmed = true;
        let failure;
        let failedIndex;
        let current;
        try {
          await client.query("BEGIN");
          if (request.options?.statementTimeoutMs !== void 0) {
            await client.query({ text: "SELECT set_config('statement_timeout', $1, true)", values: [String(request.options.statementTimeoutMs)] });
          }
          if (request.options?.lockTimeoutMs !== void 0) {
            await client.query({ text: "SELECT set_config('lock_timeout', $1, true)", values: [String(request.options.lockTimeoutMs)] });
          }
          for (const statement of statements) {
            current = statement;
            const result = await client.query({ text: statement.sql, values: [...statement.values], rowMode: "array" });
            current = void 0;
            const rowCount = typeof result.rowCount === "number" ? result.rowCount : null;
            if (statement.op === "update" && rowCount === 0) throw new WriteConflictError(statement.intentIndex);
            const returning = statement.returningColumns.length === 0 ? void 0 : returningRow(result, statement.returningColumns);
            executed = [
              ...executed,
              {
                intentIndex: statement.intentIndex,
                op: statement.op,
                command: typeof result.command === "string" ? result.command : statement.op.toUpperCase(),
                rowCount,
                ...returning === void 0 ? {} : { returning }
              }
            ];
            statementCount += 1;
          }
          await client.query("COMMIT");
        } catch (error) {
          failure = error;
          failedIndex = error instanceof WriteConflictError ? error.intentIndex : current?.intentIndex;
          const sqlState2 = sqlStateOf5(error);
          rollbackConfirmed = connectionLost(sqlState2) ? false : await settle(client, "ROLLBACK");
          if (!rollbackConfirmed) {
            sessions.discard(session.sqlSessionId);
            sessionDiscarded = true;
          }
        } finally {
          session.gatewayTransaction = false;
        }
        if (failure === void 0) {
          const rowTotal = executed.reduce((total, result) => total + (result.rowCount ?? 0), 0);
          historyId = await recordHistory({
            entryId: request.entryId,
            sessionId: request.sessionId,
            startedAt,
            sql: batchSql,
            status: "ok",
            statementCount,
            rowCount: rowTotal
          });
          const body = {
            ok: true,
            executionId: request.executionId,
            results: executed,
            session: sessionWire(session),
            ...notices.length === 0 ? {} : { notices },
            durationMs: Math.max(0, now() - startedAt),
            historyId: historyId ?? ""
          };
          return { ok: true, body };
        }
        const canceled = record.cancelRequested && sqlStateOf5(failure) === "57014";
        const sqlState = sqlStateOf5(failure);
        historyId = await recordHistory({
          entryId: request.entryId,
          sessionId: request.sessionId,
          startedAt,
          sql: batchSql,
          status: canceled ? "canceled" : "error",
          statementCount,
          ...sqlState === void 0 ? {} : { sqlState },
          errorMessage: messageOf2(failure)
        });
        const failureEnvelope = failureOf(failure, {
          repository: rollbackConfirmed ? "unchanged" : "unknown",
          ...failedIndex === void 0 ? {} : { failedIndex },
          executionId: request.executionId,
          results: executed,
          session: sessionWire(session),
          notices,
          durationMs: Math.max(0, now() - startedAt),
          ...historyId === void 0 ? {} : { historyId }
        });
        const marked = canceled && failureEnvelope.error.kind === "pg" ? { ...failureEnvelope, error: { ...failureEnvelope.error, canceled: true } } : failureEnvelope;
        return { ok: false, body: marked };
      } catch (error) {
        if (error instanceof PoolError) {
          return { ok: false, body: failureOf(gatewayError2(error.code, error.message), { repository: "unchanged", executionId: request.executionId }) };
        }
        historyId = historyId ?? await recordHistory({
          entryId: request.entryId,
          sessionId: request.sessionId,
          startedAt,
          sql: batchSql,
          status: "error",
          statementCount,
          errorMessage: messageOf2(error)
        });
        return {
          ok: false,
          body: failureOf(error, {
            repository: "unchanged",
            executionId: request.executionId,
            results: executed,
            session: sessionWire(session),
            notices,
            durationMs: Math.max(0, now() - startedAt),
            ...historyId === void 0 ? {} : { historyId }
          })
        };
      } finally {
        stop();
        running.delete(request.executionId);
        rememberSettled(request.executionId);
        session.busy = false;
        if (!sessionDiscarded) sessions.touch(session);
      }
    },
    async cancel(request) {
      const record = running.get(request.executionId);
      if (record === void 0) return { ok: true, accepted: false };
      const accepted = await pools.cancel(record.lease, record.client);
      if (accepted) record.cancelRequested = true;
      return { ok: true, accepted };
    },
    async close() {
      running.clear();
    }
  };
}
function returningRow(result, columns) {
  const row = result.rows?.[0];
  if (!Array.isArray(row)) return void 0;
  const returning = {};
  for (const [index, name2] of columns.entries()) returning[name2] = row[index];
  return returning;
}

// src/host/routes.ts
var MAX_BODY_BYTES = 1024 * 1024;
function protocol(status, message) {
  return { status, body: { error: { kind: "protocol", message } } };
}
function domain(body) {
  return { status: 200, body };
}
function isRecord3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function nonEmptyString2(value) {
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
  if (!isRecord3(value)) return null;
  if (value.kind === "inline") {
    if (typeof value.password !== "string") return null;
    return { kind: "inline", password: value.password };
  }
  if (value.kind === "env") {
    const file = nonEmptyString2(value.file);
    if (file === void 0 || !file.startsWith("/")) return null;
    const key = optionalString(value.key);
    if (key === null) return null;
    return { kind: "env", file, ...key === void 0 || key === "" ? {} : { key } };
  }
  return null;
}
function readInstanceSave(body) {
  if (!isRecord3(body)) return "body must be an object";
  const id = optionalString(body.id);
  if (id === null) return "id must be a string";
  const label = nonEmptyString2(body.label);
  if (label === void 0) return "label is required";
  const host = nonEmptyString2(body.host);
  if (host === void 0) return "host is required";
  const user = nonEmptyString2(body.user);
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
  if (!isRecord3(body)) return "body must be an object";
  const id = optionalString(body.id);
  if (id === null) return "id must be a string";
  const instanceId = nonEmptyString2(body.instanceId);
  if (instanceId === void 0) return "instanceId is required";
  const database = nonEmptyString2(body.database);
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
  return nonEmptyString2(url.searchParams.get("sessionId"));
}
function positiveIntParam(url, name2) {
  const raw = url.searchParams.get(name2);
  if (raw === null || raw === "") return void 0;
  if (!/^[0-9]+$/u.test(raw)) return null;
  const value = Number(raw);
  if (!Number.isInteger(value) || value <= 0) return null;
  return value;
}
var EXECUTION_SOURCES = ["repl", "editor", "data-read"];
function positiveIntOf(value) {
  if (value === void 0) return void 0;
  if (typeof value !== "number" || !Number.isInteger(value) || value <= 0) return null;
  return value;
}
function optionsOf(value) {
  if (value === void 0 || value === null) return void 0;
  if (!isRecord3(value)) return null;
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
  if (!isRecord3(body)) return "body must be an object";
  const entryId = nonEmptyString2(body.entryId);
  if (entryId === void 0) return "entryId is required";
  const sessionId = nonEmptyString2(body.sessionId);
  if (sessionId === void 0) return "sessionId is required";
  const executionId = nonEmptyString2(body.executionId);
  if (executionId === void 0) return "executionId is required";
  const sql = nonEmptyString2(body.sql);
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
function readExplain(body) {
  if (!isRecord3(body)) return "body must be an object";
  const entryId = nonEmptyString2(body.entryId);
  if (entryId === void 0) return "entryId is required";
  const sessionId = optionalString(body.sessionId);
  if (sessionId === null) return "sessionId must be a string";
  const executionId = nonEmptyString2(body.executionId);
  if (executionId === void 0) return "executionId is required";
  const sql = nonEmptyString2(body.sql);
  if (sql === void 0) return "sql is required";
  if (body.source !== "perf") return "source must be perf";
  const analyze = body.analyze;
  if (analyze !== void 0 && typeof analyze !== "boolean") return "analyze must be a boolean";
  const params = body.params;
  if (params !== void 0 && !Array.isArray(params)) return "params must be an array";
  if (body.options !== void 0 && !isRecord3(body.options)) return "options must be an object";
  const options = {};
  if (isRecord3(body.options)) {
    for (const [name2, value] of Object.entries(body.options)) {
      if (!EXPLAIN_OPTION_NAMES.includes(name2)) return `unknown explain option ${name2}`;
      if (typeof value !== "boolean") return `options.${name2} must be a boolean`;
      options[name2] = value;
    }
  }
  return {
    entryId,
    executionId,
    sql,
    source: "perf",
    ...sessionId === void 0 || sessionId === "" ? {} : { sessionId },
    ...analyze === void 0 ? {} : { analyze },
    ...params === void 0 ? {} : { params },
    ...Object.keys(options).length === 0 ? {} : { options }
  };
}
function readCell(body) {
  if (!isRecord3(body)) return "body must be an object";
  const executionId = nonEmptyString2(body.executionId);
  if (executionId === void 0) return "executionId is required";
  const row = body.row;
  const column = body.column;
  if (typeof row !== "number" || !Number.isInteger(row) || row < 0) return "row must be a non-negative integer";
  if (typeof column !== "number" || !Number.isInteger(column) || column < 0) return "column must be a non-negative integer";
  const result = body.result;
  if (result !== void 0 && (typeof result !== "number" || !Number.isInteger(result) || result < 0)) {
    return "result must be a non-negative integer";
  }
  return { executionId, row, column, ...result === void 0 ? {} : { result } };
}
function executionIdOf(body) {
  return isRecord3(body) ? nonEmptyString2(body.executionId) : void 0;
}
function readGucMap(value) {
  if (value === void 0) return {};
  if (!isRecord3(value)) return "gucs must be an object of string values";
  const gucs = {};
  for (const [name2, entry] of Object.entries(value)) {
    if (typeof entry !== "string") return `gucs.${name2} must be a string`;
    gucs[name2] = entry;
  }
  return gucs;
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
      const id = isRecord3(request.body) ? nonEmptyString2(request.body.id) : void 0;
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
      const id = isRecord3(request.body) ? nonEmptyString2(request.body.id) : void 0;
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
      if (!isRecord3(body)) return protocol(400, "body must be an object");
      const sessionId = nonEmptyString2(body.sessionId);
      const entryId = nonEmptyString2(body.entryId);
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
      if (!isRecord3(body)) return protocol(400, "body must be an object");
      const sessionId = nonEmptyString2(body.sessionId);
      if (sessionId === void 0) return protocol(400, "sessionId is required");
      if (body.entryId !== null && nonEmptyString2(body.entryId) === void 0) {
        return protocol(400, "entryId must be a string or null");
      }
      const input = { sessionId, entryId: body.entryId === null ? null : nonEmptyString2(body.entryId) ?? null };
      return { status: 200, body: await deps.registry.setOverride(input.sessionId, input.entryId) };
    }
    if (suffix === "env/candidates") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on env/candidates`);
      const body = request.body;
      const file = isRecord3(body) ? nonEmptyString2(body.file) : void 0;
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
      const instanceId = nonEmptyString2(url.searchParams.get("instanceId"));
      if (instanceId === void 0) return protocol(400, "instanceId query parameter is required");
      const instance = await deps.registry.instanceRecord(instanceId);
      if (instance === void 0) {
        return domain({ ok: false, error: { kind: "gateway", code: "instance-not-found", message: `no instance ${instanceId}` } });
      }
      const target = await deps.registry.connectionTarget(instance);
      if ("ok" in target) return domain(target);
      return { status: 200, body: (await deps.listDatabases(target, {})).body };
    }
    if (suffix === "status") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on status`);
      const entryId = nonEmptyString2(url.searchParams.get("entryId"));
      if (entryId === void 0) return protocol(400, "entryId query parameter is required");
      return { status: 200, body: await deps.perf.status(entryId) };
    }
    if (suffix === "perf-stats") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on perf-stats`);
      const entryId = nonEmptyString2(url.searchParams.get("entryId"));
      if (entryId === void 0) return protocol(400, "entryId query parameter is required");
      const sortParam = url.searchParams.get("sort");
      if (sortParam !== null && sortParam !== "" && !isPerfSortColumn(sortParam)) {
        return protocol(400, `sort must be one of ${PERF_SORT_COLUMNS.join(", ")}`);
      }
      const orderParam = url.searchParams.get("order");
      if (orderParam !== null && orderParam !== "" && orderParam !== "asc" && orderParam !== "desc") {
        return protocol(400, "order must be asc or desc");
      }
      const limitParam = url.searchParams.get("limit");
      let limit;
      if (limitParam !== null && limitParam !== "") {
        const parsed = Number(limitParam);
        if (!Number.isInteger(parsed) || parsed < 1 || parsed > PERF_MAX_LIMIT) {
          return protocol(400, `limit must be an integer between 1 and ${String(PERF_MAX_LIMIT)}`);
        }
        limit = parsed;
      }
      return {
        status: 200,
        body: await deps.perf.perfStats({
          entryId,
          ...sortParam === null || sortParam === "" ? {} : { sort: sortParam },
          ...orderParam === null || orderParam === "" ? {} : { order: orderParam },
          ...limit === void 0 ? {} : { limit }
        })
      };
    }
    if (suffix === "explain") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on explain`);
      const input = readExplain(request.body);
      if (typeof input === "string") return protocol(400, input);
      if (deps.executionExists(input.executionId)) {
        return protocol(400, `executionId ${input.executionId} is already registered`);
      }
      return { status: 200, body: await deps.perf.explain(input) };
    }
    if (suffix === "execute") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on execute`);
      const input = readExecute(request.body);
      if (typeof input === "string") return protocol(400, input);
      if (deps.executionExists(input.executionId)) {
        return protocol(400, `executionId ${input.executionId} is already registered`);
      }
      const answer = await deps.execute(input);
      return { status: 200, body: answer.body };
    }
    if (suffix === "fetch") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on fetch`);
      const executionId = executionIdOf(request.body);
      if (executionId === void 0) return protocol(400, "executionId is required");
      const answer = await deps.fetch({ executionId });
      return { status: 200, body: answer.body };
    }
    if (suffix === "cell") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on cell`);
      const input = readCell(request.body);
      if (typeof input === "string") return protocol(400, input);
      const answer = await deps.cell(input);
      return { status: 200, body: answer.body };
    }
    if (suffix === "cancel") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on cancel`);
      const executionId = executionIdOf(request.body);
      if (executionId === void 0) return protocol(400, "executionId is required");
      return { status: 200, body: await deps.cancel({ executionId }) };
    }
    if (suffix === "release") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on release`);
      const executionId = executionIdOf(request.body);
      if (executionId === void 0) return protocol(400, "executionId is required");
      return { status: 200, body: await deps.release({ executionId }) };
    }
    if (suffix === "sql-session/open") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on sql-session/open`);
      if (!isRecord3(request.body)) return protocol(400, "body must be an object");
      const entryId = nonEmptyString2(request.body.entryId);
      const sessionId = nonEmptyString2(request.body.sessionId);
      if (entryId === void 0) return protocol(400, "entryId is required");
      if (sessionId === void 0) return protocol(400, "sessionId is required");
      return { status: 200, body: await deps.session.open({ entryId, sessionId }) };
    }
    if (suffix === "sql-session") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on sql-session`);
      const sqlSessionId = nonEmptyString2(url.searchParams.get("sqlSessionId"));
      if (sqlSessionId === void 0) return protocol(400, "sqlSessionId query parameter is required");
      return { status: 200, body: await deps.session.get(sqlSessionId) };
    }
    if (suffix === "sql-session/close") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on sql-session/close`);
      const sqlSessionId = isRecord3(request.body) ? nonEmptyString2(request.body.sqlSessionId) : void 0;
      if (sqlSessionId === void 0) return protocol(400, "sqlSessionId is required");
      return { status: 200, body: await deps.session.close(sqlSessionId) };
    }
    if (suffix === "session-config") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on session-config`);
      const entryId = nonEmptyString2(url.searchParams.get("entryId"));
      if (entryId === void 0) return protocol(400, "entryId query parameter is required");
      return { status: 200, body: await deps.session.readConfig(entryId) };
    }
    if (suffix === "session-config/save") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on session-config/save`);
      if (!isRecord3(request.body)) return protocol(400, "body must be an object");
      const entryId = nonEmptyString2(request.body.entryId);
      if (entryId === void 0) return protocol(400, "entryId is required");
      const gucs = readGucMap(request.body.gucs);
      if (typeof gucs === "string") return protocol(400, gucs);
      return { status: 200, body: await deps.session.saveConfig(entryId, gucs) };
    }
    if (suffix === "history") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on history`);
      const entryId = nonEmptyString2(url.searchParams.get("entryId"));
      if (entryId === void 0) return protocol(400, "entryId query parameter is required");
      const limit = positiveIntParam(url, "limit");
      if (limit === null) return protocol(400, "limit must be a positive integer");
      const before = nonEmptyString2(url.searchParams.get("before"));
      const query = {
        entryId,
        ...limit === void 0 ? {} : { limit },
        ...before === void 0 ? {} : { before }
      };
      return { status: 200, body: await deps.history.read(query) };
    }
    if (suffix === "history/delete") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on history/delete`);
      const body = request.body;
      if (!isRecord3(body)) return protocol(400, "body must be an object");
      const entryId = nonEmptyString2(body.entryId);
      const id = nonEmptyString2(body.id);
      if (entryId === void 0) return protocol(400, "entryId is required");
      if (id === void 0) return protocol(400, "id is required");
      return { status: 200, body: await deps.history.delete({ entryId, id }) };
    }
    if (suffix === "history/clear") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on history/clear`);
      const entryId = isRecord3(request.body) ? nonEmptyString2(request.body.entryId) : void 0;
      if (entryId === void 0) return protocol(400, "entryId is required");
      return { status: 200, body: await deps.history.clear(entryId) };
    }
    if (suffix === "schema") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on schema`);
      const entryId = nonEmptyString2(url.searchParams.get("entryId"));
      if (entryId === void 0) return protocol(400, "entryId query parameter is required");
      const domain2 = schemaDomainOf(url.searchParams.get("domain"));
      if (domain2 === null) return protocol(400, `domain must be one of ${SCHEMA_DOMAINS.join(", ")}`);
      const scope = schemaScopeOf(url.searchParams.get("scope"));
      if (scope === null) return protocol(400, "scope must be public or all");
      const knownVersion = nonEmptyString2(url.searchParams.get("knownVersion"));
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
      const entryId = nonEmptyString2(url.searchParams.get("entryId"));
      if (entryId === void 0) return protocol(400, "entryId query parameter is required");
      const kind = ddlKindOf(url.searchParams.get("kind"));
      if (kind === null) return protocol(400, `kind must be one of ${DDL_KINDS.join(", ")}`);
      const schema = nonEmptyString2(url.searchParams.get("schema"));
      if (schema === void 0) return protocol(400, "schema query parameter is required");
      const name2 = nonEmptyString2(url.searchParams.get("name"));
      if (name2 === void 0) return protocol(400, "name query parameter is required");
      const oid = nonEmptyString2(url.searchParams.get("oid"));
      const table = nonEmptyString2(url.searchParams.get("table"));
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
    if (suffix === "write-catalog") {
      if (method !== "GET") return protocol(405, `method ${method} is not allowed on write-catalog`);
      const entryId = nonEmptyString2(url.searchParams.get("entryId"));
      if (entryId === void 0) return protocol(400, "entryId query parameter is required");
      const schema = nonEmptyString2(url.searchParams.get("schema"));
      if (schema === void 0) return protocol(400, "schema query parameter is required");
      const table = nonEmptyString2(url.searchParams.get("table"));
      if (table === void 0) return protocol(400, "table query parameter is required");
      return { status: 200, body: await deps.write.catalog({ entryId, schema, table }) };
    }
    if (suffix === "write") {
      if (method !== "POST") return protocol(405, `method ${method} is not allowed on write`);
      const input = readWriteRequest(request.body);
      if (typeof input === "string") return protocol(400, input);
      if (deps.executionExists(input.executionId)) {
        return protocol(400, `executionId ${input.executionId} is already registered`);
      }
      const answer = await deps.write.write(input);
      return { status: 200, body: answer.body };
    }
    return protocol(404, `no pg-console route for ${method} ${url.pathname}`);
  } catch (error) {
    return protocol(500, error instanceof Error ? error.message : String(error));
  }
}
async function inlineTarget(deps, instance, database) {
  const host = nonEmptyString2(instance.host);
  const user = nonEmptyString2(instance.user);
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
  if (!isRecord3(body)) return protocol(400, "body must be an object");
  const database = optionalString(body.database);
  if (database === null) return protocol(400, "database must be a string");
  const timeout = isRecord3(body.options) ? body.options.connectTimeoutMs : void 0;
  if (timeout !== void 0 && (typeof timeout !== "number" || timeout <= 0)) {
    return protocol(400, "options.connectTimeoutMs must be a positive number");
  }
  const options = timeout === void 0 ? {} : { connectTimeoutMs: timeout };
  const instanceId = nonEmptyString2(body.instanceId);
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
  if (!isRecord3(body.instance)) return protocol(400, "instanceId or instance is required");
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
  const idleTimeoutMs = options.idleTimeoutMs ?? DEFAULT_SESSION_IDLE_TTL_MS;
  const byKey = /* @__PURE__ */ new Map();
  const byId = /* @__PURE__ */ new Map();
  const pendingEnsures = /* @__PURE__ */ new Map();
  const forget = (record) => {
    byKey.delete(sessionKey(record.entryId, record.dshSessionId));
    byId.delete(record.sqlSessionId);
    if (record.idleTimer !== void 0) {
      clearTimeout(record.idleTimer);
      record.idleTimer = void 0;
    }
  };
  const closeRecord = async (record) => {
    forget(record);
    try {
      await options.beforeClose?.(record);
    } catch {
    }
    const status = readTransactionStatus(record.client);
    try {
      if (status === "T" || status === "E") await record.client.query("ROLLBACK");
    } catch {
    }
    record.client.release();
  };
  const scheduleIdleClose = (record) => {
    if (record.idleTimer !== void 0) clearTimeout(record.idleTimer);
    const elapsed = now() - record.lastUsedAt;
    const wait = Math.max(0, idleTimeoutMs - elapsed);
    const timer = setTimeout(() => {
      if (record.busy) {
        scheduleIdleClose(record);
        return;
      }
      if (now() - record.lastUsedAt < idleTimeoutMs) {
        scheduleIdleClose(record);
        return;
      }
      void closeRecord(record);
    }, wait);
    timer.unref?.();
    record.idleTimer = timer;
  };
  const touch = (record) => {
    record.lastUsedAt = now();
    scheduleIdleClose(record);
  };
  return {
    async ensure(lease, dshSessionId) {
      const key = sessionKey(lease.entryId, dshSessionId);
      const existing = byKey.get(key);
      if (existing !== void 0) {
        if (now() - existing.lastUsedAt < idleTimeoutMs) {
          touch(existing);
          return existing;
        }
        await closeRecord(existing);
      }
      const inFlight = pendingEnsures.get(key);
      if (inFlight !== void 0) return inFlight;
      const pending = (async () => {
        const client = await pools.acquire(lease);
        const record = {
          sqlSessionId: newId(),
          entryId: lease.entryId,
          dshSessionId,
          client,
          backendPid: typeof client.processID === "number" ? client.processID : void 0,
          lastUsedAt: now(),
          gatewayTransaction: false,
          busy: false,
          degraded: void 0,
          appliedGucs: {}
        };
        byKey.set(key, record);
        byId.set(record.sqlSessionId, record);
        scheduleIdleClose(record);
        return record;
      })().finally(() => {
        pendingEnsures.delete(key);
      });
      pendingEnsures.set(key, pending);
      return pending;
    },
    find(entryId, dshSessionId) {
      return byKey.get(sessionKey(entryId, dshSessionId));
    },
    list(entryId) {
      return [...byId.values()].filter((record) => record.entryId === entryId);
    },
    byId(sqlSessionId) {
      return byId.get(sqlSessionId);
    },
    transactionStatus(record) {
      return readTransactionStatus(record.client) ?? "I";
    },
    touch,
    async close(sqlSessionId) {
      const record = byId.get(sqlSessionId);
      if (record === void 0) return false;
      await closeRecord(record);
      return true;
    },
    discard(sqlSessionId) {
      const record = byId.get(sqlSessionId);
      if (record === void 0) return;
      forget(record);
      record.client.release(true);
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

// src/host/session-service.ts
function refuse5(code, message, context) {
  return { ok: false, error: { kind: "gateway", code, message, ...context === void 0 ? {} : { context } } };
}
function sqlStateOf6(error) {
  if (typeof error !== "object" || error === null) return void 0;
  const code = error.code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : void 0;
}
function messageOf3(error) {
  return error instanceof Error ? error.message : String(error);
}
function domainFailure(error) {
  if (error instanceof PoolError) return refuse5(error.code, error.message, error.context);
  const sqlState = sqlStateOf6(error);
  if (sqlState !== void 0) {
    return { ok: false, error: { kind: "pg", sqlState, message: messageOf3(error) } };
  }
  return refuse5("driver-unavailable", messageOf3(error));
}
function readerStatus(sessions, record) {
  const actual = sessions.transactionStatus(record);
  return actual === "T" && record.gatewayTransaction ? "I" : actual;
}
function createSessionService(deps) {
  const { registry, pools, sessions, store } = deps;
  const leaseOf = async (entryId) => {
    const entry = await registry.entryRecord(entryId);
    if (entry === void 0) return refuse5("entry-not-found", `no entry ${entryId}`);
    const instance = await registry.instanceRecord(entry.instanceId);
    if (instance === void 0) return refuse5("instance-not-found", `no instance ${entry.instanceId}`);
    const target = await registry.connectionTarget(instance, entry.database);
    if ("ok" in target) return target;
    return { entryId, target, readOnly: entry.readOnly };
  };
  const defaultsFor = async (entry) => resolveDefaults(entry.searchPath, await store.loadSessionConfig(entry.id));
  const baselineOf = (name2) => {
    if (name2 === "statement_timeout") return String(DEFAULT_STATEMENT_TIMEOUT_MS);
    if (name2 === "lock_timeout") return String(DEFAULT_LOCK_TIMEOUT_MS);
    return void 0;
  };
  const resetRemoved = async (record, defaults) => {
    const owned = SESSION_GUC_WHITELIST.filter((name2) => record.appliedGucs[name2] !== void 0 && defaults[name2] === void 0);
    if (owned.length === 0) return void 0;
    let current;
    try {
      current = await readEffectiveGucs(record.client);
    } catch {
      return void 0;
    }
    for (const name2 of owned) {
      if (current[name2] !== record.appliedGucs[name2]) continue;
      try {
        if (name2 === "role") {
          await record.client.query("RESET ROLE");
          continue;
        }
        const baseline = baselineOf(name2);
        if (baseline === void 0) {
          await record.client.query(`RESET ${name2}`);
        } else {
          await record.client.query({ text: "SELECT set_config($1, $2, false)", values: [name2, baseline] });
        }
      } catch (error) {
        return {
          name: name2,
          ...sqlStateOf6(error) === void 0 ? {} : { sqlState: sqlStateOf6(error) },
          message: messageOf3(error)
        };
      }
    }
    return void 0;
  };
  const applyTo = async (record, defaults) => {
    const outcome = Object.keys(defaults).length === 0 ? { applied: {} } : await applySessionDefaults(record.client, defaults);
    const failedGuc = outcome.failedGuc ?? await resetRemoved(record, defaults);
    record.appliedGucs = outcome.applied;
    if (failedGuc === void 0) {
      record.degraded = void 0;
      return { ok: true };
    }
    record.degraded = { failedGuc };
    return { ok: false, failedGuc };
  };
  const pendingOpens = /* @__PURE__ */ new Map();
  const openFor = (lease, dshSessionId) => {
    const existing = sessions.find(lease.entryId, dshSessionId);
    if (existing !== void 0) return Promise.resolve(existing);
    const key = `${lease.entryId}\0${dshSessionId}`;
    const inFlight = pendingOpens.get(key);
    if (inFlight !== void 0) return inFlight;
    const pending = (async () => {
      const record = await sessions.ensure(lease, dshSessionId);
      const entry = await registry.entryRecord(lease.entryId);
      await applyTo(record, entry === void 0 ? {} : await defaultsFor(entry));
      return record;
    })().finally(() => {
      pendingOpens.delete(key);
    });
    pendingOpens.set(key, pending);
    return pending;
  };
  return {
    openFor,
    async resolve(entryId) {
      const entry = await registry.entryRecord(entryId);
      return entry === void 0 ? {} : await defaultsFor(entry);
    },
    apply(client, defaults) {
      return applySessionDefaults(client, defaults);
    },
    async open(request) {
      const lease = await leaseOf(request.entryId);
      if ("ok" in lease) return lease;
      let record;
      try {
        record = await openFor(lease, request.sessionId);
      } catch (error) {
        return domainFailure(error);
      }
      let gucs = record.appliedGucs;
      if (record.degraded === void 0) {
        try {
          gucs = await readEffectiveGucs(record.client);
        } catch {
        }
      }
      return {
        ok: true,
        sqlSessionId: record.sqlSessionId,
        gucs,
        transaction: { status: readerStatus(sessions, record) },
        ...record.backendPid === void 0 ? {} : { backendPid: record.backendPid },
        ...record.degraded === void 0 ? {} : { degraded: record.degraded }
      };
    },
    async get(sqlSessionId) {
      const record = sessions.byId(sqlSessionId);
      if (record === void 0) {
        return refuse5("sql-session-not-found", `no SQL session ${sqlSessionId}`);
      }
      const status = readerStatus(sessions, record);
      const state = record.degraded !== void 0 ? "degraded" : status === "E" ? "failed-transaction" : status === "T" ? "in-transaction" : record.busy ? "active" : "idle";
      let gucs = record.appliedGucs;
      let stale = true;
      if (!record.busy) {
        try {
          gucs = await readEffectiveGucs(record.client);
          stale = false;
        } catch {
        }
      }
      return {
        ok: true,
        entryId: record.entryId,
        state,
        gucs,
        ...stale ? { gucsStale: true } : {},
        transaction: { status },
        ...record.backendPid === void 0 ? {} : { backendPid: record.backendPid },
        idleSince: record.lastUsedAt,
        ...record.degraded === void 0 ? {} : { degraded: record.degraded }
      };
    },
    async close(sqlSessionId) {
      const record = sessions.byId(sqlSessionId);
      if (record === void 0) return { ok: true };
      const open = sessions.transactionStatus(record);
      await sessions.close(sqlSessionId);
      return open === "T" || open === "E" ? { ok: true, rolledBack: true } : { ok: true };
    },
    async readConfig(entryId) {
      const entry = await registry.entryRecord(entryId);
      if (entry === void 0) return refuse5("entry-not-found", `no entry ${entryId}`);
      const record = await store.loadSessionConfig(entryId);
      return { ok: true, gucs: record?.gucs ?? {}, storage: store.tier };
    },
    async saveConfig(entryId, gucs) {
      const entry = await registry.entryRecord(entryId);
      if (entry === void 0) return refuse5("entry-not-found", `no entry ${entryId}`);
      const lease = await leaseOf(entryId);
      if ("ok" in lease) return lease;
      let client;
      try {
        client = await pools.acquire(lease);
      } catch (error) {
        return domainFailure(error);
      }
      try {
        const validation = await validateGucs(client, gucs);
        if (!validation.ok) {
          return refuse5("invalid-guc", `${validation.name}: ${validation.reason}`, { name: validation.name, reason: validation.reason });
        }
      } catch (error) {
        return domainFailure(error);
      } finally {
        client.release();
      }
      if (Object.keys(gucs).length === 0) await store.deleteSessionConfig(entryId);
      else await store.putSessionConfig(entryId, { version: 1, gucs });
      const defaults = await defaultsFor(entry);
      const applied = [];
      for (const record of sessions.list(entryId)) {
        if (record.busy || sessions.transactionStatus(record) !== "I") {
          applied.push({
            sqlSessionId: record.sqlSessionId,
            ok: false,
            failedGuc: {
              name: "*",
              message: "the session is busy or in a transaction; the saved defaults apply when it is reopened"
            }
          });
          continue;
        }
        const outcome = await applyTo(record, defaults);
        applied.push({
          sqlSessionId: record.sqlSessionId,
          ok: outcome.ok,
          ...outcome.failedGuc === void 0 ? {} : { failedGuc: outcome.failedGuc }
        });
      }
      return { ok: true, storage: store.tier, applied };
    }
  };
}

// src/host/storage.ts
import { randomUUID as randomUUID3 } from "node:crypto";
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
var sessionConfigSchema = z.object({
  version: z.literal(1),
  gucs: z.record(z.string(), z.string())
});
var historyItemSchema = z.object({
  id: z.string(),
  startedAt: z.number(),
  durationMs: z.number(),
  sql: z.string(),
  statementCount: z.number().int().optional(),
  source: z.enum(["repl", "editor", "data-read", "data-write", "perf"]),
  status: z.enum(["ok", "error", "canceled"]),
  sqlState: z.string().optional(),
  errorMessage: z.string().optional(),
  rowCount: z.number().int().nullable().optional(),
  resultTruncated: z.boolean().optional(),
  parameterized: z.boolean().optional(),
  workspace: z.string().optional(),
  sqlTruncated: z.object({ originalBytes: z.number().int() }).optional()
});
var historyRecordSchema = z.object({
  version: z.literal(1),
  items: z.array(historyItemSchema)
});
var PG_CONSOLE_DOMAIN_SPEC = {
  name: PG_CONSOLE_DOMAIN_NAME,
  version: 1,
  invalidRecords: "backup-and-skip",
  tables: {
    [INSTANCE_TABLE]: { valueSchema: instanceSchema },
    [ENTRY_TABLE]: { valueSchema: entrySchema },
    [BINDING_TABLE]: { valueSchema: bindingSchema },
    [HISTORY_TABLE]: { valueSchema: historyRecordSchema },
    [SESSION_CONFIG_TABLE]: { valueSchema: sessionConfigSchema }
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
function parseSessionConfigRecord(value) {
  if (value === void 0 || value === null) return void 0;
  const parsed = sessionConfigSchema.safeParse(value);
  return parsed.success ? parsed.data : void 0;
}
function parseHistoryRecord(value) {
  if (value === void 0 || value === null) return void 0;
  const parsed = historyRecordSchema.safeParse(value);
  return parsed.success ? parsed.data : void 0;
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
    async loadHistory(entryId) {
      return parseHistoryRecord((await load()).history[entryId]);
    },
    async putHistory(entryId, record) {
      await mutate((document) => {
        document.history[entryId] = record;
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
    async loadSessionConfig(entryId) {
      return parseSessionConfigRecord((await load()).sessionConfig[entryId]);
    },
    async putSessionConfig(entryId, record) {
      await mutate((document) => {
        document.sessionConfig[entryId] = record;
      });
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
    const temporary = join(directory, `.${basename(path)}.tmp-${String(process.pid)}-${randomUUID3()}`);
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
    async loadHistory(entryId) {
      return parseHistoryRecord(historyTable.get(entryId));
    },
    async putHistory(entryId, record) {
      await historyTable.put(entryId, record);
      await enqueue(async () => {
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
    async loadSessionConfig(entryId) {
      return parseSessionConfigRecord(sessionConfigTable.get(entryId));
    },
    async putSessionConfig(entryId, record) {
      await sessionConfigTable.put(entryId, record);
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
      let execution;
      const sqlSessions = createSqlSessionRegistry({
        pools,
        beforeClose: async (record) => {
          await execution?.releaseSession(record.sqlSessionId);
        }
      });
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
      const sessionService = createSessionService({
        registry,
        pools,
        sessions: sqlSessions,
        store: opened.store
      });
      const history = createHistoryService({
        store: opened.store,
        entryExists: async (entryId) => await registry.entryRecord(entryId) !== void 0,
        resolveWorkspace: (sessionId) => sessionWorkspace(sessionId, sessions, persistence)
      });
      const entryRecord = async (entryId) => {
        const entry = await registry.entryRecord(entryId);
        return entry === void 0 ? void 0 : { readOnly: entry.readOnly };
      };
      const connectionTarget = async (entryId) => {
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
      };
      execution = createExecutionService({
        pools,
        sessions: sqlSessions,
        deps: {
          history,
          entryRecord,
          // The same service that configures pinned sessions hands the data
          // path the same map, so the grid and the REPL see one role and one
          // search_path (ticket 11 rev3).
          sessionDefaults: sessionService,
          connectionTarget,
          // Every pinned session goes through the session service so its saved
          // defaults are applied (and its degraded flag is honoured) exactly once.
          openSession: (lease, dshSessionId) => sessionService.openFor(lease, dshSessionId)
        }
      });
      const write = createWriteService({
        pools,
        sessions: sqlSessions,
        history,
        deps: {
          entryRecord,
          connectionTarget,
          openSession: (lease, dshSessionId) => sessionService.openFor(lease, dshSessionId),
          // A cursor's gateway-owned transaction is settled before BEGIN; the
          // execution engine owns that bookkeeping (ticket 08's addendum).
          settleCursors: async (sqlSessionId) => {
            await execution?.releaseSession(sqlSessionId);
          },
          workspaceOf: (sessionId) => sessionWorkspace(sessionId, sessions, persistence)
        }
      });
      const perf = createPerfService({
        registry,
        pools,
        sessions: sqlSessions,
        sessionDefaults: (entryId) => sessionService.resolve(entryId),
        workspaceOf: (sessionId) => sessionWorkspace(sessionId, sessions, persistence),
        history
      });
      const deps = {
        registry,
        introspect: createIntrospectService({ registry }),
        perf,
        session: sessionService,
        history,
        envCandidates: readEnvCandidates,
        resolveEnv: resolveEnvReference,
        probe: (target, database, options) => probeConnection(target, database, options),
        listDatabases: (target, options) => listDatabases(target, options),
        execute: (request) => execution.execute(request),
        fetch: (request) => execution.fetch(request),
        cell: (request) => execution.cell(request),
        // The cancel ledger is shared: an execution id belongs to whichever
        // surface is running it, and the client only knows the id.
        cancel: async (request) => {
          const answer = await execution.cancel(request);
          if (answer.accepted) return answer;
          const perfAnswer = await perf.cancel(request.executionId);
          return perfAnswer.accepted ? perfAnswer : await write.cancel(request);
        },
        release: (request) => execution.release(request),
        executionExists: (executionId) => execution.executionExists(executionId) || perf.executionExists(executionId) || write.executionExists(executionId),
        write,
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
