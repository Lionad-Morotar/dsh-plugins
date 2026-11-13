// @vitest-environment jsdom
import * as React from "react";
import { act } from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { AddFavoriteRequest, AddFavoriteResult } from "../src/shared.ts";
import { createFavoriteAddForm, type FavoriteAddFormDeps } from "../src/client/add-form.ts";
import { ZH } from "../src/client/locales.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

Object.defineProperty(HTMLFormElement.prototype, "requestSubmit", {
  configurable: true,
  writable: true,
  value(this: HTMLFormElement) {
    this.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  },
});

const activeControllers: { dispose(): void }[] = [];

function mount(overrides: Partial<FavoriteAddFormDeps> = {}) {
  const add = vi.fn(async (request: AddFavoriteRequest) => ({
    configPath: "/home/tester/.data/dsh-fav-explorer/favorites.json",
    document: [{ label: "工作", children: [{ label: request.label, resourcePath: request.resourcePath }] }],
    item: { label: request.label, resourcePath: request.resourcePath },
    added: true,
  }));
  const refresh = vi.fn();
  const notify = vi.fn();
  const controller = createFavoriteAddForm({
    React,
    createRoot,
    createPortal,
    add,
    refresh,
    notify,
    t: key => ZH[key] ?? key,
    document,
    ...overrides,
  });
  activeControllers.push(controller);
  return { controller, add, refresh, notify };
}

function field(testId: string): HTMLInputElement {
  const input = document.querySelector<HTMLInputElement>(`[data-testid="${testId}"]`);
  if (input === null) throw new Error(`missing input ${testId}`);
  return input;
}

async function type(input: HTMLInputElement, value: string): Promise<void> {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  if (setter === undefined) throw new Error("input value setter unavailable");
  await act(async () => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function click(testId: string): void {
  const element = document.querySelector<HTMLElement>(`[data-testid="${testId}"]`);
  if (element === null) throw new Error(`missing element ${testId}`);
  element.click();
}

function button(testId: string): HTMLButtonElement {
  const element = document.querySelector<HTMLButtonElement>(`[data-testid="${testId}"]`);
  if (element === null) throw new Error(`missing button ${testId}`);
  return element;
}

async function key(target: HTMLElement, key: string, init: KeyboardEventInit = {}): Promise<void> {
  await act(async () => {
    target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init }));
  });
}

afterEach(async () => {
  for (const controller of activeControllers.splice(0)) {
    await act(async () => controller.dispose());
  }
  document.body.innerHTML = "";
});

describe("favorite add dialog", () => {
  it("opens an accessible dialog with initial group focus and disposes its portal", async () => {
    const previous = document.createElement("button");
    previous.textContent = "打开";
    document.body.append(previous);
    previous.focus();
    const { controller } = mount();

    await act(async () => controller.open());

    const dialog = document.querySelector<HTMLElement>('[data-testid="fav-add-dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute("role")).toBe("dialog");
    expect(dialog?.getAttribute("aria-modal")).toBe("true");
    expect(dialog?.getAttribute("aria-labelledby")).toBe("fav-add-title");
    expect(document.getElementById("fav-add-title")?.textContent).toBe("添加收藏项目");
    expect(document.activeElement).toBe(field("fav-add-group"));
    for (const testId of ["fav-add-group", "fav-add-label", "fav-add-resource"]) {
      const input = field(testId);
      expect(document.querySelector(`label[for="${input.id}"]`)?.textContent).not.toBe("");
    }

    await act(async () => controller.dispose());

    expect(document.querySelector('[data-testid="fav-add-dialog"]')).toBeNull();
    expect(document.querySelector("[data-fav-add-root]")).toBeNull();
    expect(document.activeElement).toBe(previous);
  });

  it("submits the original favorite data, then closes, refreshes and notifies", async () => {
    const { controller, add, refresh, notify } = mount();
    await act(async () => controller.open());
    await type(field("fav-add-group"), " 工作 / 文档 ");
    await type(field("fav-add-label"), " 设计规范 ");
    await type(field("fav-add-resource"), " docs/../spec.md ");

    await act(async () => click("fav-add-submit"));

    expect(add).toHaveBeenCalledTimes(1);
    expect(add).toHaveBeenCalledWith(
      { group: " 工作 / 文档 ", label: " 设计规范 ", resourcePath: " docs/../spec.md " },
      expect.any(AbortSignal),
    );
    expect(document.querySelector('[data-testid="fav-add-dialog"]')).toBeNull();
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(notify).toHaveBeenCalledWith("已添加收藏： 设计规范 ", "info");
  });

  it.each([
    { testId: "fav-add-group", message: "分组不能为空" },
    { testId: "fav-add-label", message: "展示名称不能为空" },
    { testId: "fav-add-resource", message: "地址不能为空" },
  ])("rejects a whitespace-only $testId without writing", async ({ testId, message }) => {
    const { controller, add, refresh, notify } = mount();
    await act(async () => controller.open());
    await type(field("fav-add-group"), "工作");
    await type(field("fav-add-label"), "规范");
    await type(field("fav-add-resource"), "spec.md");
    await type(field(testId), "  \t ");

    await act(async () => click("fav-add-submit"));

    expect(add).not.toHaveBeenCalled();
    expect(document.querySelector('[role="alert"]')?.textContent).toBe(message);
    expect(document.querySelector('[data-testid="fav-add-dialog"]')).not.toBeNull();
    expect(refresh).not.toHaveBeenCalled();
    expect(notify).not.toHaveBeenCalled();
  });

  it("keeps the failed submission in place with a Chinese error", async () => {
    const { controller, refresh, notify } = mount({
      add: async () => { throw new Error("收藏配置无法写入"); },
    });
    await act(async () => controller.open());
    await type(field("fav-add-group"), "工作/文档");
    await type(field("fav-add-label"), "规范");
    await type(field("fav-add-resource"), "missing/spec.md");

    await act(async () => click("fav-add-submit"));

    expect(document.querySelector('[role="alert"]')?.textContent).toBe("添加收藏失败：dsh-fav-explorer: 收藏配置无法写入");
    expect(field("fav-add-group").value).toBe("工作/文档");
    expect(field("fav-add-label").value).toBe("规范");
    expect(field("fav-add-resource").value).toBe("missing/spec.md");
    expect(document.querySelector('[data-testid="fav-add-dialog"]')).not.toBeNull();
    expect(refresh).not.toHaveBeenCalled();
    expect(notify).not.toHaveBeenCalled();
  });

  it("keeps a duplicate open and reports that the favorite already exists", async () => {
    const { controller, refresh, notify } = mount({
      add: async request => ({
        configPath: "/home/tester/.data/dsh-fav-explorer/favorites.json",
        document: [],
        item: { label: request.label, resourcePath: request.resourcePath },
        added: false,
      }),
    });
    await act(async () => controller.open());
    await type(field("fav-add-group"), "工作");
    await type(field("fav-add-label"), "规范");
    await type(field("fav-add-resource"), "spec.md");

    await act(async () => click("fav-add-submit"));

    expect(document.querySelector('[role="alert"]')?.textContent).toBe("该收藏已存在");
    expect(field("fav-add-label").value).toBe("规范");
    expect(document.querySelector('[data-testid="fav-add-dialog"]')).not.toBeNull();
    expect(refresh).not.toHaveBeenCalled();
    expect(notify).not.toHaveBeenCalled();
  });

  it.each([
    { testId: "fav-add-group", value: "工作/修订" },
    { testId: "fav-add-label", value: "修订规范" },
    { testId: "fav-add-resource", value: "revised/spec.md" },
  ])("clears a stale submission error when $testId changes", async ({ testId, value }) => {
    const add = vi.fn(async (request: AddFavoriteRequest) => ({
      configPath: "/home/tester/.data/dsh-fav-explorer/favorites.json",
      document: [],
      item: { label: request.label, resourcePath: request.resourcePath },
      added: false,
    }));
    const { controller } = mount({ add });
    await act(async () => controller.open());
    await type(field("fav-add-group"), "工作");
    await type(field("fav-add-label"), "规范");
    await type(field("fav-add-resource"), "spec.md");
    await act(async () => click("fav-add-submit"));
    expect(document.querySelector('[role="alert"]')?.textContent).toBe("该收藏已存在");

    await type(field(testId), value);

    expect(document.querySelector('[role="alert"]')?.textContent).toBe("");
    expect(field(testId).value).toBe(value);
    expect(add).toHaveBeenCalledTimes(1);
  });

  it("submits on Enter only after IME composition has fully finished", async () => {
    const { controller, add } = mount();
    await act(async () => controller.open());
    await type(field("fav-add-group"), "工作");
    await type(field("fav-add-label"), "规范");
    await type(field("fav-add-resource"), "spec.md");
    const group = field("fav-add-group");

    await act(async () => group.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true })));
    await key(group, "Enter", { isComposing: true, keyCode: 229 });
    expect(add).not.toHaveBeenCalled();

    await act(async () => group.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true })));
    await key(group, "Enter", { keyCode: 13 });
    expect(add).not.toHaveBeenCalled();

    await key(group, "Enter", { keyCode: 13 });
    expect(add).toHaveBeenCalledTimes(1);
  });

  it("cycles Tab through the dialog in both directions", async () => {
    const { controller } = mount();
    await act(async () => controller.open());

    await key(field("fav-add-group"), "Tab");
    expect(document.activeElement).toBe(field("fav-add-label"));
    button("fav-add-submit").focus();
    await key(button("fav-add-submit"), "Tab");
    expect(document.activeElement).toBe(field("fav-add-group"));
    await key(field("fav-add-group"), "Tab", { shiftKey: true });
    expect(document.activeElement).toBe(button("fav-add-submit"));
  });

  it("cancels with Escape without writing and restores prior focus", async () => {
    const previous = document.createElement("button");
    document.body.append(previous);
    previous.focus();
    const { controller, add } = mount();
    await act(async () => controller.open());
    await type(field("fav-add-group"), "工作");

    await key(field("fav-add-group"), "Escape");

    expect(document.querySelector('[data-testid="fav-add-dialog"]')).toBeNull();
    expect(document.querySelector("[data-fav-add-root]")).toBeNull();
    expect(document.activeElement).toBe(previous);
    expect(add).not.toHaveBeenCalled();
  });

  it("disables confirmation and ignores duplicate submits while adding", async () => {
    let resolveAdd: ((result: AddFavoriteResult) => void) | undefined;
    const pending = new Promise<AddFavoriteResult>(resolve => { resolveAdd = resolve; });
    const add = vi.fn(() => pending);
    const { controller } = mount({ add });
    await act(async () => controller.open());
    await type(field("fav-add-group"), "工作");
    await type(field("fav-add-label"), "规范");
    await type(field("fav-add-resource"), "spec.md");

    await act(async () => click("fav-add-submit"));
    expect(button("fav-add-submit").disabled).toBe(true);
    await act(async () => click("fav-add-submit"));
    await key(field("fav-add-group"), "Enter");
    expect(add).toHaveBeenCalledTimes(1);

    await act(async () => {
      if (resolveAdd === undefined) throw new Error("add was not started");
      resolveAdd({
        configPath: "/home/tester/.data/dsh-fav-explorer/favorites.json",
        document: [],
        item: { label: "规范", resourcePath: "spec.md" },
        added: true,
      });
      await pending;
    });
    expect(document.querySelector('[data-testid="fav-add-dialog"]')).toBeNull();
  });

  it("aborts a pending add on cancel and leaves no global keyboard listener", async () => {
    let resolveAdd: ((result: AddFavoriteResult) => void) | undefined;
    let requestSignal: AbortSignal | undefined;
    const pending = new Promise<AddFavoriteResult>(resolve => { resolveAdd = resolve; });
    const add = vi.fn((_request: AddFavoriteRequest, signal?: AbortSignal) => {
      requestSignal = signal;
      return pending;
    });
    const refresh = vi.fn();
    const notify = vi.fn();
    const { controller } = mount({ add, refresh, notify });
    await act(async () => controller.open());
    await type(field("fav-add-group"), "工作");
    await type(field("fav-add-label"), "规范");
    await type(field("fav-add-resource"), "spec.md");
    await act(async () => click("fav-add-submit"));

    await act(async () => click("fav-add-cancel"));
    expect(requestSignal?.aborted).toBe(true);
    expect(document.querySelector("[data-fav-add-root]")).toBeNull();

    await key(document.body, "Enter");
    expect(add).toHaveBeenCalledTimes(1);
    await act(async () => {
      if (resolveAdd === undefined) throw new Error("add was not started");
      resolveAdd({
        configPath: "/home/tester/.data/dsh-fav-explorer/favorites.json",
        document: [],
        item: { label: "规范", resourcePath: "spec.md" },
        added: true,
      });
      await pending;
    });
    expect(refresh).not.toHaveBeenCalled();
    expect(notify).not.toHaveBeenCalled();
  });
});
