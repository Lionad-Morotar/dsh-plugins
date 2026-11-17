/**
 * The persisted switch for the IME watcher.
 *
 * One document, one reader, written by the settings page. These cases pin the
 * default (on — the behaviour a reader had before the switch existed), the
 * corrupt-document fallbacks, and the round trip an explicit off must survive,
 * because the gate re-reads this document on every menu-open: a wrong default
 * here would silently switch layouts for everyone.
 */
import { describe, expect, it } from "vitest";

import {
  DEFAULT_IME_SWITCH,
  IME_SWITCH_KEY,
  readImeSwitch,
  writeImeSwitch,
  type ImeSwitchStorage,
} from "../src/client/ime-switch-store.ts";

/** A storage backed by one map. */
function memoryStorage(initial?: string): { storage: ImeSwitchStorage; entries: Map<string, string> } {
  const entries = new Map<string, string>();
  if (initial !== undefined) entries.set(IME_SWITCH_KEY, initial);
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

describe("ime switch preference", () => {
  it("is on by default and ignores documents that are not a real answer", () => {
    expect(DEFAULT_IME_SWITCH).toEqual({ enabled: true });
    expect(readImeSwitch(undefined)).toEqual(DEFAULT_IME_SWITCH);
    expect(readImeSwitch(memoryStorage().storage)).toEqual(DEFAULT_IME_SWITCH);
    for (const raw of ["", "{", "[]", "null", '{"enabled":"false"}', '{"enabled":1}', '{"other":true}']) {
      expect(readImeSwitch(memoryStorage(raw).storage)).toEqual(DEFAULT_IME_SWITCH);
    }
  });

  it("round-trips an explicit false", () => {
    const { storage, entries } = memoryStorage();
    writeImeSwitch(storage, { enabled: false });
    expect(entries.get(IME_SWITCH_KEY)).toBe(JSON.stringify({ enabled: false }));
    expect(readImeSwitch(storage)).toEqual({ enabled: false });
  });

  it("keeps a written true true", () => {
    const { storage } = memoryStorage();
    writeImeSwitch(storage, { enabled: true });
    expect(readImeSwitch(storage)).toEqual({ enabled: true });
  });

  it("survives a storage that throws", () => {
    const throwing: ImeSwitchStorage = {
      getItem: () => {
        throw new Error("quota");
      },
      setItem: () => {
        throw new Error("quota");
      },
    };
    expect(readImeSwitch(throwing)).toEqual(DEFAULT_IME_SWITCH);
    expect(() => writeImeSwitch(throwing, { enabled: false })).not.toThrow();
  });
});
