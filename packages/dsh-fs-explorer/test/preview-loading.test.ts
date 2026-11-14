// @vitest-environment jsdom
/**
 * The wait a reader hears before a binary preview draws.
 *
 * The block is what every family face paints while its bytes are read; without
 * a status role a screen reader hears nothing until the face draws or fails.
 */
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect, it } from "vitest";

import { PreviewLoadingView } from "../src/client/preview-failure.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

it("announces the preview read politely", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await act(async () => {
    root.render(createElement(PreviewLoadingView, { t: (key: string) => key }));
  });

  const status = host.querySelector('[data-testid="fs-preview-loading"]');
  expect(status?.getAttribute("role")).toBe("status");
  expect(status?.getAttribute("aria-live")).toBe("polite");
  expect(status?.textContent).toBe("preview.loading");

  await act(async () => {
    root.unmount();
  });
  host.remove();
});
