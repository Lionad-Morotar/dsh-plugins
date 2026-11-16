/**
 * The shared outside-click preference.
 *
 * One document, two floating surfaces: the panel here and the terminal in
 * `dsh-term-dock`. These cases pin the default (on), the corrupt-document
 * fallback, and the "another float is not outside" rule that keeps the pair
 * usable together.
 */
import { describe, expect, it } from "vitest";

import {
  DEFAULT_FLOAT_DISMISS,
  FLOAT_DISMISS_STORAGE_KEY,
  isOutsideFloats,
  readFloatDismiss,
  writeFloatDismiss,
  type FloatDismissStorage,
} from "../src/client/float-dismiss.ts";

/** A storage backed by one map. */
function memoryStorage(initial?: string): { storage: FloatDismissStorage; entries: Map<string, string> } {
  const entries = new Map<string, string>();
  if (initial !== undefined) entries.set(FLOAT_DISMISS_STORAGE_KEY, initial);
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

/** A stand-in for an event target, answering `closest` from a fixed chain. */
function target(matches: readonly string[]): EventTarget {
  return {
    // The production selector is one comma-joined string; a stand-in matches
    // when its query contains one of the selectors this target "is inside".
    closest: (selector: string) => (matches.some(match => selector.includes(match)) ? { selector } : null),
  } as unknown as EventTarget;
}

describe("float dismiss preference", () => {
  it("dismisses by default and ignores documents that are not a real answer", () => {
    expect(DEFAULT_FLOAT_DISMISS).toEqual({ dismissOnOutsideClick: true });
    expect(readFloatDismiss(undefined)).toEqual(DEFAULT_FLOAT_DISMISS);
    expect(readFloatDismiss(memoryStorage().storage)).toEqual(DEFAULT_FLOAT_DISMISS);
    for (const raw of ["", "{", "[]", "null", '{"dismissOnOutsideClick":"yes"}', '{"other":true}']) {
      expect(readFloatDismiss(memoryStorage(raw).storage)).toEqual(DEFAULT_FLOAT_DISMISS);
    }
  });

  it("round-trips an explicit false", () => {
    const { storage, entries } = memoryStorage();
    writeFloatDismiss(storage, { dismissOnOutsideClick: false });
    expect(entries.get(FLOAT_DISMISS_STORAGE_KEY)).toBe(JSON.stringify({ dismissOnOutsideClick: false }));
    expect(readFloatDismiss(storage)).toEqual({ dismissOnOutsideClick: false });
  });

  it("counts a click on another float, a popup or a non-element as inside", () => {
    const selector = "[data-dsh-float-surface]";
    expect(isOutsideFloats(target([selector]))).toBe(false);
    expect(isOutsideFloats(target(["[role=\"menu\"]"]))).toBe(false);
    expect(isOutsideFloats(target(["[data-side]"]))).toBe(false);
    expect(isOutsideFloats(target([]))).toBe(true);
    expect(isOutsideFloats(null)).toBe(false);
    expect(isOutsideFloats({} as EventTarget)).toBe(false);
  });
});
