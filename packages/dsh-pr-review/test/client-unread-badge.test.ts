// @vitest-environment jsdom
/**
 * The unread badge on the host's tab strip, driven against an isomorphic
 * replica of the DOM the host ships.
 *
 * The replica restates what the asar forensics found: a `[data-conversation-tabs]`
 * row of `button[role="tab"]` children, each wrapping its label in a span whose
 * class carries the semantic `tabLabel` fragment plus a build hash. The badge
 * must address the tab by that label text, never by the hash, sit in the
 * button's top-right corner, show the unread count as its text, and disappear
 * at zero. When the host rebuilds the strip, the observer puts the badge back;
 * when the host moves the tab somewhere unrecognizable, the badge stays silent.
 *
 * jsdom implements no layout, so the corner is asserted as the positioning
 * styles on the badge itself and the offset as the startup sheet's rules; the
 * painted geometry (0.5em box shift, 1.5px number lift) is verified in the
 * headless Chrome measurements of the preview page.
 */
import { afterEach, describe, expect, it } from "vitest";

import { BADGE_TESTID, createUnreadBadge } from "../src/client/unread-badge.ts";
import { ensureStyles } from "../src/client/styles.ts";

/** Both locales ship the same data-source name, so one label addresses both. */
const LABELS = ["Gitee PR"];

/**
 * Build the host's tab strip shape. The label span's class mixes the semantic
 * fragment with a fake hash, the way CSS modules ship it; a badge that keyed
 * on the full hash would fail here.
 */
function mountStrip(labels: readonly string[], active = "Gitee PR"): HTMLElement {
  const row = document.createElement("div");
  row.className = "tabs_fakehash";
  const strip = document.createElement("div");
  strip.className = "viewTabs_fakehash";
  strip.setAttribute("role", "tablist");
  strip.setAttribute("data-conversation-tabs", "");
  for (const label of labels) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(label === active));
    button.className = label === active ? "tab_fakehash tabActive_fakehash" : "tab_fakehash";
    const span = document.createElement("span");
    span.className = "tabLabel_fakehash";
    span.textContent = label;
    button.append(span);
    strip.append(button);
  }
  row.append(strip);
  document.body.append(row);
  return row;
}

function badge(): HTMLElement | null {
  return document.querySelector<HTMLElement>(`[data-testid="${BADGE_TESTID}"]`);
}

function tabButton(label: string): HTMLButtonElement {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-conversation-tabs] > button[role="tab"]');
  for (const button of buttons) {
    // The label span, not the button text: the badge appends its count inside.
    const span = button.querySelector("[class*='tabLabel']");
    if ((span?.textContent ?? button.textContent)?.trim() === label) return button;
  }
  throw new Error(`tab ${label} missing`);
}

/** Let the MutationObserver deliver its records. */
async function flush(): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 0));
}

afterEach(() => {
  document.body.innerHTML = "";
  document.head.innerHTML = "";
});

describe("the unread badge", () => {
  it("shows the unread count in the top-right corner of the review tab only", () => {
    mountStrip(["对话", "文件", "Git", "分支对比", "Gitee PR", "架构"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 2 });

    const node = badge();
    expect(node).not.toBeNull();
    expect(node?.textContent).toBe("2");
    expect(node?.parentElement).toBe(tabButton("Gitee PR"));
    // The corner: absolutely positioned against the tab button's top-right.
    expect(node?.style.position).toBe("absolute");
    expect(node?.style.top).toBe("0px");
    expect(node?.style.right).toBe("0px");
    // The offset is paint, not position: an inline transform here would
    // override the startup sheet's corner straddle and reader offset.
    expect(node?.style.transform).toBe("");
    // No other tab carries a badge.
    expect(document.querySelectorAll(`[data-testid="${BADGE_TESTID}"]`)).toHaveLength(1);
    control.dispose();
  });

  it("wraps the count in a number span without changing the badge text", () => {
    mountStrip(["对话", "Gitee PR"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 2 });

    const node = badge();
    const num = node?.querySelector<HTMLElement>('[data-testid="pr-unread-badge-num"]');
    expect(num).not.toBeNull();
    expect(num?.textContent).toBe("2");
    // The count stays the badge's own text: the strip's reader and every
    // existing assertion read badge.textContent, not the inner span.
    expect(node?.textContent).toBe("2");

    control.refresh();
    expect(badge()?.querySelector('[data-testid="pr-unread-badge-num"]')?.textContent).toBe("2");
    expect(badge()?.textContent).toBe("2");
    control.dispose();
  });

  it("paints the reader's offset in the startup sheet: box left-down 0.5em, number up 1.5px", () => {
    // jsdom has no layout, so the geometry contract is guarded at the sheet
    // that paints it; the headless Chrome measurement verifies the pixels.
    const style = ensureStyles(document);
    const sheet = style?.textContent ?? "";
    const badgeRule = /\[data-testid="pr-unread-badge"\]\s*\{[^}]*\}/u.exec(sheet)?.[0] ?? "";
    expect(badgeRule).toContain("transform: translate(calc(50% - 0.5em), calc(-50% + 0.5em))");
    const numRule = /\[data-testid="pr-unread-badge-num"\]\s*\{[^}]*\}/u.exec(sheet)?.[0] ?? "";
    expect(numRule).toContain("display: block");
    expect(numRule).toContain("transform: translateY(-1.5px)");
  });

  it("renders nothing at zero unread", () => {
    mountStrip(["对话", "Gitee PR"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 0 });
    expect(badge()).toBeNull();
    control.dispose();
  });

  it("follows the count down to zero and removes itself", () => {
    mountStrip(["对话", "Gitee PR"]);
    let count = 3;
    const control = createUnreadBadge({ labels: LABELS, count: () => count });
    expect(badge()?.textContent).toBe("3");

    count = 1;
    control.refresh();
    expect(badge()?.textContent).toBe("1");

    count = 0;
    control.refresh();
    expect(badge()).toBeNull();
    control.dispose();
  });

  it("addresses the same name when the host boots in English", () => {
    // The data-source name is locale-independent: both dictionaries ship
    // "Gitee PR", so an English strip is addressed by the same label.
    mountStrip(["Chat", "Files", "Gitee PR"], "Gitee PR");
    const control = createUnreadBadge({ labels: LABELS, count: () => 5 });
    expect(badge()?.parentElement).toBe(tabButton("Gitee PR"));
    expect(badge()?.textContent).toBe("5");
    control.dispose();
  });

  it("stays silent when the host moves the tab out of the strip", () => {
    // No strip at all: the badge must not throw and must not attach anywhere.
    const control = createUnreadBadge({ labels: LABELS, count: () => 2 });
    expect(badge()).toBeNull();

    // A strip without our label: same silence, no mislabelled tab.
    mountStrip(["对话", "文件", "Git"]);
    control.refresh();
    expect(badge()).toBeNull();
    control.dispose();
  });

  it("anchors the badge even when the host button is not positioned", () => {
    mountStrip(["Gitee PR"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 1 });
    // jsdom reports no positioned ancestor; the injector must make the button
    // the containing block rather than let the badge fly to the page corner.
    expect(tabButton("Gitee PR").style.position).toBe("relative");
    control.dispose();
  });

  it("reattaches after the host rebuilds the strip", async () => {
    const row = mountStrip(["对话", "Gitee PR"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 2 });
    expect(badge()).not.toBeNull();

    // The host re-renders the tab list: the whole row is replaced.
    const strip = row.querySelector("[data-conversation-tabs]");
    const fresh = strip?.cloneNode(true) as HTMLElement;
    strip?.replaceWith(fresh);
    await flush();
    expect(badge()?.textContent).toBe("2");
    expect(badge()?.parentElement).toBe(tabButton("Gitee PR"));
    control.dispose();
  });

  it("reattaches when the host wipes the button's children", async () => {
    mountStrip(["对话", "Gitee PR"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 2 });
    const button = tabButton("Gitee PR");
    // A locale revision rewrites the label; React may drop unknown children.
    button.innerHTML = '<span class="tabLabel_otherhash">Gitee PR</span>';
    await flush();
    expect(badge()?.parentElement).toBe(button);
    expect(badge()?.textContent).toBe("2");
    control.dispose();
  });

  it("stops watching and removes the badge on dispose", async () => {
    mountStrip(["对话", "Gitee PR"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 2 });
    control.dispose();
    expect(badge()).toBeNull();

    const button = tabButton("Gitee PR");
    button.innerHTML = '<span class="tabLabel_otherhash">Gitee PR</span>';
    await flush();
    expect(badge()).toBeNull();
  });
});
