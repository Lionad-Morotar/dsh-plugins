/**
 * The storage tiers and the cascade.
 *
 * Ticket 04 pins three tiers and ticket 09 pins the cascade, so both are stated
 * here as behaviour rather than as implementation: the domain tier is a
 * keyed store the host provides, the fallback is a 0600 file that survives a
 * reload, and the last resort still answers. The cascade assertions seed
 * history and session-default records the way the later slices will, then
 * delete the entry and check the records are gone — that is the promise the
 * delete dialog makes.
 */
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  createMemoryStore,
  openFileStore,
  openRegistryStore,
  type InstanceRecord,
  type RegistryStore,
  type StorageDomainFace,
  type StorageTableFace,
} from "../src/host/storage.ts";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "pgc-store-"));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

/** A storageDomain stand-in: per-table maps, exactly the four methods the store uses. */
export function createFakeStorageDomain(): { domain: StorageDomainFace; tables: Map<string, Map<string, unknown>> } {
  const tables = new Map<string, Map<string, unknown>>();
  const tableFace = (map: Map<string, unknown>): StorageTableFace => ({
    get: key => map.get(key),
    put: async (key, value) => {
      map.set(key, value);
    },
    delete: async key => {
      map.delete(key);
    },
    entries: () => map.entries(),
  });
  return {
    tables,
    domain: {
      async open() {
        return {
          table(name: string) {
            const existing = tables.get(name);
            if (existing !== undefined) return tableFace(existing);
            const created = new Map<string, unknown>();
            tables.set(name, created);
            return tableFace(created);
          },
          async close() {
            // nothing to close in the fake
          },
        };
      },
    },
  };
}

const instance: InstanceRecord = {
  id: "inst-1",
  label: "local",
  host: "127.0.0.1",
  port: 15432,
  user: "appuser",
  ssl: "prefer",
  credential: { kind: "inline", password: "pw" },
};

describe("openRegistryStore", () => {
  it("prefers the host storage domain and reports that tier", async () => {
    const { domain, tables } = createFakeStorageDomain();
    const opened = await openRegistryStore({ storageDomain: domain, configPath: join(root, "unused.json") });
    expect(opened.store.tier).toBe("domain");
    await opened.store.putInstance(instance);
    expect(tables.get("instances")?.get("inst-1")).toEqual(instance);
    expect(await opened.store.loadInstances()).toEqual([instance]);
  });

  it("falls back to a 0600 file when the domain fails to open", async () => {
    const domain: StorageDomainFace = {
      open: async () => {
        throw new Error("host has no storage");
      },
    };
    const path = join(root, "registry.json");
    const opened = await openRegistryStore({ storageDomain: domain, configPath: path });
    expect(opened.store.tier).toBe("data");
    expect(opened.degradedFromDomain).toContain("host has no storage");
    await opened.store.putInstance(instance);
    const mode = (await stat(path)).mode & 0o777;
    expect(mode).toBe(0o600);
    const text = await readFile(path, "utf8");
    expect(text).toContain("inst-1");
  });

  it("survives a reload through the file tier", async () => {
    const path = join(root, "registry.json");
    const first = await openRegistryStore({ configPath: path });
    await first.store.putInstance(instance);
    await first.store.putEntry({ id: "entry-1", instanceId: "inst-1", database: "appdb", readOnly: true });
    await first.store.putBinding("/work", "entry-1");

    const second = await openRegistryStore({ configPath: path });
    expect(await second.store.loadInstances()).toEqual([instance]);
    expect(await second.store.loadEntries()).toEqual([
      { id: "entry-1", instanceId: "inst-1", database: "appdb", readOnly: true },
    ]);
    expect(await second.store.loadBindings()).toEqual([{ workspacePath: "/work", entryId: "entry-1" }]);
  });

  it("degrades to memory when neither the domain nor the file is usable", async () => {
    const blocker = join(root, "not-a-directory");
    await writeFile(blocker, "x", "utf8");
    const opened = await openRegistryStore({ storageDomain: undefined, configPath: join(blocker, "registry.json") });
    expect(opened.store.tier).toBe("memory");
    await opened.store.putInstance(instance);
    expect(await opened.store.loadInstances()).toEqual([instance]);
  });

  it("treats an unreadable document as unusable rather than empty", async () => {
    const path = join(root, "registry.json");
    await mkdir(join(root), { recursive: true });
    await writeFile(path, "{not json", "utf8");
    const raw = await openFileStore(path);
    await expect(raw.loadInstances()).rejects.toBeDefined();
    const opened = await openRegistryStore({ configPath: path });
    expect(opened.store.tier).toBe("memory");
  });
});

describe("the entry cascade", () => {
  const seed = async (store: RegistryStore): Promise<void> => {
    await store.putInstance(instance);
    await store.putEntry({ id: "entry-1", instanceId: "inst-1", database: "appdb", readOnly: false });
    await store.putEntry({ id: "entry-2", instanceId: "inst-1", database: "other", readOnly: false });
  };

  it("counts and deletes history and session defaults with the entry, and drops its bindings", async () => {
    const store = await openFileStore(join(root, "registry.json"));
    await seed(store);
    await store.putBinding("/work", "entry-1");
    // The writers arrive in later slices; the storage shape is ticket 09's.
    const document = JSON.parse(await readFile(join(root, "registry.json"), "utf8")) as {
      history: Record<string, unknown>;
      sessionConfig: Record<string, unknown>;
    };
    document.history["entry-1"] = { version: 1, items: [{ id: "h1" }, { id: "h2" }] };
    document.sessionConfig["entry-1"] = { version: 1, gucs: { search_path: "public" } };
    await writeFile(join(root, "registry.json"), JSON.stringify(document), "utf8");

    const reread = await openFileStore(join(root, "registry.json"));
    expect(await reread.countHistory("entry-1")).toBe(2);
    expect(await reread.countSessionConfig("entry-1")).toBe(1);
    await reread.deleteEntry("entry-1");
    expect(await reread.countHistory("entry-1")).toBe(0);
    expect(await reread.countSessionConfig("entry-1")).toBe(0);
    expect(await reread.loadBindings()).toEqual([]);
    expect((await reread.loadEntries()).map(entry => entry.id)).toEqual(["entry-2"]);
  });

  it("round-trips session defaults through the file and domain tiers", async () => {
    const record = { version: 1 as const, gucs: { search_path: "public, drizzle", role: "sandbox_limited" } };
    const file = await openFileStore(join(root, "registry.json"));
    await seed(file);
    await file.putSessionConfig("entry-1", record);
    expect(await file.loadSessionConfig("entry-1")).toEqual(record);
    expect(await file.loadSessionConfig("entry-2")).toBeUndefined();

    const { domain, tables } = createFakeStorageDomain();
    const opened = await openRegistryStore({ storageDomain: domain });
    await opened.store.putSessionConfig("entry-1", record);
    expect(await opened.store.loadSessionConfig("entry-1")).toEqual(record);
    expect(tables.get("session_config")?.get("entry-1")).toEqual(record);
  });

  it("sweeps orphan records for entries that no longer exist", async () => {
    const store = await openFileStore(join(root, "registry.json"));
    await seed(store);
    const path = join(root, "registry.json");
    const document = JSON.parse(await readFile(path, "utf8")) as {
      history: Record<string, unknown>;
      sessionConfig: Record<string, unknown>;
    };
    document.history["entry-1"] = { version: 1, items: [] };
    document.history["gone"] = { version: 1, items: [] };
    document.sessionConfig["gone"] = { version: 1, gucs: { role: "r" } };
    await writeFile(path, JSON.stringify(document), "utf8");

    const swept = await (await openFileStore(path)).sweepOrphans(["entry-1", "entry-2"]);
    expect(swept).toEqual({ history: 1, sessionConfig: 1 });
  });

  it("does the same through the domain tier, where history is read on demand", async () => {
    const { domain, tables } = createFakeStorageDomain();
    const opened = await openRegistryStore({ storageDomain: domain });
    await seed(opened.store);
    tables.get("history")?.set("entry-1", { version: 1, items: [{ id: "a" }, { id: "b" }, { id: "c" }] });
    tables.get("session_config")?.set("entry-1", { version: 1, gucs: { role: "x" } });
    expect(await opened.store.countHistory("entry-1")).toBe(3);
    await opened.store.deleteEntry("entry-1");
    expect(tables.get("history")?.has("entry-1")).toBe(false);
    expect(tables.get("session_config")?.has("entry-1")).toBe(false);
  });

  it("keeps the memory tier working for the same operations", async () => {
    const store = createMemoryStore();
    await seed(store);
    await store.deleteEntry("entry-1");
    expect((await store.loadEntries()).map(entry => entry.id)).toEqual(["entry-2"]);
  });
});
