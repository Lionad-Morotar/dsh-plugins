// @vitest-environment jsdom
/**
 * Opening a file from outside the tree: where the keyboard goes, and where
 * the tree cursor does not.
 *
 * A command panel hands the file view an absolute path (`abs:<path>`). That
 * file has no row in the tree, so the tree must not keep highlighting whatever
 * row it happened to rest on before; and because the reader's gesture came from
 * outside, the keyboard belongs to the file that just opened.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createFsExplorerView, type WorkbenchFace, type ViewWiring } from "../src/client/view.tsx";
import type { WorkspaceFilesFace } from "../src/client/wire.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

const files: WorkspaceFilesFace = {
  list: async (_sessionId, path) => {
    if (path === "." || path === "") {
      return {
        entries: [
          { name: "alpha", kind: "directory" },
          { name: "beta.txt", kind: "file" },
        ],
      };
    }
    return { entries: [] };
  },
  read: async (_sessionId, path) => ({ text: `body of ${path}`, offset: 1, lines: 1, eof: true }),
};

const workbench: WorkbenchFace = {
  version: 1,
  currentSessionId: () => "s1",
  openViewOrSwitch: () => ({ opened: true, focused: true }),
};

const OUTSIDE = "/Users/lionad/.CFUserTextEncoding";

async function settle(host: HTMLElement, predicate: () => boolean): Promise<void> {
  for (let attempt = 0; attempt < 300; attempt += 1) {
    if (predicate()) return;
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 5));
    });
  }
  expect(predicate()).toBe(true);
}

describe("opening an outside file", () => {
  let host: HTMLDivElement;
  let root: Root | undefined;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
  });

  afterEach(async () => {
    if (root !== undefined) {
      const current = root;
      root = undefined;
      await act(async () => current.unmount());
    }
    host.remove();
  });

  function makeView(wiring: Partial<ViewWiring> = {}) {
    return createFsExplorerView({
      workbench,
      version: 1,
      t,
      files: () => files,
      status: () => undefined,
      ...wiring,
    });
  }

  async function mount(View: ReturnType<typeof createFsExplorerView>, focus?: string): Promise<void> {
    root = createRoot(host);
    await act(async () => {
      root?.render(
        createElement(View, {
          sessionId: "s1",
          ...(focus === undefined ? {} : { viewRequest: { view: "fs-explorer", focus } }),
        }),
      );
    });
    await settle(host, () => host.querySelector('[data-path="alpha"]') !== null);
  }

  function cursor(): string | null {
    return host.querySelector("[data-cursor='true']")?.getAttribute("data-path") ?? null;
  }

  it("puts the keyboard on the opened file, not on the tree", async () => {
    const View = makeView();
    await mount(View, `abs:${OUTSIDE}`);
    await settle(host, () => document.activeElement !== document.body);
    const body = host.querySelector<HTMLElement>('[data-testid="fs-preview-body"]');
    expect(body).not.toBeNull();
    expect(document.activeElement).toBe(body);
  });

  it("leaves no cursor pointing at a row the opened file is not", async () => {
    const View = makeView();
    await mount(View);
    // Put the cursor on a real row first: the claim is that opening an outside
    // file clears it, not that it was never set.
    const tree = host.querySelector<HTMLElement>('[data-testid="fs-tree-scroll"]');
    await act(async () => {
      tree?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
    });
    expect(cursor()).not.toBeNull();
    await act(async () => {
      root?.render(
        createElement(View, {
          sessionId: "s1",
          viewRequest: { view: "fs-explorer", focus: `abs:${OUTSIDE}` },
        }),
      );
    });
    await settle(host, () => document.activeElement !== document.body);
    expect(cursor()).toBeNull();
  });

  it("still lands the keyboard on the file for a workspace path", async () => {
    const View = makeView();
    await mount(View, "path:beta.txt");
    await settle(host, () => document.activeElement !== document.body);
    expect(document.activeElement).toBe(host.querySelector('[data-testid="fs-preview-body"]'));
  });
});

describe("a failed panel that comes back", () => {
  let host: HTMLDivElement;
  let root: Root | undefined;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
  });

  afterEach(async () => {
    if (root !== undefined) {
      const current = root;
      root = undefined;
      await act(async () => current.unmount());
    }
    host.remove();
  });

  it("retries once when its tab becomes visible again", async () => {
    let calls = 0;
    const flaky: WorkspaceFilesFace = {
      list: async () => ({ entries: [] }),
      read: async () => {
        calls += 1;
        return calls === 1
          ? { ok: false, error: { code: "workspace-file/not-found", message: "no entry at the file" } }
          : { text: "recovered body", offset: 1, lines: 1, eof: true };
      },
    };
    const { PreviewPane } = await import("../src/client/preview-pane.tsx");
    const view = (visible: boolean) =>
      createElement(PreviewPane, { sessionId: "s1", t, files: flaky, path: "notes.txt", visible });

    root = createRoot(host);
    await act(async () => {
      root?.render(view(true));
    });
    await settle(host, () => host.querySelector('[data-state="failed"]') !== null);

    await act(async () => {
      root?.render(view(false));
    });
    await act(async () => {
      root?.render(view(true));
    });
    await settle(host, () => host.textContent?.includes("recovered body") === true);
    expect(calls).toBeGreaterThan(1);
  });
});

describe("an absolute path inside the workspace", () => {
  let host: HTMLDivElement;
  let root: Root | undefined;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
  });

  afterEach(async () => {
    if (root !== undefined) {
      const current = root;
      root = undefined;
      await act(async () => current.unmount());
    }
    host.remove();
  });

  it("opens under its workspace spelling, so the tab is not a second copy of the file", async () => {
    const workspace = {
      capabilities: async () => ({ ok: true as const, capabilities: { fileManager: null, canReveal: false } }),
      info: async () => ({
        ok: true as const,
        info: { absolutePath: "/repo/beta.txt", relativePath: "beta.txt", type: "file" as const, exists: true },
      }),
      reveal: async () => ({ ok: true as const }),
    };
    const View = createFsExplorerView({
      workbench,
      version: 1,
      t,
      files: () => files,
      status: () => undefined,
      workspace: () => workspace,
    });
    root = createRoot(host);
    await act(async () => {
      root?.render(
        createElement(View, {
          sessionId: "s1",
          viewRequest: { view: "fs-explorer", focus: "abs:/repo/beta.txt" },
        }),
      );
    });
    await settle(host, () => host.querySelector('[data-testid="fs-preview-body"]') !== null);
    const tab = host.querySelector('[data-testid="fs-tab"]');
    expect(tab?.getAttribute("data-path")).toBe("beta.txt");
    expect(host.querySelector('[data-testid="fs-preview-body"]')?.textContent).toContain("body of beta.txt");
  });
});

describe("a panel outside the workspace", () => {
  let host: HTMLDivElement;
  let root: Root | undefined;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
  });

  afterEach(async () => {
    if (root !== undefined) {
      const current = root;
      root = undefined;
      await act(async () => current.unmount());
    }
    host.remove();
  });

  it("opens a sibling from the breadcrumb with its absolute spelling intact", async () => {
    // The listing answers absolute paths, because that is what an outside
    // directory is written in. Treating one as a workspace path drops the
    // leading slash and asks the host about a file that does not exist.
    const listed = {
      path: "/Users/lionad/proj",
      entries: [
        { name: "a.md", kind: "file" as const },
        { name: "b.md", kind: "file" as const },
      ],
      truncated: false,
    };
    const workspace = {
      capabilities: async () => ({ ok: true as const, capabilities: { fileManager: null, canReveal: false } }),
      info: async () => ({
        ok: false as const,
        error: { code: "outside-workspace" as const, message: "outside" },
      }),
      reveal: async () => ({ ok: true as const }),
      listExternal: async () => ({ ok: true as const, listing: listed }),
      grantExternal: async () => ({ ok: true as const, listing: listed, target: listed.path }),
    };
    const View = createFsExplorerView({
      workbench,
      version: 1,
      t,
      files: () => files,
      status: () => undefined,
      workspace: () => workspace,
    });
    root = createRoot(host);
    await act(async () => {
      root?.render(
        createElement(View, {
          sessionId: "s1",
          viewRequest: { view: "fs-explorer", focus: "abs:/Users/lionad/proj/a.md" },
        }),
      );
    });
    await settle(host, () => host.querySelector('[data-testid="fs-preview-body"]') !== null);

    // The file's own crumb asks for its directory, which is where the sibling sits.
    const crumbs = host.querySelectorAll<HTMLElement>('[data-testid="fs-preview-crumb"]');
    await act(async () => {
      crumbs[crumbs.length - 1]?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    await settle(host, () => host.querySelector('[data-testid="fs-preview-crumb-peer"]') !== null);
    const peer = [...host.querySelectorAll<HTMLElement>('[data-testid="fs-preview-crumb-peer"]')].find(
      element => element.textContent?.includes("b.md") === true,
    );
    await act(async () => {
      peer?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    await settle(host, () => document.querySelectorAll('[data-testid="fs-tab"]').length === 2);
    const paths = [...host.querySelectorAll('[data-testid="fs-tab"]')].map(tab => tab.getAttribute("data-path"));
    expect(paths).toEqual(["/Users/lionad/proj/a.md", "/Users/lionad/proj/b.md"]);
  });
});
