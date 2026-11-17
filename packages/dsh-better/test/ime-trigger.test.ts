/**
 * The client half of the IME switch: the one-shot POST, the gate that keeps it
 * sparse (token identity, the throttle window, and the settings switch that can
 * silence the whole thing), and the menu-transition predicate the watcher
 * applies.
 *
 * No DOM and no React rendering: the network face runs against a stubbed
 * fetch, the gate against an injected clock, and the watcher's judgment as the
 * pure predicate. An uncaught fetch rejection would fail this run as an
 * unhandled rejection, which is exactly the contract under test.
 */
import { describe, expect, it, vi } from "vitest";

import {
  createSwitchGate,
  IME_ROUTE,
  menuOpened,
  notifySwitch,
  SWITCH_THROTTLE_MS,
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

describe("menuOpened", () => {
  const snapshot = (open: boolean, phase = "plain") => ({ open, phase });

  it("fires on the false→true transition", () => {
    expect(menuOpened(false, snapshot(true))).toBe(true);
  });

  it("stays silent while the menu is already open", () => {
    expect(menuOpened(true, snapshot(true))).toBe(false);
  });

  it("ignores a composer that is not plain", () => {
    expect(menuOpened(false, snapshot(true, "sending"))).toBe(false);
    expect(menuOpened(false, snapshot(true, "adjudicating"))).toBe(false);
    expect(menuOpened(false, snapshot(true, "submitting"))).toBe(false);
  });

  it("does not fire while closed", () => {
    expect(menuOpened(false, snapshot(false))).toBe(false);
  });
});
