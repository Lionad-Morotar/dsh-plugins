// @vitest-environment jsdom
/**
 * The failed status row's consent door.
 *
 * A directory the workspace listing refused because it resolves outside the
 * workspace used to offer exactly one action: retry, which refuses the same way
 * every time. The row now carries a second button when the failure is that
 * refusal — the explicit grant — and the tests pin the three things a reader
 * depends on: the button exists only for that failure, its click names the row's
 * path, and the retry button survives beside it because a refused listing can
 * still be a transient refusal.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { StatusRowView, type StatusRow } from "../src/client/tree.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

function authorizeRow(overrides: Partial<StatusRow> = {}): StatusRow {
  return {
    type: "status",
    key: "datas:failed",
    path: "datas",
    depth: 1,
    state: "failed",
    message: '"datas" is outside the workspace',
    authorize: true,
    target: "/Users/lionad/.data/flow-workflow/datas",
    ...overrides,
  } as StatusRow;
}

describe("StatusRowView authorize button", () => {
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

  async function render(row: StatusRow, onAuthorize?: (path: string) => void): Promise<void> {
    await act(async () => {
      root.render(
        createElement(StatusRowView, {
          row,
          top: 0,
          t,
          onRetry: () => {},
          ...(onAuthorize === undefined ? {} : { onAuthorize }),
        }),
      );
    });
  }

  it("renders the authorize button before retry on an authorize row", async () => {
    await render(authorizeRow(), () => {});
    const buttons = [...host.querySelectorAll("button")];
    expect(buttons.map(button => button.textContent)).toEqual(["action.authorize", "action.retry"]);
    expect(host.querySelector('[data-testid="fx-authorize"]')).not.toBeNull();
  });

  it("hands the row's path to the authorize gesture", async () => {
    const onAuthorize = vi.fn();
    await render(authorizeRow(), onAuthorize);
    const button = host.querySelector<HTMLButtonElement>('[data-testid="fx-authorize"]');
    expect(button).not.toBeNull();
    await act(async () => {
      button?.click();
    });
    expect(onAuthorize).toHaveBeenCalledWith("datas");
  });

  it("keeps the title honest about what is remembered", async () => {
    await render(authorizeRow(), () => {});
    const button = host.querySelector<HTMLButtonElement>('[data-testid="fx-authorize"]');
    expect(button?.getAttribute("title")).toContain("/Users/lionad/.data/flow-workflow/datas");
  });

  it("offers no authorize button on a plain failure", async () => {
    await render(
      authorizeRow({ authorize: undefined, target: undefined }),
    );
    expect(host.querySelector('[data-testid="fx-authorize"]')).toBeNull();
    expect(host.querySelectorAll("button")).toHaveLength(1);
  });

  it("offers no authorize button when the view has no grant channel", async () => {
    await render(authorizeRow(), undefined);
    expect(host.querySelector('[data-testid="fx-authorize"]')).toBeNull();
  });

  it("paints the outside-workspace sentence instead of the host's raw refusal", async () => {
    await render(authorizeRow(), () => {});
    const text = host.querySelector(".fx-status-text")?.textContent;
    expect(text).toBe("state.failedExternal");
  });

  it("keeps the host message on a plain failure", async () => {
    await render(authorizeRow({ authorize: undefined, target: undefined }));
    const text = host.querySelector(".fx-status-text")?.textContent;
    expect(text).toBe('"datas" is outside the workspace');
  });
});
