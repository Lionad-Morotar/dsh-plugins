import { describe, expect, it } from "vitest";

import { resizeKeyAction } from "../src/keys.ts";

describe("resizeKeyAction", () => {
  it("maps horizontal arrows to size nudges", () => {
    expect(resizeKeyAction("ArrowLeft", false, "x")).toEqual({ kind: "nudge", delta: -16 });
    expect(resizeKeyAction("ArrowRight", false, "x")).toEqual({ kind: "nudge", delta: 16 });
  });

  it("maps vertical arrows to size nudges", () => {
    expect(resizeKeyAction("ArrowUp", false, "y")).toEqual({ kind: "nudge", delta: -16 });
    expect(resizeKeyAction("ArrowDown", false, "y")).toEqual({ kind: "nudge", delta: 16 });
  });

  it("maps home, end, and reset keys", () => {
    for (const axis of ["x", "y"] as const) {
      expect(resizeKeyAction("Home", false, axis)).toEqual({ kind: "min" });
      expect(resizeKeyAction("End", false, axis)).toEqual({ kind: "max" });
      expect(resizeKeyAction("Backspace", false, axis)).toEqual({ kind: "reset" });
      expect(resizeKeyAction("Delete", false, axis)).toEqual({ kind: "reset" });
    }
  });

  it("leaves modified and unknown keys to the caller", () => {
    expect(resizeKeyAction("ArrowLeft", true, "x")).toBeNull();
    expect(resizeKeyAction("Home", true, "x")).toBeNull();
    expect(resizeKeyAction("PageDown", false, "x")).toBeNull();
    expect(resizeKeyAction("ArrowLeft", false, "y")).toBeNull();
  });
});
