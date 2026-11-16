/**
 * The remembered height of the floating terminal card.
 *
 * The card's default height is a viewport clamp; a drag is the only way to say
 * "taller than that". These cases pin what a stored document is allowed to
 * claim: nothing forms a height the reader never dialled, and the ceiling is
 * applied when the height is used rather than when it is saved, so a short
 * window cannot overwrite a tall window's choice.
 */
import { describe, expect, it } from "vitest";

import {
  clampDockHeight,
  DOCK_HEIGHT_STORAGE_KEY,
  DOCK_MIN_HEIGHT,
  readDockHeight,
  writeDockHeight,
  type DockHeightStorage,
} from "../src/client/dock-height.ts";

/** A storage backed by one map. */
function memoryStorage(initial?: string): { storage: DockHeightStorage; entries: Map<string, string> } {
  const entries = new Map<string, string>();
  if (initial !== undefined) entries.set(DOCK_HEIGHT_STORAGE_KEY, initial);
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

describe("dock height memory", () => {
  it("has no opinion when the document is missing, malformed or too small", () => {
    expect(readDockHeight(undefined)).toBeNull();
    expect(readDockHeight(memoryStorage().storage)).toBeNull();
    for (const raw of ["", "{", "[]", "null", '{"height":"300"}', '{"height":40}', '{"height":null}']) {
      expect(readDockHeight(memoryStorage(raw).storage)).toBeNull();
    }
  });

  it("round-trips a settled height", () => {
    const { storage, entries } = memoryStorage();
    writeDockHeight(storage, 412.4);
    expect(entries.get(DOCK_HEIGHT_STORAGE_KEY)).toBe(JSON.stringify({ height: 412 }));
    expect(readDockHeight(storage)).toBe(412);
  });

  it("bounds the height where it is used", () => {
    expect(clampDockHeight(600, 300)).toBe(300);
    expect(clampDockHeight(40, 300)).toBe(DOCK_MIN_HEIGHT);
    expect(clampDockHeight(240, undefined)).toBe(240);
    // A ceiling below the floor cannot shrink the card past usable.
    expect(clampDockHeight(240, 80)).toBe(DOCK_MIN_HEIGHT);
  });
});
