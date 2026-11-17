// @vitest-environment jsdom
/**
 * The finish flow: exported PNG to the host, then the three-piece set.
 *
 * The rpc is a fake, the canvas is a recording stub and the image box is a
 * stubbed measurement, so what is pinned here is the orchestration contract:
 * what the save request carries, what the composer receives on success, what
 * stays on screen on failure, and what an old host without the endpoint gets.
 * Pixels and real gestures are browser acceptance; the surface's own export
 * half already has its unit suite.
 */
import { act, createElement, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { SidebarViewerProps } from "dsh-preview-viewers/contracts.ts";

import { AnnotateSurface } from "../src/client/chunks/annotate.tsx";
import { createFamilyView } from "../src/client/chunks/family-view.tsx";
import { ZH } from "../src/client/copy.ts";
import { createAnnotationSaver } from "../src/client/document-session.ts";
import { bytesToBase64, createBuiltinRenderers } from "../src/client/preview-pane.tsx";
import * as previewChunk from "../src/client/preview-chunk.ts";
import { fsRefModelText } from "../src/client/reference.ts";
import { createRendererRegistry } from "../src/client/renderer-registry.ts";
import { createFsExplorerView, type WorkbenchFace } from "../src/client/view.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => ZH[key] ?? key;

/** The absolute path the fake host answers with; the chip must carry it verbatim. */
const ABS = "/Users/test/.data/dsh-fs-explorer/tmp/a-261116-120000-ab12.png";
const ABS_LABEL = "a-261116-120000-ab12.png";

describe("createAnnotationSaver", () => {
  it("answers undefined when the host exposes no document face", () => {
    expect(createAnnotationSaver({}, "s1")).toBeUndefined();
  });

  it("answers undefined on a host that predates the endpoint", () => {
    const ctx = { fsExplorerDocuments: { open: () => undefined } };
    expect(createAnnotationSaver(ctx, "s1")).toBeUndefined();
  });

  it("folds the generated envelope and binds the session", async () => {
    const saveAnnotation = vi.fn(async () => ({ ok: true, value: { ok: true, absolutePath: ABS, bytes: 3 } }));
    const saver = createAnnotationSaver({ fsExplorerDocuments: { open: () => undefined, saveAnnotation } }, "s1");
    expect(saver).toBeTypeOf("function");
    await expect(saver?.({ sourceName: "a.png", dataBase64: "cG5n" })).resolves.toEqual({
      ok: true,
      absolutePath: ABS,
      bytes: 3,
    });
    expect(saveAnnotation).toHaveBeenCalledWith({ sessionId: "s1", sourceName: "a.png", dataBase64: "cG5n" }, undefined);
  });

  it("folds a flat endpoint answer the same way", async () => {
    const ctx = { fsExplorerDocuments: { open: () => undefined, saveAnnotation: async () => ({ ok: true, absolutePath: ABS }) } };
    await expect(createAnnotationSaver(ctx, "s1")?.({ sourceName: "a.png", dataBase64: "cG5n" })).resolves.toEqual({
      ok: true,
      absolutePath: ABS,
    });
  });

  it("folds an endpoint refusal into code and message", async () => {
    const ctx = {
      fsExplorerDocuments: {
        open: () => undefined,
        saveAnnotation: async () => ({ ok: false, error: { code: "too-large", message: "over the budget" } }),
      },
    };
    await expect(createAnnotationSaver(ctx, "s1")?.({ sourceName: "a.png", dataBase64: "cG5n" })).resolves.toEqual({
      ok: false,
      code: "too-large",
      message: "over the budget",
    });
  });

  it("folds a transport refusal the same way", async () => {
    const ctx = {
      fsExplorerDocuments: {
        open: () => undefined,
        saveAnnotation: async () => ({ ok: false, error: { code: "io-error", message: "gateway refused" } }),
      },
    };
    await expect(createAnnotationSaver(ctx, "s1")?.({ sourceName: "a.png", dataBase64: "cG5n" })).resolves.toMatchObject({
      ok: false,
      code: "io-error",
      message: "gateway refused",
    });
  });

  it("reads a shapeless answer as invalid-response instead of throwing", async () => {
    for (const answer of [{ ok: true, value: { ok: true } }, "nonsense", null]) {
      const ctx = { fsExplorerDocuments: { open: () => undefined, saveAnnotation: async () => answer } };
      await expect(createAnnotationSaver(ctx, "s1")?.({ sourceName: "a.png", dataBase64: "cG5n" })).resolves.toMatchObject({
        ok: false,
        code: "invalid-response",
      });
    }
  });

  it("reads a thrown rpc as io-error", async () => {
    const ctx = {
      fsExplorerDocuments: {
        open: () => undefined,
        saveAnnotation: async () => {
          throw new Error("boom");
        },
      },
    };
    await expect(createAnnotationSaver(ctx, "s1")?.({ sourceName: "a.png", dataBase64: "cG5n" })).resolves.toEqual({
      ok: false,
      code: "io-error",
      message: "boom",
    });
  });

  it("reaches a hand-published namespace through the raw connection rpc", async () => {
    const call = vi.fn(async () => ({ ok: true, absolutePath: ABS, bytes: 3 }));
    const ctx = { get: (name: string) => (name === "connection" ? { rpc: { call } } : undefined) };
    const saver = createAnnotationSaver(ctx, "s1");
    await expect(saver?.({ sourceName: "a.png", dataBase64: "cG5n" })).resolves.toMatchObject({ ok: true, absolutePath: ABS });
    expect(call).toHaveBeenCalledWith(
      "/api",
      "fsExplorerDocuments/saveAnnotation",
      { args: { request: { sessionId: "s1", sourceName: "a.png", dataBase64: "cG5n" } } },
      undefined,
    );
  });
});

describe("bytesToBase64", () => {
  it("round-trips a payload larger than one fromCharCode chunk", () => {
    const bytes = new Uint8Array(0x8000 * 2 + 3);
    for (let index = 0; index < bytes.length; index += 1) bytes[index] = index % 256;
    const encoded = bytesToBase64(bytes);
    expect(Buffer.from(encoded, "base64").equals(Buffer.from(bytes))).toBe(true);
  });

  it("encodes an empty payload as the empty string", () => {
    expect(bytesToBase64(new Uint8Array(0))).toBe("");
  });
});

/** One recorded call of the fake canvas context. */
interface CtxCall {
  readonly method: string;
  readonly args: readonly unknown[];
}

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

let contexts: FakeCtx[] = [];
let ctxByCanvas = new WeakMap<HTMLCanvasElement, FakeCtx>();

class FakeResizeObserver {
  constructor(readonly callback: ResizeObserverCallback) {}
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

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

function FakeImageViewer(_props: SidebarViewerProps): ReactElement {
  return createElement("div", { "data-testid": "fake-image-viewer" });
}

let host: HTMLDivElement;
let root: Root;
let rpcAnswer: unknown;
let rpcCall: ReturnType<typeof vi.fn>;
let insertReference: ReturnType<typeof vi.fn>;
let insertText: ReturnType<typeof vi.fn>;
let focus: ReturnType<typeof vi.fn>;
let notify: ReturnType<typeof vi.fn>;
let writeText: ReturnType<typeof vi.fn>;
/** Whether the fake host exposes the annotation endpoint at all. */
let endpointPresent: boolean;

beforeEach(() => {
  contexts = [];
  ctxByCanvas = new WeakMap();
  localStorage.clear();
  rpcAnswer = { ok: true, value: { ok: true, absolutePath: ABS, bytes: 3 } };
  endpointPresent = true;
  rpcCall = vi.fn(async () => rpcAnswer);
  insertReference = vi.fn(() => true);
  insertText = vi.fn(() => true);
  focus = vi.fn();
  notify = vi.fn();
  writeText = vi.fn(async () => undefined);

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
    callback(new Blob(["png"], { type: "image/png" }));
  }) as unknown as typeof HTMLCanvasElement.prototype.toBlob);
  Object.defineProperty(URL, "createObjectURL", { configurable: true, value: vi.fn(() => "blob:fake") });
  Object.defineProperty(URL, "revokeObjectURL", { configurable: true, value: vi.fn() });
  vi.stubGlobal("ResizeObserver", FakeResizeObserver);
  Object.defineProperty(HTMLImageElement.prototype, "clientWidth", { configurable: true, get: () => 400 });
  Object.defineProperty(HTMLImageElement.prototype, "clientHeight", { configurable: true, get: () => 300 });
  Object.defineProperty(HTMLImageElement.prototype, "naturalWidth", { configurable: true, get: () => 800 });
  Object.defineProperty(HTMLImageElement.prototype, "naturalHeight", { configurable: true, get: () => 600 });
  Object.defineProperty(HTMLDivElement.prototype, "clientWidth", { configurable: true, get: () => 400 });
  Object.defineProperty(HTMLDivElement.prototype, "clientHeight", { configurable: true, get: () => 300 });
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  Element.prototype.setPointerCapture = vi.fn();
  Element.prototype.releasePointerCapture = vi.fn();

  const chunkModules: Record<string, unknown> = {
    "./client.image.js": { renderer: "image", FamilyView: createFamilyView("image", FakeImageViewer) },
    "./client.annotate.js": { renderer: "annotate", AnnotateSurface },
  };
  const require = ((specifier: string): unknown => {
    throw new Error(`unexpected platform require: ${specifier}`);
  }) as previewChunk.LoaderRequire;
  require.async = async (specifier: string): Promise<unknown> => {
    const module = chunkModules[specifier];
    if (module === undefined) throw new Error(`no chunk built for ${specifier}`);
    return module;
  };
  previewChunk.boot(require);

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

async function settle(): Promise<void> {
  await act(async () => {
    await new Promise(resolve => setTimeout(resolve, 10));
  });
}

async function click(testId: string): Promise<Element> {
  const element = host.querySelector(`[data-testid="${testId}"]`);
  expect(element, `missing ${testId}`).not.toBeNull();
  await act(async () => {
    element?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  return element as Element;
}

/** The fake host context: the endpoint is present only when the test says so. */
function rpcCtx() {
  return {
    get: (name: string) => {
      if (name !== "connection" || !endpointPresent) return undefined;
      return { rpc: { call: rpcCall } };
    },
  };
}

const workbench: WorkbenchFace = {
  version: 1,
  currentSessionId: () => "s1",
  openViewOrSwitch: () => ({ opened: false, focused: false }),
};

/** Mount the whole view over the fake host and open the image panel. */
async function mountView(): Promise<void> {
  // The entry registers the shipped renderers into the shared registry; the
  // image family contribution is what loads the family chunk for a bitmap.
  const registry = createRendererRegistry();
  for (const contribution of createBuiltinRenderers()) registry.register(contribution);
  const View = createFsExplorerView({
    workbench,
    version: 1,
    t,
    files: () => ({
      list: async () => ({ ok: true, value: { entries: [{ name: "a.png", type: "file" }], truncated: false } }),
      read: async () => ({ ok: true, value: { text: "", offset: 1, totalLines: 1, eof: true } }),
      readBytes: async () => ({ ok: true, value: { data: new Uint8Array([1, 2, 3]) } }),
    }),
    status: () => undefined,
    renderers: registry,
    reference: () => ({ insertReference, focus, notify }),
    referenceSourceAvailable: () => true,
    annotationSaver: sessionId => createAnnotationSaver(rpcCtx(), sessionId),
  });
  await act(async () => {
    root.render(
      createElement(View, {
        sessionId: "s1",
        viewRequest: { view: "fs-explorer", focus: "path:a.png" },
        completeViewRequest: () => {},
        inputActions: { captureInsertion: () => ({ start: 0, end: 0, draftRev: 1 }), insertText },
      }),
    );
  });
  await settle();
}

/** Enter editing, settle the surface's decode and commit one serial stroke. */
async function editOneStroke(): Promise<void> {
  await click("fs-preview-annotate");
  await settle();
  const img = host.querySelector("img");
  expect(img, "missing surface img").not.toBeNull();
  await act(async () => {
    img?.dispatchEvent(new Event("load"));
  });
  await click("fs-annotate-tool-serial");
  const canvas = host.querySelector("canvas");
  expect(canvas, "missing overlay canvas").not.toBeNull();
  await act(async () => {
    canvas?.dispatchEvent(pointerEvent("pointerdown", 100, 80));
  });
  await act(async () => {
    canvas?.dispatchEvent(pointerEvent("pointerup", 100, 80));
  });
  expect(fillTexts(contexts[0] as FakeCtx, "1")).toBeGreaterThan(0);
}

describe("finish flow over the whole view", () => {
  it("saves the PNG, writes the absolute chip, copies the path, notifies and exits", async () => {
    await mountView();
    await editOneStroke();
    await click("fs-annotate-finish");
    await settle();

    expect(rpcCall).toHaveBeenCalledTimes(1);
    const [scope, endpoint, payload] = rpcCall.mock.calls[0] as [string, string, { args: { request: Record<string, unknown> } }];
    expect(scope).toBe("/api");
    expect(endpoint).toBe("fsExplorerDocuments/saveAnnotation");
    expect(payload.args.request).toEqual({ sessionId: "s1", sourceName: "a.png", dataBase64: "cG5n" });

    expect(insertReference).toHaveBeenCalledTimes(1);
    const insert = insertReference.mock.calls[0]?.[0] as {
      source: string;
      ref: string;
      label: string;
      clipboardText: string;
      appearance: string;
    };
    expect(insert.source).toBe("lionad.fs");
    expect(insert.label).toBe(ABS_LABEL);
    expect(insert.clipboardText).toBe(`@${ABS}`);
    expect(insert.appearance).toBe("file");
    expect(JSON.parse(insert.ref)).toEqual({ path: ABS, label: ABS_LABEL, kind: "file", absolute: true });
    expect(fsRefModelText(insert.ref)).toBe(`@${ABS}`);
    expect(focus).toHaveBeenCalled();

    expect(writeText).toHaveBeenCalledWith(ABS);
    expect(notify).toHaveBeenCalledWith("info", "标注已保存");

    // Editing is over: the plain preview is back and the toggle reads closed.
    expect(host.querySelector('[data-testid="fs-annotate"]')).toBeNull();
    expect(host.querySelector('[data-testid="fake-image-viewer"]')).not.toBeNull();
    expect(host.querySelector('[data-testid="fs-preview-annotate"]')?.getAttribute("data-open")).toBe("false");
    expect(host.querySelector('[data-testid="fs-preview-annotate-notice"]')).toBeNull();
  });

  it("a refused save keeps the edit mode, the strokes and says why", async () => {
    rpcAnswer = { ok: true, value: { ok: false, error: { code: "io-error", message: "disk full" } } };
    await mountView();
    await editOneStroke();
    await click("fs-annotate-finish");
    await settle();

    const notice = host.querySelector('[data-testid="fs-preview-annotate-notice"]');
    expect(notice?.textContent).toContain("标注保存失败");
    expect(notice?.textContent).toContain("disk full");
    // The surface and its committed stroke survive; nothing was written elsewhere.
    expect(host.querySelector('[data-testid="fs-annotate"]')).not.toBeNull();
    expect(fillTexts(contexts[0] as FakeCtx, "1")).toBeGreaterThan(0);
    expect(host.querySelector('[data-testid="fs-preview-annotate"]')?.getAttribute("data-open")).toBe("true");
    expect(insertReference).not.toHaveBeenCalled();
    expect(writeText).not.toHaveBeenCalled();
    expect(notify).not.toHaveBeenCalled();
  });

  it("an old host without the endpoint keeps finish disabled with its reason", async () => {
    endpointPresent = false;
    await mountView();
    await editOneStroke();
    const finish = host.querySelector('[data-testid="fs-annotate-finish"]') as HTMLButtonElement;
    expect(finish.disabled).toBe(true);
    expect(finish.title).toBe("保存通道未接线");
    await click("fs-annotate-finish");
    await settle();
    expect(rpcCall).not.toHaveBeenCalled();
    expect(host.querySelector('[data-testid="fs-annotate"]')).not.toBeNull();
  });

  it("a transport that predates the endpoint fails honestly with the old-host reason", async () => {
    // The raw RPC face synthesizes every method, so a version skew (transport
    // present, endpoint absent) is detected at call time, not by the probe.
    rpcAnswer = {
      ok: false,
      error: { code: "gateway/invocation-unavailable", message: "no active Remote method exports this endpoint" },
    };
    await mountView();
    await editOneStroke();
    await click("fs-annotate-finish");
    await settle();
    const notice = host.querySelector('[data-testid="fs-preview-annotate-notice"]');
    expect(notice?.textContent).toContain("标注保存失败");
    expect(notice?.textContent).toContain("保存通道未接线");
    expect(host.querySelector('[data-testid="fs-annotate"]')).not.toBeNull();
    expect(insertReference).not.toHaveBeenCalled();
  });

  it("a clipboard without the async API still finishes through the fallback", async () => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
    const execCommand = vi.fn(() => true);
    Object.defineProperty(document, "execCommand", { configurable: true, value: execCommand });
    await mountView();
    await editOneStroke();
    await click("fs-annotate-finish");
    await settle();
    expect(execCommand).toHaveBeenCalledWith("copy");
    expect(host.querySelector('[data-testid="fs-annotate"]')).toBeNull();
    expect(notify).toHaveBeenCalledWith("info", "标注已保存");
  });
});