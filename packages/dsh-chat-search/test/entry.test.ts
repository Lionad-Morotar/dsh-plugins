/**
 * The client entry: what it registers, and what it leaves behind.
 *
 * The registration payload is the contract the host reads, so it is asserted
 * field by field against the shapes in `@deepseek-ai/dsh-client-shortcuts`. The
 * teardown case matters just as much: a plugin that leaves a panel node, a style
 * tag or a highlight registration behind keeps acting after the user disabled
 * it, and nothing in the UI explains why.
 */
import { createRequire } from "node:module";

import { describe, expect, it, vi } from "vitest";

import {
  COMMAND_ID,
  TRIGGER_ID,
  TRIGGER_ORDER,
  TRIGGER_SLOT,
  apply,
  commandSpec,
  registerCommand,
  triggerButton,
} from "../src/client/entry.ts";
import { HIGHLIGHT_ACTIVE, HIGHLIGHT_ALL } from "../src/client/highlight.ts";
import { STYLE_ATTR, STYLE_TAG } from "../src/client/styles.ts";

/** jsdom, loaded through `require` because the package ships no declarations. */
interface JsdomInstance {
  readonly window: { readonly document: Document };
}

type JsdomConstructor = new (html: string) => JsdomInstance;

const { JSDOM } = createRequire(import.meta.url)("jsdom") as { JSDOM: JsdomConstructor };

/** The six profiles the host can carry. */
const PROFILES = [
  "desktop:macos",
  "desktop:windows",
  "desktop:linux",
  "web:macos",
  "web:windows",
  "web:linux",
] as const;

/** Run a body with `globalThis.document` pointing at one jsdom window. */
function withDocument<T>(run: (doc: Document) => T): T {
  const dom = new JSDOM("<!doctype html><body></body>");
  const scope = globalThis as unknown as Record<string, unknown>;
  const previous = scope["document"];
  scope["document"] = dom.window.document;
  try {
    return run(dom.window.document);
  } finally {
    scope["document"] = previous;
  }
}

/** A shortcut registry that records what was registered and what was released. */
function shortcutRegistry(): {
  register: ReturnType<typeof vi.fn>;
  specs: unknown[];
  released: number;
} {
  const state = { specs: [] as unknown[], released: 0 };
  const register = vi.fn((spec: unknown) => {
    state.specs.push(spec);
    return () => {
      state.released += 1;
    };
  });
  return {
    register,
    get specs() {
      return state.specs;
    },
    get released() {
      return state.released;
    },
  };
}

/** A slot registry that records the contribution. */
function slotRegistry(): {
  inject: ReturnType<typeof vi.fn>;
  register: ReturnType<typeof vi.fn>;
  contributions: Array<{ name: string; id: string; order?: number }>;
} {
  const contributions: Array<{ name: string; id: string; order?: number }> = [];
  const register = vi.fn((options: { name: string; id: string; order?: number }) => {
    contributions.push(options);
    return () => undefined;
  });
  const inject = vi.fn((_name: string, contribute: () => () => void) => {
    contribute();
  });
  return { inject, register, contributions };
}

describe("the shortcut command", () => {
  it("binds primary+F on all six profiles", () => {
    // The host leaves plain primary+F unbound, so this chord is free on every
    // surface; a profile left out would silently have no shortcut there.
    const spec = commandSpec(() => undefined, () => "Search");
    for (const profile of PROFILES) {
      expect(spec.defaults[profile]).toEqual({ code: "KeyF", modifiers: ["primary"] });
    }
    expect(Object.keys(spec.defaults).sort()).toEqual([...PROFILES].sort());
  });

  it("declares the page region and no modal allowance", () => {
    const spec = commandSpec(() => undefined, () => "Search");
    expect(spec.regions).toEqual(["page"]);
    expect(spec.modals).toEqual([]);
  });

  it("uses the namespaced id and a callable label", () => {
    const spec = commandSpec(() => undefined, () => "Search this conversation");
    expect(spec.id).toBe(COMMAND_ID);
    expect(spec.id).toBe("chat-search.open");
    // The host reads the label on every catalog refresh, so it is a function.
    expect(typeof spec.label).toBe("function");
    expect(spec.label()).toBe("Search this conversation");
  });

  it("passes the chord through when a modal owns the keyboard", () => {
    const spec = commandSpec(() => undefined, () => "Search");
    expect(spec.resolve({ modal: "settings" })).toEqual({ status: "pass" });
  });

  it("handles the chord when no modal is up, and the action is callable", () => {
    const open = vi.fn();
    const spec = commandSpec(open, () => "Search");
    const resolution = spec.resolve({ modal: null });
    expect(resolution.status).toBe("handled");
    if (resolution.status !== "handled") return;
    resolution.run();
    expect(open).toHaveBeenCalledTimes(1);
  });

  it("survives a host that rejects the registration", () => {
    // A host that already binds the chord must not take the header button down
    // with it, so a rejection degrades to a no-op disposer.
    const shortcuts = {
      register: () => {
        throw new Error("reserved combination");
      },
    };
    expect(() => registerCommand(shortcuts, () => undefined, () => "Search")).not.toThrow();
    expect(registerCommand(shortcuts, () => undefined, () => "Search")()).toBeUndefined();
  });

  it("degrades to a no-op when the host has no shortcut service", () => {
    expect(registerCommand(undefined, () => undefined, () => "Search")()).toBeUndefined();
  });
});

describe("the trigger button", () => {
  it("opens the panel when clicked", () => {
    withDocument(doc => {
      const open = vi.fn();
      const button = triggerButton(doc, open);
      expect(button.getAttribute("data-chat-search-trigger")).toBe("");
      button.click();
      expect(open).toHaveBeenCalledTimes(1);
    });
  });
});

describe("mounting", () => {
  it("registers the shortcut and the header contribution", () => {
    withDocument(() => {
      const shortcuts = shortcutRegistry();
      const slots = slotRegistry();
      const effects: Array<() => void> = [];
      apply({
        shortcuts: shortcuts as unknown as Parameters<typeof apply>[0]["shortcuts"],
        slots: slots as unknown as Parameters<typeof apply>[0]["slots"],
        effect: setup => {
          const disposer = setup();
          if (typeof disposer === "function") effects.push(disposer);
        },
      });

      expect(shortcuts.register).toHaveBeenCalledTimes(1);
      expect(slots.inject).toHaveBeenCalledWith(TRIGGER_SLOT, expect.any(Function));
      expect(slots.contributions).toEqual([
        { name: TRIGGER_SLOT, id: TRIGGER_ID, order: TRIGGER_ORDER },
      ]);
      expect(TRIGGER_SLOT).toBe("conversation.session.header.utilities");
      expect(TRIGGER_ID).toBe("chat-search");
      expect(TRIGGER_ORDER).toBe(80);
    });
  });

  it("mounts without either service", () => {
    // A composition with neither still has to load: the row must not throw and
    // take unrelated plugins down with it.
    withDocument(() => {
      expect(() => apply({})).not.toThrow();
    });
  });
});

describe("unmounting", () => {
  it("removes the panel, the stylesheet, the highlights and the shortcut", async () => {
    await withDocument(async doc => {
      const registry = new Map<string, unknown>();
      const scope = globalThis as unknown as Record<string, unknown>;
      scope["CSS"] = {
        highlights: {
          set: (name: string, highlight: unknown) => registry.set(name, highlight),
          delete: (name: string) => registry.delete(name),
        },
      };
      scope["Highlight"] = class {
        readonly ranges: Range[];
        constructor(...ranges: Range[]) {
          this.ranges = ranges;
        }
      };

      const shortcuts = shortcutRegistry();
      const slots = slotRegistry();
      const effects: Array<() => void> = [];
      try {
        apply({
          shortcuts: shortcuts as unknown as Parameters<typeof apply>[0]["shortcuts"],
          slots: slots as unknown as Parameters<typeof apply>[0]["slots"],
          effect: setup => {
            const disposer = setup();
            if (typeof disposer === "function") effects.push(disposer);
          },
        });

        // Open the panel through the registered command, so the teardown is
        // exercised on a panel that really mounted.
        const spec = shortcuts.specs[0] as ReturnType<typeof commandSpec>;
        const resolution = spec.resolve({ modal: null });
        if (resolution.status === "handled") resolution.run();
        expect(doc.querySelector("[data-chat-search-panel]")).not.toBeNull();
        expect(doc.querySelector(`style[${STYLE_ATTR}="${STYLE_TAG}"]`)).not.toBeNull();

        // Pretend a search painted both layers.
        const highlights = (scope["CSS"] as { highlights: { set(n: string, h: unknown): void } })
          .highlights;
        highlights.set(HIGHLIGHT_ALL, {});
        highlights.set(HIGHLIGHT_ACTIVE, {});

        for (const disposer of effects) disposer();

        expect(doc.querySelector("[data-chat-search-panel]")).toBeNull();
        expect(doc.querySelector(`style[${STYLE_ATTR}="${STYLE_TAG}"]`)).toBeNull();
        expect(registry.has(HIGHLIGHT_ALL)).toBe(false);
        expect(registry.has(HIGHLIGHT_ACTIVE)).toBe(false);
        expect(shortcuts.released).toBe(1);
      } finally {
        scope["CSS"] = undefined;
        scope["Highlight"] = undefined;
      }
    });
  });
});
