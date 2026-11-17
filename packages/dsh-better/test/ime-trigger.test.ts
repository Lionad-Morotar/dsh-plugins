// @vitest-environment jsdom
/**
 * The client half of the input-source round: the begin/end POST, the gate that
 * keeps `begin` sparse (token identity, the throttle window, and the settings
 * switch that can silence it), the round that owes the host one `end` per
 * `begin`, and the watcher that turns trigger-menu and input-state transitions
 * into gate offers and round closes.
 *
 * The network face runs against a stubbed fetch and the gate against an
 * injected clock; the round mounts for real over the jsdom document because
 * its contract lives in which restore points fire, not in any markup. The
 * watcher mounts over fake stores, because its contract lives in which
 * publishes it answers. An uncaught fetch rejection would fail this run as an
 * unhandled rejection, which is exactly the contract under test.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  createImeRound,
  createImeSwitchWatcher,
  createSwitchGate,
  IME_ROUTE,
  notifyInputSource,
  shouldCloseOnPhase,
  SWITCH_THROTTLE_MS,
  type ImeInputState,
  type ImeInputStoreLike,
  type ImeMenuSnapshot,
  type ImeTriggerControllerLike,
  type ImeRound,
  type SwitchGate,
} from "../src/client/ime-switch.ts";

/** The fetch stub every network-facing case shares; captures the envelope. */
type CapturedFetch = (
  url: string,
  init: { method: string; headers: Record<string, string>; body: string },
) => Promise<{ ok: boolean; status: number }>;

describe("notifyInputSource", () => {
  it("posts the begin op to the host route", () => {
    const fetchImpl = vi.fn<CapturedFetch>(async () => ({ ok: true, status: 204 }));
    notifyInputSource("begin", fetchImpl);
    expect(fetchImpl).toHaveBeenCalledWith(IME_ROUTE, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ op: "begin" }),
    });
  });

  it("posts the end op with the same envelope", () => {
    const fetchImpl = vi.fn<CapturedFetch>(async () => ({ ok: true, status: 204 }));
    notifyInputSource("end", fetchImpl);
    expect(fetchImpl).toHaveBeenCalledWith(IME_ROUTE, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ op: "end" }),
    });
  });

  it("swallows a rejected fetch", async () => {
    const fetchImpl = vi.fn<CapturedFetch>(() => Promise.reject(new Error("network refused")));
    expect(() => notifyInputSource("begin", fetchImpl)).not.toThrow();
    // Give the rejected promise a turn so an uncaught rejection would surface.
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("treats a non-2xx answer as nothing to report", async () => {
    const fetchImpl = vi.fn<CapturedFetch>(async () => ({ ok: false, status: 503 }));
    expect(() => notifyInputSource("end", fetchImpl)).not.toThrow();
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

describe("createImeRound", () => {
  /**
   * A round over the real jsdom document, with its restore points attached.
   * Tests detach in each case; a leaked listener would answer other cases'
   * gestures and fail them loudly rather than silently.
   */
  function makeRound(): { round: ImeRound; notify: ReturnType<typeof vi.fn>; detach: () => void } {
    const notify = vi.fn();
    const round = createImeRound({ notify, doc: document, win: window });
    const detach = round.attach();
    return { round, notify, detach };
  }

  /** A field inside the composer, the only subtree focus-out closes a round from. */
  function composerField(): HTMLElement {
    const wrap = document.createElement("div");
    wrap.setAttribute("data-composer-input", "");
    const field = document.createElement("textarea");
    wrap.append(field);
    document.body.append(wrap);
    return field;
  }

  let visibility: DocumentVisibilityState = "visible";
  /** Pin the document's visibility for one gesture; jsdom has no tab switch. */
  function setHidden(value: DocumentVisibilityState): void {
    visibility = value;
    Object.defineProperty(document, "visibilityState", {
      value,
      configurable: true,
    });
  }

  afterEach(() => {
    setHidden("visible");
  });

  it("sends begin once and stays quiet on a repeated begin", () => {
    const { round, notify, detach } = makeRound();
    round.begin();
    expect(round.isOpen()).toBe(true);
    expect(notify).toHaveBeenCalledTimes(1);
    expect(notify).toHaveBeenCalledWith("begin");
    // The host's begin is idempotent too; the page simply does not spend a
    // request restating what is already true.
    round.begin();
    expect(notify).toHaveBeenCalledTimes(1);
    detach();
  });

  it("closes on Escape and never twice", () => {
    const { round, notify, detach } = makeRound();
    round.begin();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(round.isOpen()).toBe(false);
    expect(notify).toHaveBeenCalledWith("end");
    expect(notify).toHaveBeenCalledTimes(2);
    // The round is closed; the same gesture again has nothing to restore.
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(notify).toHaveBeenCalledTimes(2);
    detach();
  });

  it("closes when focus leaves the composer and stays when it moves outside", () => {
    const { round, notify, detach } = makeRound();
    round.begin();
    const field = composerField();
    field.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
    expect(notify).toHaveBeenCalledWith("end");
    expect(notify).toHaveBeenCalledTimes(2);
    // A focus-out over any other subtree (settings, transcript) is not the
    // composer being left; the round keeps the layout for the next keystroke.
    round.begin();
    const stranger = document.createElement("button");
    document.body.append(stranger);
    stranger.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
    // begin, end, begin again — the stranger's focus-out added nothing.
    expect(notify).toHaveBeenCalledTimes(3);
    expect(round.isOpen()).toBe(true);
    detach();
  });

  it("closes when the page hides", () => {
    const { round, notify, detach } = makeRound();
    round.begin();
    setHidden("hidden");
    document.dispatchEvent(new Event("visibilitychange"));
    expect(round.isOpen()).toBe(false);
    expect(notify).toHaveBeenCalledWith("end");
    detach();
  });

  it("closes when the page unloads", () => {
    const { round, notify, detach } = makeRound();
    round.begin();
    window.dispatchEvent(new Event("pagehide"));
    expect(round.isOpen()).toBe(false);
    expect(notify).toHaveBeenCalledWith("end");
    detach();
  });

  it("answers none of the restore points while no round is open", () => {
    const { round, notify, detach } = makeRound();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    composerField().dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
    setHidden("hidden");
    document.dispatchEvent(new Event("visibilitychange"));
    window.dispatchEvent(new Event("pagehide"));
    // And closing an already-closed round is also silence: one begin, at most
    // one end, never an end without its begin.
    round.close();
    expect(notify).not.toHaveBeenCalled();
    detach();
  });

  it("publishes exactly one end for one begin however often close runs", () => {
    const { round, notify, detach } = makeRound();
    round.begin();
    round.close();
    round.close();
    round.begin();
    round.close();
    expect(notify).toHaveBeenCalledTimes(4);
    expect(notify).toHaveBeenNthCalledWith(1, "begin");
    expect(notify).toHaveBeenNthCalledWith(2, "end");
    expect(notify).toHaveBeenNthCalledWith(3, "begin");
    expect(notify).toHaveBeenNthCalledWith(4, "end");
    detach();
  });

  it("routes through notifyInputSource with the phase as the op", () => {
    const fetchImpl = vi.fn<CapturedFetch>(async () => ({ ok: true, status: 204 }));
    const round = createImeRound({ notify: phase => notifyInputSource(phase, fetchImpl), doc: document, win: window });
    const detach = round.attach();
    round.begin();
    round.close();
    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(fetchImpl.mock.calls[0]?.[1].body).toBe(JSON.stringify({ op: "begin" }));
    expect(fetchImpl.mock.calls[1]?.[1].body).toBe(JSON.stringify({ op: "end" }));
    detach();
  });
});

describe("shouldCloseOnPhase", () => {
  it("sees the send window end as plain-after-not-plain", () => {
    expect(shouldCloseOnPhase("sending", "plain")).toBe(true);
    expect(shouldCloseOnPhase("plain", "plain")).toBe(false);
    expect(shouldCloseOnPhase("plain", "sending")).toBe(false);
  });
});

describe("gate and round together", () => {
  const signal = (draftRev: number) => ({ draftRev, start: 0, trigger: "/" });

  it("keeps begin behind the settings switch but lets close through anyway", () => {
    let enabled = false;
    const fetchImpl = vi.fn<CapturedFetch>(async () => ({ ok: true, status: 204 }));
    const round = createImeRound({ notify: phase => notifyInputSource(phase, fetchImpl), doc: document, win: window });
    const detach = round.attach();
    const gate = createSwitchGate({ notify: () => round.begin(), now: () => 0, enabled: () => enabled });
    expect(gate.consider(signal(1))).toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(round.isOpen()).toBe(false);
    // Enabled admits the very token the drop spared, and the pass opens the
    // round with one begin.
    enabled = true;
    expect(gate.consider(signal(1))).toBe(true);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    expect(fetchImpl.mock.calls[0]?.[1].body).toBe(JSON.stringify({ op: "begin" }));
    // The switch only gates begin: a round already open must still be given
    // back, or turning the feature off mid-round would strand the layout.
    enabled = false;
    round.close();
    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(fetchImpl.mock.calls[1]?.[1].body).toBe(JSON.stringify({ op: "end" }));
    detach();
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
function mountWatcher(args: {
  gate: SwitchGate;
  closeRound: () => void;
  input: ImeInputStoreLike;
  controller: ImeTriggerControllerLike;
}): void {
  const Watcher = createImeSwitchWatcher({
    gate: args.gate,
    closeRound: args.closeRound,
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
    mountWatcher({ gate, closeRound: () => undefined, input, controller: { menu } });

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
    mountWatcher({ gate, closeRound: () => undefined, input, controller: { menu } });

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
    mountWatcher({ gate, closeRound: () => undefined, input, controller: { menu } });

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

  it("closes the round when the send window ends", () => {
    const closeRound = vi.fn();
    const gate = createSwitchGate({ notify: () => undefined });
    const input = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
    const menu = createMenuStore({ open: false, hit: null });
    mountWatcher({ gate, closeRound, input, controller: { menu } });

    // Sending moves the composer out of plain: not a close yet, the round
    // still owns the layout while the message is in flight.
    act(() => {
      input.set({ draft: "x", draftRev: 1, phase: "sending" });
    });
    expect(closeRound).not.toHaveBeenCalled();

    // Landing back on plain means the message went out; the typing that the
    // round was opened for is over.
    act(() => {
      input.set({ draft: "", draftRev: 2, phase: "plain" });
    });
    expect(closeRound).toHaveBeenCalledTimes(1);

    // Plain→plain carries no send window, so it closes nothing.
    act(() => {
      input.set({ draft: "y", draftRev: 3, phase: "plain" });
    });
    expect(closeRound).toHaveBeenCalledTimes(1);
  });

  it("closes the round when the menu closes and the draft is empty again", () => {
    const closeRound = vi.fn();
    const gate = createSwitchGate({ notify: () => undefined });
    const input = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
    const menu = createMenuStore({ open: false, hit: null });
    mountWatcher({ gate, closeRound, input, controller: { menu } });

    // Opening the menu on a trigger holds the round; deleting the "/" and
    // going on in Chinese is neither Escape nor a focus loss, so the menu
    // close over an emptied draft is the only gesture that announces it.
    act(() => {
      input.set({ draft: "/", draftRev: 1, phase: "plain" });
      menu.set({ open: true, hit: null });
      menu.set({ open: true, hit: hit() });
    });
    expect(closeRound).not.toHaveBeenCalled();
    act(() => {
      menu.set({ open: false, hit: null });
      input.set({ draft: "", draftRev: 2, phase: "plain" });
    });
    expect(closeRound).toHaveBeenCalledTimes(1);
  });

  it("closes on whitespace-only drafts left by the same close", () => {
    const closeRound = vi.fn();
    const gate = createSwitchGate({ notify: () => undefined });
    const input = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
    const menu = createMenuStore({ open: false, hit: null });
    mountWatcher({ gate, closeRound, input, controller: { menu } });

    act(() => {
      input.set({ draft: "/ ", draftRev: 1, phase: "plain" });
      menu.set({ open: true, hit: null });
      menu.set({ open: true, hit: hit() });
    });
    act(() => {
      menu.set({ open: false, hit: null });
      input.set({ draft: " ", draftRev: 2, phase: "plain" });
    });
    expect(closeRound).toHaveBeenCalledTimes(1);
  });

  it("also closes when the menu closes first and the draft clears after", () => {
    const closeRound = vi.fn();
    const gate = createSwitchGate({ notify: () => undefined });
    const input = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
    const menu = createMenuStore({ open: false, hit: null });
    mountWatcher({ gate, closeRound, input, controller: { menu } });

    act(() => {
      input.set({ draft: "/", draftRev: 1, phase: "plain" });
      menu.set({ open: true, hit: null });
      menu.set({ open: true, hit: hit() });
    });
    // The reversed order: the menu reports closed while the draft still holds
    // the trigger — the round must wait, not close — and the draft publish
    // that empties it is the one that finally closes.
    act(() => {
      menu.set({ open: false, hit: null });
    });
    expect(closeRound).not.toHaveBeenCalled();
    act(() => {
      input.set({ draft: "", draftRev: 2, phase: "plain" });
    });
    expect(closeRound).toHaveBeenCalledTimes(1);
  });

  it("keeps the round when the menu closes but a picked draft remains", () => {
    const closeRound = vi.fn();
    const gate = createSwitchGate({ notify: () => undefined });
    const input = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
    const menu = createMenuStore({ open: false, hit: null });
    mountWatcher({ gate, closeRound, input, controller: { menu } });

    // Picking a skill leaves "/flow " in the draft: the user is mid-command
    // and still needs the latin layout for the parameters they are about to
    // type, so this close is not the end of anything.
    act(() => {
      input.set({ draft: "/flow ", draftRev: 1, phase: "plain" });
      menu.set({ open: true, hit: null });
      menu.set({ open: true, hit: hit() });
    });
    act(() => {
      menu.set({ open: false, hit: null });
    });
    expect(closeRound).not.toHaveBeenCalled();
  });
});
