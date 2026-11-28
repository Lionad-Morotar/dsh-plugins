/**
 * User-defined type names, learned per entry.
 *
 * The driver's parser table only knows `pg_catalog` types, so an extension
 * type such as pgvector's `vector` reaches the serialiser as an OID. Without a
 * name the vector text is passed through as a string and the data grid cannot
 * parse it; the pool therefore reads `pg_type` once per entry and merges those
 * names into `typeNames(entryId)`.
 *
 * OIDs for user types are database-local, so the cache is keyed by entry: this
 * suite also pins that two entries do not see each other's names.
 */
import { describe, expect, it } from "vitest";

import { createPoolRegistry, type PoolClientFace, type PoolDriverFace, type PoolLease } from "../src/host/pool.ts";

const leaseOf = (entryId: string): PoolLease => ({
  entryId,
  target: { host: "db", port: 5432, user: "u", password: "p", database: "d", ssl: "disable" },
  readOnly: false,
});

/** A driver whose clients answer the catalogue read with one entry's types. */
function fakeDriver(typesByDatabase: Record<string, readonly (readonly unknown[])[]>): {
  readonly driver: PoolDriverFace;
  readonly catalogReads: string[];
} {
  const catalogReads: string[] = [];
  const driver: PoolDriverFace = {
    Pool: class {
      constructor(readonly config: Readonly<Record<string, unknown>>) {}
      async connect(): Promise<PoolClientFace> {
        const database = String(this.config["database"] ?? "");
        return {
          async query(config: unknown) {
            const record = config as { readonly text?: string };
            if (record.text === "SELECT oid, typname FROM pg_type") {
              catalogReads.push(database);
              return { rows: typesByDatabase[database] ?? [] };
            }
            return {};
          },
          release() {
            // Nothing to return.
          },
        };
      }
      async end(): Promise<void> {
        // Nothing to close.
      }
      on(): unknown {
        return undefined;
      }
    },
    types: {
      getTypeParser: () => (value: unknown) => value,
      builtins: { TEXT: 25, INT4: 23 },
    },
  };
  return { driver, catalogReads };
}

describe("pool type names", () => {
  it("learns an extension type once per entry and merges it into typeNames(entryId)", async () => {
    const { driver, catalogReads } = fakeDriver({ d: [[9002, "vector"], [9003, "chat_role"]] });
    const pools = createPoolRegistry({ loadDriver: async () => driver });
    await pools.acquire(leaseOf("entry-1"));
    await pools.acquire(leaseOf("entry-1"));
    expect(catalogReads).toEqual(["d"]);

    const names = pools.typeNames("entry-1");
    expect(names.get(9002)).toBe("vector");
    expect(names.get(9003)).toBe("chat_role");
    expect(names.get(25)).toBe("text");
    // Without an entry the learned names are not mixed in.
    expect(pools.typeNames().get(9002)).toBeUndefined();
  });

  it("keeps each entry's names apart, because user OIDs are database-local", async () => {
    const { driver } = fakeDriver({ d: [[9002, "vector"]] });
    const pools = createPoolRegistry({ loadDriver: async () => driver });
    await pools.acquire(leaseOf("entry-1"));
    // A second entry on the same fake database still reads its own catalogue.
    await pools.acquire(leaseOf("entry-2"));
    expect(pools.typeNames("entry-1").get(9002)).toBe("vector");
    expect(pools.typeNames("entry-2").get(9002)).toBe("vector");
    await pools.release("entry-1");
    expect(pools.typeNames("entry-1").get(9002)).toBeUndefined();
    expect(pools.typeNames("entry-2").get(9002)).toBe("vector");
  });

  it("relearns the names when the entry starts pointing at another database", async () => {
    const { driver, catalogReads } = fakeDriver({
      db_a: [[9002, "vector"]],
      db_b: [[9002, "status_enum"]],
    });
    const pools = createPoolRegistry({ loadDriver: async () => driver });
    const leaseIn = (database: string): PoolLease => ({
      entryId: "entry-1",
      target: { host: "db", port: 5432, user: "u", password: "p", database, ssl: "disable" },
      readOnly: false,
    });
    await pools.acquire(leaseIn("db_a"));
    expect(pools.typeNames("entry-1").get(9002)).toBe("vector");

    await pools.acquire(leaseIn("db_b"));
    expect(catalogReads).toEqual(["db_a", "db_b"]);
    expect(pools.typeNames("entry-1").get(9002)).toBe("status_enum");
  });

  it("keeps the builtin table when the catalogue read fails", async () => {
    const driver: PoolDriverFace = {
      Pool: class {
        async connect(): Promise<PoolClientFace> {
          return {
            async query(config: unknown) {
              // The connection reset is not the subject here; only the
              // catalogue read refuses, the way a restricted role would.
              if ((config as { readonly text?: string }).text === "SELECT oid, typname FROM pg_type") {
                throw Object.assign(new Error("permission denied"), { code: "42501" });
              }
              return {};
            },
            release() {
              // Nothing to return.
            },
          };
        }
        async end(): Promise<void> {
          // Nothing to close.
        }
        on(): unknown {
          return undefined;
        }
      },
      types: { getTypeParser: () => (value: unknown) => value, builtins: { TEXT: 25 } },
    };
    const pools = createPoolRegistry({ loadDriver: async () => driver });
    await pools.acquire(leaseOf("entry-1"));
    expect(pools.typeNames("entry-1").get(25)).toBe("text");
    expect(pools.typeNames("entry-1").get(9002)).toBeUndefined();
  });
});
