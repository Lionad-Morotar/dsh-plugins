/**
 * The floating terminal card's geometry.
 *
 * These are the promises a reader can see: the card is centred on the
 * conversation column, it stops above the composer row instead of covering it,
 * and it never grows past the top of the frame.
 */
import { describe, expect, it } from "vitest";

import { dockFrame, type DockFrameInput } from "../src/client/frame.ts";

/** A 1512-wide frame with the conversation column between the sidebar and the edge. */
const base: DockFrameInput = {
  column: { left: 280, width: 1232 },
  anchorTop: 980,
  viewportHeight: 1200,
  inset: 16,
  gap: 8,
  minWidth: 420,
  topInset: 24,
};

describe("dockFrame", () => {
  it("insets the card inside the column and lifts it above the composer row", () => {
    expect(dockFrame(base)).toEqual({ left: 296, width: 1200, bottom: 228, maxHeight: 948 });
  });

  it("stops shrinking at the minimum width and keeps the column's left edge", () => {
    const narrow = dockFrame({ ...base, column: { left: 280, width: 360 } });
    expect(narrow.width).toBe(420);
    expect(narrow.left).toBe(296);
  });

  it("rounds measured fractions instead of leaking them into the style", () => {
    const frame = dockFrame({ ...base, column: { left: 280.4, width: 1231.6 }, anchorTop: 979.6 });
    expect(frame.left).toBe(296);
    expect(frame.width).toBe(1200);
    expect(frame.bottom).toBe(228);
  });

  it("never pushes the card below the viewport or past the frame's top", () => {
    const pinned = dockFrame({ ...base, anchorTop: 1200, viewportHeight: 1200 });
    expect(pinned.bottom).toBe(8);
    expect(pinned.maxHeight).toBe(1168);
    const tall = dockFrame({ ...base, anchorTop: 100, viewportHeight: 600 });
    expect(tall.maxHeight).toBeGreaterThanOrEqual(120);
  });
});
