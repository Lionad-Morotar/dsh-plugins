// @vitest-environment jsdom: one window only; no test bundle crosses windows, and runtime React comes from the host loader.
import * as React from "react";
import { act } from "react";
import * as ReactDOM from "react-dom";
import * as ReactDOMClient from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { FavoriteCommandPanelMode, FavoritePanelCommand } from "../src/client/contracts.ts";
import { apply, boot, type ClientContextLike } from "../src/client/entry.ts";
import { ZH } from "../src/client/locales.ts";
import type { AddFavoriteRequest } from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

Object.defineProperty(HTMLFormElement.prototype, "requestSubmit", {
  configurable: true,
  writable: true,
  value(this: HTMLFormElement) {
    this.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  },
});

boot(specifier => {
  if (specifier === "react") return React;
  if (specifier === "react-dom") return ReactDOM;
  if (specifier === "react-dom/client") return ReactDOMClient;
  if (specifier === "@deepseek-ai/dsh-client-ui-primitives") return { useModalLayer: () => undefined };
  throw new Error(`unexpected platform module ${specifier}`);
});

function harness(overrides: Partial<ClientContextLike> = {}) {
  const modes = new Map<string, FavoriteCommandPanelMode>();
  const commands = new Map<string, FavoritePanelCommand>();
  const add = vi.fn(async (request: AddFavoriteRequest) => ({
    configPath: "/home/tester/.data/dsh-fav-explorer/favorites.json",
    document: [{ label: "工作", children: [{ label: request.label, resourcePath: request.resourcePath }] }],
    item: { label: request.label, resourcePath: request.resourcePath },
    added: true,
  }));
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
    remote: { favStorage: { list: async () => ({ configPath: "/home/tester/favorites.json", document: [] }), add } },
    sessions: { list: { getSnapshot: () => ({ byId: {} }) } },
    ...overrides,
  };
  return { ctx, modes, commands, add };
}

async function type(testId: string, value: string): Promise<void> {
  const input = document.querySelector<HTMLInputElement>(`[data-testid="${testId}"]`);
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  if (input === null || setter === undefined) throw new Error(`missing input ${testId}`);
  await act(async () => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

const disposers: (() => void)[] = [];
afterEach(async () => {
  for (const dispose of disposers.splice(0)) await act(async () => dispose());
  document.body.innerHTML = "";
});

function createViewFocusFake() {
  let waiting: { view: string; focus: string } | undefined;
  const calls: string[] = [];
  return {
    calls,
    pending: () => waiting,
    viewFocus: {
      request(view: string, focus: string) {
        calls.push(`request:${view}:${focus}`);
        waiting = { view, focus };
      },
      pending: () => waiting,
      take(view: string) {
        calls.push(`take:${view}`);
        if (waiting?.view !== view) return undefined;
        const focus = waiting.focus;
        waiting = undefined;
        return focus;
      },
    },
  };
}

describe("favorite add command", () => {
  it("closes the palette, adds through the form, refreshes and notifies", async () => {
    const { ctx, commands, add } = harness();
    const dispose = apply(ctx);
    disposers.push(dispose);
    const command = commands.get("fav.add");
    if (command === undefined) throw new Error("fav.add was not registered");
    const close = vi.fn();
    const refresh = vi.fn();
    const notify = vi.fn();

    await act(async () => command.run({ close, refresh, notify }));
    expect(close).toHaveBeenCalledTimes(1);
    expect(document.querySelector('[data-testid="fav-add-dialog"]')).not.toBeNull();

    await type("fav-add-group", "工作/文档");
    await type("fav-add-label", "新规范");
    await type("fav-add-resource", "missing/spec.md");
    await act(async () => {
      document.querySelector<HTMLButtonElement>('[data-testid="fav-add-submit"]')?.click();
    });

    expect(add).toHaveBeenCalledWith(
      { group: "工作/文档", label: "新规范", resourcePath: "missing/spec.md" },
      expect.any(AbortSignal),
    );
    expect(document.querySelector('[data-testid="fav-add-dialog"]')).toBeNull();
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(notify).toHaveBeenCalledWith("已添加收藏：新规范", "info");
  });

  it("disposes an open form on reapply and keeps stale disposers isolated", async () => {
    const { ctx, commands } = harness();
    const first = apply(ctx);
    disposers.push(first);
    const context = { close: vi.fn(), refresh: vi.fn(), notify: vi.fn() };
    await act(async () => commands.get("fav.add")?.run(context));
    expect(document.querySelector('[data-testid="fav-add-dialog"]')).not.toBeNull();

    const second = await act(async () => apply(ctx));
    disposers.push(second);
    expect(document.querySelector('[data-testid="fav-add-dialog"]')).toBeNull();
    expect(commands.size).toBe(2);

    await act(async () => first());
    expect(commands.size).toBe(2);
    await act(async () => commands.get("fav.add")?.run(context));
    expect(document.querySelector('[data-testid="fav-add-dialog"]')).not.toBeNull();

    await act(async () => second());
    expect(document.querySelector('[data-testid="fav-add-dialog"]')).toBeNull();
    expect(commands.size).toBe(0);
  });
});

describe("favorite client registration", () => {
  it("registers one fav mode and edit command across repeated apply and disposal", () => {
    const { ctx, modes, commands } = harness();

    const first = apply(ctx);
    const second = apply(ctx);

    expect(modes.size).toBe(1);
    expect(commands.size).toBe(2);
    expect(modes.get("fav")).toMatchObject({
      prefix: "fav ",
      label: "收藏",
      placeholder: "搜索收藏",
      empty: "没有收藏",
      interaction: "paths",
    });
    expect(commands.get("fav.edit")).toMatchObject({ category: "收藏", label: "编辑收藏项目" });
    expect(commands.get("fav.add")).toMatchObject({ category: "收藏", label: "添加收藏项目" });

    first();
    expect(modes.size).toBe(1);
    expect(commands.size).toBe(2);
    second();
    second();
    expect(modes.size).toBe(0);
    expect(commands.size).toBe(0);
  });

  it("opens the current favorites config in fs-explorer and closes after success", async () => {
    const queue = createViewFocusFake();
    const openViewOrSwitch = vi.fn(() => ({ opened: true, focused: true }));
    const { ctx, commands } = harness({
      workbench: { openViewOrSwitch, viewFocus: queue.viewFocus },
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

    await command.run({ close, notify, refresh: vi.fn() });

    expect(openViewOrSwitch).toHaveBeenCalledWith("fs-explorer", "abs:/home/tester/.data/favorites.json");
    expect(queue.calls).toEqual([
      "request:fs-explorer:abs:/home/tester/.data/favorites.json",
      "take:fs-explorer",
    ]);
    expect(queue.pending()).toBeUndefined();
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

    await commands.get("fav.edit")?.run({ close, notify, refresh: vi.fn() });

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

    await commands.get("fav.edit")?.run({ close, notify, refresh: vi.fn() });

    expect(notify).toHaveBeenCalledWith(expect.stringContaining("工作台不可用"), "error");
    expect(close).not.toHaveBeenCalled();
    dispose();
  });

  it("reports an unavailable fs-explorer view", async () => {
    const queue = createViewFocusFake();
    const { ctx, commands } = harness({
      workbench: { openViewOrSwitch: () => ({ opened: false, focused: false }), viewFocus: queue.viewFocus },
    });
    const dispose = apply(ctx);
    const close = vi.fn();
    const notify = vi.fn();

    await commands.get("fav.edit")?.run({ close, notify, refresh: vi.fn() });

    expect(notify).toHaveBeenCalledWith(
      "编辑收藏项目失败：dsh-fav-explorer: 文件面板不可用，无法打开收藏配置（/home/tester/favorites.json）",
      "error",
    );
    expect(queue.calls).toEqual([
      "request:fs-explorer:abs:/home/tester/favorites.json",
      "take:fs-explorer",
    ]);
    expect(queue.pending()).toBeUndefined();
    expect(close).not.toHaveBeenCalled();
    dispose();
  });

  it("leaves edit focus queued when fs-explorer is already mounted but not focused", async () => {
    const queue = createViewFocusFake();
    const openViewOrSwitch = vi.fn(() => ({ opened: true, focused: false }));
    const { ctx, commands } = harness({
      workbench: { openViewOrSwitch, viewFocus: queue.viewFocus },
      remote: {
        favStorage: {
          list: async () => ({ configPath: "/home/tester/.data/favorites.json", document: [] }),
        },
      },
    });
    const dispose = apply(ctx);
    const close = vi.fn();

    await commands.get("fav.edit")?.run({ close, notify: vi.fn(), refresh: vi.fn() });

    const focus = "abs:/home/tester/.data/favorites.json";
    expect(queue.calls).toEqual([`request:fs-explorer:${focus}`]);
    expect(openViewOrSwitch).toHaveBeenCalledWith("fs-explorer", focus);
    expect(queue.pending()).toEqual({ view: "fs-explorer", focus });
    expect(close).toHaveBeenCalledTimes(1);
    dispose();
  });
});
