// @vitest-environment jsdom
/**
 * The client half of the IME switch: the one-shot POST, the gate that keeps it
 * sparse (token identity, the throttle window, and the settings switch that can
 * silence the whole thing), and the watcher that turns trigger-menu
 * transitions into gate offers.
 *
 * The network face runs against a stubbed fetch and the gate against an
 * injected clock; the watcher mounts for real over fake stores, because its
 * contract lives in which publishes it answers, not in any markup. The cases
 * drive the publishes the host actually makes: a draft publish, the menu's
 * hitless seeding, the hit landing a reduce later, and the Esc close that no
 * input publish announces. An uncaught fetch rejection would fail this run as
 * an unhandled rejection, which is exactly the contract under test.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  createImeSwitchWatcher,
  createSwitchGate,
  IME_ROUTE,
  notifySwitch,
  SWITCH_THROTTLE_MS,
  type ImeInputState,
  type ImeInputStoreLike,
  type ImeMenuSnapshot,
  type ImeTriggerControllerLike,
  type SwitchGate,
} from "../src/client/ime-switch.ts";

describe("notifySwitch", () => {
  it("posts the switch op to the host route", () => {
    const fetchImpl = vi.fn(async () => ({ ok: true, status: 204 }));
    notifySwitch(fetchImpl);
    expect(fetchImpl).toHaveBeenCalledWith(IME_ROUTE, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ op: "switch" }),
    });
  });

  it("swallows a rejected fetch", async () => {
    const fetchImpl = vi.fn(() => Promise.reject(new Error("network refused")));
    expect(() => notifySwitch(fetchImpl)).not.toThrow();
    // Give the rejected promise a turn so an uncaught rejection would surface.
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("treats a non-2xx answer as nothing to report", async () => {
    const fetchImpl = vi.fn(async () => ({ ok: false, status: 503 }));
    expect(() => notifySwitch(fetchImpl)).not.toThrow();
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });
});

describe("createSwitchGate", () => {
  const signal = (draftRev: number, start = 0, trigger = "/") => ({ draftRev, start, trigger });

  it("passes one token exactly once", () => {
    const notify = vi.fn();
    // A frozen clock isolates token identity from the throttle window, which
    // the next two cases cover.
    const gate = createSwitchGate({ notify, now: () => 0 });
    expect(gate.consider(signal(1))).toBe(true);
    expect(notify).toHaveBeenCalledTimes(1);
    expect(gate.consider(signal(1))).toBe(false);
    expect(gate.consider(signal(1, 0, "/"))).toBe(false);
    expect(notify).toHaveBeenCalledTimes(1);
  });

  it("throttles different tokens inside the window and releases after it", () => {
    let now = 0;
    const notify = vi.fn();
    const gate = createSwitchGate({ notify, now: () => now });
    expect(gate.consider(signal(1))).toBe(true);
    now = SWITCH_THROTTLE_MS - 1;
    expect(gate.consider(signal(2))).toBe(false);
    now = SWITCH_THROTTLE_MS;
    expect(gate.consider(signal(3))).toBe(true);
    expect(notify).toHaveBeenCalledTimes(2);
  });

  it("keeps a 400ms window by default", () => {
    let now = 0;
    const gate = createSwitchGate({ notify: () => undefined, now: () => now });
    expect(gate.consider(signal(1))).toBe(true);
    now = 399;
    expect(gate.consider(signal(2))).toBe(false);
    now = 400;
    expect(gate.consider(signal(3))).toBe(true);
  });

  it("does not queue a throttled token", () => {
    let now = 0;
    const gate = createSwitchGate({ notify: () => undefined, now: () => now });
    expect(gate.consider(signal(1))).toBe(true);
    now = 100;
    expect(gate.consider(signal(2))).toBe(false);
    now = 1000;
    // The dropped token was never granted a pass, so it may pass like any
    // fresh one once the window is over.
    expect(gate.consider(signal(2))).toBe(true);
  });

  it("drops everything while the switch is off without spending the window", () => {
    let enabled = false;
    const notify = vi.fn();
    const gate = createSwitchGate({ notify, now: () => 0, enabled: () => enabled });
    expect(gate.consider(signal(1))).toBe(false);
    expect(notify).not.toHaveBeenCalled();
    // Turning the switch on admits the very signal that was just dropped:
    // neither the token identity nor the throttle window was consumed, so
    // re-enabling mid-burst needs no second keystroke.
    enabled = true;
    expect(gate.consider(signal(1))).toBe(true);
    expect(notify).toHaveBeenCalledTimes(1);
  });

  it("reads the wall clock when no clock is injected", () => {
    const gate = createSwitchGate({ notify: () => undefined });
    expect(gate.consider(signal(1))).toBe(true);
    expect(gate.consider(signal(2))).toBe(false);
  });
});

/** A published menu snapshot always says what its hit is, null when closed. */
type TestMenuSnapshot = Required<ImeMenuSnapshot>;

/**
 * A snapshot store standing in for the session's published input state.
 * `set` mirrors the host's store discipline: one write, then every listener
 * once, synchronously.
 */
function createInputStore(initial: ImeInputState): ImeInputStoreLike & { set(next: ImeInputState): void } {
  let snapshot = initial;
  const listeners = new Set<() => void>();
  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    set(next) {
      snapshot = next;
      for (const listener of [...listeners]) listener();
    },
  };
}

/** The same discipline for the trigger controller's menu store. */
function createMenuStore(
  initial: TestMenuSnapshot,
): ImeTriggerControllerLike["menu"] & { set(next: TestMenuSnapshot): void } {
  let snapshot = initial;
  const listeners = new Set<() => void>();
  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    set(next) {
      snapshot = next;
      for (const listener of [...listeners]) listener();
    },
  };
}

/** React's act flag, shared by every mounted watcher root in this file. */
const globals = globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean };

/** Roots to dispose after each watcher case. */
const roots: Root[] = [];

beforeEach(() => {
  globals.IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(() => {
  for (const root of roots) act(() => root.unmount());
  roots.length = 0;
  document.body.innerHTML = "";
  globals.IS_REACT_ACT_ENVIRONMENT = false;
});

/** Mount one watcher session over the given stores. */
function mountWatcher(args: { gate: SwitchGate; input: ImeInputStoreLike; controller: ImeTriggerControllerLike }): void {
  const Watcher = createImeSwitchWatcher({
    gate: args.gate,
    inputStoreFor: () => args.input,
    controllerFor: () => args.controller,
  });
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  roots.push(root);
  act(() => root.render(createElement(Watcher, { sessionId: "session-1" })));
}

/** Let any deferred read the watcher scheduled settle inside act. */
async function settle(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
  });
}

describe("createImeSwitchWatcher", () => {
  const hit = (trigger = "/", start = 0) => ({ trigger, span: { start } });

  it("notifies again when a draft-blind close precedes the next open", async () => {
    let now = 0;
    const notify = vi.fn();
    const gate = createSwitchGate({ notify, now: () => now });
    const input = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
    const menu = createMenuStore({ open: false, hit: null });
    mountWatcher({ gate, input, controller: { menu } });

    // Typing "/" publishes the draft, then the host seeds the menu and lands
    // the hit: one open, one notify.
    act(() => {
      input.set({ draft: "/", draftRev: 1, phase: "plain" });
      menu.set({ open: true, hit: null });
      menu.set({ open: true, hit: hit() });
    });
    await settle();
    expect(notify).toHaveBeenCalledTimes(1);

    // Esc closes the menu; the draft is untouched, so the input store never
    // publishes and the menu is the only channel that announces the close.
    act(() => {
      menu.set({ open: false, hit: null });
    });

    // Retyping "/" reopens on a fresh draft revision; past the throttle
    // window this open must notify like the first one did.
    now += SWITCH_THROTTLE_MS + 1;
    act(() => {
      input.set({ draft: "/", draftRev: 2, phase: "plain" });
      menu.set({ open: true, hit: null });
      menu.set({ open: true, hit: hit() });
    });
    await settle();
    expect(notify).toHaveBeenCalledTimes(2);
  });

  it("notifies once when the hit lands after the hitless open snapshot", async () => {
    const notify = vi.fn();
    const gate = createSwitchGate({ notify, now: () => 0 });
    const input = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
    const menu = createMenuStore({ open: false, hit: null });
    mountWatcher({ gate, input, controller: { menu } });

    // The host's track() seeds the groups with a hitless snapshot before the
    // hit reduce lands; only the snapshot that carries a hit is one trigger,
    // and the pair together is still one notify.
    act(() => {
      input.set({ draft: "/m", draftRev: 7, phase: "plain" });
      menu.set({ open: true, hit: null });
      menu.set({ open: true, hit: hit("@") });
    });
    await settle();
    expect(notify).toHaveBeenCalledTimes(1);
  });

  it("feeds one open's token once, however often the menu republishes it", async () => {
    const notify = vi.fn();
    const gate = createSwitchGate({ notify, now: () => 0 });
    const input = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
    const menu = createMenuStore({ open: false, hit: null });
    mountWatcher({ gate, input, controller: { menu } });

    act(() => {
      input.set({ draft: "/", draftRev: 3, phase: "plain" });
      menu.set({ open: true, hit: null });
      menu.set({ open: true, hit: hit() });
      // A second publish of the same open (a highlight move reseeds the
      // menu) must not become a second offer to the gate.
      menu.set({ open: true, hit: hit() });
    });
    await settle();
    expect(notify).toHaveBeenCalledTimes(1);

    // Close and reopen the very same token: the watcher may feed it again,
    // but token identity lives in the gate, so the user is not switched
    // twice for one token.
    act(() => {
      menu.set({ open: false, hit: null });
      menu.set({ open: true, hit: null });
      menu.set({ open: true, hit: hit() });
    });
    await settle();
    expect(notify).toHaveBeenCalledTimes(1);
  });
});
