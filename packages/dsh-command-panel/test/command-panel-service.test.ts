import { describe, expect, it, vi } from "vitest";

import {
  createCommandPanelRegistry,
  type CommandPanelMode,
} from "../src/client/service.ts";

function mode(id = "fav"): CommandPanelMode {
  return {
    id,
    prefix: `${id} `,
    label: "收藏",
    placeholder: "搜索收藏",
    empty: "没有收藏",
    load: () => ({ rows: [], status: "ready" }),
  };
}

describe("command panel mode registry", () => {
  it("registers, opens and unregisters a mode through the public service", () => {
    const open = vi.fn();
    const refresh = vi.fn();
    const registry = createCommandPanelRegistry({ open, refresh });

    const unregister = registry.registerMode(mode());
    expect(registry.modes().map(entry => entry.id)).toEqual(["fav"]);
    expect(registry.open("fav")).toBe(true);
    expect(open).toHaveBeenCalledExactlyOnceWith("fav");

    unregister();
    unregister();
    expect(registry.modes()).toEqual([]);
    expect(registry.open("fav")).toBe(false);
    expect(open).toHaveBeenCalledTimes(1);
    expect(registry.open("navigate")).toBe(true);
    expect(open).toHaveBeenLastCalledWith("navigate");
  });

  it("registers and unregisters runtime commands by their stable id", () => {
    const registry = createCommandPanelRegistry({ open: vi.fn(), refresh: vi.fn() });
    const command = {
      id: "fav.add",
      category: "收藏",
      label: "添加收藏",
      run: vi.fn(),
    };

    const unregister = registry.registerCommand(command);
    expect(registry.commands().map(entry => entry.id)).toEqual(["fav.add"]);

    unregister();
    unregister();
    expect(registry.commands()).toEqual([]);
  });

  it("refuses duplicate or built-in registrations instead of shadowing them", () => {
    const registry = createCommandPanelRegistry({ open: vi.fn(), refresh: vi.fn() });
    registry.registerMode(mode());
    expect(() => registry.registerMode(mode())).toThrow(/already registered/u);
    expect(() => registry.registerMode(mode("navigate"))).toThrow(/reserved/u);
    expect(registry.modes()).toHaveLength(1);

    const command = { id: "fav.add", category: "收藏", label: "添加收藏", run: vi.fn() };
    registry.registerCommand(command);
    expect(() => registry.registerCommand(command)).toThrow(/already registered/u);
    expect(registry.commands()).toEqual([command]);
  });
});
