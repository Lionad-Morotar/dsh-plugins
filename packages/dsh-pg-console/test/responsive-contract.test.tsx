// @vitest-environment jsdom
/**
 * The console inherits two repo-wide keyboard/layout contracts.
 *
 * 1. Page keys. `dsh-better-keybindings` hands a pane the bare PageUp/PageDown
 *    only when the pane declares `data-page-keys`. The console has no row
 *    cursor keymap, so it must declare nothing: the global half-page paging
 *    keeps the stroke and scrolls whichever console scroll area the pointer is
 *    over. A stray `data-page-keys` here would swallow the key with nobody
 *    listening.
 * 2. Narrow panes. Six tabs and a 26-column grid do not fit the conversation
 *    pane under 900px. The strip scrolls horizontally inside itself and the
 *    data panel stacks its two columns; neither may widen the page.
 *
 * jsdom has no layout, so the geometry itself is a browser check. What this
 * suite can hold is the shipped rule set (the compiled stylesheet is inlined in
 * `client.js`) and the DOM absence that makes the key contract true.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createDemoApi } from "../src/client/fixtures.ts";
import { createPgConsoleView } from "../src/client/view.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const clientBundle = readFileSync(join(packageRoot, "lib", "client.js"), "utf8");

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

describe("the console's keyboard and narrow-pane contract", () => {
  it("claims no page keys, so the global half-page paging keeps the stroke", async () => {
    const View = createPgConsoleView({
      getLocale: () => "zh",
      probe: async () => ({ status: "ready", version: "0.1.0" }),
      api: createDemoApi(),
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "session-a" }));
    });
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });
    const consoleRoot = container.querySelector("[data-pgc-root]");
    expect(consoleRoot).not.toBeNull();
    expect(consoleRoot?.querySelectorAll("[data-page-keys]").length).toBe(0);
    // The tab bar is the only navigation surface; it holds the six panels.
    const tablist = consoleRoot?.querySelector("[role='tablist']");
    expect(tablist?.querySelectorAll("[role='tab']").length).toBe(6);
  });

  it("ships the narrow-pane rules: the tab strip scrolls itself and the data panel stacks", () => {
    // The strip owns the overflow; the tabs keep their natural width.
    expect(clientBundle).toContain(".pgc-view-tabs{");
    expect(clientBundle).toMatch(/\.pgc-view-tabs\{[^}]*overflow-x:auto/);
    expect(clientBundle).toMatch(/\.pgc-view-tab\{[^}]*flex:none/);

    // Three narrow-pane blocks, one per layout that breaks under 900px.
    const narrow = clientBundle.match(/@media\(max-width: 900px\)\{/g) ?? [];
    expect(narrow.length).toBe(3);
    expect(clientBundle).toMatch(/@media\(max-width: 900px\)\{\.pgc-view-tabs\{/);
    expect(clientBundle).toMatch(/@media\(max-width: 900px\)\{\.pgc-repl-editor\{flex-wrap:wrap/);
    expect(clientBundle).toMatch(/@media\(max-width: 900px\)\{\.pgc-data\{flex-direction:column/);
  });
});
