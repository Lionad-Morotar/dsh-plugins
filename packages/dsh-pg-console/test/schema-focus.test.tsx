// @vitest-environment jsdom
/**
 * `table:<schema>.<name>` delivery into the console.
 *
 * The spelling is the port's decided focus protocol (ticket 05 Q5): a graph
 * node and any outside caller both name the table with it. Three entry points
 * exist — the graph click inside the schema panel (covered by the schema
 * suite), the host's `viewRequest` when `openView` targets this tab, and the
 * workbench focus queue a sibling plugin uses. This suite drives the latter two
 * and asserts the panel switch and the focus the data tab receives.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createDemoApi } from "../src/client/fixtures.ts";
import { createPgConsoleView, type PgConsoleViewOptions } from "../src/client/view.tsx";
import type { DataProps } from "../src/client/data/Data.tsx";

/**
 * The queue contract this package consumes, restated locally.
 *
 * The real one lives in `dsh-workbench-core`, and cross-package imports of
 * another plugin's client module are forbidden (a runtime coupling this tab
 * must not take). The shape is the seam: latest request wins, `take` hands it
 * to the view it names, `subscribe` keeps a mounted view listening.
 */
interface FocusQueue {
  request(view: string, focus: string): void;
  pending(): { readonly view: string; readonly focus: string } | undefined;
  take(view: string): string | undefined;
  subscribe(listener: () => void): () => void;
}

function createFocusQueue(): FocusQueue {
  let waiting: { readonly view: string; readonly focus: string } | undefined;
  const listeners = new Set<() => void>();
  return {
    request(view, focus) {
      if (waiting?.view === view && waiting.focus === focus) return;
      waiting = { view, focus };
      for (const listener of [...listeners]) listener();
    },
    pending: () => waiting,
    take(view) {
      if (waiting === undefined || waiting.view !== view) return undefined;
      const focus = waiting.focus;
      waiting = undefined;
      return focus;
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const Data = (props: DataProps) =>
  createElement("div", {
    "data-testid": "fake-data",
    "data-focus": props.focus === undefined ? "" : `${props.focus.schema}.${props.focus.name}#${String(props.focus.nonce)}`,
  });

function View(options: { readonly queue?: FocusQueue } = {}) {
  return createPgConsoleView({
    getLocale: () => "zh",
    probe: async () => ({ status: "ready", version: "0.1.0" }),
    api: createDemoApi(),
    loadData: async () => ({ Data }),
    loadSchema: async () => ({ Graph: () => null }),
    ...(options.queue === undefined ? {} : { workbench: { viewFocus: options.queue } }),
  } satisfies PgConsoleViewOptions);
}

async function flush(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });
}

function selectedTab(): string | null {
  return container.querySelector('[role="tab"][aria-selected="true"]')?.getAttribute("data-pgc-view-tab") ?? null;
}

function dataFocus(): string | null {
  return container.querySelector('[data-testid="fake-data"]')?.getAttribute("data-focus") ?? null;
}

describe("host view requests", () => {
  it("switches to the data tab and hands over the table", async () => {
    const complete = vi.fn();
    const Component = View();
    await act(async () => {
      root.render(
        createElement(Component, {
          sessionId: "session-a",
          viewRequest: { view: "pg-console", focus: "table:public.agents" },
          completeViewRequest: complete,
        }),
      );
    });
    await flush();
    expect(selectedTab()).toBe("data");
    expect(dataFocus()).toBe("public.agents#1");
    expect(complete).toHaveBeenCalledTimes(1);
  });

  it("delivers a second request while the tab is already up", async () => {
    const complete = vi.fn();
    const Component = View();
    await act(async () => {
      root.render(
        createElement(Component, {
          sessionId: "session-a",
          viewRequest: { view: "pg-console", focus: "table:public.agents" },
          completeViewRequest: complete,
        }),
      );
    });
    await flush();
    await act(async () => {
      root.render(
        createElement(Component, {
          sessionId: "session-a",
          viewRequest: { view: "pg-console", focus: "table:public.agent_tools" },
          completeViewRequest: complete,
        }),
      );
    });
    await flush();
    expect(dataFocus()).toBe("public.agent_tools#2");
    expect(complete).toHaveBeenCalledTimes(2);
  });

  it("leaves the panel alone for a focus shape it does not own, but completes it", async () => {
    const complete = vi.fn();
    const Component = View();
    await act(async () => {
      root.render(
        createElement(Component, {
          sessionId: "session-a",
          viewRequest: { view: "pg-console", focus: "entry:entry-app" },
          completeViewRequest: complete,
        }),
      );
    });
    await flush();
    expect(selectedTab()).toBe("overview");
    expect(complete).toHaveBeenCalledTimes(1);
  });

  it("ignores a request addressed to another view", async () => {
    const complete = vi.fn();
    const Component = View();
    await act(async () => {
      root.render(
        createElement(Component, {
          sessionId: "session-a",
          viewRequest: { view: "fs-explorer", focus: "table:public.agents" },
          completeViewRequest: complete,
        }),
      );
    });
    await flush();
    expect(selectedTab()).toBe("overview");
    expect(complete).not.toHaveBeenCalled();
  });
});

describe("workbench focus queue", () => {
  it("takes a waiting request and keeps listening while the tab is on screen", async () => {
    const queue = createFocusQueue();
    queue.request("pg-console", "table:drizzle.__drizzle_migrations");
    const Component = View({ queue });
    await act(async () => {
      root.render(createElement(Component, { sessionId: "session-a" }));
    });
    await flush();
    expect(selectedTab()).toBe("data");
    expect(dataFocus()).toBe("drizzle.__drizzle_migrations#1");

    await act(async () => {
      queue.request("pg-console", "table:public.agents");
    });
    await flush();
    expect(dataFocus()).toBe("public.agents#2");
  });

  it("does not take a request addressed to another view", async () => {
    const queue = createFocusQueue();
    queue.request("fs-explorer", "table:public.agents");
    const Component = View({ queue });
    await act(async () => {
      root.render(createElement(Component, { sessionId: "session-a" }));
    });
    await flush();
    expect(selectedTab()).toBe("overview");
    expect(queue.pending()?.view).toBe("fs-explorer");
  });
});
