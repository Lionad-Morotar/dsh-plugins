/**
 * A storageDomain stand-in: per-table maps, exactly the four methods the store
 * uses.
 *
 * Lives outside a `.test.ts` file so several suites can share it without
 * re-registering the owning suite's cases. The contract it mirrors is the
 * host's: `open(spec)` hands back named tables, records are opaque values, and
 * iteration order is insertion order.
 */
import type { StorageDomainFace, StorageTableFace } from "../../src/host/storage.ts";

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
