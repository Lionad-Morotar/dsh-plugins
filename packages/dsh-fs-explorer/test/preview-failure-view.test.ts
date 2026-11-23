// @vitest-environment jsdom
/**
 * The one failure block, in both of its states.
 *
 * A refusal that named where the address points is a different state from a
 * read that may succeed on a second try: the first names the address and offers
 * the moves that can change something, the second keeps the retry. One renderer
 * serves both so every family chunk already carries the address state it may
 * need, instead of a second component four of the five chunks never draw.
 */
import { act, createElement, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PreviewFailureView, type PreviewFailureAction } from "../src/client/preview-failure.tsx";
import type { PreviewFailure } from "../src/client/preview-failure.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

function action(id: PreviewFailureAction["id"], run: () => void = () => undefined): PreviewFailureAction {
  return { id, label: `label.${id}`, run };
}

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

async function show(view: ReactElement): Promise<void> {
  await act(async () => {
    root.render(view);
  });
}

describe("PreviewFailureView address state", () => {
  it("names where a folder link points and offers its moves without a retry", async () => {
    await show(
      createElement(PreviewFailureView, {
        failure: {
          kind: "symlink",
          code: "workspace-file/not-regular-file",
          message: "is a symlink",
          address: "/Users/lionad/datas",
          targetKind: "directory",
        },
        t,
        onRetry: vi.fn(),
        actions: [action("open-directory"), action("copy-path")],
      }),
    );

    const block = host.querySelector('[data-testid="fs-preview-failed"]');
    expect(block?.getAttribute("data-target-kind")).toBe("directory");
    expect(block?.textContent).toContain("preview.link.directory.title");
    expect(host.querySelector('[data-testid="fs-preview-target"]')?.textContent).toBe("/Users/lionad/datas");
    // A folder target has a real destination, so the label may promise one.
    expect(block?.textContent).toContain("preview.link.target");
    expect(host.querySelector('[data-testid="fs-preview-action-open-directory"]')?.textContent).toBe(
      "label.open-directory",
    );
    expect(host.querySelector('[data-testid="fs-preview-action-copy-path"]')?.textContent).toBe("label.copy-path");
    expect(host.querySelector('[data-testid="fs-preview-retry"]')).toBeNull();
  });

  it("names the address of a dangling link and offers the parent plus the copy", async () => {
    await show(
      createElement(PreviewFailureView, {
        failure: {
          kind: "symlink",
          code: "workspace-file/not-regular-file",
          message: "is a symlink",
          address: "/Users/lionad/gone.md",
          targetKind: "missing",
        },
        t,
        onRetry: vi.fn(),
        actions: [action("reveal-parent"), action("copy-path")],
      }),
    );

    const block = host.querySelector('[data-testid="fs-preview-failed"]');
    expect(block?.getAttribute("data-target-kind")).toBe("missing");
    expect(block?.textContent).toContain("preview.link.missing.title");
    // The canonical address is the link itself, so the label says so and no
    // move promises a target folder the fs face cannot name.
    expect(block?.textContent).toContain("preview.link.linkPath");
    expect(host.querySelector('[data-testid="fs-preview-target"]')?.textContent).toBe("/Users/lionad/gone.md");
    expect(host.querySelector('[data-testid="fs-preview-action-reveal-parent"]')).not.toBeNull();
    expect(host.querySelector('[data-testid="fs-preview-action-open-directory"]')).toBeNull();
    expect(host.querySelector('[data-testid="fs-preview-retry"]')).toBeNull();
  });

  it("runs the move the reader pressed", async () => {
    const copy = vi.fn();
    await show(
      createElement(PreviewFailureView, {
        failure: { kind: "symlink", code: "c", message: "", address: "/real", targetKind: "missing" },
        t,
        onRetry: vi.fn(),
        actions: [action("copy-path", copy)],
      }),
    );

    await act(async () => {
      host.querySelector<HTMLButtonElement>('[data-testid="fs-preview-action-copy-path"]')?.click();
    });
    expect(copy).toHaveBeenCalledTimes(1);
  });

  it("reports the last action's outcome", async () => {
    await show(
      createElement(PreviewFailureView, {
        failure: { kind: "symlink", code: "c", message: "", address: "/real", targetKind: "missing" },
        t,
        onRetry: vi.fn(),
        actions: [action("copy-path")],
        notice: "preview.link.copied",
      }),
    );

    expect(host.querySelector('[data-testid="fs-preview-action-notice"]')?.textContent).toBe("preview.link.copied");
  });
});

describe("PreviewFailureView", () => {
  const onRetry = vi.fn();

  it("keeps the retry for a failure that named no address", async () => {
    await show(
      createElement(PreviewFailureView, {
        failure: { kind: "too-large", code: "too-large", message: "3 MB" } satisfies PreviewFailure,
        t,
        onRetry,
      }),
    );

    expect(host.querySelector('[data-testid="fs-preview-retry"]')).not.toBeNull();
    expect(host.querySelector('[data-testid="fs-preview-target"]')).toBeNull();
  });

  it("keeps the retry for a symlink refusal from a host that reports no target kind", async () => {
    await show(
      createElement(PreviewFailureView, {
        failure: { kind: "symlink", code: "workspace-file/not-regular-file", message: "is a symlink" },
        t,
        onRetry,
      }),
    );

    expect(host.querySelector('[data-testid="fs-preview-retry"]')).not.toBeNull();
  });
});
