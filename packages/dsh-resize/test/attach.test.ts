// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { attachResizeHandle, type ResizeHandleSpec } from "../src/attach.ts";

interface PointerInit {
  pointerId?: number;
  button?: number;
  clientX?: number;
  clientY?: number;
}

function pointerEvent(type: string, init: PointerInit = {}): MouseEvent {
  const event = new MouseEvent(type, {
    bubbles: true,
    cancelable: true,
    button: init.button ?? 0,
    clientX: init.clientX ?? 0,
    clientY: init.clientY ?? 0,
  });
  Object.defineProperty(event, "pointerId", {
    configurable: true,
    value: init.pointerId ?? 1,
  });
  return event;
}

function keyboardEvent(key: string, init: KeyboardEventInit = {}): KeyboardEvent {
  return new KeyboardEvent("keydown", {
    bubbles: true,
    cancelable: true,
    key,
    ...init,
  });
}

function captureHandle(handle: HTMLElement): {
  setPointerCapture: ReturnType<typeof vi.fn>;
  releasePointerCapture: ReturnType<typeof vi.fn>;
} {
  const setPointerCapture = vi.fn();
  const releasePointerCapture = vi.fn();
  Object.defineProperty(handle, "setPointerCapture", {
    configurable: true,
    value: setPointerCapture,
  });
  Object.defineProperty(handle, "releasePointerCapture", {
    configurable: true,
    value: releasePointerCapture,
  });
  return { setPointerCapture, releasePointerCapture };
}

function makeSpec(handle: HTMLElement, overrides: Partial<ResizeHandleSpec> = {}): {
  spec: ResizeHandleSpec;
  state: {
    size: number;
    stored: number | null;
    previews: number[];
    commits: number[];
    restores: number;
    elastics: number[];
    resets: number;
  };
} {
  const state = {
    size: 300,
    stored: 300 as number | null,
    previews: [] as number[],
    commits: [] as number[],
    restores: 0,
    elastics: [] as number[],
    resets: 0,
  };

  const spec: ResizeHandleSpec = {
    axis: "x",
    bounds: () => ({ min: 200, max: 400 }),
    measure: () => state.size,
    value: () => state.stored,
    preview: (value) => {
      state.size = value;
      state.previews.push(value);
    },
    commit: (value) => {
      state.size = value;
      state.stored = value;
      state.commits.push(value);
    },
    restore: () => {
      state.size = state.stored ?? 0;
      state.restores += 1;
    },
    onReset: () => {
      state.size = 300;
      state.stored = null;
      state.resets += 1;
    },
    label: "侧栏宽度",
    onElastic: (offset) => state.elastics.push(offset),
    ...overrides,
  };

  handle.dataset.testid = "resize-handle";
  return { spec, state };
}

describe("attachResizeHandle", () => {
  let rafCallbacks: FrameRequestCallback[];
  let originalRequestAnimationFrame: typeof window.requestAnimationFrame;
  let originalCancelAnimationFrame: typeof window.cancelAnimationFrame;
  let originalMatchMedia: typeof window.matchMedia;

  beforeEach(() => {
    document.body.innerHTML = "";
    rafCallbacks = [];
    originalRequestAnimationFrame = window.requestAnimationFrame;
    originalCancelAnimationFrame = window.cancelAnimationFrame;
    originalMatchMedia = window.matchMedia;
    window.requestAnimationFrame = (callback) => {
      rafCallbacks.push(callback);
      return rafCallbacks.length;
    };
    window.cancelAnimationFrame = (id) => {
      rafCallbacks[id - 1] = () => undefined;
    };
    window.matchMedia = vi.fn(() => ({
      matches: false,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  afterEach(() => {
    window.requestAnimationFrame = originalRequestAnimationFrame;
    window.cancelAnimationFrame = originalCancelAnimationFrame;
    window.matchMedia = originalMatchMedia;
  });

  function flushAnimationFrame(): void {
    const callbacks = rafCallbacks.splice(0);
    callbacks.forEach((callback) => callback(performance.now()));
  }

  function mount(overrides: Partial<ResizeHandleSpec> = {}): {
    handle: HTMLElement;
    spec: ResizeHandleSpec;
    state: ReturnType<typeof makeSpec>["state"];
    dispose: () => void;
  } {
    const handle = document.createElement("div");
    document.body.append(handle);
    captureHandle(handle);
    const { spec, state } = makeSpec(handle, overrides);
    const dispose = attachResizeHandle(handle, spec);
    return { handle, spec, state, dispose };
  }

  it.each([
    { axis: "x" as const, direction: 1 as const, x: 200, y: 0, sign: 1 },
    { axis: "y" as const, direction: -1 as const, x: 0, y: -200, sign: -1 },
  ])("moves the $axis handle in the pointer's screen direction", ({ axis, direction, x, y, sign }) => {
    const { handle, dispose } = mount({ axis, direction, onElastic: undefined });

    expect(handle.hasAttribute("data-dsh-resize-handle")).toBe(true);
    expect(handle.getAttribute("data-dsh-resize-axis")).toBe(axis);
    handle.dispatchEvent(pointerEvent("pointerdown"));
    handle.dispatchEvent(pointerEvent("pointermove", { clientX: x, clientY: y }));
    flushAnimationFrame();
    expect(sign * parseFloat(handle.style.getPropertyValue("--dsh-resize-elastic"))).toBeGreaterThan(0);

    dispose();
    expect(handle.hasAttribute("data-dsh-resize-handle")).toBe(false);
    expect(handle.hasAttribute("data-dsh-resize-axis")).toBe(false);
    expect(handle.style.getPropertyValue("--dsh-resize-elastic")).toBe("0px");
  });

  it("reports the same screen direction to a custom elastic callback", () => {
    const { handle, state, dispose } = mount({ axis: "y", direction: -1 });

    handle.dispatchEvent(pointerEvent("pointerdown"));
    handle.dispatchEvent(pointerEvent("pointermove", { clientY: -200 }));
    flushAnimationFrame();
    expect(state.elastics.at(-1)).toBeLessThan(0);
    dispose();
  });

  it("previews each animation frame and commits the final in-range size", () => {
    const { handle, state, dispose } = mount();

    handle.dispatchEvent(pointerEvent("pointerdown", { clientX: 0 }));
    handle.dispatchEvent(pointerEvent("pointermove", { clientX: 20 }));
    expect(state.previews).toHaveLength(0);
    flushAnimationFrame();
    expect(state.previews.at(-1)).toBe(320);

    handle.dispatchEvent(pointerEvent("pointerup", { clientX: 20 }));
    expect(state.commits).toEqual([320]);
    expect(state.restores).toBe(0);
    dispose();
  });

  it("clamps the preview and reports positive elasticity beyond the bound", () => {
    const { handle, state, dispose } = mount();

    handle.dispatchEvent(pointerEvent("pointerdown", { clientX: 0 }));
    handle.dispatchEvent(pointerEvent("pointermove", { clientX: 200 }));
    flushAnimationFrame();

    expect(state.previews.at(-1)).toBe(400);
    expect(state.elastics.at(-1)).toBeGreaterThan(0);
    handle.dispatchEvent(pointerEvent("pointerup", { clientX: 200 }));
    expect(state.commits).toEqual([400]);
    dispose();
  });

  it("restores when the pointer is released at the rendered base", () => {
    const { handle, state, dispose } = mount();

    handle.dispatchEvent(pointerEvent("pointerdown", { clientX: 0 }));
    handle.dispatchEvent(pointerEvent("pointerup", { clientX: 0.4 }));

    expect(state.commits).toEqual([]);
    expect(state.restores).toBe(1);
    dispose();
  });

  it("restores on pointer cancellation and ignores a second pointer", () => {
    const { handle, state, dispose } = mount();

    handle.dispatchEvent(pointerEvent("pointerdown", { pointerId: 1, clientX: 0 }));
    handle.dispatchEvent(pointerEvent("pointerdown", { pointerId: 2, clientX: 0 }));
    handle.dispatchEvent(pointerEvent("pointermove", { pointerId: 2, clientX: 100 }));
    handle.dispatchEvent(pointerEvent("pointerup", { pointerId: 2, clientX: 100 }));
    expect(state.commits).toEqual([]);
    expect(state.restores).toBe(0);

    handle.dispatchEvent(pointerEvent("pointercancel", { pointerId: 1, clientX: 10 }));
    expect(state.commits).toEqual([]);
    expect(state.restores).toBe(1);
    dispose();
  });

  it("does not settle twice when pointerup is followed by lostpointercapture", () => {
    const { handle, state, dispose } = mount();

    handle.dispatchEvent(pointerEvent("pointerdown", { pointerId: 1, clientX: 0 }));
    handle.dispatchEvent(pointerEvent("pointerup", { pointerId: 1, clientX: 20 }));
    handle.dispatchEvent(pointerEvent("lostpointercapture", { pointerId: 1 }));

    expect(state.commits).toEqual([320]);
    expect(state.restores).toBe(0);
    dispose();
  });

  it("cancels an active gesture and cleans body classes on dispose", () => {
    const { handle, state, dispose } = mount();

    handle.dispatchEvent(pointerEvent("pointerdown", { clientX: 0 }));
    handle.dispatchEvent(pointerEvent("pointermove", { clientX: 200 }));
    flushAnimationFrame();
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(true);
    expect(document.body.classList.contains("dsh-resize-x")).toBe(true);

    dispose();
    expect(state.restores).toBe(1);
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(false);
    expect(document.body.classList.contains("dsh-resize-x")).toBe(false);
    expect(handle.style.getPropertyValue("--dsh-resize-elastic")).toBe("0px");
  });

  it("keeps body classes until the last active handle ends", () => {
    const first = mount();
    const second = mount();
    first.handle.dispatchEvent(pointerEvent("pointerdown", { pointerId: 1 }));
    second.handle.dispatchEvent(pointerEvent("pointerdown", { pointerId: 2 }));
    first.handle.dispatchEvent(pointerEvent("pointercancel", { pointerId: 1 }));

    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(true);
    second.handle.dispatchEvent(pointerEvent("pointercancel", { pointerId: 2 }));
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(false);
    expect(document.head.querySelectorAll("style[data-dsh-resize-style]")).toHaveLength(1);
    first.dispose();
    expect(document.head.querySelectorAll("style[data-dsh-resize-style]")).toHaveLength(1);
    second.dispose();
    expect(document.head.querySelectorAll("style[data-dsh-resize-style]")).toHaveLength(0);
  });

  it("handles keyboard nudge, bounds, reset, and ignores composing input", () => {
    const { handle, state, dispose } = mount();

    const nudge = keyboardEvent("ArrowRight");
    handle.dispatchEvent(nudge);
    expect(state.commits).toEqual([316]);
    expect(nudge.defaultPrevented).toBe(true);

    handle.dispatchEvent(keyboardEvent("Home"));
    handle.dispatchEvent(keyboardEvent("End"));
    expect(state.commits).toEqual([316, 200, 400]);

    handle.dispatchEvent(keyboardEvent("Delete"));
    expect(state.resets).toBe(1);
    expect(state.commits).toHaveLength(3);

    handle.dispatchEvent(keyboardEvent("ArrowRight", { isComposing: true }));
    expect(state.commits).toHaveLength(3);
    dispose();
  });

  it("maps keyboard nudges through a reverse resize direction", () => {
    const { handle, state, dispose } = mount({ axis: "y", direction: -1 });

    handle.dispatchEvent(keyboardEvent("ArrowUp"));
    expect(state.commits).toEqual([316]);

    handle.dispatchEvent(keyboardEvent("ArrowDown"));
    expect(state.commits).toEqual([316, 300]);
    dispose();
  });

  it.each([
    { axis: "x" as const, direction: 1 as const, expected: [200, 400] },
    { axis: "x" as const, direction: -1 as const, expected: [400, 200] },
    { axis: "y" as const, direction: -1 as const, expected: [400, 200] },
  ])("moves Home and End to physical bounds for $axis direction $direction", ({ axis, direction, expected }) => {
    const { handle, state, dispose } = mount({ axis, direction });

    handle.dispatchEvent(keyboardEvent("Home"));
    handle.dispatchEvent(keyboardEvent("End"));

    expect(state.commits).toEqual(expected);
    dispose();
  });

  it("cancels from the window Escape handler", () => {
    const { handle, state, dispose } = mount();
    handle.dispatchEvent(pointerEvent("pointerdown", { clientX: 0 }));

    const escape = keyboardEvent("Escape");
    window.dispatchEvent(escape);
    expect(state.restores).toBe(1);
    expect(escape.defaultPrevented).toBe(true);
    dispose();
  });

  it("uses reduced motion to keep elasticity at zero", () => {
    window.matchMedia = vi.fn(() => ({
      matches: true,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    const { handle, state, dispose } = mount();

    handle.dispatchEvent(pointerEvent("pointerdown", { clientX: 0 }));
    handle.dispatchEvent(pointerEvent("pointermove", { clientX: 200 }));
    flushAnimationFrame();
    expect(state.elastics.at(-1)).toBe(0);
    handle.dispatchEvent(pointerEvent("pointerup", { clientX: 200 }));
    expect(state.elastics.at(-1)).toBe(0);
    dispose();
  });

  it("sets separator aria attributes and refreshes aria-valuenow", () => {
    const { handle, state, dispose } = mount();

    expect(handle.getAttribute("role")).toBe("separator");
    expect(handle.getAttribute("aria-orientation")).toBe("vertical");
    expect(handle.getAttribute("aria-label")).toBe("侧栏宽度");
    expect(handle.getAttribute("aria-valuemin")).toBe("200");
    expect(handle.getAttribute("aria-valuemax")).toBe("400");
    expect(handle.getAttribute("aria-valuenow")).toBe("300");

    handle.dispatchEvent(pointerEvent("pointerdown", { clientX: 0 }));
    handle.dispatchEvent(pointerEvent("pointerup", { clientX: 20 }));
    expect(handle.getAttribute("aria-valuenow")).toBe("320");

    handle.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
    expect(state.resets).toBe(1);
    expect(handle.getAttribute("aria-valuenow")).toBe("300");
    dispose();
  });

  it("updates the accessible value on every drag preview before committing", () => {
    const { handle, state, dispose } = mount({ bounds: () => ({ min: 200, max: 368 }) });

    handle.dispatchEvent(pointerEvent("pointerdown"));
    handle.dispatchEvent(pointerEvent("pointermove", { clientX: 20 }));
    flushAnimationFrame();
    expect(handle.getAttribute("aria-valuenow")).toBe("320");
    expect(state.stored).toBe(300);
    window.dispatchEvent(new Event("resize"));
    expect(handle.getAttribute("aria-valuenow")).toBe("320");

    handle.dispatchEvent(pointerEvent("pointermove", { clientX: 200 }));
    flushAnimationFrame();
    expect(handle.getAttribute("aria-valuenow")).toBe("368");
    expect(state.stored).toBe(300);

    handle.dispatchEvent(pointerEvent("pointerup", { clientX: 200 }));
    expect(state.stored).toBe(368);
    dispose();
  });

  it("reports the clamped measured size for a fluid rest value", () => {
    const fluid = { value: null as number | null, measured: 500 };
    const { handle, dispose } = mount({
      bounds: () => ({ min: 200, max: 368 }),
      value: () => fluid.value,
      measure: () => fluid.measured,
      preview: (value) => { fluid.measured = value; },
      restore: () => { fluid.measured = 320; },
    });

    expect(handle.getAttribute("aria-valuenow")).toBe("368");
    fluid.measured = 100;
    handle.dispatchEvent(new Event("focus"));
    expect(handle.getAttribute("aria-valuenow")).toBe("200");
    fluid.measured = 320;
    handle.dispatchEvent(new Event("focus"));
    expect(handle.getAttribute("aria-valuenow")).toBe("320");

    handle.dispatchEvent(pointerEvent("pointerdown"));
    handle.dispatchEvent(pointerEvent("pointermove", { clientX: 30 }));
    flushAnimationFrame();
    handle.dispatchEvent(pointerEvent("pointercancel"));
    expect(fluid.value).toBeNull();
    expect(handle.getAttribute("aria-valuenow")).toBe("320");
    dispose();
  });

  it("reports stored sizes within the current bounds without changing the stored value", () => {
    let value = 500;
    const bounds = { min: 200, max: 368 };
    const { handle, dispose } = mount({ bounds: () => bounds, value: () => value });

    expect(handle.getAttribute("aria-valuenow")).toBe("368");
    expect(value).toBe(500);
    bounds.max = 350;
    handle.dispatchEvent(new Event("focus"));
    expect(handle.getAttribute("aria-valuenow")).toBe("350");
    value = 100;
    handle.dispatchEvent(new Event("focus"));
    expect(handle.getAttribute("aria-valuenow")).toBe("200");
    expect(value).toBe(100);
    dispose();
  });

  it("refreshes accessible bounds and value when the window resizes", () => {
    const bounds = { min: 200, max: 500 };
    const { handle, dispose } = mount({ bounds: () => bounds, value: () => 500 });

    bounds.min = 220;
    bounds.max = 368;
    window.dispatchEvent(new Event("resize"));
    expect(handle.getAttribute("aria-valuemin")).toBe("220");
    expect(handle.getAttribute("aria-valuemax")).toBe("368");
    expect(handle.getAttribute("aria-valuenow")).toBe("368");

    dispose();
    bounds.max = 400;
    window.dispatchEvent(new Event("resize"));
    expect(handle.getAttribute("aria-valuemax")).toBe("368");
    expect(handle.getAttribute("aria-valuenow")).toBe("368");
  });

  it.each(["focus", "pointerenter"])("refreshes dynamic aria values on %s and stops after disposal", (eventType) => {
    const bounds = { min: 200, max: 400 };
    let value: number | null = 300;
    const { handle, dispose } = mount({ bounds: () => bounds, value: () => value });

    bounds.min = 180;
    bounds.max = 550;
    value = 350;
    handle.dispatchEvent(new Event(eventType));
    expect(handle.getAttribute("aria-valuemin")).toBe("180");
    expect(handle.getAttribute("aria-valuemax")).toBe("550");
    expect(handle.getAttribute("aria-valuenow")).toBe("350");

    value = null;
    handle.dispatchEvent(new Event(eventType));
    expect(handle.getAttribute("aria-valuenow")).toBe("300");

    dispose();
    bounds.max = 600;
    value = 400;
    handle.dispatchEvent(new Event(eventType));
    expect(handle.getAttribute("aria-valuemax")).toBe("550");
    expect(handle.getAttribute("aria-valuenow")).toBe("300");
  });

  it.each([
    "pointer commit",
    "pointer restore",
    "pointer cancel",
    "keyboard commit",
    "keyboard reset",
    "double-click reset",
  ])("refreshes settled aria state on the next frame after %s", (action) => {
    let value: number | null = 300;
    const bounds = { min: 200, max: 400 };
    const { handle, dispose } = mount({
      bounds: () => bounds,
      value: () => value,
      commit: () => undefined,
      restore: () => undefined,
      onReset: () => undefined,
    });

    if (action.startsWith("pointer")) {
      handle.dispatchEvent(pointerEvent("pointerdown"));
      if (action === "pointer cancel") handle.dispatchEvent(pointerEvent("pointercancel"));
      else handle.dispatchEvent(pointerEvent("pointerup", { clientX: action === "pointer commit" ? 20 : 0 }));
    } else if (action === "keyboard commit") {
      handle.dispatchEvent(keyboardEvent("ArrowRight"));
    } else if (action === "keyboard reset") {
      handle.dispatchEvent(keyboardEvent("Delete"));
    } else {
      handle.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
    }

    value = 350;
    bounds.max = 550;
    flushAnimationFrame();
    expect(handle.getAttribute("aria-valuenow")).toBe("350");
    expect(handle.getAttribute("aria-valuemax")).toBe("550");
    dispose();
  });

  it("does not refresh queued aria state after disposal", () => {
    let value = 300;
    const { handle, dispose } = mount({ value: () => value, commit: () => undefined });
    handle.dispatchEvent(keyboardEvent("ArrowRight"));
    const settledValue = handle.getAttribute("aria-valuenow");

    dispose();
    value = 350;
    flushAnimationFrame();
    expect(handle.getAttribute("aria-valuenow")).toBe(settledValue);
  });

  it("refreshes settled aria state with a zero-delay timer when animation frames are unavailable", () => {
    vi.useFakeTimers();
    try {
      window.requestAnimationFrame = undefined as unknown as typeof window.requestAnimationFrame;
      let value = 300;
      const { handle, dispose } = mount({ value: () => value, commit: () => undefined });

      handle.dispatchEvent(keyboardEvent("ArrowRight"));
      value = 350;
      vi.advanceTimersByTime(0);
      expect(handle.getAttribute("aria-valuenow")).toBe("350");
      dispose();
    } finally {
      vi.useRealTimers();
    }
  });

  it("uses explicit accessible bounds for measured and preview values", () => {
    let value: number | null = null;
    let measured = 145;
    const { handle, dispose } = mount({
      bounds: () => ({ min: 160, max: 400 }),
      valuemin: 120,
      valuemax: 380,
      value: () => value,
      measure: () => measured,
    });

    expect(handle.getAttribute("aria-valuemin")).toBe("120");
    expect(handle.getAttribute("aria-valuenow")).toBe("145");

    value = 200;
    measured = 200;
    handle.dispatchEvent(new Event("focus"));
    handle.dispatchEvent(pointerEvent("pointerdown"));
    handle.dispatchEvent(pointerEvent("pointermove", { clientX: 200 }));
    flushAnimationFrame();
    expect(handle.getAttribute("aria-valuemax")).toBe("380");
    expect(handle.getAttribute("aria-valuenow")).toBe("380");
    handle.dispatchEvent(pointerEvent("pointercancel"));
    dispose();
  });

  it("preserves static aria bounds when refreshing dynamic state", () => {
    const bounds = { min: 200, max: 400 };
    let value = 300;
    const { handle, dispose } = mount({
      bounds: () => bounds,
      value: () => value,
      valuemin: 210,
      valuemax: 390,
    });

    bounds.min = 150;
    bounds.max = 550;
    value = 320;
    handle.dispatchEvent(new Event("focus"));
    expect(handle.getAttribute("aria-valuemin")).toBe("210");
    expect(handle.getAttribute("aria-valuemax")).toBe("390");
    expect(handle.getAttribute("aria-valuenow")).toBe("320");
    dispose();
  });

  it("abandons a gesture when pointer capture cannot be established", () => {
    const handle = document.createElement("div");
    document.body.append(handle);
    const setPointerCapture = vi.fn(() => {
      throw new Error("capture unavailable");
    });
    Object.defineProperty(handle, "setPointerCapture", {
      configurable: true,
      value: setPointerCapture,
    });
    const { spec, state } = makeSpec(handle);
    const dispose = attachResizeHandle(handle, spec);

    const event = pointerEvent("pointerdown");
    handle.dispatchEvent(event);
    expect(setPointerCapture).toHaveBeenCalledWith(1);
    expect(state.previews).toEqual([]);
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(false);
    dispose();
  });
});
