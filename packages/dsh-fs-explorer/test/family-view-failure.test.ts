// @vitest-environment jsdom
/**
 * The binary family failure state.
 *
 * A family file reached through a link that lands on a folder or on nothing has
 * no bytes to decode, but the block can still say where the link points. The
 * retry is gone for exactly those states: the address is a fact, so reading the
 * same path again cannot change the answer.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createFamilyView } from "../src/client/chunks/family-view.tsx";
import { PreviewReadError } from "../src/client/preview.ts";
import { AddressRefusal } from "../src/client/wire.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

const Viewer = (): ReturnType<typeof createElement> => createElement("div", { "data-testid": "probe-viewer" });
const FamilyView = createFamilyView("image", Viewer);

describe("family view address failures", () => {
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

  async function show(error: unknown, onCopyPath?: (path: string) => Promise<boolean>): Promise<void> {
    await act(async () => {
      root.render(
        createElement(FamilyView, {
          path: "assets/model.glb",
          sessionId: "s1",
          t,
          readFile: async () => {
            throw error;
          },
          ...(onCopyPath === undefined ? {} : { onCopyPath }),
        }),
      );
      for (let turn = 0; turn < 4; turn += 1) await Promise.resolve();
    });
  }

  function addressRefusal(targetKind: "directory" | "missing", address: string): AddressRefusal {
    const refusal = new PreviewReadError("workspace-file/not-regular-file", "not a regular file", "symlink");
    return new AddressRefusal(refusal, {
      address,
      targetKind,
      actions:
        targetKind === "directory"
          ? [
              { id: "open-directory", labelKey: "fsAddress.action.openDirectory", path: address },
              { id: "copy-path", labelKey: "fsAddress.action.copyPath", path: address },
            ]
          : [
              { id: "reveal-parent", labelKey: "fsAddress.action.revealParent", path: "/workspace" },
              { id: "copy-path", labelKey: "fsAddress.action.copyLinkPath", path: address },
            ],
    });
  }

  it("names the folder a link landed on and drops the retry", async () => {
    await show(addressRefusal("directory", "/Users/lionad/datas"));

    expect(host.querySelector('[data-testid="fs-preview-family"]')?.getAttribute("data-state")).toBe("failed");
    // The block names the folder in its own words instead of "a symlink is unreadable".
    expect(host.querySelector('[data-testid="fs-preview-failed"]')?.textContent).toContain(
      "preview.link.directory.title",
    );
    expect(host.querySelector('[data-testid="fs-preview-target"]')?.textContent).toBe("/Users/lionad/datas");
    expect(host.querySelector('[data-testid="fs-preview-retry"]')).toBeNull();
  });

  it("names the address of a dangling link", async () => {
    await show(addressRefusal("missing", "/workspace/gone.glb"), async () => true);

    expect(host.querySelector('[data-testid="fs-preview-target"]')?.textContent).toBe("/workspace/gone.glb");
    expect(host.querySelector('[data-testid="fs-preview-retry"]')).toBeNull();
    // A dangling link's address is the link itself, and the copy says so.
    expect(host.querySelector('[data-testid="fs-preview-action-copy-path"]')?.textContent).toBe(
      "fsAddress.action.copyLinkPath",
    );
  });

  it("copies the named address from the family block and confirms it", async () => {
    const copy = vi.fn(async () => true);
    await show(addressRefusal("directory", "/workspace/datas"), copy);

    const button = host.querySelector<HTMLButtonElement>('[data-testid="fs-preview-action-copy-path"]');
    expect(button).not.toBeNull();
    await act(async () => {
      button?.click();
      await Promise.resolve();
    });

    expect(copy).toHaveBeenCalledWith("/workspace/datas");
    expect(host.querySelector('[data-testid="fs-preview-action-notice"]')?.textContent).toBe("preview.link.copied");
  });

  it("keeps the retry for a refusal that named no address", async () => {
    await show(new PreviewReadError("workspace-file/too-large", "too large"));

    expect(host.querySelector('[data-testid="fs-preview-target"]')).toBeNull();
    expect(host.querySelector('[data-testid="fs-preview-retry"]')).not.toBeNull();
  });
});
