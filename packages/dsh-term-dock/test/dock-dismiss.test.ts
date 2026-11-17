/**
 * Hiding the dock, whichever core is mounted.
 *
 * The two gestures that hide it — a press outside the card and Escape — must
 * agree on what "hide" means. They did not: the press wrote through the
 * observable store and gave up silently when a host did not publish one, so the
 * card stayed on screen while Escape still seemed to work by returning to chat.
 */
import { describe, expect, it, vi } from "vitest";

import { createDockDismissal } from "../src/client/dock-dismiss.ts";

function host(overrides: { current?: string; showChat?: boolean; compat?: boolean } = {}) {
  const calls: string[] = [];
  return {
    calls,
    face: {
      currentSessionId: () => overrides.current ?? "s1",
      showChat: (id: string) => {
        calls.push(`chat:${id}`);
        return overrides.showChat ?? true;
      },
      ...(overrides.compat === false
        ? {}
        : {
            setDockVisible: (visible: boolean) => {
              calls.push(`compat:${String(visible)}`);
              return true;
            },
          }),
    },
  };
}

describe("dock dismissal", () => {
  it("writes the observable store when the core publishes one", () => {
    const set = vi.fn();
    const { face, calls } = host();

    expect(createDockDismissal({ set }, face).hide()).toBe(true);

    expect(set).toHaveBeenCalledWith(false);
    expect(calls).toEqual([]);
  });

  it("falls back to the compat pair instead of doing nothing", () => {
    const { face, calls } = host();

    expect(createDockDismissal({}, face).hide()).toBe(true);

    expect(calls).toEqual(["compat:false"]);
  });

  it("returns to chat as the last resort", () => {
    const { face, calls } = host({ compat: false });

    expect(createDockDismissal({}, face).hide()).toBe(true);

    expect(calls).toEqual(["chat:s1"]);
  });

  it("reports failure when the host offers no way to hide the dock", () => {
    const face = { currentSessionId: () => undefined, showChat: () => false };

    expect(createDockDismissal({}, face).hide()).toBe(false);
  });

  it("prefers the store over every fallback", () => {
    const set = vi.fn();
    const { face, calls } = host({ compat: false });

    createDockDismissal({ set }, face).hide();

    expect(calls).toEqual([]);
  });
});
