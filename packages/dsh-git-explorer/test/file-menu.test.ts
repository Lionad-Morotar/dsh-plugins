// @vitest-environment jsdom
/**
 * The Git file rows' context menu: what it offers, and the gestures that reach it.
 *
 * The builder is asserted without a DOM because the product decisions (which
 * surface gets an open row, which row loses its reference without a composer)
 * are data, not markup. The rendered cases then drive the real panel so the
 * keyboard path, the focus hand-back and the clipboard write are proven on the
 * surface a reader actually touches.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createCompareSurface, type CompareViewStrings } from "../src/client/compare/view.tsx";
import type { CompareRuntime } from "../src/client/compare/runtime.ts";
import type { CompareSnapshotResult, RefListingResult } from "../src/host/compare/types.ts";
import type { ReferenceInputActions } from "../src/client/detail-pane.tsx";
import { FILE_MENU_ACTION, buildFileMenu, fileMenuCopyText, fileMenuKey, fileMenuReferenceText } from "../src/client/file-menu.ts";
import { createGitExplorerView, type WorkbenchFace } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";
import type { GitSnapshot, GitSnapshotResult } from "../src/host/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** Identity translator: labels come back as their keys, which is what we assert. */
const t = (key: string): string => key;

const WORKSPACE_FILE = { path: "src/client/a.ts", isDirectory: false, surface: "workspace" } as const;
const WORKSPACE_DIRECTORY = { path: "notes", isDirectory: true, surface: "workspace" } as const;
const COMPARE_FILE = { path: "src/client/a.ts", isDirectory: false, surface: "compare" } as const;

describe("buildFileMenu", () => {
  it("offers open, copy and reference on a workspace file", () => {
    const entries = buildFileMenu(WORKSPACE_FILE, t, { hasComposer: true });

    expect(entries.map(entry => entry.id)).toEqual([
      FILE_MENU_ACTION.open,
      FILE_MENU_ACTION.copyPath,
      FILE_MENU_ACTION.reference,
    ]);
    expect(entries.map(entry => entry.label)).toEqual([
      "file.menu.open",
      "file.menu.copyPath",
      "file.menu.reference",
    ]);
    expect(entries.map(entry => entry.disabled)).toEqual([undefined, undefined, undefined]);
  });

  it("keeps only the copy row on a directory", () => {
    // A directory has no workspace file to open, and the reference spelling is
    // the file's; the one row that is true of both is the path.
    const entries = buildFileMenu(WORKSPACE_DIRECTORY, t, { hasComposer: true });

    expect(entries.map(entry => entry.id)).toEqual([FILE_MENU_ACTION.copyPath]);
    expect(entries.map(entry => entry.label)).toEqual(["file.menu.copyPath"]);
  });

  it("disables the reference row without a composer, with the reason on the row", () => {
    const entries = buildFileMenu(WORKSPACE_FILE, t, { hasComposer: false });
    const reference = entries.find(entry => entry.id === FILE_MENU_ACTION.reference);

    expect(reference?.disabled).toBe(true);
    expect(reference?.reason).toBe("file.menu.reference.noComposer");
    // The row stays in place: a menu that loses its last line between hosts
    // reads as a different menu, and the reader is owed the reason instead.
    expect(entries).toHaveLength(3);
  });

  it("offers copy and reference on a comparison file, never open", () => {
    // The comparison reads a commit version, not the working tree, so there is
    // no file in the workspace for an open row to name.
    const entries = buildFileMenu(COMPARE_FILE, t, { hasComposer: true });

    expect(entries.map(entry => entry.id)).toEqual([FILE_MENU_ACTION.copyPath, FILE_MENU_ACTION.reference]);
  });

  it("produces no menu for a row with no path", () => {
    expect(buildFileMenu(undefined, t)).toEqual([]);
    expect(buildFileMenu({ path: "", isDirectory: false, surface: "workspace" }, t)).toEqual([]);
  });

  it("copies the workspace-relative path and references it as @path", () => {
    expect(fileMenuCopyText(WORKSPACE_FILE)).toBe("src/client/a.ts");
    expect(fileMenuReferenceText(WORKSPACE_FILE)).toBe("@src/client/a.ts");
  });
});

describe("fileMenuKey", () => {
  const base = { altKey: false, ctrlKey: false, metaKey: false, shiftKey: false };

  it("claims Shift+F10 and the ContextMenu key", () => {
    expect(fileMenuKey({ ...base, key: "F10", shiftKey: true })).toBe(true);
    expect(fileMenuKey({ ...base, key: "ContextMenu" })).toBe(true);
  });

  it("leaves chords, an already-handled key and an IME composition alone", () => {
    expect(fileMenuKey({ ...base, key: "F10", shiftKey: true, ctrlKey: true })).toBe(false);
    expect(fileMenuKey({ ...base, key: "F10", shiftKey: true, altKey: true })).toBe(false);
    expect(fileMenuKey({ ...base, key: "F10" })).toBe(false);
    expect(fileMenuKey({ ...base, key: "ContextMenu", metaKey: true })).toBe(false);
    expect(fileMenuKey({ ...base, key: "ContextMenu", defaultPrevented: true })).toBe(false);
    expect(fileMenuKey({ ...base, key: "ContextMenu", nativeEvent: { isComposing: true } })).toBe(false);
  });
});

const HASH = "ce39fc40496405dde7d61d9617c5190362505f70";

/** Two tracked files and one untracked directory, in the panel's status grammar. */
const DIRTY_STATUS = [
  "1 .M N... 100644 100644 100644 aaa bbb src/client/a.ts",
  "1 .M N... 100644 100644 100644 ccc ddd README.md",
  "? notes/",
].join("\0");

function snapshot(): GitSnapshot {
  return {
    root: "/repo",
    isRepository: true,
    head: { hash: HASH, branch: "main", detached: false, ahead: 0, behind: 0 },
    branches: [],
    changes: [],
    stats: [],
    status: DIRTY_STATUS,
    commits: [{ hash: HASH, parents: [], author: "Alice", time: 1_700_000_000, subject: "a commit", refs: [] }],
    lanes: [],
    remotes: [],
    counts: { commits: 1, branches: 0, changes: 2 },
  };
}

function remoteFace(): GitRemoteFace {
  return {
    snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => ({ ok: true, value: { ok: true, snapshot: snapshot() } })),
    query: vi.fn(),
    commit: vi.fn(async () => ({ ok: true as const, value: { ok: false as const, error: { code: "x", message: "x" } } })),
    branches: vi.fn(),
    switchBranch: vi.fn(),
    show: vi.fn(),
  } as unknown as GitRemoteFace;
}

function rightClick(element: HTMLElement): MouseEvent {
  const event = new MouseEvent("contextmenu", {
    bubbles: true,
    cancelable: true,
    clientX: 40,
    clientY: 30,
    button: 2,
  });
  element.dispatchEvent(event);
  return event;
}

function pressKey(element: HTMLElement, key: string, init: KeyboardEventInit = {}): KeyboardEvent {
  const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init });
  element.dispatchEvent(event);
  return event;
}

describe("the Git view's file row menu", () => {
  let host: HTMLDivElement;
  let root: Root;
  let clipboard: PropertyDescriptor | undefined;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    clipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    if (clipboard === undefined) delete (navigator as { clipboard?: unknown }).clipboard;
    else Object.defineProperty(navigator, "clipboard", clipboard);
  });

  async function mount(inputActions?: ReferenceInputActions): Promise<void> {
    const face = remoteFace();
    const workbench: WorkbenchFace = { version: 1, currentSessionId: () => "s1" };
    const View = createGitExplorerView({ workbench, version: 1, t, remote: () => face });
    await act(async () => {
      root.render(
        createElement(View, {
          sessionId: "s1",
          ...(inputActions === undefined ? {} : { inputActions }),
        }),
      );
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });
  }

  function row(name: string): HTMLElement {
    const found = [...host.querySelectorAll<HTMLElement>('[data-testid="git-change-file"]')].find(candidate =>
      candidate.textContent?.includes(name),
    );
    if (found === undefined) throw new Error(`change row ${name} missing`);
    return found;
  }

  function menu(): HTMLElement | undefined {
    return host.querySelector<HTMLElement>('[data-testid="git-file-menu"]') ?? undefined;
  }

  function menuItem(action: string): HTMLButtonElement {
    const item = host.querySelector<HTMLButtonElement>(`[data-testid="git-file-menu-item"][data-action="${action}"]`);
    if (item === null) throw new Error(`menu item ${action} missing`);
    return item;
  }

  function stubClipboard(writeText: (text: string) => Promise<void>): void {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  }

  it("opens on the right-clicked change file without moving the row cursor", async () => {
    await mount();
    const target = row("a.ts");
    const before = host.querySelector<HTMLElement>('[data-cursor="true"]');
    expect(before).not.toBeNull();

    await act(async () => {
      rightClick(target);
    });

    expect(menu()).not.toBeUndefined();
    expect([...host.querySelectorAll<HTMLElement>('[data-testid="git-file-menu-item"]')].map(item => item.dataset.action)).toEqual([
      FILE_MENU_ACTION.open,
      FILE_MENU_ACTION.copyPath,
      FILE_MENU_ACTION.reference,
    ]);
    // The gesture names a row for the menu; it is not a navigation, so the
    // cursor stays where the keyboard left it.
    expect(host.querySelector<HTMLElement>('[data-cursor="true"]')).toBe(before);
    expect(target.dataset.cursor).toBe("false");
  });

  it("opens on Shift+F10 from the focused row", async () => {
    await mount();
    const target = row("a.ts");
    target.focus();

    await act(async () => {
      pressKey(target, "F10", { shiftKey: true });
    });

    expect(menu()).not.toBeUndefined();
  });

  it("opens for the cursor row when the list itself owns focus", async () => {
    const writeText = vi.fn(async () => undefined);
    stubClipboard(writeText);
    await mount();
    const scroll = host.querySelector<HTMLElement>('[data-testid="git-changes-scroll"]');
    if (scroll === null) throw new Error("changes scroll missing");

    // Arrow navigation parks focus on the scroll container, which is the
    // keyboard's normal resting place while choosing a row.
    await act(async () => {
      pressKey(scroll, "End");
    });
    expect(document.activeElement).toBe(scroll);

    await act(async () => {
      pressKey(scroll, "F10", { shiftKey: true });
    });
    expect(menu()).not.toBeUndefined();

    await act(async () => {
      menuItem(FILE_MENU_ACTION.copyPath).click();
      await Promise.resolve();
    });
    expect(writeText).toHaveBeenCalledWith("src/client/a.ts");
  });

  it("closes on Escape and hands focus back to the row", async () => {
    await mount();
    const target = row("a.ts");
    target.focus();

    await act(async () => {
      pressKey(target, "F10", { shiftKey: true });
    });
    expect(document.activeElement?.getAttribute("data-testid")).toBe("git-file-menu-item");

    await act(async () => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    });

    expect(menu()).toBeUndefined();
    expect(document.activeElement).toBe(target);
  });

  it("writes the workspace-relative path when the copy row runs", async () => {
    const writeText = vi.fn(async () => undefined);
    stubClipboard(writeText);
    await mount();
    await act(async () => {
      rightClick(row("a.ts"));
    });

    await act(async () => {
      menuItem(FILE_MENU_ACTION.copyPath).click();
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith("src/client/a.ts");
    expect(menu()).toBeUndefined();
  });

  it("writes @path as plain text through the composer's insertText", async () => {
    const span = { start: 4, end: 4, draftRev: 7 };
    const captureInsertion = vi.fn(() => span);
    const insertText = vi.fn(() => true);
    await mount({ captureInsertion, insertText });
    await act(async () => {
      rightClick(row("a.ts"));
    });

    await act(async () => {
      menuItem(FILE_MENU_ACTION.reference).click();
    });

    expect(insertText).toHaveBeenCalledWith("@src/client/a.ts", span);
  });

  it("leaves the reference row disabled and explains the missing composer", async () => {
    await mount();
    await act(async () => {
      rightClick(row("a.ts"));
    });

    const reference = menuItem(FILE_MENU_ACTION.reference);
    expect(reference.disabled).toBe(true);
    expect(reference.title).toBe("file.menu.reference.noComposer");
  });

  it("offers only the copy row on a directory", async () => {
    await mount();
    const directory = row("notes");
    expect(directory.dataset.directory).toBe("true");

    await act(async () => {
      rightClick(directory);
    });

    expect([...host.querySelectorAll<HTMLElement>('[data-testid="git-file-menu-item"]')].map(item => item.dataset.action)).toEqual([
      FILE_MENU_ACTION.copyPath,
    ]);
  });

  it("says so when the clipboard refuses the write", async () => {
    stubClipboard(async () => Promise.reject(new Error("denied")));
    await mount();
    await act(async () => {
      rightClick(row("a.ts"));
    });

    await act(async () => {
      menuItem(FILE_MENU_ACTION.copyPath).click();
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(host.querySelector('[data-testid="git-notice"]')?.textContent).toBe("file.notice.copyFailed");
  });
});

describe("the comparison surface's file rows", () => {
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

  it("reports the right-clicked file row to the panel", async () => {
    const onFileMenu = vi.fn();
    const listing: RefListingResult = {
      ok: true,
      listing: {
        repo: "repo",
        head: { kind: "branch", ref: "feature", shortHash: "abc1234" },
        refs: [
          { name: "feature", kind: "branch", isDefault: false },
          { name: "main", kind: "branch", isDefault: true },
        ],
        defaultBase: "main",
      },
    };
    const compare: CompareSnapshotResult = {
      ok: true,
      compare: {
        reading: {
          base: { input: "main", hash: "a".repeat(40), short: "aaaaaaa" },
          head: { input: "feature", hash: "b".repeat(40), short: "bbbbbbb" },
          mergeBase: { hash: "c".repeat(40), short: "ccccccc" },
          ahead: 1,
          behind: 0,
        },
        commits: { commits: [], truncated: false },
        files: {
          files: [{ path: "src/client/a.ts", status: "modified", additions: 1, deletions: 0, binary: false }],
          summary: { files: 1, additions: 1, deletions: 0 },
        },
      },
    };
    const runtime: CompareRuntime = {
      loadRefs: vi.fn(async () => listing),
      loadCompare: vi.fn(async () => compare),
      loadDiff: vi.fn(async () => ({ ok: false as const, error: { code: "bad-request" as const, message: "" } })),
    };
    const strings = new Proxy({}, { get: (_target, key) => String(key) }) as CompareViewStrings;
    const Surface = createCompareSurface({ installStyles: () => undefined });
    await act(async () => {
      root.render(
        createElement(Surface, {
          sessionId: "s1",
          runtime,
          strings,
          memory: {},
          onOpenInGit: () => undefined,
          onExit: () => undefined,
          onFileMenu,
        }),
      );
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    const filesTab = host.querySelector<HTMLElement>('[data-testid="compare-tab-files"]');
    if (filesTab === null) throw new Error("files tab missing");
    await act(async () => {
      filesTab.click();
    });
    const fileRow = host.querySelector<HTMLElement>('[data-testid="file-row"]');
    if (fileRow === null) throw new Error("file row missing");

    await act(async () => {
      rightClick(fileRow);
    });

    expect(onFileMenu).toHaveBeenCalledTimes(1);
    expect(onFileMenu.mock.calls[0]?.[0]).toBe("src/client/a.ts");
    expect(onFileMenu.mock.calls[0]?.[2]).toBe(fileRow);
  });
});
