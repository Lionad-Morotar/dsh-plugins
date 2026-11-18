import { describe, expect, it, vi } from "vitest";

import {
  navigationShortcutCommands,
  registerNavigationShortcuts,
  type ShortcutRegistryLike,
} from "../src/client/shortcuts.ts";
import type { NavigationRuntime } from "../src/client/navigation-runtime.ts";

function navigation(): NavigationRuntime {
  return {
    navigateSession: vi.fn(() => true),
    openSubagentPanel: vi.fn(() => true),
    moveSubagent: vi.fn(() => true),
    goParent: vi.fn(() => true),
    isSubagentPanelOpen: vi.fn(() => false),
    cancelSubagentReopen: vi.fn(),
    toggleForgePanel: vi.fn(() => true),
    dispose: vi.fn(),
  };
}

describe("navigation shortcut declarations", () => {
  it("ships the eight defaults without executing during resolve", () => {
    const runtime = navigation();
    const commands = navigationShortcutCommands(runtime);
    expect(commands).toHaveLength(8);
    expect(commands.map(command => command.id)).toEqual([
      "better.session.previous",
      "better.session.next",
      "better.workspace.previous",
      "better.workspace.next",
      "better.subagent.open",
      "better.subagent.parent",
      "better.subagent.root",
      "better.forge.toggle",
    ]);
    expect(commands[0]?.defaults["desktop:macos"]).toEqual({
      code: "ArrowUp",
      modifiers: ["meta", "shift"],
    });
    expect(runtime.navigateSession).not.toHaveBeenCalled();
    const resolution = commands[0]?.resolve({ modal: null });
    expect(resolution?.status).toBe("handled");
    expect(runtime.navigateSession).not.toHaveBeenCalled();
    resolution?.run?.();
    expect(runtime.navigateSession).toHaveBeenCalledWith("previous", false);
  });

  it("binds Control+] to the change-request panel on macOS", () => {
    const runtime = navigation();
    const command = navigationShortcutCommands(runtime)[7]!;
    expect(command.label()).toBe("开关变更请求");
    expect(command.defaults).toEqual({
      "desktop:macos": { code: "BracketRight", modifiers: ["primary"] },
    });
    const resolution = command.resolve({ modal: null });
    expect(resolution.status).toBe("handled");
    expect(runtime.toggleForgePanel).not.toHaveBeenCalled();
    resolution.run?.();
    expect(runtime.toggleForgePanel).toHaveBeenCalledOnce();
  });

  it("passes through an active modal", () => {
    const runtime = navigation();
    const command = navigationShortcutCommands(runtime)[4]!;
    expect(command.resolve({ modal: "settings" })).toEqual({ status: "pass" });
    expect(runtime.openSubagentPanel).not.toHaveBeenCalled();
  });

  it("disposes accepted registrations and tolerates a rejected one", () => {
    const disposers = Array.from({ length: 8 }, () => vi.fn());
    let count = 0;
    const registry: ShortcutRegistryLike = {
      register: () => {
        if (count === 2) {
          count += 1;
          throw new Error("conflict");
        }
        const dispose = disposers[count]!;
        count += 1;
        return dispose;
      },
    };
    const runtime = navigation();
    const errors: string[] = [];
    const dispose = registerNavigationShortcuts(registry, runtime, (_error, id) => errors.push(id));
    dispose();
    expect(errors).toEqual(["better.workspace.previous"]);
    expect(disposers.filter(disposer => disposer.mock.calls.length === 1)).toHaveLength(7);
    expect(disposers[2]?.mock.calls).toHaveLength(0);
  });
});
