/**
 * The floating presentation's wiring.
 *
 * The wrapper is the only place the host's `track` flag is changed, so these
 * cases pin the three promises that matter: a floating open reports no column
 * and still reports fullscreen, a non-floating open reaches the frame exactly as
 * the panel asked, and the card chrome exists only while the panel is on screen.
 * The mark and the sheet are faked at the DOM level because that is the whole
 * contract with the host's layout.
 */
import { describe, expect, it, vi } from "vitest";

import { SIDEBAR_FLOAT_STORAGE_KEY, type SidebarFloatStorage } from "../src/client/sidebar-float.ts";
import {
  installSidebarFloat,
  type SidebarFloatDocumentFace,
  type SidebarFloatLayoutFace,
} from "../src/client/sidebar-float-runtime.ts";

/** Storage holding one document. */
function storageWith(float: boolean): SidebarFloatStorage {
  const entries = new Map([[SIDEBAR_FLOAT_STORAGE_KEY, JSON.stringify({ float })]]);
  return {
    getItem: (key) => entries.get(key) ?? null,
    setItem: (key, value) => {
      entries.set(key, value);
    },
  };
}

/** A frame with the two attribute calls the installer makes. */
function fakeFrame(): { attributes: Map<string, string>; setAttribute: (n: string, v: string) => void; removeAttribute: (n: string) => void; getAttribute: (n: string) => string | null } {
  const attributes = new Map<string, string>();
  return {
    attributes,
    setAttribute: (name, value) => {
      attributes.set(name, value);
    },
    removeAttribute: (name) => {
      attributes.delete(name);
    },
    getAttribute: (name) => attributes.get(name) ?? null,
  };
}

/**
 * The document surface.
 * @param openPanel - what the open-panel probe answers; null means the panel is closed.
 */
function fakeDocument(openPanel: { getAttribute(name: string): string | null } | null = null) {
  const frame = fakeFrame();
  const styles: { id: string; textContent: string | null }[] = [];
  const doc: SidebarFloatDocumentFace = {
    querySelector: (selector) => {
      if (selector === "[data-rightbar-col]") return { parentElement: frame };
      if (selector === "[data-sidebar-right-panel][data-sidebar-right-open]") return openPanel;
      return null;
    },
    createElement: () => {
      const style = { id: "", textContent: "" };
      styles.push(style);
      return style;
    },
    head: {
      appendChild: () => undefined,
    },
    getElementById: (id) => styles.find((style) => style.id === id) ?? null,
  };
  return { doc, frame, styles };
}

/** A layout service whose two actions are spies. */
function fakeLayout(): SidebarFloatLayoutFace & { open: ReturnType<typeof vi.fn>; close: ReturnType<typeof vi.fn> } {
  const open = vi.fn();
  const close = vi.fn();
  return {
    open,
    close,
    openRightbar: (track: boolean, fullscreen: boolean) => {
      open(track, fullscreen);
    },
    closeRightbar: () => {
      close();
    },
  };
}

describe("sidebar float runtime", () => {
  it("reports no track for a floating open and keeps the fullscreen flag", () => {
    const layout = fakeLayout();
    const { doc, frame } = fakeDocument();
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });

    layout.openRightbar(true, false);
    expect(layout.open).toHaveBeenLastCalledWith(false, false);
    expect(frame.attributes.has("data-better-floatbar")).toBe(true);

    layout.openRightbar(true, true);
    expect(layout.open).toHaveBeenLastCalledWith(false, true);
  });

  it("passes the host's own decision through when floating is off", () => {
    const layout = fakeLayout();
    const { doc, frame } = fakeDocument();
    installSidebarFloat({ layout, document: doc, storage: storageWith(false) });

    layout.openRightbar(true, false);
    expect(layout.open).toHaveBeenLastCalledWith(true, false);
    expect(frame.attributes.has("data-better-floatbar")).toBe(false);
  });

  it("drops the mark on close and restores the host's actions on dispose", () => {
    const layout = fakeLayout();
    const { doc, frame } = fakeDocument();
    const originalOpen = layout.openRightbar;
    const remove = installSidebarFloat({ layout, document: doc, storage: storageWith(true) });
    expect(layout.openRightbar).not.toBe(originalOpen);

    layout.openRightbar(true, false);
    layout.closeRightbar();
    expect(layout.close).toHaveBeenCalledTimes(1);
    expect(frame.attributes.has("data-better-floatbar")).toBe(false);

    layout.openRightbar(true, false);
    remove();
    expect(frame.attributes.has("data-better-floatbar")).toBe(false);
    expect(layout.openRightbar).toBe(originalOpen);
  });

  it("wraps only once per layout instance", () => {
    const layout = fakeLayout();
    const { doc } = fakeDocument();
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });
    const first = layout.openRightbar;
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });
    expect(layout.openRightbar).toBe(first);
  });

  it("reports the floating presentation for a panel that was already open at install", () => {
    const layout = fakeLayout();
    const { doc, frame } = fakeDocument({ getAttribute: () => "push" });
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });

    expect(layout.open).toHaveBeenCalledWith(false, false);
    expect(frame.attributes.has("data-better-floatbar")).toBe(true);
  });

  it("installs the sheet once for repeated opens", () => {
    const layout = fakeLayout();
    const { doc, styles } = fakeDocument();
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });

    layout.openRightbar(true, false);
    layout.closeRightbar();
    layout.openRightbar(true, false);
    expect(styles).toHaveLength(1);
    expect(styles[0]?.id).toBe("dsh-better-sidebar-float");
    expect(styles[0]?.textContent).toContain("data-better-floatbar");
  });
});
