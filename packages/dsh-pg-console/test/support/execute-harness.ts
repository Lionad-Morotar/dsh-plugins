/**
 * A scripted driver for the execution suites.
 *
 * The engine's subject is the protocol choice and the lifecycle, not
 * PostgreSQL, so the harness replaces four things: the cursor (answers on
 * `read` the way pg-cursor does, and can be told to stay pending so a cancel
 * can race it), the client (moves `_txStatus` on BEGIN/COMMIT/ROLLBACK and
 * records every statement it was asked to run), the pool (hands out that one
 * client and records acquires/releases/cancels), and the clock (so idle TTL is
 * deterministic).
 * Everything above them — the session registry, the protocol branches, the
 * serialisation — is the real code.
 *
 * This file is not a suite: `vitest.config.ts` includes only `test/**\/*.test.*`.
 */
import type { CursorPageRequest, ExecuteRequest, GucMap } from "../../src/shared.ts";
import type { HistorySettlement } from "../../src/host/history.ts";
import { createExecutionService, type CursorFace, type DriverResultFace } from "../../src/host/execute.ts";
import { createTypeNames } from "../../src/host/serialize.ts";
import { PoolError, type PoolClientFace, type PoolRegistry } from "../../src/host/pool.ts";
import { createSqlSessionRegistry } from "../../src/host/session.ts";
import { applySessionDefaults, resolveDefaults } from "../../src/host/guc.ts";
import type { SessionConfigRecord } from "../../src/host/storage.ts";

/** One scripted answer for the extended protocol, or "stay pending". */
export type ExtendedAnswer =
  | { readonly rows: readonly unknown[]; readonly fields: readonly unknown[]; readonly command?: string }
  | Error
  | "pending";

/** One scripted answer for the simple protocol. */
export type SimpleAnswer = readonly DriverResultFace[] | Error;

export interface FakeScript {
  extended?: (sql: string) => ExtendedAnswer;
  simple?: (sql: string) => SimpleAnswer;
  /** What a simple-protocol failure had already produced before it failed. */
  partial?: (sql: string) => readonly DriverResultFace[];
}

/** What the engine sent to the driver, in order. */
export type Sent =
  | { readonly kind: "cursor"; readonly sql: string; readonly values: readonly unknown[]; readonly rowMode?: string }
  | { readonly kind: "text"; readonly sql: string; readonly rowMode?: string; readonly values?: readonly unknown[] };

/** A cursor read the test can settle by hand. */
interface PendingRead {
  readonly cursor: { state: string };
  readonly callback: (error: Error | null, page?: readonly unknown[], result?: DriverResultFace) => void;
  readonly rows: number;
  readonly answer: Extract<ExtendedAnswer, { rows: readonly unknown[] }>;
}

/**
 * A fake cursor class.
 *
 * `state` follows pg-cursor's vocabulary: `done` once the portal completed,
 * `idle` while suspended, `error` after a Parse refusal. `"pending"` script
 * answers keep the callback until the test settles it, which is how the cancel
 * suite makes a statement outlive the request that started it.
 */
export function makeCursorClass(script: FakeScript, sent: Sent[], pending: PendingRead[]) {
  return class FakeCursor implements CursorFace {
    state = "initialized";
    private offset = 0;
    constructor(
      readonly text: string,
      readonly values: readonly unknown[] = [],
      readonly config: Readonly<Record<string, unknown>> = {},
    ) {}

    read(rows: number, callback: (error: Error | null, page?: readonly unknown[], result?: DriverResultFace) => void): void {
      sent.push({ kind: "cursor", sql: this.text, values: this.values, ...(typeof this.config.rowMode === "string" ? { rowMode: this.config.rowMode } : {}) });
      const answer = script.extended?.(this.text) ?? { rows: [], fields: [] };
      if (answer === "pending") {
        pending.push({ cursor: this, callback, rows, answer: { rows: [], fields: [] } });
        return;
      }
      if (answer instanceof Error) {
        this.state = "error";
        callback(answer);
        return;
      }
      const page = answer.rows.slice(this.offset, this.offset + rows);
      this.offset += page.length;
      this.state = this.offset < answer.rows.length ? "idle" : "done";
      callback(null, page, {
        command: answer.command ?? "SELECT",
        rowCount: answer.rows.length,
        fields: answer.fields as DriverResultFace["fields"],
      });
    }

    close(callback?: (error?: Error) => void): void {
      this.state = "done";
      callback?.();
    }
  };
}

/** A client whose transaction indicator moves the way a server's would. */
export interface FakeClient extends PoolClientFace {
  _txStatus?: string;
  /** The query constructor the engine reads off a real pg Client. */
  readonly Query?: unknown;
}

/** What the fake pool did, for assertions about lifecycle. */
export interface PoolTrace {
  acquires: number;
  poolReleases: number;
  cancels: number;
  clientReleases: number;
  /** Releases that asked the pool to destroy the connection. */
  clientDestroys: number;
}

/**
 * Build the fake connection.
 * @param options - script, record and backend pid.
 * @returns the client.
 */
export function makeFakeClient(options: {
  readonly script: FakeScript;
  readonly sent: Sent[];
  readonly trace: PoolTrace;
  readonly pid?: number;
  /** Make COMMIT/ROLLBACK never settle, the way a dead socket leaves pg. */
  readonly hangSettle?: boolean;
  /** Connections currently checked out of the fake pool. */
  readonly held?: { count: number };
  /** Make one `set_config` throw, the way a rejected value does. */
  readonly failSetting?: (name: string, value: string) => Error | undefined;
}): FakeClient {
  const { script, sent } = options;

  /**
   * The simple-protocol query object the engine constructs (pg.Query).
   *
   * It keeps the completed Results in `_results` exactly as pg does, so the
   * engine's "results before the failure" extraction is exercised against the
   * same shape a real driver produces.
   */
  class FakeQuery {
    _results: unknown = undefined;
    private readonly listeners = new Map<string, Array<(value: unknown) => void>>();
    constructor(readonly config: { readonly text: string; readonly rowMode?: string }) {}

    on(event: string, listener: (value: never) => void): this {
      const list = this.listeners.get(event) ?? [];
      list.push(listener as (value: unknown) => void);
      this.listeners.set(event, list);
      return this;
    }

    private emit(event: string, value: unknown): void {
      for (const listener of this.listeners.get(event) ?? []) listener(value);
    }

    run(): void {
      sent.push({ kind: "text", sql: this.config.text, ...(this.config.rowMode === undefined ? {} : { rowMode: this.config.rowMode }) });
      const answer = script.simple?.(this.config.text);
      if (answer instanceof Error) {
        this._results = script.partial?.(this.config.text) ?? [];
        this.emit("error", answer);
        return;
      }
      this._results = answer ?? [{ command: "SELECT", rowCount: 0, fields: [] }];
      this.emit("end", this._results);
    }
  }

  const client: FakeClient = {
    Query: FakeQuery,
    _txStatus: "I",
    processID: options.pid ?? 4242,
    async query(config: unknown): Promise<unknown> {
      if (config instanceof FakeQuery) {
        config.run();
        return config;
      }
      if (config !== null && typeof config === "object" && "read" in config && "close" in config) {
        // A cursor handed to the client is submitted; its read() records. A
        // transaction-control statement moves the indicator the way a server
        // would when the statement reaches it.
        const cursorText = (config as { text?: unknown }).text;
        const text = typeof cursorText === "string" ? cursorText.trim().toUpperCase() : "";
        if (text === "BEGIN" || text.startsWith("START TRANSACTION")) client._txStatus = "T";
        if (text === "COMMIT" || text === "ROLLBACK" || text === "END" || text === "ABORT") client._txStatus = "I";
        return undefined;
      }
      if (typeof config === "string") {
        sent.push({ kind: "text", sql: config });
        if (options.hangSettle === true && (config === "COMMIT" || config === "ROLLBACK")) {
          return new Promise(() => undefined);
        }
        if (config === "BEGIN") client._txStatus = "T";
        if (config === "COMMIT" || config === "ROLLBACK") client._txStatus = "I";
        const answer =
          config === "BEGIN" || config === "COMMIT" || config === "ROLLBACK"
            ? [{ command: config, rowCount: null, fields: [] }]
            : script.simple?.(config);
        if (answer instanceof Error) throw answer;
        return answer ?? [{ command: "SELECT", rowCount: 0, fields: [] }];
      }
      const record = config as { readonly text?: string; readonly rowMode?: string; readonly values?: readonly unknown[] };
      if (typeof record.text === "string") {
        sent.push({
          kind: "text",
          sql: record.text,
          ...(typeof record.rowMode === "string" ? { rowMode: record.rowMode } : {}),
          ...(record.values === undefined ? {} : { values: record.values }),
        });
        // A parameterised config object is the gateway's own bookkeeping
        // (`set_config`), not a statement under test. `current_setting` is
        // answered with a plausible prior value so the defaults restore path
        // can be asserted end to end.
        if (record.values !== undefined) {
          if (record.text.startsWith("SELECT current_setting(")) {
            const name = String(record.values[0] ?? "");
            const previous =
              name === "search_path" ? `"$user", public` : name === "work_mem" ? "4MB" : name === "statement_timeout" ? "30s" : name === "lock_timeout" ? "5s" : null;
            return { command: "SELECT", rowCount: 1, rows: [[previous]], fields: [] };
          }
          if (record.text.startsWith("SELECT set_config(") && options.failSetting !== undefined) {
            const failure = options.failSetting(String(record.values[0] ?? ""), String(record.values[1] ?? ""));
            if (failure !== undefined) throw failure;
          }
          return { command: "SELECT", rowCount: 1, rows: [{}], fields: [] };
        }
        // `SHOW` answers the session's current budget, as a server would; the
        // gateway reads it before overriding so it can restore it afterwards.
        if (record.text.startsWith("SHOW ")) {
          const name = record.text.slice(5).trim();
          const value = name === "statement_timeout" ? "30s" : "5s";
          return { command: "SHOW", rowCount: 1, rows: [[value]], fields: [] };
        }
        const answer = script.simple?.(record.text);
        if (answer instanceof Error) throw answer;
        return answer ?? { command: "SELECT", rowCount: 1, rows: [{}], fields: [] };
      }
      return { command: "SELECT", rowCount: 0, fields: [] };
    },
    release(destroy?: boolean): void {
      options.trace.clientReleases += 1;
      if (destroy === true) options.trace.clientDestroys += 1;
      if (options.held !== undefined) options.held.count = Math.max(0, options.held.count - 1);
    },
    on(): unknown {
      return client;
    },
    removeListener(): unknown {
      return client;
    },
  };
  return client;
}

/** What one harness run exposes. */
export interface Harness {
  readonly service: ReturnType<typeof createExecutionService>;
  readonly client: FakeClient;
  readonly sent: Sent[];
  readonly sessions: ReturnType<typeof createSqlSessionRegistry>;
  readonly trace: PoolTrace;
  /** Settle the oldest pending cursor read with rows or an error. */
  settlePending(answer: { readonly rows?: readonly unknown[]; readonly error?: Error }): void;
  /** Advance the injectable clock. */
  advance(ms: number): void;
}

/**
 * Assemble the real engine over the scripted driver.
 * @param script - the answers.
 * @param options - entry flags, pid, clock and lifecycle budgets.
 * @returns the harness.
 */
export function harness(
  script: FakeScript,
  options: {
    readonly readOnly?: boolean;
    readonly pid?: number;
    readonly cursorIdleTtlMs?: number;
    readonly retentionByteLimit?: number;
    readonly totalRetentionByteLimit?: number;
    readonly cellByteLimit?: number;
    /** The entry's own search_path field, when it has one. */
    readonly searchPath?: string;
    /** Stored session defaults for the entry. */
    readonly sessionConfig?: SessionConfigRecord;
    /** Whether the fake pool can send a CancelRequest (false = driver lacks a key). */
    readonly cancelSends?: boolean;
    /** Make COMMIT/ROLLBACK never settle, the way a dead socket leaves pg. */
    readonly hangSettle?: boolean;
    /** Connections the fake pool may hand out at once (Infinity when omitted). */
    readonly poolLimit?: number;
    /** Make one `set_config` throw, the way a rejected value does. */
    readonly failSetting?: (name: string, value: string) => Error | undefined;
    /** Mark every opened session degraded, as a failed default application would. */
    readonly degradedFailedGuc?: { readonly name: string; readonly sqlState?: string; readonly message: string };
    /** Where settled executions are recorded; the array is the assertion surface. */
    readonly history?: HistorySettlement[];
    /** Make the history writer fail, the way a full disk would. */
    readonly historyFails?: boolean;
  } = {},
): Harness {
  const sent: Sent[] = [];
  const pendingReads: PendingRead[] = [];
  const trace: PoolTrace = { acquires: 0, poolReleases: 0, cancels: 0, clientReleases: 0, clientDestroys: 0 };
  const held = { count: 0 };
  const client = makeFakeClient({
    script,
    sent,
    trace,
    held,
    ...(options.pid === undefined ? {} : { pid: options.pid }),
    ...(options.hangSettle === undefined ? {} : { hangSettle: options.hangSettle }),
    ...(options.failSetting === undefined ? {} : { failSetting: options.failSetting }),
  });
  const clock = { value: 1_000 };
  const pools: PoolRegistry = {
    acquire: async lease => {
      trace.acquires += 1;
      if (held.count >= (options.poolLimit ?? Number.POSITIVE_INFINITY)) {
        throw new PoolError("pool-exhausted", `no connection available for ${lease.entryId}`, { entryId: lease.entryId });
      }
      held.count += 1;
      return client;
    },
    release: async () => {
      trace.poolReleases += 1;
    },
    cancel: async () => {
      if (options.cancelSends === false) return false;
      trace.cancels += 1;
      return true;
    },
    stats: () => ({ max: 4, total: 1, idle: 1, waiting: 0 }),
    typeNames: () => createTypeNames(),
    closeAll: async () => undefined,
  };
  const sessions = createSqlSessionRegistry({ pools, newId: () => "sql-1", now: () => clock.value });
  const service = createExecutionService({
    pools,
    sessions,
    deps: {
      entryRecord: async () => ({ readOnly: options.readOnly ?? false }),
      connectionTarget: async () => ({ host: "db", port: 5432, user: "u", password: "p", database: "d", ssl: "disable" }),
      cursorLoader: async () => makeCursorClass(script, sent, pendingReads),
      now: () => clock.value,
      // The stateless seam stands in for the session service: the same
      // resolution rule and the same applier, over the entry the harness fakes.
      ...(options.sessionConfig === undefined && options.searchPath === undefined
        ? {}
        : {
            sessionDefaults: {
              resolve: async () => resolveDefaults(options.searchPath, options.sessionConfig),
              apply: (client: PoolClientFace, defaults: GucMap) => applySessionDefaults(client, defaults),
            },
          }),
      openSession: async (lease, dshSessionId) => {
        const record = await sessions.ensure(lease, dshSessionId);
        if (options.degradedFailedGuc !== undefined) record.degraded = { failedGuc: options.degradedFailedGuc };
        return record;
      },
      ...(options.history === undefined
        ? {}
        : {
            history: {
              // A failing writer is a writer whose answer is "no id"; the engine
              // must still settle the execution.
              record: async (settlement: HistorySettlement) => {
                if (options.historyFails === true) throw new Error("disk full");
                options.history?.push(settlement);
                return `h-${String(options.history?.length ?? 0)}`;
              },
            },
          }),
      ...(options.cursorIdleTtlMs === undefined ? {} : { cursorIdleTtlMs: options.cursorIdleTtlMs }),
      ...(options.retentionByteLimit === undefined ? {} : { retentionByteLimit: options.retentionByteLimit }),
      ...(options.totalRetentionByteLimit === undefined ? {} : { totalRetentionByteLimit: options.totalRetentionByteLimit }),
      ...(options.cellByteLimit === undefined ? {} : { cellByteLimit: options.cellByteLimit }),
    },
  });
  return {
    service,
    client,
    sent,
    sessions,
    trace,
    settlePending(answer) {
      const next = pendingReads.shift();
      if (next === undefined) throw new Error("no pending cursor read to settle");
      if (answer.error !== undefined) {
        next.cursor.state = "error";
        next.callback(answer.error);
        return;
      }
      const rows = answer.rows ?? [];
      next.cursor.state = "done";
      next.callback(null, rows, { command: "SELECT", rowCount: rows.length, fields: [{ name: "n", dataTypeID: 23, type: { name: "int4" } }] });
    },
    advance(ms) {
      clock.value += ms;
    },
  };
}

/** One execute request with the fields these suites never vary. */
export function request(overrides: Partial<ExecuteRequest> = {}): ExecuteRequest {
  return {
    entryId: "entry-1",
    sessionId: "session-a",
    executionId: "exec-1",
    sql: "SELECT 1",
    source: "repl",
    ...overrides,
  };
}

/** One fetch request. */
export function fetchRequest(executionId = "exec-1"): CursorPageRequest {
  return { executionId };
}

/** The single int4 column most scripts answer with. */
export const intFields = [{ name: "n", dataTypeID: 23, type: { name: "int4" } }];
