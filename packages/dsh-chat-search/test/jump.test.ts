/**
 * The jump engine, driven through a real (jsdom) document.
 *
 * jsdom has no layout, so the exact geometry of a Range cannot be asserted here;
 * the real-browser acceptance covers that. What this suite owns is the contract
 * the panel depends on: which ranges are reachable, how a superseded navigation
 * stops, when history is paged, and how a host-owned disclosure is opened.
 */
import { createRequire } from "node:module";

import { describe, expect, it, vi } from "vitest";

import { createJumper, isRowSettled } from "../src/client/jump.ts";

interface JsdomInstance {
  readonly window: { readonly document: Document };
}

type JsdomConstructor = new (html: string) => JsdomInstance;

const { JSDOM } = createRequire(import.meta.url)("jsdom") as { JSDOM: JsdomConstructor };

const VIEWPORT = { top: 0, bottom: 800, height: 800 };

/** Give an element a rectangle for the settling rule. */
function withRect<T extends HTMLElement>(element: T, rect: { top: number; height: number }): T {
  const bottom = rect.top + rect.height;
  Object.defineProperty(element, "getBoundingClientRect", {
    value: () => ({ ...rect, bottom, left: 0, right: 100, width: 100, x: 0, y: rect.top }),
    configurable: true,
  });
  return element;
}

/** A transcript row carrying a longer text node a Range can point into. */
function row(doc: Document, turn: number, text = `turn ${turn} needle`, rect = { top: 100, height: 40 }): HTMLElement {
  const element = doc.createElement("div");
  element.setAttribute("data-chat-turn", String(turn));
  element.textContent = text;
  withRect(element, rect);
  return element;
}

/** A scrollport that reports geometry and records scroll writes. */
function scrollport(doc: Document, rect = { top: 0, height: 800 }): HTMLElement {
  const element = doc.createElement("div");
  element.setAttribute("data-conversation-scroll", "");
  element.style.overflowY = "auto";
  withRect(element, rect);
  return element;
}

/** A Range covering the first occurrence of `needle` inside a row. */
function rangeIn(doc: Document, element: HTMLElement, text = "needle"): Range {
  const node = element.firstChild;
  if (node === null || node.nodeType !== 3) throw new Error("row has no text node");
  const at = (node.nodeValue ?? "").indexOf(text);
  if (at < 0) throw new Error("text not found in row");
  const range = doc.createRange();
  range.setStart(node, at);
  range.setEnd(node, at + text.length);
  return range;
}

/** Frames that run synchronously, so no case waits real time. */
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

/** A document with a flow root and scrollport, both wired into the body. */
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
    expect(isRowSettled({ top: 600, bottom: 640, height: 40 }, VIEWPORT)).toBe(false);
  });

  it("accepts a row straddling the top edge", () => {
    expect(isRowSettled({ top: -20, bottom: 20, height: 40 }, VIEWPORT)).toBe(true);
  });
});

describe("jumping to a loaded Range", () => {
  it("scrolls the containing line and reports landed", async () => {
    const { doc, root, port } = surface();
    const target = row(doc, 4);
    const range = rangeIn(doc, target);
    root.append(target);
    const scrollIntoView = vi.fn();
    Object.defineProperty(target, "scrollIntoView", { value: scrollIntoView, configurable: true });

    const jumper = createJumper({ scrollport: () => port, nextFrame: syncFrame().nextFrame });
    const outcome = await jumper.jumpRange(range);

    expect(outcome.status).toBe("landed");
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    });
  });

  it("reports unreachable for a Range that is no longer connected", async () => {
    const { doc, port } = surface();
    const target = row(doc, 4);
    const range = rangeIn(doc, target);
    const jumper = createJumper({ scrollport: () => port, nextFrame: syncFrame().nextFrame });
    expect((await jumper.jumpRange(range)).status).toBe("unreachable");
  });

  it("opens every host-owned hidden ancestor before measuring", async () => {
    const { doc, root, port } = surface();
    const outer = row(doc, 4, "");
    outer.textContent = "";
    const outerBody = doc.createElement("div");
    outerBody.setAttribute("hidden", "until-found");
    const innerBody = doc.createElement("div");
    innerBody.setAttribute("hidden", "until-found");
    const line = doc.createElement("p");
    line.textContent = "needle";
    withRect(line, { top: 100, height: 40 });
    const scrollIntoView = vi.fn();
    Object.defineProperty(line, "scrollIntoView", { value: scrollIntoView, configurable: true });
    innerBody.append(line);
    outerBody.append(innerBody);
    outer.append(outerBody);
    root.append(outer);
    const order: string[] = [];
    outerBody.addEventListener("beforematch", () => {
      order.push("outer");
      outerBody.removeAttribute("hidden");
    });
    innerBody.addEventListener("beforematch", () => {
      order.push("inner");
      innerBody.removeAttribute("hidden");
    });

    const jumper = createJumper({ scrollport: () => port, nextFrame: syncFrame().nextFrame });
    const outcome = await jumper.jumpRange(rangeIn(doc, line));

    expect(outcome.status).toBe("landed");
    expect(order).toEqual(["outer", "inner"]);
  });

  it("reports unreachable rather than leaving a body hidden without a host listener", async () => {
    const { doc, root, port } = surface();
    const target = row(doc, 4, "");
    target.textContent = "";
    const hidden = doc.createElement("div");
    hidden.setAttribute("hidden", "until-found");
    const line = doc.createElement("p");
    line.textContent = "needle";
    hidden.append(line);
    target.append(hidden);
    root.append(target);

    const jumper = createJumper({ scrollport: () => port, nextFrame: syncFrame().nextFrame });
    expect((await jumper.jumpRange(rangeIn(doc, line))).status).toBe("unreachable");
  });
});

describe("navigation ownership", () => {
  it("lets the later jump win when two landings overlap", async () => {
    const { doc, root, port } = surface();
    const first = row(doc, 1, "turn 1 needle", { top: 500, height: 40 });
    const second = row(doc, 2, "turn 2 needle", { top: 500, height: 40 });
    root.append(first, second);
    Object.defineProperty(first, "scrollIntoView", {
      value: () => withRect(first, { top: 100, height: 40 }),
      configurable: true,
    });
    const secondScroll = vi.fn(() => withRect(second, { top: 100, height: 40 }));
    Object.defineProperty(second, "scrollIntoView", { value: secondScroll, configurable: true });

    const jumper = createJumper({ scrollport: () => port, nextFrame: syncFrame().nextFrame });
    const [a, b] = await Promise.all([jumper.jumpRange(rangeIn(doc, first)), jumper.jumpRange(rangeIn(doc, second))]);

    expect(a.status).toBe("cancelled");
    expect(b.status).toBe("landed");
    expect(secondScroll).toHaveBeenCalledTimes(1);
  });

  it("stops a pending retry when the caller cancels", async () => {
    const { doc, root, port } = surface();
    const target = row(doc, 4, "needle", { top: 500, height: 40 });
    root.append(target);
    const scrollIntoView = vi.fn();
    Object.defineProperty(target, "scrollIntoView", { value: scrollIntoView, configurable: true });

    const jumper = createJumper({ scrollport: () => port, nextFrame: syncFrame().nextFrame });
    const pending = jumper.jumpRange(rangeIn(doc, target));
    jumper.cancel();
    expect((await pending).status).toBe("cancelled");
    // The navigation had not reached its first landing yet: cancellation is
    // stronger than letting one more scroll through.
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});

describe("the landing flash", () => {
  it("marks the row and clears the mark on dispose", async () => {
    const { doc, root, port } = surface();
    const target = row(doc, 4);
    root.append(target);
    Object.defineProperty(target, "scrollIntoView", { value: () => undefined, configurable: true });

    const jumper = createJumper({
      scrollport: () => port,
      nextFrame: syncFrame().nextFrame,
      schedule: () => 1 as unknown as ReturnType<typeof setTimeout>,
      cancel: () => undefined,
    });
    expect((await jumper.jumpRange(rangeIn(doc, target))).status).toBe("landed");
    expect(target.hasAttribute("data-chat-search-landed")).toBe(true);
    jumper.dispose();
    expect(target.hasAttribute("data-chat-search-landed")).toBe(false);
  });
});

describe("paging history", () => {
  it("reports ready once the requested content is mounted", async () => {
    const { port } = surface();
    const loadThrough = vi.fn(async () => undefined);
    let mounted = false;
    const jumper = createJumper({
      scrollport: () => port,
      loadThrough,
      nextFrame: run => {
        mounted = true;
        run();
      },
    });
    expect(await jumper.page(42, () => mounted)).toBe("ready");
    expect(loadThrough).toHaveBeenCalledWith(42);
  });

  it("reports unreachable when paging is unavailable or throws", async () => {
    const { port } = surface();
    expect(await createJumper({ scrollport: () => port }).page(42)).toBe("unreachable");
    const failing = createJumper({
      scrollport: () => port,
      loadThrough: async () => {
        throw new Error("history unavailable");
      },
      nextFrame: syncFrame().nextFrame,
    });
    expect(await failing.page(42)).toBe("unreachable");
  });

  it("reports unreachable when the content never mounts", async () => {
    const { port } = surface();
    const jumper = createJumper({
      scrollport: () => port,
      loadThrough: async () => undefined,
      nextFrame: syncFrame().nextFrame,
    });
    expect(await jumper.page(42, () => false)).toBe("unreachable");
  });
});

describe("the production defaults", () => {
  it("finds the scrollport from the document alone", async () => {
    const dom = new JSDOM("<!doctype html><body></body>");
    const doc = dom.window.document;
    const port = scrollport(doc);
    const root = doc.createElement("div");
    const flow = doc.createElement("div");
    flow.setAttribute("data-slot", "conversation.chat.flow");
    root.append(flow);
    const target = row(doc, 3);
    root.append(target);
    port.append(root);
    doc.body.append(port);
    Object.defineProperty(target, "scrollIntoView", { value: () => undefined, configurable: true });

    const scope = globalThis as unknown as Record<string, unknown>;
    const previous = scope["document"];
    scope["document"] = doc;
    try {
      const jumper = createJumper({ nextFrame: syncFrame().nextFrame });
      expect((await jumper.jumpRange(rangeIn(doc, target))).status).toBe("landed");
    } finally {
      scope["document"] = previous;
    }
  });

  it("signals reader intent via beforematch without dispatching capture-phase PageDown", async () => {
    const { doc, root, port } = surface();
    Object.defineProperty(port, "scrollHeight", { value: 2000, configurable: true });
    Object.defineProperty(port, "clientHeight", { value: 800, configurable: true });
    const target = row(doc, 5, "turn 5 needle", { top: 1200, height: 40 });
    root.append(target);
    const range = rangeIn(doc, target);
    Object.defineProperty(range, "getClientRects", {
      value: () => [{ top: 1200 - port.scrollTop, bottom: 1240 - port.scrollTop, left: 0, right: 60, width: 60, height: 40 }],
      configurable: true,
    });

    const capturedKeys: string[] = [];
    const intentEvents: string[] = [];
    doc.defaultView!.addEventListener("keydown", event => capturedKeys.push(event.key), true);
    port.addEventListener("beforematch", () => intentEvents.push("beforematch"), true);

    const jumper = createJumper({ scrollport: () => port, nextFrame: syncFrame().nextFrame });
    const outcome = await jumper.jumpRange(range);

    expect(outcome.status).toBe("landed");
    expect(capturedKeys).toEqual([]);
    expect(intentEvents.length).toBeGreaterThan(0);
  });
});
