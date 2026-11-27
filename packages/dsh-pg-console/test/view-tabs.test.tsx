// @vitest-environment jsdom
/**
 * The panel's own tab strip.
 *
 * The merge that joined the schema and execution slices dropped the REPL tab
 * from the strip while leaving the panel's rendering in place; nothing in the
 * component suites noticed, and the tab only disappeared in the real host. This
 * suite pins the strip itself: three tabs, in order, and the REPL one really
 * mounts its lazy chunk.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { PgConsoleApi } from "../src/client/api.ts";
import { createPgConsoleView } from "../src/client/view.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function fakeApi(): PgConsoleApi {
  const unused = async (): Promise<never> => {
    throw new Error("not used in this suite");
  };
  return {
    registry: async () => ({ ok: true, instances: [], entries: [], bindings: [], storage: "memory" }),
    saveInstance: unused,
    deleteInstance: unused,
    saveEntry: unused,
    deleteEntry: unused,
    resolveBinding: unused,
    setBinding: unused,
    setOverride: unused,
    envCandidates: unused,
    probe: unused,
    databases: unused,
    schema: unused,
    ddl: unused,
    execute: unused,
    fetch: unused,
    cell: unused,
    cancel: unused,
    release: unused,
  };
}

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

describe("the console tab strip", () => {
  it("offers overview, schema and the REPL, and fetches the REPL chunk on click", async () => {
    const loadRepl = vi.fn(async () => ({
      Repl: () => createElement("div", { "data-testid": "fake-repl" }, "repl"),
    }));
    const View = createPgConsoleView({
      getLocale: () => "zh",
      probe: async () => ({ status: "ready", version: "test" }),
      api: fakeApi(),
      loadRepl,
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "session-a" }));
    });
    await act(async () => {
      await Promise.resolve();
    });

    const tabs = [...container.querySelectorAll("[data-pgc-view-tab]")].map(node => node.getAttribute("data-pgc-view-tab"));
    expect(tabs).toEqual(["overview", "schema", "repl"]);
    expect(container.querySelector("[data-pgc-view-tab='repl']")?.textContent).toBe("REPL");

    const replTab = container.querySelector<HTMLButtonElement>("[data-pgc-view-tab='repl']");
    await act(async () => {
      replTab?.click();
    });
    await act(async () => {
      await Promise.resolve();
    });
    expect(loadRepl).toHaveBeenCalledTimes(1);
    expect(container.querySelector("[data-testid='fake-repl']")).not.toBeNull();
  });
});
