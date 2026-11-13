// @vitest-environment jsdom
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

function harness() {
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
        modes.set(mode.id, mode);
        return () => { modes.delete(mode.id); };
      },
      registerCommand: command => {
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
