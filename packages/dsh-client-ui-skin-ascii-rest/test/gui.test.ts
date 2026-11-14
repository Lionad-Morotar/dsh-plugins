/**
 * The tuning panel's contract with its caller.
 *
 * The panel is built by `createGui` inside a host element the caller supplies,
 * and the close control added here is the only way out: lil-gui's own title
 * toggles between expanded and collapsed, so without this a reader who opens the
 * panel has no way to dismiss it. That is what these tests pin.
 */
import { JSDOM } from "jsdom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { SceneEntry, SceneModule } from "ascii-rest-scenes";
import { createGui } from "../src/client/gui.ts";
import { SKIN_CSS } from "../src/client/styles.ts";

const scene: SceneEntry = {
  id: "salt-flat",
  name: "salt flat",
  note: "the vercel triangle over a mirror of salt",
  cols: 200,
  rows: 100,
  cell: 1,
  fps: 15,
  ground: "#000000",
  palette: ["#ffffff", "#000000"],
  still: 0,
};

const module: SceneModule = {
  meta: {
    name: "salt flat",
    cols: 200,
    rows: 100,
    fps: 15,
    options: { grain: 0.55, mirror: true },
  },
  default: () => () => "",
};

let dom: JSDOM;

beforeEach(() => {
  dom = new JSDOM("<!doctype html><html><body></body></html>", { url: "http://127.0.0.1/" });
  // lil-gui asks matchMedia whether to enable its touch layer.
  dom.window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    onchange: null,
    dispatchEvent: () => false,
  })) as unknown as typeof matchMedia;
  vi.stubGlobal("document", dom.window.document);
  vi.stubGlobal("window", dom.window);
});

function build() {
  const onClose = vi.fn();
  const host = dom.window.document.createElement("div");
  dom.window.document.body.append(host);
  const handle = createGui(host, {
    catalog: [scene],
    scene,
    settings: {
      scene: "salt-flat",
      options: { lightMode: "ink", fit: "cover", anchor: "center", zoom: 1 },
      appearance: {
        opacity: 1,
        surface: 1,
        blur: 0,
        veil: 0.12,
        scrim: 0,
        scrimAngle: 180,
        still: false,
        fps: 15,
    resolution: 1,
        pauseOnBlur: true,
      },
      regions: { sidebar: 1, main: 1, rightbar: 1, bottom: 1 },
      piece: {},
      splash: true,
      splashOnNewChat: false,
      newChatSplashMs: 600,
    },
    module,
    callbacks: {
      onPiece: () => {},
      onAppearance: () => {},
      onRegions: () => {},
      onPlacement: () => {},
      onScene: () => {},
      onSave: () => {},
      onClose,
    },
    closeLabel: "关闭调参面板",
  });
  return { handle, host, onClose };
}

describe("the tuning panel", () => {
  it("offers a labelled close control that dismisses the panel", () => {
    const { host, onClose } = build();
    const close = host.querySelector<HTMLButtonElement>("button.ascii-rest-gui__close");
    expect(close).not.toBeNull();
    expect(close?.getAttribute("aria-label")).toBe("关闭调参面板");

    close?.click();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("offers the light-theme treatment as one named control", () => {
    const { host } = build();
    const names = [...host.querySelectorAll(".lil-controller .lil-name")].map((el) => el.textContent ?? "");
    expect(names).toContain("亮色主题");
  });

  /**
   * The panel is painted by the skin, folders included.
   *
   * lil-gui declares its own dark palette on the lil-gui class, and that class
   * is on the root *and* on every folder. A palette bound to the root alone is
   * therefore replaced by those defaults for every control nested in a folder,
   * which is nearly all of them: the light theme then paints lil-gui's
   * near-white labels on its own paper surface.
   *
   * jsdom does not resolve the cascade, so what is pinned here is the selector
   * match that decides it: every element lil-gui paints must match a skin rule
   * that sets the palette, or it falls back to lil-gui's defaults.
   */
  it("binds the palette to every lil-gui element, folders included", () => {
    const { host } = build();
    host.setAttribute("data-ascii-rest-gui", "");

    const withoutComments = SKIN_CSS.replace(/\/\*[\s\S]*?\*\//g, "");
    const paletteSelectors = [...withoutComments.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
      .filter((match) => match[2]?.includes("--text-color") ?? false)
      .map((match) => match[1]?.trim() ?? "");

    expect(paletteSelectors.length).toBeGreaterThan(0);
    const painted = host.querySelectorAll<HTMLElement>(".lil-gui");
    // The root plus the folders nested in it: a single element would prove nothing.
    expect(painted.length).toBeGreaterThan(1);
    for (const element of painted) {
      expect(
        paletteSelectors.some((selector) => element.matches(selector)),
        `${element.className} escapes the skin's palette`,
      ).toBe(true);
    }
  });

  it("closes on Escape", () => {
    const { onClose } = build();
    dom.window.document.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "Escape" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("stops listening for Escape once destroyed", () => {
    const { handle, onClose } = build();
    handle.destroy();
    dom.window.document.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "Escape" }));
    expect(onClose).not.toHaveBeenCalled();
  });

  /**
   * Closing removes the panel, and the control that had focus goes with it; the
   * browser then parks focus on body and the next Tab starts from the top of the
   * page. Focus goes back to whatever opened the panel instead.
   */
  it("returns focus to the opener when the close control removes the panel", () => {
    const doc = dom.window.document;
    const opener = doc.createElement("button");
    doc.body.append(opener);
    opener.focus();
    const { handle, host, onClose } = build();
    onClose.mockImplementation(() => {
      handle.destroy();
      host.remove();
    });
    const close = host.querySelector<HTMLButtonElement>("button.ascii-rest-gui__close");
    close?.focus();
    expect(doc.activeElement).toBe(close);

    close?.click();
    expect(doc.activeElement).toBe(opener);
  });

  it("returns focus to the opener when Escape closes the panel from inside it", () => {
    const doc = dom.window.document;
    const opener = doc.createElement("button");
    doc.body.append(opener);
    opener.focus();
    const { handle, host, onClose } = build();
    onClose.mockImplementation(() => {
      handle.destroy();
      host.remove();
    });
    host.querySelector<HTMLElement>("input, select, button")?.focus();

    doc.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "Escape" }));
    expect(doc.activeElement).toBe(opener);
  });

  it("leaves focus alone when the reader had already moved it out of the panel", () => {
    const doc = dom.window.document;
    const opener = doc.createElement("button");
    const elsewhere = doc.createElement("input");
    doc.body.append(opener, elsewhere);
    opener.focus();
    const { handle } = build();
    elsewhere.focus();

    handle.destroy();
    expect(doc.activeElement).toBe(elsewhere);
  });
});
