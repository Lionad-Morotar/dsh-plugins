/**
 * The input settings page's rendered surface.
 *
 * One switch and one hint, no submit button: the page writes the preference
 * the moment the box changes, and the gate re-reads that document on the next
 * menu-open. These cases pin the visible promises — the row starts from the
 * stored value, every word comes from the dictionary, and a click saves the
 * next state.
 *
 * The run has no DOM, and the page imports `useState` from React directly.
 * Swapping in a one-value fake keeps `renderToStaticMarkup` working through
 * the real JSX runtime and lets a test call the component as a plain function
 * to reach the checkbox's `onChange`, which is what a click is here.
 */
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react")>();
  return {
    ...actual,
    useState: (initial: boolean | (() => boolean)) => [
      typeof initial === "function" ? initial() : initial,
      () => undefined,
    ],
  };
});

import { DICTIONARIES } from "../src/client/dictionaries.ts";
import { InputSettingsPage, inputCopy, type InputSettingsPageProps } from "../src/client/input-page.tsx";

/** Resolve a key against the shipped Chinese dictionary; a missing key surfaces in the markup. */
function zh(key: string): string {
  return DICTIONARIES.zh?.[key] ?? `missing:${key}`;
}

/** One rendered element, narrowed to what these cases read. */
interface PageElement {
  readonly type: unknown;
  readonly props: { readonly children?: unknown } & Record<string, unknown>;
}

/** Depth-first search for the element carrying `testId`. */
function findByTestId(node: unknown, testId: string): PageElement | undefined {
  if (Array.isArray(node)) {
    for (const child of node) {
      const hit = findByTestId(child, testId);
      if (hit !== undefined) return hit;
    }
    return undefined;
  }
  if (typeof node !== "object" || node === null) return undefined;
  const element = node as PageElement;
  if (element.props === undefined) return undefined;
  if (element.props["data-testid"] === testId) return element;
  return findByTestId(element.props.children, testId);
}

/** The page's element tree for one pair of stored value and writer. */
function tree(enabled: boolean, saveEnabled: (next: boolean) => void): PageElement {
  const props: InputSettingsPageProps = { enabled, saveEnabled, translate: zh };
  return InputSettingsPage(props) as unknown as PageElement;
}

describe("input settings page", () => {
  it("renders one switch row whose words all come from the dictionary", () => {
    const html = renderToStaticMarkup(createElement(InputSettingsPage, { enabled: true, saveEnabled: () => {}, translate: zh }));
    expect(html).toContain('data-testid="input-section"');
    expect(html).toContain('data-testid="ime-switch"');
    expect(html).toContain("输入触发时切英文");
    expect(html).toContain("打出 / 或 @ 让菜单开出时");
    expect(html).toContain("checked");
  });

  it("starts from the enabled value handed in", () => {
    const on = renderToStaticMarkup(createElement(InputSettingsPage, { enabled: true, saveEnabled: () => {}, translate: zh }));
    const off = renderToStaticMarkup(createElement(InputSettingsPage, { enabled: false, saveEnabled: () => {}, translate: zh }));
    expect(on).toContain("checked");
    expect(off).not.toContain("checked");
  });

  it("saves the next state on a click", () => {
    const saveEnabled = vi.fn();
    const box = findByTestId(tree(false, saveEnabled), "ime-switch");
    const onChange = box?.props.onChange as ((event: { target: { checked: boolean } }) => void) | undefined;
    expect(typeof onChange).toBe("function");
    onChange?.({ target: { checked: true } });
    expect(saveEnabled).toHaveBeenCalledWith(true);
    onChange?.({ target: { checked: false } });
    expect(saveEnabled).toHaveBeenCalledWith(false);
  });

  it("maps the page copy onto the dictionary keys", () => {
    const copy = inputCopy((key) => `sentinel:${key}`);
    expect(copy).toEqual({
      heading: "sentinel:input.heading",
      triggerSwitch: "sentinel:input.triggerSwitch",
      triggerSwitchHint: "sentinel:input.triggerSwitchHint",
    });
  });
});
