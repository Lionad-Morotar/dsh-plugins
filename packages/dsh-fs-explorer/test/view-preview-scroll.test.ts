// @vitest-environment jsdom
/**
 * A panel's reading place survives a conversation switch.
 *
 * The host unmounts this view on every tab switch and conversation switch, so
 * returning is a fresh mount of the same factory. The panel stack already
 * survives; the pane's scroll offset used to start at zero again. This covers
 * the view-level plumbing: it has to keep one offset per open panel, in the
 * session's memory, and hand it back to the pane that mounts next.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createFsExplorerView, type WorkbenchFace } from "../src/client/view.tsx";
import type { PaneWidthStorage } from "../src/client/pane-width.ts";
import type { WorkspaceFilesFace } from "../src/client/wire.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function memoryStorage(): PaneWidthStorage {
  const rows = new Map<string, string>();
  return {
    getItem: key => rows.get(key) ?? null,
    setItem: (key, value) => {
      rows.set(key, value);
    },
    removeItem: key => {
      rows.delete(key);
    },
  };
}

const t = (key: string): string => key;

const files: WorkspaceFilesFace = {
  list: async (_sessionId, path) => {
    if (path === "." || path === "") {
      return { entries: [{ name: "notes.txt", kind: "file" }] };
    }
    return { entries: [] };
  },
  read: async (_sessionId, _path, range) => {
    const offset = range?.offset ?? 1;
    return { text: `line ${offset}\nline ${offset + 1}`, offset, lines: 2, totalLines: 100, eof: false };
  },
};

const workbench: WorkbenchFace = {
  version: 1,
  currentSessionId: () => "s1",
  openViewOrSwitch: () => ({ opened: true, focused: true }),
};

async function settle(host: HTMLElement, predicate: () => boolean): Promise<void> {
  for (let attempt = 0; attempt < 300; attempt += 1) {
    if (predicate()) return;
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 5));
    });
  }
  expect(predicate()).toBe(true);
}

describe("file view preview scroll memory", () => {
  let host: HTMLDivElement;
  let root: Root | undefined;

  beforeEach(() => {
    vi.stubGlobal("localStorage", memoryStorage());
    Object.defineProperty(window, "localStorage", { value: memoryStorage(), configurable: true });
    host = document.createElement("div");
    document.body.append(host);
  });

  afterEach(async () => {
    if (root !== undefined) {
      const current = root;
      root = undefined;
      await act(async () => current.unmount());
    }
    host.remove();
    vi.unstubAllGlobals();
  });

  function makeView() {
    return createFsExplorerView({
      workbench,
      version: 1,
      t,
      files: () => files,
      status: () => undefined,
    });
  }

  async function mount(View: ReturnType<typeof createFsExplorerView>, sessionId: string): Promise<void> {
    root = createRoot(host);
    await act(async () => {
      root?.render(createElement(View, { sessionId }));
    });
    await settle(host, () => host.querySelector('[data-path="notes.txt"]') !== null);
  }

  async function unmount(): Promise<void> {
    const current = root;
    root = undefined;
    if (current === undefined) throw new Error("no view mounted");
    await act(async () => current.unmount());
  }

  async function openNotes(): Promise<HTMLElement> {
    await act(async () => {
      host.querySelector<HTMLElement>('[data-path="notes.txt"]')?.click();
    });
    await settle(host, () => host.querySelector('[data-testid="fs-preview-plaintext"]') !== null);
    const body = host.querySelector<HTMLElement>(".fx-plaintext");
    expect(body).not.toBeNull();
    return body as HTMLElement;
  }

  it("opens the remembered panel at the offset it was left at", async () => {
    const View = makeView();
    await mount(View, "s1");
    const body = await openNotes();
    body.scrollTop = 120;
    await act(async () => {
      body.dispatchEvent(new Event("scroll", { bubbles: false }));
    });

    await unmount();
    await mount(View, "s1");
    // The stack remembered the panel; the pane re-reads it and only then can
    // put the offset back, so wait for the visible result rather than for the
    // element alone.
    await settle(host, () => host.querySelector<HTMLElement>(".fx-plaintext")?.scrollTop === 120);

    expect(host.querySelector<HTMLElement>(".fx-plaintext")?.scrollTop).toBe(120);
  });

  it("returns to the same page as well as the same offset", async () => {
    const View = makeView();
    await mount(View, "s1");
    await openNotes();
    await act(async () => {
      host.querySelector<HTMLElement>('[data-testid="fs-preview-next"]')?.click();
    });
    await settle(host, () => host.querySelector('[data-testid="fs-preview-range"]')?.textContent?.includes("3–4") === true);

    const body = host.querySelector<HTMLElement>(".fx-plaintext");
    expect(body).not.toBeNull();
    if (body === null) return;
    body.scrollTop = 80;
    await act(async () => {
      body.dispatchEvent(new Event("scroll", { bubbles: false }));
    });

    await unmount();
    await mount(View, "s1");
    await settle(host, () => {
      const range = host.querySelector('[data-testid="fs-preview-range"]')?.textContent ?? "";
      return range.includes("3–4") && host.querySelector<HTMLElement>(".fx-plaintext")?.scrollTop === 80;
    });

    expect(host.querySelector('[data-testid="fs-preview-range"]')?.textContent).toContain("3–4");
    expect(host.querySelector<HTMLElement>(".fx-plaintext")?.scrollTop).toBe(80);
  });

  it("does not carry one conversation's place into another", async () => {
    const View = makeView();
    await mount(View, "s1");
    const body = await openNotes();
    body.scrollTop = 120;
    await act(async () => {
      body.dispatchEvent(new Event("scroll", { bubbles: false }));
    });
    await unmount();

    await mount(View, "s2");
    expect(host.querySelector('[data-testid="fs-tabs"]')).toBeNull();
  });
});
