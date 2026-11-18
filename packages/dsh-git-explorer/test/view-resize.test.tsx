// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createGitExplorerView, type ViewWiring } from "../src/client/view.tsx";
import { LEFT_COLUMN_WIDTH_KEY } from "../src/client/pane-width.ts";
import type { GitSnapshot, GitSnapshotResult } from "../src/host/types.ts";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const snapshot: GitSnapshot = {
  root: "/repo",
  isRepository: true,
  head: { hash: "head-1", branch: "main", detached: false, ahead: 0, behind: 0 },
  branches: [],
  changes: [],
  stats: [],
  remotes: [],
  status: "",
  commits: [{ hash: "head-1", parents: [], author: "Alice", time: 1_700_000_000, subject: "subject", refs: [] }],
  lanes: [],
  counts: { commits: 1, branches: 0, changes: 0 },
};

function wiring(): ViewWiring {
  const answer: RemoteResult<GitSnapshotResult> = { ok: true, value: { ok: true, snapshot } };
  const face = {
    snapshot: vi.fn(async () => answer),
    query: vi.fn(),
    commit: vi.fn(async () => ({ ok: true as const, value: { ok: false as const, error: { code: "x", message: "x" } } })),
    branches: vi.fn(),
    switchBranch: vi.fn(),
    show: vi.fn(),
  } as unknown as GitRemoteFace;
  return { workbench: { version: 1, currentSessionId: () => "s1" }, version: 1, t: key => key, remote: () => face };
}

describe("Git left pane separator", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    window.localStorage.clear();
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false })));
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    vi.unstubAllGlobals();
  });

  async function mount(): Promise<void> {
    const View = createGitExplorerView(wiring());
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });
  }

  function handle(): HTMLDivElement {
    const element = host.querySelector<HTMLDivElement>('[data-testid="gx-pane-handle"]');
    if (element === null) throw new Error("pane handle missing");
    return element;
  }

  function width(): string {
    return handle().parentElement?.style.getPropertyValue("--gx-left-col") ?? "";
  }

  function prepareDrag(): HTMLDivElement {
    const separator = handle();
    const pane = separator.previousElementSibling;
    if (pane === null) throw new Error("left pane missing");
    pane.getBoundingClientRect = () => ({ width: 320 }) as DOMRect;
    separator.setPointerCapture = () => undefined;
    separator.releasePointerCapture = () => undefined;
    return separator;
  }

  it("previews and persists the dragged pixel width", async () => {
    await mount();
    const separator = prepareDrag();
    await act(async () => {
      separator.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientX: 320, button: 0, bubbles: true }));
      separator.dispatchEvent(new PointerEvent("pointermove", { pointerId: 1, clientX: 380, bubbles: true }));
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    });
    expect(width()).toBe("380px");
    expect(window.localStorage.getItem(LEFT_COLUMN_WIDTH_KEY)).toBeNull();
    await act(async () => {
      separator.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1, clientX: 380, bubbles: true }));
    });
    expect(width()).toBe("380px");
    expect(window.localStorage.getItem(LEFT_COLUMN_WIDTH_KEY)).toBe("380");
  });

  it.each(["pointercancel", "lostpointercapture"])("restores the fluid width on %s", async type => {
    await mount();
    const separator = prepareDrag();
    await act(async () => {
      separator.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientX: 320, button: 0, bubbles: true }));
      separator.dispatchEvent(new PointerEvent("pointermove", { pointerId: 1, clientX: 380, bubbles: true }));
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    });
    expect(width()).toBe("380px");
    await act(async () => {
      separator.dispatchEvent(new PointerEvent(type, { pointerId: 1, clientX: 380, bubbles: true }));
    });
    expect(width()).toBe("");
    expect(window.localStorage.getItem(LEFT_COLUMN_WIDTH_KEY)).toBeNull();
  });

  it("restores a saved width when a drag is cancelled", async () => {
    window.localStorage.setItem(LEFT_COLUMN_WIDTH_KEY, "320");
    await mount();
    const separator = prepareDrag();
    await act(async () => {
      separator.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientX: 320, button: 0, bubbles: true }));
      separator.dispatchEvent(new PointerEvent("pointermove", { pointerId: 1, clientX: 380, bubbles: true }));
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    });
    expect(width()).toBe("380px");
    await act(async () => separator.dispatchEvent(new PointerEvent("pointercancel", { pointerId: 1, bubbles: true })));
    expect(width()).toBe("320px");
    expect(window.localStorage.getItem(LEFT_COLUMN_WIDTH_KEY)).toBe("320");
  });

  it("restores the fluid width if the left pane collapses mid-drag", async () => {
    await mount();
    const separator = prepareDrag();
    await act(async () => {
      separator.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientX: 320, button: 0, bubbles: true }));
      separator.dispatchEvent(new PointerEvent("pointermove", { pointerId: 1, clientX: 380, bubbles: true }));
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    });
    expect(width()).toBe("380px");
    const collapse = host.querySelector<HTMLElement>('[data-testid="gx-sidebar-collapse"]');
    if (collapse === null) throw new Error("collapse button missing");
    await act(async () => collapse.click());
    const expand = host.querySelector<HTMLElement>('[data-testid="gx-sidebar-expand"]');
    if (expand === null) throw new Error("expand button missing");
    await act(async () => expand.click());
    expect(width()).toBe("");
    expect(window.localStorage.getItem(LEFT_COLUMN_WIDTH_KEY)).toBeNull();
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(false);
  });

  it("reattaches the separator after the left pane collapses and expands", async () => {
    await mount();
    const collapse = host.querySelector<HTMLElement>('[data-testid="gx-sidebar-collapse"]');
    if (collapse === null) throw new Error("collapse button missing");
    await act(async () => collapse.click());
    const expand = host.querySelector<HTMLElement>('[data-testid="gx-sidebar-expand"]');
    if (expand === null) throw new Error("expand button missing");
    await act(async () => expand.click());
    const separator = prepareDrag();
    await act(async () => {
      separator.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
    });
    expect(width()).toBe("336px");
    expect(window.localStorage.getItem(LEFT_COLUMN_WIDTH_KEY)).toBe("336");
  });
});
