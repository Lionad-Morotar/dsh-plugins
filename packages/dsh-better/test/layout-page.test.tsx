/**
 * The layout settings page's rendered surface.
 *
 * Two switches and two hints, no submit button: the page writes each preference
 * the moment its box changes, and the runtimes re-read those documents on the
 * next panel open. These cases pin the visible promises — the floating switch
 * defaults on, the window growth is disabled while floating (it has no column to
 * buy back), and every word on the page comes from the dictionary rather than
 * from the component.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { DICTIONARIES } from "../src/client/dictionaries.ts";
import { LayoutSettingsPage, layoutCopy, type LayoutPageProps } from "../src/client/layout-page.tsx";

/** Resolve a key against the shipped Chinese dictionary; a missing key surfaces in the markup. */
function zh(key: string): string {
  return DICTIONARIES.zh?.[key] ?? `missing:${key}`;
}

/** Render the page for one pair of stored preferences. */
function render(floating: boolean, grow: boolean, dismiss = true, props: Partial<LayoutPageProps> = {}): string {
  return renderToStaticMarkup(
    <LayoutSettingsPage
      float={() => ({ float: floating })}
      saveFloat={() => {}}
      dismiss={() => ({ dismissOnOutsideClick: dismiss })}
      saveDismiss={() => {}}
      grow={() => ({ expandWindow: grow })}
      saveGrow={() => {}}
      translate={zh}
      {...props}
    />,
  );
}

describe("layout settings page", () => {
  it("defaults to the floating card with every string from the dictionary", () => {
    const html = render(true, true);
    expect(html).toContain('data-testid="layout-section"');
    expect(html).toContain('data-testid="sidebar-float-switch"');
    expect(html).toContain("右侧栏以浮窗打开");
    expect(html).toContain("浮在对话之上，不挤压正文，也不改变窗口大小。关掉后回到原生分栏。");
    expect(html).toContain("打开右侧栏时窗口向右扩展");
    expect(html).toContain("只在浮窗关闭时生效；需要桌面端、右侧栏以普通方式打开，且屏幕右侧有空间。");
    expect(html).toContain("点击浮窗外部收起");
    expect(html).toContain("右侧栏与终端共用这条规则；点进另一个浮窗不算外部。");
  });

  it("keeps the window growth disabled while the panel floats", () => {
    const floating = render(true, true);
    expect(floating).toMatch(/data-testid="panel-grow-switch"[^>]*disabled/);
    const column = render(false, true);
    expect(column).not.toMatch(/data-testid="panel-grow-switch"[^>]*disabled/);
  });

  it("only offers the outside-click rule while a surface floats", () => {
    expect(render(true, true)).not.toMatch(/data-testid="float-dismiss-switch"[^>]*disabled/);
    expect(render(false, true)).toMatch(/data-testid="float-dismiss-switch"[^>]*disabled/);
  });

  it("reflects the stored documents on both switches", () => {
    const count = (html: string): number => html.match(/checked/gu)?.length ?? 0;
    expect(count(render(true, true, true))).toBe(3);
    expect(count(render(false, false, true))).toBe(1);
    expect(count(render(true, false, true))).toBe(2);
  });

  it("maps the page copy onto the dictionary keys", () => {
    const copy = layoutCopy((key) => `sentinel:${key}`);
    expect(copy).toEqual({
      heading: "sentinel:layout.heading",
      floatRow: "sentinel:layout.float",
      floatHint: "sentinel:layout.floatHint",
      dismissRow: "sentinel:layout.dismiss",
      dismissHint: "sentinel:layout.dismissHint",
      growRow: "sentinel:layout.expandWindow",
      growHint: "sentinel:layout.expandWindowHint",
    });
  });

  it("reads every label through translate instead of hard-coding text", () => {
    const html = render(true, true, true, { translate: (key: string) => `t:${key}` });
    expect(html).toContain("t:layout.heading");
    expect(html).toContain("t:layout.float");
    expect(html).toContain("t:layout.floatHint");
    expect(html).toContain("t:layout.dismiss");
    expect(html).toContain("t:layout.dismissHint");
    expect(html).toContain("t:layout.expandWindow");
    expect(html).toContain("t:layout.expandWindowHint");
    expect(html).not.toContain("布局");
  });
});
