import { describe, expect, it, vi } from "vitest";

import type { FavoriteCommandPanelMode, FavoritePanelCommand } from "../src/client/contracts.ts";
import { apply, type ClientContextLike } from "../src/client/entry.ts";
import { ZH } from "../src/client/locales.ts";

function harness(overrides: Partial<ClientContextLike> = {}) {
  const modes = new Map<string, FavoriteCommandPanelMode>();
  const commands = new Map<string, FavoritePanelCommand>();
  const ctx: ClientContextLike = {
    commandPanel: {
      registerMode: mode => {
        if (modes.has(mode.id)) throw new Error(`duplicate mode: ${mode.id}`);
        modes.set(mode.id, mode);
        return () => { modes.delete(mode.id); };
      },
      registerCommand: command => {
        if (commands.has(command.id)) throw new Error(`duplicate command: ${command.id}`);
        commands.set(command.id, command);
        return () => { commands.delete(command.id); };
      },
    },
    workbench: { openViewOrSwitch: () => ({ opened: true, focused: true }) },
    locale: {
      register: () => () => {},
      bind: () => key => ZH[key] ?? key,
    },
    remote: { favStorage: { list: async () => ({ configPath: "/home/tester/favorites.json", document: [] }) } },
    sessions: { list: { getSnapshot: () => ({ byId: {} }) } },
    ...overrides,
  };
  return { ctx, modes, commands };
}

describe("favorite client registration", () => {
  it("registers one fav mode and edit command across repeated apply and disposal", () => {
    const { ctx, modes, commands } = harness();

    const first = apply(ctx);
    const second = apply(ctx);

    expect(modes.size).toBe(1);
    expect(commands.size).toBe(1);
    expect(modes.get("fav")).toMatchObject({
      prefix: "fav ",
      label: "收藏",
      placeholder: "搜索收藏",
      empty: "没有收藏",
      interaction: "paths",
    });
    expect(commands.get("fav.edit")).toMatchObject({ category: "收藏", label: "编辑收藏项目" });

    first();
    expect(modes.size).toBe(1);
    expect(commands.size).toBe(1);
    second();
    second();
    expect(modes.size).toBe(0);
    expect(commands.size).toBe(0);
  });

  it("opens the current favorites config in fs-explorer and closes after success", async () => {
    const openViewOrSwitch = vi.fn(() => ({ opened: true, focused: true }));
    const { ctx, commands } = harness({
      workbench: { openViewOrSwitch },
      remote: {
        favStorage: {
          list: async () => ({
            ok: true,
            value: { configPath: "/home/tester/.data/favorites.json", document: [] },
          }),
        },
      },
    });
    const dispose = apply(ctx);
    const command = commands.get("fav.edit");
    if (command === undefined) throw new Error("fav.edit was not registered");
    const close = vi.fn();
    const notify = vi.fn();

    await command.run({ close, notify });

    expect(openViewOrSwitch).toHaveBeenCalledWith("fs-explorer", "abs:/home/tester/.data/favorites.json");
    expect(close).toHaveBeenCalledTimes(1);
    expect(notify).not.toHaveBeenCalled();
    dispose();
  });

  it("reports a list failure instead of closing silently", async () => {
    const openViewOrSwitch = vi.fn(() => ({ opened: true, focused: true }));
    const { ctx, commands } = harness({
      workbench: { openViewOrSwitch },
      remote: { favStorage: { list: async () => { throw new Error("收藏配置读取失败"); } } },
    });
    const dispose = apply(ctx);
    const close = vi.fn();
    const notify = vi.fn();

    await commands.get("fav.edit")?.run({ close, notify });

    expect(notify).toHaveBeenCalledWith(expect.stringContaining("编辑收藏项目失败"), "error");
    expect(notify).toHaveBeenCalledWith(expect.stringContaining("收藏配置读取失败"), "error");
    expect(openViewOrSwitch).not.toHaveBeenCalled();
    expect(close).not.toHaveBeenCalled();
    dispose();
  });

  it("reports a missing workbench in Chinese", async () => {
    const { ctx, commands } = harness({ workbench: null });
    const dispose = apply(ctx);
    const close = vi.fn();
    const notify = vi.fn();

    await commands.get("fav.edit")?.run({ close, notify });

    expect(notify).toHaveBeenCalledWith(expect.stringContaining("工作台不可用"), "error");
    expect(close).not.toHaveBeenCalled();
    dispose();
  });

  it("reports an unavailable fs-explorer view", async () => {
    const { ctx, commands } = harness({
      workbench: { openViewOrSwitch: () => ({ opened: false, focused: false }) },
    });
    const dispose = apply(ctx);
    const close = vi.fn();
    const notify = vi.fn();

    await commands.get("fav.edit")?.run({ close, notify });

    expect(notify).toHaveBeenCalledWith(expect.stringContaining("文件面板不可用"), "error");
    expect(close).not.toHaveBeenCalled();
    dispose();
  });
});
