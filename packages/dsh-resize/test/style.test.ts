// @vitest-environment jsdom

import { describe, expect, it, vi } from "vitest";

import { installResizeStyle, RESIZE_STYLE_ATTRIBUTE, RESIZE_STYLE_TEXT } from "../src/style.ts";

describe("installResizeStyle", () => {
  it("shares one stylesheet until its last user disposes", () => {
    const owner = document.implementation.createHTMLDocument();
    const disposeFirst = installResizeStyle(owner);
    const disposeSecond = installResizeStyle(owner);
    const styles = owner.head.querySelectorAll("style[data-dsh-resize-style]");

    expect(styles).toHaveLength(1);
    expect(styles[0]?.textContent).toBe(RESIZE_STYLE_TEXT);
    disposeFirst();
    disposeFirst();
    expect(owner.head.querySelectorAll("style[data-dsh-resize-style]")).toHaveLength(1);
    disposeSecond();
    expect(owner.head.querySelectorAll("style[data-dsh-resize-style]")).toHaveLength(0);
  });

  it("shares ownership across independently loaded module copies", async () => {
    const owner = document.implementation.createHTMLDocument();
    const disposeFirst = installResizeStyle(owner);
    vi.resetModules();
    const secondCopy = await import("../src/style.ts");
    const disposeSecond = secondCopy.installResizeStyle(owner);

    expect(owner.head.querySelectorAll("style[data-dsh-resize-style]")).toHaveLength(1);
    disposeFirst();
    expect(owner.head.querySelector("style[data-dsh-resize-style]")).not.toBeNull();
    disposeSecond();
    expect(owner.head.querySelector("style[data-dsh-resize-style]")).toBeNull();
  });

  it("styles only attached handles and disables movement for reduced motion and print", () => {
    expect(RESIZE_STYLE_ATTRIBUTE).toBe("data-dsh-resize-handle");
    expect(RESIZE_STYLE_TEXT).toContain("[data-dsh-resize-handle]{--dsh-resize-elastic:0px;}");
    expect(RESIZE_STYLE_TEXT).toContain('[data-dsh-resize-handle][data-dsh-resize-axis="x"]{transform:translate3d(var(--dsh-resize-elastic),0,0);}');
    expect(RESIZE_STYLE_TEXT).toContain('[data-dsh-resize-handle][data-dsh-resize-axis="y"]{transform:translate3d(0,var(--dsh-resize-elastic),0);}');
    expect(RESIZE_STYLE_TEXT).toContain("@media (prefers-reduced-motion: reduce)");
    expect(RESIZE_STYLE_TEXT).toContain("@media print");
    expect(RESIZE_STYLE_TEXT.match(/transform:none !important;/g)).toHaveLength(2);
  });

  it("keeps styles independent for different documents", () => {
    const first = document.implementation.createHTMLDocument();
    const second = document.implementation.createHTMLDocument();
    const disposeFirst = installResizeStyle(first);
    const disposeSecond = installResizeStyle(second);

    disposeFirst();
    expect(first.head.querySelector("style[data-dsh-resize-style]")).toBeNull();
    expect(second.head.querySelector("style[data-dsh-resize-style]")).not.toBeNull();
    disposeSecond();
  });
});
