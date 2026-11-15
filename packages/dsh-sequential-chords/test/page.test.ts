/**
 * 设置页的键盘与焦点：点「录制」后焦点必须还在录制控件上，否则下一击落到
 * body，用户根本录不进去；录完或取消（Escape）后焦点回到能再次触发的按钮。
 * 插入文本框要有长期可读的名称，不能只靠 placeholder。
 *
 * 用 jsdom 跑真实 DOM 与焦点，React 只用一个把回调 ref 调起来的替身。
 */
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";

import { createSettingsPage } from "../src/page.ts";
import { createSequenceStore } from "../src/settings.ts";
import type { StorageLike } from "../src/store.ts";

function memoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

function mount() {
  const dom = new JSDOM("<!doctype html><html><body></body></html>");
  const doc = dom.window.document;
  const section = doc.createElement("section");
  doc.body.append(section);
  const React = {
    createElement(_type: unknown, props?: unknown) {
      return props;
    },
  };
  const Page = createSettingsPage({ store: createSequenceStore(memoryStorage()), document: doc, React });
  const element = Page() as { ref: (node: HTMLElement | null) => void };
  element.ref(section);
  const win = dom.window;
  const get = (id: string) => section.querySelector(`[data-testid="${id}"]`) as HTMLElement;
  const press = (target: HTMLElement, init: KeyboardEventInit) => {
    target.dispatchEvent(new win.KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init }));
  };
  return { doc, get, press };
}

describe("录制按钮的焦点", () => {
  it("点击录制第一段后焦点在录制控件上，而不是 body", () => {
    const { doc, get } = mount();
    get("record-first").focus();
    get("record-first").click();

    expect(doc.activeElement).toBe(get("record-first"));
    expect(get("record-first").getAttribute("data-recording")).toBe("true");
  });

  it("录完第一段后焦点仍在第一段按钮上，可以接着 Tab 到第二段", () => {
    const { doc, get, press } = mount();
    get("record-first").click();
    press(doc.activeElement as HTMLElement, { key: "k", code: "KeyK", ctrlKey: true });

    expect(get("record-first").textContent).toBe("Ctrl+K");
    expect(get("record-first").getAttribute("data-recording")).toBe("false");
    expect(doc.activeElement).toBe(get("record-first"));
  });

  it("录制中按 Escape 取消录制，焦点回到触发按钮", () => {
    const { doc, get, press } = mount();
    get("record-second").click();
    press(doc.activeElement as HTMLElement, { key: "Escape", code: "Escape" });

    expect(get("record-second").getAttribute("data-recording")).toBe("false");
    expect(doc.activeElement).toBe(get("record-second"));
  });

  it("删除一行后焦点不掉到 body", () => {
    const { doc, get, press } = mount();
    get("record-first").click();
    press(doc.activeElement as HTMLElement, { key: "k", code: "KeyK", ctrlKey: true });
    get("record-second").click();
    press(doc.activeElement as HTMLElement, { key: "s", code: "KeyS", ctrlKey: true });
    const field = get("insert-text") as HTMLInputElement;
    field.value = "/save ";
    field.dispatchEvent(new doc.defaultView!.Event("input", { bubbles: true }));
    get("sequence-add").click();
    expect(doc.activeElement).not.toBe(doc.body);

    get("sequence-remove").click();
    expect(doc.activeElement).not.toBe(doc.body);
  });
});

describe("插入文本框的名称", () => {
  it("有不依赖 placeholder 的可访问名，placeholder 示例保留", () => {
    const { doc, get } = mount();
    const field = get("insert-text") as HTMLInputElement;
    const labelledBy = field.getAttribute("aria-labelledby");
    const name =
      field.getAttribute("aria-label") ??
      (labelledBy === null ? null : doc.getElementById(labelledBy)?.textContent) ??
      (field.id === "" ? null : doc.querySelector(`label[for="${field.id}"]`)?.textContent) ??
      field.closest("label")?.textContent ??
      null;

    expect(name).toBeTruthy();
    expect(name).not.toBe(field.placeholder);
    expect(field.placeholder).toContain("/save");
  });
});
