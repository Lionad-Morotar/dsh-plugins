/**
 * The connection registry: instances, entries, bindings and the cascade.
 *
 * Ticket 04's model is two layers — an instance is one PG server, an entry is
 * one database on it — plus a workspace default binding and a per-session
 * override that lives only in host memory. Everything here is written against
 * that model; the storage tier underneath is replaceable (see `storage.ts`).
 *
 * Two invariants hold across every mutation:
 *
 * - A read never carries a password. Inline credentials are reduced to
 *   `hasPassword`; env references report the file and key they point at.
 * - A deleted entry takes its history and session-default records with it, and
 *   any binding or override that pointed at it is dropped. The endpoint reports
 *   how many records went, because the delete dialog promised a cascade.
 */
import { randomUUID } from "node:crypto";

import type {
  BindingOverrideResponse,
  BindingResolveResponse,
  BindingSetResponse,
  ConnectionTarget,
  DomainErrorResponse,
  EntryDeleteResponse,
  EntrySaveRequest,
  EntrySaveResponse,
  GatewayErrorWire,
  InstanceDeleteResponse,
  InstanceSaveRequest,
  InstanceSaveResponse,
  RegistryResponse,
  WireEntry,
  WireInstance,
} from "../shared.ts";
import { EnvError, resolveEnvReference } from "./env.ts";
import type { EntryRecord, InstanceRecord, RegistryStore } from "./storage.ts";

/** What the service needs from the host beyond storage. */
export interface RegistryHooks {
  /** Canonical workspace path for a session, or undefined when the session is unknown. */
  readonly resolveWorkspace: (sessionId: string) => Promise<string | undefined>;
  /**
   * Release executions and SQL sessions pinned to one entry.
   *
   * The execution slice owns the pools and sessions; this slice only knows that
   * deleting an entry must also let them go. The default is a no-op and the
   * counts it returns are what the endpoint reports.
   */
  readonly releaseEntry: (entryId: string) => { readonly executions: number; readonly sqlSessions: number } | Promise<{ readonly executions: number; readonly sqlSessions: number }>;
}

/** The registry face the route layer and the host wiring use. */
export interface RegistryService {
  read(): Promise<RegistryResponse>;
  saveInstance(input: InstanceSaveRequest): Promise<InstanceSaveResponse | DomainErrorResponse>;
  deleteInstance(id: string): Promise<InstanceDeleteResponse | DomainErrorResponse>;
  saveEntry(input: EntrySaveRequest): Promise<EntrySaveResponse | DomainErrorResponse>;
  deleteEntry(id: string): Promise<EntryDeleteResponse | DomainErrorResponse>;
  resolveBinding(sessionId: string): Promise<BindingResolveResponse>;
  setBinding(sessionId: string, entryId: string): Promise<BindingSetResponse | DomainErrorResponse | { readonly ok: false; readonly protocol: string }>;
  setOverride(sessionId: string, entryId: string | null): Promise<BindingOverrideResponse | DomainErrorResponse>;
  /** The stored record behind an id, for the probe and databases routes. */
  instanceRecord(id: string): Promise<InstanceRecord | undefined>;
  /** The stored connection entry behind an id, for the introspection routes. */
  /** The stored entry record, for the execution engine's lease. */
  entryRecord(id: string): Promise<EntryRecord | undefined>;
  /** Resolve an instance into the fields a connection dials with. */
  connectionTarget(instance: InstanceRecord, database?: string): Promise<ConnectionTarget | DomainErrorResponse>;
  close(): Promise<void>;
}

/** A gateway rejection helper. */
function refuse(code: GatewayErrorWire["code"], message: string, context?: Record<string, string>): DomainErrorResponse {
  return { ok: false, error: { kind: "gateway", code, message, ...(context === undefined ? {} : { context }) } };
}

function envRefusal(error: EnvError): DomainErrorResponse {
  return refuse(error.code, error.message, error.context);
}

/** Mask one instance for the wire. */
async function toWireInstance(record: InstanceRecord): Promise<WireInstance> {
  if (record.credential.kind === "inline") {
    return {
      id: record.id,
      label: record.label,
      host: record.host,
      port: record.port,
      user: record.user,
      ssl: record.ssl,
      credential: { kind: "inline", hasPassword: record.credential.password !== "" },
    };
  }
  let hasPassword = false;
  try {
    hasPassword = (await resolveEnvReference(record.credential.file, record.credential.key)).password !== "";
  } catch {
    // A reference that cannot be read is reported as "no password known"; the
    // registry read itself must not fail because one env file moved.
  }
  return {
    id: record.id,
    label: record.label,
    host: record.host,
    port: record.port,
    user: record.user,
    ssl: record.ssl,
    credential: { kind: "env", file: record.credential.file, key: record.credential.key, hasPassword },
  };
}

function toWireEntry(record: EntryRecord): WireEntry {
  return {
    id: record.id,
    instanceId: record.instanceId,
    database: record.database,
    ...(record.label === undefined ? {} : { label: record.label }),
    readOnly: record.readOnly,
    ...(record.searchPath === undefined ? {} : { searchPath: record.searchPath }),
  };
}

/**
 * Build the registry service.
 *
 * The orphan sweep runs once, lazily, before the first operation: history and
 * session-default records whose entry disappeared (an interrupted cascade, a
 * record written by an older build) are deleted so the store converges instead
 * of accumulating unreachable records.
 * @param options - the store, the host hooks and the id generator.
 * @returns the service.
 */
export function createRegistryService(options: {
  readonly store: RegistryStore;
  readonly hooks: RegistryHooks;
  readonly newId?: () => string;
}): RegistryService {
  const { store, hooks } = options;
  const newId = options.newId ?? ((): string => randomUUID());
  const overrides = new Map<string, string>();
  let ready: Promise<void> | undefined;

  const prepare = (): Promise<void> => {
    ready ??= (async () => {
      const entries = await store.loadEntries();
      await store.sweepOrphans(entries.map(entry => entry.id));
    })().catch(() => undefined);
    return ready;
  };

  const findEntry = async (id: string): Promise<EntryRecord | undefined> => {
    const entries = await store.loadEntries();
    return entries.find(entry => entry.id === id);
  };

  const findInstance = async (id: string): Promise<InstanceRecord | undefined> => {
    const instances = await store.loadInstances();
    return instances.find(instance => instance.id === id);
  };

  /** Drop memory overrides that point at an entry which no longer exists. */
  const dropOverridesFor = (entryId: string): void => {
    for (const [sessionId, overridden] of overrides) {
      if (overridden === entryId) overrides.delete(sessionId);
    }
  };

  /** Delete one entry and everything hanging off it, returning the counts. */
  const cascadeEntry = async (entry: EntryRecord): Promise<{ history: number; sessionConfig: number; released: { executions: number; sqlSessions: number } }> => {
    const history = await store.countHistory(entry.id);
    const sessionConfig = await store.countSessionConfig(entry.id);
    const released = await hooks.releaseEntry(entry.id);
    await store.deleteEntry(entry.id);
    dropOverridesFor(entry.id);
    return { history, sessionConfig, released };
  };

  const service: RegistryService = {
    async read() {
      await prepare();
      const [instances, entries, bindings] = await Promise.all([
        store.loadInstances(),
        store.loadEntries(),
        store.loadBindings(),
      ]);
      return {
        ok: true,
        instances: await Promise.all(instances.map(toWireInstance)),
        entries: entries.map(toWireEntry),
        bindings: bindings.map(binding => ({ workspacePath: binding.workspacePath, entryId: binding.entryId })),
        storage: store.tier,
      };
    },

    async saveInstance(input) {
      await prepare();
      const existing = input.id === undefined ? undefined : await findInstance(input.id);
      if (input.id !== undefined && existing === undefined) {
        return refuse("instance-not-found", `no instance ${input.id}`);
      }
      if (existing === undefined && input.credential === undefined) {
        // The route refuses this earlier; the service keeps the invariant even
        // when called directly.
        return refuse("env-parse-failed", "a new instance needs a credential");
      }
      let credential = existing?.credential;
      if (input.credential !== undefined) {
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
      if (credential === undefined) return refuse("env-parse-failed", "a new instance needs a credential");
      const record: InstanceRecord = {
        id: existing?.id ?? newId(),
        label: input.label,
        host: input.host,
        port: input.port ?? 5432,
        user: input.user,
        ssl: input.ssl ?? "prefer",
        credential,
      };
      await store.putInstance(record);
      return { ok: true, instance: await toWireInstance(record) };
    },

    async deleteInstance(id) {
      await prepare();
      const instance = await findInstance(id);
      if (instance === undefined) return refuse("instance-not-found", `no instance ${id}`);
      const children = (await store.loadEntries()).filter(entry => entry.instanceId === id);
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
      if (instance === undefined) return refuse("instance-not-found", `no instance ${input.instanceId}`);
      const existing = input.id === undefined ? undefined : await findEntry(input.id);
      if (input.id !== undefined && existing === undefined) {
        return refuse("entry-not-found", `no entry ${input.id}`);
      }
      const record: EntryRecord = {
        id: existing?.id ?? newId(),
        instanceId: input.instanceId,
        database: input.database,
        ...(input.label === undefined || input.label === "" ? {} : { label: input.label }),
        readOnly: input.readOnly ?? existing?.readOnly ?? false,
        ...(input.searchPath === undefined || input.searchPath === "" ? {} : { searchPath: input.searchPath }),
      };
      await store.putEntry(record);
      return { ok: true, entry: toWireEntry(record) };
    },

    async deleteEntry(id) {
      await prepare();
      const entry = await findEntry(id);
      if (entry === undefined) return refuse("entry-not-found", `no entry ${id}`);
      const counts = await cascadeEntry(entry);
      return { ok: true, cascaded: { history: counts.history, sessionConfig: counts.sessionConfig }, released: counts.released };
    },

    async resolveBinding(sessionId) {
      await prepare();
      const workspacePath = await hooks.resolveWorkspace(sessionId).catch(() => undefined);
      if (workspacePath === undefined) {
        return { ok: true, entryId: null, source: "none", workspacePath: null, reason: "no-session" };
      }
      const overridden = overrides.get(sessionId);
      if (overridden !== undefined && (await findEntry(overridden)) !== undefined) {
        return { ok: true, entryId: overridden, source: "override", workspacePath };
      }
      if (overridden !== undefined) overrides.delete(sessionId);
      const binding = (await store.loadBindings()).find(candidate => candidate.workspacePath === workspacePath);
      if (binding !== undefined && (await findEntry(binding.entryId)) !== undefined) {
        return { ok: true, entryId: binding.entryId, source: "workspace", workspacePath };
      }
      return { ok: true, entryId: null, source: "none", workspacePath };
    },

    async setBinding(sessionId, entryId) {
      await prepare();
      const entry = await findEntry(entryId);
      if (entry === undefined) return refuse("entry-not-found", `no entry ${entryId}`);
      const workspacePath = await hooks.resolveWorkspace(sessionId).catch(() => undefined);
      if (workspacePath === undefined) {
        // A binding is keyed by workspace, so a session without one cannot be
        // the subject of this request at all.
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
      if (entry === undefined) return refuse("entry-not-found", `no entry ${entryId}`);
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
          ssl: instance.ssl,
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
          ssl: instance.ssl,
        };
      } catch (error) {
        if (error instanceof EnvError) return envRefusal(error);
        throw error;
      }
    },

    async close() {
      await store.close();
    },
  };

  return service;
}
