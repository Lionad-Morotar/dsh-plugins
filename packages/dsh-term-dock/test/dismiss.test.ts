/**
 * The outside-click preference the terminal shares with the floating right panel.
 *
 * The terminal never writes this document. These cases pin the two things that
 * make that safe: a missing document resolves to "on", and anything that is not
 * a boolean leaves the default in force.
 */
import { describe, expect, it } from "vitest";

import {
  DEFAULT_DISMISS_OUTSIDE,
  FLOAT_DISMISS_STORAGE_KEY,
  FLOAT_SURFACE_SELECTOR,
  isOutsideFloats,
  readDismissOutside,
} from "../src/client/dismiss.ts";

/** A storage backed by one map. */
function memoryStorage(initial?: string): { getItem(key: string): string | null } {
  const entries = new Map<string, string>();
  if (initial !== undefined) entries.set(FLOAT_DISMISS_STORAGE_KEY, initial);
  return { getItem: (key) => entries.get(key) ?? null };
}

/** A target that reports which selectors it sits inside. */
function target(matches: readonly string[]): EventTarget {
  return {
    closest: (selector: string) => (matches.some(match => selector.includes(match)) ? { selector } : null),
  } as unknown as EventTarget;
}

describe("terminal dismissal preference", () => {
  it("dismisses when the document is missing or malformed", () => {
    expect(DEFAULT_DISMISS_OUTSIDE).toBe(true);
    expect(readDismissOutside(undefined)).toBe(true);
    expect(readDismissOutside(memoryStorage())).toBe(true);
    for (const raw of ["", "{", "[]", "null", '{"dismissOnOutsideClick":"no"}']) {
      expect(readDismissOutside(memoryStorage(raw))).toBe(true);
    }
  });

  it("honours an explicit false and a refusing storage", () => {
    expect(readDismissOutside(memoryStorage('{"dismissOnOutsideClick":false}'))).toBe(false);
    const refusing = {
      getItem: () => {
        throw new Error("no storage");
      },
    };
    expect(readDismissOutside(refusing)).toBe(true);
  });

  it("treats another float and any popup as inside", () => {
    expect(isOutsideFloats(target(["[data-dsh-float-surface]"]))).toBe(false);
    expect(isOutsideFloats(target(["[role=\"menu\"]"]))).toBe(false);
    expect(isOutsideFloats(target([]))).toBe(true);
    expect(isOutsideFloats(null)).toBe(false);
    expect(FLOAT_SURFACE_SELECTOR).toContain("[data-dsh-float-surface]");
  });
});
