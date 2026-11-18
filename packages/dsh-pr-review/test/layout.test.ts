/**
 * The split width and the overall height: persistence, clamping and keys.
 *
 * DOM-free rules, tested without a browser. The discipline is the terminal
 * dock's: a stored number is read as written (a width dragged on a wide panel
 * is not destroyed by a narrow one), bounded only where it is used, and a
 * corrupt or below-floor entry reads as absent so the shipped default stays
 * reachable.
 */
import { describe, expect, it } from "vitest";

import {
  OVERALL_HEIGHT_KEY,
  OVERALL_MIN_HEIGHT,
  SPLIT_MAX_WIDTH,
  SPLIT_MIN_WIDTH,
  SPLIT_WIDTH_KEY,
  clampOverallHeight,
  clampSplitWidth,
  dragReturnedToBase,
  overallCeiling,
  readOverallHeight,
  readSplitWidth,
  resetStoredPx,
  resizeKeyAction,
  saveOverallHeight,
  saveSplitWidth,
  splitCeiling,
  type LayoutStorage,
} from "../src/client/layout.ts";

/** An in-memory store with the three calls the module makes. */
function fakeStorage(seed: Record<string, string> = {}): LayoutStorage & { map: Map<string, string> } {
  const map = new Map(Object.entries(seed));
  return {
    map,
    getItem: key => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: key => {
      map.delete(key);
    },
  };
}

describe("reading the stored numbers", () => {
  it("reads a stored width and height as written, rounded", () => {
    const storage = fakeStorage({ [SPLIT_WIDTH_KEY]: "347", [OVERALL_HEIGHT_KEY]: "280.4" });
    expect(readSplitWidth(storage)).toBe(347);
    expect(readOverallHeight(storage)).toBe(280);
  });

  it("keeps a value above today's ceiling: the clamp belongs to use, not read", () => {
    const storage = fakeStorage({ [SPLIT_WIDTH_KEY]: "900", [OVERALL_HEIGHT_KEY]: "4000" });
    expect(readSplitWidth(storage)).toBe(900);
    expect(readOverallHeight(storage)).toBe(4000);
  });

  it("drops a corrupt shape back to the default", () => {
    for (const raw of ["", "   ", "abc", "{}", "[]", "NaN", "Infinity", "12px", "null"]) {
      const storage = fakeStorage({ [SPLIT_WIDTH_KEY]: raw, [OVERALL_HEIGHT_KEY]: raw });
      expect(readSplitWidth(storage), raw).toBeNull();
      expect(readOverallHeight(storage), raw).toBeNull();
    }
  });

  it("drops a value below the floor: it was written under different rules", () => {
    const storage = fakeStorage({ [SPLIT_WIDTH_KEY]: "100", [OVERALL_HEIGHT_KEY]: "40" });
    expect(readSplitWidth(storage)).toBeNull();
    expect(readOverallHeight(storage)).toBeNull();
    expect(readSplitWidth(fakeStorage({ [SPLIT_WIDTH_KEY]: "-5" }))).toBeNull();
    expect(readOverallHeight(fakeStorage({ [OVERALL_HEIGHT_KEY]: "0" }))).toBeNull();
  });

  it("reads absent as absent, and a refusing store as absent", () => {
    expect(readSplitWidth(fakeStorage())).toBeNull();
    expect(readOverallHeight(fakeStorage())).toBeNull();
    expect(readSplitWidth(null)).toBeNull();
    expect(readOverallHeight(undefined)).toBeNull();
    const refusing: LayoutStorage = {
      getItem: () => {
        throw new Error("private mode");
      },
      setItem: () => {
        throw new Error("private mode");
      },
      removeItem: () => {
        throw new Error("private mode");
      },
    };
    expect(readSplitWidth(refusing)).toBeNull();
    expect(readOverallHeight(refusing)).toBeNull();
  });
});

describe("the width clamp", () => {
  it("holds the queue inside the static bounds", () => {
    expect(clampSplitWidth(100, SPLIT_MAX_WIDTH)).toBe(SPLIT_MIN_WIDTH);
    expect(clampSplitWidth(900, SPLIT_MAX_WIDTH)).toBe(SPLIT_MAX_WIDTH);
    expect(clampSplitWidth(347.4, SPLIT_MAX_WIDTH)).toBe(347);
  });

  it("reserves the detail pane's floor when the panel is narrow", () => {
    // A 700px panel cannot afford a 520px queue and a 280px detail at once.
    const ceiling = splitCeiling(700);
    expect(ceiling).toBeLessThan(SPLIT_MAX_WIDTH);
    expect(clampSplitWidth(520, ceiling)).toBe(ceiling);
    expect(ceiling + 14 + 280).toBeLessThanOrEqual(700);
  });

  it("falls back to the static bound when nothing is laid out", () => {
    expect(splitCeiling(0)).toBe(SPLIT_MAX_WIDTH);
    expect(splitCeiling(1400)).toBe(SPLIT_MAX_WIDTH);
  });

  it("never lets the ceiling squeeze the queue below its own floor", () => {
    expect(splitCeiling(400)).toBe(SPLIT_MIN_WIDTH);
    expect(clampSplitWidth(300, splitCeiling(400))).toBe(SPLIT_MIN_WIDTH);
  });
});

describe("the height clamp", () => {
  it("holds the overall area above its floor and under the ceiling", () => {
    expect(clampOverallHeight(40, 540)).toBe(OVERALL_MIN_HEIGHT);
    expect(clampOverallHeight(900, 540)).toBe(540);
    expect(clampOverallHeight(280.4, 540)).toBe(280);
  });

  it("caps the area at the viewport share and the pane's reserve", () => {
    // 900px viewport: 60% is 540; an 800px pane reserves 200 for the review.
    expect(overallCeiling(800, 900)).toBe(540);
    // A short pane wins over the viewport share.
    expect(overallCeiling(500, 900)).toBe(300);
    // The floor wins when the pane can afford nothing.
    expect(overallCeiling(250, 900)).toBe(OVERALL_MIN_HEIGHT);
  });

  it("falls back to plausible sizes when nothing is laid out", () => {
    const ceiling = overallCeiling(0, 0);
    expect(ceiling).toBeGreaterThanOrEqual(OVERALL_MIN_HEIGHT);
    expect(Number.isFinite(ceiling)).toBe(true);
  });
});

describe("writing and resetting", () => {
  it("persists a settled width and height, clamped to the static bounds", () => {
    const storage = fakeStorage();
    expect(saveSplitWidth(storage, 460)).toBe(460);
    expect(storage.map.get(SPLIT_WIDTH_KEY)).toBe("460");
    expect(saveSplitWidth(storage, 5000)).toBe(SPLIT_MAX_WIDTH);
    expect(saveOverallHeight(storage, 280)).toBe(280);
    expect(storage.map.get(OVERALL_HEIGHT_KEY)).toBe("280");
    expect(saveOverallHeight(storage, 10)).toBe(OVERALL_MIN_HEIGHT);
  });

  it("a refusing store loses only the memory, not the gesture", () => {
    const refusing: LayoutStorage = {
      getItem: () => null,
      setItem: () => {
        throw new Error("private mode");
      },
      removeItem: () => {
        throw new Error("private mode");
      },
    };
    expect(saveSplitWidth(refusing, 460)).toBe(460);
    expect(saveOverallHeight(refusing, 280)).toBe(280);
    expect(() => resetStoredPx(refusing, SPLIT_WIDTH_KEY)).not.toThrow();
  });

  it("reset removes the entry so the default returns on the next mount", () => {
    const storage = fakeStorage({ [SPLIT_WIDTH_KEY]: "460", [OVERALL_HEIGHT_KEY]: "280" });
    resetStoredPx(storage, SPLIT_WIDTH_KEY);
    resetStoredPx(storage, OVERALL_HEIGHT_KEY);
    expect(readSplitWidth(storage)).toBeNull();
    expect(readOverallHeight(storage)).toBeNull();
  });
});

describe("the separator's keys", () => {
  it("nudges along the axis and jumps to the bounds", () => {
    expect(resizeKeyAction("ArrowRight", false, "x")).toEqual({ kind: "nudge", delta: 16 });
    expect(resizeKeyAction("ArrowLeft", false, "x")).toEqual({ kind: "nudge", delta: -16 });
    // The overall handle sits under the area: down grows it, up shrinks it.
    expect(resizeKeyAction("ArrowDown", false, "y")).toEqual({ kind: "nudge", delta: 16 });
    expect(resizeKeyAction("ArrowUp", false, "y")).toEqual({ kind: "nudge", delta: -16 });
    expect(resizeKeyAction("Home", false, "x")).toEqual({ kind: "min" });
    expect(resizeKeyAction("End", false, "y")).toEqual({ kind: "max" });
  });

  it("the cross-axis arrows, chords and foreign keys stay with the host", () => {
    expect(resizeKeyAction("ArrowUp", false, "x")).toBeNull();
    expect(resizeKeyAction("ArrowRight", false, "y")).toBeNull();
    expect(resizeKeyAction("ArrowRight", true, "x")).toBeNull();
    expect(resizeKeyAction("a", false, "x")).toBeNull();
  });

  it("Delete and Backspace reset on both axes", () => {
    expect(resizeKeyAction("Delete", false, "x")).toEqual({ kind: "reset" });
    expect(resizeKeyAction("Backspace", false, "y")).toEqual({ kind: "reset" });
  });
});

describe("a drag that lands where it began", () => {
  it("reads as no new intent after rounding", () => {
    expect(dragReturnedToBase(400.2, 400.4)).toBe(true);
    expect(dragReturnedToBase(430, 400)).toBe(false);
  });
});
