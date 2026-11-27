/**
 * The execution engine: one `POST execute`, one `POST cell`.
 *
 * Protocol selection is ticket 03's R1 choice, implemented literally:
 *
 * - SQL with parameters always runs extended (a prepared statement is what
 *   makes the values safe, and the server's Parse is the only authority on
 *   whether it is one statement).
 * - SQL without parameters first runs extended too, through a server-side
 *   cursor so the page size is enforced by Execute's row count rather than by
 *   reading a whole table into memory.
 * - A Parse that answers 42601 ("cannot insert multiple commands") *is* the
 *   multi-statement signal; the gateway consumes it internally and re-runs the
 *   text on the simple protocol, which is what understands multiple commands.
 *   The gateway never parses SQL to count statements.
 *
 * The transaction discipline around the cursor is what keeps the fallback
 * honest. A named portal lives until its transaction ends, so a cursor needs a
 * transaction to survive between two reads; in an idle session the gateway
 * opens and closes its own (`gatewayOwned`). That means a Parse failure inside
 * it has already aborted *that* transaction, and the gateway must roll its own
 * transaction back before the simple retry — rolling back a transaction the
 * gateway opened is bookkeeping, whereas rolling back the reader's would throw
 * away their work. In an open user transaction (T/E) there is no fallback at
 * all: the Parse failure already aborted the user's transaction, so the answer
 * is the 25P02 envelope and the reader decides what happens next.
 */
import type {
  CellRequest,
  CellResponse,
  ColumnDescriptor,
  DomainErrorResponse,
  ExecuteRequest,
  ExecuteResponse,
  GatewayErrorWire,
  NoticeWire,
  PgErrorWire,
  ResultSet,
  Row,
  TransactionStatus,
} from "../shared.ts";
import { DEFAULT_LOCK_TIMEOUT_MS, DEFAULT_ROW_LIMIT, DEFAULT_STATEMENT_TIMEOUT_MS, RETAINED_EXECUTIONS } from "../shared.ts";
import type { PoolClientFace, PoolLease, PoolRegistry } from "./pool.ts";
import { PoolError } from "./pool.ts";
import { createTypeNames, serializeCell, typeNameOf, type FieldFace } from "./serialize.ts";
import type { SqlSessionRecord, SqlSessionRegistry } from "./session.ts";

/** The driver result fields this engine reads. */
export interface DriverResultFace {
  readonly command?: string;
  readonly rowCount?: number | null;
  readonly rows?: readonly unknown[];
  readonly fields?: readonly FieldFace[];
}

/** The cursor surface this engine uses (pg-cursor). */
export interface CursorFace {
  read(rows: number, callback: (error: Error | null, rows?: readonly unknown[], result?: DriverResultFace) => void): void;
  close(callback?: (error?: Error) => void): void | Promise<void>;
  readonly state?: string;
}

/** The cursor constructor (pg-cursor's default export). */
export interface CursorConstructorFace {
  new (text: string, values?: readonly unknown[], config?: Readonly<Record<string, unknown>>): CursorFace;
}

/** Loader seam for pg-cursor, injectable so tests drive the protocol without it. */
export type CursorLoader = () => Promise<CursorConstructorFace | undefined>;

/** What the engine needs from the registry and driver seams. */
export interface ExecutionDeps {
  /** Resolve an entry by id (undefined when it was deleted). */
  readonly entryRecord: (entryId: string) => Promise<{ readonly readOnly: boolean } | undefined>;
  /** Resolve the entry's instance into connection fields. */
  readonly connectionTarget: (entryId: string) => Promise<PoolLease["target"] | DomainErrorResponse>;
  /** Optional driver loader override for the pools. */
  readonly cursorLoader?: CursorLoader;
  /** Clock and id generator, injectable for tests. */
  readonly now?: () => number;
}

/** One successful or refused service answer. */
export type ServiceAnswer<Body> = { readonly ok: true; readonly body: Body } | { readonly ok: false; readonly body: DomainErrorResponse };

/** What the routes need from the engine. */
export interface ExecutionService {
  execute(request: ExecuteRequest): Promise<ServiceAnswer<ExecuteResponse>>;
  cell(request: CellRequest): Promise<ServiceAnswer<CellResponse>>;
  /** Release everything pinned to one entry (entry/instance delete cascade). */
  releaseEntry(entryId: string): Promise<{ readonly executions: number; readonly sqlSessions: number }>;
  close(): Promise<void>;
}

/** One retained execution: the rows POST cell reads from. */
interface ExecutionRecord {
  readonly executionId: string;
  readonly entryId: string;
  readonly results: readonly ResultSet[];
  readonly createdAt: number;
}

/** How long the cursor close may block before the engine gives up on it. */
const CURSOR_CLOSE_TIMEOUT_MS = 250;

let cachedCursor: CursorConstructorFace | undefined | null = null;

/**
 * Import pg-cursor on first use, caching the failure like the driver loader.
 * @returns the constructor, or undefined when the module is not installed.
 */
export async function loadCursorModule(): Promise<CursorConstructorFace | undefined> {
  if (cachedCursor !== null) return cachedCursor ?? undefined;
  try {
    const specifier = "pg-cursor";
    const module = (await import(specifier)) as unknown as CursorConstructorFace & { readonly default?: CursorConstructorFace };
    cachedCursor = module.default ?? module;
  } catch {
    cachedCursor = undefined;
  }
  return cachedCursor ?? undefined;
}

/** Test seam: forget the cached cursor import. */
export function resetCursorCache(): void {
  cachedCursor = null;
}

function sqlStateOf(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : undefined;
}

function stringField(error: unknown, field: string): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const value = (error as Record<string, unknown>)[field];
  return typeof value === "string" && value !== "" ? value : undefined;
}

/**
 * Fold a thrown value into the ticket-11 envelope.
 *
 * A five-character `code` is a SQLSTATE and crosses the wire as `kind:"pg"`
 * with every field the server sent; anything else is a transport or gateway
 * failure and is named as such rather than dressed up as a database answer.
 * @param error - the thrown value.
 * @returns the domain envelope.
 */
export function toDomainError(error: unknown): DomainErrorResponse {
  const message = error instanceof Error ? error.message : String(error);
  const sqlState = sqlStateOf(error);
  if (sqlState !== undefined) {
    const wire: PgErrorWire = {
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
      routine: stringField(error, "routine"),
    };
    return { ok: false, error: wire };
  }
  return { ok: false, error: { kind: "gateway", code: "driver-unavailable", message } };
}

function gatewayError(code: GatewayErrorWire["code"], message: string, context?: Record<string, string>): DomainErrorResponse {
  return { ok: false, error: { kind: "gateway", code, message, ...(context === undefined ? {} : { context }) } };
}

/** Wrap one cursor page read in a promise. */
function readPage(cursor: CursorFace, rows: number): Promise<{ rows: readonly unknown[]; result: DriverResultFace }> {
  return new Promise((resolve, reject) => {
    cursor.read(rows, (error, pageRows, result) => {
      if (error !== null && error !== undefined) {
        reject(error);
        return;
      }
      resolve({ rows: pageRows ?? [], result: result ?? {} });
    });
  });
}

/**
 * Close a cursor without trusting it to answer.
 *
 * pg-cursor resolves `close` on the connection's next ReadyForQuery; on a cursor
 * that already errored that message has been consumed, so the callback may never
 * fire. The timeout is the difference between a hung request and a closed portal.
 * @param cursor - the cursor to close.
 */
function closeCursor(cursor: CursorFace): Promise<void> {
  return new Promise(resolve => {
    const timer = setTimeout(resolve, CURSOR_CLOSE_TIMEOUT_MS);
    try {
      const answer = cursor.close(() => {
        clearTimeout(timer);
        resolve();
      });
      if (answer instanceof Promise) void answer.catch(() => undefined);
    } catch {
      clearTimeout(timer);
      resolve();
    }
  });
}

/**
 * Serialise one driver result into the wire result set.
 *
 * Exported because it is the contract the tests pin: column descriptors in
 * result order, rows as positional arrays of the same length, and each cell
 * converted by its own column's type name.
 * @param result - the driver result (fields, command, rowCount).
 * @param rows - the page of raw rows.
 * @param rowLimit - the page size the caller asked for.
 * @param forceTruncated - whether the caller already knows more rows exist.
 * @returns the wire result set.
 */
export function toResultSet(
  result: DriverResultFace,
  rows: readonly unknown[],
  rowLimit: number,
  forceTruncated: boolean,
  names: ReadonlyMap<number, string> = createTypeNames(),
): ResultSet {
  const fields = result.fields ?? [];
  const columns: readonly ColumnDescriptor[] = fields.map(field => {
    const descriptor: ColumnDescriptor = {
      name: field.name,
      oid: field.dataTypeID,
      typeName: typeNameOf(field, names),
      ...(typeof field.tableID === "number" && field.tableID !== 0 ? { tableOid: field.tableID } : {}),
      ...(typeof field.columnID === "number" && field.columnID !== 0 ? { columnAttnum: field.columnID } : {}),
    };
    return descriptor;
  });
  const page = rows.slice(0, rowLimit);
  const truncated = forceTruncated || rows.length > page.length;
  const wireRows: Row[] = page.map(row => {
    const values = Array.isArray(row) ? row : [row];
    return values.map((value, index) => serializeCell(value, columns[index]?.typeName ?? ""));
  });
  return {
    command: typeof result.command === "string" ? result.command : "",
    rowCount: typeof result.rowCount === "number" ? result.rowCount : null,
    rows: wireRows,
    columns,
    ...(truncated ? { truncated: { rows: true, cells: 0 } } : {}),
  };
}

/** Collect the server notices emitted while one execution runs. */
function collectNotices(client: PoolClientFace): { notices: NoticeWire[]; stop: () => void } {
  const notices: NoticeWire[] = [];
  const listener = (notice: unknown): void => {
    if (typeof notice !== "object" || notice === null) return;
    const severity = stringField(notice, "severity") ?? "NOTICE";
    const message = stringField(notice, "message") ?? "";
    const code = stringField(notice, "code");
    notices.push({ severity, message, ...(code === undefined ? {} : { code }) });
  };
  client.on?.("notice", listener);
  return { notices, stop: () => client.removeListener?.("notice", listener) };
}

/**
 * Build the execution service.
 * @param options - pools, sessions, deps and seams.
 * @returns the service.
 */
export function createExecutionService(options: {
  readonly pools: PoolRegistry;
  readonly sessions: SqlSessionRegistry;
  readonly deps: ExecutionDeps;
}): ExecutionService {
  const { pools, sessions, deps } = options;
  const now = deps.now ?? ((): number => Date.now());
  const cursorLoader = deps.cursorLoader ?? loadCursorModule;
  const retained = new Map<string, ExecutionRecord>();

  const retain = (record: ExecutionRecord): void => {
    retained.set(record.executionId, record);
    while (retained.size > RETAINED_EXECUTIONS) {
      const oldest = retained.keys().next().value;
      if (oldest === undefined) break;
      retained.delete(oldest);
    }
  };

  const leaseFor = async (entryId: string): Promise<PoolLease | DomainErrorResponse> => {
    const entry = await deps.entryRecord(entryId);
    if (entry === undefined) return gatewayError("entry-not-found", `no entry ${entryId}`);
    const target = await deps.connectionTarget(entryId);
    if ("ok" in target) return target;
    return { entryId, target, readOnly: entry.readOnly };
  };

  /** Run one statement on the extended protocol, one bounded page. */
  const runExtended = async (
    client: PoolClientFace,
    sql: string,
    params: readonly unknown[],
    rowLimit: number,
  ): Promise<{ result: DriverResultFace; rows: readonly unknown[]; hasMore: boolean }> => {
    const Cursor = await cursorLoader();
    if (Cursor === undefined) throw new PoolError("driver-unavailable", "pg-cursor could not be loaded on the host");
    // `rowMode: "array"` is load-bearing: the driver's default is a record keyed
    // by column name, which silently drops the first of two same-named columns
    // and makes the wire's positional rows impossible to build.
    const cursor = new Cursor(sql, [...params], { rowMode: "array" });
    // Handing the cursor to the client is what submits Parse/Bind/Describe.
    void client.query(cursor);
    const page = await readPage(cursor, rowLimit);
    // PortalSuspended leaves the cursor idle with the portal open; CommandComplete
    // closes it and marks the cursor done. `state` is pg-cursor's own vocabulary.
    const hasMore = cursor.state !== "done";
    await closeCursor(cursor);
    return { result: page.result, rows: page.rows, hasMore };
  };

  /**
   * Run SQL on the simple protocol; pg answers a result array for multiple
   * statements.
   *
   * `rowMode: "array"` for the same reason as the cursor path. No `values` are
   * passed, so the driver still takes the simple route (its preparation check
   * is on values, not on row mode).
   */
  const runSimple = async (client: PoolClientFace, sql: string, rowLimit: number): Promise<ResultSet[]> => {
    const raw = await client.query({ text: sql, rowMode: "array" });
    const results = Array.isArray(raw) ? (raw as DriverResultFace[]) : [raw as DriverResultFace];
    return results.map(result => toResultSet(result, result.rows ?? [], rowLimit, false, pools.typeNames()));
  };

  /** The budgets one execution asks for, with the pinned defaults applied. */
  const budgetsOf = (request: ExecuteRequest): { statement: string; lock: string } => ({
    statement: String(request.options?.statementTimeoutMs ?? DEFAULT_STATEMENT_TIMEOUT_MS),
    lock: String(request.options?.lockTimeoutMs ?? DEFAULT_LOCK_TIMEOUT_MS),
  });

  /** Apply the per-execution budgets inside the gateway's own transaction. */
  const applyBudgets = async (client: PoolClientFace, request: ExecuteRequest): Promise<void> => {
    const budgets = budgetsOf(request);
    // set_config(name, value, is_local=true) is SET LOCAL's function form; it
    // takes parameters, so a caller-supplied number never becomes SQL text.
    await client.query({
      text: "SELECT set_config('statement_timeout', $1, true), set_config('lock_timeout', $2, true)",
      values: [budgets.statement, budgets.lock],
    });
  };

  /** Read one SHOW result's single cell (array row mode). */
  const firstCell = (result: unknown): string | undefined => {
    const rows = (result as { readonly rows?: unknown }).rows;
    if (!Array.isArray(rows) || rows.length === 0) return undefined;
    const row: unknown = rows[0];
    return Array.isArray(row) && typeof row[0] === "string" ? row[0] : undefined;
  };

  /**
   * Apply budgets at session scope and hand back the restore.
   *
   * The simple-protocol fallback runs outside any transaction (a multi-statement
   * simple query is its own implicit transaction), so `SET LOCAL` has nothing to
   * attach to. Without a session-scoped budget the retry would run unbounded —
   * exactly the long, lock-waiting statement the budget exists to cap. The
   * previous values are read first so the reader's own `SET statement_timeout`
   * (if any) survives the detour.
   * @param client - the pinned connection.
   * @param request - the execution whose budgets apply.
   * @returns the restore function, to be called in a `finally`.
   */
  const applySessionBudgets = async (client: PoolClientFace, request: ExecuteRequest): Promise<() => Promise<void>> => {
    const previous = {
      statement: firstCell(await client.query({ text: "SHOW statement_timeout", rowMode: "array" })),
      lock: firstCell(await client.query({ text: "SHOW lock_timeout", rowMode: "array" })),
    };
    const budgets = budgetsOf(request);
    await client.query({
      text: "SELECT set_config('statement_timeout', $1, false), set_config('lock_timeout', $2, false)",
      values: [budgets.statement, budgets.lock],
    });
    return async () => {
      // A missing previous value falls back to RESET, which restores the role
      // or server default rather than inventing a number.
      const restore = async (name: string, value: string | undefined): Promise<void> => {
        if (value === undefined) {
          await client.query(`RESET ${name}`);
          return;
        }
        await client.query({ text: `SELECT set_config('${name}', $1, false)`, values: [value] });
      };
      await restore("statement_timeout", previous.statement).catch(() => undefined);
      await restore("lock_timeout", previous.lock).catch(() => undefined);
    };
  };

  /**
   * Execute one statement inside a transaction the gateway owns.
   *
   * `BEGIN` before the cursor and `COMMIT` after it, because a named portal
   * cannot outlive its transaction. A Parse refusal already aborted this
   * transaction, so the fallback rolls it back first — the gateway's own
   * bookkeeping, not the reader's work.
   */
  const runOwned = async (
    client: PoolClientFace,
    request: ExecuteRequest,
    rowLimit: number,
    notices: NoticeWire[],
  ): Promise<{ results: ResultSet[]; hasMore: boolean }> => {
    await client.query("BEGIN");
    try {
      await applyBudgets(client, request);
      const single = await runExtendedSingle(client, request, rowLimit);
      // Close the gateway's own transaction before answering: leaving it open
      // would make the *next* execution look like the reader had opened one,
      // and the session would report T while nothing was pending.
      await client.query("COMMIT");
      return { results: [single.result], hasMore: single.hasMore };
    } catch (error) {
      const sqlState = sqlStateOf(error);
      await client.query("ROLLBACK").catch(() => undefined);
      if (sqlState === "42601" && request.params === undefined) {
        notices.push({
          severity: "NOTICE",
          message: "the statement contains multiple commands; re-ran it on the simple protocol",
        });
        // The rollback that just ran cleared the SET LOCAL budgets with the
        // transaction; the retry happens outside one, so the budget moves to
        // session scope and is restored afterwards.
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

  /**
   * One extended statement.
   *
   * This slice reports a truncated page but does not keep the portal: the
   * cursor transaction is closed right here (the continuation fetch and the
   * retention budget are the next slice's). Keeping a portal open past the
   * request would leave the session inside a gateway-owned transaction the
   * reader never asked for.
   */
  const runExtendedSingle = async (
    client: PoolClientFace,
    request: ExecuteRequest,
    rowLimit: number,
  ): Promise<{ result: ResultSet; hasMore: boolean }> => {
    const page = await runExtended(client, request.sql, request.params ?? [], rowLimit);
    return { result: toResultSet(page.result, page.rows, rowLimit, page.hasMore, pools.typeNames()), hasMore: page.hasMore };
  };

  /**
   * Run inside the reader's own transaction (T/E): no BEGIN, no COMMIT, and no
   * fallback. A 42601 here has already aborted their transaction; pretending to
   * retry would need a rollback of work the gateway did not open.
   */
  const runInUserTransaction = async (
    client: PoolClientFace,
    request: ExecuteRequest,
    rowLimit: number,
  ): Promise<{ results: ResultSet[]; hasMore: boolean }> => {
    try {
      const single = await runExtendedSingle(client, request, rowLimit);
      return { results: [single.result], hasMore: single.hasMore };
    } catch (error) {
      if (sqlStateOf(error) === "42601" && request.params === undefined) {
        // The Parse failure moved the user's transaction to E. Answering 25P02
        // (the state the server is now in) is the honest report; the reader
        // decides whether to ROLLBACK.
        throw Object.assign(new Error("current transaction is aborted, commands ignored until end of transaction block"), {
          code: "25P02",
          severity: "ERROR",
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
      let client: PoolClientFace;
      let sqlSession: SqlSessionRecord | undefined;
      let statelessStatus: TransactionStatus = "I";

      if (request.source === "data-read") {
        // Stateless: one connection out of the pool for this execution, returned
        // afterwards. The read-only guard was applied on acquire.
        try {
          client = await pools.acquire(lease);
        } catch (error) {
          if (error instanceof PoolError) return { ok: false, body: gatewayError(error.code, error.message) };
          return { ok: false, body: toDomainError(error) };
        }
      } else {
        const explicit = request.sqlSessionId === undefined ? undefined : sessions.byId(request.sqlSessionId);
        if (request.sqlSessionId !== undefined && (explicit === undefined || explicit.entryId !== request.entryId)) {
          return {
            ok: false,
            body: gatewayError("sql-session-not-found", `no SQL session ${request.sqlSessionId} on entry ${request.entryId}`),
          };
        }
        try {
          sqlSession = explicit ?? (await sessions.ensure(lease, request.sessionId));
        } catch (error) {
          if (error instanceof PoolError) return { ok: false, body: gatewayError(error.code, error.message) };
          return { ok: false, body: toDomainError(error) };
        }
        sqlSession.lastUsedAt = now();
        client = sqlSession.client;
      }

      const { notices, stop } = collectNotices(client);
      try {
        const before: TransactionStatus = sqlSession === undefined ? statelessStatus : sessions.transactionStatus(sqlSession);
        const inUserTransaction = sqlSession !== undefined && before !== "I";
        const outcome = inUserTransaction
          ? await runInUserTransaction(client, request, rowLimit)
          : await runOwned(client, request, rowLimit, notices);
        const durationMs = Math.max(0, now() - startedAt);
        // A stateless execution ran inside the gateway's own transaction, which
        // is closed again before the answer; the connection is back at I.
        statelessStatus = "I";
        const after: TransactionStatus = sqlSession === undefined ? statelessStatus : sessions.transactionStatus(sqlSession);
        retain({ executionId: request.executionId, entryId: request.entryId, results: outcome.results, createdAt: now() });
        const body: ExecuteResponse = {
          ok: true,
          executionId: request.executionId,
          results: outcome.results,
          ...(outcome.hasMore ? { cursor: { hasMore: true } } : {}),
          ...(sqlSession === undefined
            ? {}
            : { session: { sqlSessionId: sqlSession.sqlSessionId, transaction: { status: after } } }),
          ...(notices.length === 0 ? {} : { notices }),
          durationMs,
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
      if (record === undefined) return { ok: false, body: gatewayError("execution-not-found", `no execution ${request.executionId}`) };
      const row = record.results[0]?.rows[request.row];
      if (row === undefined) return { ok: false, body: gatewayError("execution-not-found", `row ${String(request.row)} is not retained`) };
      if (request.column < 0 || request.column >= row.length) {
        return { ok: false, body: gatewayError("execution-not-found", `column ${String(request.column)} is not in the row`) };
      }
      const body: CellResponse = { ok: true, value: row[request.column] };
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
    },
  };
}
