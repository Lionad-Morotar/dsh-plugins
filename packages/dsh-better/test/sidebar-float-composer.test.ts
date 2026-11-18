// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";

import { installSidebarFloatComposer } from "../src/client/sidebar-float-composer.ts";

/** jsdom has no layout: these are explicit geometry inputs, not browser measurements. */
function visibleRect(element: Element, rect: () => DOMRect): void {
  vi.spyOn(element, "getBoundingClientRect").mockImplementation(rect);
  vi.spyOn(element, "getClientRects").mockImplementation(() => [rect()] as unknown as DOMRectList);
}

const disposers: Array<() => void> = [];

function fixture() {
  document.body.innerHTML = `
    <main data-better-floatbar>
      <div data-conversation-content>
        <div data-conversation-scroll>
          <div data-composer-seat><div data-composer-card></div></div>
        </div>
      </div>
      <div data-rightbar-col>
        <div data-sidebar-right-panel="push" data-sidebar-right-open></div>
      </div>
    </main>`;
  const frame = document.querySelector<HTMLElement>("[data-better-floatbar]")!;
  const seat = document.querySelector<HTMLElement>("[data-composer-seat]")!;
  const card = document.querySelector<HTMLElement>("[data-composer-card]")!;
  const panel = document.querySelector<HTMLElement>("[data-sidebar-right-panel]")!;
  // 1200x900 window: the composer stack ends at 900, its seat starts at 700,
  // and the card is the wide part of it.
  let seatRect = new DOMRect(200, 700, 900, 200);
  let cardRect = new DOMRect(260, 760, 780, 140);
  let panelWidth = 400;
  visibleRect(seat, () => seatRect);
  visibleRect(card, () => cardRect);
  visibleRect(panel, () => {
    const r = seatRect;
    return new DOMRect(r.right - panelWidth + 40, 0, panelWidth, 900);
  });
  return {
    frame, seat, card, panel,
    /** The host caps the card well under the column width and centres it. */
    setSeatRect: (rect: DOMRect) => {
      seatRect = rect;
      const width = Math.min(712, rect.width - 120);
      cardRect = new DOMRect(rect.left + (rect.width - width) / 2, rect.top + 60, width, rect.height - 60);
    },
    setPanelWidth: (width: number) => { panelWidth = width; },
  };
}

/** Drive rendering and resize notifications separately from the supplied geometry. */
function clock() {
  let nextId = 0;
  const callbacks = new Map<number, FrameRequestCallback>();
  vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => {
    callbacks.set(++nextId, callback);
    return nextId;
  });
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation(id => { callbacks.delete(id); });
  let notifyResize: (() => void) | undefined;
  vi.stubGlobal("ResizeObserver", class {
    constructor(callback: ResizeObserverCallback) {
      notifyResize = () => callback([], this as unknown as ResizeObserver);
    }
    observe() {}
    disconnect() {}
  });
  Object.defineProperty(window, "innerHeight", { value: 900, configurable: true, writable: true });
  return {
    flush: () => {
      const pending = Array.from(callbacks.values());
      callbacks.clear();
      for (const callback of pending) callback(0);
    },
    resize: () => notifyResize?.(),
  };
}

afterEach(() => {
  for (const dispose of disposers.splice(0)) dispose();
  document.body.innerHTML = "";
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("floating panel clearance", () => {
  it("ends the card above the composer block instead of narrowing either of them", () => {
    const { panel, seat } = fixture();
    const frames = clock();
    disposers.push(installSidebarFloatComposer(document));
    frames.flush();
    // The seat is the topmost box of the bottom stack, so the card ends 8px
    // above 700, not above the input card's own top at 760.
    expect(panel.style.getPropertyValue("--dsh-better-float-clear")).toBe("208px");
    expect(seat.getAttribute("style")).toBeNull();
    expect(panel.style.width).toBe("");
  });

  it("leaves the height alone when the card sits clear of the composer", () => {
    const { panel, setPanelWidth, setSeatRect } = fixture();
    const frames = clock();
    // A 1300px column centres the 712px card at 494..1206, so a 200px panel at
    // the far right never crosses it.
    setSeatRect(new DOMRect(200, 700, 1300, 200));
    setPanelWidth(200);
    disposers.push(installSidebarFloatComposer(document));
    frames.flush();
    expect(panel.style.getPropertyValue("--dsh-better-float-clear")).toBe("");
  });

  it("follows the composer growing under the card", () => {
    const { panel, setSeatRect } = fixture();
    const frames = clock();
    disposers.push(installSidebarFloatComposer(document));
    frames.flush();
    setSeatRect(new DOMRect(200, 620, 900, 280));
    frames.resize();
    frames.flush();
    expect(panel.style.getPropertyValue("--dsh-better-float-clear")).toBe("288px");
  });

  it("keeps the card clear of the terminal dock when both are open", () => {
    const { panel } = fixture();
    const frames = clock();
    const dock = document.createElement("div");
    dock.setAttribute("data-dock-visible", "true");
    visibleRect(dock, () => new DOMRect(300, 520, 800, 240));
    document.body.append(dock);
    disposers.push(installSidebarFloatComposer(document));
    frames.flush();
    expect(panel.style.getPropertyValue("--dsh-better-float-clear")).toBe("388px");
  });

  it("gives the rows back on fullscreen, close, and disposal", async () => {
    const { frame, panel } = fixture();
    const frames = clock();
    disposers.push(installSidebarFloatComposer(document));
    frames.flush();
    expect(panel.style.getPropertyValue("--dsh-better-float-clear")).toBe("208px");
    panel.setAttribute("data-sidebar-right-panel", "fullscreen");
    await Promise.resolve();
    frames.flush();
    expect(panel.style.getPropertyValue("--dsh-better-float-clear")).toBe("");
    panel.setAttribute("data-sidebar-right-panel", "push");
    await Promise.resolve();
    frames.flush();
    expect(panel.style.getPropertyValue("--dsh-better-float-clear")).toBe("208px");
    frame.removeAttribute("data-better-floatbar");
    await Promise.resolve();
    frames.flush();
    expect(panel.style.getPropertyValue("--dsh-better-float-clear")).toBe("");
  });

  it("uses the visible session and keeps a hidden panel untouched", async () => {
    const { panel, seat } = fixture();
    const frames = clock();
    const retained = document.createElement("div");
    retained.hidden = true;
    const other = document.createElement("div");
    other.setAttribute("data-sidebar-right-panel", "push");
    other.setAttribute("data-sidebar-right-open", "");
    retained.append(other);
    panel.parentElement!.prepend(retained);
    visibleRect(other, () => new DOMRect(600, 0, 600, 900));
    const newContent = document.createElement("div");
    newContent.setAttribute("data-conversation-content", "");
    newContent.hidden = true;
    newContent.innerHTML = "<div data-composer-seat><div data-composer-card></div></div>";
    document.querySelector<HTMLElement>("[data-better-floatbar]")!.prepend(newContent);
    const newSeat = newContent.querySelector<HTMLElement>("[data-composer-seat]")!;
    const newCard = newContent.querySelector<HTMLElement>("[data-composer-card]")!;
    visibleRect(newSeat, () => new DOMRect(200, 640, 900, 260));
    visibleRect(newCard, () => new DOMRect(260, 700, 780, 200));
    disposers.push(installSidebarFloatComposer(document));
    frames.flush();
    expect(panel.style.getPropertyValue("--dsh-better-float-clear")).toBe("208px");
    expect(other.style.getPropertyValue("--dsh-better-float-clear")).toBe("");
    seat.closest<HTMLElement>("[data-conversation-content]")!.hidden = true;
    panel.hidden = true;
    retained.hidden = false;
    newContent.hidden = false;
    await Promise.resolve();
    frames.flush();
    expect(panel.style.getPropertyValue("--dsh-better-float-clear")).toBe("");
    expect(other.style.getPropertyValue("--dsh-better-float-clear")).toBe("268px");
  });
});
