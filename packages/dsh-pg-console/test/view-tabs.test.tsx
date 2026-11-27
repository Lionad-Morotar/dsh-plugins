// @vitest-environment jsdom
/**
 * The console's tab bar.
 *
 * The merge that brought schema and REPL together dropped the REPL button from
 * the tab list while leaving its panel code in place, which made the panel
 * unreachable with no error anywhere. This suite pins the tab set and proves
 * every button reaches its panel, so the same omission fails here first.
 *
 * Each lazy panel is replaced by a one-line component: the chunk plumbing has
 * its own suite (`editor-render`, `repl-loader`), and what this test owns is
 * that the bar, the loader hand-off and the panel slot agree.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createDemoApi } from "../src/client/fixtures.ts";
import { createPgConsoleView } from "../src/client/view.tsx";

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

const Repl = () => createElement("div", { "data-testid": "fake-repl" });
const Editor = () => createElement("div", { "data-testid": "fake-editor" });
const Perf = () => createElement("div", { "data-testid": "fake-perf" });
const Data = () => createElement("div", { "data-testid": "fake-data" });

async function mount(
  options: { readonly failEditor?: boolean; readonly failPerf?: boolean } = {},
): Promise<{ replLoads: number; editorLoads: number; perfLoads: number; dataLoads: number }> {
  const counts = { replLoads: 0, editorLoads: 0, perfLoads: 0, dataLoads: 0 };
  const View = createPgConsoleView({
    getLocale: () => "zh",
    probe: async () => ({ status: "ready", version: "0.1.0" }),
    api: createDemoApi(),
    loadRepl: async () => {
      counts.replLoads += 1;
      return { Repl };
    },
    loadEditor: async () => {
      counts.editorLoads += 1;
      if (options.failEditor === true) throw new Error("editor chunk 404");
      return { Editor };
    },
    loadPerf: async () => {
      counts.perfLoads += 1;
      if (options.failPerf === true) throw new Error("perf chunk 404");
      return { Perf };
    },
    loadData: async () => {
      counts.dataLoads += 1;
      return { Data };
    },
  });
  await act(async () => {
    root.render(createElement(View, { sessionId: "session-a" }));
  });
  await settle();
  return counts;
}

async function settle(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

function tabs(): string[] {
  return [...container.querySelectorAll<HTMLButtonElement>("[data-pgc-view-tab]")].map(
    node => node.getAttribute("data-pgc-view-tab") ?? "",
  );
}

async function clickTab(id: string): Promise<void> {
  const tab = container.querySelector<HTMLButtonElement>(`[data-pgc-view-tab='${id}']`);
  expect(tab).not.toBeNull();
  if (tab === null) return;
  await act(async () => {
    tab.click();
  });
  await settle();
}

describe("console tab bar", () => {
  it("offers every panel in order, including the REPL button the merge dropped", async () => {
    await mount();
    expect(tabs()).toEqual(["overview", "schema", "data", "repl", "editor", "perf"]);
    const selected = [...container.querySelectorAll<HTMLButtonElement>("[data-pgc-view-tab]")].filter(
      tab => tab.getAttribute("aria-selected") === "true",
    );
    expect(selected.map(tab => tab.getAttribute("data-pgc-view-tab"))).toEqual(["overview"]);
  });

  it("opens the REPL panel through its button", async () => {
    const counts = await mount();
    await clickTab("repl");
    expect(counts.replLoads).toBe(1);
    expect(container.querySelector("[data-testid='fake-repl']")).not.toBeNull();
  });

  it("opens the data panel through its button and loads its chunk once", async () => {
    const counts = await mount();
    await clickTab("data");
    await clickTab("overview");
    await clickTab("data");
    expect(counts.dataLoads).toBe(1);
    expect(container.querySelector("[data-testid='fake-data']")).not.toBeNull();
  });

  it("opens the editor panel through its button and loads its chunk once", async () => {
    const counts = await mount();
    await clickTab("editor");
    await clickTab("overview");
    await clickTab("editor");
    expect(counts.editorLoads).toBe(1);
    expect(container.querySelector("[data-testid='fake-editor']")).not.toBeNull();
  });

  it("shows a chunk failure instead of an empty panel, and offers a retry", async () => {
    await mount({ failEditor: true });
    await clickTab("editor");
    expect(container.textContent).toContain("编辑器分块没有加载成功");
    expect(container.textContent).toContain("editor chunk 404");
    expect(container.querySelector("[data-pgc-action='reload-editor']")).not.toBeNull();
  });

  it("names the performance chunk when that chunk is the one that failed", async () => {
    await mount({ failPerf: true });
    await clickTab("perf");
    expect(container.textContent).toContain("性能分块没有加载成功");
    expect(container.textContent).not.toContain("编辑器分块没有加载成功");
    expect(container.textContent).toContain("perf chunk 404");
    expect(container.querySelector("[data-pgc-action='reload-perf']")).not.toBeNull();
  });
});
