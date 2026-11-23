import { describe, expect, it, vi } from "vitest";

import { registerWorkbenchCommands, runWorkbenchCommand, type ShortcutCommandRegistration } from "../src/client/commands.ts";
import { createWorkbenchService } from "../src/client/service.ts";

/**
 * The translate seat the tests use. The no-session reason comes from the
 * dictionary now, so a key passthrough would hide the string under test.
 */
const translate = (key: string): string => (key === "command.noSession" ? "请先选择会话" : key);

function harness() {
  const registered: ShortcutCommandRegistration[] = [];
  const shortcuts = {
    register(command: ShortcutCommandRegistration) {
      registered.push(command);
      return () => {};
    },
  };
  const service = createWorkbenchService({ get: () => undefined });
  return { registered, shortcuts, service };
}

describe("workbench command registration", () => {
  it("registers the three global commands with desktop-only defaults", () => {
    const { registered, shortcuts, service } = harness();
    registerWorkbenchCommands(shortcuts, service, translate);
    expect(registered.map(command => command.id)).toEqual([
      "workbench.files.toggle",
      "workbench.git.toggle",
      "workbench.term.toggle",
    ]);
    for (const command of registered) {
      expect(Object.keys(command.defaults)).toEqual(["desktop:macos", "desktop:windows", "desktop:linux"]);
    }
  });

  it("opens the matching conversation view for files and Git", () => {
    const ctx = {
      get: (name: string) =>
        name === "uiSession" ? { adapter: { current: { getSnapshot: () => ({ key: "s1" }) } } } : undefined,
    };
    const service = createWorkbenchService(ctx);
    const opened: string[] = [];
    service.views.bind("s1", id => opened.push(id));
    const { registered, shortcuts } = harness();
    registerWorkbenchCommands(shortcuts, service, translate);
    const files = registered.find(command => command.id === "workbench.files.toggle");
    const resolution = files?.resolve({ region: "page", modal: null, target: null });
    expect(resolution?.status).toBe("handled");
    if (resolution?.status === "handled") resolution.run();
    expect(opened).toEqual(["fs-explorer"]);
  });

  it("blocks view commands without a current session", () => {
    const { registered, shortcuts, service } = harness();
    registerWorkbenchCommands(shortcuts, service, translate);
    const git = registered.find(command => command.id === "workbench.git.toggle");
    expect(git?.resolve({ region: "page", modal: null, target: null })).toEqual({
      status: "blocked",
      reason: "请先选择会话",
    });
  });

  it("toggles the terminal dock without a session", () => {
    const { registered, shortcuts, service } = harness();
    registerWorkbenchCommands(shortcuts, service, translate);
    const terminal = registered.find(command => command.id === "workbench.term.toggle");
    const resolution = terminal?.resolve({ region: "page", modal: null, target: null });
    expect(resolution?.status).toBe("handled");
    if (resolution?.status === "handled") resolution.run();
    expect(service.dockVisible()).toBe(true);
  });

  it("switches through the host tab when no seam binding exists", () => {
    // The host hands `openView` out only while the View More menu is mounted, so
    // a chord pressed with the menu closed has no seam. The command has to reach
    // the tab the host renders, or the chord is a key that does nothing.
    const ctx = {
      get: (name: string) =>
        name === "uiSession" ? { adapter: { current: { getSnapshot: () => ({ key: "s1" }) } } } : undefined,
    };
    const service = createWorkbenchService(ctx);
    const clicked: string[] = [];
    const tab = {
      textContent: "文件",
      getAttribute: () => null,
      click: () => clicked.push("tab"),
    };
    (globalThis as { document?: unknown }).document = {
      querySelector: () => null,
      querySelectorAll: () => [tab],
    };
    try {
      const { registered, shortcuts } = harness();
      registerWorkbenchCommands(shortcuts, service, translate);
      const files = registered.find(command => command.id === "workbench.files.toggle");
      const resolution = files?.resolve({ region: "page", modal: null, target: null });
      expect(resolution?.status).toBe("handled");
      if (resolution?.status === "handled") resolution.run();
      expect(clicked).toEqual(["tab"]);
    } finally {
      delete (globalThis as { document?: unknown }).document;
    }
  });

  it("runs the same opener whether the chord or the command menu asked", () => {
    const ctx = {
      get: (name: string) =>
        name === "uiSession" ? { adapter: { current: { getSnapshot: () => ({ key: "s1" }) } } } : undefined,
    };
    const service = createWorkbenchService(ctx);
    const opened: string[] = [];
    service.views.bind("s1", id => opened.push(id));

    expect(runWorkbenchCommand("workbench.files.toggle", service)).toBe(true);
    expect(opened).toEqual(["fs-explorer"]);
  });

  it("flips the observable dock switch from the terminal command", () => {
    const service = createWorkbenchService({ get: () => undefined });
    const seen: boolean[] = [];
    service.dockVisibility.subscribe(visible => seen.push(visible));
    runWorkbenchCommand("workbench.term.toggle", service);
    expect(seen).toEqual([true]);
    runWorkbenchCommand("workbench.term.toggle", service);
    expect(seen).toEqual([true, false]);
  });

  it("keeps registering after one host rejection", () => {
    const service = createWorkbenchService({ get: () => undefined });
    const onError = vi.fn();
    let first = true;
    const shortcuts = {
      register() {
        if (first) {
          first = false;
          throw new Error("conflict");
        }
        return () => {};
      },
    };
    registerWorkbenchCommands(shortcuts, service, translate, onError);
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError.mock.calls[0]?.[0]).toContain("workbench.files.toggle");
  });
});
