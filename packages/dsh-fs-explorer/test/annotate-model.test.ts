import { describe, expect, it } from "vitest";

import {
  DEFAULT_STYLE,
  commitOp,
  containRect,
  emptyHistory,
  makeOp,
  nextSerial,
  normalizeStyle,
  redoOp,
  thinPencil,
  toNatural,
  undoOp,
  type AnnotateGeom,
  type AnnotateTool,
} from "../src/client/annotate-model.ts";

const box: AnnotateGeom = { kind: "box", x: 10, y: 20, w: 100, h: 50 };
const segment: AnnotateGeom = { kind: "segment", from: { x: 0, y: 0 }, to: { x: 30, y: 40 } };
const points: AnnotateGeom = { kind: "points", points: [{ x: 0, y: 0 }, { x: 10, y: 0 }] };
const text: AnnotateGeom = { kind: "text", at: { x: 5, y: 6 }, text: "hello" };
const serial: AnnotateGeom = { kind: "serial", at: { x: 5, y: 6 }, n: 1 };

describe("normalizeStyle", () => {
  it("answers the spec defaults for every tool, keeping only the relevant subset", () => {
    expect(DEFAULT_STYLE).toEqual({
      shape: "rect",
      fill: false,
      dash: "solid",
      width: 3,
      radius: 0,
      color: "#e5484d",
      size: 28,
    });
    expect(normalizeStyle("shape")).toEqual({
      shape: "rect",
      fill: false,
      dash: "solid",
      width: 3,
      radius: 0,
      color: "#e5484d",
    });
    expect(normalizeStyle("pencil")).toEqual({ dash: "solid", width: 3, color: "#e5484d" });
    expect(normalizeStyle("arrow")).toEqual({ dash: "solid", width: 3, color: "#e5484d" });
    expect(normalizeStyle("text")).toEqual({ color: "#e5484d", size: 28 });
    expect(normalizeStyle("serial")).toEqual({ color: "#e5484d", size: 28 });
  });

  it("keeps valid values and drops the fields a tool never reads", () => {
    expect(
      normalizeStyle("shape", {
        shape: "ellipse",
        fill: true,
        dash: "dashed",
        width: 5,
        radius: 8,
        color: "#00ff00",
        size: 40,
      }),
    ).toEqual({ shape: "ellipse", fill: true, dash: "dashed", width: 5, color: "#00ff00" });
    expect(normalizeStyle("pencil", { shape: "ellipse", fill: true, radius: 8, size: 40, dash: "dotted", width: 2, color: "#123456" })).toEqual({
      dash: "dotted",
      width: 2,
      color: "#123456",
    });
    expect(normalizeStyle("text", { color: "#123456", size: 32, width: 9, dash: "dashed" })).toEqual({
      color: "#123456",
      size: 32,
    });
    expect(normalizeStyle("serial", { size: 18 })).toEqual({ color: "#e5484d", size: 18 });
  });

  it("carries radius only on a rect and fill only on closed shapes", () => {
    expect(normalizeStyle("shape", { shape: "rect", radius: 8 })).toEqual({
      shape: "rect",
      fill: false,
      dash: "solid",
      width: 3,
      radius: 8,
      color: "#e5484d",
    });
    expect(normalizeStyle("shape", { shape: "ellipse", radius: 8 })).toEqual({
      shape: "ellipse",
      fill: false,
      dash: "solid",
      width: 3,
      color: "#e5484d",
    });
    expect(normalizeStyle("shape", { shape: "line", radius: 8, fill: true })).toEqual({
      shape: "line",
      dash: "solid",
      width: 3,
      color: "#e5484d",
    });
  });

  it("falls back per field on unknown values, not to a wholesale reset", () => {
    expect(
      normalizeStyle("shape", {
        shape: "hexagon",
        fill: "yes",
        dash: "wavy",
        width: -2,
        radius: -1,
        color: 42,
        size: 0,
      }),
    ).toEqual({ shape: "rect", fill: false, dash: "solid", width: 3, radius: 0, color: "#e5484d" });
    expect(normalizeStyle("shape", { color: "#00ff00", width: Number.NaN })).toEqual({
      shape: "rect",
      fill: false,
      dash: "solid",
      width: 3,
      radius: 0,
      color: "#00ff00",
    });
    expect(normalizeStyle("text", { color: "", size: -4 })).toEqual({ color: "#e5484d", size: 28 });
    expect(normalizeStyle("text", { color: "   ", size: Number.POSITIVE_INFINITY })).toEqual({
      color: "#e5484d",
      size: 28,
    });
  });

  it("treats non-record input as absent", () => {
    const defaults = normalizeStyle("shape");
    expect(normalizeStyle("shape", null)).toEqual(defaults);
    expect(normalizeStyle("shape", "red")).toEqual(defaults);
    expect(normalizeStyle("shape", 7)).toEqual(defaults);
    expect(normalizeStyle("shape", ["rect"])).toEqual(defaults);
  });
});

describe("makeOp", () => {
  it("builds an op with the tool's normalized style subset", () => {
    expect(makeOp("s1", "shape", box)).toEqual({
      id: "s1",
      tool: "shape",
      style: { shape: "rect", fill: false, dash: "solid", width: 3, radius: 0, color: "#e5484d" },
      geom: box,
    });
    expect(makeOp("t1", "text", text, { color: "#00ff00", width: "thick" })).toEqual({
      id: "t1",
      tool: "text",
      style: { color: "#00ff00", size: 28 },
      geom: text,
    });
  });

  it("accepts the geometry each tool draws and refuses the rest", () => {
    expect(makeOp("a", "shape", box).geom).toEqual(box);
    expect(makeOp("b", "shape", segment, { shape: "line" }).geom).toEqual(segment);
    expect(makeOp("c", "arrow", segment).geom).toEqual(segment);
    expect(makeOp("d", "pencil", points).geom).toEqual(points);
    expect(makeOp("e", "text", text).geom).toEqual(text);
    expect(makeOp("f", "serial", serial).geom).toEqual(serial);

    const mismatched: ReadonlyArray<readonly [AnnotateTool, AnnotateGeom, unknown]> = [
      ["shape", segment, undefined],
      ["shape", box, { shape: "line" }],
      ["shape", segment, { shape: "rect" }],
      ["arrow", box, undefined],
      ["pencil", segment, undefined],
      ["text", points, undefined],
      ["serial", box, undefined],
    ];
    for (const [tool, geom, style] of mismatched) {
      expect(() => makeOp("x", tool, geom, style)).toThrow();
    }
  });

  it("refuses an empty identity, an empty text and a serial number that is not a positive integer", () => {
    expect(() => makeOp("", "shape", box)).toThrow();
    expect(() => makeOp("  ", "shape", box)).toThrow();
    expect(() => makeOp("x", "text", { kind: "text", at: { x: 0, y: 0 }, text: "" })).toThrow();
    expect(() => makeOp("x", "text", { kind: "text", at: { x: 0, y: 0 }, text: "   " })).toThrow();
    for (const n of [0, -1, 1.5]) {
      expect(() => makeOp("x", "serial", { kind: "serial", at: { x: 0, y: 0 }, n })).toThrow();
    }
  });

  it("copies the pencil point list so later edits to the input cannot rewrite a committed stroke", () => {
    const input = [{ x: 0, y: 0 }, { x: 10, y: 0 }];
    const op = makeOp("p1", "pencil", { kind: "points", points: input });
    input.push({ x: 99, y: 99 });
    expect(op.geom).toEqual({ kind: "points", points: [{ x: 0, y: 0 }, { x: 10, y: 0 }] });
  });
});

describe("history", () => {
  const a = makeOp("a", "shape", box);
  const b = makeOp("b", "arrow", segment);
  const c = makeOp("c", "pencil", points);

  it("starts empty and commits append in draw order", () => {
    const h0 = emptyHistory();
    expect(h0).toEqual({ ops: [], redo: [] });
    const h2 = commitOp(commitOp(h0, a), b);
    expect(h2.ops).toEqual([a, b]);
    expect(h2.redo).toEqual([]);
  });

  it("undo moves the last op onto the redo stack, most recently undone first", () => {
    const h3 = commitOp(commitOp(commitOp(emptyHistory(), a), b), c);
    const u1 = undoOp(h3);
    expect(u1.ops).toEqual([a, b]);
    expect(u1.redo).toEqual([c]);
    expect(u1.redo[0]).toBe(c);
    const u2 = undoOp(u1);
    expect(u2.ops).toEqual([a]);
    expect(u2.redo).toEqual([b, c]);
  });

  it("redo restores undone ops in their original draw order", () => {
    const u2 = undoOp(undoOp(commitOp(commitOp(commitOp(emptyHistory(), a), b), c)));
    const r1 = redoOp(u2);
    expect(r1.ops).toEqual([a, b]);
    expect(r1.redo).toEqual([c]);
    const r2 = redoOp(r1);
    expect(r2.ops).toEqual([a, b, c]);
    expect(r2.redo).toEqual([]);
  });

  it("a commit after an undo discards the redo stack: commit undo commit redo", () => {
    const h2 = commitOp(commitOp(emptyHistory(), a), b);
    const u1 = undoOp(h2);
    expect(u1.redo).toEqual([b]);
    const h4 = commitOp(u1, c);
    expect(h4.ops).toEqual([a, c]);
    expect(h4.redo).toEqual([]);
    expect(redoOp(h4)).toBe(h4);
    expect(redoOp(h4).ops).toEqual([a, c]);
  });

  it("undo and redo on an empty stack are no-ops returning the same history", () => {
    const h0 = emptyHistory();
    expect(undoOp(h0)).toBe(h0);
    expect(redoOp(h0)).toBe(h0);
    const h1 = commitOp(h0, a);
    expect(redoOp(h1)).toBe(h1);
    const u1 = undoOp(h1);
    expect(undoOp(u1)).toBe(u1);
  });

  it("leaves every input history untouched", () => {
    const h2 = commitOp(commitOp(emptyHistory(), a), b);
    const u1 = undoOp(h2);
    commitOp(u1, c);
    redoOp(u1);
    undoOp(h2);
    expect(h2.ops).toEqual([a, b]);
    expect(h2.redo).toEqual([]);
    expect(u1.ops).toEqual([a]);
    expect(u1.redo).toEqual([b]);
  });
});

describe("nextSerial", () => {
  const numbered = (n: number) => makeOp(`s${String(n)}`, "serial", { kind: "serial", at: { x: 0, y: 0 }, n });

  it("starts at 1 when nothing is drawn and when no serial stroke exists", () => {
    expect(nextSerial([])).toBe(1);
    expect(nextSerial([makeOp("a", "shape", box), makeOp("b", "pencil", points)])).toBe(1);
  });

  it("is one past the largest number present, not the last drawn", () => {
    expect(nextSerial([numbered(2), numbered(1)])).toBe(3);
    expect(nextSerial([numbered(5)])).toBe(6);
    expect(nextSerial([makeOp("a", "shape", box), numbered(2), makeOp("b", "pencil", points), numbered(1)])).toBe(3);
  });

  it("falls back after undo and interleaves without holes or duplicate numbers", () => {
    const h3 = commitOp(commitOp(commitOp(emptyHistory(), numbered(1)), numbered(2)), numbered(3));
    expect(nextSerial(h3.ops)).toBe(4);
    const u1 = undoOp(h3);
    expect(nextSerial(u1.ops)).toBe(3);
    const u2 = undoOp(u1);
    expect(nextSerial(u2.ops)).toBe(2);
    const r1 = redoOp(u2);
    expect(nextSerial(r1.ops)).toBe(3);
    const regrown = commitOp(r1, numbered(nextSerial(r1.ops)));
    expect(regrown.ops.map(op => op.geom.kind === "serial" && op.geom.n)).toEqual([1, 2, 3]);
    expect(nextSerial(regrown.ops)).toBe(4);
    const branched = commitOp(undoOp(undoOp(regrown)), numbered(nextSerial(undoOp(undoOp(regrown)).ops)));
    expect(branched.ops.map(op => op.geom.kind === "serial" && op.geom.n)).toEqual([1, 2]);
    expect(nextSerial(branched.ops)).toBe(3);
  });
});

describe("containRect", () => {
  it("letterboxes a landscape image with equal top and bottom margins", () => {
    expect(containRect({ w: 1000, h: 500 }, { w: 800, h: 800 })).toEqual({ x: 0, y: 200, w: 800, h: 400 });
  });

  it("letterboxes a portrait image with equal left and right margins", () => {
    expect(containRect({ w: 500, h: 1000 }, { w: 800, h: 800 })).toEqual({ x: 200, y: 0, w: 400, h: 800 });
  });

  it("fills the box exactly when the aspect ratios match, up or down", () => {
    expect(containRect({ w: 800, h: 600 }, { w: 800, h: 600 })).toEqual({ x: 0, y: 0, w: 800, h: 600 });
    expect(containRect({ w: 400, h: 300 }, { w: 800, h: 600 })).toEqual({ x: 0, y: 0, w: 800, h: 600 });
    expect(containRect({ w: 1600, h: 1200 }, { w: 400, h: 300 })).toEqual({ x: 0, y: 0, w: 400, h: 300 });
    expect(containRect({ w: 300, h: 200 }, { w: 150, h: 100 })).toEqual({ x: 0, y: 0, w: 150, h: 100 });
  });

  it("answers a zero rect for degenerate sizes so the overlay draws nothing", () => {
    const zero = { x: 0, y: 0, w: 0, h: 0 };
    expect(containRect({ w: 0, h: 500 }, { w: 800, h: 800 })).toEqual(zero);
    expect(containRect({ w: 1000, h: 500 }, { w: 0, h: 800 })).toEqual(zero);
    expect(containRect({ w: -1, h: 500 }, { w: 800, h: 800 })).toEqual(zero);
    expect(containRect({ w: 1000, h: Number.NaN }, { w: 800, h: 800 })).toEqual(zero);
  });
});

describe("toNatural", () => {
  const landscape = { x: 0, y: 200, w: 800, h: 400 };
  const natural = { w: 1000, h: 500 };

  it("maps the display center and corners back to natural pixels", () => {
    expect(toNatural({ x: 400, y: 400 }, landscape, natural)).toEqual({ x: 500, y: 250 });
    expect(toNatural({ x: 0, y: 200 }, landscape, natural)).toEqual({ x: 0, y: 0 });
    expect(toNatural({ x: 800, y: 600 }, landscape, natural)).toEqual({ x: 1000, y: 500 });
  });

  it("maps portrait letterbox points back to natural pixels", () => {
    const portrait = { x: 200, y: 0, w: 400, h: 800 };
    const portraitNatural = { w: 500, h: 1000 };
    expect(toNatural({ x: 200, y: 0 }, portrait, portraitNatural)).toEqual({ x: 0, y: 0 });
    expect(toNatural({ x: 600, y: 800 }, portrait, portraitNatural)).toEqual({ x: 500, y: 1000 });
    expect(toNatural({ x: 400, y: 400 }, portrait, portraitNatural)).toEqual({ x: 250, y: 500 });
  });

  it("clamps pointers in the letterbox margins and beyond onto the image edges", () => {
    expect(toNatural({ x: 400, y: 100 }, landscape, natural)).toEqual({ x: 500, y: 0 });
    expect(toNatural({ x: 400, y: 700 }, landscape, natural)).toEqual({ x: 500, y: 500 });
    expect(toNatural({ x: -50, y: 400 }, landscape, natural)).toEqual({ x: 0, y: 250 });
    expect(toNatural({ x: 900, y: 400 }, landscape, natural)).toEqual({ x: 1000, y: 250 });
  });

  it("scales a downscaled display and is the identity at natural size", () => {
    expect(toNatural({ x: 75, y: 50 }, { x: 0, y: 0, w: 150, h: 100 }, { w: 300, h: 200 })).toEqual({ x: 150, y: 100 });
    expect(toNatural({ x: 123, y: 456 }, { x: 0, y: 0, w: 800, h: 600 }, { w: 800, h: 600 })).toEqual({ x: 123, y: 456 });
  });

  it("answers the origin for a degenerate rect", () => {
    expect(toNatural({ x: 400, y: 400 }, { x: 0, y: 0, w: 0, h: 0 }, natural)).toEqual({ x: 0, y: 0 });
  });
});

describe("thinPencil", () => {
  it("keeps an empty list, a single point and both endpoints of a two-point stroke", () => {
    expect(thinPencil([])).toEqual([]);
    expect(thinPencil([{ x: 3, y: 4 }])).toEqual([{ x: 3, y: 4 }]);
    expect(thinPencil([{ x: 0, y: 0 }, { x: 0.1, y: 0 }])).toEqual([{ x: 0, y: 0 }, { x: 0.1, y: 0 }]);
  });

  it("drops internal points closer than half a natural pixel to the last kept point", () => {
    expect(thinPencil([{ x: 0, y: 0 }, { x: 0.3, y: 0 }, { x: 0.6, y: 0 }, { x: 1, y: 0 }])).toEqual([
      { x: 0, y: 0 },
      { x: 0.6, y: 0 },
      { x: 1, y: 0 },
    ]);
    expect(thinPencil([{ x: 0, y: 0 }, { x: 0.49, y: 0 }, { x: 2, y: 0 }])).toEqual([{ x: 0, y: 0 }, { x: 2, y: 0 }]);
    expect(thinPencil([{ x: 0, y: 0 }, { x: 0.1, y: 0.1 }, { x: 0.2, y: 0.2 }, { x: 3, y: 4 }])).toEqual([
      { x: 0, y: 0 },
      { x: 3, y: 4 },
    ]);
  });

  it("keeps a point exactly half a pixel away, measured diagonally", () => {
    expect(thinPencil([{ x: 0, y: 0 }, { x: 0.4, y: 0.3 }, { x: 2, y: 0 }])).toEqual([
      { x: 0, y: 0 },
      { x: 0.4, y: 0.3 },
      { x: 2, y: 0 },
    ]);
  });

  it("always keeps the final point even when it sits close to the last kept one", () => {
    expect(thinPencil([{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1.2, y: 0 }])).toEqual([
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1.2, y: 0 },
    ]);
  });

  it("copies the input so later pushes cannot rewrite the result", () => {
    const input = [{ x: 0, y: 0 }, { x: 10, y: 0 }];
    const out = thinPencil(input);
    input.push({ x: 99, y: 99 });
    expect(out).toEqual([{ x: 0, y: 0 }, { x: 10, y: 0 }]);
  });
});

describe("makeOp pencil thinning", () => {
  it("thins the point list at construction so every committed stroke is already sparse", () => {
    const op = makeOp("p", "pencil", { kind: "points", points: [{ x: 0, y: 0 }, { x: 0.2, y: 0 }, { x: 1, y: 0 }] });
    expect(op.geom).toEqual({ kind: "points", points: [{ x: 0, y: 0 }, { x: 1, y: 0 }] });
  });
});
