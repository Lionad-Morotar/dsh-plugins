// @vitest-environment jsdom
/**
 * The editable quote channel: the facts a right-click reports, the gestures
 * the sink drives, and the two construction points that publish them.
 *
 * The pure helpers are asserted against worked offsets, the sink against a
 * recording face, and the two editor bodies against real CodeMirror views in
 * jsdom: a channel that registers but reports the wrong lines would pass a
 * shape test and still quote the wrong text.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { EditorBodyProps, QuoteSelection, QuoteSourceFace, QuoteSourceSinkFace } from "../src/client/contracts.ts";
import { translatorFor } from "../src/client/copy.ts";
import { attachQuoteMenu, createQuoteSource, lineRangeOffsets, selectionFacts, type QuoteEditorFace } from "../src/client/quote.ts";
import { mountEditable } from "../src/client/chunk/editor-kit.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const TEXT = "alpha\nbeta\ngamma\ndelta";

/** A face that records what the sink asked of it. */
function recordingFace(text = TEXT): {
  readonly face: QuoteEditorFace;
  readonly revealed: [number, number][];
  readonly inserted: string[];
  selection: { from: number; to: number };
} {
  const revealed: [number, number][] = [];
  const inserted: string[] = [];
  const state = { selection: { from: 0, to: 0 } };
  return {
    revealed,
    inserted,
    get selection() {
      return state.selection;
    },
    set selection(next: { from: number; to: number }) {
      state.selection = next;
    },
    face: {
      getText: () => text,
      getSelection: () => state.selection,
      revealRange: (from, to) => void revealed.push([from, to]),
      insert: value => void inserted.push(value),
    },
  };
}

describe("selectionFacts", () => {
  it("reports the caret's line for an empty selection", () => {
    expect(selectionFacts(TEXT, 7, 7)).toEqual({ fromLine: 2, toLine: 2, empty: true });
  });

  it("reports the lines a selection spans", () => {
    expect(selectionFacts(TEXT, 6, 16)).toEqual({ fromLine: 2, toLine: 3, empty: false });
  });

  it("does not count a line the selection only reaches the start of", () => {
    expect(selectionFacts(TEXT, 6, 11)).toEqual({ fromLine: 2, toLine: 2, empty: false });
  });

  it("orders a reversed interval", () => {
    expect(selectionFacts(TEXT, 16, 6)).toEqual({ fromLine: 2, toLine: 3, empty: false });
  });
});

describe("lineRangeOffsets", () => {
  it("selects whole lines through the last character of the end line", () => {
    expect(lineRangeOffsets(TEXT, 2, 3)).toEqual({ from: 6, to: 16 });
  });

  it("collapses a single line to its start", () => {
    expect(lineRangeOffsets(TEXT, 3, 3)).toEqual({ from: 11, to: 11 });
  });

  it("clamps out-of-range lines into the text", () => {
    expect(lineRangeOffsets(TEXT, 0, 99)).toEqual({ from: 0, to: 22 });
  });
});

describe("createQuoteSource", () => {
  let clipboard: string[];

  beforeEach(() => {
    clipboard = [];
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async (text: string) => void clipboard.push(text) },
    });
  });

  it("answers document scope and the face's selection facts", () => {
    const record = recordingFace();
    record.selection = { from: 6, to: 16 };
    const source = createQuoteSource(() => record.face);
    expect(source.scope).toBe("document");
    expect(source.selection()).toEqual({ fromLine: 2, toLine: 3, empty: false });
  });

  it("copies the selected text", async () => {
    const record = recordingFace();
    record.selection = { from: 6, to: 10 };
    createQuoteSource(() => record.face).copy();
    await Promise.resolve();
    expect(clipboard).toEqual(["beta"]);
  });

  it("copies the cursor's line when nothing is selected", async () => {
    const record = recordingFace();
    record.selection = { from: 7, to: 7 };
    createQuoteSource(() => record.face).copy();
    await Promise.resolve();
    expect(clipboard).toEqual(["beta"]);
  });

  it("selects the whole document and inserts through the face", () => {
    const record = recordingFace();
    const source = createQuoteSource(() => record.face);
    source.selectAll();
    source.insert?.("pasted");
    expect(record.revealed).toEqual([[0, TEXT.length]]);
    expect(record.inserted).toEqual(["pasted"]);
  });

  it("restores a line range as whole-line offsets", () => {
    const record = recordingFace();
    const source = createQuoteSource(() => record.face);
    source.revealLines(2, 3);
    source.revealLines(4, 4);
    expect(record.revealed).toEqual([
      [6, 16],
      [17, 17],
    ]);
  });

  it("degrades to an empty answer while the face is absent", () => {
    const source = createQuoteSource(() => null);
    expect(source.selection()).toEqual({ fromLine: 1, toLine: 1, empty: true });
    expect(() => {
      source.copy();
      source.selectAll();
      source.revealLines(2, 3);
    }).not.toThrow();
  });
});

describe("attachQuoteMenu", () => {
  it("claims the right-click and reports anchor and facts", () => {
    const host = document.createElement("div");
    document.body.append(host);
    const record = recordingFace();
    record.selection = { from: 6, to: 16 };
    const source = createQuoteSource(() => record.face);
    const reports: { anchor: { x: number; y: number }; facts: QuoteSelection }[] = [];
    const sink: QuoteSourceSinkFace = {
      register: () => {},
      menu: (anchor, facts) => void reports.push({ anchor, facts }),
    };
    const detach = attachQuoteMenu(host, source, sink);
    const event = new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 12, clientY: 34 });
    host.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(reports).toEqual([{ anchor: { x: 12, y: 34 }, facts: { fromLine: 2, toLine: 3, empty: false } }]);
    detach();
    const after = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
    host.dispatchEvent(after);
    expect(after.defaultPrevented).toBe(false);
    expect(reports).toHaveLength(1);
    host.remove();
  });
});

describe("mountEditable quote handle", () => {
  let host: HTMLDivElement;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
  });

  afterEach(() => {
    host.remove();
  });

  it("reports the selection offsets and inserts over the selection", () => {
    const changes: string[] = [];
    const handle = mountEditable(
      host,
      {
        text: "one\ntwo\nthree",
        path: "a.txt",
        language: "plaintext",
        onChange: text => void changes.push(text),
        onFindInvalidate: () => {},
        onSave: () => {},
      },
      [],
    );
    handle.revealRange(4, 7);
    expect(handle.selection?.()).toEqual({ from: 4, to: 7 });
    handle.insert?.("X");
    expect(handle.getText()).toBe("one\nX\nthree");
    // A paste is a user edit: the draft store must hear about it.
    expect(changes).toEqual(["one\nX\nthree"]);
    expect(handle.selection?.()).toEqual({ from: 5, to: 5 });
    handle.destroy();
  });
});

/** A sink that records registrations and menu reports. */
function recordingSink(): {
  readonly sink: QuoteSourceSinkFace;
  readonly sources: (QuoteSourceFace | null)[];
  readonly reports: { anchor: { x: number; y: number }; facts: QuoteSelection }[];
} {
  const sources: (QuoteSourceFace | null)[] = [];
  const reports: { anchor: { x: number; y: number }; facts: QuoteSelection }[] = [];
  return {
    sources,
    reports,
    sink: {
      register: source => void sources.push(source),
      menu: (anchor, facts) => void reports.push({ anchor, facts }),
    },
  };
}

describe("EditorBody quote channel", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  function props(overrides: Partial<EditorBodyProps> = {}): EditorBodyProps {
    return {
      path: "docs/a.md",
      sessionId: "s1",
      mode: "reading",
      text: TEXT,
      t: translatorFor("zh"),
      onChange: () => {},
      ...overrides,
    };
  }

  it("publishes a source, reports right-clicks, and restores lines", async () => {
    const { sink, sources, reports } = recordingSink();
    const { EditorBody } = await import("../src/client/chunk/editor.tsx");
    await act(async () => {
      root.render(createElement(EditorBody, props({ quote: sink })));
    });
    const source = sources.find((candidate): candidate is QuoteSourceFace => candidate !== null);
    expect(source).toBeDefined();
    expect(source?.scope).toBe("document");

    const editor = host.querySelector<HTMLElement>("[data-testid='fs-md-editor']");
    if (editor === null) throw new Error("editor did not mount");
    await act(async () => {
      editor.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 5, clientY: 6 }));
    });
    expect(reports).toHaveLength(1);
    expect(reports[0]?.facts).toEqual({ fromLine: 1, toLine: 1, empty: true });

    // The restore is observable through the same channel: the selection the
    // source reports afterwards is the one the dispatch made.
    await act(async () => {
      source?.revealLines(2, 3);
    });
    expect(source?.selection()).toEqual({ fromLine: 2, toLine: 3, empty: false });
  });

  it("keeps the native menu when the pane hands no quote channel", async () => {
    const { EditorBody } = await import("../src/client/chunk/editor.tsx");
    await act(async () => {
      root.render(createElement(EditorBody, props()));
    });
    const editor = host.querySelector<HTMLElement>("[data-testid='fs-md-editor']");
    if (editor === null) throw new Error("editor did not mount");
    const event = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
    editor.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });

  it("withdraws the source on unmount", async () => {
    const { sink, sources } = recordingSink();
    const { EditorBody } = await import("../src/client/chunk/editor.tsx");
    await act(async () => {
      root.render(createElement(EditorBody, props({ quote: sink })));
    });
    await act(async () => {
      root.render(createElement("div"));
    });
    expect(sources.at(-1)).toBeNull();
  });
});

describe("DelegatedBody quote channel", () => {
  let host: HTMLDivElement;
  let root: Root;
  let revealed: [number, number][];
  let inserted: string[];
  let EditorBody: (props: EditorBodyProps) => unknown;

  beforeEach(async () => {
    vi.resetModules();
    revealed = [];
    inserted = [];
    const loader = await import("../src/client/chunk-loader.ts");
    const require = ((specifier: string): unknown => {
      throw new Error(`unexpected platform require: ${specifier}`);
    }) as { (specifier: string): unknown; async(specifier: string): Promise<unknown> };
    require.async = async () => ({
      renderer: "batch-script",
      mount: (element: HTMLElement, options: { text: string }) => {
        let text = options.text;
        let selection = { from: 0, to: 0 };
        element.textContent = text;
        return {
          setText(next: string) {
            text = next;
            element.textContent = next;
          },
          getText: () => text,
          selection: () => selection,
          revealRange(from: number, to: number) {
            selection = { from, to };
            revealed.push([from, to]);
          },
          clearSelection() {},
          insert(value: string) {
            inserted.push(value);
            text = text.slice(0, selection.from) + value + text.slice(selection.to);
          },
          focus() {},
          destroy() {
            element.textContent = "";
          },
        };
      },
    });
    loader.boot(require);
    EditorBody = (await import("../src/client/chunk/editor.tsx")).EditorBody as never;
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  it("publishes the block's handle as a quote source once ready", async () => {
    const { sink, sources, reports } = recordingSink();
    await act(async () => {
      root.render(
        createElement(EditorBody as never, {
          path: "sample.rs",
          sessionId: "s1",
          mode: "source",
          text: TEXT,
          t: translatorFor("zh"),
          onChange: () => {},
          quote: sink,
        }),
      );
    });
    await act(async () => {
      await Promise.resolve();
    });
    const source = sources.find((candidate): candidate is QuoteSourceFace => candidate !== null);
    expect(source).toBeDefined();
    const editor = host.querySelector<HTMLElement>("[data-testid='fs-md-editor']");
    if (editor === null) throw new Error("delegated editor did not mount");
    await act(async () => {
      editor.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 1, clientY: 2 }));
    });
    expect(reports).toHaveLength(1);
    await act(async () => {
      source?.revealLines(2, 3);
      source?.insert?.("pasted");
    });
    expect(revealed).toEqual([[6, 16]]);
    expect(inserted).toEqual(["pasted"]);
  });
});
