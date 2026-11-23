// @vitest-environment jsdom
/**
 * The pane's address failure state, at the seam the reader actually touches.
 *
 * A link that lands on a folder or on nothing reaches the panel as a refusal;
 * the pane is the only place that knows which recovery entries this deployment
 * really has. These assertions are about that hand-off: the address the host
 * named is shown, open-directory goes to the file view, reveal goes to the
 * desktop, copy goes to the clipboard, and the hit that cannot change anything
 * (retry) is gone.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { AddressAction } from "dsh-fs-address/actions.ts";

import { PreviewPane } from "../src/client/preview-pane.tsx";
import type { AddressLocator } from "../src/client/document-session.ts";
import type { WorkspaceFilesFace } from "../src/client/wire.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

const SYMLINK_REFUSAL = {
  ok: false,
  error: { code: "workspace-file/not-regular-file", message: "is a symlink", details: { kind: "symlink" } },
};

/** The action list the host computes with the shared address policy. */
function directoryActions(path: string): readonly AddressAction[] {
  return [
    { id: "open-directory", labelKey: "fsAddress.action.openDirectory", path },
    { id: "copy-path", labelKey: "fsAddress.action.copyPath", path },
  ];
}

function missingActions(path: string, parent: string): readonly AddressAction[] {
  return [
    { id: "reveal-parent", labelKey: "fsAddress.action.revealParent", path: parent },
    { id: "copy-path", labelKey: "fsAddress.action.copyPath", path },
  ];
}

describe("PreviewPane address failures", () => {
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
    vi.restoreAllMocks();
  });

  /** Mount one pane over a link the file service refuses, and settle the read. */
  async function show(
    locate: AddressLocator,
    extra: Record<string, unknown> = {},
  ): Promise<{ readonly opened: { path: string; kind: string; absolute: boolean }[] }> {
    const files: WorkspaceFilesFace = {
      list: async () => ({ entries: [] }),
      read: async () => SYMLINK_REFUSAL,
    };
    const opened: { path: string; kind: string; absolute: boolean }[] = [];
    await act(async () => {
      root.render(
        createElement(PreviewPane, {
          sessionId: "s1",
          files,
          path: "docs/link.md",
          t,
          locate,
          onOpenReference: (path: string, kind: string, absolute: boolean) => opened.push({ path, kind, absolute }),
          ...extra,
        }),
      );
      for (let turn = 0; turn < 6; turn += 1) await Promise.resolve();
    });
    return { opened };
  }

  it("hands a folder target to the file view and drops the retry", async () => {
    const { opened } = await show(async () => ({
      absolutePath: "/workspace/datas",
      kind: "directory",
      workspacePath: "datas",
      actions: directoryActions("/workspace/datas"),
    }));

    expect(host.querySelector('[data-testid="fs-preview-failed"]')?.getAttribute("data-kind")).toBe("symlink");
    expect(host.querySelector('[data-testid="fs-preview-failed"]')?.getAttribute("data-target-kind")).toBe("directory");
    expect(host.querySelector('[data-testid="fs-preview-target"]')?.textContent).toBe("/workspace/datas");
    expect(host.querySelector('[data-testid="fs-preview-retry"]')).toBeNull();

    await act(async () => {
      host.querySelector<HTMLButtonElement>('[data-testid="fs-preview-action-open-directory"]')?.click();
    });
    expect(opened).toEqual([{ path: "datas", kind: "directory", absolute: false }]);
  });

  it("offers no folder move when the target has no workspace spelling", async () => {
    await show(async () => ({
      absolutePath: "/Users/lionad/datas",
      kind: "directory",
      actions: directoryActions("/Users/lionad/datas"),
    }));

    expect(host.querySelector('[data-testid="fs-preview-action-open-directory"]')).toBeNull();
    // The copy still stands: the address itself is the only fact left.
    expect(host.querySelector('[data-testid="fs-preview-action-copy-path"]')).not.toBeNull();
  });

  it("reveals the enclosing folder of a dangling link on the desktop", async () => {
    const reveal = vi.fn(async () => true);
    const locate = Object.assign(async () => ({
      absolutePath: "/Users/lionad/gone.md",
      kind: "missing" as const,
      actions: missingActions("/Users/lionad/gone.md", "/Users/lionad"),
    }), { reveal });
    await show(locate);

    expect(host.querySelector('[data-testid="fs-preview-action-reveal-parent"]')).not.toBeNull();
    await act(async () => {
      host.querySelector<HTMLButtonElement>('[data-testid="fs-preview-action-reveal-parent"]')?.click();
      await Promise.resolve();
    });
    expect(reveal).toHaveBeenCalledWith("/Users/lionad");
    expect(host.querySelector('[data-testid="fs-preview-action-notice"]')?.textContent).toBe("preview.link.revealed");
  });

  it("copies the target path and says so", async () => {
    const writeText = vi.fn(async () => undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    await show(async () => ({
      absolutePath: "/Users/lionad/gone.md",
      kind: "missing" as const,
      actions: missingActions("/Users/lionad/gone.md", "/Users/lionad"),
    }));

    await act(async () => {
      host.querySelector<HTMLButtonElement>('[data-testid="fs-preview-action-copy-path"]')?.click();
      await Promise.resolve();
    });
    expect(writeText).toHaveBeenCalledWith("/Users/lionad/gone.md");
    expect(host.querySelector('[data-testid="fs-preview-action-notice"]')?.textContent).toBe("preview.link.copied");
  });

  it("refuses to promise a reveal this deployment has no channel for", async () => {
    await show(async () => ({
      absolutePath: "/Users/lionad/gone.md",
      kind: "missing" as const,
      actions: missingActions("/Users/lionad/gone.md", "/Users/lionad"),
    }));

    expect(host.querySelector('[data-testid="fs-preview-action-reveal-parent"]')).toBeNull();
    expect(host.querySelector('[data-testid="fs-preview-action-copy-path"]')).not.toBeNull();
  });
});
