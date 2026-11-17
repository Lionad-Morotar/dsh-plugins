import { JSDOM } from "jsdom";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createNavigationRuntime, type NavigationRuntime } from "../src/client/navigation-runtime.ts";

const runtimes: NavigationRuntime[] = [];

afterEach(() => {
  while (runtimes.length > 0) runtimes.pop()?.dispose();
});

function row(document: Document, id: string, selected = false): HTMLDivElement {
  const element = document.createElement("div");
  element.dataset.rowKey = `session:${id}`;
  element.setAttribute("role", "treeitem");
  if (selected) element.setAttribute("aria-selected", "true");
  element.tabIndex = 0;
  document.body.append(element);
  return element;
}

function runtimeFor(document: Document, currentSessionId: string, openSession = vi.fn()): {
  runtime: NavigationRuntime;
  openSession: ReturnType<typeof vi.fn>;
} {
  const runtime = createNavigationRuntime({
    document,
    currentSessionId: () => currentSessionId,
    sessions: {
      list: { getSnapshot: () => ({ byId: {
        a: { id: "a" },
        b: { id: "b" },
        c: { id: "c" },
      } }) },
    },
    workspaces: {
      list: { getSnapshot: () => ({
        items: [
          { workspaceId: "w1", sessionIds: ["a", "b"] },
          { workspaceId: "w2", sessionIds: ["c"] },
        ],
        archivedSessionIds: [],
      }) },
    },
    uiWorkspace: { openSession },
  });
  runtimes.push(runtime);
  return { runtime, openSession };
}

describe("session navigation runtime", () => {
  it("opens the next session row in the current workspace", () => {
    const dom = new JSDOM("<!doctype html><body></body>");
    const current = row(dom.window.document, "a", true);
    const target = row(dom.window.document, "b");
    const click = vi.spyOn(target, "click");
    const { runtime } = runtimeFor(dom.window.document, "a");

    expect(runtime.navigateSession("next", false)).toBe(true);
    expect(click).toHaveBeenCalledOnce();
    expect(current.getAttribute("aria-selected")).toBe("true");
  });

  it("uses the adjacent workspace first session for the Ctrl variant", () => {
    const dom = new JSDOM("<!doctype html><body></body>");
    row(dom.window.document, "a", true);
    const { runtime, openSession } = runtimeFor(dom.window.document, "a");

    expect(runtime.navigateSession("next", true)).toBe(true);
    expect(openSession).toHaveBeenCalledWith("c");
  });
});

describe("subagent panel runtime", () => {
  it("opens the existing host panel through its ArrowDown trigger", () => {
    const dom = new JSDOM("<!doctype html><body></body>");
    const root = dom.window.document.createElement("div");
    root.dataset.subagentAction = "";
    const trigger = dom.window.document.createElement("button");
    trigger.setAttribute("aria-haspopup", "dialog");
    const keydown = vi.fn();
    trigger.addEventListener("keydown", keydown);
    root.append(trigger);
    dom.window.document.body.append(root);
    const { runtime } = runtimeFor(dom.window.document, "a");

    expect(runtime.openSubagentPanel()).toBe(true);
    expect(keydown).toHaveBeenCalledOnce();
    expect(keydown.mock.calls[0]?.[0]).toMatchObject({ key: "ArrowDown" });
  });

  it("uses the panel's flattened tree order after a branch is expanded", () => {
    const dom = new JSDOM(`<!doctype html><body><div data-subagent-panel>
      <div role="treeitem" aria-level="1">sibling</div>
      <div role="treeitem" aria-level="1" aria-current="true">current</div>
      <div role="treeitem" aria-level="2">nested child</div>
      <div role="treeitem" aria-level="1">next sibling</div>
    </div></body>`);
    const nested = dom.window.document.querySelectorAll('[role="treeitem"]')[2] as HTMLElement;
    const click = vi.spyOn(nested, "click");
    const runtime = createNavigationRuntime({
      document: dom.window.document,
      currentSessionId: () => "current",
      uiWorkspace: { openSession: vi.fn() },
    });
    runtimes.push(runtime);

    expect(runtime.moveSubagent("next")).toBe(true);
    expect(click).toHaveBeenCalledOnce();
  });

  it("cycles through siblings while the host selection still lags", () => {
    const dom = new JSDOM("<!doctype html><body><div data-subagent-panel></div></body>");
    const openSession = vi.fn();
    const runtime = createNavigationRuntime({
      document: dom.window.document,
      currentSessionId: () => "child-a",
      sessions: {
        list: { getSnapshot: () => ({
          byId: {
            root: { id: "root" },
            "child-a": { id: "child-a", parentId: "root", origin: "subagent" },
            "child-b": { id: "child-b", parentId: "root", origin: "subagent" },
            "child-c": { id: "child-c", parentId: "root", origin: "subagent" },
          },
          projectionsBySession: {
            root: { values: { subagentCatalog: [
              { id: "child-a", mode: "continuable" },
              { id: "child-b", mode: "one-shot" },
              { id: "child-c", mode: "unknown" },
            ] } },
          },
        }) },
      },
      uiWorkspace: { openSession },
    });
    runtimes.push(runtime);

    expect(runtime.moveSubagent("next")).toBe(true);
    expect(runtime.moveSubagent("next")).toBe(true);
    expect(runtime.moveSubagent("next")).toBe(true);
    expect(openSession.mock.calls.map(call => (call[0] as { childSessionId: string }).childSessionId)).toEqual([
      "child-b",
      "child-c",
      "child-a",
    ]);
  });

  it("closes the panel when returning to the parent agent", () => {
    const dom = new JSDOM("<!doctype html><body><div data-subagent-panel></div></body>");
    const panel = dom.window.document.querySelector("[data-subagent-panel]")!;
    dom.window.document.addEventListener("keydown", event => {
      if (event.key === "Escape") panel.remove();
    });
    const openSession = vi.fn();
    const runtime = createNavigationRuntime({
      document: dom.window.document,
      currentSessionId: () => "child-b",
      sessions: {
        list: { getSnapshot: () => ({ byId: {
          root: { id: "root" },
          "child-b": { id: "child-b", parentId: "root", origin: "subagent" },
        } }) },
      },
      uiWorkspace: { openSession },
    });
    runtimes.push(runtime);

    expect(runtime.goParent(false)).toBe(true);
    expect(openSession).toHaveBeenCalledWith("root");
    expect(dom.window.document.querySelector("[data-subagent-panel]")).toBeNull();
  });

  it("moves to a sibling agent and reopens after the old panel is unmounted", () => {
    vi.useFakeTimers();
    const dom = new JSDOM("<!doctype html><body><div data-subagent-panel></div></body>");
    const oldPanel = dom.window.document.querySelector("[data-subagent-panel]")!;
    const reopened = vi.fn();
    const openSession = vi.fn(() => {
      globalThis.setTimeout(() => {
        oldPanel.remove();
        const root = dom.window.document.createElement("div");
        root.dataset.subagentAction = "";
        const trigger = dom.window.document.createElement("button");
        trigger.setAttribute("aria-haspopup", "dialog");
        trigger.addEventListener("keydown", () => {
          reopened();
          const panel = dom.window.document.createElement("div");
          panel.dataset.subagentPanel = "";
          dom.window.document.body.append(panel);
        });
        root.append(trigger);
        dom.window.document.body.append(root);
      }, 16);
    });
    const runtime = createNavigationRuntime({
      document: dom.window.document,
      currentSessionId: () => "child-a",
      sessions: {
        list: { getSnapshot: () => ({
          byId: {
            root: { id: "root" },
            "child-a": { id: "child-a", parentId: "root", origin: "subagent" },
            "child-b": { id: "child-b", parentId: "root", origin: "subagent" },
          },
          projectionsBySession: {
            root: { values: { subagentCatalog: [
              { id: "child-a", mode: "continuable" },
              { id: "child-b", mode: "one-shot" },
            ] } },
          },
        }) },
      },
      uiWorkspace: { openSession },
    });
    runtimes.push(runtime);

    expect(runtime.moveSubagent("next")).toBe(true);
    expect(openSession).toHaveBeenCalledWith({
      parentSessionId: "root",
      childSessionId: "child-b",
      mode: "one-shot",
    });
    vi.runAllTimers();
    expect(reopened).toHaveBeenCalledOnce();
    expect(dom.window.document.querySelector("[data-subagent-panel]")).not.toBeNull();
    vi.useRealTimers();
  });
});

describe("change-request panel runtime", () => {
  it("toggles through the panel's own header button", () => {
    const dom = new JSDOM("<!doctype html><body></body>");
    const button = dom.window.document.createElement("button");
    button.setAttribute("data-forge-header", "");
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
    });
    dom.window.document.body.append(button);
    const { runtime } = runtimeFor(dom.window.document, "a");

    expect(runtime.toggleForgePanel()).toBe(true);
    expect(button.getAttribute("aria-pressed")).toBe("true");
    expect(runtime.toggleForgePanel()).toBe(true);
    expect(button.getAttribute("aria-pressed")).toBe("false");
  });

  it("does nothing when the Session has no header entry", () => {
    const dom = new JSDOM("<!doctype html><body></body>");
    const { runtime } = runtimeFor(dom.window.document, "a");

    expect(runtime.toggleForgePanel()).toBe(false);
  });

  it("leaves a hidden header entry alone", () => {
    const dom = new JSDOM("<!doctype html><body></body>");
    const button = dom.window.document.createElement("button");
    button.setAttribute("data-forge-header", "");
    button.style.display = "none";
    const click = vi.spyOn(button, "click");
    dom.window.document.body.append(button);
    const { runtime } = runtimeFor(dom.window.document, "a");

    expect(runtime.toggleForgePanel()).toBe(false);
    expect(click).not.toHaveBeenCalled();
  });
});
