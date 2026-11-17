// @vitest-environment jsdom
/**
 * Column widths persist through the editor, per file.
 *
 * The widget owns the gesture's DOM and the store owns the widths; this file
 * proves the editor wires the two: a drag that rests writes the file's entry,
 * a reopen of the same path paints the saved width, another file's table is
 * untouched, and a reset gesture reaches the store. jsdom has no layout, so a
 * drag that starts nowhere reads the 120px fallback base, never a measured
 * cell; the gesture itself is driven with real MouseEvents.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { EditorBody } from "../src/client/chunk/editor.tsx";
import type { EditorBodyProps } from "../src/client/contracts.ts";
import { translatorFor } from "../src/client/copy.ts";
import { TABLE_COLUMN_WIDTHS_KEY } from "../src/client/table-widths.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** A three-column table: three edges, each carrying a handle. */
const DOC = "# t\n\n| a | b | c |\n| --- | --- | --- |\n| 1 | 2 | 3 |\n";

/** Two tables in one file: the decoration pass reads the store once for both. */
const TWO_TABLES = `${DOC}\nbetween\n\n| d | e | f |\n| --- | --- | --- |\n| 4 | 5 | 6 |\n`;

function props(overrides: Partial<EditorBodyProps> = {}): EditorBodyProps {
  return {
    path: "notes/a.md",
    sessionId: "session-1",
    mode: "reading",
    text: DOC,
    t: translatorFor("zh"),
    onChange: () => {},
    ...overrides,
  };
}

/** The in-memory stand-in for the window's localStorage. */
class MemoryStorage {
  private readonly entries = new Map<string, string>();

  /** How many times the store was read; the per-pass read counts as one. */
  getItemCalls = 0;

  getItem(key: string): string | null {
    this.getItemCalls += 1;
    return this.entries.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.entries.set(key, value);
  }

  removeItem(key: string): void {
    this.entries.delete(key);
  }

  clear(): void {
    this.entries.clear();
  }
}

/** The stored widths doc, or an empty object when the key is absent. */
function widthsDoc(storage: MemoryStorage): Record<string, Record<string, number>> {
  const raw = storage.getItem(TABLE_COLUMN_WIDTHS_KEY);
  return raw === null ? {} : (JSON.parse(raw) as Record<string, Record<string, number>>);
}

describe("EditorBody table column persistence", () => {
  let host: HTMLDivElement;
  let root: Root | null = null;
  let storage: MemoryStorage;

  beforeEach(() => {
    // The product reads document.defaultView.localStorage; vitest's jsdom
    // redirects defaultView to the global scope, so stubbing the global is
    // the whole swap. Fresh per test: leftovers cannot leak across files.
    storage = new MemoryStorage();
    vi.stubGlobal("localStorage", storage);
    // Pin the mouse gesture path: this suite drives MouseEvents, and the
    // jsdom build carries a PointerEvent constructor the real browser match
    // would route the drag through instead.
    vi.stubGlobal("PointerEvent", undefined);
  });

  afterEach(async () => {
    await unmountBody();
    // Close any drag a test left live, so document listeners cannot leak.
    document.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
    vi.unstubAllGlobals();
  });

  async function mountBody(overrides: Partial<EditorBodyProps> = {}): Promise<void> {
    host = document.createElement("div");
    document.body.append(host);
    const created = createRoot(host);
    root = created;
    await act(async () => {
      created.render(createElement(EditorBody, props(overrides)));
    });
  }

  async function unmountBody(): Promise<void> {
    const current = root;
    if (current === null) return;
    root = null;
    await act(async () => {
      current.unmount();
    });
    host.remove();
  }

  function cols(): NodeListOf<HTMLTableColElement> {
    return host.querySelectorAll<HTMLTableColElement>("colgroup col");
  }

  function handleOf(index: number): HTMLElement {
    const handle = host.querySelector<HTMLElement>(
      `[data-testid="fs-md-col-handle"][data-col-index="${index}"]`,
    );
    if (handle === null) throw new Error(`no handle for column ${index}`);
    return handle;
  }

  /** Drag one edge from `from` to `to` and let it rest there. */
  function dragColumn(index: number, from: number, to: number): void {
    handleOf(index).dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0, clientX: from }));
    document.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: to }));
    document.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, clientX: to }));
  }

  it("paints a reading-mode table with resizable column handles", async () => {
    await mountBody();

    expect(host.querySelector(".fmd-table")).not.toBeNull();
    expect(host.querySelector('[data-testid="fs-md-col-handle"]')).not.toBeNull();
  });

  it("persists a drag's resting width under the file's own path", async () => {
    await mountBody();

    // jsdom measures nothing: the base falls back to 120px, the drag adds 40.
    dragColumn(0, 100, 140);

    expect(widthsDoc(storage)).toEqual({ "notes/a.md": { "0": 160 } });
  });

  it("restores the saved width when the same file is reopened", async () => {
    await mountBody();
    dragColumn(0, 100, 140);
    await unmountBody();

    await mountBody();

    expect(cols()[0]?.style.width).toBe("160px");
  });

  it("leaves another file's table at its own layout", async () => {
    await mountBody();
    dragColumn(0, 100, 140);
    await unmountBody();

    await mountBody({ path: "notes/b.md" });

    expect(cols()[0]?.style.width).toBe("");
  });

  it("stores nothing when a drag never moved", async () => {
    await mountBody();

    dragColumn(0, 100, 100);

    expect(widthsDoc(storage)).toEqual({});
  });

  it("reads the widths store once per decoration pass for every table in it", async () => {
    await mountBody({ text: TWO_TABLES });
    expect(host.querySelectorAll('[data-testid="fs-md-table"]')).toHaveLength(2);
    const passes = storage.getItemCalls;

    // One document change is one decoration pass that rebuilds both tables.
    await act(async () => {
      root?.render(createElement(EditorBody, props({ text: `${TWO_TABLES}tail\n` })));
    });

    expect(host.querySelectorAll('[data-testid="fs-md-table"]')).toHaveLength(2);
    expect(storage.getItemCalls - passes).toBe(1);
  });

  it("drops the stored entry when the handle is double-clicked", async () => {
    await mountBody();
    dragColumn(0, 100, 140);
    expect(widthsDoc(storage)["notes/a.md"]?.["0"]).toBe(160);

    handleOf(0).dispatchEvent(new MouseEvent("dblclick", { bubbles: true, button: 0 }));

    expect(widthsDoc(storage)["notes/a.md"]?.["0"]).toBeUndefined();
  });

  it("rests a drag into a recompute that repaints the other table at once", async () => {
    await mountBody({ text: TWO_TABLES });

    dragColumn(0, 100, 140);

    // The landing write must drive a decoration pass of its own: a block
    // widget that reflowed with no doc change leaves the editor's height
    // cache stale, and the pass is what redraws the block and refreshes it.
    // The reader-visible half of that is the file-wide table: its column
    // takes the new width immediately, not after the next selection moves.
    const tables = host.querySelectorAll('[data-testid="fs-md-table"]');
    const secondCols = tables[1]?.querySelectorAll<HTMLTableColElement>("colgroup col");
    expect(secondCols?.[0]?.style.width).toBe("160px");
  });

  it("keeps a handle usable across the recompute its own write triggers", async () => {
    await mountBody();

    handleOf(0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    handleOf(0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));

    // Two consecutive nudges must both land: the pass a write triggers
    // redraws the block, and a rebuilt handle would strand the keyboard
    // gesture on a detached element after the first key.
    expect(widthsDoc(storage)["notes/a.md"]?.["0"]).toBe(152);
  });
});
