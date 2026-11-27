/**
 * The session_config record across the three storage tiers.
 *
 * The shape is small but it is a contract with the host: the domain tier
 * re-parses every stored record at open, so the table spec must carry the real
 * schema; the `~/.data` fallback may meet a hand-edited file, so reads are
 * tolerant and a bad record reads as "no defaults". Both are asserted here.
 */
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  PG_CONSOLE_DOMAIN_SPEC,
  createMemoryStore,
  openFileStore,
  openRegistryStore,
  sessionConfigSchema,
  type StorageDomainFace,
  type StorageTableFace,
} from "../src/host/storage.ts";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "pgc-session-store-"));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

/** A domain stand-in with per-table maps, exactly the surface `openDomainStore` uses. */
function fakeDomain(): { domain: StorageDomainFace; tables: Map<string, Map<string, unknown>> } {
  const tables = new Map<string, Map<string, unknown>>();
  const face = (map: Map<string, unknown>): StorageTableFace => ({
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
            if (existing !== undefined) return face(existing);
            const created = new Map<string, unknown>();
            tables.set(name, created);
            return face(created);
          },
          async close() {
            // nothing to close in the fake
          },
        };
      },
    },
  };
}

describe("session_config schema", () => {
  it("is the strict shape the domain table declares", () => {
    expect(sessionConfigSchema.parse({ version: 1, gucs: { search_path: "public" } })).toEqual({
      version: 1,
      gucs: { search_path: "public" },
    });
    expect(() => sessionConfigSchema.parse({ version: 2, gucs: {} })).toThrow();
    expect(() => sessionConfigSchema.parse({ version: 1, gucs: { role: 3 } })).toThrow();
    expect(PG_CONSOLE_DOMAIN_SPEC.tables.session_config.valueSchema).toBe(sessionConfigSchema);
  });
});

describe("domain tier", () => {
  it("round-trips one entry's map and deletes it on request", async () => {
    const { domain } = fakeDomain();
    const { store } = await openRegistryStore({ storageDomain: domain });
    expect(await store.loadSessionConfig("entry-1")).toBeUndefined();
    await store.putSessionConfig("entry-1", { version: 1, gucs: { search_path: "public, drizzle", role: "sandbox_role" } });
    expect(await store.loadSessionConfig("entry-1")).toEqual({
      version: 1,
      gucs: { search_path: "public, drizzle", role: "sandbox_role" },
    });
    expect(await store.countSessionConfig("entry-1")).toBe(1);
    await store.deleteSessionConfig("entry-1");
    expect(await store.loadSessionConfig("entry-1")).toBeUndefined();
    expect(await store.countSessionConfig("entry-1")).toBe(0);
  });

  it("reads a malformed record as absent instead of failing the registry", async () => {
    const { domain, tables } = fakeDomain();
    const { store } = await openRegistryStore({ storageDomain: domain });
    tables.get("session_config")?.set("entry-1", { version: 1, gucs: { search_path: 7 } });
    expect(await store.loadSessionConfig("entry-1")).toBeUndefined();
  });
});

describe("file tier", () => {
  it("persists the map across a reopen", async () => {
    const path = join(root, "registry.json");
    const first = await openFileStore(path);
    await first.putSessionConfig("entry-1", { version: 1, gucs: { statement_timeout: "5s" } });
    const second = await openFileStore(path);
    expect(await second.loadSessionConfig("entry-1")).toEqual({ version: 1, gucs: { statement_timeout: "5s" } });
  });

  it("treats a hand-edited bad record as no defaults", async () => {
    const path = join(root, "registry.json");
    await writeFile(path, JSON.stringify({ version: 1, instances: [], entries: [], bindings: {}, history: {}, sessionConfig: { "entry-1": { gucs: "oops" } } }), "utf8");
    const store = await openFileStore(path);
    expect(await store.loadSessionConfig("entry-1")).toBeUndefined();
  });
});

describe("memory tier", () => {
  it("still answers with the tier badge and keeps the map", async () => {
    const store = createMemoryStore();
    await store.putSessionConfig("entry-1", { version: 1, gucs: { work_mem: "8MB" } });
    expect(store.tier).toBe("memory");
    expect(await store.loadSessionConfig("entry-1")).toEqual({ version: 1, gucs: { work_mem: "8MB" } });
  });
});
