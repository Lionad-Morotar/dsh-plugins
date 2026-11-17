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
 * styles on the badge itself; the painted geometry is verified in the headless
 * Chrome screenshots of the preview page.
 */
import { afterEach, describe, expect, it } from "vitest";

import { BADGE_TESTID, createUnreadBadge } from "../src/client/unread-badge.ts";

const LABELS = ["PR 评审", "PR Review"];

/**
 * Build the host's tab strip shape. The label span's class mixes the semantic
 * fragment with a fake hash, the way CSS modules ship it; a badge that keyed
 * on the full hash would fail here.
 */
function mountStrip(labels: readonly string[], active = "PR 评审"): HTMLElement {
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
});

describe("the unread badge", () => {
  it("shows the unread count in the top-right corner of the review tab only", () => {
    mountStrip(["对话", "文件", "Git", "PR", "PR 评审", "架构"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 2 });

    const node = badge();
    expect(node).not.toBeNull();
    expect(node?.textContent).toBe("2");
    expect(node?.parentElement).toBe(tabButton("PR 评审"));
    // The corner: absolutely positioned against the tab button's top-right.
    expect(node?.style.position).toBe("absolute");
    expect(node?.style.top).toBe("0px");
    expect(node?.style.right).toBe("0px");
    // No other tab carries a badge.
    expect(document.querySelectorAll(`[data-testid="${BADGE_TESTID}"]`)).toHaveLength(1);
    control.dispose();
  });

  it("renders nothing at zero unread", () => {
    mountStrip(["对话", "PR 评审"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 0 });
    expect(badge()).toBeNull();
    control.dispose();
  });

  it("follows the count down to zero and removes itself", () => {
    mountStrip(["对话", "PR 评审"]);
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

  it("matches the English label when the host boots in English", () => {
    mountStrip(["Chat", "Files", "PR Review"], "PR Review");
    const control = createUnreadBadge({ labels: LABELS, count: () => 5 });
    expect(badge()?.parentElement).toBe(tabButton("PR Review"));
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
    mountStrip(["PR 评审"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 1 });
    // jsdom reports no positioned ancestor; the injector must make the button
    // the containing block rather than let the badge fly to the page corner.
    expect(tabButton("PR 评审").style.position).toBe("relative");
    control.dispose();
  });

  it("reattaches after the host rebuilds the strip", async () => {
    const row = mountStrip(["对话", "PR 评审"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 2 });
    expect(badge()).not.toBeNull();

    // The host re-renders the tab list: the whole row is replaced.
    const strip = row.querySelector("[data-conversation-tabs]");
    const fresh = strip?.cloneNode(true) as HTMLElement;
    strip?.replaceWith(fresh);
    await flush();
    expect(badge()?.textContent).toBe("2");
    expect(badge()?.parentElement).toBe(tabButton("PR 评审"));
    control.dispose();
  });

  it("reattaches when the host wipes the button's children", async () => {
    mountStrip(["对话", "PR 评审"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 2 });
    const button = tabButton("PR 评审");
    // A locale revision rewrites the label; React may drop unknown children.
    button.innerHTML = '<span class="tabLabel_otherhash">PR 评审</span>';
    await flush();
    expect(badge()?.parentElement).toBe(button);
    expect(badge()?.textContent).toBe("2");
    control.dispose();
  });

  it("stops watching and removes the badge on dispose", async () => {
    mountStrip(["对话", "PR 评审"]);
    const control = createUnreadBadge({ labels: LABELS, count: () => 2 });
    control.dispose();
    expect(badge()).toBeNull();

    const button = tabButton("PR 评审");
    button.innerHTML = '<span class="tabLabel_otherhash">PR 评审</span>';
    await flush();
    expect(badge()).toBeNull();
  });
});
