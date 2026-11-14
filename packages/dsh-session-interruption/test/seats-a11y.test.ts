// @vitest-environment jsdom
/**
 * What a reader and an agent can address in the two seats that own controls:
 * the row marker is an image with a name (not a bare red dot), and the menu row
 * is a named menuitem button that closes the menu before it dismisses, so the
 * marker disappears with the menu and a newer interruption can still mark.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ZH } from "../src/client/copy.ts";
import { DismissItem } from "../src/client/dismiss-item.tsx";
import type { InterruptionFace } from "../src/client/face.ts";
import type { InterruptionReading, Translate } from "../src/client/reading.ts";
import { RowBadge } from "../src/client/row-badge.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t: Translate = (key) => ZH[key] ?? key;

function face(reading: InterruptionReading | undefined): InterruptionFace & { dismiss: ReturnType<typeof vi.fn> } {
  const listeners = new Set<() => void>();
  let current = reading;
  return {
    read: () => current,
    refresh: () => {},
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    dismiss: vi.fn(() => {
      current = undefined;
      for (const fn of listeners) fn();
    }),
  };
}

const READING: InterruptionReading = { since: 1_700_000_000_000, turnStartSeq: 42, pendingToolCount: 0 };

let host: HTMLElement;
let root: Root;

beforeEach(() => {
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  document.body.replaceChildren();
});

describe("row marker", () => {
  it("is a named image", () => {
    act(() => root.render(createElement(RowBadge, { sessionId: "s1", face: face(READING), t })));
    const mark = host.querySelector('[data-testid="session-interruption-mark"]');
    expect(mark?.getAttribute("role")).toBe("img");
    expect(mark?.getAttribute("aria-label")).toBe(ZH["badge.aria"]);
  });

  it("renders nothing once there is nothing to mark", () => {
    act(() => root.render(createElement(RowBadge, { sessionId: "s1", face: face(undefined), t })));
    expect(host.innerHTML).toBe("");
  });
});

describe("menu row", () => {
  it("is a named menuitem button that closes the menu and dismisses this turn", () => {
    const shared = face(READING);
    const setOpen = vi.fn();
    act(() =>
      root.render(
        createElement(DismissItem, { sessionId: "s1", face: shared, t, useMenuOpenState: () => [true, setOpen] as const }),
      ),
    );
    const item = host.querySelector<HTMLButtonElement>('[data-testid="session-interruption-dismiss"]');
    expect(item?.tagName).toBe("BUTTON");
    expect(item?.type).toBe("button");
    expect(item?.getAttribute("role")).toBe("menuitem");
    expect(item?.textContent).toBe(ZH["menu.dismiss"]);

    act(() => item?.click());
    expect(setOpen).toHaveBeenCalledWith(false);
    expect(shared.dismiss).toHaveBeenCalledWith("s1", 42);
    expect(host.querySelector('[data-testid="session-interruption-dismiss"]')).toBeNull();
  });

  it("is absent when the reading has no turn to dismiss", () => {
    act(() =>
      root.render(
        createElement(DismissItem, {
          sessionId: "s1",
          face: face({ ...READING, turnStartSeq: null }),
          t,
          useMenuOpenState: () => [true, () => {}] as const,
        }),
      ),
    );
    expect(host.querySelector('[role="menuitem"]')).toBeNull();
  });
});
