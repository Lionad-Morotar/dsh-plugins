/**
 * A scripted driver for the execution suites.
 *
 * The engine's subject is the protocol choice, not PostgreSQL, so the harness
 * replaces three things: the cursor (answers on `read` the way pg-cursor does),
 * the client (moves `_txStatus` on BEGIN/COMMIT/ROLLBACK and records every
 * statement it was asked to run), and the pool (hands out that one client).
 * Everything above them — the session registry, the protocol branches, the
 * serialisation — is the real code.
 *
 * This file is not a suite: `vitest.config.ts` includes only `test/**\/*.test.*`.
 */
import type { ExecuteRequest } from "../../src/shared.ts";
import { createExecutionService, type CursorFace, type DriverResultFace } from "../../src/host/execute.ts";
import { createTypeNames } from "../../src/host/serialize.ts";
import type { PoolClientFace, PoolRegistry } from "../../src/host/pool.ts";
import { createSqlSessionRegistry } from "../../src/host/session.ts";

/** One scripted answer for the extended protocol. */
export type ExtendedAnswer = { readonly rows: readonly unknown[]; readonly fields: readonly unknown[]; readonly command?: string } | Error;

/** One scripted answer for the simple protocol. */
export type SimpleAnswer = readonly DriverResultFace[] | Error;

export interface FakeScript {
  extended?: (sql: string) => ExtendedAnswer;
  simple?: (sql: string) => SimpleAnswer;
}

/** What the engine sent to the driver, in order. */
export type Sent =
  | { readonly kind: "cursor"; readonly sql: string; readonly values: readonly unknown[]; readonly rowMode?: string }
  | { readonly kind: "text"; readonly sql: string; readonly rowMode?: string };

/**
 * A cursor that answers from the script on `read`.
 *
 * `state` follows pg-cursor's vocabulary: `done` once the portal completed,
 * `idle` while suspended, `error` after a Parse refusal.
 * @param script - the answers.
 * @param sent - the record of what was asked.
 * @returns the cursor constructor the engine loads.
 */
export function makeCursorClass(script: FakeScript, sent: Sent[]) {
  return class FakeCursor implements CursorFace {
    state = "initialized";
    constructor(
      readonly text: string,
      readonly values: readonly unknown[] = [],
      readonly config: Readonly<Record<string, unknown>> = {},
    ) {}

    read(rows: number, callback: (error: Error | null, page?: readonly unknown[], result?: DriverResultFace) => void): void {
      sent.push({ kind: "cursor", sql: this.text, values: this.values, ...(typeof this.config.rowMode === "string" ? { rowMode: this.config.rowMode } : {}) });
      const answer = script.extended?.(this.text) ?? { rows: [], fields: [] };
      if (answer instanceof Error) {
        this.state = "error";
        callback(answer);
        return;
      }
      const page = answer.rows.slice(0, rows);
      this.state = answer.rows.length > rows ? "idle" : "done";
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
}

/**
 * Build the fake connection.
 * @param options - script, record and backend pid.
 * @returns the client.
 */
export function makeFakeClient(options: { readonly script: FakeScript; readonly sent: Sent[]; readonly pid?: number }): FakeClient {
  const { script, sent } = options;
  const client: FakeClient = {
    _txStatus: "I",
    processID: options.pid ?? 4242,
    async query(config: unknown): Promise<unknown> {
      if (config !== null && typeof config === "object" && "read" in config && "close" in config) {
        // A cursor handed to the client is submitted; its read() records.
        return undefined;
      }
      if (typeof config === "string") {
        sent.push({ kind: "text", sql: config });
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
        sent.push({ kind: "text", sql: record.text, ...(typeof record.rowMode === "string" ? { rowMode: record.rowMode } : {}) });
        // A parameterised config object is the gateway's own bookkeeping
        // (`set_config`), not a statement under test.
        if (record.values !== undefined) return { command: "SELECT", rowCount: 1, rows: [{}], fields: [] };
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
    release(): void {
      // No pool to return to in these tests.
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
}

/**
 * Assemble the real engine over the scripted driver.
 * @param script - the answers.
 * @param options - entry flags and pid.
 * @returns the harness.
 */
export function harness(script: FakeScript, options: { readonly readOnly?: boolean; readonly pid?: number } = {}): Harness {
  const sent: Sent[] = [];
  const client = makeFakeClient({ script, sent, ...(options.pid === undefined ? {} : { pid: options.pid }) });
  const pools: PoolRegistry = {
    acquire: async () => client,
    release: async () => undefined,
    stats: () => ({ max: 4, total: 1, idle: 1, waiting: 0 }),
    typeNames: () => createTypeNames(),
    closeAll: async () => undefined,
  };
  const sessions = createSqlSessionRegistry({ pools, newId: () => "sql-1", now: () => 1 });
  const service = createExecutionService({
    pools,
    sessions,
    deps: {
      entryRecord: async () => ({ readOnly: options.readOnly ?? false }),
      connectionTarget: async () => ({ host: "db", port: 5432, user: "u", password: "p", database: "d", ssl: "disable" }),
      cursorLoader: async () => makeCursorClass(script, sent),
      now: () => 1,
    },
  });
  return { service, client, sent, sessions };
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

/** The single int4 column most scripts answer with. */
export const intFields = [{ name: "n", dataTypeID: 23, type: { name: "int4" } }];
