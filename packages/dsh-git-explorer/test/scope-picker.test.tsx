// @vitest-environment jsdom
/**
 * The history header's preview-scope trigger.
 *
 * The panel is portalled, so assertions read the document rather than the mount
 * host: that is also what proves the portal kept the rows out of the pane's
 * clip.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  ScopePicker,
  filterScopeGroups,
  flattenScopeRows,
  scopeGroups,
} from "../src/client/scope-picker.tsx";
import type { GitRef } from "../src/host/types.ts";

const t = (key: string): string => key;

const REFS: readonly GitRef[] = [
  { kind: "branch", name: "develop", head: true },
  { kind: "branch", name: "feature/apps", head: false },
  { kind: "remote", name: "origin/develop", head: false },
  { kind: "remote", name: "origin/feature/resource-share", head: false },
  { kind: "tag", name: "v1.0.0", head: false },
];

describe("scopeGroups", () => {
  it("puts the all-refs row first, on its own", () => {
    const groups = scopeGroups(REFS, t);
    expect(groups[0]?.rows).toEqual([{ ref: undefined, kind: "all", name: "history.scope.all", head: false }]);
  });

  it("bands local, remote and tag refs apart", () => {
    const labels = scopeGroups(REFS, t).map(group => group.label);
    expect(labels).toEqual(["", "history.scope.local", "history.scope.remote", "history.scope.tags"]);
  });

  it("orders each band by name", () => {
    const local = scopeGroups(REFS, t).find(group => group.label === "history.scope.local");
    expect(local?.rows.map(row => row.name)).toEqual(["develop", "feature/apps"]);
  });

  it("drops a band the repository has nothing for", () => {
    const labels = scopeGroups([{ kind: "branch", name: "main", head: true }], t).map(group => group.label);
    expect(labels).toEqual(["", "history.scope.local"]);
  });
});

describe("filterScopeGroups", () => {
  it("keeps the all-refs row whatever the filter says", () => {
    // The way out of a scope must stay reachable while the reader is narrowing
    // the list, or a filter that matches nothing is a dead end.
    const groups = filterScopeGroups(scopeGroups(REFS, t), "resource");
    expect(flattenScopeRows(groups).map(row => row.ref)).toEqual([undefined, "origin/feature/resource-share"]);
  });

  it("narrows on the ref name, not the band label", () => {
    const groups = filterScopeGroups(scopeGroups(REFS, t), "origin");
    expect(flattenScopeRows(groups).map(row => row.name)).toEqual([
      "history.scope.all",
      "origin/develop",
      "origin/feature/resource-share",
    ]);
  });

  it("matches case-insensitively", () => {
    const groups = filterScopeGroups(scopeGroups(REFS, t), "DEVELOP");
    expect(flattenScopeRows(groups).map(row => row.ref)).toEqual([undefined, "develop", "origin/develop"]);
  });

  it("returns the bands untouched for a blank filter", () => {
    expect(filterScopeGroups(scopeGroups(REFS, t), "   ")).toHaveLength(4);
  });
});

describe("ScopePicker", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
  });

  async function mount(current: string | undefined, onPick = (_: string | undefined): void => {}): Promise<void> {
    await act(async () => {
      root.render(createElement(ScopePicker, { current, refs: REFS, t, onPick }));
    });
  }

  async function openPanel(): Promise<void> {
    const trigger = host.querySelector<HTMLButtonElement>('[data-testid="gx-scope-trigger"]');
    if (trigger === null) throw new Error("trigger missing");
    await act(async () => {
      trigger.click();
    });
  }

  function panel(): HTMLElement {
    const node = document.querySelector<HTMLElement>('[data-testid="gx-scope-panel"]');
    if (node === null) throw new Error("panel missing");
    return node;
  }

  it("names the all-refs state on the trigger", async () => {
    await mount(undefined);
    const name = host.querySelector('[data-testid="gx-scope-name"]');
    expect(name?.textContent).toBe("history.scope.all");
    expect(host.querySelector('[data-testid="gx-scope-trigger"]')?.getAttribute("data-scoped")).toBe("false");
  });

  it("names a short scoped ref on the trigger", async () => {
    await mount("develop");
    expect(host.querySelector('[data-testid="gx-scope-name"]')?.textContent).toBe("develop");
    expect(host.querySelector('[data-testid="gx-scope-trigger"]')?.getAttribute("data-scoped")).toBe("true");
  });

  it("cuts a long scoped name in the middle and keeps the whole one in the title", async () => {
    // The tail of a ref name is what tells two of them apart, so the truncation
    // is middle-weighted and the full name stays reachable from the trigger.
    await mount("origin/feature/resource-share");
    const name = host.querySelector('[data-testid="gx-scope-name"]')?.textContent ?? "";
    expect(name).toHaveLength(26);
    expect(name).toMatch(/^origin\/feature\.\.\..+$/u);
    // The tail survives the cut: it is what tells two long names apart.
    expect(name.endsWith("rce-share")).toBe(true);
    expect(host.querySelector('[data-testid="gx-scope-trigger"]')?.getAttribute("title")).toContain(
      "origin/feature/resource-share",
    );
  });

  it("opens a portalled panel with every band", async () => {
    await mount(undefined);
    expect(document.querySelector('[data-testid="gx-scope-panel"]')).toBeNull();
    await openPanel();
    const bands = [...panel().querySelectorAll(".gx-scope-band")];
    expect(bands).toHaveLength(4);
    expect(panel().querySelectorAll('[role="option"]').length).toBe(6);
  });

  it("marks the row the list is currently scoped to", async () => {
    await mount("origin/develop");
    await openPanel();
    const selected = panel().querySelector('[data-selected="true"]');
    expect(selected?.getAttribute("data-testid")).toBe("gx-scope-row-origin/develop");
  });

  it("reports the picked ref and closes", async () => {
    const picked: (string | undefined)[] = [];
    await mount(undefined, ref => picked.push(ref));
    await openPanel();
    const row = panel().querySelector<HTMLButtonElement>('[data-testid="gx-scope-row-origin/feature/resource-share"]');
    if (row === null) throw new Error("row missing");
    await act(async () => {
      row.click();
    });
    expect(picked).toEqual(["origin/feature/resource-share"]);
    expect(document.querySelector('[data-testid="gx-scope-panel"]')).toBeNull();
  });

  it("reports the absence of a scope for the all-refs row", async () => {
    const picked: (string | undefined)[] = [];
    await mount("develop", ref => picked.push(ref));
    await openPanel();
    const row = panel().querySelector<HTMLButtonElement>('[data-testid="gx-scope-row-all"]');
    if (row === null) throw new Error("all row missing");
    await act(async () => {
      row.click();
    });
    expect(picked).toEqual([undefined]);
  });

  it("narrows the panel from its own filter box", async () => {
    await mount(undefined);
    await openPanel();
    const input = panel().querySelector<HTMLInputElement>('[data-testid="gx-scope-search"]');
    if (input === null) throw new Error("filter missing");
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, "resource");
    await act(async () => {
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    const names = [...panel().querySelectorAll(".gx-scope-row-name")].map(node => node.textContent);
    expect(names).toHaveLength(2);
    expect(names[1]).toBe("origin/feature/resource-share");
  });

  it("marks the branch the worktree has checked out", async () => {
    await mount(undefined);
    await openPanel();
    const row = panel().querySelector('[data-testid="gx-scope-row-develop"]');
    expect(row?.querySelector(".gx-scope-tag")?.textContent).toBe("history.scope.current");
  });

  it("closes on Escape and hands focus back to the trigger", async () => {
    await mount(undefined);
    await openPanel();
    await act(async () => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    expect(document.querySelector('[data-testid="gx-scope-panel"]')).toBeNull();
    expect(document.activeElement).toBe(host.querySelector('[data-testid="gx-scope-trigger"]'));
  });

  it("closes on an outside press but not on one inside the panel", async () => {
    await mount(undefined);
    await openPanel();
    await act(async () => {
      panel().dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    });
    expect(document.querySelector('[data-testid="gx-scope-panel"]')).not.toBeNull();
    await act(async () => {
      document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    });
    expect(document.querySelector('[data-testid="gx-scope-panel"]')).toBeNull();
  });

  it("walks the rows with the arrow keys and picks with Enter", async () => {
    const picked: (string | undefined)[] = [];
    await mount(undefined, ref => picked.push(ref));
    await openPanel();
    const input = panel().querySelector<HTMLInputElement>('[data-testid="gx-scope-search"]');
    if (input === null) throw new Error("filter missing");
    // Row 0 is the all-refs row, so one step down lands on the first local branch.
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    });
    await act(async () => {
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    });
    expect(picked).toEqual(["develop"]);
  });

  it("says so when the filter matches nothing but the all-refs row", async () => {
    await mount(undefined);
    await openPanel();
    const input = panel().querySelector<HTMLInputElement>('[data-testid="gx-scope-search"]');
    if (input === null) throw new Error("filter missing");
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, "zzz");
    await act(async () => {
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    // The escape hatch stays; no-match copy only appears when even it is gone,
    // which is the repository-with-no-refs case.
    expect(panel().querySelectorAll(".gx-scope-row-name")).toHaveLength(1);
    expect(panel().querySelector('[data-testid="gx-scope-no-match"]')).toBeNull();
  });
});
