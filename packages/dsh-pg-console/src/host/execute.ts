/**
 * The execution engine: one `POST execute`, one retained execution, one
 * server-side cursor, one cancel ledger.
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
 * opens and closes its own (`gatewayTransaction`). That means a Parse failure
 * inside it has already aborted *that* transaction, and the gateway must roll
 * its own transaction back before the simple retry — rolling back a transaction
 * the gateway opened is bookkeeping, whereas rolling back the reader's would
 * throw away their work. In an open user transaction (T/E) there is no fallback
 * at all: the Parse failure already aborted the user's transaction, so the
 * answer is the 25P02 envelope and the reader decides what happens next.
 *
 * A cursor outlives its request, so the gateway keeps the portal, the client
 * and the transaction in the execution record. `POST fetch` reads the next
 * page, `POST release` closes the portal and settles the transaction, the idle
 * TTL does the same when nobody asks, and a new execution on the same SQL
 * session settles the old cursor first. A stateless (data-read) cursor owns its
 * pooled connection until it is done; a pinned cursor never returns the
 * session's connection.
 */
import type {
  CancelRequest,
  CancelResponse,
  CellRequest,
  CellResponse,
  ColumnDescriptor,
  CursorPageRequest,
  CursorPageResponse,
  DomainErrorResponse,
  ExecuteFailure,
  ExecuteRequest,
  ExecuteResponse,
  ExecutionSource,
  FailedGucWire,
  GatewayErrorWire,
  NoticeWire,
  PgErrorWire,
  ReleaseRequest,
  ReleaseResponse,
  ResultSet,
  Row,
  SqlSessionWire,
  TransactionStatus,
} from "../shared.ts";
import {
  DEFAULT_CELL_BYTE_LIMIT,
  DEFAULT_CURSOR_IDLE_TTL_MS,
  DEFAULT_RETENTION_BYTE_LIMIT,
  DEFAULT_ROW_LIMIT,
  DEFAULT_TOTAL_RETENTION_BYTE_LIMIT,
  RETAINED_EXECUTIONS,
  RETAINED_RELEASED_IDS,
} from "../shared.ts";
import type { HistorySink } from "./history.ts";
import type { PoolClientFace, PoolLease, PoolRegistry } from "./pool.ts";
import { PoolError } from "./pool.ts";
import { readOnlyGuard } from "./guard.ts";
import type { SessionDefaultsSeam } from "./guc.ts";
import { createTypeNames, serializeCell, truncateCell, typeNameOf, type FieldFace, type TruncationSink } from "./serialize.ts";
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

/** The query object one simple-protocol run is driven through (pg.Query). */
export interface SimpleQueryFace {
  on(event: "error", listener: (error: Error) => void): unknown;
  on(event: "end", listener: (results: unknown) => void): unknown;
  readonly _results?: unknown;
}

/** The constructor of {@link SimpleQueryFace} (pg.Query). */
export interface SimpleQueryConstructorFace {
  new (config: { readonly text: string; readonly rowMode?: string }): SimpleQueryFace;
}

/** What the engine needs from the registry and driver seams. */
export interface ExecutionDeps {
  /** Resolve an entry by id (undefined when it was deleted). */
  readonly entryRecord: (entryId: string) => Promise<{ readonly readOnly: boolean } | undefined>;
  /** Resolve the entry's instance into connection fields. */
  readonly connectionTarget: (entryId: string) => Promise<PoolLease["target"] | DomainErrorResponse>;
  /**
   * Pin (or reuse) the session an execution runs on.
   *
   * The session service owns the defaults and the fail-closed flag, and the
   * engine must not bypass it: a bare `sessions.ensure` would run the reader's
   * SQL on a connection whose saved `role`/`search_path` never took effect.
   * The default keeps the protocol suites independent of that service.
   */
  readonly openSession?: (lease: PoolLease, dshSessionId: string) => Promise<SqlSessionRecord>;
  /**
   * Session defaults for stateless reads, owned by the same service.
   *
   * The data path asks the service for the entry's map in effect and applies it
   * through the one applier the pinned path uses, so a grid read sees the same
   * role and `search_path` as the REPL. Optional: a host assembled without the
   * service (the protocol suites) simply has no defaults on stateless reads.
   */
  readonly sessionDefaults?: SessionDefaultsSeam;
  /**
   * Where settled executions are recorded (ticket 09 §7).
   * The gateway is the recorder because only it knows duration, SQLSTATE,
   * rowCount and truncation at settlement time. Absent means "no history",
   * which is what a host without the service degrades to.
   */
  readonly history?: HistorySink | undefined;
  /** Optional driver loader override for the pools. */
  readonly cursorLoader?: CursorLoader;
  /** Clock and id generator, injectable for tests. */
  readonly now?: () => number;
  /** How long an idle cursor holds its portal; defaults to ticket 08's 60s. */
  readonly cursorIdleTtlMs?: number;
  /** How many bytes of truncated-cell full values one execution may retain. */
  readonly retentionByteLimit?: number;
  /** How many bytes all retained executions may keep together. */
  readonly totalRetentionByteLimit?: number;
  /** Largest cell that stays inline on the wire. */
  readonly cellByteLimit?: number;
}

/** One successful or refused service answer. */
export type ServiceAnswer<Body> = { readonly ok: true; readonly body: Body } | { readonly ok: false; readonly body: DomainErrorResponse };

/**
 * One execute answer.
 *
 * The failure variant is wider than the plain domain envelope: a simple
 * multi-statement run that stopped mid-batch still carries the results of the
 * statements that completed (ticket 11's "前序结果照常返回").
 */
export type ExecuteAnswer =
  | { readonly ok: true; readonly body: ExecuteResponse }
  | { readonly ok: false; readonly body: ExecuteFailure | DomainErrorResponse };

/** What the routes need from the engine. */
export interface ExecutionService {
  execute(request: ExecuteRequest): Promise<ExecuteAnswer>;
  /** Read the next page of one retained server-side cursor. */
  fetch(request: CursorPageRequest): Promise<ServiceAnswer<CursorPageResponse>>;
  cell(request: CellRequest): Promise<ServiceAnswer<CellResponse>>;
  /** Ask the server to cancel one running execution; best effort. */
  cancel(request: CancelRequest): Promise<CancelResponse>;
  /** Drop one execution's cursor and retained values; idempotent. */
  release(request: ReleaseRequest): Promise<ReleaseResponse>;
  /** Whether this id is currently registered (running or retained). */
  executionExists(executionId: string): boolean;
  /**
   * Settle every cursor held by one SQL session, without closing the session.
   *
   * The session registry's pre-close hook calls this before it rolls a session
   * back, so a cursor's gateway-owned transaction is never settled behind the
   * engine's back (ticket 08's addendum).
   */
  releaseSession(sqlSessionId: string): Promise<void>;
  /** Release everything pinned to one entry (entry/instance delete cascade). */
  releaseEntry(entryId: string): Promise<{ readonly executions: number; readonly sqlSessions: number }>;
  close(): Promise<void>;
}

/** Who opened the transaction a cursor's portal lives in. */
type CursorOwnership = "gateway" | "user";

/** One portal that outlives the request that opened it. */
interface CursorRecord {
  readonly handle: CursorFace;
  readonly client: PoolClientFace;
  readonly lease: PoolLease;
  readonly session: SqlSessionRecord | undefined;
  readonly ownership: CursorOwnership;
  readonly stateless: boolean;
  readonly rowLimit: number;
  /** The cell size the execution asked for, so every page truncates alike. */
  readonly cellByteLimit: number;
  readonly columns: readonly ColumnDescriptor[];
  /** Restores a per-execution budget in the reader's own transaction. */
  readonly restoreBudgets: (() => Promise<void>) | undefined;
  lastReadAt: number;
  timer: ReturnType<typeof setTimeout> | undefined;
}

/** One execution, from registration to release. */
interface ExecutionRecord {
  readonly executionId: string;
  readonly entryId: string;
  readonly lease: PoolLease;
  readonly source: ExecutionSource;
  state: "running" | "retained" | "released";
  cancelRequested: boolean;
  releaseRequested: boolean;
  results: readonly ResultSet[];
  /** Full values of truncated cells, keyed `result:row:column`. */
  readonly fullCells: Map<string, unknown>;
  retainedBytes: number;
  cursor: CursorRecord | undefined;
  client: PoolClientFace | undefined;
  session: SqlSessionRecord | undefined;
  /** Serialises fetch/expiry/release against one another. */
  lock: Promise<void>;
  readonly createdAt: number;
  lastUsedAt: number;
}

/** What one protocol branch produced. */
interface RunOutcome {
  readonly results: ResultSet[];
  readonly hasMore: boolean;
  /** Set when the simple fallback stopped mid-batch; results stay populated. */
  readonly failure?: unknown;
  /**
   * The submission was known to contain more than one command.
   *
   * Only the Parse refusal (42601) establishes this. It matters for history: a
   * batch that failed before answering anything ran zero statements, and "zero"
   * is a different fact from "a single statement" (which the panel reads as
   * one). Without the flag the record could not tell them apart.
   */
  readonly multiStatement?: boolean;
  /** The portal to retain when `hasMore` is true. */
  readonly cursor?: Omit<CursorRecord, "lastReadAt" | "timer">;
}

/** The property that carries {@link RunOutcome.multiStatement} through a throw. */
const MULTI_STATEMENT = "multiStatement";

/** Whether a thrown failure came from a submission already known to be a batch. */
function wasMultiStatement(error: unknown): boolean {
  return typeof error === "object" && error !== null && (error as Record<string, unknown>)[MULTI_STATEMENT] === true;
}

/** How long the cursor close may block before the engine gives up on it. */
const CURSOR_CLOSE_TIMEOUT_MS = 250;

/**
 * Leading transaction-control keywords.
 *
 * A conservative text scan, not SQL parsing: it answers "may this statement
 * open or end a transaction?" only for the first keyword, which is the one
 * shape a reader types to take control. It exists because the gateway wraps an
 * idle-session execution in its own transaction for the cursor's portal; a
 * reader's `BEGIN` executed inside that wrapper would be ended by the wrapper's
 * own COMMIT. The gateway still never counts statements (ticket 11's rule):
 * multi-statement detection remains the server's Parse.
 */
const TRANSACTION_CONTROL = /^(?:begin|start\s+transaction|commit|end|rollback|abort|savepoint|release)\b/iu;

/**
 * Drop leading SQL comments so the keyword scan sees the statement.
 *
 * Readers do write `-- open a transaction` above `BEGIN`, and the Parse
 * pipeline treats comments as whitespace. Only leading comments matter here:
 * a keyword inside a comment is not the statement's first word. Unterminated
 * comments consume the rest of the text, which makes the scan answer false and
 * leaves the statement on the ordinary (wrapped) path, where the server decides.
 * Nested block comments are legal in PostgreSQL and are counted here too.
 */
function stripLeadingComments(sql: string): string {
  let rest = sql.trimStart();
  for (;;) {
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

/** Whether the statement starts with a transaction-control keyword. */
export function isTransactionControl(sql: string): boolean {
  return TRANSACTION_CONTROL.test(stripLeadingComments(sql));
}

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
 * converted by its own column's type name. Oversized cells become `$trunc`
 * envelopes and are reported to the sink so the caller can retain the full
 * value for `POST cell`.
 * @param result - the driver result (fields, command, rowCount).
 * @param rows - the page of raw rows.
 * @param rowLimit - the page size the caller asked for.
 * @param forceTruncated - whether the caller already knows more rows exist.
 * @param names - OID → type-name table.
 * @param sink - truncation limit and the retention callback.
 * @returns the wire result set.
 */
export function toResultSet(
  result: DriverResultFace,
  rows: readonly unknown[],
  rowLimit: number,
  forceTruncated: boolean,
  names: ReadonlyMap<number, string> = createTypeNames(),
  sink?: TruncationSink,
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
  const rowsCut = forceTruncated || rows.length > page.length;
  const wireRows: Row[] = page.map((row, rowIndex) => {
    const values = Array.isArray(row) ? row : [row];
    return values.map((value, columnIndex) => {
      const serialized = serializeCell(value, columns[columnIndex]?.typeName ?? "");
      if (sink === undefined) return serialized;
      const truncation = truncateCell(serialized, columns[columnIndex]?.typeName ?? "", sink.cellByteLimit, sink.headChars);
      if (truncation === undefined) return serialized;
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
    ...(rowsCut || (sink?.truncatedCells ?? 0) > 0 ? { truncated: { rows: rowsCut, cells: sink?.truncatedCells ?? 0 } } : {}),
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

/** Normalise a simple-protocol answer into a result array. */
function resultList(raw: unknown): DriverResultFace[] {
  if (raw === undefined || raw === null) return [];
  return Array.isArray(raw) ? (raw as DriverResultFace[]) : [raw as DriverResultFace];
}

/** The Query constructor of a driver client, when the driver exposes one. */
function queryConstructorOf(client: PoolClientFace): SimpleQueryConstructorFace | undefined {
  const own = (client as { Query?: unknown }).Query;
  if (typeof own === "function") return own as SimpleQueryConstructorFace;
  const ctor = (client as { constructor?: { Query?: unknown } }).constructor;
  const inherited = ctor?.Query;
  return typeof inherited === "function" ? (inherited as SimpleQueryConstructorFace) : undefined;
}

/** Whether a cell value is a `$trunc` envelope (the host put the full value elsewhere). */
export function isTruncationEnvelope(value: unknown): boolean {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  return typeof (value as Record<string, unknown>)["$trunc"] === "object" && (value as Record<string, unknown>)["$trunc"] !== null;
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
  const openSession = deps.openSession ?? ((lease: PoolLease, dshSessionId: string) => sessions.ensure(lease, dshSessionId));
  const cursorLoader = deps.cursorLoader ?? loadCursorModule;
  const cursorIdleTtlMs = deps.cursorIdleTtlMs ?? DEFAULT_CURSOR_IDLE_TTL_MS;
  const retentionByteLimit = deps.retentionByteLimit ?? DEFAULT_RETENTION_BYTE_LIMIT;
  const totalRetentionByteLimit = deps.totalRetentionByteLimit ?? DEFAULT_TOTAL_RETENTION_BYTE_LIMIT;
  const defaultCellByteLimit = deps.cellByteLimit ?? DEFAULT_CELL_BYTE_LIMIT;
  const executions = new Map<string, ExecutionRecord>();
  const releasedIds = new Set<string>();
  const cursorIdsBySession = new Map<string, Set<string>>();
  /**
   * Bytes of full cell values held across every execution.
   *
   * The per-execution limit is a ceiling per record; without this sum, 32
   * records could still hold 32 × 8 MiB. Keeping one number is what makes the
   * total a budget instead of a hope.
   */
  let totalRetainedBytes = 0;

  const rememberReleased = (executionId: string): void => {
    releasedIds.add(executionId);
    while (releasedIds.size > RETAINED_RELEASED_IDS) {
      const oldest = releasedIds.values().next().value;
      if (oldest === undefined) break;
      releasedIds.delete(oldest);
    }
  };

  const leaseFor = async (entryId: string): Promise<PoolLease | DomainErrorResponse> => {
    const entry = await deps.entryRecord(entryId);
    if (entry === undefined) return gatewayError("entry-not-found", `no entry ${entryId}`);
    const target = await deps.connectionTarget(entryId);
    if ("ok" in target) return target;
    return { entryId, target, readOnly: entry.readOnly };
  };

  /**
   * The fail-closed envelope for a stateless defaults failure (ticket 09).
   *
   * The pinned path answers `sql-session-degraded` from the session service's
   * flag; a stateless read has no session to mark, so the refusal travels with
   * the one setting that could not be applied.
   * @param entryId - the entry the read was for.
   * @param outcome - what the applier reported.
   * @returns the gateway error the reader sees instead of rows.
   */
  const defaultsFailure = (entryId: string, failed: FailedGucWire | undefined, message?: string): DomainErrorResponse =>
    gatewayError("defaults-apply-failed", failed?.message ?? message ?? "the saved session defaults could not be applied", {
      entryId,
      guc: failed?.name ?? "session-config",
      ...(failed?.sqlState === undefined ? {} : { sqlState: failed.sqlState }),
    });

  /** Drop one execution's retained full values and give the bytes back. */
  const clearRetained = (record: ExecutionRecord): void => {
    totalRetainedBytes = Math.max(0, totalRetainedBytes - record.retainedBytes);
    record.retainedBytes = 0;
    record.fullCells.clear();
  };

  /**
   * Make room for one more retained value by dropping the oldest executions'
   * values.
   *
   * Oldest-first is the same discipline the retained-execution eviction uses:
   * the execution the reader is looking at now keeps its full values, while
   * executions they moved past answer `cell-not-retained` — their rows are
   * still on screen and only the "load full value" action degrades.
   * @param current - the execution the value belongs to; never evicted itself.
   * @param needed - bytes the caller is about to retain.
   */
  const evictRetainedValues = (current: ExecutionRecord, needed: number): void => {
    const candidates = [...executions.values()]
      .filter(record => record !== current && record.state !== "running" && record.retainedBytes > 0)
      .sort((left, right) => left.createdAt - right.createdAt);
    for (const record of candidates) {
      if (totalRetainedBytes + needed <= totalRetentionByteLimit) return;
      clearRetained(record);
    }
  };

  /**
   * A truncation sink whose retention budget belongs to one execution, and
   * whose over-budget answer is "evict the oldest record's values, not fail".
   *
   * `retainValues` is false for cursor pages after the first: those rows are
   * not kept on the gateway (D6), so `POST cell` cannot address them. Retaining
   * them would key full values by a page-relative row index and silently
   * overwrite the first page's value at the same index.
   */
  const sinkFor = (record: ExecutionRecord, resultIndex: number, cellByteLimit: number, retainValues = true): TruncationSink => ({
    cellByteLimit,
    truncatedCells: 0,
    retain: (row, column, value, retainBytes) => {
      if (!retainValues) return;
      if (record.retainedBytes + retainBytes > retentionByteLimit) return;
      if (totalRetainedBytes + retainBytes > totalRetentionByteLimit) evictRetainedValues(record, retainBytes);
      // A single value larger than the whole budget is not retained rather
      // than evicting every other execution for it.
      if (totalRetainedBytes + retainBytes > totalRetentionByteLimit) return;
      record.fullCells.set(`${String(resultIndex)}:${String(row)}:${String(column)}`, value);
      record.retainedBytes += retainBytes;
      totalRetainedBytes += retainBytes;
    },
  });

  /** Read one page off a cursor and serialise it. */
  const nextPage = async (
    cursor: CursorFace,
    rowLimit: number,
    record: ExecutionRecord,
    resultIndex: number,
    cellByteLimit: number,
    retainValues = true,
  ): Promise<{ set: ResultSet; hasMore: boolean; truncatedCells: number }> => {
    const page = await readPage(cursor, rowLimit);
    const hasMore = cursor.state !== "done";
    const sink = sinkFor(record, resultIndex, cellByteLimit, retainValues);
    const set = toResultSet(page.result, page.rows, rowLimit, hasMore, pools.typeNames(record.entryId), sink);
    return { set, hasMore, truncatedCells: sink.truncatedCells };
  };

  /** Open a cursor and hand it to the client (which submits Parse/Bind/Describe). */
  const openCursor = async (client: PoolClientFace, request: ExecuteRequest): Promise<CursorFace> => {
    const Cursor = await cursorLoader();
    if (Cursor === undefined) throw new PoolError("driver-unavailable", "pg-cursor could not be loaded on the host");
    // `rowMode: "array"` is load-bearing: the driver's default is a record keyed
    // by column name, which silently drops the first of two same-named columns
    // and makes the wire's positional rows impossible to build.
    const cursor = new Cursor(request.sql, [...(request.params ?? [])], { rowMode: "array" });
    void client.query(cursor);
    return cursor;
  };

  /**
   * The budgets one execution explicitly asked for.
   *
   * Ticket 11 R14: when `options` names neither budget, the gateway issues no
   * SET at all and the session's own value (the pinned connection baseline, or
   * the reader's saved default) governs. Applying a built-in default here would
   * silently override a saved `statement_timeout` on every execution.
   */
  const budgetEntries = (request: ExecuteRequest): { name: "statement_timeout" | "lock_timeout"; value: string }[] => {
    const entries: { name: "statement_timeout" | "lock_timeout"; value: string }[] = [];
    if (request.options?.statementTimeoutMs !== undefined) {
      entries.push({ name: "statement_timeout", value: String(request.options.statementTimeoutMs) });
    }
    if (request.options?.lockTimeoutMs !== undefined) {
      entries.push({ name: "lock_timeout", value: String(request.options.lockTimeoutMs) });
    }
    return entries;
  };

  /** Apply the asked-for budgets inside a transaction (SET LOCAL's function form). */
  const applyBudgets = async (client: PoolClientFace, request: ExecuteRequest): Promise<void> => {
    const entries = budgetEntries(request);
    if (entries.length === 0) return;
    const parts = entries.map((entry, index) => `set_config('${entry.name}', $${String(index + 1)}, true)`);
    await client.query({ text: `SELECT ${parts.join(", ")}`, values: entries.map(entry => entry.value) });
  };

  /** Read one SHOW result's single cell (array row mode). */
  const firstCell = (result: unknown): string | undefined => {
    const rows = (result as { readonly rows?: unknown }).rows;
    if (!Array.isArray(rows) || rows.length === 0) return undefined;
    const row: unknown = rows[0];
    return Array.isArray(row) && typeof row[0] === "string" ? row[0] : undefined;
  };

  /**
   * Apply asked-for budgets at session scope for the simple fallback.
   *
   * The simple-protocol fallback runs outside any transaction (a multi-statement
   * simple query is its own implicit transaction), so `SET LOCAL` has nothing to
   * attach to. Only an explicitly requested budget moves to session scope here;
   * with none, the session's own value already governs and the fallback must
   * not read or write it. The previous values are captured for the ones that do
   * move, so the reader's own value survives the detour.
   */
  const applySessionBudgets = async (client: PoolClientFace, request: ExecuteRequest): Promise<() => Promise<void>> => {
    const entries = budgetEntries(request);
    if (entries.length === 0) return async () => undefined;
    const previous = new Map<string, string | undefined>();
    for (const entry of entries) {
      previous.set(entry.name, firstCell(await client.query({ text: `SHOW ${entry.name}`, rowMode: "array" })));
    }
    const parts = entries.map((entry, index) => `set_config('${entry.name}', $${String(index + 1)}, false)`);
    await client.query({ text: `SELECT ${parts.join(", ")}`, values: entries.map(entry => entry.value) });
    return async () => {
      for (const entry of entries) {
        const value = previous.get(entry.name);
        if (value === undefined) continue;
        await client.query({ text: `SELECT set_config('${entry.name}', $1, false)`, values: [value] }).catch(() => undefined);
      }
    };
  };

  /**
   * Apply per-execution budgets inside the reader's transaction and hand back
   * the restore.
   *
   * The contract (R14) is SHOW the old values, SET LOCAL the new ones, run, then
   * SET LOCAL the old ones. The restore is deferred while a cursor is open, so
   * every page of the same execution keeps the same budget.
   */
  const applyUserBudgets = async (client: PoolClientFace, request: ExecuteRequest): Promise<(() => Promise<void>) | undefined> => {
    const wantsStatement = request.options?.statementTimeoutMs !== undefined;
    const wantsLock = request.options?.lockTimeoutMs !== undefined;
    if (!wantsStatement && !wantsLock) return undefined;
    const entries: Array<{ name: string; value: string | undefined; next: string }> = [];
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
        if (entry.value === undefined) continue;
        // A transaction that aborted while the statement ran cannot take the
        // restore; its SET LOCAL values die with it, so skipping is correct.
        await client.query({ text: `SELECT set_config('${entry.name}', $1, true)`, values: [entry.value] }).catch(() => undefined);
      }
    };
  };

  /** Run the simple protocol, keeping what completed before a mid-batch error. */
  const runSimpleQuery = async (
    client: PoolClientFace,
    sql: string,
  ): Promise<{ ok: boolean; results: DriverResultFace[]; partial: DriverResultFace[]; error?: unknown }> => {
    const QueryClass = queryConstructorOf(client);
    if (QueryClass === undefined) {
      // Without the query class the driver answers only the success path; the
      // gateway then reports the error without prior results rather than
      // pretending they never existed.
      try {
        return { ok: true, results: resultList(await client.query({ text: sql, rowMode: "array" })), partial: [] };
      } catch (error) {
        return { ok: false, results: [], partial: [], error };
      }
    }
    const query = new QueryClass({ text: sql, rowMode: "array" });
    const finished = new Promise<unknown>((resolve, reject) => {
      query.on("end", resolve);
      query.on("error", reject);
    });
    // A Query object is handed to the client synchronously; the promise it
    // returns on the string form does not exist here.
    void client.query(query);
    try {
      const results = resultList(await finished);
      return { ok: true, results, partial: [] };
    } catch (error) {
      // `_results` keeps every Result whose CommandComplete arrived. The failing
      // statement's Result has no `command` yet, so it is filtered out — that is
      // exactly "the statements before the failure".
      const partial = resultList((query as { _results?: unknown })._results).filter(result => typeof result.command === "string");
      return { ok: false, results: [], partial, error };
    }
  };

  /** Serialise a simple-protocol result array, truncating oversized cells. */
  const simpleResults = (
    record: ExecutionRecord,
    raw: readonly DriverResultFace[],
    rowLimit: number,
    cellByteLimit: number,
  ): ResultSet[] => raw.map((result, index) => toResultSet(result, result.rows ?? [], rowLimit, false, pools.typeNames(record.entryId), sinkFor(record, index, cellByteLimit)));

  /** The cell byte limit one execution asked for. */
  const cellLimitOf = (request: ExecuteRequest): number => request.options?.cellByteLimit ?? defaultCellByteLimit;

  /**
   * Re-run a statement on the simple protocol after Parse refused it.
   *
   * The retry runs outside a transaction, so the per-execution budget moves to
   * session scope and is restored afterwards. In the gateway-owned path the
   * ROLLBACK that preceded this call already cleared the SET LOCAL values; the
   * restore below still puts the session back to the value it had.
   */
  const fallbackToSimple = async (
    client: PoolClientFace,
    request: ExecuteRequest,
    record: ExecutionRecord,
    rowLimit: number,
    notices: NoticeWire[],
  ): Promise<RunOutcome> => {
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
        multiStatement: true,
      };
    } finally {
      await restore();
    }
  };

  /**
   * Run in a transaction the gateway owns, opening a cursor and retaining it
   * when the page did not finish.
   */
  const runGatewayOwned = async (
    client: PoolClientFace,
    request: ExecuteRequest,
    rowLimit: number,
    record: ExecutionRecord,
    session: SqlSessionRecord | undefined,
    stateless: boolean,
    notices: NoticeWire[],
  ): Promise<RunOutcome> => {
    if (session !== undefined) session.gatewayTransaction = true;
    await client.query("BEGIN");
    let cursor: CursorFace | undefined;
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
            restoreBudgets: undefined,
          },
        };
      }
      await closeCursor(cursor);
      await client.query("COMMIT");
      if (session !== undefined) session.gatewayTransaction = false;
      return { results: [page.set], hasMore: false };
    } catch (error) {
      if (cursor !== undefined) await closeCursor(cursor);
      await client.query("ROLLBACK").catch(() => undefined);
      if (session !== undefined) session.gatewayTransaction = false;
      if (sqlStateOf(error) === "42601" && request.params === undefined) {
        return await fallbackToSimple(client, request, record, rowLimit, notices);
      }
      throw error;
    }
  };

  /**
   * Run one transaction-control statement on an idle session, without the
   * gateway's own transaction.
   *
   * `BEGIN` has to be the transaction; wrapping it would make the wrapper's
   * COMMIT end it. A multi-statement batch that starts with BEGIN takes the
   * same route: the extended Parse refuses it, and the simple retry runs outside
   * the wrapper so the explicit BEGIN survives the batch.
   */
  const runIdleStatement = async (
    client: PoolClientFace,
    request: ExecuteRequest,
    rowLimit: number,
    record: ExecutionRecord,
    notices: NoticeWire[],
  ): Promise<RunOutcome> => {
    let cursor: CursorFace | undefined;
    try {
      cursor = await openCursor(client, request);
      const page = await nextPage(cursor, rowLimit, record, 0, cellLimitOf(request));
      // A portal cannot outlive the implicit transaction of an unwrapped
      // execution, and transaction-control statements return no rows anyway.
      await closeCursor(cursor);
      return { results: [page.set], hasMore: false };
    } catch (error) {
      if (cursor !== undefined) await closeCursor(cursor);
      if (sqlStateOf(error) === "42601" && request.params === undefined) {
        return await fallbackToSimple(client, request, record, rowLimit, notices);
      }
      throw error;
    }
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
    record: ExecutionRecord,
    session: SqlSessionRecord,
  ): Promise<RunOutcome> => {
    const restore = await applyUserBudgets(client, request);
    let cursor: CursorFace | undefined;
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
            restoreBudgets: restore,
          },
        };
      }
      await closeCursor(cursor);
      return { results: [page.set], hasMore: false };
    } catch (error) {
      if (cursor !== undefined) await closeCursor(cursor);
      if (sqlStateOf(error) === "42601" && request.params === undefined) {
        // The Parse failure moved the user's transaction to E. Answering 25P02
        // (the state the server is now in) is the honest report; the reader
        // decides whether to ROLLBACK. The marker keeps the batch fact for
        // history: nothing in this submission executed.
        throw Object.assign(new Error("current transaction is aborted, commands ignored until end of transaction block"), {
          code: "25P02",
          severity: "ERROR",
          [MULTI_STATEMENT]: true,
        });
      }
      throw error;
    } finally {
      // A retained cursor keeps its budget until the portal closes; only an
      // execution that finished with no portal restores immediately.
      if (cursor === undefined || cursor.state === "done" || cursor.state === "error") await restore?.();
    }
  };

  /** Add one retained cursor to the record and to its session's book. */
  const retainCursor = (record: ExecutionRecord, cursor: CursorRecord): void => {
    record.cursor = cursor;
    record.client = undefined;
    if (cursor.session !== undefined) {
      const set = cursorIdsBySession.get(cursor.session.sqlSessionId) ?? new Set<string>();
      set.add(record.executionId);
      cursorIdsBySession.set(cursor.session.sqlSessionId, set);
    }
    scheduleExpiry(record);
  };

  /** Schedule the idle-TTL sweep for one cursor; unref'd so it never holds the process. */
  const scheduleExpiry = (record: ExecutionRecord): void => {
    const cursor = record.cursor;
    if (cursor === undefined) return;
    if (cursor.timer !== undefined) clearTimeout(cursor.timer);
    const elapsed = now() - cursor.lastReadAt;
    const wait = Math.max(0, cursorIdleTtlMs - elapsed);
    const timer = setTimeout(() => {
      void expireCursor(record);
    }, wait);
    timer.unref?.();
    cursor.timer = timer;
  };

  /** Run `action` with exclusive access to one record's cursor. */
  const runExclusive = async <T>(record: ExecutionRecord, action: () => Promise<T>): Promise<T> => {
    const previous = record.lock;
    let release!: () => void;
    record.lock = new Promise<void>(resolve => {
      release = resolve;
    });
    await previous;
    try {
      return await action();
    } finally {
      release();
    }
  };

  /**
   * Settle a gateway-owned transaction, but never wait longer than the close
   * budget.
   *
   * `closeCursor` is bounded because a portal close can hang. A COMMIT or
   * ROLLBACK on a socket that already died hangs the same way: pg queues the
   * query and never pulses it once the connection stopped reading. Without a
   * deadline the record lock would stay held forever and every later fetch or
   * release on that record would queue behind it.
   * @returns true when the server answered; false on error or timeout.
   */
  const settleTransaction = async (client: PoolClientFace, sql: "COMMIT" | "ROLLBACK"): Promise<boolean> => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const deadline = new Promise<false>(resolve => {
      timer = setTimeout(() => resolve(false), CURSOR_CLOSE_TIMEOUT_MS);
      timer.unref?.();
    });
    const settled = await Promise.race([client.query(sql).then(() => true).catch(() => false), deadline]);
    if (timer !== undefined) clearTimeout(timer);
    return settled;
  };

  /**
   * Close one record's portal and settle its transaction. Assumes the record
   * lock is held.
   */
  const disposeCursorLocked = async (record: ExecutionRecord, options: { readonly abort?: boolean; readonly keepResults?: boolean }): Promise<void> => {
    const cursor = record.cursor;
    if (cursor === undefined) return;
    record.cursor = undefined;
    if (cursor.timer !== undefined) clearTimeout(cursor.timer);
    if (cursor.session !== undefined) {
      const set = cursorIdsBySession.get(cursor.session.sqlSessionId);
      set?.delete(record.executionId);
      if (set !== undefined && set.size === 0) cursorIdsBySession.delete(cursor.session.sqlSessionId);
    }
    await closeCursor(cursor.handle);
    if (cursor.stateless) {
      const settled = await settleTransaction(cursor.client, options.abort === true ? "ROLLBACK" : "COMMIT");
      // A connection that cannot finish its transaction must not go back to
      // the pool believing it is clean. The defaults this read applied are
      // cleared by the pool's own per-acquire reset before the next reader.
      cursor.client.release(!settled);
    } else if (cursor.ownership === "gateway") {
      await settleTransaction(cursor.client, options.abort === true ? "ROLLBACK" : "COMMIT");
      if (cursor.session !== undefined) cursor.session.gatewayTransaction = false;
    }
    // A portal inside the reader's transaction only closes the portal; the
    // transaction is theirs and no COMMIT/ROLLBACK is issued.
    await cursor.restoreBudgets?.();
    if (options.keepResults !== true) {
      record.results = [];
      clearRetained(record);
    }
  };

  /** Close one record's portal under its lock. */
  const disposeCursor = async (record: ExecutionRecord, options: { readonly abort?: boolean; readonly keepResults?: boolean }): Promise<void> => {
    await runExclusive(record, async () => disposeCursorLocked(record, options));
  };

  /**
   * Reclaim idle stateless cursors of one entry so a new execution can get a
   * connection.
   *
   * Stateless executions (`source: "data-read"`) keep their pool connection
   * alive for the cursor until the reader fetches the rest or the idle TTL
   * fires. Four of them fill a four-connection pool even though nobody is
   * waiting on them; the gateway therefore drops the oldest ones when the pool
   * refuses an acquire. Pinned sessions are not touched: their connection is
   * the session.
   */
  const reclaimStatelessCursors = async (entryId: string): Promise<void> => {
    const targets = [...executions.values()].filter(
      record => record.state === "retained" && record.cursor?.stateless === true && record.lease.entryId === entryId,
    );
    for (const target of targets) await disposeCursor(target, { abort: true, keepResults: true });
  };

  /** Acquire a connection, reclaiming idle stateless cursors once on exhaustion. */
  const acquireWithRecovery = async <T>(entryId: string, attempt: () => Promise<T>): Promise<T> => {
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

  /** The idle-TTL sweep: close the portal only if it really stayed idle. */
  const expireCursor = async (record: ExecutionRecord): Promise<void> => {
    await runExclusive(record, async () => {
      const cursor = record.cursor;
      if (cursor === undefined) return;
      if (now() - cursor.lastReadAt < cursorIdleTtlMs) {
        scheduleExpiry(record);
        return;
      }
      await disposeCursorLocked(record, { keepResults: true });
    });
  };

  /** Settle every outstanding cursor on one SQL session (a new execution moves on). */
  const closeCursorsForSession = async (sqlSessionId: string): Promise<void> => {
    const ids = [...(cursorIdsBySession.get(sqlSessionId) ?? [])];
    for (const id of ids) {
      const record = executions.get(id);
      if (record !== undefined) await disposeCursor(record, { keepResults: true });
    }
  };

  /** Forget one record entirely; its id is remembered so `cell` can explain the loss. */
  const forget = async (record: ExecutionRecord, options: { readonly abort?: boolean; readonly keepResults?: boolean }): Promise<void> => {
    await disposeCursor(record, options);
    // A record without a cursor never reaches the disposal path above; its
    // retained values still have to leave the global budget with it.
    if (options.keepResults !== true) {
      record.results = [];
      clearRetained(record);
    }
    if (record.state === "running") record.releaseRequested = true;
    record.state = "released";
    executions.delete(record.executionId);
    rememberReleased(record.executionId);
  };

  /** Keep the retained set bounded; evicting closes any portal it still holds. */
  const evictIfNeeded = async (): Promise<void> => {
    while (executions.size > RETAINED_EXECUTIONS) {
      const oldest = [...executions.values()].find(record => record.state !== "running");
      if (oldest === undefined) return;
      await forget(oldest, { abort: true });
    }
  };

  /** Register one running execution so `cancel` can find it. */
  const registerRunning = (request: ExecuteRequest, lease: PoolLease, client: PoolClientFace, session: SqlSessionRecord | undefined): ExecutionRecord => {
    const record: ExecutionRecord = {
      executionId: request.executionId,
      entryId: request.entryId,
      lease,
      source: request.source,
      state: "running",
      cancelRequested: false,
      releaseRequested: false,
      results: [],
      fullCells: new Map(),
      retainedBytes: 0,
      cursor: undefined,
      client,
      session,
      lock: Promise.resolve(),
      createdAt: now(),
      lastUsedAt: now(),
    };
    executions.set(record.executionId, record);
    return record;
  };

  /** The reader-facing transaction wire; a gateway-held cursor transaction reads as idle. */
  const sessionWire = (session: SqlSessionRecord): SqlSessionWire => {
    const actual = sessions.transactionStatus(session);
    const status: TransactionStatus = actual === "T" && session.gatewayTransaction ? "I" : actual;
    return { sqlSessionId: session.sqlSessionId, transaction: { status } };
  };

  /** Mark a 57014 as a reader cancel when the ledger says so. */
  const markCanceled = (error: unknown, record: ExecutionRecord): DomainErrorResponse => {
    const envelope = toDomainError(error);
    if (record.cancelRequested && envelope.error.kind === "pg" && envelope.error.sqlState === "57014") {
      return { ok: false, error: { ...envelope.error, canceled: true } };
    }
    return envelope;
  };

  /**
   * Record one settlement, best effort.
   *
   * Only executions that reached a terminal state are recorded: a request
   * refused before it ran (read-only guard, degraded session, missing entry)
   * has no duration, no SQLSTATE and no row count — the facts this record is
   * made of — so it leaves no history entry.
   *
   * The facts are derived from what the client will see: the result sets that
   * were returned, the server's own error fields, and the parameterised flag
   * (an empty parameter array still leaves the text runnable on its own).
   * @returns the stored item id, or undefined when nothing was stored.
   */
  const settleHistory = async (
    request: ExecuteRequest,
    startedAt: number,
    outcome: {
      readonly status: "ok" | "error" | "canceled";
      readonly error?: DomainErrorResponse["error"];
      readonly results: readonly ResultSet[];
      readonly durationMs: number;
      /** The submission was known to hold several commands (see {@link RunOutcome}). */
      readonly multiStatement?: boolean;
    },
  ): Promise<string | undefined> => {
    if (deps.history === undefined) return undefined;
    const rowCounts = outcome.results.map(result => result.rowCount).filter((count): count is number => typeof count === "number");
    const sqlState = outcome.error?.kind === "pg" ? outcome.error.sqlState : undefined;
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
        ...(outcome.multiStatement === true ? { statementCount: outcome.results.length } : {}),
        ...(rowCounts.length === 0 ? {} : { rowCount: rowCounts.reduce((sum, count) => sum + count, 0) }),
        ...(outcome.results.some(result => result.truncated !== undefined) ? { resultTruncated: true } : {}),
        ...((request.params?.length ?? 0) > 0 ? { parameterized: true } : {}),
        ...(sqlState === undefined ? {} : { sqlState }),
        ...(outcome.error === undefined ? {} : { errorMessage: outcome.error.message }),
      });
    } catch {
      // The writer is expected to swallow its own failures; this guard covers a
      // direct caller that does not. Losing recall never fails an execution.
      return undefined;
    }
  };

  return {
    executionExists(executionId) {
      const record = executions.get(executionId);
      return record !== undefined && record.state !== "released";
    },

    async execute(request) {
      const lease = await leaseFor(request.entryId);
      if ("ok" in lease) return { ok: false, body: lease };

      // The read-only guard runs before any connection is acquired: a refused
      // statement must never reach the database (ticket 11's narrow guard).
      // It scans every source, including `data-read`: the gateway cannot tell a
      // generated read from a client that declared one, and skipping the scan
      // there would hand a read-only entry an unscanned SQL face.
      if (lease.readOnly) {
        const refused = readOnlyGuard(request.sql);
        if (refused !== undefined) {
          return { ok: false, body: gatewayError("read-only-guard", refused.message, { form: refused.form }) };
        }
      }

      const rowLimit = request.options?.rowLimit ?? DEFAULT_ROW_LIMIT;
      const startedAt = now();
      let client: PoolClientFace;
      let sqlSession: SqlSessionRecord | undefined;

      if (request.source === "data-read") {
        // Stateless: one connection out of the pool for this execution. A
        // cursor keeps it checked out until the portal finishes or is released.
        try {
          client = await acquireWithRecovery(lease.entryId, () => pools.acquire(lease));
        } catch (error) {
          if (error instanceof PoolError) return { ok: false, body: gatewayError(error.code, error.message) };
          return { ok: false, body: toDomainError(error) };
        }
        // The grid must read with the same role and search_path as the REPL
        // (ticket 11 rev3). The service resolves and applies through the one
        // applier; the engine only decides that this connection needs it.
        try {
          const defaults = await deps.sessionDefaults?.resolve(request.entryId);
          if (defaults !== undefined && Object.keys(defaults).length > 0) {
            const outcome = await deps.sessionDefaults?.apply(client, defaults);
            if (outcome?.failedGuc !== undefined) {
              // Discard rather than pool: a connection half-configured with
              // another role must never be handed to the next reader.
              client.release(true);
              return { ok: false, body: defaultsFailure(request.entryId, outcome.failedGuc) };
            }
          }
        } catch (error) {
          client.release(true);
          return { ok: false, body: defaultsFailure(request.entryId, undefined, error instanceof Error ? error.message : String(error)) };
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
          sqlSession = explicit ?? (await acquireWithRecovery(lease.entryId, () => openSession(lease, request.sessionId)));
        } catch (error) {
          if (error instanceof PoolError) return { ok: false, body: gatewayError(error.code, error.message) };
          return { ok: false, body: toDomainError(error) };
        }
        // Fail-closed: a session whose saved defaults did not apply must not run
        // the reader's SQL under the wrong role or budget (ticket 09).
        if (sqlSession.degraded !== undefined) {
          const failed = sqlSession.degraded.failedGuc;
          return {
            ok: false,
            body: gatewayError(
              "sql-session-degraded",
              `SQL session ${sqlSession.sqlSessionId} is blocked: the saved default ${failed.name} could not be applied (${failed.message}). ` +
                "Fix or clear that default in the session panel, then reopen the session.",
              { failedGuc: failed.name, ...(failed.sqlState === undefined ? {} : { sqlState: failed.sqlState }) },
            ),
          };
        }
        // The reader moved on: a portal from a previous execution cannot keep
        // the session inside the gateway's own transaction.
        await closeCursorsForSession(sqlSession.sqlSessionId);
        sessions.touch(sqlSession);
        client = sqlSession.client;
        sqlSession.busy = true;
      }

      // The route refuses a duplicate id with a protocol error; a direct caller
      // may still reuse one, and the old record's portal must not be orphaned.
      const previous = executions.get(request.executionId);
      if (previous !== undefined) await forget(previous, { abort: true });

      const record = registerRunning(request, lease, client, sqlSession);
      const { notices, stop } = collectNotices(client);
      let keepClient = false;
      try {
        const before: TransactionStatus = sqlSession === undefined ? "I" : sessions.transactionStatus(sqlSession);
        const inUserTransaction = sqlSession !== undefined && before !== "I";
        const control = sqlSession !== undefined && !inUserTransaction && isTransactionControl(request.sql);
        const outcome = inUserTransaction
          ? await runInUserTransaction(client, request, rowLimit, record, sqlSession as SqlSessionRecord)
          : control
            ? await runIdleStatement(client, request, rowLimit, record, notices)
            : await runGatewayOwned(client, request, rowLimit, record, sqlSession, request.source === "data-read", notices);
        record.state = "retained";
        record.results = outcome.results;
        record.client = undefined;
        record.lastUsedAt = now();
        if (outcome.cursor !== undefined) {
          retainCursor(record, { ...outcome.cursor, lastReadAt: now(), timer: undefined });
          keepClient = true;
        }
        const durationMs = Math.max(0, now() - startedAt);
        if (outcome.failure !== undefined) {
          const envelope = markCanceled(outcome.failure, record);
          const historyId = await settleHistory(request, startedAt, {
            status: envelope.error.kind === "pg" && envelope.error.canceled === true ? "canceled" : "error",
            error: envelope.error,
            results: outcome.results,
            durationMs,
            ...(outcome.multiStatement === true ? { multiStatement: true } : {}),
          });
          const failure: ExecuteFailure = {
            ok: false,
            error: envelope.error,
            executionId: request.executionId,
            ...(historyId === undefined ? {} : { historyId }),
            ...(outcome.results.length === 0 ? {} : { results: outcome.results }),
            ...(sqlSession === undefined ? {} : { session: sessionWire(sqlSession) }),
            ...(notices.length === 0 ? {} : { notices }),
            durationMs,
          };
          if (record.releaseRequested) await forget(record, { keepResults: false });
          else await evictIfNeeded();
          return { ok: false, body: failure };
        }
        const historyId = await settleHistory(request, startedAt, {
          status: "ok",
          results: outcome.results,
          durationMs,
          ...(outcome.multiStatement === true ? { multiStatement: true } : {}),
        });
        const body: ExecuteResponse = {
          ok: true,
          executionId: request.executionId,
          results: outcome.results,
          ...(outcome.hasMore ? { cursor: { hasMore: true } } : {}),
          ...(sqlSession === undefined ? {} : { session: sessionWire(sqlSession) }),
          ...(notices.length === 0 ? {} : { notices }),
          durationMs,
          ...(historyId === undefined ? {} : { historyId }),
        };
        if (record.releaseRequested) await forget(record, { keepResults: false });
        else await evictIfNeeded();
        return { ok: true, body };
      } catch (error) {
        record.state = "retained";
        record.results = [];
        record.client = undefined;
        record.lastUsedAt = now();
        if (record.releaseRequested) await forget(record, { keepResults: false });
        else await evictIfNeeded();
        const durationMs = Math.max(0, now() - startedAt);
        if (error instanceof PoolError) {
          return { ok: false, body: gatewayError(error.code, error.message) };
        }
        const envelope = sqlStateOf(error) === "57014" ? markCanceled(error, record) : toDomainError(error);
        const historyId = await settleHistory(request, startedAt, {
          status: envelope.error.kind === "pg" && envelope.error.canceled === true ? "canceled" : "error",
          error: envelope.error,
          results: [],
          durationMs,
          ...(wasMultiStatement(error) ? { multiStatement: true } : {}),
        });
        const failure: ExecuteFailure = {
          ok: false,
          error: envelope.error,
          executionId: request.executionId,
          ...(historyId === undefined ? {} : { historyId }),
          ...(sqlSession === undefined ? {} : { session: sessionWire(sqlSession) }),
          ...(notices.length === 0 ? {} : { notices }),
          durationMs,
        };
        return { ok: false, body: failure };
      } finally {
        stop();
        if (sqlSession !== undefined) {
          sqlSession.busy = false;
          sessions.touch(sqlSession);
        }
        if (request.source === "data-read" && !keepClient) client.release();
      }
    },

    async fetch(request) {
      const record = executions.get(request.executionId);
      if (record === undefined) {
        return { ok: false, body: gatewayError("execution-not-found", `no execution ${request.executionId}`) };
      }
      const cursor = record.cursor;
      if (cursor === undefined) {
        return { ok: false, body: gatewayError("cursor-released", `execution ${request.executionId} has no open cursor`) };
      }
      if (now() - cursor.lastReadAt >= cursorIdleTtlMs) {
        await disposeCursor(record, { keepResults: true });
        return { ok: false, body: gatewayError("cursor-released", `the cursor for ${request.executionId} expired after ${String(cursorIdleTtlMs)}ms idle`) };
      }
      return await runExclusive(record, async () => {
        const active = record.cursor;
        if (active === undefined) {
          return { ok: false as const, body: gatewayError("cursor-released", `execution ${request.executionId} has no open cursor`) };
        }
        try {
          const page = await nextPage(active.handle, active.rowLimit, record, 0, active.cellByteLimit, false);
          active.lastReadAt = now();
          if (!page.hasMore) {
            await disposeCursorLocked(record, { keepResults: true });
          } else {
            scheduleExpiry(record);
          }
          const body: CursorPageResponse = {
            ok: true,
            rows: page.set.rows,
            columns: page.set.columns,
            hasMore: page.hasMore,
            ...(page.set.truncated === undefined ? {} : { truncated: page.set.truncated }),
          };
          return { ok: true as const, body };
        } catch (error) {
          await disposeCursorLocked(record, { abort: true, keepResults: true });
          return { ok: false as const, body: markCanceled(error, record) };
        }
      });
    },

    async cell(request) {
      const record = executions.get(request.executionId);
      if (record === undefined) {
        if (releasedIds.has(request.executionId)) {
          return {
            ok: false,
            body: gatewayError("cell-not-retained", `execution ${request.executionId} was released`, { reason: "execution-released" }),
          };
        }
        return { ok: false, body: gatewayError("execution-not-found", `no execution ${request.executionId}`) };
      }
      const resultIndex = request.result ?? 0;
      const set = record.results[resultIndex];
      const row = set?.rows[request.row];
      if (row === undefined) {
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
              reason: "beyond-retention-budget",
            }),
          };
        }
        return { ok: true, body: { ok: true, value: record.fullCells.get(key) } };
      }
      return { ok: true, body: { ok: true, value } };
    },

    async cancel(request) {
      const record = executions.get(request.executionId);
      if (record === undefined || record.state !== "running" || record.client === undefined) {
        return { ok: true, accepted: false };
      }
      const accepted = await pools.cancel(record.lease, record.client);
      if (accepted) record.cancelRequested = true;
      return { ok: true, accepted };
    },

    async release(request) {
      const record = executions.get(request.executionId);
      if (record === undefined) return { ok: true, alreadyReleased: true };
      if (record.state === "running") {
        // The execution is still on the wire; release it as soon as it settles.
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
      const records = [...executions.values()].filter(record => record.entryId === entryId);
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
    },
  };
}
