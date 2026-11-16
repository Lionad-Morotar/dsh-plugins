/**
 * The annotation model: immutable strokes, their history, and the geometry
 * that maps between the image's natural pixels and the letterboxed display.
 *
 * Strokes are never edited after they are committed (a product decision, not
 * a gap): there is no hit-test and no mutation, so undo/redo is a replay of
 * two op stacks rather than pixel snapshots, and the serial counter falls
 * back naturally when a numbered stroke is undone. Everything here is pure
 * and DOM-free; the canvas chunk consumes it, and the unit tests pin the
 * product decisions without a browser.
 *
 * All coordinates, widths and font sizes are natural pixels: what you draw
 * is what the exported full-resolution PNG shows, and the display scales by
 * the contain ratio instead.
 */

/** The five drawing tools; `shape` carries a secondary rect/ellipse/line choice. */
export type AnnotateTool = "shape" | "pencil" | "arrow" | "text" | "serial";

/** The shape tool's secondary geometry choice. */
export type ShapeKind = "rect" | "ellipse" | "line";

/** Stroke line style. */
export type DashKind = "solid" | "dashed" | "dotted";

/**
 * The full style vocabulary. Each tool keeps only the subset it reads
 * ({@link normalizeStyle}); the defaults are the annotation red at 3 natural
 * pixels of stroke and 28 natural pixels of type.
 */
export interface AnnotateStyle {
  readonly shape: ShapeKind;
  readonly fill: boolean;
  readonly dash: DashKind;
  /** Stroke width in natural pixels. */
  readonly width: number;
  /** Rect corner radius in natural pixels; meaningless on other shapes. */
  readonly radius: number;
  readonly color: string;
  /** Font size in natural pixels; text and serial only. */
  readonly size: number;
}

/** A tool's relevant style subset; absent keys are fields the tool never reads. */
export type ToolStyle = Readonly<Partial<AnnotateStyle>>;

export const DEFAULT_STYLE: AnnotateStyle = {
  shape: "rect",
  fill: false,
  dash: "solid",
  width: 3,
  radius: 0,
  color: "#e5484d",
  size: 28,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function pickShape(value: unknown): ShapeKind {
  return value === "rect" || value === "ellipse" || value === "line" ? value : DEFAULT_STYLE.shape;
}

function pickDash(value: unknown): DashKind {
  return value === "solid" || value === "dashed" || value === "dotted" ? value : DEFAULT_STYLE.dash;
}

function pickPositive(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : fallback;
}

function pickColor(value: unknown): string {
  return typeof value === "string" && value.trim() !== "" ? value : DEFAULT_STYLE.color;
}

/**
 * Normalize one tool's style, keeping only the fields that tool reads.
 *
 * Unknown values fall back per field rather than resetting the whole record:
 * one corrupt preference should not wipe the rest. `radius` survives only on
 * a rect and `fill` only on closed shapes, so a stored preference can never
 * apply a field to a geometry that cannot show it. An unrecognized tool (a
 * record written by a newer version) reads as the shape tool.
 * @param tool - which tool the style belongs to.
 * @param raw - the stored or user-supplied record; anything non-record reads as absent.
 * @returns the tool's relevant subset, every field validated.
 */
export function normalizeStyle(tool: AnnotateTool, raw?: unknown): ToolStyle {
  const record = isRecord(raw) ? raw : {};
  const color = pickColor(record["color"]);
  if (tool === "text" || tool === "serial") {
    return { color, size: pickPositive(record["size"], DEFAULT_STYLE.size) };
  }
  if (tool === "pencil" || tool === "arrow") {
    return { dash: pickDash(record["dash"]), width: pickPositive(record["width"], DEFAULT_STYLE.width), color };
  }
  const shape = pickShape(record["shape"]);
  const radius = record["radius"];
  return {
    shape,
    dash: pickDash(record["dash"]),
    width: pickPositive(record["width"], DEFAULT_STYLE.width),
    color,
    ...(shape !== "line" ? { fill: record["fill"] === true } : {}),
    ...(shape === "rect"
      ? { radius: typeof radius === "number" && Number.isFinite(radius) && radius >= 0 ? radius : DEFAULT_STYLE.radius }
      : {}),
  };
}

/** A point in natural pixels. */
export interface Point {
  readonly x: number;
  readonly y: number;
}

/** A rect or ellipse box: top-left corner plus size, in natural pixels. */
export interface BoxGeom {
  readonly kind: "box";
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

/** A line or arrow: two endpoints in natural pixels. */
export interface SegmentGeom {
  readonly kind: "segment";
  readonly from: Point;
  readonly to: Point;
}

/** A pencil stroke: the thinned point list, in draw order. */
export interface PointsGeom {
  readonly kind: "points";
  readonly points: readonly Point[];
}

/** A text stroke: anchor point plus the string. */
export interface TextGeom {
  readonly kind: "text";
  readonly at: Point;
  readonly text: string;
}

/** A serial stroke: anchor point plus the badge number. */
export interface SerialGeom {
  readonly kind: "serial";
  readonly at: Point;
  readonly n: number;
}

/** The geometry one stroke carries; the kind is fixed by the tool. */
export type AnnotateGeom = BoxGeom | SegmentGeom | PointsGeom | TextGeom | SerialGeom;

/**
 * One committed stroke, immutable for its whole life.
 *
 * There is no second edit: the only operations are append, undo and redo, so
 * an op never needs a revision field and the canvas can replay the list as-is.
 */
export interface AnnotateOp {
  readonly id: string;
  readonly tool: AnnotateTool;
  readonly style: ToolStyle;
  readonly geom: AnnotateGeom;
}

function fail(message: string): never {
  throw new Error(`annotate: ${message}`);
}

/**
 * Build one stroke, the single construction point.
 *
 * The geometry kind must match what the tool draws (a shape styled as a line
 * is a segment, otherwise a box); refusing the mismatch here keeps every
 * replay consumer from having to guard it. The style is normalized to the
 * tool's subset, and a pencil point list is thinned and copied here so every
 * committed stroke is already sparse and a caller's later edits cannot
 * rewrite it.
 * @param id - non-empty identity of the stroke.
 * @param tool - which tool drew it.
 * @param geom - the geometry; its kind must fit the tool and shape style.
 * @param raw - style input, normalized per field; absent reads as defaults.
 * @returns the immutable op.
 */
export function makeOp(id: string, tool: AnnotateTool, geom: AnnotateGeom, raw?: unknown): AnnotateOp {
  if (typeof id !== "string" || id.trim() === "") fail("a stroke needs a non-empty id");
  const style = normalizeStyle(tool, raw);
  const expected: AnnotateGeom["kind"] =
    tool === "shape" ? (style.shape === "line" ? "segment" : "box")
    : tool === "arrow" ? "segment"
    : tool === "pencil" ? "points"
    : tool === "text" ? "text"
    : "serial";
  if (geom.kind !== expected) fail(`the ${tool} tool draws ${expected} geometry, not ${geom.kind}`);
  if (geom.kind === "text" && geom.text.trim() === "") fail("a text stroke needs non-empty text");
  if (geom.kind === "serial" && (!Number.isInteger(geom.n) || geom.n < 1)) {
    fail("a serial number must be a positive integer");
  }
  const stored: AnnotateGeom = geom.kind === "points" ? { kind: "points", points: thinPencil(geom.points) } : geom;
  return { id, tool, style, geom: stored };
}

/** The minimum distance between kept pencil points, in natural pixels. */
export const PENCIL_MIN_STEP = 0.5;

const MIN_STEP_SQUARED = PENCIL_MIN_STEP * PENCIL_MIN_STEP;

/**
 * Thin a pencil point list for storage, keeping the first and last point.
 *
 * Distance is measured against the last kept point, not the previous raw
 * one: a slow dense drag whose raw neighbors are all under the threshold
 * would otherwise keep every sample and defeat the memory bound. The final
 * point survives even when it sits close to the last kept one, so the stroke
 * still ends exactly where the pointer lifted.
 * @param points - the raw samples in draw order.
 * @returns a new list; the input is untouched.
 */
export function thinPencil(points: readonly Point[]): Point[] {
  const first = points[0];
  const last = points[points.length - 1];
  if (first === undefined || last === undefined) return [];
  if (points.length === 1) return [first];
  const kept: Point[] = [first];
  let anchor = first;
  for (const point of points.slice(1, -1)) {
    const dx = point.x - anchor.x;
    const dy = point.y - anchor.y;
    if (dx * dx + dy * dy >= MIN_STEP_SQUARED) {
      kept.push(point);
      anchor = point;
    }
  }
  kept.push(last);
  return kept;
}

/**
 * The two replay stacks: committed ops in draw order, and undone ops waiting
 * to be restored.
 *
 * Replay rather than pixel snapshots: the stacks stay small, redo is lossless,
 * and undoing a numbered stroke drops it from the ops the serial counter
 * scans, so numbering falls back without a separate counter to keep in sync.
 */
export interface AnnotateHistory {
  readonly ops: readonly AnnotateOp[];
  /** Undone ops, most recently undone first: index 0 is the next redo. */
  readonly redo: readonly AnnotateOp[];
}

/** A session with nothing drawn yet. */
export function emptyHistory(): AnnotateHistory {
  return { ops: [], redo: [] };
}

/**
 * Commit one stroke, discarding any undone future: a new draw after an undo
 * branches the history, and the abandoned branch can no longer be redone.
 * @returns a new history; the input is untouched.
 */
export function commitOp(history: AnnotateHistory, op: AnnotateOp): AnnotateHistory {
  return { ops: [...history.ops, op], redo: [] };
}

/**
 * Undo the last stroke, moving it onto the redo stack.
 * @returns a new history, or the same one when there is nothing to undo.
 */
export function undoOp(history: AnnotateHistory): AnnotateHistory {
  const last = history.ops[history.ops.length - 1];
  if (last === undefined) return history;
  return { ops: history.ops.slice(0, -1), redo: [last, ...history.redo] };
}

/**
 * Redo the most recently undone stroke, restoring the original draw order.
 * @returns a new history, or the same one when there is nothing to redo.
 */
export function redoOp(history: AnnotateHistory): AnnotateHistory {
  const next = history.redo[0];
  if (next === undefined) return history;
  return { ops: [...history.ops, next], redo: history.redo.slice(1) };
}

/**
 * The number the next serial stroke should carry: one past the largest
 * number still present, or 1 on a clean canvas.
 *
 * Derived from the ops rather than kept as a counter: undoing a numbered
 * stroke removes it from the scan, so the count falls back with the canvas
 * and a redraw after undo reuses the freed number instead of leaving a hole.
 * Numbering is scene state, not a preference, and is never remembered across
 * sessions.
 */
export function nextSerial(ops: readonly AnnotateOp[]): number {
  let max = 0;
  for (const op of ops) {
    if (op.geom.kind === "serial" && op.geom.n > max) max = op.geom.n;
  }
  return max + 1;
}

/** A size in natural (or display) pixels. */
export interface Size {
  readonly w: number;
  readonly h: number;
}

/** A display rectangle: origin plus size, in element-box-local pixels. */
export interface Rect {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

function isPositiveSize(size: Size): boolean {
  return Number.isFinite(size.w) && size.w > 0 && Number.isFinite(size.h) && size.h > 0;
}

/**
 * The letterboxed display rectangle of an `object-fit: contain` image.
 *
 * The img element's box is not the drawn image: contain centers the scaled
 * image and leaves margins on the shorter axis, and the overlay canvas must
 * position by this rectangle or every stroke lands offset. Both letterbox
 * directions fall out of the same min-scale rule.
 * @param natural - the image's natural size.
 * @param box - the img element's display box.
 * @returns the drawn rectangle inside the box; a zero rect for degenerate
 * sizes, so a not-yet-loaded image draws nothing instead of dividing by zero.
 */
export function containRect(natural: Size, box: Size): Rect {
  if (!isPositiveSize(natural) || !isPositiveSize(box)) return { x: 0, y: 0, w: 0, h: 0 };
  const scale = Math.min(box.w / natural.w, box.h / natural.h);
  const w = natural.w * scale;
  const h = natural.h * scale;
  return { x: (box.w - w) / 2, y: (box.h - h) / 2, w, h };
}

/**
 * Map a display pointer back to natural pixels through the contain rectangle.
 *
 * Pointers in the letterbox margins or beyond the image clamp onto the nearest
 * edge: a drag that leaves the image keeps drawing along that edge instead of
 * producing coordinates outside the bitmap.
 * @param point - the pointer in element-box-local display pixels.
 * @param rect - the contain rectangle from {@link containRect}.
 * @param natural - the image's natural size.
 * @returns the natural-pixel point, clamped into the bitmap.
 */
export function toNatural(point: Point, rect: Rect, natural: Size): Point {
  const x = rect.w > 0 ? ((point.x - rect.x) / rect.w) * natural.w : 0;
  const y = rect.h > 0 ? ((point.y - rect.y) / rect.h) * natural.h : 0;
  return {
    x: Math.min(Math.max(x, 0), natural.w),
    y: Math.min(Math.max(y, 0), natural.h),
  };
}
