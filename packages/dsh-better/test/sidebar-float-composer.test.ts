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
  const panel = document.querySelector<HTMLElement>("[data-sidebar-right-panel]")!;
  // Real geometry: the panel is flush with the frame's right edge, so a width
  // it gives up comes off its left side. A capped width therefore has to be
  // applied here, not only asserted on the style sheet.
  let seatRect = new DOMRect(0, 500, 1900, 180);
  let panelWidth = 1000;
  let panelTop = 0;
  let panelHeight = 800;
  visibleRect(seat, () => seatRect);
  visibleRect(panel, () => {
    const cap = Number.parseFloat(panel.style.getPropertyValue("max-width"));
    const width = Number.isFinite(cap) ? Math.min(panelWidth, cap) : panelWidth;
    return new DOMRect(seatRect.right - width, panelTop, width, panelHeight);
  });
  return {
    frame, seat, panel,
    setSeatRect: (rect: DOMRect) => { seatRect = rect; },
    setPanelWidth: (width: number) => { panelWidth = width; },
    setPanelRect: (rect: DOMRect) => { panelWidth = rect.width; panelTop = rect.top; panelHeight = rect.height; },
    /** A width store that behaves like the host's: the write is the new panel width. */
    layout: (widths: number[]) => ({
      setRightbar: (px: number) => { widths.push(px); panelWidth = px; },
    }),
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
  return {
    flush: () => {
      const pending = Array.from(callbacks.values());
      callbacks.clear();
      for (const callback of pending) callback(0);
    },
    resize: () => notifyResize?.(),
  };
}

function install(layout?: { setRightbar?(px: number): void }): void {
  disposers.push(installSidebarFloatComposer(document, layout));
}

afterEach(() => {
  for (const dispose of disposers.splice(0)) dispose();
  document.body.innerHTML = "";
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("floating sidebar composer clearance", () => {
  it("moves the composer clear without changing the transcript column", () => {
    const { seat } = fixture();
    const frames = clock();
    install();
    frames.flush();
    expect(seat.style.paddingRight).toBe("992px");
    expect(document.querySelector<HTMLElement>("[data-conversation-content]")!.getAttribute("style")).toBeNull();
  });

  it("keeps embedded conversations unchanged and moves the primary composer", () => {
    const { seat } = fixture();
    const nested = document.createElement("section");
    nested.setAttribute("data-conversation-content", "");
    nested.innerHTML = "<div data-composer-seat></div>";
    seat.parentElement!.prepend(nested);
    const embeddedSeat = nested.querySelector<HTMLElement>("[data-composer-seat]")!;
    visibleRect(embeddedSeat, () => new DOMRect(100, 400, 800, 180));
    const frames = clock();
    install();
    frames.flush();
    expect(embeddedSeat.style.paddingRight).toBe("");
    expect(seat.style.paddingRight).toBe("992px");
  });

  it("narrows the card through the layout store instead of squeezing the composer", () => {
    const { seat, layout, setPanelWidth } = fixture();
    const frames = clock();
    const widths: number[] = [];
    setPanelWidth(1400);
    install(layout(widths));
    frames.flush();
    // A 1900px column keeps the card's 680px by capping the panel at 1180: the
    // two 16px clearances and the 8px gap are what the column cannot spend.
    expect(widths).toEqual([1180]);
    // The panel's new width and the composer's clearance land in one pass: the
    // write is synchronous, the frame that draws it is not.
    expect(seat.style.paddingRight).toBe("1172px");
    // A card that already fits is never written again.
    frames.resize();
    frames.flush();
    expect(widths).toEqual([1180]);
  });

  it("hands the panel its own width back when the composer no longer shares the row", async () => {
    const { panel, setPanelWidth, layout } = fixture();
    const frames = clock();
    const widths: number[] = [];
    setPanelWidth(1400);
    install(layout(widths));
    frames.flush();
    expect(widths).toEqual([1180]);
    panel.hidden = true;
    await Promise.resolve();
    frames.flush();
    expect(widths).toEqual([1180, 1400]);
  });

  it("keeps the width a reader drags to, rather than handing back an older one", () => {
    const { frame, setPanelWidth, layout } = fixture();
    const frames = clock();
    const widths: number[] = [];
    const handle = document.createElement("div");
    handle.setAttribute("data-side", "rightbar");
    frame.append(handle);
    setPanelWidth(1400);
    install(layout(widths));
    frames.flush();
    expect(widths).toEqual([1180]);
    handle.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    handle.dispatchEvent(new MouseEvent("pointerup", { bubbles: true }));
    expect(widths).toEqual([1180]);
  });

  it("follows a remaining column down to the card's own floor", () => {
    const { seat, setPanelWidth, setSeatRect, layout } = fixture();
    const frames = clock();
    install(layout([]));
    frames.flush();
    setSeatRect(new DOMRect(0, 500, 1900, 180));
    setPanelWidth(50);
    frames.resize();
    frames.flush();
    // 50px of card beside a 1900px column only asks for the gap and clearance.
    expect(seat.style.paddingRight).toBe("42px");
    setPanelWidth(0);
    frames.resize();
    frames.flush();
    expect(seat.style.paddingRight).toBe("");
  });

  it("rechecks clearance when scrolling brings the composer back beside the panel", () => {
    const { seat, setSeatRect } = fixture();
    const frames = clock();
    install();
    frames.flush();
    setSeatRect(new DOMRect(0, 850, 1900, 180));
    document.querySelector("[data-conversation-scroll]")!.dispatchEvent(new Event("scroll"));
    frames.flush();
    expect(seat.style.paddingRight).toBe("");
    setSeatRect(new DOMRect(0, 500, 1900, 180));
    document.querySelector("[data-conversation-scroll]")!.dispatchEvent(new Event("scroll"));
    frames.flush();
    expect(seat.style.paddingRight).toBe("992px");
  });

  it("uses the visible session and restores the previous seat on session change", async () => {
    const { frame, seat, panel } = fixture();
    const frames = clock();
    const retained = document.createElement("div");
    retained.hidden = true;
    const other = document.createElement("div");
    other.setAttribute("data-sidebar-right-panel", "push");
    other.setAttribute("data-sidebar-right-open", "");
    retained.append(other);
    panel.parentElement!.prepend(retained);
    visibleRect(other, () => new DOMRect(400, 0, 500, 800));
    const newContent = document.createElement("div");
    newContent.setAttribute("data-conversation-content", "");
    newContent.hidden = true;
    newContent.innerHTML = "<div data-composer-seat></div>";
    frame.prepend(newContent);
    const newSeat = newContent.querySelector<HTMLElement>("[data-composer-seat]")!;
    visibleRect(newSeat, () => new DOMRect(0, 500, 1900, 180));
    install();
    frames.flush();
    expect(seat.style.paddingRight).toBe("992px");
    expect(newSeat.style.paddingRight).toBe("");
    seat.closest<HTMLElement>("[data-conversation-content]")!.hidden = true;
    panel.hidden = true;
    retained.hidden = false;
    newContent.hidden = false;
    await Promise.resolve();
    frames.flush();
    expect(seat.style.paddingRight).toBe("");
    expect(newSeat.style.paddingRight).toBe("1188px");
  });

  it("restores the host padding on fullscreen, close, and disposal", async () => {
    const { frame, seat, panel } = fixture();
    seat.style.setProperty("padding-right", "12px", "important");
    const frames = clock();
    install();
    frames.flush();
    expect(seat.style.paddingRight).toBe("992px");
    panel.setAttribute("data-sidebar-right-panel", "fullscreen");
    await Promise.resolve();
    frames.flush();
    expect(seat.style.paddingRight).toBe("12px");
    expect(seat.style.getPropertyPriority("padding-right")).toBe("important");
    panel.setAttribute("data-sidebar-right-panel", "push");
    await Promise.resolve();
    frames.flush();
    expect(seat.style.paddingRight).toBe("992px");
    frame.removeAttribute("data-better-floatbar");
    await Promise.resolve();
    frames.flush();
    expect(seat.style.paddingRight).toBe("12px");
    frame.setAttribute("data-better-floatbar", "");
    await Promise.resolve();
    frames.flush();
    expect(seat.style.paddingRight).toBe("992px");
    disposers.pop()!();
    expect(seat.style.paddingRight).toBe("12px");
  });

  it("keeps a composer control in place through the click that dismisses the panel", async () => {
    vi.useFakeTimers();
    const { seat, frame } = fixture();
    const frames = clock();
    const button = document.createElement("button");
    seat.appendChild(button);
    const closeOnPress = () => frame.removeAttribute("data-better-floatbar");
    window.addEventListener("pointerdown", closeOnPress, true);
    disposers.push(() => window.removeEventListener("pointerdown", closeOnPress, true));
    install();
    frames.flush();
    let paddingAtClick = "";
    button.addEventListener("click", () => { paddingAtClick = seat.style.paddingRight; });
    button.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    await Promise.resolve();
    frames.flush();
    expect(seat.style.paddingRight).toBe("992px");
    button.dispatchEvent(new MouseEvent("pointerup", { bubbles: true }));
    window.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 0 }));
    vi.advanceTimersByTime(0);
    frames.flush();
    expect(seat.style.paddingRight).toBe("992px");
    button.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1 }));
    expect(paddingAtClick).toBe("992px");
    vi.advanceTimersByTime(0);
    frames.flush();
    expect(seat.style.paddingRight).toBe("");
  });

  it("does not move a composer control when its press opens the panel", async () => {
    vi.useFakeTimers();
    const { seat, frame } = fixture();
    frame.removeAttribute("data-better-floatbar");
    const frames = clock();
    const button = document.createElement("button");
    seat.appendChild(button);
    const openOnPress = () => frame.setAttribute("data-better-floatbar", "");
    window.addEventListener("pointerdown", openOnPress, true);
    disposers.push(() => window.removeEventListener("pointerdown", openOnPress, true));
    install();
    frames.flush();
    button.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    await Promise.resolve();
    frames.flush();
    expect(seat.style.paddingRight).toBe("");
    button.dispatchEvent(new MouseEvent("pointerup", { bubbles: true }));
    button.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1 }));
    vi.advanceTimersByTime(0);
    frames.flush();
    expect(seat.style.paddingRight).toBe("992px");
  });

  it("recovers after pointerup without a click", async () => {
    vi.useFakeTimers();
    const { seat, frame } = fixture();
    const frames = clock();
    install();
    frames.flush();
    seat.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    frame.removeAttribute("data-better-floatbar");
    await Promise.resolve();
    frames.flush();
    seat.dispatchEvent(new MouseEvent("pointerup", { bubbles: true }));
    vi.advanceTimersByTime(749);
    frames.flush();
    expect(seat.style.paddingRight).toBe("992px");
    vi.advanceTimersByTime(1);
    frames.flush();
    expect(seat.style.paddingRight).toBe("");
  });

  it("releases a cancelled pointer and continues to follow resize-handle drags", async () => {
    vi.useFakeTimers();
    const { frame, seat, setPanelWidth, layout } = fixture();
    const frames = clock();
    const handle = document.createElement("div");
    handle.setAttribute("data-side", "right");
    frame.append(handle);
    install(layout([]));
    frames.flush();
    handle.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    setPanelWidth(1400);
    frames.resize();
    frames.flush();
    expect(seat.style.paddingRight).toBe("1172px");
    seat.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    frame.removeAttribute("data-better-floatbar");
    await Promise.resolve();
    frames.flush();
    expect(seat.style.paddingRight).toBe("1172px");
    seat.dispatchEvent(new MouseEvent("pointercancel", { bubbles: true }));
    vi.advanceTimersByTime(0);
    frames.flush();
    expect(seat.style.paddingRight).toBe("");
  });
});
