import { describe, expect, it } from "vitest";

import { beginResize, dragReturnedToBase, type ResizeBounds } from "../src/session.ts";

const bounds: ResizeBounds = { min: 200, max: 400 };

describe("beginResize", () => {
  it("clamps movement and reports the visual overflow", () => {
    const session = beginResize({ base: 300, rest: 300, bounds, limit: 16 });

    expect(session.move(250)).toEqual({ value: 250, overdraft: 0, elastic: 0 });
    expect(session.move(180)).toMatchObject({ value: 200, overdraft: -20 });
    expect(session.move(180).elastic).toBeCloseTo(-16 * (20 / 36));
    expect(session.move(450)).toMatchObject({ value: 400, overdraft: 50 });
    expect(session.move(450).elastic).toBeCloseTo(16 * (50 / 66));
  });

  it("restores when the release returns to the rendered base", () => {
    const session = beginResize({ base: 300.4, rest: null, bounds });

    expect(session.finish(300.49)).toEqual({ kind: "restore" });
    expect(session.finish(300.49)).toEqual({ kind: "restore" });
    expect(session.move(350)).toEqual({ value: 0, overdraft: 0, elastic: 0 });
  });

  it("commits the clamped value when the release changes size", () => {
    const session = beginResize({ base: 300, rest: 300, bounds });

    expect(session.finish(450)).toEqual({ kind: "commit", value: 400 });
    expect(session.finish(200)).toEqual({ kind: "commit", value: 400 });
    expect(session.cancel()).toEqual({ kind: "commit", value: 400 });
  });

  it("keeps cancel idempotent after the session is closed", () => {
    const session = beginResize({ base: 300, rest: 300, bounds });

    expect(session.cancel()).toEqual({ kind: "cancel" });
    expect(session.cancel()).toEqual({ kind: "cancel" });
    expect(session.finish(350)).toEqual({ kind: "cancel" });
    expect(session.move(350)).toEqual({ value: 0, overdraft: 0, elastic: 0 });
  });

  it("compares drag values after rounding", () => {
    expect(dragReturnedToBase(100.49, 100.4)).toBe(true);
    expect(dragReturnedToBase(100.5, 100.4)).toBe(false);
  });
});
