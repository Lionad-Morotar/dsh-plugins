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

import { FLOAT_DISMISS_STORAGE_KEY, FLOAT_SURFACE_SELECTOR } from "../src/client/float-dismiss.ts";
import type { SidebarFloatInputEvent } from "../src/client/sidebar-float-runtime.ts";
import { SIDEBAR_FLOAT_STORAGE_KEY, type SidebarFloatStorage } from "../src/client/sidebar-float.ts";
import {
  installSidebarFloat,
  type SidebarFloatDocumentFace,
  type SidebarFloatLayoutFace,
} from "../src/client/sidebar-float-runtime.ts";

/** Storage holding the float document, plus an optional dismissal document. */
function storageWith(float: boolean, dismiss?: boolean): SidebarFloatStorage {
  const entries = new Map<string, string>([[SIDEBAR_FLOAT_STORAGE_KEY, JSON.stringify({ float })]]);
  if (dismiss !== undefined) entries.set(FLOAT_DISMISS_STORAGE_KEY, JSON.stringify({ dismissOnOutsideClick: dismiss }));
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
  const listeners: { type: string; listener: (event: SidebarFloatInputEvent) => void }[] = [];
  const controls: { clicked: number } = { clicked: 0 };
  const doc: SidebarFloatDocumentFace = {
    querySelector: (selector) => {
      if (selector === "[data-rightbar-col]") return { parentElement: frame };
      if (selector === "[data-sidebar-right-panel][data-sidebar-right-open]") return openPanel;
      if (selector === "[data-sidebar-right-toggle]") {
        return {
          click: () => {
            controls.clicked += 1;
          },
        };
      }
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
    addEventListener: (type, listener) => {
      listeners.push({ type, listener });
    },
    removeEventListener: (type, listener) => {
      const index = listeners.findIndex(entry => entry.type === type && entry.listener === listener);
      if (index >= 0) listeners.splice(index, 1);
    },
  };
  /** Press somewhere: the runtime's one document listener decides. */
  const press = (selectorHit: string | null): void => {
    const element = { closest: (value: string) => (selectorHit === value ? {} : null) } as unknown as EventTarget;
    for (const entry of [...listeners]) if (entry.type === "pointerdown") entry.listener({ target: element });
  };
  /** Type Escape at the document: the runtime's one key listener decides. */
  const escape = (init: { defaultPrevented?: boolean; isComposing?: boolean } = {}): void => {
    const element = { closest: () => null } as unknown as EventTarget;
    let handled = false;
    for (const entry of [...listeners]) {
      if (entry.type !== "keydown") continue;
      entry.listener({
        target: element,
        key: "Escape",
        ...init,
        preventDefault: () => {
          handled = true;
        },
        stopPropagation: () => {},
      });
    }
    pressed = handled;
  };
  let pressed = false;
  const prevented = (): boolean => pressed;
  return { doc, frame, styles, press, escape, prevented, controls, listeners };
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

describe("sidebar float outside click", () => {
  it("collapses the panel when the press lands outside every float", () => {
    const layout = fakeLayout();
    const { doc, press, controls } = fakeDocument({ getAttribute: () => "push" });
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });

    press(null);
    expect(controls.clicked).toBe(1);
  });

  it("keeps the panel alive for a press inside a float or on the opener", () => {
    const layout = fakeLayout();
    const { doc, press, controls } = fakeDocument({ getAttribute: () => "push" });
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });

    press(FLOAT_SURFACE_SELECTOR);
    press("[data-sidebar-right-expand]");
    expect(controls.clicked).toBe(0);
  });

  it("does nothing while the panel is docked", () => {
    const layout = fakeLayout();
    const { doc, press, controls } = fakeDocument({ getAttribute: () => "push" });
    installSidebarFloat({ layout, document: doc, storage: storageWith(false) });

    press(null);
    expect(controls.clicked).toBe(0);
  });

  it("does nothing when the reader turned the rule off", () => {
    const layout = fakeLayout();
    const { doc, press, controls } = fakeDocument({ getAttribute: () => "push" });
    installSidebarFloat({ layout, document: doc, storage: storageWith(true, false) });

    press(null);
    expect(controls.clicked).toBe(0);
  });

  it("does nothing while the panel is closed", () => {
    const layout = fakeLayout();
    const { doc, press, controls } = fakeDocument(null);
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });

    press(null);
    expect(controls.clicked).toBe(0);
  });

  it("stops listening after the disposer runs", () => {
    const layout = fakeLayout();
    const { doc, press, controls, listeners } = fakeDocument({ getAttribute: () => "push" });
    const remove = installSidebarFloat({ layout, document: doc, storage: storageWith(true) });
    expect(listeners.filter(entry => entry.type === "pointerdown")).toHaveLength(1);
    remove();
    expect(listeners).toHaveLength(0);
    press(null);
    expect(controls.clicked).toBe(0);
  });

  it("closes the visible session when a hidden expanded panel sorts first", () => {
    const layout = fakeLayout();
    const frame = fakeFrame();
    const hidden = {
      hidden: true,
      parentElement: frame,
      querySelector: () => ({ clicked: 0, click: () => undefined }),
    };
    const visible = {
      parentElement: frame,
      querySelector: () => ({ click: () => { visible.clicked += 1; } }),
      clicked: 0,
    };
    const listeners: { type: string; listener: (event: SidebarFloatInputEvent) => void }[] = [];
    const doc: SidebarFloatDocumentFace = {
      querySelector: (selector) => {
        if (selector === "[data-rightbar-col]") return { parentElement: frame };
        if (selector === "[data-sidebar-right-panel][data-sidebar-right-open]") return hidden;
        return null;
      },
      querySelectorAll: (selector) => selector === "[data-sidebar-right-panel][data-sidebar-right-open]" ? [hidden, visible] : [],
      addEventListener: (type, listener) => listeners.push({ type, listener }),
      removeEventListener: () => undefined,
    };
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });
    const outside = { closest: () => null } as unknown as EventTarget;
    listeners.find(entry => entry.type === "pointerdown")?.listener({ target: outside });
    expect(visible.clicked).toBe(1);
  });

  it("closes the open session's panel when another session's toggle is mounted first", () => {
    const layout = fakeLayout();
    const frame = fakeFrame();
    const stale = { clicked: 0, click: () => { stale.clicked += 1; } };
    const active = { clicked: 0, click: () => { active.clicked += 1; } };
    const panel = {
      getAttribute: (name: string) => name === "data-sidebar-right-session" ? "session-active" : "push",
      parentElement: frame,
      querySelector: (selector: string) => selector === "[data-sidebar-right-toggle]" ? active : null,
    };
    const listeners: { type: string; listener: (event: SidebarFloatInputEvent) => void }[] = [];
    const doc: SidebarFloatDocumentFace = {
      querySelector: (selector) => {
        if (selector === "[data-rightbar-col]") return { parentElement: frame };
        if (selector === "[data-sidebar-right-panel][data-sidebar-right-open]") return panel;
        if (selector === "[data-sidebar-right-toggle]") return stale;
        return null;
      },
      addEventListener: (type, listener) => listeners.push({ type, listener }),
      removeEventListener: () => undefined,
    };
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });
    const outside = { closest: () => null } as unknown as EventTarget;
    listeners.find(entry => entry.type === "pointerdown")?.listener({ target: outside });
    expect(active.clicked).toBe(1);
    expect(stale.clicked).toBe(0);
  });
});

describe("sidebar float escape", () => {
  it("collapses the panel on Escape while it floats", () => {
    const layout = fakeLayout();
    const { doc, escape, prevented, controls } = fakeDocument({ getAttribute: () => "push" });
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });

    escape();
    expect(controls.clicked).toBe(1);
    expect(prevented()).toBe(true);
  });

  it("ignores the panel itself when it also has dialog semantics", () => {
    const layout = fakeLayout();
    const { doc, escape, prevented, controls } = fakeDocument({ getAttribute: () => "push" });
    const panel = doc.querySelector("[data-sidebar-right-panel][data-sidebar-right-open]");
    const query = doc.querySelector.bind(doc);
    doc.querySelector = (selector) => selector.includes('[role="dialog"]') ? panel : query(selector);
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });

    escape();
    expect(controls.clicked).toBe(1);
    expect(prevented()).toBe(true);
  });

  it("leaves Escape alone for a composing reader, a handled event or a docked panel", () => {
    const layout = fakeLayout();
    const { doc, escape, prevented, controls } = fakeDocument({ getAttribute: () => "push" });
    installSidebarFloat({ layout, document: doc, storage: storageWith(true) });

    escape({ isComposing: true });
    escape({ defaultPrevented: true });
    expect(controls.clicked).toBe(0);
    expect(prevented()).toBe(false);
  });

  it("does nothing while the panel is docked", () => {
    const layout = fakeLayout();
    const { doc, escape, controls } = fakeDocument({ getAttribute: () => "push" });
    installSidebarFloat({ layout, document: doc, storage: storageWith(false) });

    escape();
    expect(controls.clicked).toBe(0);
  });

  it("stops listening after the disposer runs", () => {
    const layout = fakeLayout();
    const { doc, escape, controls, listeners } = fakeDocument({ getAttribute: () => "push" });
    const remove = installSidebarFloat({ layout, document: doc, storage: storageWith(true) });
    remove();
    expect(listeners).toHaveLength(0);
    escape();
    expect(controls.clicked).toBe(0);
  });
});
