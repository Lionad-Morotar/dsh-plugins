// @vitest-environment jsdom
/**
 * Where the reader stopped in one preview panel.
 *
 * The host unmounts the whole view when the reader switches conversations, so
 * a panel's scroll offset has to travel through the view's per-session memory;
 * a tab switch only hides the panel, but a browser may clamp the hidden box
 * back to zero. These tests drive both paths against the mounted pane: an
 * offset is recorded while reading, and put back when the pane mounts again or
 * when a hidden panel is shown.
 */
import { act, createElement, useEffect, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PreviewPane } from "../src/client/preview-pane.tsx";
import type { PreviewScrollMemory } from "../src/client/preview-scroll.ts";
import { createRendererRegistry } from "../src/client/renderer-registry.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

/** A body tall enough to scroll, drawn through the selector the pane watches. */
function BigBody() {
  return createElement(
    "div",
    { className: "cm-scroller", "data-testid": "big-body", style: { overflow: "auto", height: "100%" } },
    createElement("div", { style: { height: "2000px" } }),
  );
}

function renderers() {
  const registry = createRendererRegistry();
  registry.register({
    id: "test.big",
    label: "Big",
    match: { extensions: [".js", ".md"] },
    priority: 1000,
    pageOnly: true,
    load: async () => ({ renderer: "test-big", Body: BigBody }),
  });
  return registry;
}

const files = {
  list: async () => ({ entries: [] }),
  read: async () => ({ text: "line one\nline two", offset: 1, lines: 2, totalLines: 2, eof: true }),
};

describe("preview scroll memory", () => {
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

  async function show(overrides: {
    readonly path?: string;
    readonly visible?: boolean;
    readonly initialScroll?: PreviewScrollMemory;
    readonly onScrollChange?: (memory: PreviewScrollMemory) => void;
  } = {}): Promise<void> {
    await act(async () => {
      root.render(
        createElement(PreviewPane, {
          sessionId: "s1",
          files,
          path: "src/a.js",
          t,
          renderers: renderers(),
          ...overrides,
        }),
      );
    });
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });
  }

  function scroller(): HTMLElement | null {
    return host.querySelector<HTMLElement>('[data-testid="big-body"]');
  }

  async function settleAt(top: number): Promise<void> {
    for (let attempt = 0; attempt < 300; attempt += 1) {
      if (scroller()?.scrollTop === top) return;
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 5));
      });
    }
    expect(scroller()?.scrollTop).toBe(top);
  }

  it("lands the reader on the remembered offset when the pane mounts again", async () => {
    await show({ initialScroll: { source: 240 } });

    expect(scroller()).not.toBeNull();
    await settleAt(240);
  });

  it("finds the editor under a Markdown reading column", async () => {
    await show({ path: "docs/a.md", initialScroll: { reading: 240 } });

    expect(scroller()).not.toBeNull();
    await settleAt(240);
  });

  it("uses the preview column itself for the built-in Markdown reader", async () => {
    const registry = createRendererRegistry();
    registry.register({
      id: "test.plain-reading",
      label: "Plain reading",
      match: { extensions: [".md"] },
      priority: 1000,
      pageOnly: true,
      load: async () => ({
        renderer: "plain-reading",
        Body: () => createElement("div", { "data-testid": "plain-reading", style: { height: "2000px" } }),
      }),
    });
    await act(async () => {
      root.render(
        createElement(PreviewPane, {
          sessionId: "s1",
          files,
          path: "docs/a.md",
          t,
          renderers: registry,
          initialScroll: { reading: 100 },
        }),
      );
    });
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(host.querySelector<HTMLElement>(".fx-preview-body")?.scrollTop).toBe(100);
  });

  it("reports the offset the reader scrolled to", async () => {
    const memory: PreviewScrollMemory = {};
    await show({ onScrollChange: next => Object.assign(memory, next) });
    const body = scroller();
    expect(body).not.toBeNull();
    if (body === null) return;
    body.scrollTop = 180;
    await act(async () => {
      body.dispatchEvent(new Event("scroll", { bubbles: false }));
    });

    expect(memory.source).toBe(180);
  });

  it("puts the reader back when a hidden panel is shown again", async () => {
    await show();
    const body = scroller();
    expect(body).not.toBeNull();
    if (body === null) return;
    body.scrollTop = 180;
    await act(async () => {
      body.dispatchEvent(new Event("scroll", { bubbles: false }));
    });

    await show({ visible: false });
    // What a browser does to a display:none box: the offset is clamped, and the
    // pane must not mistake that clamp for the reader's own gesture.
    body.scrollTop = 0;
    await act(async () => {
      body.dispatchEvent(new Event("scroll", { bubbles: false }));
    });
    await show({ visible: true });
    await settleAt(180);
  });

  it("puts the reader back when a lazy body mounts its scroller later", async () => {
    // A background tab does not paint frames, so the restore cannot be a frame
    // chain alone: the mutation of the body is what has to wake it up.
    const raf = vi.spyOn(window, "requestAnimationFrame").mockImplementation(() => 0);
    try {
      function LateBody() {
        const [ready, setReady] = useState(false);
        useEffect(() => {
          const id = setTimeout(() => setReady(true), 10);
          return () => clearTimeout(id);
        }, []);
        return ready ? createElement(BigBody) : createElement("div", { "data-testid": "late-placeholder" });
      }
      const registry = createRendererRegistry();
      registry.register({
        id: "test.late",
        label: "Late",
        match: { extensions: [".js"] },
        priority: 1000,
        pageOnly: true,
        load: async () => ({ renderer: "late", Body: LateBody }),
      });

      await act(async () => {
        root.render(
          createElement(PreviewPane, {
            sessionId: "s1",
            files,
            path: "src/a.js",
            t,
            renderers: registry,
            initialScroll: { source: 240 },
          }),
        );
      });
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 60));
      });

      await settleAt(240);
    } finally {
      raf.mockRestore();
    }
  });
});
