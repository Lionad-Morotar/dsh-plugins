// @vitest-environment jsdom
/**
 * The body's quote menu: the rows it offers, the reasons it cannot, and the
 * line-to-offset math the read-only surface restores a selection with.
 *
 * The builder is asserted as a pure function of its facts, the same discipline
 * the tree menu keeps: the product decisions (which rows, which label, which
 * reason) are readable here without a rendered DOM. The pane-level wiring is
 * exercised below over a real mount, because a menu that paints but dispatches
 * nothing would pass every pure test and still be useless.
 */
import { act, createElement, useEffect } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { PreviewPane } from "../src/client/preview-pane.tsx";
import type { ContextMenuEntry } from "../src/client/context-menu.ts";
import {
  QUOTE_MENU_ACTION,
  buildQuoteMenu,
  lineRangeOffsets,
  type QuoteSelection,
  type QuoteSourceFace,
} from "../src/client/quote-surface.ts";
import { createRendererRegistry, type RendererBodyProps } from "../src/client/renderer-registry.ts";
import { setMenuKitForTest } from "../src/client/platform.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** Identity translator: labels come back as their keys, which is what we assert. */
const t = (key: string): string => key;

const RANGE: QuoteSelection = { fromLine: 3, toLine: 5, empty: false };
const WRITABLE = { session: true, insertReference: true, source: true };

function rowOf(entries: readonly ContextMenuEntry[], id: string): ContextMenuEntry | undefined {
  return entries.find(entry => entry.id === id);
}

describe("buildQuoteMenu", () => {
  it("labels the reference row with the selected line range", () => {
    const rows = buildQuoteMenu({ facts: RANGE, canInsert: true, canPaste: true, inputTarget: WRITABLE }, t);
    const reference = rowOf(rows, QUOTE_MENU_ACTION.reference);
    expect(reference?.label).toBe("menu.reference L3-L5");
    expect(reference?.disabled).toBeUndefined();
  });

  it("labels a cursor-only quote as one line", () => {
    const rows = buildQuoteMenu(
      { facts: { fromLine: 7, toLine: 7, empty: true }, canInsert: true, canPaste: true, inputTarget: WRITABLE },
      t,
    );
    expect(rowOf(rows, QUOTE_MENU_ACTION.reference)?.label).toBe("menu.reference L7");
  });

  it("offers paste only to a source that can insert", () => {
    const editable = buildQuoteMenu({ facts: RANGE, canInsert: true, canPaste: true, inputTarget: WRITABLE }, t);
    expect(editable.map(entry => entry.id)).toEqual([
      QUOTE_MENU_ACTION.reference,
      QUOTE_MENU_ACTION.copy,
      QUOTE_MENU_ACTION.paste,
      QUOTE_MENU_ACTION.selectAll,
    ]);
    const readOnly = buildQuoteMenu({ facts: RANGE, canInsert: false, canPaste: true, inputTarget: WRITABLE }, t);
    expect(readOnly.map(entry => entry.id)).toEqual([
      QUOTE_MENU_ACTION.reference,
      QUOTE_MENU_ACTION.copy,
      QUOTE_MENU_ACTION.selectAll,
    ]);
  });

  it("disables paste with a reason when the clipboard cannot be read", () => {
    const rows = buildQuoteMenu({ facts: RANGE, canInsert: true, canPaste: false, inputTarget: WRITABLE }, t);
    const paste = rowOf(rows, QUOTE_MENU_ACTION.paste);
    expect(paste?.disabled).toBe(true);
    expect(paste?.reason).toBe("quote.paste.reason");
  });

  it("disables the reference row with the composer's own reason", () => {
    const noSession = buildQuoteMenu({ facts: RANGE, canInsert: true, canPaste: true }, t);
    expect(rowOf(noSession, QUOTE_MENU_ACTION.reference)?.reason).toBe("menu.reference.reason.noSession");
    const noReference = buildQuoteMenu(
      { facts: RANGE, canInsert: true, canPaste: true, inputTarget: { session: true, insertReference: false, source: true } },
      t,
    );
    expect(rowOf(noReference, QUOTE_MENU_ACTION.reference)?.reason).toBe("menu.reference.reason.noReference");
    const noSource = buildQuoteMenu(
      { facts: RANGE, canInsert: true, canPaste: true, inputTarget: { session: true, insertReference: true, source: false } },
      t,
    );
    expect(rowOf(noSource, QUOTE_MENU_ACTION.reference)?.reason).toBe("menu.reference.reason.noReferenceSource");
  });

  it("blocks referencing a commit version even with a writable composer", () => {
    const rows = buildQuoteMenu(
      { facts: RANGE, canInsert: true, canPaste: true, revision: true, inputTarget: WRITABLE },
      t,
    );
    const reference = rowOf(rows, QUOTE_MENU_ACTION.reference);
    expect(reference?.disabled).toBe(true);
    expect(reference?.reason).toBe("menu.reference.reason.revision");
  });
});

describe("lineRangeOffsets", () => {
  const text = "alpha\nbeta\ngamma\ndelta";

  it("selects whole lines through the last character of the end line", () => {
    expect(lineRangeOffsets(text, 2, 3)).toEqual({ from: 6, to: 16 });
  });

  it("collapses a single line to its start", () => {
    expect(lineRangeOffsets(text, 3, 3)).toEqual({ from: 11, to: 11 });
  });

  it("clamps out-of-range lines into the text", () => {
    expect(lineRangeOffsets(text, 0, 99)).toEqual({ from: 0, to: 22 });
    expect(lineRangeOffsets(text, 99, 100)).toEqual({ from: 17, to: 17 });
  });

  it("answers zero offsets for empty text", () => {
    expect(lineRangeOffsets("", 1, 3)).toEqual({ from: 0, to: 0 });
  });

  it("treats a trailing newline as an empty final line", () => {
    expect(lineRangeOffsets("a\n", 2, 2)).toEqual({ from: 2, to: 2 });
  });
});

/**
 * The pane over a body that self-reports its quote channel.
 *
 * The body here is a stand-in for the editor chunks: it registers a source and
 * reports a right-click, which is the whole contract the pane relies on. What
 * is under test is the pane's half — the menu it paints from the report and the
 * gestures it dispatches back to the source.
 */
describe("preview pane quote menu", () => {
  let host: HTMLDivElement;
  let root: Root;
  let source: QuoteSourceFace;
  let copied: number;
  let selectedAll: number;
  let inserted: string[];
  let referenced: QuoteSelection[];

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    copied = 0;
    selectedAll = 0;
    inserted = [];
    referenced = [];
    setMenuKitForTest({});
    source = {
      scope: "document",
      selection: () => RANGE,
      copy: () => {
        copied += 1;
      },
      selectAll: () => {
        selectedAll += 1;
      },
      insert: text => {
        inserted.push(text);
      },
      revealLines: () => {},
    };
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async () => {},
        readText: async () => "pasted text",
      },
    });
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
    setMenuKitForTest(null);
  });

  /** Mount one text file whose body publishes the quote source above. */
  async function mount(): Promise<void> {
    const registry = createRendererRegistry();
    registry.register({
      id: "test.quote-body",
      label: "Quote body",
      match: { extensions: [".txt"] },
      priority: 100,
      pageOnly: true,
      load: async () => ({
        renderer: "test-quote",
        Body: (props: RendererBodyProps) => {
          const quote = props.quote;
          // The registration lifecycle mirrors the find channel: publish on
          // mount, withdraw on unmount, never during render.
          useEffect(() => {
            if (quote === undefined) return;
            quote.register(source);
            return () => quote.register(null);
          }, [quote]);
          return createElement("div", {
            "data-testid": "quote-body",
            onContextMenu: (event: { preventDefault(): void; clientX: number; clientY: number }) => {
              event.preventDefault();
              quote?.menu({ x: event.clientX, y: event.clientY }, source.selection());
            },
          });
        },
      }),
    });
    const files = {
      list: async () => ({ entries: [] }),
      read: async () => ({ ok: true, value: { text: "one\ntwo\nthree\n", offset: 1, totalLines: 3, eof: true } }),
    };
    await act(async () => {
      root.render(
        createElement(PreviewPane, {
          sessionId: "s1",
          files,
          path: "a.txt",
          t,
          renderers: registry,
          onQuoteReference: facts => referenced.push(facts),
          quoteInputTarget: () => WRITABLE,
        }),
      );
    });
    await act(async () => {
      await Promise.resolve();
    });
  }

  /** Right-click the body and let the menu paint. */
  async function rightClick(): Promise<void> {
    const body = host.querySelector<HTMLElement>("[data-testid='quote-body']");
    if (body === null) throw new Error("quote body did not mount");
    await act(async () => {
      body.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 12, clientY: 34 }));
    });
  }

  function menuRow(action: string): HTMLButtonElement {
    const found = host.querySelector<HTMLButtonElement>(`[data-testid='fx-menu-item'][data-action='${action}']`);
    if (found === null) throw new Error(`no menu row for ${action}`);
    return found;
  }

  it("paints the menu from the body's report and dispatches copy", async () => {
    await mount();
    await rightClick();
    expect(menuRow(QUOTE_MENU_ACTION.reference).textContent).toContain("menu.reference L3-L5");
    await act(async () => {
      menuRow(QUOTE_MENU_ACTION.copy).click();
    });
    expect(copied).toBe(1);
    expect(host.querySelector("[data-testid='fx-menu']")).toBeNull();
  });

  it("writes the reference through the view's callback with the reported facts", async () => {
    await mount();
    await rightClick();
    await act(async () => {
      menuRow(QUOTE_MENU_ACTION.reference).click();
    });
    expect(referenced).toEqual([RANGE]);
  });

  it("pastes the clipboard text into the source", async () => {
    await mount();
    await rightClick();
    await act(async () => {
      menuRow(QUOTE_MENU_ACTION.paste).click();
      await Promise.resolve();
    });
    expect(inserted).toEqual(["pasted text"]);
  });

  it("selects all through the source", async () => {
    await mount();
    await rightClick();
    await act(async () => {
      menuRow(QUOTE_MENU_ACTION.selectAll).click();
    });
    expect(selectedAll).toBe(1);
  });

  it("keeps the native menu when the body reports nothing", async () => {
    await mount();
    const body = host.querySelector<HTMLElement>("[data-testid='quote-body']");
    if (body === null) throw new Error("quote body did not mount");
    // A body that never calls sink.menu leaves the pane with no menu to paint.
    expect(host.querySelector("[data-testid='fx-menu']")).toBeNull();
  });
});
