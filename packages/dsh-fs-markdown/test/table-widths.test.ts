/**
 * The per-file table-column width store.
 *
 * The reading view lets a reader widen a squeezed GFM column and expects the
 * widths to survive a reopen, so they are cached per file path. What deserves
 * guarding is what happens to hostile storage: corrupt JSON, values written
 * under older bounds and hand-edited keys must read as absent rather than
 * crash the view or invent an intent nobody expressed. Storage is always
 * injected, never the global `localStorage`, which Node ships as a method-less
 * stub, so the doubles below are the whole storage surface.
 */
import { describe, expect, it } from "vitest";

import {
  TABLE_COLUMN_WIDTHS_KEY,
  clampTableColumnWidth,
  columnKeyAction,
  readTableWidths,
  resetTableColumnWidth,
  saveTableColumnWidth,
  type TableWidthStorage,
} from "../src/client/table-widths.ts";

/** An in-memory store double with the same three methods as localStorage. */
class MemoryStorage implements TableWidthStorage {
  readonly #entries = new Map<string, string>();

  getItem(key: string): string | null {
    return this.#entries.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.#entries.set(key, value);
  }

  removeItem(key: string): void {
    this.#entries.delete(key);
  }

  /** What is persisted under the widths key, for asserting the round trip. */
  raw(): string | null {
    return this.#entries.get(TABLE_COLUMN_WIDTHS_KEY) ?? null;
  }
}

/** A double that can be told to throw on named methods, like a browser refusing access. */
class RefusingStorage extends MemoryStorage {
  readonly #refuse = new Set<string>();

  /** Begin refusing these methods; seed the store before calling it. */
  refuse(...methods: readonly string[]): void {
    for (const method of methods) this.#refuse.add(method);
  }

  override getItem(key: string): string | null {
    if (this.#refuse.has("getItem")) throw new Error("storage refused");
    return super.getItem(key);
  }

  override setItem(key: string, value: string): void {
    if (this.#refuse.has("setItem")) throw new Error("storage refused");
    super.setItem(key, value);
  }

  override removeItem(key: string): void {
    if (this.#refuse.has("removeItem")) throw new Error("storage refused");
    super.removeItem(key);
  }
}

/** A store already holding `raw` under the widths key. */
function seeded(raw: string): MemoryStorage {
  const storage = new MemoryStorage();
  storage.setItem(TABLE_COLUMN_WIDTHS_KEY, raw);
  return storage;
}

describe("the storage key", () => {
  it("stays on the versioned literal, not a name a refactor might drift", () => {
    expect(TABLE_COLUMN_WIDTHS_KEY).toBe("dsh-fs-markdown:table-col-widths:v1");
  });
});

describe("clampTableColumnWidth", () => {
  it("keeps an in-range width, bounds inclusive", () => {
    expect(clampTableColumnWidth(48)).toBe(48);
    expect(clampTableColumnWidth(200)).toBe(200);
    expect(clampTableColumnWidth(960)).toBe(960);
  });

  it("pulls an outside width onto the range and a non-finite one to the floor", () => {
    expect(clampTableColumnWidth(10)).toBe(48);
    expect(clampTableColumnWidth(47.9)).toBe(48);
    expect(clampTableColumnWidth(2000)).toBe(960);
    expect(clampTableColumnWidth(960.5)).toBe(960);
    expect(clampTableColumnWidth(Number.NaN)).toBe(48);
    expect(clampTableColumnWidth(Number.POSITIVE_INFINITY)).toBe(48);
    expect(clampTableColumnWidth(Number.NEGATIVE_INFINITY)).toBe(48);
  });
});

describe("readTableWidths", () => {
  it("reads this file's column table out of the shared key", () => {
    expect(readTableWidths(seeded('{"a.md":{"0":100,"2":300}}'), "a.md")).toEqual({ 0: 100, 2: 300 });
  });

  it("keeps other files' widths out of this file's table", () => {
    const storage = seeded('{"a.md":{"0":100},"b.md":{"0":80}}');
    expect(readTableWidths(storage, "b.md")).toEqual({ 0: 80 });
    expect(readTableWidths(storage, "c.md")).toEqual({});
  });

  it("reads an absent store, key or path as an empty table", () => {
    expect(readTableWidths(null, "a.md")).toEqual({});
    expect(readTableWidths(undefined, "a.md")).toEqual({});
    expect(readTableWidths(new MemoryStorage(), "a.md")).toEqual({});
  });

  it("reads a store that refuses access as an empty table", () => {
    const refusing = new RefusingStorage();
    refusing.setItem(TABLE_COLUMN_WIDTHS_KEY, '{"a.md":{"0":100}}');
    refusing.refuse("getItem");
    expect(readTableWidths(refusing, "a.md")).toEqual({});
  });

  it("reads corrupt JSON as an empty table", () => {
    expect(readTableWidths(seeded("{not json"), "a.md")).toEqual({});
  });

  it("reads a non-object store value as an empty table", () => {
    expect(readTableWidths(seeded("[1,2]"), "a.md")).toEqual({});
    expect(readTableWidths(seeded("42"), "a.md")).toEqual({});
    expect(readTableWidths(seeded("null"), "a.md")).toEqual({});
    expect(readTableWidths(seeded('"widths"'), "a.md")).toEqual({});
  });

  it("reads a non-object path entry as an empty table", () => {
    expect(readTableWidths(seeded('{"a.md":[1]}'), "a.md")).toEqual({});
    expect(readTableWidths(seeded('{"a.md":7}'), "a.md")).toEqual({});
    expect(readTableWidths(seeded('{"a.md":null}'), "a.md")).toEqual({});
  });

  it("reads out-of-range and non-number widths as absent, not clamped", () => {
    const storage = seeded('{"a.md":{"0":10,"1":1000,"2":200}}');
    expect(readTableWidths(storage, "a.md")).toEqual({ 2: 200 });
    expect(readTableWidths(seeded('{"a.md":{"0":"100"}}'), "a.md")).toEqual({});
    // JSON overflows a huge exponent into Infinity, so finiteness matters too.
    expect(readTableWidths(seeded('{"a.md":{"0":1e999}}'), "a.md")).toEqual({});
  });

  it("ignores keys that are not column indices", () => {
    const storage = seeded('{"a.md":{"-1":100,"1.5":100,"x":100,"0":80}}');
    expect(readTableWidths(storage, "a.md")).toEqual({ 0: 80 });
  });
});

describe("saveTableColumnWidth", () => {
  it("always writes an explicit width, clamped and rounded", () => {
    const storage = new MemoryStorage();
    expect(saveTableColumnWidth(storage, "a.md", 1, 123.6)).toEqual({ 1: 124 });
    expect(JSON.parse(storage.raw() ?? "null")).toEqual({ "a.md": { "1": 124 } });
    // The bound itself is a legitimate intent, not a default to store sparsely.
    expect(saveTableColumnWidth(storage, "a.md", 0, 10)).toEqual({ 0: 48, 1: 124 });
    expect(JSON.parse(storage.raw() ?? "null")).toEqual({ "a.md": { "0": 48, "1": 124 } });
  });

  it("merges into the file's surviving widths and keeps other files intact", () => {
    const storage = seeded('{"a.md":{"0":100},"b.md":{"0":80}}');
    expect(saveTableColumnWidth(storage, "a.md", 2, 300)).toEqual({ 0: 100, 2: 300 });
    expect(JSON.parse(storage.raw() ?? "null")).toEqual({
      "a.md": { "0": 100, "2": 300 },
      "b.md": { "0": 80 },
    });
  });

  it("rebuilds the file's entry instead of patching bad data", () => {
    const storage = seeded('{"a.md":{"0":100,"x":9,"1":"120"},"b.md":{"0":80}}');
    expect(saveTableColumnWidth(storage, "a.md", 2, 300)).toEqual({ 0: 100, 2: 300 });
    expect(JSON.parse(storage.raw() ?? "null")).toEqual({
      "a.md": { "0": 100, "2": 300 },
      "b.md": { "0": 80 },
    });
    const corrupt = seeded('{"a.md":42}');
    expect(saveTableColumnWidth(corrupt, "a.md", 1, 120)).toEqual({ 1: 120 });
    expect(JSON.parse(corrupt.raw() ?? "null")).toEqual({ "a.md": { "1": 120 } });
  });

  it("returns the intended table when the store is absent or refusing", () => {
    expect(saveTableColumnWidth(null, "a.md", 1, 123.6)).toEqual({ 1: 124 });
    const refusing = new RefusingStorage();
    refusing.setItem(TABLE_COLUMN_WIDTHS_KEY, '{"a.md":{"0":100}}');
    refusing.refuse("setItem");
    expect(saveTableColumnWidth(refusing, "a.md", 1, 123.6)).toEqual({ 0: 100, 1: 124 });
  });
});

describe("resetTableColumnWidth", () => {
  it("drops one column and keeps the file's other widths", () => {
    const storage = seeded('{"a.md":{"0":100,"1":200}}');
    expect(resetTableColumnWidth(storage, "a.md", 0)).toEqual({ 1: 200 });
    expect(JSON.parse(storage.raw() ?? "null")).toEqual({ "a.md": { "1": 200 } });
  });

  it("drops the file's entry once its last width is reset", () => {
    const storage = seeded('{"a.md":{"0":100},"b.md":{"0":80}}');
    expect(resetTableColumnWidth(storage, "a.md", 0)).toEqual({});
    expect(JSON.parse(storage.raw() ?? "null")).toEqual({ "b.md": { "0": 80 } });
  });

  it("removes the key once the last file's last width is reset", () => {
    const storage = seeded('{"a.md":{"0":100}}');
    expect(resetTableColumnWidth(storage, "a.md", 0)).toEqual({});
    expect(storage.raw()).toBeNull();
  });

  it("reads a reset of an absent store, key or column as an empty or unchanged table", () => {
    expect(resetTableColumnWidth(null, "a.md", 0)).toEqual({});
    const empty = new MemoryStorage();
    expect(resetTableColumnWidth(empty, "a.md", 0)).toEqual({});
    expect(empty.raw()).toBeNull();
    const storage = seeded('{"a.md":{"0":100}}');
    expect(resetTableColumnWidth(storage, "a.md", 3)).toEqual({ 0: 100 });
    expect(JSON.parse(storage.raw() ?? "null")).toEqual({ "a.md": { "0": 100 } });
  });

  it("stays quiet when the removal is refused", () => {
    const refusing = new RefusingStorage();
    refusing.setItem(TABLE_COLUMN_WIDTHS_KEY, '{"a.md":{"0":100}}');
    refusing.refuse("removeItem");
    expect(resetTableColumnWidth(refusing, "a.md", 0)).toEqual({});
  });
});

describe("columnKeyAction", () => {
  it("keeps chords that carry a modifier with the host", () => {
    for (const key of ["ArrowLeft", "ArrowRight", "Home", "End", "Delete", "Backspace"]) {
      expect(columnKeyAction(key, true)).toBeNull();
    }
  });

  it("nudges by a step in the arrow's visual direction", () => {
    expect(columnKeyAction("ArrowLeft", false)).toEqual({ kind: "nudge", delta: -16 });
    expect(columnKeyAction("ArrowRight", false)).toEqual({ kind: "nudge", delta: 16 });
  });

  it("parks on the bounds and resets through the editing keys", () => {
    expect(columnKeyAction("Home", false)).toEqual({ kind: "min" });
    expect(columnKeyAction("End", false)).toEqual({ kind: "max" });
    expect(columnKeyAction("Delete", false)).toEqual({ kind: "reset" });
    expect(columnKeyAction("Backspace", false)).toEqual({ kind: "reset" });
  });

  it("ignores keys that are not column gestures", () => {
    for (const key of ["a", "Enter", "Escape", "PageUp", "Tab"]) {
      expect(columnKeyAction(key, false)).toBeNull();
    }
  });
});
