// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DOCK_HEIGHT_STORAGE_KEY } from "../src/client/dock-height.ts";
import { createDockState } from "../src/client/dock-state.ts";
import type { TerminalRack } from "../src/client/rack.ts";
import { createTermDockView } from "../src/client/view.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe("terminal dock height handle", () => {
  let column: HTMLDivElement;
  let composer: HTMLDivElement;
  let root: Root;
  let card: HTMLElement;
  let handle: HTMLElement;
  let dock: ReturnType<typeof createDockState>;
  let hide: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    const stored = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, value: string) => { stored.set(key, value); },
      removeItem: (key: string) => { stored.delete(key); },
    });
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true })));
    column = document.createElement("div");
    composer = document.createElement("div");
    const mount = document.createElement("div");
    composer.dataset.composerDock = "";
    composer.append(mount);
    column.append(composer);
    document.body.append(column);
    column.getBoundingClientRect = () => DOMRect.fromRect({ x: 100, y: 0, width: 800, height: 700 });
    composer.getBoundingClientRect = () => DOMRect.fromRect({ x: 140, y: 600, width: 720, height: 50 });
    dock = createDockState();
    hide = vi.fn();
    const View = createTermDockView({
      dock,
      rack: {} as TerminalRack,
      host: {
        currentSessionId: () => undefined,
        showChat: () => false,
        setDockVisible: () => false,
        terminals: () => undefined,
        panelKinds: () => [],
      },
      visibility: { get: () => true, subscribe: () => () => {}, set: hide },
      scopes: { resolve: async () => undefined },
      t: key => key,
    });
    root = createRoot(mount);
    await act(async () => root.render(createElement(View)));
    const foundCard = document.querySelector<HTMLElement>('[data-workbench-dock="term-dock"]');
    const foundHandle = document.querySelector<HTMLElement>('[data-testid="dock-resize-handle"]');
    if (foundCard === null || foundHandle === null) throw new Error("dock or handle missing");
    card = foundCard;
    handle = foundHandle;
    card.getBoundingClientRect = () => DOMRect.fromRect({
      height: Math.min(Number.parseFloat(card.style.height) || 300, Number.parseFloat(card.style.maxHeight) || 1_000_000),
    });
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    column.remove();
    vi.unstubAllGlobals();
  });

  async function press(key: string): Promise<void> {
    await act(async () => {
      handle.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    });
  }

  async function dragMove(): Promise<void> {
    handle.setPointerCapture = () => undefined;
    handle.releasePointerCapture = () => undefined;
    await act(async () => {
      handle.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientY: 300, button: 0, bubbles: true }));
      handle.dispatchEvent(new PointerEvent("pointermove", { pointerId: 1, clientY: 240, bubbles: true }));
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    });
  }

  it("lets the focused separator grow the dock and remembers the pixel height", async () => {
    expect(handle.tabIndex).toBe(0);
    handle.focus();
    expect(document.activeElement).toBe(handle);
    await press("ArrowUp");
    expect(card.style.height).toBe("316px");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBe('{"height":316}');
    expect(handle.getAttribute("aria-valuenow")).toBe("316");
  });

  it("exposes pixel bounds and supports keyboard limits and reset", async () => {
    handle.focus();
    expect(handle.getAttribute("role")).toBe("separator");
    expect(handle.getAttribute("aria-orientation")).toBe("horizontal");
    expect(handle.getAttribute("aria-label")).toBe("dock.resize");
    expect(handle.getAttribute("aria-valuemin")).toBe("160");
    expect(handle.getAttribute("aria-valuemax")).toBe("568");
    expect(handle.getAttribute("aria-valuenow")).toBe("300");
    await press("Home");
    expect(card.style.height).toBe("568px");
    await press("End");
    expect(card.style.height).toBe("160px");
    await press("Backspace");
    expect(card.style.height).toBe("clamp(120px, 32dvh, 300px)");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBeNull();
  });

  it("announces a fluid height below the usual resize floor", async () => {
    card.getBoundingClientRect = () => DOMRect.fromRect({ height: 145 });
    handle.focus();
    expect(handle.getAttribute("aria-valuemin")).toBe("145");
    expect(handle.getAttribute("aria-valuenow")).toBe("145");
    await press("ArrowDown");
    expect(card.style.height).toBe("160px");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBe('{"height":160}');
  });

  it("resets a saved height with Delete or double click", async () => {
    await press("ArrowUp");
    await press("Delete");
    expect(card.style.height).toBe("clamp(120px, 32dvh, 300px)");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBeNull();
    await press("ArrowUp");
    await act(async () => handle.dispatchEvent(new MouseEvent("dblclick", { bubbles: true })));
    expect(card.style.height).toBe("clamp(120px, 32dvh, 300px)");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBeNull();
  });

  it("keeps the saved height and updates the focused handle when the frame shrinks", async () => {
    handle.focus();
    await press("Home");
    expect(card.style.height).toBe("568px");
    composer.getBoundingClientRect = () => DOMRect.fromRect({ x: 140, y: 400, width: 720, height: 50 });
    await act(async () => window.dispatchEvent(new Event("resize")));
    expect(card.style.height).toBe("368px");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBe('{"height":568}');
    expect(document.activeElement).toBe(handle);
    expect(handle.getAttribute("aria-valuemax")).toBe("368");
    expect(handle.getAttribute("aria-valuenow")).toBe("368");
  });

  it("reports the rendered height in a tiny frame without overwriting the saved choice", async () => {
    await press("Home");
    composer.getBoundingClientRect = () => DOMRect.fromRect({ x: 140, y: 100, width: 720, height: 50 });
    await act(async () => window.dispatchEvent(new Event("resize")));
    handle.focus();
    expect(card.getBoundingClientRect().height).toBe(120);
    expect(handle.getAttribute("aria-valuemin")).toBe("120");
    expect(handle.getAttribute("aria-valuemax")).toBe("120");
    expect(handle.getAttribute("aria-valuenow")).toBe("120");
    await press("End");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBe('{"height":568}');
  });

  it("ignores other pointers and secondary-button drags", async () => {
    handle.setPointerCapture = () => undefined;
    handle.releasePointerCapture = () => undefined;
    await act(async () => {
      handle.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientY: 300, button: 2, bubbles: true }));
      handle.dispatchEvent(new PointerEvent("pointermove", { pointerId: 1, clientY: 200, bubbles: true }));
      handle.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1, clientY: 200, bubbles: true }));
      handle.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientY: 300, button: 0, bubbles: true }));
      handle.dispatchEvent(new PointerEvent("pointermove", { pointerId: 2, clientY: 200, bubbles: true }));
      handle.dispatchEvent(new PointerEvent("pointerup", { pointerId: 2, clientY: 200, bubbles: true }));
      handle.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1, clientY: 300, bubbles: true }));
    });
    expect(card.style.height).toBe("clamp(120px, 32dvh, 300px)");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBeNull();
  });

  it("saves a completed drag and restores it when the next drag is cancelled", async () => {
    await dragMove();
    await act(async () => {
      handle.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1, clientY: 240, bubbles: true }));
    });
    expect(card.style.height).toBe("360px");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBe('{"height":360}');
    await dragMove();
    expect(card.style.height).toBe("420px");
    await act(async () => {
      handle.dispatchEvent(new PointerEvent("lostpointercapture", { pointerId: 1, bubbles: true }));
    });
    expect(card.style.height).toBe("360px");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBe('{"height":360}');
  });

  it("cancels a drag without saving a height", async () => {
    await dragMove();
    expect(card.style.height).toBe("360px");
    expect(handle.getAttribute("aria-valuenow")).toBe("360");
    await act(async () => {
      handle.dispatchEvent(new PointerEvent("pointercancel", { pointerId: 1, clientY: 240, bubbles: true }));
    });
    await act(async () => { await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve())); });
    expect(card.style.height).toBe("clamp(120px, 32dvh, 300px)");
    expect(handle.getAttribute("aria-valuenow")).toBe("300");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBeNull();
  });

  it("moves the card itself when a drag exceeds the upper height limit", async () => {
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false })));
    handle.setPointerCapture = () => undefined;
    handle.releasePointerCapture = () => undefined;
    await act(async () => {
      handle.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientY: 300, button: 0, bubbles: true }));
      handle.dispatchEvent(new PointerEvent("pointermove", { pointerId: 1, clientY: -200, bubbles: true }));
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    });
    expect(card.style.height).toBe("568px");
    expect(Number.parseFloat(card.style.getPropertyValue("--dsh-term-dock-elastic"))).toBeLessThan(0);
    expect(card.style.transform).toContain("--dsh-term-dock-elastic");
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true })));
    await act(async () => {
      handle.dispatchEvent(new PointerEvent("pointercancel", { pointerId: 1, bubbles: true }));
    });
    expect(card.style.getPropertyValue("--dsh-term-dock-elastic")).toBe("0px");
  });

  it("reattaches the keyboard handle after minimizing", async () => {
    await act(async () => dock.minimize());
    expect(document.querySelector('[data-testid="dock-resize-handle"]')).toBeNull();
    await act(async () => dock.restore());
    const restoredHandle = document.querySelector<HTMLElement>('[data-testid="dock-resize-handle"]');
    if (restoredHandle === null) throw new Error("restored handle missing");
    handle = restoredHandle;
    await press("ArrowUp");
    expect(card.style.height).toBe("316px");
  });

  it("cancels a drag with Escape without hiding the dock after returning from fullscreen", async () => {
    await act(async () => dock.toggleFullscreen());
    expect(document.querySelector('[data-testid="dock-resize-handle"]')).toBeNull();
    await act(async () => dock.toggleFullscreen());
    const restoredHandle = document.querySelector<HTMLElement>('[data-testid="dock-resize-handle"]');
    if (restoredHandle === null) throw new Error("restored handle missing");
    handle = restoredHandle;
    await dragMove();
    expect(card.style.height).toBe("360px");
    await press("Escape");
    expect(hide).not.toHaveBeenCalled();
    expect(card.style.height).toBe("clamp(120px, 32dvh, 300px)");
    expect(window.localStorage.getItem(DOCK_HEIGHT_STORAGE_KEY)).toBeNull();
  });
});
