/**
 * The floating preference document.
 *
 * One boolean with a default that has to survive bad writes: the panel's
 * presentation is a global promise, so a corrupt document must leave the
 * floating default in force rather than quietly put the column back.
 */
import { describe, expect, it } from "vitest";

import {
  DEFAULT_SIDEBAR_FLOAT,
  readSidebarFloat,
  SIDEBAR_FLOAT_STORAGE_KEY,
  writeSidebarFloat,
  type SidebarFloatStorage,
} from "../src/client/sidebar-float.ts";

/** A storage backed by one map, plus the calls that failed. */
function memoryStorage(initial?: string): { storage: SidebarFloatStorage; entries: Map<string, string> } {
  const entries = new Map<string, string>();
  if (initial !== undefined) entries.set(SIDEBAR_FLOAT_STORAGE_KEY, initial);
  return {
    entries,
    storage: {
      getItem: (key) => entries.get(key) ?? null,
      setItem: (key, value) => {
        entries.set(key, value);
      },
    },
  };
}

describe("sidebar float preference", () => {
  it("floats by default when the document is missing or empty", () => {
    expect(readSidebarFloat(undefined)).toEqual(DEFAULT_SIDEBAR_FLOAT);
    expect(readSidebarFloat(memoryStorage().storage)).toEqual({ float: true });
    expect(readSidebarFloat(memoryStorage("").storage)).toEqual({ float: true });
    expect(DEFAULT_SIDEBAR_FLOAT).toEqual({ float: true });
  });

  it("reads an explicit false and ignores anything that is not a boolean", () => {
    expect(readSidebarFloat(memoryStorage('{"float":false}').storage)).toEqual({ float: false });
    for (const raw of ['{"float":"no"}', '{"float":0}', "[]", "null", "{oops}", '{"other":true}']) {
      expect(readSidebarFloat(memoryStorage(raw).storage)).toEqual(DEFAULT_SIDEBAR_FLOAT);
    }
  });

  it("round-trips a write and survives a refusing storage", () => {
    const { storage, entries } = memoryStorage();
    writeSidebarFloat(storage, { float: false });
    expect(entries.get(SIDEBAR_FLOAT_STORAGE_KEY)).toBe(JSON.stringify({ float: false }));
    expect(readSidebarFloat(storage)).toEqual({ float: false });

    const refusing: SidebarFloatStorage = {
      getItem: () => {
        throw new Error("no storage");
      },
      setItem: () => {
        throw new Error("no storage");
      },
    };
    expect(readSidebarFloat(refusing)).toEqual(DEFAULT_SIDEBAR_FLOAT);
    expect(() => writeSidebarFloat(refusing, { float: false })).not.toThrow();
    expect(() => writeSidebarFloat(undefined, { float: false })).not.toThrow();
  });
});
