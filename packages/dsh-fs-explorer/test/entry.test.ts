import { describe, expect, it } from "vitest";

import { apply, clientPlugin, inject } from "../src/client/entry.ts";
import { createFsExplorerView, initialViewState } from "../src/client/view.tsx";

interface Registration {
  readonly type: string;
  readonly name?: string;
  readonly id?: string;
  readonly order?: number;
  readonly hasComponent?: boolean;
}

function createContext() {
  const calls: Registration[] = [];
  let versionReads = 0;
  const workbench = {
    get version() {
      versionReads += 1;
      return 1;
    },
    currentSessionId: () => "test-session" as string | undefined,
  };
  const workspaceFiles = { list: async () => ({ ok: true, value: { entries: [], truncated: false } }) };
  const ctx = {
    slots: {
      inject(name: string, factory: () => () => void) {
        calls.push({ type: "slots.inject", name });
        factory();
        return () => {};
      },
      register(spec: Record<string, unknown>, component: unknown) {
        calls.push({
          type: "slots.register",
          name: spec.name as string,
          id: spec.id as string,
          order: spec.order as number,
          hasComponent: typeof component === "function" || (component !== null && typeof component === "object"),
        });
        return () => {};
      },
    },
    locale: {
      register(namespace: string) {
        calls.push({ type: "locale.register", name: namespace });
        return () => {};
      },
      bind: (namespace: string) => (key: string) => `${namespace}.${key}`,
    },
    workbench,
    workspaceFiles,
  };
  return { ctx, calls, versionReads: () => versionReads };
}

describe("fs explorer client entry", () => {
  it("a repeat apply replaces the dictionary instead of throwing", () => {
    // The desktop sync pass and the mount pass both apply against one host
    // process; the locale table throws on a second registration of the same
    // namespace+locale and deletes by dictionary identity. Mirror both rules.
    const table = new Map<string, unknown>();
    const register = (ns: string, dicts: Record<string, unknown>) => {
      for (const locale of Object.keys(dicts)) {
        const key = `${ns}::${locale}`;
        if (table.has(key)) throw new Error(`locale namespace "${ns}" already has locale "${locale}"`);
        table.set(key, dicts[locale]);
      }
      const off = () => {
        for (const [locale, entries] of Object.entries(dicts)) {
          const key = `${ns}::${locale}`;
          if (table.get(key) === entries) table.delete(key);
        }
      };
      return off;
    };
    const makeCtx = () => {
      const { ctx } = createContext();
      return { ...ctx, locale: { bind: () => () => "x", register } };
    };
    const first = apply(makeCtx() as never);
    const second = apply(makeCtx() as never);
    expect(table.size).toBe(2);
    second();
    expect(table.size).toBe(0);
    first();
    expect(table.size).toBe(0);
  });
  it("keeps one live view when the desktop applies twice", () => {
    // The desktop applies the client half on the sync pass and again on the
    // mount pass. The host refuses a second registration with the same view id,
    // and a superseded application's teardown must not take the tab that the
    // second one registered with it.
    const { ctx } = createContext();
    const views = new Set<string>();
    const strict = {
      ...ctx,
      slots: {
        inject(_name: string, factory: () => () => void) {
          return factory();
        },
        register(spec: Record<string, unknown>) {
          const id = spec.id as string;
          if (views.has(id)) throw new Error(`view ${id} is already registered`);
          views.add(id);
          return () => {
            views.delete(id);
          };
        },
      },
    };

    const first = apply(strict as never);
    const second = apply(strict as never);
    expect([...views]).toEqual(["fs-explorer"]);

    // The desktop may tear down the first application after the second one
    // took over; that teardown must leave the live tab alone.
    first();
    expect([...views]).toEqual(["fs-explorer"]);

    second();
    expect([...views]).toEqual([]);
  });

  it("declares the workbench and Remote dependencies", () => {
    expect(clientPlugin.name).toBe("dsh-fs-explorer");
    expect(inject).toEqual(["slots", "locale", "workbench", "remote"]);
  });

  it("registers conversation.view#fs-explorer with a component", () => {
    const { ctx, calls, versionReads } = createContext();

    apply(ctx as never);

    expect(versionReads()).toBeGreaterThan(0);
    expect(calls).toContainEqual({
      type: "slots.register",
      name: "conversation.view",
      id: "fs-explorer",
      order: 100,
      hasComponent: true,
    });
    expect(calls.some(call => call.type === "locale.register" && call.name === "fs-explorer")).toBe(true);
  });

  it("exposes the pure surfaces on the default export", () => {
    expect(typeof clientPlugin.__test.buildTree).toBe("function");
    expect(typeof clientPlugin.__test.describeListing).toBe("function");
    expect(typeof clientPlugin.__test.iconFor).toBe("function");
    expect(typeof clientPlugin.__test.computeTreeWindow).toBe("function");
    expect(typeof clientPlugin.__test.parseStatusZ).toBe("function");
    expect(typeof clientPlugin.__test.statusTone).toBe("function");
    expect(typeof clientPlugin.__test.statusBadge).toBe("function");
    expect(typeof clientPlugin.__test.createPanelStack).toBe("function");
    expect(typeof clientPlugin.__test.createEscapeHandler).toBe("function");
    expect(typeof clientPlugin.__test.consumeViewRequest).toBe("function");
    expect(typeof clientPlugin.__test.tabLabel).toBe("function");
    expect(typeof clientPlugin.__test.indexIgnoredPaths).toBe("function");
    expect(typeof clientPlugin.__test.isIgnoredPath).toBe("function");
    expect(Array.isArray(clientPlugin.__test.KEYMAP)).toBe(true);
  });

  it("picks the no-session state before the service probe", () => {
    expect(initialViewState(undefined, true)).toBe("idle");
    expect(initialViewState(undefined, false)).toBe("idle");
    expect(initialViewState("s1", false)).toBe("no-service");
    expect(initialViewState("s1", true)).toBe("loading");
  });

  it("builds a component for one mount", () => {
    const t = (key: string) => key;
    const view = createFsExplorerView({
      workbench: {
        version: 1,
        currentSessionId: () => undefined,
        openViewOrSwitch: () => ({ opened: false, focused: false }),
      },
      version: 1,
      t,
      files: () => undefined,
      status: () => undefined,
    });
    expect(typeof view).toBe("function");
  });

  it("registers the address bridge when the host has a right sidebar", () => {
    const registered: string[] = [];
    const { ctx } = createContext();
    const tabs = {
      register(definition: { id: string }) {
        registered.push(definition.id);
        return () => {
          registered.splice(registered.indexOf(definition.id), 1);
        };
      },
    };
    const withSidebar = { ...ctx, sidebarRightTabs: tabs, sidebarRight: { close: () => {} } };

    const dispose = apply(withSidebar as never);

    expect(registered).toEqual(["dsh-fs-explorer:bridge"]);
    dispose();
    expect(registered).toEqual([]);
  });

  it("keeps the view registered on a host without a right sidebar", () => {
    const { ctx, calls } = createContext();
    // No sidebarRightTabs, no sidebarRight and no `inject`: the bridge must not
    // take the conversation view down with it.
    const dispose = apply(ctx as never);
    expect(calls.some(call => call.type === "slots.register" && call.name === "conversation.view")).toBe(true);
    expect(() => dispose()).not.toThrow();
  });
});
