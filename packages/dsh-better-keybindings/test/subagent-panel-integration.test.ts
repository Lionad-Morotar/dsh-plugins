import { JSDOM } from "jsdom";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createApp, type KeysWindow } from "../src/client/app.ts";
import { createNavigationRuntime } from "../src/client/navigation-runtime.ts";

const cleanups: Array<() => void> = [];

afterEach(() => {
  while (cleanups.length > 0) cleanups.pop()?.();
  vi.useRealTimers();
});

function mountPanel(switchDelay = 16) {
  vi.useFakeTimers();
  const dom = new JSDOM("<!doctype html><html><body></body></html>", { url: "http://127.0.0.1/" });
  const document = dom.window.document;
  let current = "agent-a";
  let pendingOpen = false;
  const renderPanel = () => {
    const panel = document.createElement("div");
    panel.dataset.subagentPanel = "";
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      panel.remove();
      document.removeEventListener("keydown", dismiss);
    };
    // The host installs its document Escape listener in a post-render effect.
    setTimeout(() => {
      if (panel.isConnected) document.addEventListener("keydown", dismiss);
    }, 8);
    for (const name of ["agent-a", "agent-b", "agent-c"]) {
      const row = document.createElement("div");
      row.setAttribute("role", "treeitem");
      if (name === current) row.setAttribute("aria-current", "true");
      row.textContent = name;
      row.addEventListener("click", () => {
        setTimeout(() => {
          current = name;
          panel.remove();
          document.removeEventListener("keydown", dismiss);
          triggerRoot.remove();
          triggerRoot = mountTrigger();
        }, switchDelay);
      });
      panel.append(row);
    }
    document.body.append(panel);
  };
  function mountTrigger(): HTMLDivElement {
    const root = document.createElement("div");
    root.dataset.subagentAction = "";
    const trigger = document.createElement("button");
    trigger.setAttribute("aria-haspopup", "dialog");
    const open = () => {
      if (pendingOpen) return;
      pendingOpen = true;
      setTimeout(() => {
        pendingOpen = false;
        renderPanel();
      }, 16);
    };
    trigger.addEventListener("keydown", event => {
      if (event.key === "ArrowDown") open();
    });
    trigger.addEventListener("click", open);
    root.append(trigger);
    document.body.append(root);
    return root;
  }
  let triggerRoot = mountTrigger();
  const navigation = createNavigationRuntime({
    document,
    currentSessionId: () => current,
    sessions: { list: { getSnapshot: () => ({ byId: {
      root: { id: "root" },
      "agent-a": { id: "agent-a", parentId: "root", origin: "subagent" },
      "agent-b": { id: "agent-b", parentId: "root", origin: "subagent" },
      "agent-c": { id: "agent-c", parentId: "root", origin: "subagent" },
    } }) } },
    uiWorkspace: { openSession: target => {
      if (typeof target === "string") current = target;
    } },
  });
  const disposeApp = createApp({
    window: dom.window as unknown as KeysWindow,
    navigation,
    platform: "macos",
    pointerElementAt: () => null,
  }).apply();
  cleanups.push(() => {
    disposeApp();
    navigation.dispose();
    dom.window.close();
  });
  renderPanel();

  return {
    document,
    key(key: string, options: KeyboardEventInit = {}) {
      document.body.dispatchEvent(new dom.window.KeyboardEvent("keydown", {
        key, bubbles: true, cancelable: true, ...options,
      }));
    },
    current: () => current,
  };
}

describe("subagent panel and navigation listener integration", () => {
  it("keeps the panel visible with the selected agent after switching", () => {
    const host = mountPanel();
    host.key("ArrowDown");
    vi.advanceTimersByTime(800);
    expect(host.current()).toBe("agent-b");
    expect(host.document.querySelector('[data-subagent-panel] [aria-current="true"]')?.textContent).toBe("agent-b");
  });

  it("keeps the panel visible when an agent is selected with the pointer", () => {
    const host = mountPanel();
    const target = [...host.document.querySelectorAll<HTMLElement>('[data-subagent-panel] [role="treeitem"]')]
      .find(row => row.textContent === "agent-b");
    target?.click();
    vi.advanceTimersByTime(800);
    expect(host.current()).toBe("agent-b");
    expect(host.document.querySelector('[data-subagent-panel] [aria-current="true"]')?.textContent).toBe("agent-b");
  });

  it("does not treat a branch disclosure click as a conversation switch", () => {
    const host = mountPanel();
    const row = host.document.querySelector('[data-subagent-panel] [aria-current="true"]')!;
    const disclosure = host.document.createElement("button");
    disclosure.addEventListener("click", event => event.stopPropagation());
    row.append(disclosure);
    disclosure.click();
    host.key("ArrowDown");
    vi.advanceTimersByTime(800);
    expect(host.current()).toBe("agent-b");
    expect(host.document.querySelector('[data-subagent-panel] [aria-current="true"]')?.textContent).toBe("agent-b");
  });

  it("keeps the panel visible through repeated cycling in both directions", () => {
    const host = mountPanel();
    for (const [key, expected] of [
      ["ArrowDown", "agent-b"],
      ["ArrowDown", "agent-c"],
      ["ArrowDown", "agent-a"],
      ["ArrowUp", "agent-c"],
    ] as const) {
      host.key(key);
      vi.advanceTimersByTime(100);
      expect(host.current()).toBe(expected);
      expect(host.document.querySelector('[data-subagent-panel] [aria-current="true"]')?.textContent).toBe(expected);
    }
  });

  it("restores the panel even when the previous conversation takes longer to unmount", () => {
    const host = mountPanel(700);
    host.key("ArrowDown");
    vi.advanceTimersByTime(1500);
    expect(host.current()).toBe("agent-b");
    expect(host.document.querySelector('[data-subagent-panel] [aria-current="true"]')?.textContent).toBe("agent-b");
  });

  it("honors Escape while the panel is being restored", async () => {
    const host = mountPanel();
    host.key("ArrowDown");
    vi.advanceTimersByTime(32);
    host.key("Escape");
    await vi.advanceTimersByTimeAsync(1000);
    expect(host.current()).toBe("agent-b");
    expect(host.document.querySelector("[data-subagent-panel]")).toBeNull();
  });

  it("returns to the parent without a pending restore reopening the panel", async () => {
    const host = mountPanel();
    host.key("ArrowDown");
    vi.advanceTimersByTime(32);
    host.key("u", { metaKey: true, shiftKey: true });
    await vi.advanceTimersByTimeAsync(1000);
    expect(host.current()).toBe("root");
    expect(host.document.querySelector("[data-subagent-panel]")).toBeNull();
  });

  it("allows Command+U to reopen the panel after Escape cancels an in-flight restore", async () => {
    const host = mountPanel();
    host.key("ArrowDown");
    vi.advanceTimersByTime(32);
    host.key("Escape");
    host.key("u", { metaKey: true });
    await vi.advanceTimersByTimeAsync(1000);
    expect(host.document.querySelectorAll("[data-subagent-panel]")).toHaveLength(1);
    expect(host.document.querySelector('[data-subagent-panel] [aria-current="true"]')?.textContent).toBe("agent-b");
  });

  it("allows the trigger to reopen the panel after Escape cancels an in-flight restore", async () => {
    const host = mountPanel();
    host.key("ArrowDown");
    vi.advanceTimersByTime(32);
    host.key("Escape");
    host.document.querySelector<HTMLButtonElement>('[data-subagent-action] button')?.click();
    await vi.advanceTimersByTimeAsync(1000);
    expect(host.document.querySelectorAll("[data-subagent-panel]")).toHaveLength(1);
    expect(host.document.querySelector('[data-subagent-panel] [aria-current="true"]')?.textContent).toBe("agent-b");
  });

  it("keeps an already open panel visible when Command+U is pressed", () => {
    const host = mountPanel();
    host.key("u", { metaKey: true });
    vi.advanceTimersByTime(100);
    expect(host.document.querySelectorAll("[data-subagent-panel]")).toHaveLength(1);
    expect(host.document.querySelector('[data-subagent-panel] [aria-current="true"]')?.textContent).toBe("agent-a");
  });
});
