// @vitest-environment jsdom
/**
 * The pane's binary read path, at the seam that decides how a link is followed.
 *
 * `FamilyView` only ever sees a `readFile`; the pane is the half that knows the
 * session's address locator. This pins that hand-off: a family file whose read
 * is refused as a link is read again through the real address, and a folder or
 * gone target reaches the family block with the address attached.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { SidebarViewerProps } from "dsh-preview-viewers/contracts.ts";

import { createFamilyView } from "../src/client/chunks/family-view.tsx";
import type { AddressLocator } from "../src/client/document-session.ts";
import { PreviewPane } from "../src/client/preview-pane.tsx";
import * as previewChunk from "../src/client/preview-chunk.ts";
import type { WorkspaceFilesFace } from "../src/client/wire.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;
const Viewer = (_props: SidebarViewerProps): ReturnType<typeof createElement> =>
  createElement("div", { "data-testid": "probe-viewer" });

const REFUSAL = {
  ok: false,
  error: { code: "workspace-file/not-regular-file", message: "not a regular file", details: { kind: "symlink" } },
};

describe("preview pane binary follow", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    const require = ((specifier: string): unknown => {
      throw new Error(`unexpected platform require: ${specifier}`);
    }) as previewChunk.LoaderRequire;
    require.async = async (specifier: string): Promise<unknown> => {
      if (specifier !== "./client.scene3d.js") throw new Error(`no chunk built for ${specifier}`);
      return { renderer: "scene3d", FamilyView: createFamilyView("scene3d", Viewer) };
    };
    previewChunk.boot(require);
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    vi.restoreAllMocks();
  });

  async function show(
    readBytes: WorkspaceFilesFace["readBytes"],
    locate: AddressLocator,
  ): Promise<void> {
    const files: WorkspaceFilesFace = { list: async () => ({ entries: [] }), readBytes };
    await act(async () => {
      root.render(
        createElement(PreviewPane, {
          sessionId: "s1",
          files,
          path: "assets/model.glb",
          t,
          locate,
        }),
      );
      for (let turn = 0; turn < 8; turn += 1) await Promise.resolve();
    });
  }

  it("hands a real file target straight to the family surface", async () => {
    const reads: string[] = [];
    await show(
      async (_sessionId: string, path: string) => {
        reads.push(path);
        return { ok: true, value: { data: new Uint8Array([9]) } };
      },
      async () => ({ absolutePath: "/Users/lionad/models/model.glb", kind: "file" }),
    );

    expect(host.querySelector('[data-testid="fs-preview-family"]')?.getAttribute("data-state")).toBe("ready");
    expect(host.querySelector('[data-testid="probe-viewer"]')).not.toBeNull();
    // The family surface resolves its own siblings against this path, so the
    // resolved target is what it gets.
    expect(reads).toEqual(["/Users/lionad/models/model.glb"]);
  });

  it("follows a refused link through the reader when the locator reports no kind", async () => {
    const reads: string[] = [];
    await show(
      async (_sessionId: string, path: string) => {
        reads.push(path);
        return path === "assets/model.glb" ? REFUSAL : { ok: true, value: { data: new Uint8Array([9]) } };
      },
      async () => ({ absolutePath: "/Users/lionad/models/model.glb" }),
    );

    expect(host.querySelector('[data-testid="fs-preview-family"]')?.getAttribute("data-state")).toBe("ready");
    expect(reads).toEqual(["assets/model.glb", "/Users/lionad/models/model.glb"]);
  });

  it("hands a folder target back as the link so the block can name it", async () => {
    const reads: string[] = [];
    await show(
      async (_sessionId: string, path: string) => {
        reads.push(path);
        // A real host refuses the directory itself with the directory kind, not
        // with a symlink refusal; the follow has to come from the link's read.
        return path === "assets/model.glb"
          ? REFUSAL
          : { ok: false, error: { code: "workspace-file/not-regular-file", message: "not a file", details: { kind: "directory" } } };
      },
      async () => ({ absolutePath: "/Users/lionad/datas", kind: "directory" }),
    );

    expect(host.querySelector('[data-testid="fs-preview-family"]')?.getAttribute("data-state")).toBe("failed");
    expect(host.querySelector('[data-testid="fs-preview-target"]')?.textContent).toBe("/Users/lionad/datas");
    expect(host.querySelector('[data-testid="fs-preview-retry"]')).toBeNull();
    // The pane hands the family block a clipboard channel, so the address
    // state keeps the copy move it can actually perform.
    expect(host.querySelector('[data-testid="fs-preview-action-copy-path"]')).not.toBeNull();
    expect(reads).toEqual(["assets/model.glb"]);
  });
});
