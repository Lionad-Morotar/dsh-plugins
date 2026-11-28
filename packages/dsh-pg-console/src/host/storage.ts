/**
 * Connection-registry persistence and its degradation chain.
 *
 * The registry is domain data, so it lives on the host: the primary tier is the
 * host's `storageDomain` service (physical files under `~/.dsh/storages/`, so
 * writing a connection never dirties `git status`), the fallback is a 0600 JSON
 * document under `~/.data/dsh-pg-console/` written through tmp+rename, and the
 * last resort is process memory with an explicit badge. The tier is reported on
 * every `GET registry` answer, because "your connections vanish on restart" is
 * something the reader must be told, not something to discover later.
 *
 * History and session-default records live in the same domain (tickets 04/09:
 * one domain, keys are entry ids) and are registered here even though their
 * writers arrive in later slices. Registering the tables now is what lets this
 * slice delete them as part of a cascade and report how many records went with
 * the entry; declaring them later would have meant a cascade that silently
 * leaves orphans behind until the next slice lands.
 */
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, dirname, join } from "node:path";

import { z } from "zod";

import type { SslMode, StorageTier, WireBinding } from "../shared.ts";

/** Domain name; snake_case because the host's UNIT_NAME_RE rejects dashes. */
export const PG_CONSOLE_DOMAIN_NAME = "dsh_pg_console";

export const INSTANCE_TABLE = "instances";
export const ENTRY_TABLE = "entries";
export const BINDING_TABLE = "bindings";
export const HISTORY_TABLE = "history";
export const SESSION_CONFIG_TABLE = "session_config";

/** A stored inline credential. The password never leaves this record. */
export interface InlineCredentialRecord {
  readonly kind: "inline";
  readonly password: string;
}

/** A stored env reference: the file is read at connection time, never copied. */
export interface EnvCredentialRecord {
  readonly kind: "env";
  readonly file: string;
  readonly key: string;
}

export type CredentialRecord = InlineCredentialRecord | EnvCredentialRecord;

/** One PG server as persisted. */
export interface InstanceRecord {
  readonly id: string;
  readonly label: string;
  readonly host: string;
  readonly port: number;
  readonly user: string;
  readonly ssl: SslMode;
  readonly credential: CredentialRecord;
}

/** One database on an instance as persisted. */
export interface EntryRecord {
  readonly id: string;
  readonly instanceId: string;
  readonly database: string;
  readonly label?: string;
  readonly readOnly: boolean;
  readonly searchPath?: string;
}

const sslSchema = z.enum(["disable", "prefer", "require"]);

const credentialSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("inline"), password: z.string() }),
  z.object({ kind: z.literal("env"), file: z.string(), key: z.string() }),
]);

const instanceSchema = z.object({
  id: z.string(),
  label: z.string(),
  host: z.string(),
  port: z.number().int(),
  user: z.string(),
  ssl: sslSchema,
  credential: credentialSchema,
});

const entrySchema = z.object({
  id: z.string(),
  instanceId: z.string(),
  database: z.string(),
  label: z.string().optional(),
  readOnly: z.boolean(),
  searchPath: z.string().optional(),
});

const bindingSchema = z.object({ version: z.literal(1), entryId: z.string() });

/**
 * One entry's saved session defaults.
 *
 * Sparse on purpose: an absent name means "server default", so an empty map and
 * a missing record are the same state (and a save with `{}` deletes the record).
 * The shape is owned by the session slice (ticket 09 §2).
 */
export const sessionConfigSchema = z.object({
  version: z.literal(1),
  gucs: z.record(z.string(), z.string()),
});

/** One entry's persisted defaults. */
export type SessionConfigRecord = z.infer<typeof sessionConfigSchema>;

/**
 * One recorded run, as ticket 09 §3 pins it.
 *
 * `startedAt` is epoch milliseconds: the wire shape pins the field name but not
 * the encoding, and milliseconds keep it subtractable with `durationMs` without
 * a parsing step in the panel. Result rows and parameter values are never
 * recorded; a parameterized run keeps its `sql` text with `$n` placeholders and
 * is flagged so the history panel never offers to re-run it.
 */
export const historyItemSchema = z.object({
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
  sqlTruncated: z.object({ originalBytes: z.number().int() }).optional(),
});

/** One recorded run. */
export type HistoryItemRecord = z.infer<typeof historyItemSchema>;

/** One entry's history ring, newest first. */
export const historyRecordSchema = z.object({
  version: z.literal(1),
  items: z.array(historyItemSchema),
});

/** One entry's persisted history. */
export type HistoryRecord = z.infer<typeof historyRecordSchema>;
/** Both directions assignable, so each schema and its record type cannot drift apart silently. */
type MirrorOf<T, U> = [T] extends [U] ? ([U] extends [T] ? unknown : never) : never;
const _instanceMirrors: MirrorOf<z.infer<typeof instanceSchema>, InstanceRecord> = undefined;
const _entryMirrors: MirrorOf<z.infer<typeof entrySchema>, EntryRecord> = undefined;
void _instanceMirrors;
void _entryMirrors;

/**
 * Domain declaration handed to `storageDomain.open()`.
 *
 * Both `session_config` and `history` now carry their real schemas. The host
 * re-parses every stored record at open, so a strict schema is what turns a
 * malformed record into a quarantined one instead of a crash on the first read
 * (see the storage-domain table contract). The history shape is ticket 09's
 * locked field set; the perf slice is its first writer, and the history slice
 * owns the read/delete endpoints that consume the same record.
 * Both records now carry their real schemas: the session slice owns
 * `session_config`, this one owns `history`, and the host re-parses every
 * stored record at open, so a strict schema is what turns a malformed record
 * into a quarantined one (`invalidRecords: "backup-and-skip"`) instead of a
 * crash on the first read (see the storage-domain table contract). The
 * fallback tiers keep reading tolerantly, because a hand-edited file can still
 * meet the looser path.
 */
export const PG_CONSOLE_DOMAIN_SPEC = {
  name: PG_CONSOLE_DOMAIN_NAME,
  version: 1,
  invalidRecords: "backup-and-skip",
  tables: {
    [INSTANCE_TABLE]: { valueSchema: instanceSchema },
    [ENTRY_TABLE]: { valueSchema: entrySchema },
    [BINDING_TABLE]: { valueSchema: bindingSchema },
    [HISTORY_TABLE]: { valueSchema: historyRecordSchema },
    [SESSION_CONFIG_TABLE]: { valueSchema: sessionConfigSchema },
  },
} as const;

/** Structural slice of one storage-domain table. */
export interface StorageTableFace {
  get(key: string): unknown;
  put(key: string, value: unknown): Promise<void>;
  delete(key: string): Promise<void>;
  entries(): IterableIterator<[string, unknown]>;
}

/** Structural slice of the `storageDomain` service. */
export interface StorageDomainFace {
  open(spec: unknown): Promise<{
    table(name: string): StorageTableFace;
    close(): Promise<void>;
  }>;
}

/** Where the registry is stored, plus the records the cascade needs to touch. */
export interface RegistryStore {
  readonly tier: StorageTier;
  loadInstances(): Promise<readonly InstanceRecord[]>;
  loadEntries(): Promise<readonly EntryRecord[]>;
  loadBindings(): Promise<readonly WireBinding[]>;
  putInstance(record: InstanceRecord): Promise<void>;
  deleteInstance(id: string): Promise<void>;
  putEntry(record: EntryRecord): Promise<void>;
  deleteEntry(id: string): Promise<void>;
  putBinding(workspacePath: string, entryId: string): Promise<void>;
  deleteBinding(workspacePath: string): Promise<void>;
  /** One entry's history ring; undefined when it has none (or the record is bad). */
  /** One entry's history record; undefined when it has none (or the record is bad). */
  loadHistory(entryId: string): Promise<HistoryRecord | undefined>;
  putHistory(entryId: string, record: HistoryRecord): Promise<void>;
  /** How many history records one entry holds (0 when there is no record). */
  countHistory(entryId: string): Promise<number>;
  deleteHistory(entryId: string): Promise<void>;
  /** Whether one entry has a session-default record (0 or 1). */
  countSessionConfig(entryId: string): Promise<number>;
  /** One entry's saved defaults; undefined when it has none (or the record is bad). */
  loadSessionConfig(entryId: string): Promise<SessionConfigRecord | undefined>;
  putSessionConfig(entryId: string, record: SessionConfigRecord): Promise<void>;
  deleteSessionConfig(entryId: string): Promise<void>;
  /** Drop history/session-default records whose entry no longer exists. */
  sweepOrphans(entryIds: readonly string[]): Promise<{ readonly history: number; readonly sessionConfig: number }>;
  close(): Promise<void>;
}

/** The persisted document the fallback tiers share. */
interface RegistryDocument {
  version: 1;
  instances: InstanceRecord[];
  entries: EntryRecord[];
  bindings: Record<string, string>;
  history: Record<string, unknown>;
  sessionConfig: Record<string, unknown>;
}

function emptyDocument(): RegistryDocument {
  return { version: 1, instances: [], entries: [], bindings: {}, history: {}, sessionConfig: {} };
}

/** How many runs of history one record carries. */
function historyCount(record: unknown): number {
  if (typeof record !== "object" || record === null) return 0;
  const items = (record as { items?: unknown }).items;
  return Array.isArray(items) ? items.length : 0;
}

/** Whether a session-default record exists and holds at least one setting. */
function sessionConfigCount(record: unknown): number {
  if (typeof record !== "object" || record === null) return 0;
  const gucs = (record as { gucs?: unknown }).gucs;
  return typeof gucs === "object" && gucs !== null && Object.keys(gucs).length > 0 ? 1 : 0;
}

/**
 * Read one stored session-default record the tolerant way.
 *
 * The domain tier already quarantines records its schema rejects; the `~/.data`
 * tier can still meet a hand-edited file. A bad record reads as "no defaults",
 * which is the same state a record that was never written has — never a fatal
 * read for the rest of the registry.
 * @param value - whatever the tier returned.
 * @returns the parsed record, or undefined.
 */
export function parseSessionConfigRecord(value: unknown): SessionConfigRecord | undefined {
  if (value === undefined || value === null) return undefined;
  const parsed = sessionConfigSchema.safeParse(value);
  return parsed.success ? parsed.data : undefined;
}

/**
 * Read one stored history ring the tolerant way.
 *
 * The same rule as session defaults: a hand-edited `~/.data` document must not
 * take the registry down. A bad ring reads as "no history"; the writer will
 * start a fresh one on the next run.
 * @param value - whatever the tier returned.
 * @returns the parsed ring, or undefined.
 */
export function parseHistoryRecord(value: unknown): HistoryRecord | undefined {
  if (value === undefined || value === null) return undefined;
  const parsed = historyRecordSchema.safeParse(value);
  return parsed.success ? parsed.data : undefined;
}

/**

/**
 * Serialize document mutations.
 *
 * The fallback tiers rewrite one file per change, so two saves landing together
 * would otherwise read the same base and lose one of them. The domain tier is
 * keyed per record and does not need this, but running every tier through the
 * same queue keeps the behaviour identical from the service's point of view.
 * @param operation - the mutation to run.
 * @returns the operation's result.
 */
function createQueue(): <Result>(operation: () => Promise<Result>) => Promise<Result> {
  let tail: Promise<void> = Promise.resolve();
  return <Result>(operation: () => Promise<Result>): Promise<Result> => {
    const result = tail.then(operation);
    tail = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  };
}

/** The document-backed store shared by the `~/.data` and memory tiers. */
function createDocumentStore(
  tier: StorageTier,
  read: () => Promise<RegistryDocument>,
  write: (document: RegistryDocument) => Promise<void>,
): RegistryStore {
  const enqueue = createQueue();
  let cached: RegistryDocument | undefined;
  const load = async (): Promise<RegistryDocument> => {
    cached ??= await read();
    return cached;
  };
  const mutate = async (change: (document: RegistryDocument) => void): Promise<void> => {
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
      await mutate(document => {
        document.instances = [...document.instances.filter(instance => instance.id !== record.id), record];
      });
    },
    async deleteInstance(id) {
      await mutate(document => {
        document.instances = document.instances.filter(instance => instance.id !== id);
      });
    },
    async putEntry(record) {
      await mutate(document => {
        document.entries = [...document.entries.filter(entry => entry.id !== record.id), record];
      });
    },
    async deleteEntry(id) {
      await mutate(document => {
        document.entries = document.entries.filter(entry => entry.id !== id);
        delete document.history[id];
        delete document.sessionConfig[id];
        for (const [workspacePath, entryId] of Object.entries(document.bindings)) {
          if (entryId === id) delete document.bindings[workspacePath];
        }
      });
    },
    async putBinding(workspacePath, entryId) {
      await mutate(document => {
        document.bindings[workspacePath] = entryId;
      });
    },
    async deleteBinding(workspacePath) {
      await mutate(document => {
        delete document.bindings[workspacePath];
      });
    },
    async loadHistory(entryId) {
      return parseHistoryRecord((await load()).history[entryId]);
    },
    async putHistory(entryId, record) {
      await mutate(document => {
        document.history[entryId] = record;
      });
    },
    async countHistory(entryId) {
      return historyCount((await load()).history[entryId]);
    },
    async deleteHistory(entryId) {
      await mutate(document => {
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
      await mutate(document => {
        document.sessionConfig[entryId] = record;
      });
    },
    async deleteSessionConfig(entryId) {
      await mutate(document => {
        delete document.sessionConfig[entryId];
      });
    },
    async sweepOrphans(entryIds) {
      const known = new Set(entryIds);
      let history = 0;
      let sessionConfig = 0;
      await mutate(document => {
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
      // Nothing to close: the file is written on every change.
    },
  };
}

/** The `~/.data/dsh-pg-console/registry.json` path, honouring a test-injected home. */
export function registryConfigPath(home: string = homedir()): string {
  return join(home, ".data", "dsh-pg-console", "registry.json");
}

function errorCode(error: unknown): unknown {
  return typeof error === "object" && error !== null && "code" in error ? error.code : undefined;
}

/**
 * Open the 0600 JSON fallback.
 *
 * A document this build cannot parse is an error rather than an empty file: the
 * file is the only copy of the reader's connections, and silently starting over
 * would overwrite it on the next save. The caller degrades to memory and says so.
 * @param path - the document path.
 * @returns the store.
 */
export async function openFileStore(path: string): Promise<RegistryStore> {
  const read = async (): Promise<RegistryDocument> => {
    let text: string;
    try {
      text = await readFile(path, "utf8");
    } catch (error) {
      if (errorCode(error) === "ENOENT") return emptyDocument();
      throw error;
    }
    const parsed: unknown = JSON.parse(text);
    return parseRegistryDocument(parsed);
  };
  const write = async (document: RegistryDocument): Promise<void> => {
    const directory = dirname(path);
    const temporary = join(directory, `.${basename(path)}.tmp-${String(process.pid)}-${randomUUID()}`);
    try {
      await mkdir(directory, { recursive: true });
      await writeFile(temporary, `${JSON.stringify(document, null, 2)}\n`, {
        encoding: "utf8",
        mode: 0o600,
        flag: "wx",
      });
      await rename(temporary, path);
    } finally {
      await rm(temporary, { force: true }).catch(() => undefined);
    }
  };
  return createDocumentStore("data", read, write);
}

/** Validate the fallback document; unknown fields are dropped, malformed ones rejected. */
export function parseRegistryDocument(value: unknown): RegistryDocument {
  if (typeof value !== "object" || value === null) throw new Error("registry: document must be an object");
  const document = value as Partial<Record<keyof RegistryDocument, unknown>>;
  if (document.version !== 1) throw new Error("registry: version must be 1");
  const instances = Array.isArray(document.instances) ? document.instances.map(item => instanceSchema.parse(item)) : [];
  const entries = Array.isArray(document.entries) ? document.entries.map(item => entrySchema.parse(item)) : [];
  const bindings: Record<string, string> = {};
  if (typeof document.bindings === "object" && document.bindings !== null) {
    for (const [key, entryId] of Object.entries(document.bindings)) {
      if (typeof entryId === "string") bindings[key] = entryId;
    }
  }
  const history: Record<string, unknown> = {};
  if (typeof document.history === "object" && document.history !== null) Object.assign(history, document.history);
  const sessionConfig: Record<string, unknown> = {};
  if (typeof document.sessionConfig === "object" && document.sessionConfig !== null) {
    Object.assign(sessionConfig, document.sessionConfig);
  }
  return { version: 1, instances, entries, bindings, history, sessionConfig };
}

/** The in-memory last resort; the tier badge says its records die with the process. */
export function createMemoryStore(): RegistryStore {
  const document = emptyDocument();
  return createDocumentStore("memory", async () => document, async () => undefined);
}

/**
 * Open the `storageDomain` tier.
 *
 * Registry records are small and rewritten whole, so they are cached at open
 * and written through per key. History and session-default records are read on
 * demand instead: a history record can be a megabyte, and this slice only ever
 * counts or deletes it.
 * @param storageDomain - the host service.
 * @returns the store.
 */
export async function openDomainStore(storageDomain: StorageDomainFace): Promise<RegistryStore> {
  const domain = await storageDomain.open(PG_CONSOLE_DOMAIN_SPEC);
  const instanceTable = domain.table(INSTANCE_TABLE);
  const entryTable = domain.table(ENTRY_TABLE);
  const bindingTable = domain.table(BINDING_TABLE);
  const historyTable = domain.table(HISTORY_TABLE);
  const sessionConfigTable = domain.table(SESSION_CONFIG_TABLE);

  const instances = new Map<string, InstanceRecord>();
  for (const [key, value] of instanceTable.entries()) instances.set(key, instanceSchema.parse(value));
  const entries = new Map<string, EntryRecord>();
  for (const [key, value] of entryTable.entries()) entries.set(key, entrySchema.parse(value));
  const bindings = new Map<string, string>();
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
      await domain.close();
    },
  };
}

/**
 * Pick the storage tier, in the order ticket 04 pinned.
 *
 * A tier that throws on open is a tier that cannot be used; the next one is
 * tried. The memory tier cannot fail, so this always returns a store.
 * @param options - the host service and the fallback path.
 * @returns the store and, when the primary tier failed, why.
 */
export async function openRegistryStore(options: {
  readonly storageDomain?: StorageDomainFace | undefined;
  readonly configPath?: string;
}): Promise<{ readonly store: RegistryStore; readonly degradedFromDomain?: string }> {
  let degradedFromDomain: string | undefined;
  if (options.storageDomain !== undefined) {
    try {
      return { store: await openDomainStore(options.storageDomain) };
    } catch (error) {
      degradedFromDomain = error instanceof Error ? error.message : String(error);
    }
  }
  try {
    const store = await openFileStore(options.configPath ?? registryConfigPath());
    // The document is read lazily by the store, so a corrupt file would
    // otherwise surface on the first request with the badge already claiming
    // the file tier. Read it once here, where the fallback to memory is still
    // available and the tier badge stays truthful.
    await store.loadInstances();
    return { store, degradedFromDomain };
  } catch {
    return { store: createMemoryStore(), degradedFromDomain };
  }
}
