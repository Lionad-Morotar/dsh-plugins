/**
 * Fakes for the performance surface's unit suites.
 *
 * The perf service touches three seams: the registry (entry → connection
 * fields), the pool (one connection, cancel), and the session registry (a
 * pinned connection to borrow). None of them needs a server here; each fake is
 * the smallest object that answers the questions the service actually asks, so
 * a suite that reaches for something else fails loudly.
 */
import type { ConnectionTarget, GucMap } from "../../src/shared.ts";
import type { HistoryItemRecord, HistoryRecord, RegistryStore } from "../../src/host/storage.ts";
import type { PoolClientFace, PoolRegistry, PoolStats } from "../../src/host/pool.ts";
import type { RegistryService } from "../../src/host/registry.ts";
import type { SqlSessionRecord, SqlSessionRegistry } from "../../src/host/session.ts";
import type { HistoryRecorderFace } from "../../src/host/history-recorder.ts";

/** One statement a fake client was asked to run. */
export interface FakeQuery {
  readonly text: string;
  readonly values?: readonly unknown[];
  readonly rowMode?: string;
}

/** What one fake answer looks like. */
export type FakeAnswer = { readonly rows: readonly (readonly unknown[])[] } | Error | Promise<never>;

/** The fake client face plus the statements it saw. */
export interface FakeClient {
  readonly client: PoolClientFace;
  readonly queries: FakeQuery[];
  readonly released: () => boolean;
  readonly notices: (notice: { severity: string; message: string; code?: string }) => void;
}

/**
 * Build one client whose `query` dispatches on the statement text.
 * @param answer - a function from the statement to its answer.
 */
export function fakeClient(answer: (query: FakeQuery) => FakeAnswer): FakeClient {
  const queries: FakeQuery[] = [];
  let released = false;
  const listeners = new Map<string, (value: never) => void>();
  const client: PoolClientFace = {
    query: async (config: unknown) => {
      const query: FakeQuery =
        typeof config === "string"
          ? { text: config }
          : {
              text: String((config as { text?: unknown }).text ?? ""),
              ...((config as { values?: unknown }).values === undefined
                ? {}
                : { values: (config as { values?: unknown }).values as readonly unknown[] }),
              ...((config as { rowMode?: unknown }).rowMode === undefined
                ? {}
                : { rowMode: String((config as { rowMode?: unknown }).rowMode) }),
            };
      queries.push(query);
      const result = answer(query);
      if (result instanceof Error) throw result;
      return await result;
    },
    release: () => {
      released = true;
    },
    on: (event: string, listener: (value: never) => void) => {
      listeners.set(event, listener);
      return undefined;
    },
    removeListener: (event: string) => {
      listeners.delete(event);
      return undefined;
    },
  };
  return {
    client,
    queries,
    released: () => released,
    notices: notice => listeners.get("notice")?.(notice as never),
  };
}

/** A pool registry holding one entry, with per-acquire clients queued. */
export function fakePools(options: {
  readonly clients: readonly PoolClientFace[];
  readonly stats?: Partial<PoolStats>;
  readonly cancelResult?: boolean;
  readonly acquireError?: Error;
}): PoolRegistry & { readonly cancels: () => number; readonly acquires: () => number } {
  let index = 0;
  let cancels = 0;
  let acquires = 0;
  return {
    async acquire() {
      acquires += 1;
      if (options.acquireError !== undefined) throw options.acquireError;
      const client = options.clients[Math.min(index, options.clients.length - 1)];
      index += 1;
      return client as PoolClientFace;
    },
    async cancel() {
      cancels += 1;
      return options.cancelResult ?? true;
    },
    async release() {
      return undefined;
    },
    stats() {
      return { max: 4, total: 1, idle: 1, waiting: 0, ...options.stats };
    },
    typeNames() {
      return new Map();
    },
    async closeAll() {
      return undefined;
    },
    cancels: () => cancels,
    acquires: () => acquires,
  };
}

/** One stored instance/entry pair the service can resolve. */
export function fakeRegistry(options: {
  readonly entryId?: string;
  readonly readOnly?: boolean;
  readonly target?: ConnectionTarget;
} = {}): RegistryService {
  const entryId = options.entryId ?? "entry-1";
  const target: ConnectionTarget = options.target ?? {
    host: "127.0.0.1",
    port: 5432,
    user: "sandbox",
    password: "secret",
    database: "sandbox",
    ssl: "disable",
  };
  const entry = { id: entryId, instanceId: "instance-1", database: target.database, readOnly: options.readOnly ?? false };
  return {
    entryRecord: async (id: string) => (id === entryId ? entry : undefined),
    instanceRecord: async (id: string) => (id === "instance-1" ? { id, label: "sandbox", host: target.host, port: target.port, user: target.user, ssl: "disable", credential: { kind: "inline" as const, password: target.password } } : undefined),
    connectionTarget: async () => target,
  } as unknown as RegistryService;
}

/** One pinned session record, with the client the service may borrow. */
export function fakeSession(client: PoolClientFace, options: { readonly entryId?: string; readonly status?: "I" | "T" | "E" } = {}): {
  readonly record: SqlSessionRecord;
  readonly registry: SqlSessionRegistry;
} {
  const record: SqlSessionRecord = {
    sqlSessionId: "sql-1",
    entryId: options.entryId ?? "entry-1",
    dshSessionId: "session-1",
    client,
    backendPid: 42,
    lastUsedAt: 0,
    gatewayTransaction: false,
    busy: false,
    degraded: undefined,
    appliedGucs: {},
  };
  const registry = {
    find: (entryId: string, dshSessionId: string) => (entryId === record.entryId && dshSessionId === record.dshSessionId ? record : undefined),
    list: (entryId: string) => (entryId === record.entryId ? [record] : []),
    transactionStatus: () => options.status ?? "I",
    byId: (id: string) => (id === record.sqlSessionId ? record : undefined),
  } as unknown as SqlSessionRegistry;
  return { record, registry };
}

/** A history recorder that keeps what it was handed. */
export function fakeHistory(): HistoryRecorderFace & { readonly items: HistoryItemRecord[] } {
  const items: HistoryItemRecord[] = [];
  let counter = 0;
  return {
    items,
    async record(input) {
      counter += 1;
      const item: HistoryItemRecord = {
        id: `hist-${String(counter)}`,
        startedAt: input.startedAt,
        durationMs: input.durationMs,
        sql: input.sql,
        source: input.source,
        status: input.status,
        ...(input.errorMessage === undefined ? {} : { errorMessage: input.errorMessage }),
        ...(input.sqlState === undefined ? {} : { sqlState: input.sqlState }),
        ...(input.parameterized === undefined ? {} : { parameterized: input.parameterized }),
        ...(input.workspace === undefined ? {} : { workspace: input.workspace }),
      };
      items.unshift(item);
      return item;
    },
    async read() {
      return items;
    },
  };
}

/** A memory store for the recorder suites. */
export function fakeStore(initial: Record<string, HistoryRecord> = {}): RegistryStore {
  const history = new Map<string, HistoryRecord>(Object.entries(initial));
  return {
    tier: "memory",
    async loadHistory(entryId: string) {
      return history.get(entryId);
    },
    async putHistory(entryId: string, record: HistoryRecord) {
      history.set(entryId, record);
    },
    async countHistory(entryId: string) {
      return history.get(entryId)?.items.length ?? 0;
    },
    async deleteHistory(entryId: string) {
      history.delete(entryId);
    },
  } as unknown as RegistryStore;
}

/** The defaults map the explain envelope copies. */
export const NO_DEFAULTS: GucMap = {};
