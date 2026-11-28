// @vitest-environment jsdom
/**
 * The row renderer, through a real React root.
 *
 * jsdom has no layout, so the assertions are structural: which rows exist, what
 * they say, and how many survive a collapse. That is exactly the contract the
 * pure model already states — this suite exists to prove the renderer wires the
 * model to clicks without keeping a second copy of the expansion state.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { bindCopy } from "../src/client/copy.ts";
import { demoResult } from "../src/client/fixtures.ts";
import { Inspector, scalarText } from "../src/client/inspector/render.tsx";
import { buildResult, ItemType, type ScalarItem } from "../src/client/inspector/items.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");
let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

/** Render the demo result and return the number of visible rows. */
function renderDemo(): number {
  act(() => {
    root.render(createElement(Inspector, { root: demoResult(), initialExpandDepth: 2, t }));
  });
  return container.querySelectorAll("[data-pgc-row-id]").length;
}

describe("Inspector", () => {
  it("renders the root, every expanded row and the closing brackets", () => {
    const rows = renderDemo();
    // 3 rows × (1 row + 8 cells + 1 closing) + the root and its closing bracket.
    expect(rows).toBe(3 * 10 + 2);
  });

  it("shows scalar text with the kind's punctuation", () => {
    renderDemo();
    const cell = (id: string): string => container.querySelector(`[data-pgc-row-id="${id}"]`)?.textContent ?? "";
    expect(cell(".0.1")).toContain("'alpha'");
    expect(cell(".0.2")).toContain("true");
    expect(cell(".0.3")).toContain("12.50");
    expect(cell(".0.4")).toContain("9007199254740993n");
    expect(cell(".1.3")).toContain("NULL");
    expect(cell(".0.7")).toContain("\\xdeadbeef");
  });

  it("summarises a collapsed container and expands it on click", () => {
    const before = renderDemo();
    const meta = container.querySelector('[data-pgc-toggle=".0.6"]');
    expect(meta?.textContent).toBe("▸");
    expect(container.querySelector('[data-pgc-row-id=".0.6"]')?.textContent).toContain("{…}");

    act(() => {
      (meta as HTMLButtonElement).click();
    });

    // `{owner, pinned}` contributes two child rows and a closing bracket.
    expect(container.querySelectorAll("[data-pgc-row-id]").length).toBe(before + 3);
    const toggled = container.querySelector('[data-pgc-toggle=".0.6"]');
    expect(toggled?.textContent).toBe("▾");

    act(() => {
      (toggled as HTMLButtonElement).click();
    });
    expect(container.querySelectorAll("[data-pgc-row-id]").length).toBe(before);
  });

  it("keeps a duplicate column name as two distinct cells", () => {
    const tree = buildResult(
      [
        { name: "id", dataType: "int4" },
        { name: "id", dataType: "text" },
      ],
      [[1, "second"]],
    );
    act(() => {
      root.render(createElement(Inspector, { root: tree, initialExpandDepth: 2, t }));
    });
    const cells = [...container.querySelectorAll('[data-pgc-row-id^=".0."]')];
    expect(cells).toHaveLength(2);
    expect(cells[0]?.textContent).toContain("id: 1");
    expect(cells[1]?.textContent).toContain("id: 'second'");
  });
});

describe("scalarText", () => {
  const scalar = (valueKind: ScalarItem["valueKind"], value: unknown): ScalarItem => ({
    id: ".",
    parent: null,
    depth: 0,
    dataType: "text",
    comma: false,
    type: ItemType.Scalar,
    value,
    valueKind,
  });

  it("quotes strings and escapes the quote itself", () => {
    expect(scalarText(scalar("string", "it's"))).toBe("'it\\'s'");
  });

  it("truncates a very long string", () => {
    const text = scalarText(scalar("string", "x".repeat(300)));
    expect(text.length).toBeLessThan(260);
    expect(text.endsWith("…'")).toBe(true);
  });

  it("renders bytes as a PostgreSQL hex literal", () => {
    expect(scalarText(scalar("bytes", new Uint8Array([0xde, 0xad])))).toBe("\\xdead");
  });

  it("shows a timestamptz in the reader's own zone, not as the wire's UTC", () => {
    const wire = "2026-11-27T00:20:35.000Z";
    const shown = scalarText(scalar("temporal", wire));
    const local = new Date(wire);
    // The value is the same instant, spelled with local components; the
    // expectation is computed from the same Date so the assertion holds in any
    // timezone the suite runs in.
    expect(shown).toBe(
      `${String(local.getFullYear())}-${String(local.getMonth() + 1).padStart(2, "0")}-${String(local.getDate()).padStart(2, "0")} ${String(local.getHours()).padStart(2, "0")}:${String(local.getMinutes()).padStart(2, "0")}:${String(local.getSeconds()).padStart(2, "0")}`,
    );
    expect(shown.endsWith("Z")).toBe(false);
  });

  it("passes a zone-less timestamp through untouched", () => {
    expect(scalarText(scalar("temporal", "2026-11-27 08:20:35"))).toBe("2026-11-27 08:20:35");
  });
});
