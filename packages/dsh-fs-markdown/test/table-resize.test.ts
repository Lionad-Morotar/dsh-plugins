// @vitest-environment jsdom
/**
 * The reading-view table's column resize gesture.
 *
 * A reader who drags a squeezed column expects the table to follow the pointer
 * and the resting width to reach the host, while a press on a cell keeps
 * opening the source where it pointed. jsdom has no layout, so every width the
 * gesture reads starts from the injected widths or the 120px fallback, never
 * from a measured cell; the gesture itself is driven with real MouseEvents on
 * the handle and the document.
 */
import type { EditorView } from "@codemirror/view";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MARKDOWN_STYLES } from "../src/client/styles.ts";
import { TableWidget } from "../src/client/table-widget.ts";
import { planTables, type TableBlock } from "../src/client/tables.ts";

/** A three-column table: every header edge carries a handle, the last included. */
const DOC = "| A | B | C |\n| --- | --- | --- |\n| 1 | 2 | 3 |\n";

function firstTable(): TableBlock {
  const table = planTables(DOC)[0];
  if (table === undefined) throw new Error("the document has no table");
  return table;
}

function mount(widths?: Record<number, number>): { wrap: HTMLElement; dispatch: ReturnType<typeof vi.fn>; onWidthChange: ReturnType<typeof vi.fn>; requestMeasure: ReturnType<typeof vi.fn> } {
  const dispatch = vi.fn();
  const onWidthChange = vi.fn();
  const requestMeasure = vi.fn();
  const view = { dispatch, focus: vi.fn(), requestMeasure } as unknown as EditorView;
  const widget = new TableWidget(firstTable(), DOC, { onWidthChange, widths });
  return { wrap: widget.toDOM(view), dispatch, onWidthChange, requestMeasure };
}

function colsOf(wrap: HTMLElement): NodeListOf<HTMLTableColElement> {
  return wrap.querySelectorAll<HTMLTableColElement>("colgroup col");
}

function handleOf(wrap: HTMLElement, index: number): HTMLElement {
  const handle = wrap.querySelector<HTMLElement>(`[data-testid="fs-md-col-handle"][data-col-index="${index}"]`);
  if (handle === null) throw new Error(`no handle for column ${index}`);
  return handle;
}

function mouse(type: string, clientX = 0): MouseEvent {
  return new MouseEvent(type, { bubbles: true, button: 0, clientX });
}

/** The declarations of the first rule whose selector list is exactly `selector`. */
function rule(selector: string): Map<string, string> {
  const blocks = [...MARKDOWN_STYLES.matchAll(/([^{}]+)\{([^{}]*)\}/gu)];
  const block = blocks.find(match => (match[1] ?? "").replace(/\/\*[\s\S]*?\*\//gu, "").replace(/\s+/gu, " ").trim() === selector);
  if (block === undefined) throw new Error(`no rule for ${selector}`);
  const declarations = new Map<string, string>();
  for (const line of (block[2] ?? "").replace(/\/\*[\s\S]*?\*\//gu, "").split(";")) {
    const index = line.indexOf(":");
    if (index < 0) continue;
    declarations.set(line.slice(0, index).trim(), line.slice(index + 1).trim());
  }
  return declarations;
}

// The default suites pin the mouse path by deleting the platform's
// PointerEvent at bind time; the pointer suite below restores it.
beforeEach(() => {
  vi.stubGlobal("PointerEvent", undefined);
});

afterEach(() => {
  // Close any drag a test left live, so document-level listeners cannot leak.
  document.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
  document.body.className = "";
  vi.unstubAllGlobals();
});

describe("TableWidget pointer gestures", () => {
  // The mouse suites above pin the baseline event set by deleting the
  // platform's PointerEvent; this suite runs on the jsdom-native one.
  beforeEach(() => {
    vi.unstubAllGlobals();
  });

  it("drags an edge through pointer events where the platform has them", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    const handle = handleOf(wrap, 0);
    handle.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, clientX: 100, pointerId: 1 }));
    document.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: 140, pointerId: 1 }));
    expect(colsOf(wrap)[0]?.style.width).toBe("160px");
    document.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, clientX: 140, pointerId: 1 }));
    expect(onWidthChange).toHaveBeenCalledWith(0, 160);
  });

  it("cleans up on pointercancel without storing the half gesture", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    const handle = handleOf(wrap, 0);
    handle.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, clientX: 100, pointerId: 1 }));
    document.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: 140, pointerId: 1 }));
    document.dispatchEvent(new PointerEvent("pointercancel", { bubbles: true, pointerId: 1 }));
    expect(onWidthChange).not.toHaveBeenCalled();
    expect(document.body.classList.contains("fmd-col-resizing")).toBe(false);
    // The listeners are gone: a stray late move no longer paints the drag.
    document.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: 200, pointerId: 1 }));
    expect(colsOf(wrap)[0]?.style.width).toBe("160px");
  });

  it("nudges through the keyboard on the pointer platform unchanged", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    handleOf(wrap, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(onWidthChange).toHaveBeenCalledWith(0, 136);
  });
});

describe("TableWidget column resizing", () => {
  it("renders one col per column, applying only the injected widths", () => {
    const { wrap } = mount({ 0: 120, 2: 200 });
    const cols = colsOf(wrap);
    expect(wrap.querySelector("colgroup")).not.toBeNull();
    expect(cols).toHaveLength(3);
    expect(cols[0]?.style.width).toBe("120px");
    expect(cols[2]?.style.width).toBe("200px");
    expect(cols[1]?.style.width).toBe("");
  });

  it("puts a keyboard-reachable handle on every header edge, the last included", () => {
    const { wrap } = mount();
    const handles = wrap.querySelectorAll('[data-testid="fs-md-col-handle"]');
    expect(handles).toHaveLength(3);
    expect(handles[0]?.getAttribute("data-col-index")).toBe("0");
    expect(handles[1]?.getAttribute("data-col-index")).toBe("1");
    expect(handles[2]?.getAttribute("data-col-index")).toBe("2");
    expect(handles[0]?.getAttribute("role")).toBe("separator");
    expect(handles[0]?.getAttribute("aria-orientation")).toBe("vertical");
    expect(handles[0]?.getAttribute("tabindex")).toBe("0");
  });

  it("drags the last column's edge, so the table's own width follows it", () => {
    const { wrap, onWidthChange } = mount({ 2: 100 });
    handleOf(wrap, 2).dispatchEvent(mouse("mousedown", 200));
    document.dispatchEvent(mouse("mousemove", 240));
    expect(colsOf(wrap)[2]?.style.width).toBe("140px");
    document.dispatchEvent(mouse("mouseup", 240));
    expect(onWidthChange).toHaveBeenCalledWith(2, 140);
  });

  it("announces the column, the range and the current width on every handle", () => {
    const { wrap } = mount({ 1: 200 });
    const handle = handleOf(wrap, 1);
    expect(handle.getAttribute("aria-label")).toBe("列 2 宽度");
    expect(handle.getAttribute("aria-valuemin")).toBe("48");
    expect(handle.getAttribute("aria-valuemax")).toBe("960");
    expect(handle.getAttribute("aria-valuenow")).toBe("200");
    expect(handle.title).toBe("列 2 宽度");
    // A column nobody dragged has no width of its own: the fallback a
    // layout-less host still needs stands in for the reading.
    expect(handleOf(wrap, 0).getAttribute("aria-valuenow")).toBe("120");
  });

  it("treats different injected widths as a different widget", () => {
    const table = firstTable();
    const a = new TableWidget(table, DOC, { widths: { 0: 100 } });
    const b = new TableWidget(table, DOC, { widths: { 0: 200 } });
    const twin = new TableWidget(table, DOC, { widths: { 0: 100 } });
    // CodeMirror reuses a widget's DOM while eq holds, so a decoration
    // pass that re-read the store with new widths must not eq the old one.
    expect(a.eq(b)).toBe(false);
    expect(a.eq(twin)).toBe(true);
    expect(a.eq(new TableWidget(table, DOC))).toBe(false);
  });

  it("leaves the store alone when a press never moved the edge", () => {
    const { wrap, onWidthChange } = mount();
    handleOf(wrap, 0).dispatchEvent(mouse("mousedown", 100));
    document.dispatchEvent(mouse("mouseup", 100));
    expect(onWidthChange).not.toHaveBeenCalled();
    expect(colsOf(wrap)[0]?.style.width).toBe("");
  });

  it("keeps an injected width through a zero-delta click", () => {
    const { wrap, onWidthChange } = mount({ 0: 200 });
    handleOf(wrap, 0).dispatchEvent(mouse("mousedown", 90));
    document.dispatchEvent(mouse("mouseup", 90));
    expect(onWidthChange).not.toHaveBeenCalled();
    expect(colsOf(wrap)[0]?.style.width).toBe("200px");
  });

  it("rests on the width the browser actually renders, syncing the inline rule", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    const col = colsOf(wrap)[0];
    if (col === undefined) throw new Error("no col");
    // The CSS floor can hold a column wider than the gesture asked. jsdom
    // measures 0, so the rendered width is stubbed to the floored value the
    // real browser would report.
    vi.spyOn(col, "getBoundingClientRect").mockReturnValue({ width: 99 } as DOMRect);
    handleOf(wrap, 0).dispatchEvent(mouse("mousedown", 100));
    document.dispatchEvent(mouse("mousemove", 60));
    expect(col.style.width).toBe("80px");
    document.dispatchEvent(mouse("mouseup", 60));
    expect(onWidthChange).toHaveBeenCalledWith(0, 99);
    expect(col.style.width).toBe("99px");
    expect(handleOf(wrap, 0).getAttribute("aria-valuenow")).toBe("99");
  });

  it("rests a keyboard nudge on the rendered width too", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    const col = colsOf(wrap)[0];
    if (col === undefined) throw new Error("no col");
    vi.spyOn(col, "getBoundingClientRect").mockReturnValue({ width: 99 } as DOMRect);
    handleOf(wrap, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(onWidthChange).toHaveBeenCalledWith(0, 99);
    expect(col.style.width).toBe("99px");
  });

  it("keeps a handle press out of the editor while a cell press still reveals source", () => {
    const { wrap, dispatch } = mount();
    handleOf(wrap, 0).dispatchEvent(mouse("mousedown", 10));
    expect(dispatch).not.toHaveBeenCalled();
    const cell = wrap.querySelector("td");
    if (cell === null) throw new Error("no body cell");
    cell.dispatchEvent(mouse("mousedown", 5));
    expect(dispatch).toHaveBeenCalledTimes(1);
  });

  it("drags an injected width and reports the resting px", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    handleOf(wrap, 0).dispatchEvent(mouse("mousedown", 100));
    document.dispatchEvent(mouse("mousemove", 140));
    expect(colsOf(wrap)[0]?.style.width).toBe("160px");
    expect(document.body.classList.contains("fmd-col-resizing")).toBe(true);
    document.dispatchEvent(mouse("mouseup", 140));
    expect(onWidthChange).toHaveBeenCalledWith(0, 160);
    expect(document.body.classList.contains("fmd-col-resizing")).toBe(false);
  });

  it("falls back to the 120px base when no width is injected", () => {
    const { wrap, onWidthChange } = mount();
    handleOf(wrap, 0).dispatchEvent(mouse("mousedown", 0));
    document.dispatchEvent(mouse("mousemove", 30));
    expect(colsOf(wrap)[0]?.style.width).toBe("150px");
    document.dispatchEvent(mouse("mouseup", 30));
    expect(onWidthChange).toHaveBeenCalledWith(0, 150);
  });

  it("resets a column on a handle double click", () => {
    const { wrap, onWidthChange } = mount({ 1: 200 });
    handleOf(wrap, 1).dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
    expect(onWidthChange).toHaveBeenCalledWith(1, null);
    expect(colsOf(wrap)[1]?.style.width).toBe("");
  });

  it("nudges the current width by the step on a bare arrow", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    handleOf(wrap, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(onWidthChange).toHaveBeenCalledWith(0, 136);
    expect(colsOf(wrap)[0]?.style.width).toBe("136px");
  });

  it("parks the width on the bounds from Home and End", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    handleOf(wrap, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
    expect(onWidthChange).toHaveBeenCalledWith(0, 960);
    handleOf(wrap, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
    expect(onWidthChange).toHaveBeenLastCalledWith(0, 48);
    expect(colsOf(wrap)[0]?.style.width).toBe("48px");
  });

  it("resets on Delete", () => {
    const { wrap, onWidthChange } = mount({ 0: 120 });
    handleOf(wrap, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "Delete", bubbles: true }));
    expect(onWidthChange).toHaveBeenCalledWith(0, null);
    expect(colsOf(wrap)[0]?.style.width).toBe("");
    // A reset column has no width of its own; announcing a stale one would
    // lie, so the value reads as unknown until the next gesture.
    expect(handleOf(wrap, 0).getAttribute("aria-valuenow")).toBeNull();
  });

  it("leaves modifier chords with the host", () => {
    const { wrap, onWidthChange } = mount();
    handleOf(wrap, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, ctrlKey: true }));
    expect(onWidthChange).not.toHaveBeenCalled();
  });

  it("styles the handle strip and the resizing body", () => {
    expect(rule(".fmd-table th").get("position")).toBe("relative");
    const handle = rule(".fmd-table-col-handle");
    expect(handle.get("cursor")).toBe("col-resize");
    expect(handle.get("touch-action")).toBe("none");
    const resizing = rule("body.fmd-col-resizing");
    expect(resizing.get("user-select")).toBe("none");
    expect(resizing.get("cursor")).toBe("col-resize");
  });
});

describe("TableWidget height-map invalidation", () => {
  // A width write changes the widget's own DOM, and a rewrap that makes the
  // table taller changes it without any document change. CodeMirror caches
  // block-widget heights, so every write point must ask it to measure again
  // or a click on a line below the table maps through stale coordinates into
  // the table's source. A zero-delta press writes nothing and needs no
  // measure, so it stays unasserted here.

  it("asks for a re-measure while a drag paints and again when it rests", () => {
    const { wrap, requestMeasure } = mount({ 0: 120 });
    handleOf(wrap, 0).dispatchEvent(mouse("mousedown", 100));
    document.dispatchEvent(mouse("mousemove", 140));
    expect(requestMeasure.mock.calls.length).toBeGreaterThanOrEqual(1);
    document.dispatchEvent(mouse("mouseup", 140));
    expect(requestMeasure.mock.calls.length).toBeGreaterThanOrEqual(2);
  });

  it("asks for a re-measure after a keyboard nudge", () => {
    const { wrap, requestMeasure } = mount({ 0: 120 });
    handleOf(wrap, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(requestMeasure.mock.calls.length).toBeGreaterThanOrEqual(1);
  });

  it("asks for a re-measure after the keyboard bounds", () => {
    const { wrap, requestMeasure } = mount({ 0: 120 });
    handleOf(wrap, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
    expect(requestMeasure.mock.calls.length).toBeGreaterThanOrEqual(1);
  });

  it("asks for a re-measure after a keyboard reset", () => {
    const { wrap, requestMeasure } = mount({ 0: 120 });
    handleOf(wrap, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "Delete", bubbles: true }));
    expect(requestMeasure.mock.calls.length).toBeGreaterThanOrEqual(1);
  });

  it("asks for a re-measure after a double-click reset", () => {
    const { wrap, requestMeasure } = mount({ 1: 200 });
    handleOf(wrap, 1).dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
    expect(requestMeasure.mock.calls.length).toBeGreaterThanOrEqual(1);
  });

  it("adopts an existing DOM when the pass re-reads new widths, syncing the colgroup", () => {
    const { wrap, requestMeasure } = mount({ 0: 120 });
    const secondView = { dispatch: vi.fn(), focus: vi.fn(), requestMeasure: vi.fn() } as unknown as EditorView;
    const next = new TableWidget(firstTable(), DOC, { widths: { 0: 200 } });
    // A decoration pass that read the store after a gesture builds a new
    // widget with a new identity; adopting the live DOM keeps a focused
    // handle attached, and the colgroup is the only part carrying widths.
    const adopted = next.updateDOM(wrap, secondView);
    expect(adopted).toBe(true);
    expect(colsOf(wrap)[0]?.style.width).toBe("200px");
    // The adopted DOM keeps its listeners, so a gesture through it still
    // writes and still asks the editor it knows to measure again.
    handleOf(wrap, 0).dispatchEvent(mouse("mousedown", 100));
    document.dispatchEvent(mouse("mousemove", 140));
    document.dispatchEvent(mouse("mouseup", 140));
    expect(colsOf(wrap)[0]?.style.width).toBe("240px");
    expect(requestMeasure.mock.calls.length).toBeGreaterThanOrEqual(1);
  });
});
