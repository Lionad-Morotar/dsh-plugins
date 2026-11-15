// @vitest-environment jsdom
/**
 * What a screen reader hears while a preview is still on its way.
 *
 * Every surface paints a "Reading…" line before its bytes arrive. Without a
 * status role that line is silent text: a reader who opened a model hears
 * nothing until the panel either draws or fails. The failure already speaks
 * through `role=alert`; these cases pin the polite counterpart for the wait, on
 * every family's sidebar viewer.
 */
import { act, createElement, type FunctionComponent } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { SidebarViewerProps } from "../src/contracts.ts";
import { Viewer as CadViewer } from "../src/chunks/cad.tsx";
import { Viewer as ImageViewer } from "../src/chunks/image.tsx";
import { Viewer as PdfViewer } from "../src/chunks/pdf.tsx";
import { Viewer as RasterViewer } from "../src/chunks/raster.tsx";
import { Viewer as SceneViewer } from "../src/chunks/scene3d.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

const VIEWERS: [string, FunctionComponent<SidebarViewerProps>][] = [
  ["scene3d", SceneViewer],
  ["cad", CadViewer],
  ["raster", RasterViewer],
  ["image", ImageViewer],
  ["pdf", PdfViewer],
];

describe("loading status", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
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

  it.each(VIEWERS)("%s announces its wait politely", async (_family, Viewer) => {
    await act(async () => {
      root.render(createElement(Viewer, { path: "model.bin", title: "model.bin", scope: { sessionId: "s1" }, t }));
    });

    const status = host.querySelector('[role="status"]');
    expect(status?.textContent).toBe("state.loading");
    expect(status?.getAttribute("aria-live")).toBe("polite");
    expect(host.querySelector('[role="alert"]')).toBeNull();
  });
});
