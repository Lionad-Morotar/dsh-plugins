import { describe, expect, it, vi } from "vitest";

import { createViewSwitcher, type ViewSwitcherElement } from "../src/client/view-switcher.ts";

interface Tab extends ViewSwitcherElement {
  readonly textContent: string;
}

/** A tab that records its own click. */
function tab(text: string, clicked: string[], id: string): Tab {
  return {
    textContent: text,
    getAttribute: () => null,
    click: () => clicked.push(id),
  };
}

describe("view switcher", () => {
  it("prefers a bound seam and leaves the DOM untouched", () => {
    const clicked: string[] = [];
    const opened: string[] = [];
    const switcher = createViewSwitcher({
      service: {
        open: (sessionId, id) => (opened.push(`${sessionId}:${id}`), true),
        showChat: () => true,
      },
      sessionId: "s1",
      doc: { querySelectorAll: () => [tab("文件", clicked, "fs")], querySelector: () => null },
    });

    expect(switcher.open("fs-explorer")).toBe(true);
    expect(opened).toEqual(["s1:fs-explorer"]);
    expect(clicked).toEqual([]);
  });

  it("clicks the host tab when the seam has no binding", () => {
    const clicked: string[] = [];
    const switcher = createViewSwitcher({
      service: { open: () => false, showChat: () => false },
      sessionId: "s1",
      doc: {
        querySelectorAll: () => [
          tab("对话", clicked, "chat"),
          tab("文件", clicked, "fs"),
          tab("Git", clicked, "git"),
        ],
        querySelector: () => null,
      },
    });

    expect(switcher.open("fs-explorer")).toBe(true);
    expect(clicked).toEqual(["fs"]);
    expect(switcher.open("git-explorer")).toBe(true);
    expect(clicked).toEqual(["fs", "git"]);
  });

  it("accepts an English tab label with surrounding whitespace", () => {
    const clicked: string[] = [];
    const switcher = createViewSwitcher({
      service: { open: () => false, showChat: () => false },
      sessionId: "s1",
      doc: {
        querySelectorAll: () => [tab("  Files\n", clicked, "fs")],
        querySelector: () => null,
      },
    });

    expect(switcher.open("fs-explorer")).toBe(true);
    expect(clicked).toEqual(["fs"]);
  });

  it("never clicks a partial match", () => {
    const clicked: string[] = [];
    const switcher = createViewSwitcher({
      service: { open: () => false, showChat: () => false },
      sessionId: "s1",
      doc: {
        querySelectorAll: () => [tab("文件树", clicked, "tree"), tab("文件预览", clicked, "preview")],
        querySelector: () => null,
      },
    });

    expect(switcher.open("fs-explorer")).toBe(false);
    expect(clicked).toEqual([]);
  });

  it("searches the tab-list container found through querySelector first", () => {
    const clicked: string[] = [];
    const container = {
      textContent: "",
      getAttribute: () => null,
      querySelectorAll: () => [tab("文件", clicked, "fs")],
    };
    const switcher = createViewSwitcher({
      service: { open: () => false, showChat: () => false },
      sessionId: "s1",
      doc: { querySelector: () => container, querySelectorAll: () => [] },
    });

    expect(switcher.open("fs-explorer")).toBe(true);
    expect(clicked).toEqual(["fs"]);
  });

  it("returns to chat through the seam or the chat tab", () => {
    const clicked: string[] = [];
    const viaSeam = createViewSwitcher({
      service: { open: () => false, showChat: () => true },
      sessionId: "s1",
      doc: { querySelectorAll: () => [tab("对话", clicked, "chat")], querySelector: () => null },
    });
    expect(viaSeam.showChat()).toBe(true);
    expect(clicked).toEqual([]);

    const viaDom = createViewSwitcher({
      service: { open: () => false, showChat: () => false },
      sessionId: "s1",
      doc: { querySelectorAll: () => [tab("对话", clicked, "chat")], querySelector: () => null },
    });
    expect(viaDom.showChat()).toBe(true);
    expect(clicked).toEqual(["chat"]);
  });

  it("answers false without a document and for an unknown view", () => {
    const switcher = createViewSwitcher({
      service: { open: () => false, showChat: () => false },
      sessionId: "s1",
    });
    expect(switcher.open("fs-explorer")).toBe(false);
    expect(switcher.showChat()).toBe(false);
  });

  it("reports only the tab-click path to onChatShown, so focus is handed back once", () => {
    const viaSeam = vi.fn();
    const seam = createViewSwitcher({
      service: { open: () => false, showChat: () => true },
      sessionId: "s1",
      doc: { querySelectorAll: () => [tab("对话", [], "chat")], querySelector: () => null },
      onChatShown: viaSeam,
    });
    expect(seam.showChat()).toBe(true);
    // The seam publishes its own success; reporting here would focus twice.
    expect(viaSeam).not.toHaveBeenCalled();

    const viaDom = vi.fn();
    const dom = createViewSwitcher({
      service: { open: () => false, showChat: () => false },
      sessionId: "s1",
      doc: { querySelectorAll: () => [tab("对话", [], "chat")], querySelector: () => null },
      onChatShown: viaDom,
    });
    expect(dom.showChat()).toBe(true);
    expect(viaDom).toHaveBeenCalledTimes(1);

    const missing = vi.fn();
    const nowhere = createViewSwitcher({
      service: { open: () => false, showChat: () => false },
      sessionId: "s1",
      doc: { querySelectorAll: () => [], querySelector: () => null },
      onChatShown: missing,
    });
    expect(nowhere.showChat()).toBe(false);
    expect(missing).not.toHaveBeenCalled();
  });

  it("opens a view without reporting a chat return", () => {
    const seen = vi.fn();
    const switcher = createViewSwitcher({
      service: { open: () => true, showChat: () => false },
      sessionId: "s1",
      onChatShown: seen,
    });
    expect(switcher.open("git-explorer")).toBe(true);
    expect(seen).not.toHaveBeenCalled();
  });
});

/**
 * The host folds View tabs into its "More views" menu once the strip runs out of
 * width, and a folded View has no tab to click. These fakes model that popover:
 * the trigger is a gesture-driven button that only answers a pointer sequence,
 * and it mounts its rows synchronously, exactly as the host's Menu does.
 */
interface OverflowHarness {
  readonly doc: {
    defaultView: unknown;
    querySelector(selector: string): unknown;
    querySelectorAll(selector: string): readonly unknown[];
  };
  readonly clicked: string[];
  readonly presses: () => number;
  readonly open: () => boolean;
}

function overflowHarness(
  entries: readonly string[],
  visible: readonly string[] = ["对话"],
  mount: "sync" | "deferred" = "sync",
): OverflowHarness {
  const clicked: string[] = [];
  const state = { open: false, presses: 0 };
  const menus: unknown[] = [];
  const close = (): void => {
    state.open = false;
    menus.splice(0);
  };
  const rows = (): unknown[] => entries.map(label => ({
    textContent: label,
    getAttribute: () => null,
    click: () => {
      clicked.push(label);
      close();
    },
  }));
  const trigger = {
    textContent: "",
    getAttribute: (name: string) => (name === "aria-expanded" ? String(state.open) : null),
    click: () => {
      // A gesture-driven trigger ignores a bare click; only the sequence lands.
    },
    dispatchEvent: (event: { readonly type?: string }) => {
      // One press is a whole pointer sequence; only its first event opens it.
      if (event.type !== "pointerdown") return true;
      state.presses += 1;
      if (state.open) {
        close();
        return true;
      }
      const open = (): void => {
        state.open = true;
        menus.push({ getAttribute: () => null, querySelectorAll: () => rows() });
      };
      // The host's primitive kit commits its popover one tick after the press.
      if (mount === "deferred") queueMicrotask(open);
      else open();
      return true;
    },
  };
  const row = { querySelectorAll: (selector: string) => (selector.includes("aria-haspopup") ? [trigger] : []) };
  const strip = {
    textContent: "",
    getAttribute: () => null,
    querySelectorAll: () => visible.map(label => tab(label, clicked, label)),
    parentElement: row,
  };
  return {
    clicked,
    presses: () => state.presses,
    open: () => state.open,
    doc: {
      // The trigger answers real events of its own realm, so the fake document
      // supplies the constructors rather than relying on a global window.
      defaultView: {
        MouseEvent: class {
          constructor(readonly type: string, readonly init: Record<string, unknown>) {}
        },
      },
      querySelector: (selector: string) => (selector === "[data-conversation-tabs]" ? strip : null),
      querySelectorAll: (selector: string) => {
        if (selector === '[role="menu"]') return menus;
        return selector === "[role=\"menu\"] [role=\"menuitem\"]" ? menus.flatMap(() => rows()) : visible.map(label => tab(label, clicked, label));
      },
    },
  };
}

function switcherFor(harness: OverflowHarness) {
  return createViewSwitcher({
    service: { open: () => false, showChat: () => false },
    sessionId: "s1",
    doc: harness.doc as never,
  });
}

describe("views folded into the host's More menu", () => {
  it("presses the overflow trigger and clicks the folded entry", () => {
    const harness = overflowHarness(["文件", "Git", "返回对话"]);
    expect(switcherFor(harness).open("fs-explorer")).toBe(true);
    expect(harness.clicked).toEqual(["文件"]);
    expect(harness.open()).toBe(false);
    expect(harness.presses()).toBe(1);
  });

  it("names the entry by its label, never a neighbour", async () => {
    const harness = overflowHarness(["文件树", "文件预览", "Git"]);
    // Without a ledger the press cannot know the entry is absent yet, so it is
    // reported as delivered and taken back once the popover renders.
    expect(switcherFor(harness).open("fs-explorer")).toBe(true);
    await Promise.resolve();
    await Promise.resolve();
    expect(harness.clicked).toEqual([]);
    expect(harness.presses()).toBe(2);
    expect(harness.open()).toBe(false);
  });

  it("never presses when the host ledger says the view is not registered", () => {
    const harness = overflowHarness(["Git", "返回对话"]);
    const switcher = createViewSwitcher({
      service: { open: () => false, showChat: () => false },
      sessionId: "s1",
      doc: harness.doc as never,
      isRegistered: () => false,
    });
    expect(switcher.open("fs-explorer")).toBe(false);
    expect(harness.presses()).toBe(0);
    expect(harness.clicked).toEqual([]);
  });

  it("uses the visible tab and never opens the menu", () => {
    const harness = overflowHarness(["文件"], ["对话", "文件"]);
    expect(switcherFor(harness).open("fs-explorer")).toBe(true);
    expect(harness.clicked).toEqual(["文件"]);
    expect(harness.presses()).toBe(0);
  });
});

describe("a popover that renders after the press", () => {
  it("clicks the folded entry once the host commits it", async () => {
    const harness = overflowHarness(["文件", "Git"], ["对话"], "deferred");
    const opened = switcherFor(harness).open("fs-explorer");
    expect(opened).toBe(true);
    expect(harness.clicked).toEqual([]);
    await Promise.resolve();
    await Promise.resolve();
    expect(harness.clicked).toEqual(["文件"]);
    expect(harness.open()).toBe(false);
  });

  it("takes the popover back when no entry matches", async () => {
    const harness = overflowHarness(["Git"], ["对话"], "deferred");
    expect(switcherFor(harness).open("fs-explorer")).toBe(true);
    for (let tick = 0; tick < 6; tick += 1) await Promise.resolve();
    expect(harness.clicked).toEqual([]);
    expect(harness.presses()).toBe(2);
    expect(harness.open()).toBe(false);
  });

  it("never presses when the host has no such View registered", () => {
    const harness = overflowHarness(["文件"], ["对话"], "deferred");
    const switcher = createViewSwitcher({
      service: { open: () => false, showChat: () => false },
      sessionId: "s1",
      doc: harness.doc as never,
      isRegistered: () => false,
    });
    expect(switcher.open("fs-explorer")).toBe(false);
    expect(harness.presses()).toBe(0);
  });
});
