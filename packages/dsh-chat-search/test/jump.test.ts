/**
 * The jump engine, driven through a real (jsdom) document.
 *
 * Every case asserts an outcome the panel acts on: which status came back, how
 * many retries it took, and whether the host seams were called in the right
 * order. Nothing asserts how the scroll is performed, because the landing
 * strategy is the part most likely to change while the contract must not.
 *
 * jsdom is constructed by hand rather than through vitest's environment: the
 * repo keeps one global window so a client bundle under test cannot resolve a
 * different `document` than the one the test built. jsdom also ships no layout,
 * so every element here supplies its own `getBoundingClientRect` and scroll
 * state; that is what makes the settling rule testable without a browser.
 */
import { createRequire } from "node:module";

import { describe, expect, it, vi } from "vitest";

import { createJumper, isRowSettled } from "../src/client/jump.ts";

/**
 * jsdom, loaded through `require` because the package ships no declarations.
 *
 * `@types/jsdom` is not installed in this repo (sibling packages carry the same
 * TS7016), and adding a dependency for one test file is not worth it.
 */
interface JsdomInstance {
  readonly window: { readonly document: Document };
}

type JsdomConstructor = new (html: string) => JsdomInstance;

const { JSDOM } = createRequire(import.meta.url)("jsdom") as { JSDOM: JsdomConstructor };

/** A viewport rectangle used by every case unless it says otherwise. */
const VIEWPORT = { top: 0, bottom: 800, height: 800 };

/**
 * Give an element a rectangle and a scroll position.
 *
 * jsdom performs no layout, so `getBoundingClientRect` returns zeros and
 * `scrollTop` is inert. A stub is the only way to express "this row is at the
 * top of the viewport" without a browser.
 * @param element - the element to instrument.
 * @param rect - what its rectangle should report.
 * @returns the element, for chaining.
 */
function withRect<T extends HTMLElement>(element: T, rect: { top: number; height: number }): T {
  const bottom = rect.top + rect.height;
  Object.defineProperty(element, "getBoundingClientRect", {
    value: () => ({ ...rect, bottom, left: 0, right: 100, width: 100, x: 0, y: rect.top }),
    configurable: true,
  });
  return element;
}

/** A row that reports a fixed rectangle, so settling can be controlled per case. */
function row(doc: Document, turn: number, rect: { top: number; height: number }): HTMLElement {
  const element = doc.createElement("div");
  element.setAttribute("data-chat-turn", String(turn));
  element.textContent = `turn ${turn}`;
  withRect(element, rect);
  return element;
}

/**
 * A scrollport with a controllable rectangle.
 *
 * `overflow-y: auto` is set inline because jsdom performs no layout: without a
 * declared overflow, `getComputedStyle` reports `visible` and the engine would
 * correctly decline to treat the element as scrollable.
 */
function scrollport(doc: Document, rect = { top: 0, height: 800 }): HTMLElement {
  const element = doc.createElement("div");
  element.setAttribute("data-conversation-scroll", "");
  element.style.overflowY = "auto";
  withRect(element, rect);
  return element;
}

/** A frame scheduler that runs synchronously, so no case waits real time. */
function syncFrame(): { nextFrame: (run: () => void) => void; count: () => number } {
  let frames = 0;
  return {
    nextFrame: (run: () => void) => {
      frames += 1;
      run();
    },
    count: () => frames,
  };
}

/** A document with a flow root and a scrollport, both wired into the body. */
function surface(): { doc: Document; root: HTMLElement; port: HTMLElement } {
  const dom = new JSDOM("<!doctype html><body></body>");
  const doc = dom.window.document;
  const port = scrollport(doc);
  const root = doc.createElement("div");
  const flow = doc.createElement("div");
  flow.setAttribute("data-slot", "conversation.chat.flow");
  root.append(flow);
  port.append(root);
  doc.body.append(port);
  return { doc, root, port };
}

describe("the settling rule", () => {
  it("accepts a row that is visible and in the upper half", () => {
    expect(isRowSettled({ top: 100, bottom: 140, height: 40 }, VIEWPORT)).toBe(true);
  });

  it("rejects a row that is not visible at all", () => {
    expect(isRowSettled({ top: 900, bottom: 940, height: 40 }, VIEWPORT)).toBe(false);
    expect(isRowSettled({ top: -100, bottom: -60, height: 40 }, VIEWPORT)).toBe(false);
  });

  it("rejects a row that is visible but in the lower half", () => {
    // Visible is not enough: a row at the bottom is what the reader already had
    // before the jump, so counting it as landed would report a no-op as success.
    expect(isRowSettled({ top: 600, bottom: 640, height: 40 }, VIEWPORT)).toBe(false);
  });

  it("accepts a row straddling the top edge", () => {
    expect(isRowSettled({ top: -20, bottom: 20, height: 40 }, VIEWPORT)).toBe(true);
  });
});

describe("a row that is already loaded", () => {
  it("scrolls it into view and reports landed with no retries", async () => {
    const { doc, root, port } = surface();
    const target = row(doc, 4, { top: 100, height: 40 });
    root.append(target);
    const scrollIntoView = vi.fn();
    Object.defineProperty(target, "scrollIntoView", { value: scrollIntoView, configurable: true });
    const frame = syncFrame();

    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      nextFrame: frame.nextFrame,
    });
    const outcome = await jumper.jump({ seq: 12, turn: 4 });

    expect(outcome).toEqual({ status: "landed", attempts: 0 });
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(scrollIntoView).toHaveBeenCalledWith({ block: "center", inline: "nearest" });
  });

  it("retries once when the first landing does not take", async () => {
    // The streaming follow animation can paint over the first scroll, so one
    // retry is the normal path, not an error path.
    const { doc, root, port } = surface();
    const target = row(doc, 4, { top: 500, height: 40 });
    root.append(target);
    let calls = 0;
    Object.defineProperty(target, "scrollIntoView", {
      value: () => {
        calls += 1;
        // The second attempt is the one that sticks.
        if (calls === 2) withRect(target, { top: 100, height: 40 });
      },
      configurable: true,
    });

    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      nextFrame: syncFrame().nextFrame,
    });
    const outcome = await jumper.jump({ seq: 12, turn: 4 });

    expect(outcome).toEqual({ status: "landed", attempts: 1 });
    expect(calls).toBe(2);
  });

  it("gives up with failed after the retry budget instead of spinning", async () => {
    const { doc, root, port } = surface();
    const target = row(doc, 4, { top: 500, height: 40 });
    root.append(target);
    const scrollIntoView = vi.fn();
    Object.defineProperty(target, "scrollIntoView", { value: scrollIntoView, configurable: true });

    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      nextFrame: syncFrame().nextFrame,
      maxRetries: 2,
    });
    const outcome = await jumper.jump({ seq: 12, turn: 4 });

    expect(outcome).toEqual({ status: "failed", attempts: 2 });
    // One initial attempt plus the two retries, and then it stops.
    expect(scrollIntoView).toHaveBeenCalledTimes(3);
  });

  it("honours a maxRetries of zero", async () => {
    const { doc, root, port } = surface();
    const target = row(doc, 4, { top: 500, height: 40 });
    root.append(target);
    const scrollIntoView = vi.fn();
    Object.defineProperty(target, "scrollIntoView", { value: scrollIntoView, configurable: true });

    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      nextFrame: syncFrame().nextFrame,
      maxRetries: 0,
    });
    const outcome = await jumper.jump({ seq: 12, turn: 4 });

    expect(outcome).toEqual({ status: "failed", attempts: 0 });
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
  });
});

describe("the landing flash", () => {
  it("marks the row it landed on and clears the mark afterwards", async () => {
    // The requirement asks for the target to flash so the reader can see where
    // the jump went. The mark is a data attribute plus a stylesheet animation,
    // so it cannot disturb the host's keyed nodes.
    const { doc, root, port } = surface();
    const target = row(doc, 4, { top: 100, height: 40 });
    root.append(target);
    Object.defineProperty(target, "scrollIntoView", { value: () => undefined, configurable: true });

    const timers: Array<() => void> = [];
    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      nextFrame: syncFrame().nextFrame,
      schedule: (run) => {
        timers.push(run);
        return timers.length as unknown as ReturnType<typeof setTimeout>;
      },
      cancel: () => undefined,
    });
    const outcome = await jumper.jump({ seq: 12, turn: 4 });

    expect(outcome.status).toBe("landed");
    expect(target.hasAttribute("data-chat-search-landed")).toBe(true);

    // The mark is temporary: leaving it on would keep the row looking selected.
    for (const run of timers) run();
    expect(target.hasAttribute("data-chat-search-landed")).toBe(false);
  });

  it("does not mark a row it failed to land on", async () => {
    const { doc, root, port } = surface();
    const target = row(doc, 4, { top: 500, height: 40 });
    root.append(target);
    Object.defineProperty(target, "scrollIntoView", { value: () => undefined, configurable: true });

    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      nextFrame: syncFrame().nextFrame,
      maxRetries: 0,
      schedule: (run) => {
        run();
        return 0 as unknown as ReturnType<typeof setTimeout>;
      },
      cancel: () => undefined,
    });
    const outcome = await jumper.jump({ seq: 12, turn: 4 });

    expect(outcome.status).toBe("failed");
    expect(target.hasAttribute("data-chat-search-landed")).toBe(false);
  });
});

describe("a row that is not loaded yet", () => {
  it("pages history to the hit's seq and lands once the row mounts", async () => {
    const { doc, root, port } = surface();
    const loadThrough = vi.fn(async () => undefined);
    const frame = syncFrame();
    // The row appears on the third frame after paging, as a real paged-in row would.
    let frames = 0;
    const nextFrame = (run: () => void): void => {
      frames += 1;
      if (frames === 3) root.append(row(doc, 7, { top: 100, height: 40 }));
      run();
    };

    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      loadThrough,
      nextFrame,
    });
    const outcome = await jumper.jump({ seq: 42, turn: 7 });

    expect(loadThrough).toHaveBeenCalledTimes(1);
    expect(loadThrough).toHaveBeenCalledWith(42);
    expect(outcome.status).toBe("landed");
    expect(frame.count()).toBe(0);
  });

  it("reports unreachable when paging throws, without scrolling anything", async () => {
    const { doc, root, port } = surface();
    const existing = row(doc, 1, { top: 100, height: 40 });
    root.append(existing);
    const scrollIntoView = vi.fn();
    Object.defineProperty(existing, "scrollIntoView", { value: scrollIntoView, configurable: true });
    const loadThrough = vi.fn(async () => {
      throw new Error("history unavailable");
    });

    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      loadThrough,
      nextFrame: syncFrame().nextFrame,
    });
    const outcome = await jumper.jump({ seq: 42, turn: 7 });

    expect(outcome).toEqual({ status: "unreachable", attempts: 0 });
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it("reports unreachable when paging succeeds but the row never mounts", async () => {
    const { root, port } = surface();
    const loadThrough = vi.fn(async () => undefined);

    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      loadThrough,
      nextFrame: syncFrame().nextFrame,
    });
    const outcome = await jumper.jump({ seq: 42, turn: 7 });

    expect(outcome).toEqual({ status: "unreachable", attempts: 0 });
    expect(loadThrough).toHaveBeenCalledTimes(1);
  });

  it("reports unreachable when the host cannot page at all", async () => {
    const { root, port } = surface();
    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      nextFrame: syncFrame().nextFrame,
    });
    expect(await jumper.jump({ seq: 42, turn: 7 })).toEqual({ status: "unreachable", attempts: 0 });
  });
});

describe("a hit with no Turn", () => {
  it("reports unreachable rather than landing somewhere else", async () => {
    // Guessing a row would move the reader to a place the hit is not, which is
    // worse than telling them the hit cannot be located.
    const { doc, root, port } = surface();
    const existing = row(doc, 1, { top: 100, height: 40 });
    root.append(existing);
    const scrollIntoView = vi.fn();
    Object.defineProperty(existing, "scrollIntoView", { value: scrollIntoView, configurable: true });
    const loadThrough = vi.fn(async () => undefined);

    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      loadThrough,
      nextFrame: syncFrame().nextFrame,
    });
    const outcome = await jumper.jump({ seq: 42, turn: null });

    expect(outcome).toEqual({ status: "unreachable", attempts: 0 });
    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(loadThrough).not.toHaveBeenCalled();
  });
});

describe("the scroll ancestor fallback", () => {
  it("writes scrollTop when scrollIntoView is unavailable", async () => {
    // Some environments (and jsdom) have no scrollIntoView; the arithmetic path
    // is what makes the landing work there, and it is also what centres the row
    // in the transcript scrollport rather than in some nearer scroller.
    const { doc, root, port } = surface();
    const target = row(doc, 4, { top: 500, height: 40 });
    root.append(target);
    Object.defineProperty(target, "scrollIntoView", { value: undefined, configurable: true });

    // The scrollport reports a rectangle and records writes to scrollTop.
    let scrollTop = 0;
    Object.defineProperty(port, "scrollTop", {
      get: () => scrollTop,
      set: (value: number) => {
        scrollTop = value;
      },
      configurable: true,
    });
    Object.defineProperty(port, "parentElement", { value: doc.body, configurable: true });

    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      nextFrame: syncFrame().nextFrame,
      maxRetries: 0,
    });
    await jumper.jump({ seq: 12, turn: 4 });

    // Row centre 520, port centre 400, so the port scrolls down by 120.
    expect(scrollTop).toBe(120);
  });

  it("leaves a non-scrollable ancestor alone", async () => {
    const { doc, root, port } = surface();
    const target = row(doc, 4, { top: 500, height: 40 });
    root.append(target);
    Object.defineProperty(target, "scrollIntoView", { value: undefined, configurable: true });
    // `root` is between the row and the scrollport but does not scroll.
    Object.defineProperty(root, "scrollTop", {
      get: () => 0,
      set: () => {
        throw new Error("root must not be scrolled");
      },
      configurable: true,
    });

    const jumper = createJumper({
      root: () => root,
      scrollport: () => port,
      nextFrame: syncFrame().nextFrame,
      maxRetries: 0,
    });
    await expect(jumper.jump({ seq: 12, turn: 4 })).resolves.toBeDefined();
  });
});

describe("the production defaults", () => {
  it("finds the rows and the scrollport from the document alone", async () => {
    // S5 constructs the jumper with no deps, so the attribute lookups are the
    // path that actually ships; the rest of this suite injects seams.
    const dom = new JSDOM("<!doctype html><body></body>");
    const doc = dom.window.document;
    const port = scrollport(doc);
    const root = doc.createElement("div");
    const flow = doc.createElement("div");
    flow.setAttribute("data-slot", "conversation.chat.flow");
    root.append(flow);
    root.append(row(doc, 3, { top: 100, height: 40 }));
    port.append(root);
    doc.body.append(port);

    const scope = globalThis as unknown as Record<string, unknown>;
    const previous = scope["document"];
    scope["document"] = doc;
    try {
      const jumper = createJumper({ nextFrame: syncFrame().nextFrame });
      expect(await jumper.jump({ seq: 1, turn: 3 })).toEqual({ status: "landed", attempts: 0 });
    } finally {
      scope["document"] = previous;
    }
  });
});

describe("missing seams", () => {
  it("reports unreachable when there is no row root at all", async () => {
    const jumper = createJumper({ root: () => null, nextFrame: syncFrame().nextFrame });
    expect(await jumper.jump({ seq: 1, turn: 1 })).toEqual({ status: "unreachable", attempts: 0 });
  });
});
