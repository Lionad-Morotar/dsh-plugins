// @vitest-environment jsdom
/**
 * The tree column's collapse, as the reader meets it.
 *
 * The product decision under test is the memory, not the pixels: collapsing is
 * a workspace-scoped choice, so another workspace's tree must still arrive
 * open, and a jump that targets a tree row must put the tree back on screen
 * rather than answering with a fold the reader cannot see past.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createFsExplorerView, type WorkbenchFace } from "../src/client/view.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

const workbench: WorkbenchFace = {
  version: 1,
  currentSessionId: () => "s1",
  openViewOrSwitch: () => ({ opened: true, focused: true }),
};

function files(): { list: () => Promise<unknown>; read: () => Promise<unknown> } {
  const levels: Record<string, { name: string; kind: "file" | "directory" }[]> = {
    ".": [
      { name: "README.md", kind: "file" },
      { name: "src", kind: "directory" },
    ],
  };
  return {
    list: async (_sessionId?: string, path?: string) => ({ entries: levels[path ?? "."] ?? [] }),
    read: async () => ({ text: "# readme", offset: 1, total: 1, eof: true }),
  };
}

/** A status face whose snapshot answers one repository root. */
function statusOf(root: string | undefined) {
  return () => ({
    snapshot: async () => ({ ok: true, value: { status: "", root } }),
  });
}

/** A status face whose answer the test releases, to stand in for a slow host. */
function heldStatus(root: string): { face: () => { snapshot: () => Promise<unknown> }; release(): void } {
  let resolve: (value: unknown) => void = () => undefined;
  const answer = new Promise<unknown>(done => {
    resolve = done;
  });
  return {
    face: () => ({ snapshot: () => answer }),
    release: () => resolve({ ok: true, value: { status: "", root } }),
  };
}

describe("tree sidebar collapse", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    localStorage.clear();
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  async function show(status = statusOf("/work/repo")): Promise<void> {
    const View = createFsExplorerView({
      workbench,
      version: 1,
      t,
      files,
      status,
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
    });
    // The root listing, the status settle, and a paint.
    for (let index = 0; index < 6; index += 1) {
      await act(async () => {
        await Promise.resolve();
      });
    }
  }

  function collapseButton(): HTMLButtonElement | null {
    return host.querySelector<HTMLButtonElement>('[data-testid="fs-sidebar-collapse"]');
  }

  function expandButton(): HTMLButtonElement | null {
    return host.querySelector<HTMLButtonElement>('[data-testid="fs-sidebar-expand"]');
  }

  async function click(button: HTMLButtonElement | null): Promise<void> {
    if (button === null) throw new Error("no button");
    await act(async () => {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
  }

  it("collapses the tree to a rail and remembers it per workspace", async () => {
    await show();

    expect(host.querySelector(".fx-tree-pane")).not.toBeNull();
    await click(collapseButton());

    expect(host.querySelector(".fx-tree-pane")).toBeNull();
    expect(expandButton()).not.toBeNull();
    // The write is keyed by the repository the status snapshot reported.
    expect(localStorage.getItem("dsh-fs-explorer.sidebar-collapsed./work/repo")).toBe("1");
  });

  it("expands back and clears the remembered state", async () => {
    await show();
    await click(collapseButton());
    await click(expandButton());

    expect(host.querySelector(".fx-tree-pane")).not.toBeNull();
    expect(localStorage.getItem("dsh-fs-explorer.sidebar-collapsed./work/repo")).toBeNull();
  });

  it("restores a remembered collapse on the next mount", async () => {
    localStorage.setItem("dsh-fs-explorer.sidebar-collapsed./work/repo", "1");
    await show();

    expect(host.querySelector(".fx-tree-pane")).toBeNull();
    expect(expandButton()).not.toBeNull();
  });

  it("keeps another workspace's tree open", async () => {
    localStorage.setItem("dsh-fs-explorer.sidebar-collapsed./work/other", "1");
    await show();

    expect(host.querySelector(".fx-tree-pane")).not.toBeNull();
  });

  it("lands an early click under its repository, not the no-repository bucket", async () => {
    const held = heldStatus("/work/repo");
    const View = createFsExplorerView({ workbench, version: 1, t, files, status: held.face });
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
    });
    for (let index = 0; index < 6; index += 1) {
      await act(async () => {
        await Promise.resolve();
      });
    }

    // The reader folds the tree while the host has not said which repository
    // this is. The click moves the screen; nothing is stored yet.
    await click(collapseButton());
    expect(host.querySelector(".fx-tree-pane")).toBeNull();
    expect(localStorage.getItem("dsh-fs-explorer.sidebar-collapsed.")).toBeNull();

    // The repository arrives: the intent now lands under its key, and the tree
    // stays folded.
    await act(async () => {
      held.release();
    });
    for (let index = 0; index < 6; index += 1) {
      await act(async () => {
        await Promise.resolve();
      });
    }
    expect(host.querySelector(".fx-tree-pane")).toBeNull();
    expect(localStorage.getItem("dsh-fs-explorer.sidebar-collapsed./work/repo")).toBe("1");
    expect(localStorage.getItem("dsh-fs-explorer.sidebar-collapsed.")).toBeNull();
  });

  it("expands the tree when a reveal names a row", async () => {
    localStorage.setItem("dsh-fs-explorer.sidebar-collapsed./work/repo", "1");
    await show();
    expect(host.querySelector(".fx-tree-pane")).toBeNull();

    // A reference chip's jump arrives as the shell's view request; re-rendering
    // with one is exactly how the shell delivers it to this tab.
    const Factory = createFsExplorerView({ workbench, version: 1, t, files, status: statusOf("/work/repo") });
    await act(async () => {
      root.render(
        createElement(Factory, {
          sessionId: "s1",
          viewRequest: { view: "fs-explorer", focus: "reveal:README.md" },
          completeViewRequest: () => undefined,
        }),
      );
    });
    for (let index = 0; index < 6; index += 1) {
      await act(async () => {
        await Promise.resolve();
      });
    }

    expect(host.querySelector(".fx-tree-pane")).not.toBeNull();
    expect(localStorage.getItem("dsh-fs-explorer.sidebar-collapsed./work/repo")).toBeNull();
  });
});
