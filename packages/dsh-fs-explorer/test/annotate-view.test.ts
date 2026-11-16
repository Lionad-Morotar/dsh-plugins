// @vitest-environment jsdom
/**
 * The annotation tool surface: the pane's entry wiring and the chunk's behavior.
 *
 * jsdom has no canvas 2D and no layout, so the canvas context is a recording
 * fake and the image box is a stubbed measurement: what is pinned here is the
 * product contract (which tool draws what, what memory keeps, when a shortcut
 * yields, when editing is refused), never pixels. Real gestures and letterbox
 * geometry are browser acceptance; the pure geometry and op reducers already
 * have their own unit suites.
 */
import { act, createElement, useEffect, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { SidebarViewerProps } from "dsh-preview-viewers/contracts.ts";
import { mimeFor } from "dsh-preview-viewers/image.ts";

import { ANNOTATE_MEMORY_KEY } from "../src/client/annotate-memory.ts";
import { AnnotateSurface } from "../src/client/chunks/annotate.tsx";
import { createFamilyView } from "../src/client/chunks/family-view.tsx";
import { ZH } from "../src/client/copy.ts";
import { PreviewPane } from "../src/client/preview-pane.tsx";
import * as previewChunk from "../src/client/preview-chunk.ts";
import type { AnnotateSurfaceProps, FamilyViewProps } from "../src/client/preview-chunk.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => ZH[key] ?? key;

/** One recorded call of the fake canvas context. */
interface CtxCall {
  readonly method: string;
  readonly args: readonly unknown[];
}

/** The fake 2D context: every drawing call lands in `calls`, properties are plain fields. */
interface FakeCtx {
  readonly calls: CtxCall[];
  strokeStyle: string;
  fillStyle: string;
  lineWidth: number;
  lineCap: string;
  lineJoin: string;
  font: string;
  textAlign: string;
  textBaseline: string;
}

function makeFakeCtx(): FakeCtx {
  const calls: CtxCall[] = [];
  const record =
    (method: string) =>
    (...args: unknown[]): void => {
      calls.push({ method, args });
    };
  return {
    calls,
    strokeStyle: "",
    fillStyle: "",
    lineWidth: 1,
    lineCap: "",
    lineJoin: "",
    font: "",
    textAlign: "",
    textBaseline: "",
    clearRect: record("clearRect"),
    beginPath: record("beginPath"),
    closePath: record("closePath"),
    moveTo: record("moveTo"),
    lineTo: record("lineTo"),
    stroke: record("stroke"),
    fill: record("fill"),
    arc: record("arc"),
    ellipse: record("ellipse"),
    rect: record("rect"),
    roundRect: record("roundRect"),
    fillText: record("fillText"),
    setLineDash: record("setLineDash"),
    drawImage: record("drawImage"),
    save: record("save"),
    restore: record("restore"),
  } as unknown as FakeCtx;
}

/** Every context handed out since the last reset, in creation order. */
let contexts: FakeCtx[] = [];
/** One context per canvas, the way a real canvas answers getContext. */
let ctxByCanvas = new WeakMap<HTMLCanvasElement, FakeCtx>();
/** The first-frame bitmaps the fake decoder answered with, in decode order. */
let bitmaps: { width: number; height: number; close: ReturnType<typeof vi.fn> }[] = [];
/** What the next toBlob answers; null exercises the export failure path. */
let blobResult: Blob | null = new Blob(["png"], { type: "image/png" });
/** The stubbed image measurements: element box and natural size. */
let boxW = 400;
let boxH = 300;
let naturalW = 800;
let naturalH = 600;

class FakeResizeObserver {
  static instances: FakeResizeObserver[] = [];
  constructor(readonly callback: ResizeObserverCallback) {
    FakeResizeObserver.instances.push(this);
  }
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

/** A pointer event jsdom can dispatch: MouseEvent carrying the pointer fields React reads. */
function pointerEvent(type: string, x: number, y: number, pointerId = 1): MouseEvent {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y });
  Object.defineProperties(event, {
    offsetX: { value: x },
    offsetY: { value: y },
    pointerId: { value: pointerId },
  });
  return event;
}

function fillTexts(ctx: FakeCtx, text: string): number {
  return ctx.calls.filter(call => call.method === "fillText" && call.args[0] === text).length;
}

let host: HTMLDivElement;
let root: Root;

beforeEach(() => {
  contexts = [];
  ctxByCanvas = new WeakMap();
  bitmaps = [];
  blobResult = new Blob(["png"], { type: "image/png" });
  boxW = 400;
  boxH = 300;
  naturalW = 800;
  naturalH = 600;
  FakeResizeObserver.instances = [];
  localStorage.clear();

  // The first-frame decoder answers with the stubbed natural size; each call
  // is recorded so a test can tell one decode from a per-stroke re-decode.
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn(async () => {
      const bitmap = { width: naturalW, height: naturalH, close: vi.fn() };
      bitmaps.push(bitmap);
      return bitmap;
    }),
  );

  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (this: HTMLCanvasElement, kind: string) {
    if (kind !== "2d") return null;
    let ctx = ctxByCanvas.get(this);
    if (ctx === undefined) {
      ctx = makeFakeCtx();
      ctxByCanvas.set(this, ctx);
      contexts.push(ctx);
    }
    return ctx;
  } as unknown as typeof HTMLCanvasElement.prototype.getContext);
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(((callback: BlobCallback) => {
    callback(blobResult);
  }) as unknown as typeof HTMLCanvasElement.prototype.toBlob);
  Object.defineProperty(URL, "createObjectURL", { configurable: true, value: vi.fn(() => "blob:fake") });
  Object.defineProperty(URL, "revokeObjectURL", { configurable: true, value: vi.fn() });
  vi.stubGlobal("ResizeObserver", FakeResizeObserver);
  Object.defineProperty(HTMLImageElement.prototype, "clientWidth", { configurable: true, get: () => boxW });
  Object.defineProperty(HTMLImageElement.prototype, "clientHeight", { configurable: true, get: () => boxH });
  Object.defineProperty(HTMLImageElement.prototype, "naturalWidth", { configurable: true, get: () => naturalW });
  Object.defineProperty(HTMLImageElement.prototype, "naturalHeight", { configurable: true, get: () => naturalH });
  // Without an img the stage div is the letterbox box the canvas follows.
  Object.defineProperty(HTMLDivElement.prototype, "clientWidth", { configurable: true, get: () => boxW });
  Object.defineProperty(HTMLDivElement.prototype, "clientHeight", { configurable: true, get: () => boxH });
  Element.prototype.setPointerCapture = vi.fn();
  Element.prototype.releasePointerCapture = vi.fn();

  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
});

afterEach(async () => {
  await act(async () => {
    root.unmount();
  });
  host.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

/** Click the element with one testid, failing loudly when it is absent. */
async function click(testId: string): Promise<Element> {
  const element = host.querySelector(`[data-testid="${testId}"]`);
  expect(element, `missing ${testId}`).not.toBeNull();
  await act(async () => {
    element?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  return element as Element;
}

/** Dispatch a pointer gesture over the overlay canvas, one act per event. */
async function gesture(points: readonly (readonly [number, number])[]): Promise<void> {
  const canvas = host.querySelector("canvas");
  expect(canvas, "missing overlay canvas").not.toBeNull();
  for (const [index, [x, y]] of points.entries()) {
    const type = index === 0 ? "pointerdown" : index === points.length - 1 ? "pointerup" : "pointermove";
    await act(async () => {
      canvas?.dispatchEvent(pointerEvent(type, x, y));
    });
  }
}

/** Mount the real surface and settle its decode with the stubbed natural size. */
async function mountSurface(props: Partial<AnnotateSurfaceProps> = {}): Promise<AnnotateSurfaceProps> {
  const full: AnnotateSurfaceProps = {
    bytes: new Uint8Array([1, 2, 3]),
    path: "art/a.png",
    t,
    onExit: vi.fn(),
    ...props,
  };
  await act(async () => {
    root.render(createElement(AnnotateSurface, full));
  });
  const mime = mimeFor(full.path);
  if (mime === "image/gif" || mime === "image/x-icon") {
    // An animated source has no img to settle: its first frame decodes from
    // the bytes, and the decode promise lands in the act flush.
    await act(async () => {});
  } else {
    const img = host.querySelector("img");
    expect(img, "missing surface img").not.toBeNull();
    await act(async () => {
      img?.dispatchEvent(new Event("load"));
    });
  }
  return full;
}

/** Type into the floating textarea the way React's controlled value expects. */
async function typeText(textarea: HTMLTextAreaElement, value: string): Promise<void> {
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
  await act(async () => {
    setter?.call(textarea, value);
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function memoryDoc(): { tool: string; styles: Record<string, Record<string, unknown>> } {
  const raw = localStorage.getItem(ANNOTATE_MEMORY_KEY);
  expect(raw, "memory was not written").not.toBeNull();
  return JSON.parse(raw as string) as { tool: string; styles: Record<string, Record<string, unknown>> };
}

describe("annotate surface", () => {
  it("letterbox padding and stroke canvas refuse the browser's native image drag", async () => {
    await mountSurface();
    const img = host.querySelector("img");
    const canvas = host.querySelector("canvas");
    expect(img, "missing surface img").not.toBeNull();
    expect(canvas, "missing overlay canvas").not.toBeNull();
    for (const node of [img, canvas]) {
      const event = new Event("dragstart", { bubbles: true, cancelable: true });
      await act(async () => {
        node?.dispatchEvent(event);
      });
      expect(event.defaultPrevented, `${node?.tagName} dragstart must be prevented`).toBe(true);
    }
    expect(img?.draggable, "surface img must not be a drag source").toBe(false);
    expect(canvas?.draggable, "stroke canvas must not be a drag source").toBe(false);
  });

  it("mounts five tools over a natural-size canvas and restores the remembered tool", async () => {
    localStorage.setItem(
      ANNOTATE_MEMORY_KEY,
      JSON.stringify({ version: 1, tool: "pencil", styles: { pencil: { width: 9, color: "#00ff00", dash: "solid" } } }),
    );
    await mountSurface();
    for (const tool of ["shape", "pencil", "arrow", "text", "serial"]) {
      expect(host.querySelector(`[data-testid="fs-annotate-tool-${tool}"]`), tool).not.toBeNull();
    }
    expect(host.querySelector('[data-testid="fs-annotate-tool-pencil"]')?.getAttribute("aria-pressed")).toBe("true");
    expect(host.querySelector('[data-testid="fs-annotate-tool-shape"]')?.getAttribute("aria-pressed")).toBe("false");
    const canvas = host.querySelector("canvas");
    expect(canvas?.getAttribute("width")).toBe("800");
    expect(canvas?.getAttribute("height")).toBe("600");
  });

  it("falls back to the shape tool when the memory document is corrupt", async () => {
    localStorage.setItem(ANNOTATE_MEMORY_KEY, "not json at all");
    await mountSurface();
    expect(host.querySelector('[data-testid="fs-annotate-tool-shape"]')?.getAttribute("aria-pressed")).toBe("true");
  });

  it("writes the global memory on tool selection", async () => {
    await mountSurface();
    await click("fs-annotate-tool-text");
    expect(memoryDoc().tool).toBe("text");
    await click("fs-annotate-tool-arrow");
    expect(memoryDoc().tool).toBe("arrow");
  });

  it("shows each tool's config subset and persists every change", async () => {
    await mountSurface();
    await click("fs-annotate-config");
    // The shape tool reads shape/fill/dash/width/radius/color, never font size.
    for (const field of ["shape", "fill", "dash", "width", "radius", "color"]) {
      expect(host.querySelector(`[data-testid="fs-annotate-config-${field}"]`), field).not.toBeNull();
    }
    expect(host.querySelector('[data-testid="fs-annotate-config-size"]')).toBeNull();

    const width = host.querySelector('[data-testid="fs-annotate-config-width"]') as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    await act(async () => {
      setter?.call(width, "7");
      width.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(memoryDoc().styles.shape?.width).toBe(7);

    await click("fs-annotate-tool-text");
    expect(host.querySelector('[data-testid="fs-annotate-config-size"]')).not.toBeNull();
    expect(host.querySelector('[data-testid="fs-annotate-config-dash"]')).toBeNull();
    const size = host.querySelector('[data-testid="fs-annotate-config-size"]') as HTMLInputElement;
    await act(async () => {
      setter?.call(size, "40");
      size.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(memoryDoc().styles.text?.size).toBe(40);
  });

  it("serial clicks number from one, and undo falls the count back without holes", async () => {
    await mountSurface();
    await click("fs-annotate-tool-serial");
    const ctx = contexts[0] as FakeCtx;
    await gesture([[100, 80]]);
    expect(fillTexts(ctx, "1")).toBe(1);
    await gesture([[200, 160]]);
    expect(fillTexts(ctx, "2")).toBe(1);

    await click("fs-annotate-undo");
    // The replay after undo no longer draws badge 2; badge 1 stays.
    expect(fillTexts(ctx, "2")).toBe(1);
    expect(fillTexts(ctx, "1")).toBe(3);
    await click("fs-annotate-redo");
    expect(fillTexts(ctx, "2")).toBe(2);
    await click("fs-annotate-undo");
    // A fresh stroke after undo reuses the freed number instead of leaving a hole.
    await gesture([[240, 200]]);
    expect(fillTexts(ctx, "2")).toBe(3);
  });

  it("commits a shape drag as a natural-pixel box and a pencil drag as points", async () => {
    await mountSurface();
    const ctx = contexts[0] as FakeCtx;
    // Display 400x300 over natural 800x600: every display pixel is two natural ones.
    await gesture([[10, 10], [30, 25], [50, 40]]);
    // The last rect is the committed replay; earlier ones were the drag preview.
    const rect = ctx.calls.filter(call => call.method === "rect").at(-1);
    expect(rect?.args).toEqual([20, 20, 80, 60]);

    await click("fs-annotate-tool-pencil");
    await gesture([[60, 60], [80, 70], [100, 80]]);
    expect(ctx.calls.some(call => call.method === "moveTo")).toBe(true);
    expect(ctx.calls.some(call => call.method === "lineTo")).toBe(true);
  });

  it("text tool opens a floating textarea: Enter commits, Escape cancels", async () => {
    await mountSurface();
    await click("fs-annotate-tool-text");
    const ctx = contexts[0] as FakeCtx;
    await gesture([[100, 80]]);
    const textarea = host.querySelector('[data-testid="fs-annotate-text"]') as HTMLTextAreaElement;
    expect(textarea).not.toBeNull();
    await typeText(textarea, "hello");
    await act(async () => {
      textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    });
    expect(host.querySelector('[data-testid="fs-annotate-text"]')).toBeNull();
    expect(fillTexts(ctx, "hello")).toBe(1);

    await gesture([[140, 120]]);
    const second = host.querySelector('[data-testid="fs-annotate-text"]') as HTMLTextAreaElement;
    await typeText(second, "discarded");
    await act(async () => {
      second.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    });
    expect(host.querySelector('[data-testid="fs-annotate-text"]')).toBeNull();
    expect(fillTexts(ctx, "discarded")).toBe(0);
  });

  it("undo/redo shortcuts act on the focused surface and yield to the textarea", async () => {
    await mountSurface();
    await click("fs-annotate-tool-serial");
    const ctx = contexts[0] as FakeCtx;
    await gesture([[100, 80]]);
    expect(fillTexts(ctx, "1")).toBe(1);

    const canvas = host.querySelector("canvas") as HTMLCanvasElement;
    await act(async () => {
      canvas.focus();
    });
    const undo = new KeyboardEvent("keydown", { key: "z", ctrlKey: true, bubbles: true, cancelable: true });
    await act(async () => {
      window.dispatchEvent(undo);
    });
    expect(undo.defaultPrevented).toBe(true);
    expect(fillTexts(ctx, "1")).toBe(1);
    const redo = new KeyboardEvent("keydown", { key: "y", ctrlKey: true, bubbles: true, cancelable: true });
    await act(async () => {
      window.dispatchEvent(redo);
    });
    expect(redo.defaultPrevented).toBe(true);
    expect(fillTexts(ctx, "1")).toBe(2);

    // With the textarea focused the same chord belongs to native undo.
    await click("fs-annotate-tool-text");
    await gesture([[140, 120]]);
    const textarea = host.querySelector('[data-testid="fs-annotate-text"]') as HTMLTextAreaElement;
    const native = new KeyboardEvent("keydown", { key: "z", ctrlKey: true, bubbles: true, cancelable: true });
    await act(async () => {
      textarea.dispatchEvent(native);
    });
    expect(native.defaultPrevented).toBe(false);
    expect(fillTexts(ctx, "1")).toBe(2);
  });

  it("keeps finish disabled with its reason until the save channel is wired", async () => {
    await mountSurface();
    const finish = host.querySelector('[data-testid="fs-annotate-finish"]') as HTMLButtonElement;
    expect(finish.disabled).toBe(true);
    expect(finish.title).toBe("保存通道未接线");
  });

  it("finish exports a PNG through onFinish, and a null toBlob surfaces the failure", async () => {
    const onFinish = vi.fn();
    await mountSurface({ onFinish });
    await click("fs-annotate-tool-serial");
    await gesture([[100, 80]]);
    await click("fs-annotate-finish");
    await act(async () => {});
    expect(onFinish).toHaveBeenCalledTimes(1);
    const png = onFinish.mock.calls[0]?.[0] as Uint8Array;
    expect(png).toBeInstanceOf(Uint8Array);
    // The export composites the photo under the strokes on its own canvas.
    const exportCtx = contexts[1] as FakeCtx;
    expect(exportCtx.calls.some(call => call.method === "drawImage")).toBe(true);
    expect(exportCtx.calls.some(call => call.method === "fillText" && call.args[0] === "1")).toBe(true);

    onFinish.mockClear();
    blobResult = null;
    await click("fs-annotate-finish");
    expect(onFinish).not.toHaveBeenCalled();
    expect(host.querySelector('[data-testid="fs-annotate-error"]')?.textContent).toBe("导出失败，请重试");
  });

  it("refuses a decode above forty megapixels before any canvas is allocated", async () => {
    naturalW = 8000;
    naturalH = 6000;
    const onRefuse = vi.fn();
    await mountSurface({ onRefuse });
    expect(onRefuse).toHaveBeenCalledTimes(1);
    expect(String(onRefuse.mock.calls[0]?.[0])).toContain("4000 万");
    expect(host.querySelector("canvas")).toBeNull();
    expect(contexts).toHaveLength(0);
  });

  it("hints that animated sources are edited as their first frame", async () => {
    await mountSurface({ path: "art/a.gif" });
    expect(host.querySelector('[data-testid="fs-annotate-hint"]')?.textContent).toBe("动图按首帧编辑");
  });

  it("shows no animated hint for a static png", async () => {
    await mountSurface();
    expect(host.querySelector('[data-testid="fs-annotate-hint"]')).toBeNull();
  });

  it("a decode failure offers the exit instead of a blank stage", async () => {
    const onExit = vi.fn();
    await act(async () => {
      root.render(
        createElement(AnnotateSurface, { bytes: new Uint8Array([1]), path: "art/a.png", t, onExit }),
      );
    });
    const img = host.querySelector("img");
    await act(async () => {
      img?.dispatchEvent(new Event("error"));
    });
    expect(host.querySelector('[data-testid="fs-annotate-error"]')).not.toBeNull();
    await click("fs-annotate-cancel");
    expect(onExit).toHaveBeenCalledTimes(1);
  });
});

/**
 * Animated sources are edited as their first frame, and the frame must not
 * keep moving under the strokes: the surface draws the decoded frame as the
 * canvas's own base instead of rendering an animating img. What is pinned here
 * is the DOM contract (no img while editing) and the one-decode identity;
 * pixel fidelity of the first frame is browser acceptance.
 */
describe("annotate animated sources", () => {
  it("edits a gif without an img: the canvas draws the decoded first frame as its base", async () => {
    await mountSurface({ path: "art/a.gif" });
    expect(host.querySelector("img")).toBeNull();
    const canvas = host.querySelector("canvas");
    expect(canvas?.getAttribute("width")).toBe("800");
    expect(canvas?.getAttribute("height")).toBe("600");
    const ctx = contexts[0] as FakeCtx;
    const base = ctx.calls.filter(call => call.method === "drawImage");
    expect(base.length).toBeGreaterThan(0);
    expect(base[0]?.args[0]).toBe(bitmaps[0]);
    expect(host.querySelector('[data-testid="fs-annotate-hint"]')?.textContent).toBe("动图按首帧编辑");
  });

  it("replays strokes over the same frozen frame, never a fresh decode", async () => {
    await mountSurface({ path: "art/a.gif" });
    await click("fs-annotate-tool-serial");
    const ctx = contexts[0] as FakeCtx;
    await gesture([[100, 80]]);
    const draws = ctx.calls.filter(call => call.method === "drawImage");
    expect(draws.length).toBeGreaterThanOrEqual(2);
    expect(draws.every(call => call.args[0] === bitmaps[0])).toBe(true);
    expect(fillTexts(ctx, "1")).toBe(1);
    expect(bitmaps).toHaveLength(1);
  });

  it("exports the displayed first frame without decoding again", async () => {
    const onFinish = vi.fn();
    await mountSurface({ path: "art/a.gif", onFinish });
    await click("fs-annotate-tool-serial");
    await gesture([[100, 80]]);
    await click("fs-annotate-finish");
    await act(async () => {});
    expect(onFinish).toHaveBeenCalledTimes(1);
    const exportCtx = contexts[1] as FakeCtx;
    const draw = exportCtx.calls.find(call => call.method === "drawImage");
    expect(draw?.args[0]).toBe(bitmaps[0]);
    expect(fillTexts(exportCtx, "1")).toBe(1);
    expect(bitmaps).toHaveLength(1);
    // The displayed base outlives the export; only unmount may close it.
    expect(bitmaps[0]?.close).not.toHaveBeenCalled();
  });

  it("a failed first-frame decode offers the exit instead of an animating img", async () => {
    vi.stubGlobal(
      "createImageBitmap",
      vi.fn(async () => {
        throw new Error("bad gif");
      }),
    );
    const onExit = vi.fn();
    await mountSurface({ path: "art/a.gif", onExit });
    expect(host.querySelector("img")).toBeNull();
    expect(host.querySelector("canvas")).toBeNull();
    expect(host.querySelector('[data-testid="fs-annotate-error"]')?.textContent).toBe("图片解码失败");
    await click("fs-annotate-cancel");
    expect(onExit).toHaveBeenCalledTimes(1);
  });

  it("refuses an oversized gif before any canvas is allocated", async () => {
    naturalW = 8000;
    naturalH = 6000;
    const onRefuse = vi.fn();
    await mountSurface({ path: "art/a.gif", onRefuse });
    expect(onRefuse).toHaveBeenCalledTimes(1);
    expect(String(onRefuse.mock.calls[0]?.[0])).toContain("4000 万");
    expect(host.querySelector("canvas")).toBeNull();
    expect(contexts).toHaveLength(0);
  });
});

/** The pane-level wiring runs against the real family adapter and a fake lazy surface. */
const surfaceMounts: AnnotateSurfaceProps[] = [];

function FakeAnnotateSurface(props: AnnotateSurfaceProps): ReactElement {
  surfaceMounts.push(props);
  useEffect(() => {
    if (props.path === "art/big.png") props.onRefuse?.("图片超过 4000 万像素，无法进入编辑");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return createElement("div", { "data-testid": "fake-annotate-surface", "data-path": props.path });
}

function FakeImageViewer(_props: SidebarViewerProps): ReactElement {
  return createElement("div", { "data-testid": "fake-image-viewer" });
}

const chunkCalls: string[] = [];
const chunkModules: Record<string, unknown> = {
  "./client.image.js": { renderer: "image", FamilyView: createFamilyView("image", FakeImageViewer) },
};

function paneFiles(withBytes: boolean) {
  return {
    list: async () => ({ ok: true, value: { entries: [], path: "" } }),
    read: async () => ({ ok: true, value: { text: "", offset: 1, totalLines: 1, eof: true } }),
    ...(withBytes
      ? {
          readBytes: async () => ({ ok: true, value: { data: new Uint8Array([1, 2, 3]) } }),
        }
      : {}),
  };
}

async function showPane(props: Record<string, unknown>): Promise<void> {
  await act(async () => {
    root.render(createElement(PreviewPane, { sessionId: "s1", t, ...props }));
  });
}

describe("preview pane annotate entry", () => {
  beforeEach(() => {
    surfaceMounts.length = 0;
    chunkCalls.length = 0;
    const require = ((specifier: string): unknown => {
      throw new Error(`unexpected platform require: ${specifier}`);
    }) as previewChunk.LoaderRequire;
    require.async = async (specifier: string): Promise<unknown> => {
      chunkCalls.push(specifier);
      const module = chunkModules[specifier];
      if (module === undefined) throw new Error(`no chunk built for ${specifier}`);
      return module;
    };
    previewChunk.boot(require);
    chunkModules["./client.annotate.js"] = { renderer: "annotate", AnnotateSurface: FakeAnnotateSurface };
  });

  it("offers editing only for bitmap images with a byte channel outside revisions", async () => {
    await showPane({ files: paneFiles(true), path: "art/a.png" });
    expect(host.querySelector('[data-testid="fs-preview-annotate"]')).not.toBeNull();
    // The button sits left of copy-path in the same action row.
    const actions = host.querySelector(".fx-preview-actions") as HTMLElement;
    const ids = [...actions.querySelectorAll("[data-testid]")].map(element => element.getAttribute("data-testid"));
    expect(ids.indexOf("fs-preview-annotate")).toBeLessThan(ids.indexOf("fs-preview-copy"));
  });

  it("hides the entry for svg, text, missing byte channel and commit versions", async () => {
    await showPane({ files: paneFiles(true), path: "art/a.svg" });
    expect(host.querySelector('[data-testid="fs-preview-annotate"]')).toBeNull();
    await showPane({ files: paneFiles(true), path: "docs/a.txt" });
    expect(host.querySelector('[data-testid="fs-preview-annotate"]')).toBeNull();
    await showPane({ files: paneFiles(false), path: "art/a.png" });
    expect(host.querySelector('[data-testid="fs-preview-annotate"]')).toBeNull();
    await showPane({
      files: paneFiles(true),
      path: "art/a.png",
      revision: "abc123",
      git: { show: async () => ({ ok: false, error: { code: "unsupported", message: "no" } }) },
    });
    expect(host.querySelector('[data-testid="fs-preview-annotate"]')).toBeNull();
  });

  it("the edit button fetches the lazy surface once and mounts it over the image family", async () => {
    await showPane({ files: paneFiles(true), path: "art/a.png" });
    expect(host.querySelector('[data-testid="fake-image-viewer"]')).not.toBeNull();
    expect(host.querySelector('[data-testid="fake-annotate-surface"]')).toBeNull();

    await click("fs-preview-annotate");
    expect(host.querySelector('[data-testid="fake-annotate-surface"]')).not.toBeNull();
    expect(host.querySelector('[data-testid="fake-image-viewer"]')).toBeNull();
    expect(surfaceMounts[0]?.path).toBe("art/a.png");
    expect(chunkCalls.filter(call => call === "./client.annotate.js")).toHaveLength(1);

    // A second file reuses the cached chunk; exiting restores the plain preview.
    await click("fs-preview-annotate");
    expect(host.querySelector('[data-testid="fake-annotate-surface"]')).toBeNull();
    expect(host.querySelector('[data-testid="fake-image-viewer"]')).not.toBeNull();
    await click("fs-preview-annotate");
    expect(chunkCalls.filter(call => call === "./client.annotate.js")).toHaveLength(1);
  });

  it("a refusal exits editing and keeps the reason on screen", async () => {
    await showPane({ files: paneFiles(true), path: "art/big.png" });
    await click("fs-preview-annotate");
    expect(host.querySelector('[data-testid="fake-annotate-surface"]')).toBeNull();
    expect(host.querySelector('[data-testid="fs-preview-annotate-notice"]')?.textContent).toContain("4000 万");
    expect(host.querySelector('[data-testid="fake-image-viewer"]')).not.toBeNull();
  });

  it("switching files drops the editing state", async () => {
    await showPane({ files: paneFiles(true), path: "art/a.png" });
    await click("fs-preview-annotate");
    expect(host.querySelector('[data-testid="fake-annotate-surface"]')).not.toBeNull();
    await showPane({ files: paneFiles(true), path: "art/b.png" });
    expect(host.querySelector('[data-testid="fake-annotate-surface"]')).toBeNull();
    expect(host.querySelector('[data-testid="fs-preview-annotate"]')).not.toBeNull();
  });
});

describe("loadAnnotateChunk", () => {
  async function freshChunkModule(): Promise<typeof import("../src/client/preview-chunk.ts")> {
    vi.resetModules();
    return import("../src/client/preview-chunk.ts");
  }

  function fakeRequire(modules: Record<string, unknown>): { require: previewChunk.LoaderRequire; calls: string[] } {
    const calls: string[] = [];
    const require = ((specifier: string): unknown => {
      throw new Error(`unexpected platform require: ${specifier}`);
    }) as previewChunk.LoaderRequire;
    require.async = async (specifier: string): Promise<unknown> => {
      calls.push(specifier);
      const module = modules[specifier];
      if (module === undefined) throw new Error(`no chunk built for ${specifier}`);
      return module;
    };
    return { require, calls };
  }

  it("names the package-local annotate file the way the loader keys it", async () => {
    const chunk = await freshChunkModule();
    expect(chunk.annotateChunkRoute()).toEqual({
      chunk: "client.annotate.js",
      id: "dsh-fs-explorer/client.annotate.js",
    });
  });

  it("refuses to fetch before the loader handed its require over", async () => {
    const chunk = await freshChunkModule();
    await expect(chunk.loadAnnotateChunk()).rejects.toThrowError(/loader require was not handed over/u);
  });

  it("fetches the surface once and caches the resolved chunk", async () => {
    const chunk = await freshChunkModule();
    const surface = (): null => null;
    const { require, calls } = fakeRequire({ "./client.annotate.js": { renderer: "annotate", AnnotateSurface: surface } });
    chunk.boot(require);
    const first = await chunk.loadAnnotateChunk();
    const second = await chunk.loadAnnotateChunk();
    expect(first.AnnotateSurface).toBe(surface);
    expect(second).toBe(first);
    expect(calls).toEqual(["./client.annotate.js"]);
  });

  it("rejects a chunk that is not the annotate surface and does not cache the failure", async () => {
    const chunk = await freshChunkModule();
    const modules: Record<string, unknown> = { "./client.annotate.js": { renderer: "image", AnnotateSurface: () => null } };
    const { require, calls } = fakeRequire(modules);
    chunk.boot(require);
    await expect(chunk.loadAnnotateChunk()).rejects.toThrowError(/is not the annotate surface/u);
    modules["./client.annotate.js"] = { renderer: "annotate", AnnotateSurface: () => null };
    await expect(chunk.loadAnnotateChunk()).resolves.toBeTruthy();
    expect(calls).toHaveLength(2);
  });
});
