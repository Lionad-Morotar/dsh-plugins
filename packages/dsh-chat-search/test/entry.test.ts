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

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import {
  COMMAND_ID,
  TRIGGER_ID,
  TRIGGER_ORDER,
  TRIGGER_SLOT,
  apply,
  commandSpec,
  jumperDeps,
  registerCommand,
} from "../src/client/entry.ts";
import { HIGHLIGHT_ACTIVE, HIGHLIGHT_ALL } from "../src/client/highlight.ts";
import { ChatSearchTrigger } from "../src/client/trigger.tsx";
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
  const previous = { document: scope["document"], window: scope["window"] };
  scope["document"] = dom.window.document;
  // react-dom/client resolves its host config off the global `window`, so the
  // test has to expose the same one the document came from.
  scope["window"] = dom.window;
  try {
    return run(dom.window.document);
  } finally {
    scope["document"] = previous.document;
    scope["window"] = previous.window;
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

/** A slot registry that records the contribution and the component it carries. */
function slotRegistry(): {
  inject: ReturnType<typeof vi.fn>;
  register: ReturnType<typeof vi.fn>;
  contributions: Array<{ name: string; id: string; order?: number; inject?: () => unknown }>;
  components: unknown[];
  injects: Array<() => unknown>;
} {
  const contributions: Array<{ name: string; id: string; order?: number; inject?: () => unknown }> = [];
  const components: unknown[] = [];
  const injects: Array<() => unknown> = [];
  const register = vi.fn(
    (
      options: { name: string; id: string; order?: number; inject?: () => unknown },
      component: unknown,
    ) => {
      contributions.push(options);
      components.push(component);
      if (options.inject !== undefined) injects.push(options.inject);
      return () => undefined;
    },
  );
  const inject = vi.fn((_name: string, contribute: () => () => void) => {
    contribute();
  });
  return { inject, register, contributions, components, injects };
}

/**
 * The contribution the plugin registered for the header slot.
 *
 * The host renders whatever the slot was handed, so that value is the thing to
 * assert on: it must be something React can mount, not a DOM node.
 * @returns the registered component or element.
 */
function registeredContribution(): unknown {
  const slots = slotRegistry();
  apply({
    slots: slots as unknown as Parameters<typeof apply>[0]["slots"],
    effect: setup => {
      setup();
    },
  });
  const component = slots.components[0] as (props: unknown) => unknown;
  const props = slots.injects[0]?.() ?? {};
  // The slot renders the component with the props its inject face produced, so
  // that composition is what the host actually mounts.
  return createElement(component as Parameters<typeof createElement>[0], props);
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

describe("the next and previous commands", () => {
  it("binds primary+G and primary+shift+G on all six profiles", () => {
    // The requirement's keyboard loop is open, close, next and previous. Without
    // these two the reader can only step with Enter while the input has focus.
    const next = commandSpec(() => undefined, () => "Next hit", "next");
    const previous = commandSpec(() => undefined, () => "Previous hit", "previous");

    for (const profile of PROFILES) {
      expect(next.defaults[profile]).toEqual({ code: "KeyG", modifiers: ["primary"] });
      expect(previous.defaults[profile]).toEqual({ code: "KeyG", modifiers: ["primary", "shift"] });
    }
    expect(next.id).toBe("chat-search.next");
    expect(previous.id).toBe("chat-search.prev");
  });

  it("declares the page region and no modal allowance", () => {
    for (const spec of [
      commandSpec(() => undefined, () => "Next", "next"),
      commandSpec(() => undefined, () => "Previous", "previous"),
    ]) {
      expect(spec.regions).toEqual(["page"]);
      expect(spec.modals).toEqual([]);
    }
  });

  it("passes the chord through when a modal owns the keyboard", () => {
    const spec = commandSpec(() => undefined, () => "Next", "next");
    expect(spec.resolve({ modal: "settings" })).toEqual({ status: "pass" });
  });

  it("runs the action when no modal is up", () => {
    const run = vi.fn();
    const spec = commandSpec(run, () => "Next", "next");
    const resolution = spec.resolve({ modal: null });
    expect(resolution.status).toBe("handled");
    if (resolution.status !== "handled") return;
    resolution.run();
    expect(run).toHaveBeenCalledTimes(1);
  });
});

describe("the header trigger", () => {
  it("renders markup the host can mount in a list slot", () => {
    // The utilities band is a list of React children, so the contribution has to
    // be renderable by React. Asserting the rendered HTML rather than the
    // component's type is the sturdier check: it fails for a DOM node, for an
    // element of the wrong shape, and for a component that renders nothing.
    withDocument(() => {
      const contribution = registeredContribution();
      const html = renderToStaticMarkup(contribution as Parameters<typeof renderToStaticMarkup>[0]);
      expect(html).toContain("data-chat-search-trigger");
      expect(html).toContain("<button");
      expect(html).toContain('type="button"');
      expect(html).toContain("aria-label");
      // The icon is an inline SVG with its own 16px box: a text glyph inherits
      // the surrounding font's metrics and rendered visibly larger than the
      // line icons beside it in the header.
      expect(html).toContain("<svg");
      expect(html).toContain('width="16"');
      expect(html).toContain('height="16"');
    });
  });

  it("wires the rendered button to the panel", () => {
    // Rendered through `react-dom/server` rather than the client renderer: the
    // client renderer schedules work on a task queue that needs a browser event
    // loop, and what matters here is only that the element it produces carries
    // the click handler the component was given.
    withDocument(doc => {
      const contribution = registeredContribution();
      const host = doc.createElement("div");
      host.innerHTML = renderToStaticMarkup(
        contribution as Parameters<typeof renderToStaticMarkup>[0],
      );
      doc.body.append(host);
      const button = host.querySelector("[data-chat-search-trigger]");
      expect(button).not.toBeNull();
      // The static render drops event handlers, so the handler is exercised by
      // calling the component and invoking the onClick it produced. That is the
      // same function the host's renderer would attach.
      const props = (contribution as { props: unknown }).props;
      const drawn = (ChatSearchTrigger as (p: unknown) => { props: { onClick?: () => void } })(props);
      expect(typeof drawn.props.onClick).toBe("function");
      drawn.props.onClick?.();
      // Opening is observable as the panel appearing, which is the effect the
      // reader cares about; a spy on `open` would pass even if the panel broke.
      expect(doc.querySelector("[data-chat-search-panel]")).not.toBeNull();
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

      // Open, next and previous: the requirement's keyboard loop needs all three.
      expect(shortcuts.register).toHaveBeenCalledTimes(3);
      const ids = (shortcuts.specs as Array<{ id: string }>).map(spec => spec.id);
      expect(ids).toEqual(["chat-search.open", "chat-search.next", "chat-search.prev"]);
      expect(slots.inject).toHaveBeenCalledWith(TRIGGER_SLOT, expect.any(Function));
      expect(slots.contributions).toHaveLength(1);
      expect(slots.contributions[0]).toMatchObject({
        name: TRIGGER_SLOT,
        id: TRIGGER_ID,
        order: TRIGGER_ORDER,
      });
      // The callback travels through the slot's inject face, so the component
      // itself stays free of any knowledge of how the panel is obtained.
      expect(typeof slots.contributions[0]?.inject).toBe("function");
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
  it("leaves no highlight registration when nothing was ever searched", () => {
    // The highlighter handle is created lazily, so a session that opened the
    // panel and uninstalled without typing has no handle to clear through.
    // Teardown must not depend on that handle existing.
    withDocument(doc => {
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

        // Open and close without typing, so no query ever runs.
        const spec = shortcuts.specs[0] as ReturnType<typeof commandSpec>;
        const resolution = spec.resolve({ modal: null });
        if (resolution.status === "handled") resolution.run();
        expect(doc.querySelector("[data-chat-search-panel]")).not.toBeNull();

        expect(() => {
          for (const disposer of effects) disposer();
        }).not.toThrow();

        expect(registry.has(HIGHLIGHT_ALL)).toBe(false);
        expect(registry.has(HIGHLIGHT_ACTIVE)).toBe(false);
        expect(doc.querySelector("[data-chat-search-panel]")).toBeNull();
      } finally {
        scope["CSS"] = undefined;
        scope["Highlight"] = undefined;
      }
    });
  });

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
        expect(shortcuts.released).toBe(3);
      } finally {
        scope["CSS"] = undefined;
        scope["Highlight"] = undefined;
      }
    });
  });
});

/** A document carrying the session id the host exposes on its shell. */
function docWithSession(sessionId: string): Document {
  const dom = new JSDOM("<!doctype html><html><body></body></html>");
  const marker = dom.window.document.createElement("div");
  marker.setAttribute("data-conversation-session", sessionId);
  dom.window.document.body.append(marker);
  return dom.window.document;
}

describe("paging into unloaded history", () => {
  it("hands the jumper a loader that pages the session in view", async () => {
    // The failure this guards: the jumper was built with no loader, so every hit
    // outside the rendered window answered "unreachable" and the arrows looked
    // broken on any long conversation.
    const paged: number[] = [];
    const deps = jumperDeps(
      {
        get: (name: string) =>
          name === "sessions"
            ? {
                binding: () => ({
                  session: {
                    loadThrough: async (seq: number) => {
                      paged.push(seq);
                    },
                  },
                }),
              }
            : undefined,
      },
      docWithSession("session-42"),
    );

    expect(deps.loadThrough).toBeDefined();
    await deps.loadThrough?.(1234);
    expect(paged).toEqual([1234]);
  });

  it("omits the loader when the host has no session service", () => {
    expect(jumperDeps({}, docWithSession("session-42")).loadThrough).toBeUndefined();
  });
});
