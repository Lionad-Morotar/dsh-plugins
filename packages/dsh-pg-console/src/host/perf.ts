/**
 * The performance surface: query statistics and plan explanation.
 *
 * Two endpoints share this module because they answer one question ("why is
 * this database slow?") from two directions:
 *
 * - `GET perf-stats` is the gateway's own read of `pg_stat_statements`. It is
 *   internal introspection and never writes history (ticket 09), and it must
 *   still answer when the extension is missing or the login cannot read other
 *   roles' texts — those are degraded states the panel explains, not failures.
 * - `POST explain` runs a reader's statement under `EXPLAIN`. It is a user
 *   submission, so it writes history (`source: "perf"`, ticket 11 R5) and its
 *   response carries the record id on success *and* failure.
 *
 * The safety envelope is the one ticket 11 pinned: `EXPLAIN ANALYZE` really runs
 * the statement, so it never touches the reader's connection or transaction. It
 * takes a dedicated pooled connection, copies the effective session GUCs onto
 * it (the plan must see the same `search_path`/role the console runs under),
 * opens a transaction and rolls it back whatever happens. Plain `EXPLAIN` has
 * no side effects and may run on the reader's own pinned connection, which is
 * what lets it see the transaction snapshot the reader is exploring.
 *
 * Statement text is never interpolated with parameters: params travel as `$n`
 * values on the extended protocol, and the only strings this module builds from
 * caller input are the option names from a closed whitelist.
 */
import type {
  DomainErrorResponse,
  ExplainFailure,
  ExplainOptions,
  ExplainRequest,
  ExplainResponse,
  GucMap,
  NoticeWire,
  PerfRow,
  PerfSortColumn,
  PerfSortOrder,
  PerfStatsResponse,
  StatusPoolWire,
  StatusResponse,
  StatusServerWire,
  WireEntry,
} from "../shared.ts";
import {
  EXPLAIN_OPTION_NAMES,
  PERF_DEFAULT_LIMIT,
  PERF_MAX_LIMIT,
  PERF_SORT_COLUMNS,
} from "../shared.ts";
import { toDomainError } from "./execute.ts";
import { applySessionDefaults, readEffectiveGucs } from "./guc.ts";
import type { HistoryRecorderFace } from "./history-recorder.ts";
import type { PoolClientFace, PoolLease, PoolRegistry } from "./pool.ts";
import { PoolError } from "./pool.ts";
import type { RegistryService } from "./registry.ts";
import type { SqlSessionRecord, SqlSessionRegistry } from "./session.ts";

/** One `GET perf-stats` request, parsed by the route layer. */
export interface PerfStatsQuery {
  readonly entryId: string;
  readonly limit?: number;
  readonly sort?: PerfSortColumn;
  readonly order?: PerfSortOrder;
}

/** What the routes need from this module. */
export interface PerfService {
  perfStats(query: PerfStatsQuery): Promise<PerfStatsResponse | DomainErrorResponse>;
  explain(request: ExplainRequest): Promise<ExplainResponse | ExplainFailure>;
  /** Read `GET status` for one entry. */
  status(entryId: string): Promise<StatusResponse | DomainErrorResponse>;
  /** Ask the server to cancel one running explain; best effort. */
  cancel(executionId: string): Promise<{ readonly ok: true; readonly accepted: boolean }>;
  /** Whether an explain id is on the wire right now (duplicate ids are a 400). */
  executionExists(executionId: string): boolean;
}

/** What the performance surface needs from the host. */
export interface PerfServiceDeps {
  readonly registry: RegistryService;
  readonly pools: PoolRegistry;
  readonly sessions: SqlSessionRegistry;
  /** The entry's saved session defaults, merged with `entry.searchPath`. */
  readonly sessionDefaults: (entryId: string) => Promise<GucMap>;
  /** Resolve a DSH session to its workspace realpath, when the host knows it. */
  readonly workspaceOf?: (sessionId: string) => Promise<string | undefined>;
  readonly history: HistoryRecorderFace;
  /** Clock, injectable for deterministic tests. */
  readonly now?: () => number;
}

/** A gateway refusal in the ticket-11 envelope. */
function refuse(
  code:
    | "entry-not-found"
    | "instance-not-found"
    | "pool-exhausted"
    | "driver-unavailable"
    | "defaults-apply-failed"
    | "sql-session-degraded"
    | "invalid-explain-options"
    | "duplicate-execution-id"
    | "read-only-guard",
  message: string,
  context?: Record<string, string>,
): DomainErrorResponse {
  return { ok: false, error: { kind: "gateway", code, message, ...(context === undefined ? {} : { context }) } };
}

function sqlStateOf(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : undefined;
}

/** Read array-mode rows off a driver result. */
function rowsOf(result: unknown): readonly (readonly unknown[])[] {
  if (typeof result !== "object" || result === null) return [];
  const rows = (result as { rows?: unknown }).rows;
  return Array.isArray(rows) ? (rows as readonly (readonly unknown[])[]) : [];
}

/** Read one array row. */
function rowOf(result: unknown): readonly unknown[] {
  return rowsOf(result)[0] ?? [];
}

/** A string from a wire value; numbers and booleans are stringified, the rest is empty. */
function textOf(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}

/** A finite number from a wire value. */
function numberOf(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

/** Collect server notices for one run (severity + message, ticket 11's shape). */
function collectNotices(client: PoolClientFace): { notices: NoticeWire[]; stop: () => void } {
  const notices: NoticeWire[] = [];
  const listener = (notice: unknown): void => {
    if (typeof notice !== "object" || notice === null) return;
    const record = notice as { severity?: unknown; message?: unknown; code?: unknown };
    if (typeof record.severity !== "string" || typeof record.message !== "string") return;
    notices.push({
      severity: record.severity,
      message: record.message,
      ...(typeof record.code === "string" ? { code: record.code } : {}),
    });
  };
  if (client.on !== undefined) client.on("notice", listener as (value: never) => void);
  return {
    notices,
    stop: () => {
      client.removeListener?.("notice", listener as (value: never) => void);
    },
  };
}

/**
 * The SQL columns the four sort keys map to; the mapping is the whitelist.
 *
 * `calls` and `rows` are cast to text in the select list (bigint on the wire),
 * and an unqualified ORDER BY name resolves to that output column first, so
 * `order by calls` would sort lexicographically ("14" before "2"). The table
 * qualifier pins the sort to the numeric input column.
 */
const PERF_ORDER_BY: Record<PerfSortColumn, string> = {
  total_exec_time: "total_exec_time",
  mean_exec_time: "mean_exec_time",
  calls: "pg_stat_statements.calls",
  rows: "pg_stat_statements.rows",
};

/** Whether a string is one of the accepted sort columns. */
export function isPerfSortColumn(value: string): value is PerfSortColumn {
  return (PERF_SORT_COLUMNS as readonly string[]).includes(value);
}

/**
 * Whether the reader's login can see other roles' query texts.
 *
 * `pg_stat_statements` still aggregates every role's calls for a plain login;
 * only the `query` text of other roles is replaced with `<insufficient
 * privilege>`. The panel says so instead of presenting masked text as the
 * statement. A failed detection answers "readable" so the panel does not claim
 * a restriction it cannot prove.
 */
const CAPABILITY_SQL = `
select current_setting('is_superuser') = 'on' as superuser,
       pg_has_role(current_user, 'pg_read_all_stats', 'MEMBER') as readable`;

/** Build one `EXPLAIN (...)` envelope around the reader's statement. */
export function explainEnvelope(sql: string, analyze: boolean, options: ExplainOptions): string {
  const parts: string[] = [];
  if (analyze) parts.push("ANALYZE");
  for (const name of EXPLAIN_OPTION_NAMES) {
    const value = options[name];
    if (value === undefined) continue;
    parts.push(`${name.toUpperCase()} ${value ? "true" : "false"}`);
  }
  parts.push("FORMAT JSON");
  return `EXPLAIN (${parts.join(", ")}) ${sql}`;
}

/**
 * Refuse an option set the server would refuse later.
 *
 * Only the two conflicts ticket 11 pinned are pre-checked: `GENERIC_PLAN`
 * cannot be combined with `ANALYZE`, and `WAL`/`TIMING` only make sense when the
 * statement really runs. Other combinations (for example `BUFFERS` without
 * `ANALYZE`) are left to PostgreSQL, which answers with its own SQLSTATE — that
 * is a better explanation than a hand-written duplicate.
 */
export function validateExplainOptions(analyze: boolean, options: ExplainOptions): string | undefined {
  for (const key of Object.keys(options)) {
    if (!(EXPLAIN_OPTION_NAMES as readonly string[]).includes(key)) return `unknown explain option ${key}`;
  }
  for (const name of EXPLAIN_OPTION_NAMES) {
    const value = options[name];
    if (value !== undefined && typeof value !== "boolean") return `explain option ${name} must be a boolean`;
  }
  if (analyze && options.generic_plan !== undefined) return "GENERIC_PLAN cannot be combined with ANALYZE";
  if (!analyze && (options.wal !== undefined || options.timing !== undefined)) {
    return "WAL and TIMING require ANALYZE";
  }
  return undefined;
}

/**
 * Drop the sentinel `current_setting('role')` reports when no `SET ROLE` is
 * active.
 *
 * The effective-GUC copy exists so the plan sees the console's context. `none`
 * is not a role: feeding it to `SET ROLE` makes the dedicated connection fail
 * before the plan runs. Dropping the name leaves the connection at its login
 * role, which is exactly what `none` means.
 */
export function copyableEffectiveGucs(gucs: GucMap): GucMap {
  const copy: Record<string, string> = {};
  for (const [name, value] of Object.entries(gucs)) {
    if (name === "role" && value === "none") continue;
    copy[name] = value;
  }
  return copy;
}

/** One explain on the wire, for the cancel ledger. */
interface RunningExplain {
  readonly executionId: string;
  readonly lease: PoolLease;
  readonly client: PoolClientFace;
  cancelRequested: boolean;
}

/**
 * Build the performance service.
 * @param deps - registry, pools, sessions, defaults, history and clock.
 * @returns the service face.
 */
export function createPerfService(deps: PerfServiceDeps): PerfService {
  const { registry, pools, sessions, history } = deps;
  const now = deps.now ?? ((): number => Date.now());
  const running = new Map<string, RunningExplain>();
  /**
   * Ids reserved by a request that has not reached the ledger yet.
   *
   * The gateway's duplicate check and the ledger's first write are separated by
   * awaits (entry lookup, pool acquire). Without a synchronous reservation two
   * concurrent requests could both pass the check and race for the same id.
   */
  const reserved = new Set<string>();

  /** Resolve one entry into the fields a pool acquire needs. */
  const leaseOf = async (entryId: string): Promise<PoolLease | DomainErrorResponse> => {
    const entry = await registry.entryRecord(entryId);
    if (entry === undefined) return refuse("entry-not-found", `no entry ${entryId}`);
    const instance = await registry.instanceRecord(entry.instanceId);
    if (instance === undefined) return refuse("instance-not-found", `no instance ${entry.instanceId}`);
    const target = await registry.connectionTarget(instance, entry.database);
    if ("ok" in target) return target;
    return { entryId, target, readOnly: entry.readOnly };
  };

  /** Acquire one connection, folding a pool refusal into the wire envelope. */
  const acquire = async (lease: PoolLease): Promise<PoolClientFace | DomainErrorResponse> => {
    try {
      return await pools.acquire(lease);
    } catch (error) {
      if (error instanceof PoolError) return refuse(error.code, error.message, error.context);
      return toDomainError(error);
    }
  };

  /** Resolve one DSH session's pinned record, when it exists for this entry. */
  const pinnedSession = (entryId: string, sessionId: string | undefined): SqlSessionRecord | undefined => {
    if (sessionId === undefined) return undefined;
    const record = sessions.find(entryId, sessionId);
    return record === undefined || record.entryId !== entryId ? undefined : record;
  };

  /** Write one history record and return its id. */
  const recordHistory = async (input: {
    readonly entryId: string;
    readonly startedAt: number;
    readonly durationMs: number;
    readonly sql: string;
    readonly status: "ok" | "error" | "canceled";
    readonly error?: DomainErrorResponse["error"];
    readonly parameterized?: boolean;
    readonly sessionId?: string;
  }): Promise<string> => {
    const workspace =
      input.sessionId === undefined || deps.workspaceOf === undefined ? undefined : await deps.workspaceOf(input.sessionId).catch(() => undefined);
    const error = input.error;
    const item = await history.record({
      entryId: input.entryId,
      startedAt: input.startedAt,
      durationMs: input.durationMs,
      sql: input.sql,
      source: "perf",
      status: input.status,
      ...(error !== undefined && error.kind === "pg" && error.sqlState !== undefined ? { sqlState: error.sqlState } : {}),
      ...(error === undefined ? {} : { errorMessage: error.message }),
      ...(input.parameterized === undefined ? {} : { parameterized: input.parameterized }),
      ...(workspace === undefined ? {} : { workspace }),
    });
    return item.id;
  };

  /**
   * Run one `EXPLAIN` and read the plan array back.
   *
   * `rowMode: "array"` because the JSON column's name is server-chosen; the
   * value itself is already parsed by the driver's json parser, and a string
   * (a driver without one) is parsed here rather than shipped as text.
   */
  const runExplain = async (
    client: PoolClientFace,
    envelope: string,
    params: readonly unknown[] | undefined,
  ): Promise<{ readonly plan: readonly unknown[]; readonly notices: StopNotices }> => {
    const { notices, stop } = collectNotices(client);
    try {
      const result = await client.query({
        text: envelope,
        ...(params === undefined ? {} : { values: params }),
        rowMode: "array",
      });
      const value = rowOf(result)[0];
      const parsed = typeof value === "string" ? (JSON.parse(value) as unknown) : value;
      if (!Array.isArray(parsed)) throw new Error("EXPLAIN did not answer a JSON array");
      return { plan: parsed, notices: { notices, stop } };
    } catch (error) {
      stop();
      throw error;
    }
  };

  return {
    executionExists(executionId) {
      // Only the ledger counts: a reserved id has no connection to cancel yet,
      // so reporting it as existing would make `cancel` answer "no such id".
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
      // The column name comes from the whitelist mapping above, never from the
      // request; the direction is one of two literals. The only parameter is
      // the page size.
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
        let rows: readonly (readonly unknown[])[];
        try {
          rows = rowsOf(await client.query({ text, values: [limit], rowMode: "array" }));
        } catch (error) {
          const sqlState = sqlStateOf(error);
          if (sqlState === "42P01") {
            return { ok: true, rows: [], total: 0, degraded: { reason: "extension-not-installed", sqlState } };
          }
          if (sqlState === "55000") {
            // The extension is installed but the module is not preloaded.
            return { ok: true, rows: [], total: 0, degraded: { reason: "module-error", sqlState } };
          }
          if (sqlState === "42501") {
            return { ok: true, rows: [], total: 0, degraded: { reason: "text-restricted", sqlState } };
          }
          throw error;
        }

        const perfRows: PerfRow[] = rows.map(row => ({
          queryid: textOf(row[1]),
          query: textOf(row[2]),
          calls: textOf(row[3]),
          total_exec_time: numberOf(row[4]),
          mean_exec_time: numberOf(row[5]),
          min_exec_time: numberOf(row[6]),
          max_exec_time: numberOf(row[7]),
          rows: textOf(row[8]),
          toplevel: row[9] === true,
          shared_blks_hit: textOf(row[10]),
          shared_blks_read: textOf(row[11]),
          shared_blks_dirtied: textOf(row[12]),
          shared_blks_written: textOf(row[13]),
          temp_blks_read: textOf(row[14]),
          temp_blks_written: textOf(row[15]),
          blk_read_time: numberOf(row[16]),
          blk_write_time: numberOf(row[17]),
        }));
        const total = rows.length === 0 ? 0 : Math.trunc(numberOf(rows[0]?.[0]));

        let readableText = true;
        try {
          const capability = rowOf(await client.query({ text: CAPABILITY_SQL, rowMode: "array" }));
          readableText = capability[0] === true || capability[1] === true;
        } catch {
          // A failed detection must not invent a restriction.
        }

        return {
          ok: true,
          rows: perfRows,
          total,
          ...(readableText ? {} : { degraded: { reason: "text-restricted" as const } }),
        };
      } catch (error) {
        return toDomainError(error);
      } finally {
        client.release();
      }
    },

    async explain(request) {
      // Reserve the id before the first await: two concurrent requests must not
      // both pass the gateway's duplicate check and race for the same ledger slot.
      if (running.has(request.executionId) || reserved.has(request.executionId)) {
        return refuse("duplicate-execution-id", `execution ${request.executionId} is already running`);
      }
      reserved.add(request.executionId);
      try {
        return await (async (): Promise<ExplainResponse | ExplainFailure> => {
          const analyze = request.analyze === true;
          const options = request.options ?? {};
          const invalid = validateExplainOptions(analyze, options);
          if (invalid !== undefined) return refuse("invalid-explain-options", invalid);

          const lease = await leaseOf(request.entryId);
          if ("ok" in lease) return lease;

          // A degraded session has a saved default that did not apply. Its effective
          // GUCs are exactly the values the console cannot trust, so copying them
          // onto the ANALYZE connection would produce a plan under the wrong
          // context. Refuse before acquiring anything, the same fail-closed rule the
          // execution engine applies to the reader's SQL.
          const degraded = pinnedSession(request.entryId, request.sessionId)?.degraded;
          if (degraded !== undefined) {
            return refuse(
              "sql-session-degraded",
              `SQL session is blocked: the saved default ${degraded.failedGuc.name} could not be applied (${degraded.failedGuc.message})`,
              { failedGuc: degraded.failedGuc.name, ...(degraded.failedGuc.sqlState === undefined ? {} : { sqlState: degraded.failedGuc.sqlState }) },
            );
          }

          const envelope = explainEnvelope(request.sql, analyze, options);
          const parameterized = request.params !== undefined && request.params.length > 0;
          const startedAt = now();

          /** Run one attempt on a client this service already holds. */
          const attemptOn = async (client: PoolClientFace): Promise<ExplainResponse | ExplainFailure> => {
            const record: RunningExplain = { executionId: request.executionId, lease, client, cancelRequested: false };
            running.set(request.executionId, record);
            const queryStarted = now();
            let sessionTransaction = false;
            try {
              if (analyze) {
                // The plan must see the same context the console runs under. A live
                // session answers with its effective values; without one the entry's
                // saved defaults are the best available copy.
                const pinned = pinnedSession(request.entryId, request.sessionId);
                const gucs =
                  pinned === undefined
                    ? await deps.sessionDefaults(request.entryId)
                    : copyableEffectiveGucs(await readEffectiveGucs(pinned.client));
                const outcome = await applySessionDefaults(client, gucs);
                if (outcome.failedGuc !== undefined) {
                  const failure = refuse(
                    "defaults-apply-failed",
                    `the saved default ${outcome.failedGuc.name} could not be applied (${outcome.failedGuc.message})`,
                    { failedGuc: outcome.failedGuc.name, ...(outcome.failedGuc.sqlState === undefined ? {} : { sqlState: outcome.failedGuc.sqlState }) },
                  );
                  const historyId = await recordHistory({
                    entryId: request.entryId,
                    startedAt,
                    durationMs: Math.max(0, now() - queryStarted),
                    sql: envelope,
                    status: "error",
                    error: failure.error,
                    parameterized,
                    ...(request.sessionId === undefined ? {} : { sessionId: request.sessionId }),
                  });
                  return { ...failure, executionId: request.executionId, durationMs: Math.max(0, now() - queryStarted), historyId };
                }
                await client.query("BEGIN");
                sessionTransaction = true;
              }

              const outcome = await runExplain(client, envelope, request.params);
              const durationMs = Math.max(0, now() - queryStarted);
              outcome.notices.stop();
              const historyId = await recordHistory({
                entryId: request.entryId,
                startedAt,
                durationMs,
                sql: envelope,
                status: record.cancelRequested ? "canceled" : "ok",
                parameterized,
                ...(request.sessionId === undefined ? {} : { sessionId: request.sessionId }),
              });
              return {
                ok: true,
                executionId: request.executionId,
                plan: outcome.plan,
                analyzed: analyze,
                durationMs,
                ...(outcome.notices.notices.length === 0 ? {} : { notices: outcome.notices.notices }),
                historyId,
              };
            } catch (error) {
              const durationMs = Math.max(0, now() - queryStarted);
              const failure = toDomainError(error);
              const errorWire =
                record.cancelRequested && failure.error.kind === "pg" && failure.error.sqlState === "57014"
                  ? { ...failure.error, canceled: true }
                  : failure.error;
              const historyId = await recordHistory({
                entryId: request.entryId,
                startedAt,
                durationMs,
                sql: envelope,
                status: record.cancelRequested ? "canceled" : "error",
                error: errorWire,
                parameterized,
                ...(request.sessionId === undefined ? {} : { sessionId: request.sessionId }),
              });
              return {
                ok: false,
                error: errorWire,
                executionId: request.executionId,
                durationMs,
                historyId,
              };
            } finally {
              if (sessionTransaction) {
                // Rolling back is the whole point of the envelope: an ANALYZE really
                // executed, and its writes must not survive the answer.
                await client.query("ROLLBACK").catch(() => undefined);
              }
              // Only remove the entry this attempt put there: a duplicate request
              // with the same id may have replaced it while this one was running.
              if (running.get(request.executionId) === record) running.delete(request.executionId);
            }
          };

          if (analyze) {
            const client = await acquire(lease);
            if ("ok" in client) return client;
            try {
              return await attemptOn(client);
            } finally {
              client.release();
            }
          }

          const pinned = pinnedSession(request.entryId, request.sessionId);
          if (pinned !== undefined) return attemptOn(pinned.client);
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
      if (record === undefined) return { ok: true, accepted: false };
      record.cancelRequested = true;
      const sent = await pools.cancel(record.lease, record.client).catch(() => false);
      return { ok: true, accepted: sent };
    },

    async status(entryId) {
      const entry = await registry.entryRecord(entryId);
      if (entry === undefined) return refuse("entry-not-found", `no entry ${entryId}`);
      const instance = await registry.instanceRecord(entry.instanceId);
      if (instance === undefined) return refuse("instance-not-found", `no instance ${entry.instanceId}`);
      const target = await registry.connectionTarget(instance, entry.database);
      if ("ok" in target) return target;

      const entryWire: WireEntry = {
        id: entry.id,
        instanceId: entry.instanceId,
        database: entry.database,
        ...(entry.label === undefined ? {} : { label: entry.label }),
        readOnly: entry.readOnly,
        ...(entry.searchPath === undefined ? {} : { searchPath: entry.searchPath }),
      };
      const pool = pools.stats(entryId);
      const poolWire: StatusPoolWire = { ...pool, pinnedSessions: sessions.list(entryId).length };

      // Reachability is a server question, so it gets its own connection rather
      // than borrowing a session: the overview must be able to say "the server
      // is down" before any console panel exists.
      const client = await acquire({ entryId, target, readOnly: entry.readOnly });
      if ("ok" in client) {
        return { ok: true, reachable: false, entry: entryWire, pool: poolWire, error: client.error };
      }
      try {
        let version = "";
        let versionNum = "";
        let extensions: StatusServerWire["extensions"] = [];
        let statStatements = { installed: false, readableText: false };
        let vector: StatusServerWire["capabilities"]["vector"] = { installed: false };
        let database = { name: entry.database, sizeBytes: "0", counters: emptyCounters() };

        try {
          version = textOf(rowOf(await client.query({ text: "SHOW server_version", rowMode: "array" }))[0]);
          versionNum = textOf(rowOf(await client.query({ text: "SHOW server_version_num", rowMode: "array" }))[0]);
          extensions = rowsOf(
            await client.query({
              text: `
select e.extname, e.extversion, n.nspname
from pg_extension e join pg_namespace n on n.oid = e.extnamespace
order by e.extname`,
              rowMode: "array",
            }),
          ).map(row => ({ name: textOf(row[0]), version: textOf(row[1]), schema: textOf(row[2]) }));
          const statRow = rowOf(await client.query({ text: CAPABILITY_SQL, rowMode: "array" }));
          statStatements = {
            installed: extensions.some(extension => extension.name === "pg_stat_statements"),
            readableText: statRow[0] === true || statRow[1] === true,
          };
          const vectorRow = extensions.find(extension => extension.name === "vector");
          vector = vectorRow === undefined ? { installed: false } : { installed: true, version: vectorRow.version };
          const row = rowOf(
            await client.query({
              text: `
select current_database(),
       pg_database_size(current_database())::text,
       xact_commit::text, xact_rollback::text, blks_read::text, blks_hit::text,
       tup_returned::text, tup_fetched::text, tup_inserted::text, tup_updated::text, tup_deleted::text
from pg_stat_database where datname = current_database()`,
              rowMode: "array",
            }),
          );
          database = {
            name: textOf(row[0]),
            sizeBytes: textOf(row[1]),
            counters: {
              xactCommit: textOf(row[2]),
              xactRollback: textOf(row[3]),
              blksRead: textOf(row[4]),
              blksHit: textOf(row[5]),
              tupReturned: textOf(row[6]),
              tupFetched: textOf(row[7]),
              tupInserted: textOf(row[8]),
              tupUpdated: textOf(row[9]),
              tupDeleted: textOf(row[10]),
            },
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
            database,
          },
          pool: poolWire,
        };
      } finally {
        client.release();
      }
    },
  };
}

function emptyCounters(): StatusServerWire["database"]["counters"] {
  return {
    xactCommit: "0",
    xactRollback: "0",
    blksRead: "0",
    blksHit: "0",
    tupReturned: "0",
    tupFetched: "0",
    tupInserted: "0",
    tupUpdated: "0",
    tupDeleted: "0",
  };
}

/** The type alias `runExplain` returns; named so the destructuring is obvious. */
interface StopNotices {
  readonly notices: NoticeWire[];
  readonly stop: () => void;
}
