// @vitest-environment jsdom
/**
 * B3 regression: a quote chip clicked while the read-only panel is already
 * active on another page must turn to the quoted page AND restore the in-page
 * selection.
 *
 * The focus-range suite drives the pane with a recording source, which answers
 * `revealLines` itself; this suite drives the real CodeSurface over fake editor
 * chunks, so the pending-quote hand-off, the page turn and the asynchronous
 * chunk mount are all the production ones. The fake editor models the one
 * CodeMirror fact the bug turns on: replacing the whole document maps any
 * selection that lived inside the replaced range away from its old offsets
 * (an interior cursor collapses to 0, an interior range spans the new text),
 * so a restore applied before the page's `update` cannot survive it.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { lineRangeOffsets, type QuoteRequest } from "../src/client/quote-surface.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

/** One fake editor's observable state, updated the way CodeMirror updates. */
interface FakeEditor {
  readonly id: number;
  doc: string;
  offset: number;
  sel: { from: number; to: number };
  destroyed: boolean;
}

/** Every handle operation in call order, for reading a failure's sequence. */
interface Call {
  readonly editor: number;
  readonly op: "mount" | "update" | "revealRange" | "destroy";
  readonly detail?: string;
}

const PAGE_LINES = 200;
const TOTAL_LINES = 260;

/** The fixture's text: one distinguishable line per absolute line number. */
function pageText(offset: number): string {
  const count = Math.max(0, Math.min(PAGE_LINES, TOTAL_LINES - offset + 1));
  return Array.from({ length: count }, (_, index) => `hs line ${String(offset + index).padStart(3, "0")}`).join("\n");
}

/** A file service answering 200-line pages, like the host's pager. */
function pagedFiles() {
  return {
    list: async () => ({ entries: [] }),
    read: async (_sessionId: string, _path: string, range?: { offset?: number; limit?: number }) => {
      const offset = range?.offset ?? 1;
      const limit = range?.limit ?? PAGE_LINES;
      const lines = Math.max(0, Math.min(limit, TOTAL_LINES - offset + 1));
      return {
        ok: true,
        value: {
          text: pageText(offset),
          offset,
          lines,
          totalLines: TOTAL_LINES,
          eof: offset + lines - 1 >= TOTAL_LINES,
        },
      };
    },
  };
}

describe("quote chip restore on an active paged panel (B3)", () => {
  let host: HTMLDivElement;
  let root: Root;
  let Pane: typeof import("../src/client/preview-pane.tsx").PreviewPane;
  let editors: FakeEditor[];
  let calls: Call[];
  let nextId: number;
  /** Stable across renders, the way the view's file face is. */
  let files: ReturnType<typeof pagedFiles>;

  beforeEach(async () => {
    vi.resetModules();
    Pane = (await import("../src/client/preview-pane.tsx")).PreviewPane;
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    editors = [];
    calls = [];
    nextId = 0;
    files = pagedFiles();
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  /**
   * One fake editor handle. `update` models CodeMirror's whole-document
   * replacement: the selection is mapped through the change, never kept.
   */
  function fakeHandle(options: { text: string; offset: number }) {
    const editor: FakeEditor = { id: (nextId += 1), doc: options.text, offset: options.offset, sel: { from: 0, to: 0 }, destroyed: false };
    editors.push(editor);
    calls.push({ editor: editor.id, op: "mount", detail: `offset=${String(options.offset)}` });
    return {
      update(text: string, offset: number) {
        const oldLen = editor.doc.length;
        const newLen = text.length;
        const mapPos = (pos: number, assoc: number): number => {
          if (pos <= 0) return 0;
          if (pos >= oldLen) return newLen;
          return assoc < 0 ? 0 : newLen;
        };
        const { from, to } = editor.sel;
        // SelectionRange.map: from maps with assoc +1, to with assoc -1; a
        // collapsed cursor maps with assoc -1. Then the doc becomes the page.
        const mappedFrom = from === to ? mapPos(from, -1) : mapPos(from, 1);
        const mappedTo = from === to ? mappedFrom : mapPos(to, -1);
        editor.doc = text;
        editor.offset = offset;
        editor.sel = { from: Math.min(mappedFrom, mappedTo), to: Math.max(mappedFrom, mappedTo) };
        calls.push({ editor: editor.id, op: "update", detail: `offset=${String(offset)} sel=${String(editor.sel.from)}-${String(editor.sel.to)}` });
      },
      revealRange(from: number, to: number) {
        const length = editor.doc.length;
        const start = Math.max(0, Math.min(from, length));
        const end = Math.max(start, Math.min(to, length));
        editor.sel = { from: start, to: end };
        calls.push({ editor: editor.id, op: "revealRange", detail: `${String(from)}-${String(to)} -> ${String(start)}-${String(end)}` });
      },
      clearSelection() {
        editor.sel = { from: editor.sel.to, to: editor.sel.to };
      },
      selection() {
        return { fromLine: editor.offset, toLine: editor.offset, empty: editor.sel.from === editor.sel.to };
      },
      destroy() {
        editor.destroyed = true;
        calls.push({ editor: editor.id, op: "destroy" });
      },
    };
  }

  /** Boot the chunk loader; the language chunk's settlement is the test's. */
  async function boot(options: { readonly languageDeferred?: boolean } = {}) {
    const previewChunk = await import("../src/client/preview-chunk.ts");
    let settleLanguage: { resolve(value: unknown): void } | null = null;
    const languageModule = {
      renderer: "python",
      mount: (_element: HTMLElement, opts: { text: string; offset: number }) => fakeHandle(opts),
    };
    const require = ((specifier: string): unknown => {
      throw new Error(`unexpected platform require: ${specifier}`);
    }) as { (specifier: string): unknown; async(specifier: string): Promise<unknown> };
    require.async = async (specifier: string): Promise<unknown> => {
      if (specifier === "./client.preview.js") {
        return {
          renderer: "codemirror",
          mountCodePreview: (_element: HTMLElement, opts: { text: string; offset: number }) => fakeHandle(opts),
          MarkdownView: () => null,
        };
      }
      if (specifier === "./client.lang-python.js") {
        if (options.languageDeferred === true) {
          return new Promise(resolve => {
            settleLanguage = { resolve };
          });
        }
        return languageModule;
      }
      throw new Error(`no chunk built for ${specifier}`);
    };
    previewChunk.boot(require);
    return {
      resolveLanguage: () => settleLanguage?.resolve(languageModule),
    };
  }

  /** Let the pane's promise chains and React's effects settle. */
  async function flush(): Promise<void> {
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    await act(async () => {
      for (let turn = 0; turn < 8; turn += 1) await Promise.resolve();
    });
  }

  async function mountPane(path: string, quoteRequest?: QuoteRequest): Promise<void> {
    await act(async () => {
      root.render(
        createElement(Pane, {
          sessionId: "s1",
          files,
          path,
          t,
          ...(quoteRequest === undefined ? {} : { quoteRequest }),
        }),
      );
    });
    await flush();
  }

  /** Re-render the same pane with a chip's restore request, as a click delivers it. */
  async function clickChip(path: string, request: QuoteRequest): Promise<void> {
    await act(async () => {
      root.render(
        createElement(Pane, { sessionId: "s1", files, path, t, quoteRequest: request }),
      );
    });
    await flush();
  }

  /** The live editor and the selection the quoted range must leave behind. */
  function expectRestored(): void {
    const live = editors.filter(editor => !editor.destroyed);
    expect(live, JSON.stringify(calls)).toHaveLength(1);
    const editor = live[0];
    expect(editor?.offset, JSON.stringify(calls)).toBe(201);
    expect(editor?.doc, JSON.stringify(calls)).toBe(pageText(201));
    const expected = lineRangeOffsets(pageText(201), 10, 14);
    expect(editor?.sel, JSON.stringify(calls)).toEqual(expected);
    expect(editor?.doc.slice(editor?.sel.from ?? 0, editor?.sel.to ?? 0)).toContain("hs line 210");
  }

  it("monochrome editor already mounted: chip turns the page and keeps the range", async () => {
    // `.xyz` has no catalogue row, so the preview chunk's monochrome editor
    // draws it — the readonly.hs fixture's route.
    await boot();
    await mountPane("a.xyz");
    expect(editors.filter(editor => !editor.destroyed)).toHaveLength(1);
    await clickChip("a.xyz", { key: "a.xyz", from: 210, to: 214, nonce: 1 });
    expectRestored();
  });

  it("language editor already mounted: chip turns the page and keeps the range", async () => {
    await boot();
    await mountPane("a.py");
    expect(editors.filter(editor => !editor.destroyed)).toHaveLength(1);
    await clickChip("a.py", { key: "a.py", from: 210, to: 214, nonce: 1 });
    expectRestored();
  });

  it("language chunk still in flight when the chip turns the page", async () => {
    const deferred = await boot({ languageDeferred: true });
    await mountPane("a.py");
    // No editor yet: the chunk has not landed. The chip must still restore.
    await clickChip("a.py", { key: "a.py", from: 210, to: 214, nonce: 1 });
    await act(async () => {
      deferred.resolveLanguage();
    });
    await flush();
    expectRestored();
  });

  it("a second chip click restores again after the reader turned back a page", async () => {
    await boot();
    await mountPane("a.xyz");
    await clickChip("a.xyz", { key: "a.xyz", from: 210, to: 214, nonce: 1 });
    expectRestored();
    // The reader turns back to page one with the toolbar gesture.
    await act(async () => {
      host.querySelector<HTMLElement>('[data-testid="fs-preview-prev"]')?.dispatchEvent(
        new MouseEvent("click", { bubbles: true }),
      );
    });
    await flush();
    await clickChip("a.xyz", { key: "a.xyz", from: 210, to: 214, nonce: 2 });
    expectRestored();
  });
});
