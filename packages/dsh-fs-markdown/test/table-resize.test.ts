// @vitest-environment jsdom
import type { EditorView } from "@codemirror/view";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { TableWidget } from "../src/client/table-widget.ts";
import { planTables, type TableBlock } from "../src/client/tables.ts";

const DOC = "| A | B | C |\n| --- | --- | --- |\n| 1 | 2 | 3 |\n";
let frames: Map<number, FrameRequestCallback>;
let frameId: number;
let mounted: Array<{ widget: TableWidget; wrap: HTMLElement }>;

function firstTable(): TableBlock {
  const table = planTables(DOC)[0];
  if (table === undefined) throw new Error("the document has no table");
  return table;
}

function mount(widths?: Record<number, number>) {
  const dispatch = vi.fn();
  const onWidthChange = vi.fn();
  const requestMeasure = vi.fn();
  const view = { dispatch, focus: vi.fn(), requestMeasure } as unknown as EditorView;
  const widget = new TableWidget(firstTable(), DOC, { onWidthChange, widths });
  const wrap = widget.toDOM(view);
  for (const handle of wrap.querySelectorAll<HTMLElement>('[data-testid="fs-md-col-handle"]')) {
    handle.setPointerCapture = vi.fn();
    handle.releasePointerCapture = vi.fn();
  }
  mounted.push({ widget, wrap });
  return { widget, wrap, dispatch, onWidthChange, requestMeasure };
}

function colsOf(wrap: HTMLElement): NodeListOf<HTMLTableColElement> {
  return wrap.querySelectorAll<HTMLTableColElement>("colgroup col");
}

function handleOf(wrap: HTMLElement, index: number): HTMLElement {
  const handle = wrap.querySelector<HTMLElement>(`[data-testid="fs-md-col-handle"][data-col-index="${index}"]`);
  if (handle === null) throw new Error(`no handle for column ${index}`);
  return handle;
}

function pointer(handle: HTMLElement, type: string, clientX: number, pointerId = 1): void {
  handle.dispatchEvent(new PointerEvent(type, { bubbles: true, button: 0, clientX, pointerId }));
}

function flushFrame(): void {
  const pending = [...frames.values()];
  frames.clear();
  for (const callback of pending) callback(performance.now());
}

beforeEach(() => {
  frames = new Map();
  frameId = 0;
  mounted = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => {
    const id = ++frameId;
    frames.set(id, callback);
    return id;
  });
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation(id => {
    frames.delete(id);
  });
});

afterEach(() => {
  for (const { widget, wrap } of mounted) widget.destroy(wrap);
  document.body.className = "";
  vi.restoreAllMocks();
});

describe("表格列宽手柄", () => {
  it("为每列表头提供可聚焦的手柄，包括末列", () => {
    const { wrap } = mount({ 0: 120, 2: 200 });
    expect([...colsOf(wrap)].map(col => col.style.width)).toEqual(["120px", "", "200px"]);
    expect(wrap.querySelectorAll('[data-testid="fs-md-col-handle"]')).toHaveLength(3);
    const handle = handleOf(wrap, 2);
    expect(handle.className).toBe("fmd-table-col-handle");
    expect(handle.tabIndex).toBe(0);
    expect(handle.getAttribute("role")).toBe("separator");
    expect(handle.getAttribute("aria-orientation")).toBe("vertical");
    expect(handle.getAttribute("aria-label")).toBe("列 3 宽度");
    expect(handle.getAttribute("aria-valuemin")).toBe("48");
    expect(handle.getAttribute("aria-valuemax")).toBe("960");
    expect(handle.getAttribute("aria-valuenow")).toBe("200");
  });

  it("拖动末列时实时改宽，松开后报告最终宽度", () => {
    const { wrap, onWidthChange, requestMeasure } = mount({ 2: 100 });
    const handle = handleOf(wrap, 2);
    pointer(handle, "pointerdown", 200);
    pointer(handle, "pointermove", 240);
    flushFrame();
    expect(colsOf(wrap)[2]?.style.width).toBe("140px");
    expect(onWidthChange).not.toHaveBeenCalled();
    expect(requestMeasure).toHaveBeenCalled();
    pointer(handle, "pointerup", 250);
    expect(colsOf(wrap)[2]?.style.width).toBe("150px");
    expect(onWidthChange).toHaveBeenCalledWith(2, 150);
  });

  it("取消拖动时恢复自然宽或原有宽度，不保存半成品", () => {
    for (const widths of [undefined, { 0: 120 }]) {
      const { wrap, onWidthChange, requestMeasure } = mount(widths);
      const handle = handleOf(wrap, 0);
      pointer(handle, "pointerdown", 100);
      pointer(handle, "pointermove", 140);
      flushFrame();
      expect(colsOf(wrap)[0]?.style.width).toBe("160px");
      requestMeasure.mockClear();
      pointer(handle, "pointercancel", 140);
      expect(colsOf(wrap)[0]?.style.width).toBe(widths === undefined ? "" : "120px");
      expect(onWidthChange).not.toHaveBeenCalled();
      expect(requestMeasure).toHaveBeenCalled();
      pointer(handle, "pointermove", 200);
      flushFrame();
      expect(colsOf(wrap)[0]?.style.width).toBe(widths === undefined ? "" : "120px");
    }
  });

  it("忽略其他指针，并在手势回到原点时保留自然宽", () => {
    const { wrap, onWidthChange } = mount();
    const handle = handleOf(wrap, 0);
    pointer(handle, "pointerdown", 100, 1);
    pointer(handle, "pointermove", 200, 2);
    pointer(handle, "pointerup", 200, 2);
    flushFrame();
    expect(colsOf(wrap)[0]?.style.width).toBe("");
    pointer(handle, "pointermove", 140, 1);
    flushFrame();
    expect(colsOf(wrap)[0]?.style.width).toBe("160px");
    pointer(handle, "pointerup", 100, 1);
    expect(colsOf(wrap)[0]?.style.width).toBe("");
    expect(onWidthChange).not.toHaveBeenCalled();
  });

  it("Escape、失去指针捕获与卸载都会恢复正在拖动的列", () => {
    for (const ending of ["escape", "lostpointercapture", "destroy"] as const) {
      const { widget, wrap, onWidthChange } = mount({ 0: 120 });
      const handle = handleOf(wrap, 0);
      pointer(handle, "pointerdown", 100);
      pointer(handle, "pointermove", 140);
      flushFrame();
      expect(colsOf(wrap)[0]?.style.width).toBe("160px");
      if (ending === "escape") window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      else if (ending === "destroy") widget.destroy(wrap);
      else pointer(handle, ending, 140);
      expect(colsOf(wrap)[0]?.style.width).toBe("120px");
      expect(onWidthChange).not.toHaveBeenCalled();
      expect(document.body.classList.contains("dsh-resize-dragging")).toBe(false);
      pointer(handle, "pointerup", 160);
      expect(onWidthChange).not.toHaveBeenCalled();
    }
  });

  it("无法捕获指针时不启动拖动", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    const handle = handleOf(wrap, 0);
    handle.setPointerCapture = () => { throw new Error("pointer disappeared"); };
    pointer(handle, "pointerdown", 100);
    pointer(handle, "pointermove", 140);
    pointer(handle, "pointerup", 140);
    flushFrame();
    expect(colsOf(wrap)[0]?.style.width).toBe("120px");
    expect(onWidthChange).not.toHaveBeenCalled();
  });

  it("以浏览器实际渲染宽度覆盖拖动候选值", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    const col = colsOf(wrap)[0];
    if (col === undefined) throw new Error("no col");
    vi.spyOn(col, "getBoundingClientRect").mockReturnValue({ width: 99 } as DOMRect);
    const handle = handleOf(wrap, 0);
    pointer(handle, "pointerdown", 100);
    pointer(handle, "pointermove", 60);
    flushFrame();
    expect(col.style.width).toBe("80px");
    pointer(handle, "pointerup", 60);
    flushFrame();
    expect(col.style.width).toBe("99px");
    expect(onWidthChange).toHaveBeenCalledWith(0, 99);
    expect(handle.getAttribute("aria-valuenow")).toBe("99");
  });

  it("键盘调整、边界、复位和输入法组成状态互不干扰", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    const handle = handleOf(wrap, 0);
    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, isComposing: true }));
    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, ctrlKey: true }));
    expect(colsOf(wrap)[0]?.style.width).toBe("120px");
    expect(onWidthChange).not.toHaveBeenCalled();
    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(colsOf(wrap)[0]?.style.width).toBe("136px");
    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
    expect(colsOf(wrap)[0]?.style.width).toBe("960px");
    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
    expect(colsOf(wrap)[0]?.style.width).toBe("48px");
    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "Delete", bubbles: true }));
    expect(colsOf(wrap)[0]?.style.width).toBe("");
    expect(onWidthChange).toHaveBeenLastCalledWith(0, null);
  });

  it("双击复位列宽，点击手柄不会打开表格源码", () => {
    const { wrap, dispatch, onWidthChange } = mount({ 1: 200 });
    const handle = handleOf(wrap, 1);
    handle.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }));
    expect(dispatch).not.toHaveBeenCalled();
    handle.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
    expect(colsOf(wrap)[1]?.style.width).toBe("");
    expect(onWidthChange).toHaveBeenCalledWith(1, null);
    wrap.querySelector("td")?.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }));
    expect(dispatch).toHaveBeenCalledTimes(1);
  });

  it("复用 DOM 后同步列宽和读数，并把后续手势交给新的 widget", () => {
    const first = mount({ 0: 120, 1: 180 });
    const nextMeasure = vi.fn();
    const nextChange = vi.fn();
    const nextView = { dispatch: vi.fn(), focus: vi.fn(), requestMeasure: nextMeasure } as unknown as EditorView;
    const next = new TableWidget(firstTable(), DOC, { widths: { 0: 200 }, onWidthChange: nextChange });
    expect(next.updateDOM(first.wrap, nextView)).toBe(true);
    expect(colsOf(first.wrap)[0]?.style.width).toBe("200px");
    expect(handleOf(first.wrap, 0).getAttribute("aria-valuenow")).toBe("200");
    expect(colsOf(first.wrap)[1]?.style.width).toBe("");
    expect(handleOf(first.wrap, 1).getAttribute("aria-valuenow")).toBeNull();
    expect(nextMeasure).toHaveBeenCalled();
    const handle = handleOf(first.wrap, 0);
    pointer(handle, "pointerdown", 100);
    pointer(handle, "pointermove", 140);
    flushFrame();
    pointer(handle, "pointerup", 140);
    expect(colsOf(first.wrap)[0]?.style.width).toBe("240px");
    expect(nextChange).toHaveBeenCalledWith(0, 240);
    expect(first.onWidthChange).not.toHaveBeenCalled();
    next.destroy(first.wrap);
    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(colsOf(first.wrap)[0]?.style.width).toBe("240px");
  });
});
