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
  hasOpenPopup,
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
    expect(isOutsideFloats(target(["[data-sidebar-right-expand]"]))).toBe(false);
    expect(isOutsideFloats(target([]))).toBe(true);
    expect(isOutsideFloats(null)).toBe(false);
    expect(FLOAT_SURFACE_SELECTOR).toContain("[data-dsh-float-surface]");
  });
});

describe("escape ownership", () => {
  /** A document stub whose matches answer the three visibility signals. */
  function doc(layers: readonly { hidden?: boolean; ariaHidden?: string; clientRects?: number }[]) {
    const nodes = layers.map(layer => ({
      hidden: layer.hidden === true,
      getAttribute: (name: string) => (name === "aria-hidden" ? (layer.ariaHidden ?? null) : null),
      getClientRects: () => ({ length: layer.clientRects ?? (layer.hidden === true ? 0 : 1) }),
    }));
    return {
      querySelector: () => nodes[0] ?? null,
      querySelectorAll: () => nodes,
    };
  }

  it("ignores a mounted-but-hidden layer", () => {
    expect(hasOpenPopup(doc([{ hidden: true }]))).toBe(false);
    expect(hasOpenPopup(doc([{ ariaHidden: "true" }]))).toBe(false);
    expect(hasOpenPopup(doc([{ clientRects: 0 }]))).toBe(false);
  });

  it("ignores a popup hidden by an ancestor or CSS visibility", () => {
    const underHiddenAncestor = { closest: () => ({}), checkVisibility: () => true };
    const cssHidden = { closest: () => null, checkVisibility: (options?: { visibilityProperty?: boolean }) => options?.visibilityProperty !== true };
    for (const layer of [underHiddenAncestor, cssHidden]) {
      expect(hasOpenPopup({ querySelector: () => layer, querySelectorAll: () => [layer] })).toBe(false);
    }
  });

  it("yields Escape to a layer that is on screen", () => {
    expect(hasOpenPopup(doc([{ clientRects: 1 }]))).toBe(true);
    expect(hasOpenPopup(doc([{ hidden: true }, { clientRects: 1 }]))).toBe(true);
  });

  it("reads a document that cannot enumerate matches", () => {
    const one = { querySelector: () => ({ hidden: true }) };
    expect(hasOpenPopup(one)).toBe(false);
    const none = { querySelector: () => null };
    expect(hasOpenPopup(none)).toBe(false);
  });
});
