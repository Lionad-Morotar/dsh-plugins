// @vitest-environment jsdom
/**
 * The remote rows of the context menu.
 *
 * One level of submenu is the host `Menu`'s hard limit, so the two remote
 * actions are top-level rows with the remotes under them rather than rows nested
 * inside "copy path". These tests pin that shape and the two ways a row can be
 * unavailable (no remote at all, and a remote whose URL the client could not
 * parse), plus the wiring that turns the open row into a real browser window.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  MENU_ACTION,
  buildContextMenu,
  type ContextMenuEntry,
  type ContextMenuRow,
} from "../src/client/context-menu.ts";
import type { RemoteLink } from "../src/client/remote-url.ts";
import { createFsExplorerView, type WorkbenchFace } from "../src/client/view.tsx";
import type { WorkspaceClient } from "../src/client/workspace-face.ts";
import type { WorkspaceCapabilities } from "../src/host/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

function fileRow(): ContextMenuRow {
  return { type: "entry", path: "docs/a.md", name: "a.md", kind: "file" };
}

function capabilities(): WorkspaceCapabilities {
  return { fileManager: "finder", canReveal: true };
}

/** Two links, as the builder would produce for one repository. */
function links(): readonly RemoteLink[] {
  return [
    {
      id: "copy.remote.origin",
      name: "origin",
      label: "origin · GitHub",
      url: "https://github.com/acme/app/blob/main/a.md",
    },
    {
      id: "copy.remote.upstream",
      name: "upstream",
      label: "upstream · GitHub",
      url: "https://github.com/acme/up/app/blob/main/a.md",
    },
  ];
}

/** The menu for one file row, with the given remote links. */
function menuWith(remoteLinks: readonly RemoteLink[] | undefined): readonly ContextMenuEntry[] {
  return buildContextMenu(
    {
      row: fileRow(),
      notices: { workspace: true },
      capabilities: capabilities(),
      absolutePath: "/repo/a.md",
      createParent: "docs",
      remoteLinks,
      bookmarkTarget: undefined,
    },
    t,
  );
}

/** One row by action id. */
function entry(entries: readonly ContextMenuEntry[], id: string): ContextMenuEntry {
  const found = entries.find(candidate => candidate.id === id);
  if (found === undefined) throw new Error(`the menu has no ${id} row`);
  return found;
}

describe("buildContextMenu remote rows", () => {
  it("lists one submenu row per remote", () => {
    const entries = menuWith(links());
    const remote = entry(entries, MENU_ACTION.copyRemote);
    expect(remote.label).toBe("menu.copy.remote");
    expect(remote.disabled).not.toBe(true);
    expect(remote.submenu?.map(child => child.id)).toEqual(["copy.remote.origin", "copy.remote.upstream"]);
    expect(remote.submenu?.map(child => child.label)).toEqual(["origin · GitHub", "upstream · GitHub"]);
  });

  it("disables the row with a reason when the repository has no remote", () => {
    const remote = entry(menuWith([]), MENU_ACTION.copyRemote);
    expect(remote.disabled).toBe(true);
    expect(remote.reason).toBe("menu.copy.remote.reason");
    // No submenu: an empty card would look like a bug.
    expect(remote.submenu).toBeUndefined();
  });

  it("disables the row when the channel never answered", () => {
    expect(entry(menuWith(undefined), MENU_ACTION.copyRemote).disabled).toBe(true);
  });

  it("keeps the remote row out of the copy submenu, one level deep", () => {
    // The host `Menu` opens exactly one level. Nesting this row inside "copy
    // path" would make it a second level and it would silently never open.
    const entries = menuWith(links());
    const copy = entry(entries, "menu.copy");
    expect(copy.submenu?.map(child => child.id)).toEqual([MENU_ACTION.copyAbsolute, MENU_ACTION.copyRelative]);
    expect(entries.map(candidate => candidate.id)).toContain(MENU_ACTION.copyRemote);
  });

  it("places the remote row after the copy submenu", () => {
    expect(menuWith(links()).map(candidate => candidate.id)).toEqual([
      MENU_ACTION.createFile,
      MENU_ACTION.createFolder,
      MENU_ACTION.reveal,
      "menu.copy",
      MENU_ACTION.copyRemote,
      MENU_ACTION.openRemote,
      MENU_ACTION.reference,
      MENU_ACTION.addBookmark,
    ]);
  });

  it("does not offer the remote row on the blank area", () => {
    // The blank area has no path, so there is nothing to link to.
    const entries = buildContextMenu(
      {
        row: undefined,
        notices: { workspace: true },
        capabilities: capabilities(),
        absolutePath: undefined,
        createParent: "",
        remoteLinks: links(),
        bookmarkTarget: undefined,
      },
      t,
    );
    expect(entries.some(candidate => candidate.id === MENU_ACTION.copyRemote)).toBe(false);
    expect(entries.some(candidate => candidate.id === MENU_ACTION.openRemote)).toBe(false);
  });

  it("keeps the action id prefix stable for the view's dispatch", () => {
    expect(MENU_ACTION.copyRemote).toBe("copy.remote");
    expect(MENU_ACTION.openRemote).toBe("open.remote");
  });
});

describe("buildContextMenu open rows", () => {
  it("offers one open row per remote beside the copy row", () => {
    const entries = menuWith(links());
    const copy = entry(entries, MENU_ACTION.copyRemote);
    const open = entry(entries, MENU_ACTION.openRemote);
    expect(copy.disabled).not.toBe(true);
    expect(open.label).toBe("menu.open.remote");
    expect(open.disabled).not.toBe(true);
    // Both parents name every remote: the reader picks the verb, then the
    // remote, and the two lists always agree.
    expect(copy.submenu).toHaveLength(links().length);
    expect(open.submenu).toHaveLength(links().length);
    // The label is the remote link's own label, so a reader sees the same
    // remote name under both actions.
    expect(open.submenu?.map(child => child.label)).toEqual(["origin · GitHub", "upstream · GitHub"]);
    expect(open.submenu?.map(child => child.id)).toEqual(["open.remote.origin", "open.remote.upstream"]);
  });

  it("keeps both remote rows at the top level, one submenu each", () => {
    const entries = menuWith(links());
    expect(entry(entries, MENU_ACTION.openRemote).submenu).toHaveLength(2);
    // Neither remote parent hides inside another row's children: the host menu
    // would never open a second level.
    for (const parent of entries) {
      expect(parent.submenu?.some(child => child.id === MENU_ACTION.openRemote)).not.toBe(true);
    }
  });

  it("disables the open row with a reason when there is no usable remote", () => {
    // An unparsable URL is filtered out before the menu, so the unusable case
    // arrives here as an empty list, exactly like a repository with no remote.
    const open = entry(menuWith([]), MENU_ACTION.openRemote);
    expect(open.disabled).toBe(true);
    expect(open.reason).toBe("menu.open.remote.reason");
    expect(open.submenu).toBeUndefined();
  });

  it("disables the open row when the channel never answered", () => {
    const open = entry(menuWith(undefined), MENU_ACTION.openRemote);
    expect(open.disabled).toBe(true);
    expect(open.reason).toBe("menu.open.remote.reason");
  });
});

/** One opened browser window, as the test stub recorded it. */
interface OpenCall {
  readonly url: string;
  readonly target: string | undefined;
  readonly features: string | undefined;
}

const workbench: WorkbenchFace = {
  version: 1,
  currentSessionId: () => "s1",
  openViewOrSwitch: () => ({ opened: false, focused: false }),
};

/** The listing every dispatch test mounts over. */
const LISTING = {
  ok: true as const,
  value: { entries: [{ name: "a.md", type: "file" }], truncated: false },
};

/** A workspace that answers one file's canonical path. */
function fakeWorkspace(): WorkspaceClient {
  return {
    capabilities: async () => ({ ok: true, capabilities: capabilities() }),
    info: async () => ({
      ok: true,
      info: { absolutePath: "/repo/a.md", type: "file", exists: true },
    }),
    reveal: async () => ({ ok: true }),
  };
}

/** The repository snapshot the remote links are built from. */
const snapshot = {
  ok: true as const,
  value: {
    status: "",
    root: "/repo",
    head: { hash: "abc", branch: "main", detached: false },
    remotes: [{ name: "origin", url: "git@github.com:acme/app.git" }],
  },
};

describe("open remote dispatch", () => {
  let host: HTMLDivElement;
  let root: Root;
  let opened: OpenCall[];
  let originalOpen: typeof window.open;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    opened = [];
    originalOpen = window.open;
    window.open = ((url?: string | URL, target?: string, features?: string): Window | null => {
      opened.push({ url: String(url), target, features });
      return window;
    }) as typeof window.open;
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
    window.open = originalOpen;
  });

  /** Mount the view over one file and wait for the tree and its Git snapshot. */
  async function mount(): Promise<void> {
    const View = createFsExplorerView({
      workbench,
      version: 1,
      t,
      files: () => ({ list: async () => LISTING }),
      status: () => ({ snapshot: async () => snapshot }),
      workspace: fakeWorkspace,
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
    });
    for (let index = 0; index < 6; index += 1) {
      await act(async () => {
        await Promise.resolve();
      });
    }
  }

  /** Right-click the file row and let the info probe settle. */
  async function rightClick(): Promise<void> {
    const row = host.querySelector<HTMLElement>('[data-path="a.md"]');
    if (row === null) throw new Error("no row for a.md");
    await act(async () => {
      row.dispatchEvent(
        new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 40, clientY: 60 }),
      );
    });
    for (let index = 0; index < 6; index += 1) {
      await act(async () => {
        await Promise.resolve();
      });
    }
  }

  /** The menu row for one action id. */
  function menuItem(action: string): HTMLElement {
    const found = host.querySelector<HTMLElement>(`[data-action="${action}"]`);
    if (found === null) throw new Error(`no menu row for ${action}`);
    return found;
  }

  /** Open the remote submenu and choose the origin entry. */
  async function chooseOpenOrigin(): Promise<void> {
    await act(async () => {
      menuItem("open.remote").click();
    });
    await act(async () => {
      menuItem("open.remote.origin").click();
    });
    await act(async () => {
      await Promise.resolve();
    });
  }

  it("hands the remote's URL to window.open once and closes the menu first", async () => {
    await mount();
    await rightClick();
    await chooseOpenOrigin();

    expect(opened).toHaveLength(1);
    expect(opened[0]).toEqual({
      url: "https://github.com/acme/app/blob/main/a.md",
      target: "_blank",
      features: "noopener,noreferrer",
    });
    // The menu is a one-shot: it is gone by the time the window opens.
    expect(host.querySelector('[data-testid="fx-menu"]')).toBeNull();
    // A new window is its own visible result, so nothing is announced.
    expect(host.querySelector('[data-testid="fx-notice"]')).toBeNull();
  });

  it("stays silent when the browser answers null, as Chrome does for a noopener tab", async () => {
    window.open = ((url?: string | URL, target?: string, features?: string): Window | null => {
      opened.push({ url: String(url), target, features });
      return null;
    }) as typeof window.open;
    await mount();
    await rightClick();
    await chooseOpenOrigin();

    // The tab was opened; Chrome just has no window handle to give back.
    expect(opened).toHaveLength(1);
    expect(host.querySelector('[data-testid="fx-notice"]')).toBeNull();
  });

  it("announces the blocked window when window.open throws", async () => {
    window.open = (() => {
      throw new Error("blocked");
    }) as typeof window.open;
    await mount();
    await rightClick();
    await chooseOpenOrigin();

    expect(opened).toHaveLength(0);
    const notice = host.querySelector('[data-testid="fx-notice"]');
    expect(notice?.textContent).toBe("notice.openRemoteBlocked");
    expect(notice?.getAttribute("data-tone")).toBe("error");
  });
});
