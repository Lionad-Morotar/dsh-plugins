// @vitest-environment jsdom
/**
 * Line-range focus: the spelling a quote chip opens with, the panel ledger
 * that keeps it, and the selection a pane restores from it.
 *
 * The range extends the existing `:<line>` suffix rather than adding a prefix,
 * so every caller that already jumps to a line keeps working and a quote chip
 * rides the same delivery chain. The pane-level tests below drive the whole
 * chain over a real mount: a request that parses but never selects would pass
 * every pure test and still leave the reader at the top of the file.
 */
import { act, createElement, useEffect } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { parseFocus } from "../src/client/model.ts";
import { consumeViewRequest, createPanelStack, panelKey, panelKeyFor, type ViewRequestSink } from "../src/client/panels.ts";
import { PreviewPane } from "../src/client/preview-pane.tsx";
import { createRendererRegistry, type RendererBodyProps } from "../src/client/renderer-registry.ts";
import type { QuoteRequest, QuoteSourceFace } from "../src/client/quote-surface.ts";
import { createFsExplorerView, type WorkbenchFace } from "../src/client/view.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

describe("parseFocus line ranges", () => {
  it("reads a range on the path spelling", () => {
    expect(parseFocus("path:src/a.ts:3-5")).toEqual({ path: "src/a.ts", line: 3, lineEnd: 5, absolute: false });
  });

  it("reads a range on the abs spelling without stripping the root", () => {
    expect(parseFocus("abs:/Users/x/a.ts:12-20")).toEqual({
      path: "/Users/x/a.ts",
      line: 12,
      lineEnd: 20,
      absolute: true,
    });
  });

  it("orders a reversed range", () => {
    expect(parseFocus("path:src/a.ts:5-3")).toEqual({ path: "src/a.ts", line: 3, lineEnd: 5, absolute: false });
  });

  it("keeps an explicit degenerate range restorable, end included", () => {
    // The end is what tells the view an explicit quote from the legacy
    // "line 1 = default position" spelling: a line-one chip rides `1-1`, so
    // collapsing the end away would strand it at the remembered page.
    expect(parseFocus("path:src/a.ts:4-4")).toEqual({ path: "src/a.ts", line: 4, lineEnd: 4, absolute: false });
    expect(parseFocus("path:src/a.ts:1-1")).toEqual({ path: "src/a.ts", line: 1, lineEnd: 1, absolute: false });
  });

  it("clamps a zero start to line one", () => {
    expect(parseFocus("abs:/x/a.ts:0-9")).toEqual({ path: "/x/a.ts", line: 1, lineEnd: 9, absolute: true });
  });

  it("keeps the single-line and line-less spellings unchanged", () => {
    expect(parseFocus("path:src/a.ts:42")).toEqual({ path: "src/a.ts", line: 42, absolute: false });
    expect(parseFocus("path:src/a.ts")).toEqual({ path: "src/a.ts", line: 1, absolute: false });
    expect(parseFocus("abs:/x/a.ts:x")).toEqual({ path: "/x/a.ts:x", line: 1, absolute: true });
  });
});

/** A sink that records what one request asked for. */
function recordingSink(): { readonly sink: ViewRequestSink; readonly opens: unknown[][] } {
  const opens: unknown[][] = [];
  return {
    opens,
    sink: {
      open: (...args: unknown[]) => void opens.push(args),
      reveal: () => {},
      enter: () => {},
    },
  };
}

describe("consumeViewRequest range delivery", () => {
  it("hands the range to the sink's open", () => {
    const { sink, opens } = recordingSink();
    expect(consumeViewRequest("path:src/a.ts:3-5", sink)).toBe(true);
    expect(opens).toEqual([["src/a.ts", 3, false, undefined, 5]]);
  });

  it("hands an absolute range through unchanged", () => {
    const { sink, opens } = recordingSink();
    expect(consumeViewRequest("abs:/x/a.ts:2-4", sink)).toBe(true);
    expect(opens).toEqual([["/x/a.ts", 2, true, undefined, 4]]);
  });

  it("leaves a single-line request without an end", () => {
    const { sink, opens } = recordingSink();
    expect(consumeViewRequest("path:src/a.ts:7", sink)).toBe(true);
    expect(opens).toEqual([["src/a.ts", 7, false, undefined, undefined]]);
  });
});

describe("panel stack line ranges", () => {
  it("keeps the range the opener asked for", () => {
    const stack = createPanelStack();
    stack.open("a.ts", 3, false, undefined, 5);
    expect(stack.activeEntry()).toMatchObject({ path: "a.ts", line: 3, lineEnd: 5 });
  });

  it("updates the range when the same file is reopened", () => {
    const stack = createPanelStack();
    stack.open("a.ts", 3, false, undefined, 5);
    let published = 0;
    stack.subscribe(() => {
      published += 1;
    });
    stack.open("a.ts", 8, false, undefined, 10);
    expect(stack.activeEntry()).toMatchObject({ line: 8, lineEnd: 10 });
    expect(published).toBe(1);
  });

  it("drops the range when a plain open lands on the same file", () => {
    const stack = createPanelStack();
    stack.open("a.ts", 3, false, undefined, 5);
    stack.open("a.ts");
    expect(stack.activeEntry()?.lineEnd).toBeUndefined();
    expect(stack.activeEntry()?.line).toBe(1);
  });

  it("ignores an end that does not run past the start", () => {
    const stack = createPanelStack();
    stack.open("a.ts", 9, false, undefined, 4);
    expect(stack.activeEntry()?.lineEnd).toBeUndefined();
  });
});

describe("panelKeyFor", () => {
  it("keys a workspace path the way the stack stores it", () => {
    expect(panelKeyFor("./src\\a.ts", false)).toBe("src/a.ts");
    expect(panelKeyFor("/src/a.ts", false)).toBe("src/a.ts");
  });

  it("keeps an absolute path's root", () => {
    expect(panelKeyFor("/Users/x/a.ts", true)).toBe("/Users/x/a.ts");
  });

  it("keys a commit version with the normalized revision", () => {
    expect(panelKeyFor("a.ts", false, "ABC1234")).toBe(panelKey("a.ts", "abc1234"));
  });

  it("answers undefined for an empty path", () => {
    expect(panelKeyFor("", false)).toBeUndefined();
  });
});

/**
 * The pane's half of the delivery chain.
 *
 * The body here stands in for the editor chunks with a recording source, so
 * what is asserted is the pane's orchestration: when it restores, whether it
 * turns the page first, and that one nonce restores exactly once.
 */
describe("preview pane quote restore", () => {
  let host: HTMLDivElement;
  let root: Root;
  let revealed: [number, number][];
  let source: QuoteSourceFace;
  let registered: boolean;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    revealed = [];
    registered = false;
    source = {
      scope: "page",
      selection: () => ({ fromLine: 1, toLine: 1, empty: true }),
      copy: () => {},
      selectAll: () => {},
      revealLines: (from, to) => {
        revealed.push([from, to]);
      },
    };
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  /** A file service whose pages are 200 lines, like the host's pager. */
  function pagedFiles(totalLines: number) {
    return {
      list: async () => ({ entries: [] }),
      read: async (_sessionId: string, _path: string, range?: { offset?: number; limit?: number }) => {
        const offset = range?.offset ?? 1;
        const limit = range?.limit ?? 200;
        const lines = Math.max(0, Math.min(limit, totalLines - offset + 1));
        const text = Array.from({ length: lines }, (_, index) => `line ${String(offset + index)}`).join("\n");
        return { ok: true, value: { text, offset, lines, totalLines, eof: offset + lines - 1 >= totalLines } };
      },
    };
  }

  /** Mount one pane whose body publishes the recording source. */
  async function mount(options: {
    readonly files: ReturnType<typeof pagedFiles>;
    readonly quoteRequest?: QuoteRequest;
    readonly scope?: "page" | "document";
    readonly lateRegister?: Promise<void>;
  }): Promise<void> {
    source = { ...source, ...(options.scope === undefined ? {} : { scope: options.scope }) };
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
          if (quote !== undefined && !registered) {
            registered = true;
            if (options.lateRegister !== undefined) {
              // The editor chunk arrives after the page: registration must be
              // able to take over a request that is already waiting. The gate
              // is resolved by the test itself, never by a wall-clock timer:
              // a timer races the assertions under load, and the "nothing
              // restored yet" checkpoint would flake on a slow machine.
              void options.lateRegister.then(() => quote.register(source));
            } else {
              queueMicrotask(() => quote.register(source));
            }
          }
          return createElement("div", { "data-testid": "quote-body" });
        },
      }),
    });
    await act(async () => {
      root.render(
        createElement(PreviewPane, {
          sessionId: "s1",
          files: options.files,
          path: "a.txt",
          t,
          renderers: registry,
          ...(options.quoteRequest === undefined ? {} : { quoteRequest: options.quoteRequest }),
        }),
      );
    });
    // A restore may turn the page, which is a second read and a second effect
    // pass; a macrotask lets the whole chain land before the assertion.
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
  }

  it("restores a range the held page already contains", async () => {
    await mount({ files: pagedFiles(500), quoteRequest: { key: "a.txt", from: 3, to: 5, nonce: 1 } });
    expect(revealed).toEqual([[3, 5]]);
  });

  it("turns to the page containing the range before restoring", async () => {
    await mount({ files: pagedFiles(500), quoteRequest: { key: "a.txt", from: 250, to: 252, nonce: 1 } });
    expect(revealed).toEqual([[250, 252]]);
    const range = host.querySelector("[data-testid='fs-preview-range']");
    expect(range?.textContent).toContain("201");
  });

  it("restores a single-line focus as a degenerate range", async () => {
    await mount({ files: pagedFiles(500), quoteRequest: { key: "a.txt", from: 7, to: 7, nonce: 1 } });
    expect(revealed).toEqual([[7, 7]]);
  });

  it("restores once per nonce, not on every re-render", async () => {
    const request: QuoteRequest = { key: "a.txt", from: 3, to: 5, nonce: 1 };
    await mount({ files: pagedFiles(500), quoteRequest: request });
    await act(async () => {
      root.render(
        createElement(PreviewPane, {
          sessionId: "s1",
          files: pagedFiles(500),
          path: "a.txt",
          t,
          renderers: createRendererRegistry(),
          quoteRequest: request,
        }),
      );
    });
    expect(revealed).toEqual([[3, 5]]);
  });

  it("waits for a late source registration before restoring", async () => {
    // Registration is held behind a gate the test opens explicitly, so both
    // checkpoints are facts about the chain, not about the clock: the request
    // waits while no source can answer, and the registration applies it once.
    let openGate!: () => void;
    const gate = new Promise<void>(resolve => {
      openGate = resolve;
    });
    await mount({ files: pagedFiles(500), quoteRequest: { key: "a.txt", from: 3, to: 5, nonce: 1 }, lateRegister: gate });
    expect(revealed).toEqual([]);
    await act(async () => {
      openGate();
    });
    expect(revealed).toEqual([[3, 5]]);
  });

  it("hands a document-scoped source the range without a page turn", async () => {
    await mount({
      files: pagedFiles(500),
      quoteRequest: { key: "a.txt", from: 400, to: 402, nonce: 1 },
      scope: "document",
    });
    expect(revealed).toEqual([[400, 402]]);
    const range = host.querySelector("[data-testid='fs-preview-range']");
    expect(range?.textContent).toContain("1–200");
  });
});

/**
 * The view's half of the chain: a focus request becomes a panel plus a
 * selection restore addressed at that panel's pane.
 *
 * This is the chip-click path end to end — `openFsReference` builds the focus
 * string, the view parses and opens it, and the pane restores the range — so a
 * break anywhere between the codec and the editor shows up here.
 */
describe("view focus delivery", () => {
  let host: HTMLDivElement;
  let root: Root;
  let revealed: [number, number][];

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    revealed = [];
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  /** A registry whose body records every restore the pane asks of it. */
  function recordingRegistry() {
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
          useEffect(() => {
            if (quote === undefined) return;
            quote.register({
              scope: "page",
              selection: () => ({ fromLine: 1, toLine: 1, empty: true }),
              copy: () => {},
              selectAll: () => {},
              revealLines: (from, to) => void revealed.push([from, to]),
            });
            return () => quote.register(null);
          }, [quote]);
          return createElement("div", { "data-testid": "quote-body" });
        },
      }),
    });
    return registry;
  }

  const workbench: WorkbenchFace = {
    version: 1,
    currentSessionId: () => "s1",
    openViewOrSwitch: () => ({ opened: false, focused: false }),
  };

  /** The view deps one mount needs; a fresh registry per call. */
  function viewDeps() {
    return {
      workbench,
      version: 1,
      t,
      files: () => ({
        list: async () => ({ ok: true, value: { entries: [{ name: "a.txt", type: "file" }], truncated: false } }),
        read: async (_sessionId: string, _path: string, range?: { offset?: number; limit?: number }) => {
          const offset = range?.offset ?? 1;
          const limit = range?.limit ?? 200;
          const lines = Math.max(0, Math.min(limit, 500 - offset + 1));
          const text = Array.from({ length: lines }, (_, index) => `line ${String(offset + index)}`).join("\n");
          return { ok: true, value: { text, offset, lines, totalLines: 500, eof: offset + lines - 1 >= 500 } };
        },
      }),
      status: () => undefined,
      renderers: recordingRegistry(),
    };
  }

  /** Render one request onto a stable view and let the restore chain land. */
  async function renderRequest(View: ReturnType<typeof createFsExplorerView>, focus: string): Promise<void> {
    await act(async () => {
      root.render(
        createElement(View, {
          sessionId: "s1",
          viewRequest: { view: "fs-explorer", focus },
          completeViewRequest: () => {},
        }),
      );
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 10));
    });
  }

  /** Deliver one focus request the way the host's seam does. */
  async function deliver(focus: string): Promise<void> {
    await renderRequest(createFsExplorerView(viewDeps()), focus);
  }

  it("restores a quoted range delivered as a view request", async () => {
    await deliver("path:a.txt:250-252");
    expect(revealed).toEqual([[250, 252]]);
    expect(host.querySelector("[data-testid='fs-panel']")).not.toBeNull();
  });

  it("restores a single-line focus the same way", async () => {
    await deliver("path:a.txt:7");
    expect(revealed).toEqual([[7, 7]]);
  });

  it("opens a line-less focus without asking for a selection", async () => {
    await deliver("path:a.txt");
    expect(revealed).toEqual([]);
    expect(host.querySelector("[data-testid='fs-panel']")).not.toBeNull();
  });

  it("restores a line-one quote spelled as an explicit degenerate range", async () => {
    await deliver("path:a.txt:1-1");
    expect(revealed).toEqual([[1, 1]]);
    expect(host.querySelector("[data-testid='fs-panel']")).not.toBeNull();
  });

  it("keeps a bare line-one focus at the remembered position", async () => {
    // The legacy spelling stays the default position, not a gesture: no
    // selection restore, so a line-less jump keeps the panel's page.
    await deliver("path:a.txt:1");
    expect(revealed).toEqual([]);
    expect(host.querySelector("[data-testid='fs-panel']")).not.toBeNull();
  });

  it("turns back to page one when a line-one quote lands on a later page", async () => {
    const View = createFsExplorerView(viewDeps());
    await renderRequest(View, "path:a.txt:250-252");
    expect(revealed).toEqual([[250, 252]]);
    await renderRequest(View, "path:a.txt:1-1");
    expect(revealed).toEqual([[250, 252], [1, 1]]);
    const range = host.querySelector("[data-testid='fs-preview-range']");
    expect(range?.textContent).toContain("1–200");
  });
});
