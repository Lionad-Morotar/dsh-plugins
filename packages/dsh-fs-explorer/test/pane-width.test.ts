// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createFsExplorerView, type WorkbenchFace } from "../src/client/view.tsx";

import {
  PANE_RESIZE_STEP,
  TREE_PANE_MAX_WIDTH,
  TREE_PANE_MIN_WIDTH,
  TREE_PANE_WIDTH_KEY,
  clampTreePaneWidth,
  dragReturnedToBase,
  paneResizeKeyAction,
  readTreePaneWidth,
  resetTreePaneWidth,
  saveTreePaneWidth,
  type PaneWidthStorage,
} from "../src/client/pane-width.ts";

/** An in-memory stand-in; the module only needs localStorage's three-item face. */
function memoryStorage(initial: Record<string, string> = {}): PaneWidthStorage {
  const data = new Map(Object.entries(initial));
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
    removeItem: key => void data.delete(key),
  };
}

/** A store whose every operation throws, like private-mode localStorage. */
function deniedStorage(): PaneWidthStorage {
  const deny = (): never => {
    throw new Error("denied");
  };
  return { getItem: deny, setItem: deny, removeItem: deny };
}

describe("dragReturnedToBase", () => {
  it("treats a landing on the start width, sub-pixel jitter included, as no new intent", () => {
    expect(dragReturnedToBase(350, 350)).toBe(true);
    expect(dragReturnedToBase(350.4, 350)).toBe(true);
    expect(dragReturnedToBase(349.6, 350)).toBe(true);
  });

  it("treats a real move away from the start as new intent to persist", () => {
    expect(dragReturnedToBase(351, 350)).toBe(false);
    expect(dragReturnedToBase(320, 350)).toBe(false);
  });
});

describe("paneResizeKeyAction", () => {
  it("maps bare arrows to one-step nudges: left narrows, right widens", () => {
    expect(paneResizeKeyAction("ArrowLeft", false)).toEqual({ kind: "nudge", delta: -PANE_RESIZE_STEP });
    expect(paneResizeKeyAction("ArrowRight", false)).toEqual({ kind: "nudge", delta: PANE_RESIZE_STEP });
  });

  it("maps Home and End to the bounds, Delete and Backspace to reset", () => {
    expect(paneResizeKeyAction("Home", false)).toEqual({ kind: "min" });
    expect(paneResizeKeyAction("End", false)).toEqual({ kind: "max" });
    expect(paneResizeKeyAction("Delete", false)).toEqual({ kind: "reset" });
    expect(paneResizeKeyAction("Backspace", false)).toEqual({ kind: "reset" });
  });

  it("leaves modified chords and unrelated keys to the host", () => {
    expect(paneResizeKeyAction("ArrowLeft", true)).toBeNull();
    expect(paneResizeKeyAction("ArrowRight", true)).toBeNull();
    expect(paneResizeKeyAction("Enter", false)).toBeNull();
    expect(paneResizeKeyAction("a", false)).toBeNull();
  });
});

describe("clampTreePaneWidth", () => {
  it("keeps the bounds and every width between them as-is", () => {
    expect(clampTreePaneWidth(180)).toBe(180);
    expect(clampTreePaneWidth(520)).toBe(520);
    expect(clampTreePaneWidth(300)).toBe(300);
  });

  it("pulls out-of-range widths onto the nearest bound", () => {
    expect(clampTreePaneWidth(0)).toBe(180);
    expect(clampTreePaneWidth(179)).toBe(180);
    expect(clampTreePaneWidth(521)).toBe(520);
    expect(clampTreePaneWidth(9999)).toBe(520);
  });
});

describe("readTreePaneWidth", () => {
  it("answers null without a stored width so the view keeps the fluid CSS default", () => {
    expect(readTreePaneWidth(memoryStorage())).toBeNull();
    expect(readTreePaneWidth(memoryStorage({ "fs-explorer.other": "300" }))).toBeNull();
  });

  it("reads a stored pixel number, bounds included", () => {
    expect(readTreePaneWidth(memoryStorage({ [TREE_PANE_WIDTH_KEY]: "300" }))).toBe(300);
    expect(readTreePaneWidth(memoryStorage({ [TREE_PANE_WIDTH_KEY]: "180" }))).toBe(180);
    expect(readTreePaneWidth(memoryStorage({ [TREE_PANE_WIDTH_KEY]: "520" }))).toBe(520);
  });

  it("treats non-numeric, NaN and out-of-range values as absent", () => {
    expect(readTreePaneWidth(memoryStorage({ [TREE_PANE_WIDTH_KEY]: "wide" }))).toBeNull();
    expect(readTreePaneWidth(memoryStorage({ [TREE_PANE_WIDTH_KEY]: "NaN" }))).toBeNull();
    expect(readTreePaneWidth(memoryStorage({ [TREE_PANE_WIDTH_KEY]: "" }))).toBeNull();
    expect(readTreePaneWidth(memoryStorage({ [TREE_PANE_WIDTH_KEY]: "179" }))).toBeNull();
    expect(readTreePaneWidth(memoryStorage({ [TREE_PANE_WIDTH_KEY]: "521" }))).toBeNull();
  });

  it("answers null when the store is missing or throws", () => {
    expect(readTreePaneWidth(undefined)).toBeNull();
    expect(readTreePaneWidth(null)).toBeNull();
    expect(readTreePaneWidth(deniedStorage())).toBeNull();
  });
});

describe("saveTreePaneWidth", () => {
  it("round-trips an in-range width as a pixel number", () => {
    const store = memoryStorage();
    expect(saveTreePaneWidth(store, 320)).toBe(320);
    expect(store.getItem(TREE_PANE_WIDTH_KEY)).toBe("320");
    expect(readTreePaneWidth(store)).toBe(320);
  });

  it("stores the clamped, rounded width and returns it", () => {
    const store = memoryStorage();
    expect(saveTreePaneWidth(store, 90)).toBe(180);
    expect(store.getItem(TREE_PANE_WIDTH_KEY)).toBe("180");
    expect(saveTreePaneWidth(store, 600)).toBe(520);
    expect(store.getItem(TREE_PANE_WIDTH_KEY)).toBe("520");
    expect(saveTreePaneWidth(store, 314.6)).toBe(315);
    expect(store.getItem(TREE_PANE_WIDTH_KEY)).toBe("315");
  });

  it("keeps the width session-only when the store refuses writes", () => {
    expect(saveTreePaneWidth(deniedStorage(), 320)).toBe(320);
  });
});

describe("resetTreePaneWidth", () => {
  it("clears the stored width so reads fall back to the fluid default", () => {
    const store = memoryStorage({ [TREE_PANE_WIDTH_KEY]: "320" });
    resetTreePaneWidth(store);
    expect(store.getItem(TREE_PANE_WIDTH_KEY)).toBeNull();
    expect(readTreePaneWidth(store)).toBeNull();
  });

  it("tolerates a missing or refusing store", () => {
    expect(() => resetTreePaneWidth(undefined)).not.toThrow();
    expect(() => resetTreePaneWidth(deniedStorage())).not.toThrow();
  });
});

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const workbench: WorkbenchFace = {
  version: 1,
  currentSessionId: () => "s1",
  openViewOrSwitch: () => ({ opened: true, focused: true }),
};

function pointer(type: string, clientX: number): MouseEvent {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, clientX });
  Object.defineProperty(event, "pointerId", { value: 1 });
  return event;
}

describe("file tree pane resizing", () => {
  let host: HTMLDivElement;
  let root: Root;
  let frames: FrameRequestCallback[];
  let originalRequestAnimationFrame: typeof window.requestAnimationFrame;
  let originalCancelAnimationFrame: typeof window.cancelAnimationFrame;
  let originalMatchMedia: typeof window.matchMedia;

  beforeEach(() => {
    localStorage.clear();
    frames = [];
    originalRequestAnimationFrame = window.requestAnimationFrame;
    originalCancelAnimationFrame = window.cancelAnimationFrame;
    originalMatchMedia = window.matchMedia;
    window.requestAnimationFrame = callback => {
      frames.push(callback);
      return frames.length;
    };
    window.cancelAnimationFrame = id => {
      frames[id - 1] = () => undefined;
    };
    window.matchMedia = vi.fn(query => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    window.requestAnimationFrame = originalRequestAnimationFrame;
    window.cancelAnimationFrame = originalCancelAnimationFrame;
    window.matchMedia = originalMatchMedia;
  });

  async function show(): Promise<void> {
    const View = createFsExplorerView({
      workbench,
      version: 1,
      t: key => key,
      files: () => ({
        list: async () => ({ entries: [{ name: "README.md", kind: "file" }] }),
        read: async () => ({ text: "readme", offset: 1, total: 1, eof: true }),
      }),
      status: () => ({ snapshot: async () => ({ ok: true, value: { status: "", root: "/work/repo" } }) }),
    });
    await act(async () => root.render(createElement(View, { sessionId: "s1" })));
    for (let index = 0; index < 6; index += 1) {
      await act(async () => { await Promise.resolve(); });
    }
  }

  function handle(): HTMLDivElement {
    const element = host.querySelector<HTMLDivElement>('[data-testid="fs-pane-handle"]');
    if (element === null) throw new Error("pane handle missing");
    element.setPointerCapture = () => undefined;
    element.releasePointerCapture = () => undefined;
    const pane = element.previousElementSibling;
    if (!(pane instanceof HTMLElement)) throw new Error("tree pane missing");
    pane.getBoundingClientRect = () => ({ width: 300 } as DOMRect);
    return element;
  }

  function paneWidth(): string {
    const pane = host.querySelector<HTMLElement>(".fx-tree-pane");
    if (pane === null) throw new Error("tree pane missing");
    return pane.style.getPropertyValue("--fx-tree-width");
  }

  async function send(element: HTMLElement, type: string, clientX: number): Promise<void> {
    await act(async () => { element.dispatchEvent(pointer(type, clientX)); });
  }

  async function flushFrame(): Promise<void> {
    const scheduled = frames;
    frames = [];
    await act(async () => scheduled.forEach(callback => callback(performance.now())));
  }

  async function click(testId: string): Promise<void> {
    const button = host.querySelector<HTMLElement>(`[data-testid="${testId}"]`);
    if (button === null) throw new Error(`${testId} missing`);
    await act(async () => button.click());
  }

  it("keeps the fluid default when a drag is cancelled", async () => {
    await show();
    const separator = handle();
    await send(separator, "pointerdown", 300);
    await send(separator, "pointermove", 380);
    await flushFrame();
    expect(paneWidth()).toBe("380px");

    await send(separator, "pointercancel", 380);
    expect(paneWidth()).toBe("");
    expect(localStorage.getItem(TREE_PANE_WIDTH_KEY)).toBeNull();
  });

  it("keeps a saved width when pointer capture is lost", async () => {
    localStorage.setItem(TREE_PANE_WIDTH_KEY, "300");
    await show();
    const separator = handle();
    await send(separator, "pointerdown", 300);
    await send(separator, "pointermove", 380);
    await flushFrame();
    expect(paneWidth()).toBe("380px");

    await send(separator, "lostpointercapture", 380);
    expect(paneWidth()).toBe("300px");
    expect(localStorage.getItem(TREE_PANE_WIDTH_KEY)).toBe("300");
  });

  it("restores an unfinished drag on collapse and resizes again after expansion", async () => {
    await show();
    const separator = handle();
    await send(separator, "pointerdown", 300);
    await send(separator, "pointermove", 380);
    await flushFrame();
    expect(paneWidth()).toBe("380px");

    await click("fs-sidebar-collapse");
    await click("fs-sidebar-expand");
    expect(paneWidth()).toBe("");
    expect(localStorage.getItem(TREE_PANE_WIDTH_KEY)).toBeNull();

    const reopened = handle();
    await send(reopened, "pointerdown", 300);
    await send(reopened, "pointerup", 340);
    expect(paneWidth()).toBe("340px");
    expect(localStorage.getItem(TREE_PANE_WIDTH_KEY)).toBe("340");
  });
});
