/**
 * The annotation tool surface: five tools over one image, drawn on a canvas
 * overlay and committed as immutable strokes.
 *
 * The surface owns its img (the same classes the shared image viewer uses, so
 * the layout does not change when editing starts) and a canvas positioned by
 * the contain rectangle: an `object-fit: contain` img letterboxes its picture,
 * so the overlay must follow the drawn rectangle, not the element box. The
 * backing store is the image's natural size — what is drawn is what the export
 * shows at full resolution — and pointer coordinates are mapped back through
 * the same rectangle.
 *
 * Strokes are never edited after commit (a product decision): there is no
 * hit-test, undo/redo replays the op stacks, and the serial counter falls back
 * with them. Tool selection and secondary configuration are global preferences
 * and are written to memory on every change; the numbering is scene state and
 * is not.
 *
 * Everything here is chunk-side. The module keeps no loader state: the pane
 * fetches this chunk and hands the surface down through the annotate channel.
 */
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
} from "react";

import { mimeFor } from "dsh-preview-viewers/image.ts";

import {
  DEFAULT_STYLE,
  commitOp,
  containRect,
  emptyHistory,
  makeOp,
  nextSerial,
  normalizeStyle,
  redoOp,
  toNatural,
  undoOp,
  type AnnotateGeom,
  type AnnotateHistory,
  type AnnotateOp,
  type AnnotateTool,
  type Point,
  type Size,
  type ToolStyle,
} from "../annotate-model.ts";
import { readMemory, writeMemory, type AnnotateMemory, type AnnotateMemoryStorage } from "../annotate-memory.ts";
import type { Translate } from "../copy.ts";
import type { AnnotateSurfaceProps } from "../preview-chunk.ts";
import { AnnotateConfig } from "./annotate-config.tsx";

/** Diagnostic marker: which surface this chunk draws. Asserted by the build. */
export const renderer = "annotate" as const;

/**
 * The natural-pixel ceiling for entering editing.
 *
 * Checked after decode and before any canvas is allocated: a 40-megapixel
 * backing store is hundreds of megabytes of RGBA, and the refusal must cost
 * nothing beyond the decode the preview already paid.
 */
const MAX_PIXELS = 40_000_000;

/** The tool row, in draw order; labels resolve through the pane's translator. */
const TOOLS: readonly { readonly id: AnnotateTool; readonly labelKey: string }[] = [
  { id: "shape", labelKey: "annotate.tool.shape" },
  { id: "pencil", labelKey: "annotate.tool.pencil" },
  { id: "arrow", labelKey: "annotate.tool.arrow" },
  { id: "text", labelKey: "annotate.tool.text" },
  { id: "serial", labelKey: "annotate.tool.serial" },
];

/** The stylesheet this surface needs beyond the shared image classes. */
const CSS = `
.fx-annotate { display: flex; flex-direction: column; height: 100%; min-height: 0; }
.fx-annotate-tools { position: relative; flex-wrap: wrap; }
.fx-annotate-spacer { flex: 1 1 auto; }
.fx-annotate-tool[aria-pressed="true"] {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.18));
  border-color: var(--dsw-alias-brand-primary, currentColor);
}
.fx-annotate-stage {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.08));
}
.fx-annotate-canvas { position: absolute; touch-action: none; cursor: crosshair; }
.fx-annotate-canvas:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, currentColor); outline-offset: -2px; }
.fx-annotate-config {
  position: absolute;
  top: 100%;
  left: 8px;
  z-index: 30;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.3));
  border-radius: 6px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
}
.fx-annotate-field { display: flex; align-items: center; gap: 4px; font-size: 12px; }
.fx-annotate-field input[type="number"] { width: 64px; }
.fx-annotate-text {
  position: absolute;
  z-index: 20;
  min-width: 120px;
  min-height: 1.4em;
  padding: 2px 4px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px dashed currentColor;
  border-radius: 2px;
  font-family: sans-serif;
  resize: none;
  overflow: hidden;
}
.fx-annotate-hint, .fx-annotate-error { padding: 4px 10px; font-size: 12px; flex: none; }
.fx-annotate-hint { color: var(--dsw-alias-label-secondary, currentColor); }
.fx-annotate-error { color: var(--dsw-alias-state-error-primary, #e5484d); }
`;

/** Attribute value identifying this stylesheet, so a second mount is a no-op. */
const STYLE_TAG = "dsh-fs-explorer-annotate";

/** Claims per document, so the tag outlives the first surface to unload. */
const styleClaims = new WeakMap<Document, { count: number; tag: HTMLStyleElement | null }>();

/**
 * Insert the surface stylesheet once per document, reference counted.
 *
 * Same contract as the shared surfaces' `insertStyles`: two panes can edit at
 * once, and whichever unmounts first must not pull the styles from the other.
 * @param doc - document to style.
 * @returns disposer releasing this surface's claim on the tag.
 */
function insertAnnotateStyles(doc: Document): () => void {
  const selector = `style[data-plugin-css="${STYLE_TAG}"]`;
  let tag = doc.querySelector<HTMLStyleElement>(selector);
  const owned = tag === null;
  if (tag === null) {
    tag = doc.createElement("style");
    tag.dataset.pluginCss = STYLE_TAG;
    tag.textContent = CSS;
    doc.head.append(tag);
  }
  const entry = styleClaims.get(doc) ?? { count: 0, tag: null };
  entry.count += 1;
  if (owned) entry.tag = tag;
  styleClaims.set(doc, entry);
  let released = false;
  return () => {
    if (released) return;
    released = true;
    entry.count -= 1;
    if (entry.count > 0) return;
    styleClaims.delete(doc);
    entry.tag?.remove();
  };
}

/** The storage face, or null where the runtime refuses access (private mode). */
function storageOrNull(): AnnotateMemoryStorage | null {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

/** One stroke in flight: enough to draw, not yet an op (no identity until commit). */
interface PreviewStroke {
  readonly tool: AnnotateTool;
  readonly style: ToolStyle;
  readonly geom: AnnotateGeom;
}

/** The floating text input: natural anchor, display position, and the draft string. */
interface TextDraft {
  readonly token: number;
  readonly at: Point;
  readonly display: Point;
  readonly value: string;
}

/** Apply one stroke's style to the context; widths and dashes are natural pixels. */
function applyStroke(ctx: CanvasRenderingContext2D, style: ToolStyle): void {
  const width = style.width ?? DEFAULT_STYLE.width;
  ctx.strokeStyle = style.color ?? DEFAULT_STYLE.color;
  ctx.fillStyle = style.color ?? DEFAULT_STYLE.color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  // Dotted is a zero-length dash with round caps, the one spelling that draws
  // actual dots rather than short dashes at every width.
  ctx.setLineDash(style.dash === "dashed" ? [3 * width, 2 * width] : style.dash === "dotted" ? [0, 2 * width] : []);
}

/** Draw one stroke (committed or preview) in natural pixels. */
function drawOp(ctx: CanvasRenderingContext2D, tool: AnnotateTool, style: ToolStyle, geom: AnnotateGeom): void {
  applyStroke(ctx, style);
  switch (geom.kind) {
    case "box": {
      ctx.beginPath();
      if (tool === "shape" && style.shape === "ellipse") {
        ctx.ellipse(geom.x + geom.w / 2, geom.y + geom.h / 2, geom.w / 2, geom.h / 2, 0, 0, Math.PI * 2);
      } else {
        const radius = style.radius ?? 0;
        if (radius > 0 && typeof ctx.roundRect === "function") ctx.roundRect(geom.x, geom.y, geom.w, geom.h, radius);
        else ctx.rect(geom.x, geom.y, geom.w, geom.h);
      }
      if (style.fill === true) ctx.fill();
      ctx.stroke();
      return;
    }
    case "segment": {
      ctx.beginPath();
      ctx.moveTo(geom.from.x, geom.from.y);
      ctx.lineTo(geom.to.x, geom.to.y);
      ctx.stroke();
      if (tool === "arrow") {
        const angle = Math.atan2(geom.to.y - geom.from.y, geom.to.x - geom.from.x);
        const head = Math.max(10, 4 * ctx.lineWidth);
        ctx.beginPath();
        for (const spread of [Math.PI / 7, -Math.PI / 7]) {
          ctx.moveTo(geom.to.x, geom.to.y);
          ctx.lineTo(geom.to.x - head * Math.cos(angle + spread), geom.to.y - head * Math.sin(angle + spread));
        }
        ctx.stroke();
      }
      return;
    }
    case "points": {
      const first = geom.points[0];
      if (first === undefined) return;
      if (geom.points.length === 1) {
        // A click with the pencil is a dot, not an invisible zero-length line.
        ctx.beginPath();
        ctx.arc(first.x, first.y, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      ctx.beginPath();
      ctx.moveTo(first.x, first.y);
      for (const point of geom.points.slice(1)) ctx.lineTo(point.x, point.y);
      ctx.stroke();
      return;
    }
    case "text": {
      const size = style.size ?? DEFAULT_STYLE.size;
      ctx.font = `${String(size)}px sans-serif`;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      const lines = geom.text.split("\n");
      for (const [index, line] of lines.entries()) ctx.fillText(line, geom.at.x, geom.at.y + index * size * 1.25);
      return;
    }
    case "serial": {
      const size = style.size ?? DEFAULT_STYLE.size;
      ctx.beginPath();
      ctx.arc(geom.at.x, geom.at.y, size * 0.75, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = `bold ${String(size)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(geom.n), geom.at.x, geom.at.y);
      return;
    }
  }
}

/** The geometry a drag produces for the active tool, in natural pixels. */
function dragGeom(tool: AnnotateTool, style: ToolStyle, start: Point, current: Point, points: readonly Point[]): AnnotateGeom {
  if (tool === "pencil") return { kind: "points", points };
  if (tool === "arrow" || (tool === "shape" && style.shape === "line")) return { kind: "segment", from: start, to: current };
  return {
    kind: "box",
    x: Math.min(start.x, current.x),
    y: Math.min(start.y, current.y),
    w: Math.abs(current.x - start.x),
    h: Math.abs(current.y - start.y),
  };
}

/**
 * The editing surface over one image.
 * @param props - the bytes, the path that picks their MIME, and the pane's callbacks.
 * @returns the tool row, the letterboxed image with its canvas overlay, and the text input.
 */
export function AnnotateSurface({ bytes, path, t, onExit, onFinish, onRefuse }: AnnotateSurfaceProps): ReactElement {
  const mime = useMemo(() => mimeFor(path), [path]);
  const blobUrl = useMemo(() => {
    if (mime === null) return null;
    return URL.createObjectURL(new Blob([bytes as unknown as BlobPart], { type: mime }));
  }, [mime, bytes]);
  useEffect(() => () => {
    if (blobUrl !== null) URL.revokeObjectURL(blobUrl);
  }, [blobUrl]);

  const [natural, setNatural] = useState<Size | null>(null);
  const [decodeFailed, setDecodeFailed] = useState(false);
  const [box, setBox] = useState<Size>({ w: 0, h: 0 });
  const [memory, setMemory] = useState<AnnotateMemory>(() => readMemory(storageOrNull()));
  const [history, setHistory] = useState<AnnotateHistory>(emptyHistory);
  const [configOpen, setConfigOpen] = useState(false);
  const [draft, setDraft] = useState<TextDraft | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [finishing, setFinishing] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  // The drawing handlers run between renders and must read the current state,
  // not the closure of the render that attached them.
  const historyRef = useRef(history);
  historyRef.current = history;
  const memoryRef = useRef(memory);
  memoryRef.current = memory;
  const naturalRef = useRef(natural);
  naturalRef.current = natural;
  const boxRef = useRef(box);
  boxRef.current = box;
  const draftRef = useRef<TextDraft | null>(null);
  const previewRef = useRef<PreviewStroke | null>(null);
  const drawingRef = useRef<{ pointerId: number; start: Point; points: Point[] } | null>(null);
  const refusedRef = useRef(false);
  const idRef = useRef(0);

  const tooLarge = natural !== null && natural.w * natural.h > MAX_PIXELS;
  const failed = decodeFailed || mime === null;
  const animated = mime === "image/gif" || mime === "image/x-icon";
  const rect = containRect(natural ?? { w: 0, h: 0 }, box);
  const scale = natural !== null && natural.w > 0 ? rect.w / natural.w : 0;

  useEffect(() => {
    const doc = globalThis.document;
    if (doc === undefined) return undefined;
    return insertAnnotateStyles(doc);
  }, []);

  // The size refusal fires once, after decode and before any canvas exists;
  // the pane answers it by leaving edit mode, which unmounts this surface.
  useEffect(() => {
    if (natural === null || refusedRef.current) return;
    if (natural.w * natural.h > MAX_PIXELS) {
      refusedRef.current = true;
      onRefuse?.(t("annotate.refuse.tooLarge"));
    }
  }, [natural, onRefuse, t]);

  // The overlay follows the img's element box: a panel resize changes the
  // contain rectangle, and the canvas must move with it or every stroke lands
  // offset. The backing store never changes, so this is a reposition, not a redraw.
  useEffect(() => {
    const img = imgRef.current;
    if (img === null || natural === null || tooLarge || failed) return undefined;
    const measure = (): void => setBox({ w: img.clientWidth, h: img.clientHeight });
    measure();
    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(img);
    return () => observer.disconnect();
  }, [natural, tooLarge, failed]);

  const redraw = useCallback((): void => {
    const canvas = canvasRef.current;
    const size = naturalRef.current;
    if (canvas === null || size === null) return;
    const ctx = canvas.getContext("2d");
    if (ctx === null) return;
    ctx.clearRect(0, 0, size.w, size.h);
    for (const op of historyRef.current.ops) drawOp(ctx, op.tool, op.style, op.geom);
    const preview = previewRef.current;
    if (preview !== null) drawOp(ctx, preview.tool, preview.style, preview.geom);
  }, []);

  useEffect(() => {
    redraw();
  }, [history, natural, redraw]);

  // Undo/redo chords belong to the surface while it holds focus — or while
  // nothing else does: the canvas takes focus on the first stroke, and a click
  // outside hands the chords back to the host. A focused input keeps its native
  // undo, which is the text draft's own.
  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      if (!(event.metaKey || event.ctrlKey) || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key !== "z" && key !== "y") return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      const root = rootRef.current;
      const active = document.activeElement;
      const scoped = root !== null && (active === null || active === document.body || root.contains(active));
      if (!scoped) return;
      event.preventDefault();
      setHistory(current => (key === "z" ? undoOp(current) : redoOp(current)));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (draft !== null) textareaRef.current?.focus();
    // Focus once per draft, not per keystroke: the token is the draft's identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft?.token]);

  const nextId = (): string => {
    idRef.current += 1;
    return `op-${String(idRef.current)}`;
  };

  const updateMemory = (next: AnnotateMemory): void => {
    setMemory(next);
    writeMemory(storageOrNull(), next);
  };

  const selectTool = (tool: AnnotateTool): void => {
    updateMemory({ ...memoryRef.current, tool });
  };

  const patchStyle = (patch: ToolStyle): void => {
    const current = memoryRef.current;
    const tool = current.tool;
    updateMemory({
      ...current,
      styles: { ...current.styles, [tool]: normalizeStyle(tool, { ...current.styles[tool], ...patch }) },
    });
  };

  const commit = (op: AnnotateOp): void => {
    setHistory(current => commitOp(current, op));
  };

  /** Map a pointer on the overlay canvas back to natural pixels. */
  const naturalPoint = (event: ReactPointerEvent<HTMLCanvasElement>): Point => {
    const size = naturalRef.current ?? { w: 0, h: 0 };
    const display = containRect(size, boxRef.current);
    // The canvas sits exactly on the contain rectangle, so its local pointer
    // coordinates map through a zero-origin rectangle of the display size.
    return toNatural(
      { x: event.nativeEvent.offsetX, y: event.nativeEvent.offsetY },
      { x: 0, y: 0, w: display.w, h: display.h },
      size,
    );
  };

  /** Settle the open text draft; a stale token (a blur after a newer draft) is a no-op. */
  const commitText = (token: number | undefined): void => {
    const current = draftRef.current;
    if (current === null || token === undefined || current.token !== token) return;
    draftRef.current = null;
    setDraft(null);
    if (current.value.trim() === "") return;
    commit(makeOp(nextId(), "text", { kind: "text", at: current.at, text: current.value }, memoryRef.current.styles.text));
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>): void => {
    const size = naturalRef.current;
    if (size === null || tooLarge || failed) return;
    const point = naturalPoint(event);
    const tool = memoryRef.current.tool;
    const style = memoryRef.current.styles[tool];
    if (tool === "text") {
      commitText(draftRef.current?.token);
      const display = containRect(size, boxRef.current);
      const next: TextDraft = {
        token: ++idRef.current,
        at: point,
        display: { x: display.x + point.x * (display.w / size.w), y: display.y + point.y * (display.h / size.h) },
        value: "",
      };
      draftRef.current = next;
      setDraft(next);
      return;
    }
    if (tool === "serial") {
      commit(makeOp(nextId(), "serial", { kind: "serial", at: point, n: nextSerial(historyRef.current.ops) }, style));
      return;
    }
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.focus();
    drawingRef.current = { pointerId: event.pointerId, start: point, points: [point] };
    previewRef.current = { tool, style, geom: dragGeom(tool, style, point, point, [point]) };
    redraw();
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>): void => {
    const drawing = drawingRef.current;
    if (drawing === null || event.pointerId !== drawing.pointerId) return;
    const point = naturalPoint(event);
    drawing.points.push(point);
    const tool = memoryRef.current.tool;
    const style = memoryRef.current.styles[tool];
    previewRef.current = { tool, style, geom: dragGeom(tool, style, drawing.start, point, drawing.points) };
    redraw();
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLCanvasElement>): void => {
    const drawing = drawingRef.current;
    if (drawing === null || event.pointerId !== drawing.pointerId) return;
    drawingRef.current = null;
    previewRef.current = null;
    const point = naturalPoint(event);
    const tool = memoryRef.current.tool;
    const style = memoryRef.current.styles[tool];
    const geom = dragGeom(tool, style, drawing.start, point, [...drawing.points, point]);
    // A click without a drag is not a stroke: a zero-area box or zero-length
    // segment would commit an invisible op the undo stack then has to carry.
    const degenerate =
      geom.kind === "box"
        ? geom.w === 0 && geom.h === 0
        : geom.kind === "segment"
          ? geom.from.x === geom.to.x && geom.from.y === geom.to.y
          : false;
    if (degenerate) redraw();
    else commit(makeOp(nextId(), tool, geom, style));
  };

  const onPointerCancel = (event: ReactPointerEvent<HTMLCanvasElement>): void => {
    const drawing = drawingRef.current;
    if (drawing === null || event.pointerId !== drawing.pointerId) return;
    drawingRef.current = null;
    previewRef.current = null;
    redraw();
  };

  /** Composite the photo and the strokes at natural resolution and hand the PNG up. */
  const finish = (): void => {
    if (onFinish === undefined || finishing) return;
    const img = imgRef.current;
    const size = naturalRef.current;
    if (img === null || size === null) return;
    setFinishing(true);
    setExportError(null);
    void (async () => {
      try {
        const out = document.createElement("canvas");
        out.width = size.w;
        out.height = size.h;
        const ctx = out.getContext("2d");
        if (ctx === null) throw new Error("annotate: no 2d context for the export");
        // An animated <img> shows whichever frame is current; the export must
        // take frame one, which createImageBitmap decodes from the bytes.
        let source: CanvasImageSource = img;
        let bitmap: ImageBitmap | null = null;
        if (animated && typeof createImageBitmap === "function") {
          try {
            bitmap = await createImageBitmap(new Blob([bytes as unknown as BlobPart], { type: mime ?? "image/png" }));
            source = bitmap;
          } catch {
            bitmap = null;
          }
        }
        ctx.drawImage(source, 0, 0, size.w, size.h);
        bitmap?.close();
        for (const op of historyRef.current.ops) drawOp(ctx, op.tool, op.style, op.geom);
        const blob = await new Promise<Blob | null>(resolve => out.toBlob(resolve, "image/png"));
        if (blob === null) {
          setExportError(t("annotate.exportFailed"));
          return;
        }
        await onFinish(new Uint8Array(await blob.arrayBuffer()));
      } catch {
        setExportError(t("annotate.exportFailed"));
      } finally {
        setFinishing(false);
      }
    })();
  };

  // The refusal is on its way to the pane; paint nothing over the preview it
  // is about to restore, and allocate no canvas for a bitmap this large.
  if (tooLarge) return <div className="fx-annotate" data-testid="fs-annotate" ref={rootRef} />;

  return (
    <div className="fx-annotate" data-testid="fs-annotate" ref={rootRef}>
      <div className="fx-annotate-tools preview-more-toolbar" role="toolbar" aria-label={t("annotate.config")}>
        {TOOLS.map(tool => (
          <button
            key={tool.id}
            type="button"
            className="fx-annotate-tool preview-more-action"
            data-testid={`fs-annotate-tool-${tool.id}`}
            aria-pressed={memory.tool === tool.id}
            onClick={() => selectTool(tool.id)}
          >
            {t(tool.labelKey)}
          </button>
        ))}
        <button
          type="button"
          className="preview-more-action"
          data-testid="fs-annotate-config"
          aria-expanded={configOpen}
          onClick={() => setConfigOpen(open => !open)}
        >
          {t("annotate.config")}
        </button>
        <span className="fx-annotate-spacer" />
        <button
          type="button"
          className="preview-more-action"
          data-testid="fs-annotate-undo"
          disabled={history.ops.length === 0}
          onClick={() => setHistory(current => undoOp(current))}
        >
          {t("annotate.undo")}
        </button>
        <button
          type="button"
          className="preview-more-action"
          data-testid="fs-annotate-redo"
          disabled={history.redo.length === 0}
          onClick={() => setHistory(current => redoOp(current))}
        >
          {t("annotate.redo")}
        </button>
        <button
          type="button"
          className="preview-more-action"
          data-testid="fs-annotate-finish"
          disabled={onFinish === undefined || finishing}
          title={onFinish === undefined ? t("annotate.finish.unwired") : undefined}
          onClick={finish}
        >
          {t("annotate.finish")}
        </button>
        <button type="button" className="preview-more-action" data-testid="fs-annotate-cancel" onClick={onExit}>
          {t("annotate.cancel")}
        </button>
        {configOpen ? <AnnotateConfig tool={memory.tool} style={memory.styles[memory.tool]} onChange={patchStyle} t={t} /> : null}
      </div>
      {animated ? (
        <div className="fx-annotate-hint" data-testid="fs-annotate-hint">
          {t("annotate.animatedHint")}
        </div>
      ) : null}
      {failed ? (
        <div className="fx-annotate-error" role="alert" data-testid="fs-annotate-error">
          {t("annotate.decodeFailed")}
        </div>
      ) : (
        <div className="fx-annotate-stage preview-more-image-surface">
          <img
            ref={imgRef}
            className="preview-more-image"
            src={blobUrl ?? undefined}
            alt={t("preview.surface.image.title")}
            onLoad={event => setNatural({ w: event.currentTarget.naturalWidth, h: event.currentTarget.naturalHeight })}
            onError={() => setDecodeFailed(true)}
          />
          {natural !== null ? (
            <canvas
              ref={canvasRef}
              className="fx-annotate-canvas"
              data-testid="fs-annotate-canvas"
              width={natural.w}
              height={natural.h}
              tabIndex={0}
              style={{ left: rect.x, top: rect.y, width: rect.w, height: rect.h }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerCancel}
            />
          ) : null}
          {draft !== null ? (
            <textarea
              ref={textareaRef}
              className="fx-annotate-text"
              data-testid="fs-annotate-text"
              placeholder={t("annotate.text.placeholder")}
              style={{
                left: draft.display.x,
                top: draft.display.y,
                fontSize: Math.max(10, (memory.styles.text.size ?? DEFAULT_STYLE.size) * scale),
                color: memory.styles.text.color ?? DEFAULT_STYLE.color,
              }}
              value={draft.value}
              onChange={event => {
                const next = { ...draft, value: event.target.value };
                draftRef.current = next;
                setDraft(next);
              }}
              onKeyDown={event => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  commitText(draft.token);
                } else if (event.key === "Escape") {
                  event.preventDefault();
                  draftRef.current = null;
                  setDraft(null);
                }
              }}
              onBlur={() => commitText(draft.token)}
            />
          ) : null}
        </div>
      )}
      {exportError !== null ? (
        <div className="fx-annotate-error" role="alert" data-testid="fs-annotate-error">
          {exportError}
        </div>
      ) : null}
    </div>
  );
}
