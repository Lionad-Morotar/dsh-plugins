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
  liveTriggerAt,
  notifyInputSource,
  SETTLE_MS,
  shouldCloseOnPhase,
  SWITCH_THROTTLE_MS,
  TOUCH_INTERVAL_MS,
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
  const sessionId = "session-1";

  it("passes one token exactly once", () => {
    const notify = vi.fn();
    // A frozen clock isolates token identity from the throttle window, which
    // the next two cases cover.
    const gate = createSwitchGate({ notify, now: () => 0, isOpen: () => true });
    expect(gate.consider(signal(1), sessionId)).toBe(true);
    expect(notify).toHaveBeenCalledTimes(1);
    expect(notify).toHaveBeenCalledWith(sessionId);
    expect(gate.consider(signal(1), sessionId)).toBe(false);
    expect(gate.consider(signal(1, 0, "/"), sessionId)).toBe(false);
    expect(notify).toHaveBeenCalledTimes(1);
  });

  it("throttles different tokens inside the window and releases after it", () => {
    let now = 0;
    let open = false;
    const notify = vi.fn(() => {
      open = true;
    });
    const gate = createSwitchGate({ notify, now: () => now, isOpen: () => open });
    expect(gate.consider(signal(1), sessionId)).toBe(true);
    now = SWITCH_THROTTLE_MS - 1;
    expect(gate.consider(signal(2), sessionId)).toBe(false);
    now = SWITCH_THROTTLE_MS;
    expect(gate.consider(signal(3), sessionId)).toBe(true);
    expect(notify).toHaveBeenCalledTimes(2);
  });

  it("keeps a 400ms window by default", () => {
    let now = 0;
    let open = false;
    const gate = createSwitchGate({
      notify: () => {
        open = true;
      },
      now: () => now,
      isOpen: () => open,
    });
    expect(gate.consider(signal(1), sessionId)).toBe(true);
    now = 399;
    expect(gate.consider(signal(2), sessionId)).toBe(false);
    now = 400;
    expect(gate.consider(signal(3), sessionId)).toBe(true);
  });

  it("passes any token, even the spent one, once the round has closed", () => {
    let now = 0;
    let open = false;
    const notify = vi.fn(() => {
      open = true;
    });
    const gate = createSwitchGate({ notify, now: () => now, isOpen: () => open });
    expect(gate.consider(signal(1), sessionId)).toBe(true);
    // The round closed again (Esc, or the send window); the window it opened
    // dies with it, and so does the token memory. Reopening the very token
    // the user just deleted is the user opening a new round on purpose, and
    // the gate must not eat it — otherwise the menu stands open with no
    // round and the next latin keystrokes surface Chinese candidates.
    open = false;
    now = 100;
    expect(gate.consider(signal(1), sessionId)).toBe(true);
    expect(notify).toHaveBeenCalledTimes(2);
    // The pass refreshed both memories for the round it reopened: inside
    // that live round the same token is granted exactly once again.
    expect(gate.consider(signal(1), sessionId)).toBe(false);
    expect(notify).toHaveBeenCalledTimes(2);
  });

  it("does not queue a throttled token", () => {
    let now = 0;
    let open = false;
    const gate = createSwitchGate({
      notify: () => {
        open = true;
      },
      now: () => now,
      isOpen: () => open,
    });
    expect(gate.consider(signal(1), sessionId)).toBe(true);
    now = 100;
    expect(gate.consider(signal(2), sessionId)).toBe(false);
    now = 1000;
    // The dropped token was never granted a pass, so it may pass like any
    // fresh one once the window is over.
    expect(gate.consider(signal(2), sessionId)).toBe(true);
  });

  it("drops everything while the switch is off without spending the window", () => {
    let enabled = false;
    const notify = vi.fn();
    const gate = createSwitchGate({ notify, now: () => 0, enabled: () => enabled, isOpen: () => true });
    expect(gate.consider(signal(1), sessionId)).toBe(false);
    expect(notify).not.toHaveBeenCalled();
    // Turning the switch on admits the very signal that was just dropped:
    // neither the token identity nor the throttle window was consumed, so
    // re-enabling mid-burst needs no second keystroke.
    enabled = true;
    expect(gate.consider(signal(1), sessionId)).toBe(true);
    expect(notify).toHaveBeenCalledTimes(1);
  });

  it("reads the wall clock when no clock is injected", () => {
    const gate = createSwitchGate({ notify: () => undefined, isOpen: () => true });
    expect(gate.consider(signal(1), sessionId)).toBe(true);
    expect(gate.consider(signal(2), sessionId)).toBe(false);
  });
});

describe("createImeRound", () => {
  const owner = "session-1";
  const stranger = "session-2";
  /**
   * A round over the real jsdom document, with its restore points attached.
   * Tests detach in each case; a leaked listener would answer other cases'
   * gestures and fail them loudly rather than silently.
   */
  function makeRound(now: () => number = Date.now): {
    round: ImeRound;
    notify: ReturnType<typeof vi.fn>;
    detach: () => void;
  } {
    const notify = vi.fn();
    const round = createImeRound({ notify, doc: document, win: window, now });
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

  it("sends begin once and hands the round over on a second session's begin", () => {
    const { round, notify, detach } = makeRound();
    round.begin(owner);
    expect(round.isOpen()).toBe(true);
    expect(round.ownerOf()).toBe(owner);
    expect(notify).toHaveBeenCalledTimes(1);
    expect(notify).toHaveBeenCalledWith("begin");
    // The host's begin is idempotent too; the page simply does not spend a
    // request restating what is already true.
    round.begin(owner);
    expect(notify).toHaveBeenCalledTimes(1);
    // A second session's begin is no request either — the machine's input
    // source is one and global, the saved source carries over — but it does
    // move the round to whichever composer is live now, so the old owner's
    // pending settle cannot close it out from under the newcomer's menu.
    round.begin(stranger);
    expect(notify).toHaveBeenCalledTimes(1);
    expect(round.ownerOf()).toBe(stranger);
    detach();
  });

  it("ignores another session's close while the owner is still typing", () => {
    const { round, notify, detach } = makeRound();
    round.begin(owner);
    // The machine's input source is one, but the round belongs to the session
    // that opened it: session B's phase falling back or its draft clearing
    // says nothing about session A's typing and must be a no-op here.
    round.close(stranger);
    expect(round.isOpen()).toBe(true);
    expect(round.ownerOf()).toBe(owner);
    expect(notify).toHaveBeenCalledTimes(1);
    detach();
  });

  it("closes from the owner's own state signal", () => {
    const { round, notify, detach } = makeRound();
    round.begin(owner);
    round.close(owner);
    expect(round.isOpen()).toBe(false);
    expect(round.ownerOf()).toBeNull();
    expect(notify).toHaveBeenCalledWith("end");
    detach();
  });

  it("still closes from any global restore point whatever the owner", () => {
    const { round, notify, detach } = makeRound();
    round.begin(owner);
    // Escape is a document fact, not a session one: whoever holds the
    // machine's single input source gives it back when the user gestures at
    // the page itself.
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(round.isOpen()).toBe(false);
    expect(round.ownerOf()).toBeNull();
    expect(notify).toHaveBeenCalledTimes(2);
    detach();
  });

  it("reports no owner before a round opens", () => {
    const { round, detach } = makeRound();
    expect(round.ownerOf()).toBeNull();
    round.begin(owner);
    expect(round.ownerOf()).toBe(owner);
    detach();
  });

  it("closes on Escape and never twice", () => {
    const { round, notify, detach } = makeRound();
    round.begin(owner);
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
    round.begin(owner);
    const field = composerField();
    field.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
    expect(notify).toHaveBeenCalledWith("end");
    expect(notify).toHaveBeenCalledTimes(2);
    // A focus-out over any other subtree (settings, transcript) is not the
    // composer being left; the round keeps the layout for the next keystroke.
    round.begin(owner);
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
    round.begin(owner);
    setHidden("hidden");
    document.dispatchEvent(new Event("visibilitychange"));
    expect(round.isOpen()).toBe(false);
    expect(notify).toHaveBeenCalledWith("end");
    detach();
  });

  it("closes when the page unloads", () => {
    const { round, notify, detach } = makeRound();
    round.begin(owner);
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
    round.begin(owner);
    round.close(owner);
    round.close(owner);
    round.begin(stranger);
    round.close(stranger);
    expect(notify).toHaveBeenCalledTimes(4);
    expect(notify).toHaveBeenNthCalledWith(1, "begin");
    expect(notify).toHaveBeenNthCalledWith(2, "end");
    expect(notify).toHaveBeenNthCalledWith(3, "begin");
    expect(notify).toHaveBeenNthCalledWith(4, "end");
    detach();
  });

  it("renews the host clock no faster than the touch interval", () => {
    let now = 0;
    const { round, notify, detach } = makeRound(() => now);
    round.begin(owner);
    expect(notify).toHaveBeenCalledTimes(1);
    // Long parameters over one round: a touch inside the interval from the
    // begin is silent, the first one past it renews, and the very next touch
    // is inside the renewed interval again.
    now = TOUCH_INTERVAL_MS - 1;
    round.touch(owner);
    expect(notify).toHaveBeenCalledTimes(1);
    now = TOUCH_INTERVAL_MS + 1;
    round.touch(owner);
    expect(notify).toHaveBeenCalledTimes(2);
    expect(notify).toHaveBeenNthCalledWith(2, "begin");
    now = TOUCH_INTERVAL_MS + 2;
    round.touch(owner);
    expect(notify).toHaveBeenCalledTimes(2);
    detach();
  });

  it("ignores a foreign owner's touch", () => {
    let now = 0;
    const { round, notify, detach } = makeRound(() => now);
    round.begin(owner);
    now = TOUCH_INTERVAL_MS * 5;
    // The renewal is the owner's typing being alive; a foreign session's
    // publishes say nothing about it and must not spend the budget.
    round.touch(stranger);
    expect(notify).toHaveBeenCalledTimes(1);
    round.touch(owner);
    expect(notify).toHaveBeenCalledTimes(2);
    detach();
  });

  it("stays silent when a touch arrives for a closed round", () => {
    let now = 0;
    const { round, notify, detach } = makeRound(() => now);
    round.begin(owner);
    round.close(owner);
    now = TOUCH_INTERVAL_MS * 5;
    round.touch(owner);
    expect(notify).toHaveBeenCalledTimes(2);
    detach();
  });

  /**
   * The menu-close settle runs on a real `setTimeout` inside the round, so
   * these cases advance fake timers instead of sleeping the 200ms. The timer
   * lives here rather than in the session watcher because it must also die
   * when a foreign session takes the round over mid-window: a watcher-local
   * timer would outlive its composer and close a round the newcomer is
   * already typing into.
   */
  describe("settle", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("closes the round once the settle window has fully passed", () => {
      const { round, notify, detach } = makeRound();
      round.begin(owner);
      round.settle(owner);
      // One tick short of the window: not settled yet.
      vi.advanceTimersByTime(SETTLE_MS - 1);
      expect(round.isOpen()).toBe(true);
      vi.advanceTimersByTime(1);
      expect(round.isOpen()).toBe(false);
      expect(round.ownerOf()).toBeNull();
      expect(notify).toHaveBeenNthCalledWith(2, "end");
      detach();
    });

    it("re-anchors the countdown when settle is called again mid-window", () => {
      const { round, notify, detach } = makeRound();
      round.begin(owner);
      round.settle(owner);
      vi.advanceTimersByTime(SETTLE_MS - 100);
      // A second settle restarts the wait: only the latest close counts.
      round.settle(owner);
      vi.advanceTimersByTime(SETTLE_MS - 1);
      expect(round.isOpen()).toBe(true);
      vi.advanceTimersByTime(1);
      expect(round.isOpen()).toBe(false);
      expect(notify).toHaveBeenCalledTimes(2);
      detach();
    });

    it("keeps the round when the owner's menu reopens inside the window", () => {
      const { round, notify, detach } = makeRound();
      round.begin(owner);
      round.settle(owner);
      // The reopen reaches the round as a begin (watcher → gate → begin):
      // the restatement itself is what cancels the countdown.
      vi.advanceTimersByTime(80);
      round.begin(owner);
      vi.advanceTimersByTime(SETTLE_MS * 4);
      expect(round.isOpen()).toBe(true);
      expect(notify).toHaveBeenCalledTimes(1);
      detach();
    });

    it("survives a newcomer's begin with the old owner's settle pending", () => {
      const { round, notify, detach } = makeRound();
      round.begin(owner);
      round.settle(owner);
      // Session B opens its menu while A's settle is still counting: the
      // handover must cancel A's countdown, or B's typing would be cut off
      // 200ms after A's menu closed, with the layout restored under it.
      round.begin(stranger);
      vi.advanceTimersByTime(SETTLE_MS + 50);
      expect(round.isOpen()).toBe(true);
      expect(round.ownerOf()).toBe(stranger);
      expect(notify).toHaveBeenCalledTimes(1);
      detach();
    });

    it("ignores a foreign session's settle", () => {
      const { round, notify, detach } = makeRound();
      round.begin(owner);
      // B's menu closing says nothing about A's typing.
      round.settle(stranger);
      vi.advanceTimersByTime(SETTLE_MS * 4);
      expect(round.isOpen()).toBe(true);
      expect(notify).toHaveBeenCalledTimes(1);
      detach();
    });

    it("settles once across a close-reopen-close flap", () => {
      const { round, notify, detach } = makeRound();
      round.begin(owner);
      // First close, then a quick reopen: the first settle dies unborn.
      round.settle(owner);
      vi.advanceTimersByTime(50);
      round.begin(owner);
      vi.advanceTimersByTime(SETTLE_MS * 4);
      expect(round.isOpen()).toBe(true);

      // The second close starts a fresh settle and it fires exactly once,
      // never replaying for a round that is already long settled.
      round.settle(owner);
      vi.advanceTimersByTime(SETTLE_MS);
      expect(round.isOpen()).toBe(false);
      expect(notify).toHaveBeenCalledTimes(2);
      vi.advanceTimersByTime(SETTLE_MS * 5);
      expect(notify).toHaveBeenCalledTimes(2);
      detach();
    });

    it("is silent when a settle arrives for a closed round", () => {
      const { round, notify, detach } = makeRound();
      round.begin(owner);
      round.close(owner);
      round.settle(owner);
      vi.advanceTimersByTime(SETTLE_MS * 4);
      expect(notify).toHaveBeenCalledTimes(2);
      detach();
    });
  });

  it("routes through notifyInputSource with the phase as the op", () => {
    const fetchImpl = vi.fn<CapturedFetch>(async () => ({ ok: true, status: 204 }));
    const round = createImeRound({ notify: phase => notifyInputSource(phase, fetchImpl), doc: document, win: window });
    const detach = round.attach();
    round.begin("session-1");
    round.close();
    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(fetchImpl.mock.calls[0]?.[1].body).toBe(JSON.stringify({ op: "begin" }));
    expect(fetchImpl.mock.calls[1]?.[1].body).toBe(JSON.stringify({ op: "end" }));
    detach();
  });
});

describe("liveTriggerAt", () => {
  // The slash token runs to the next whitespace; the menu closing on an empty
  // result set does not end it. Restoring Chinese there hands the user an IME
  // whose composition has nowhere to land (the reported "输入法已回中文但打不出字").
  it("keeps a comma-joined slash token live", () => {
    expect(liveTriggerAt("/flow-agent,staddf")).toBe(true);
    expect(liveTriggerAt("/flow-agent")).toBe(true);
    expect(liveTriggerAt("/")).toBe(true);
  });

  it("ends the token at the first whitespace", () => {
    expect(liveTriggerAt("/flow-agent ")).toBe(false);
    expect(liveTriggerAt("/flow-agent staddf")).toBe(false);
    expect(liveTriggerAt("中文 /flow ")).toBe(false);
  });

  it("leaves URLs and inline mentions alone", () => {
    expect(liveTriggerAt("https://example.com")).toBe(false);
    expect(liveTriggerAt("https:/x")).toBe(false);
    expect(liveTriggerAt("user@host")).toBe(false);
    expect(liveTriggerAt("mail me: a@b")).toBe(false);
  });

  it("reads a leading or line-start trigger as live", () => {
    expect(liveTriggerAt("hello\n/flow")).toBe(true);
    expect(liveTriggerAt("@file")).toBe(true);
  });

  it("treats an ordinary sentence as no trigger", () => {
    expect(liveTriggerAt("")).toBe(false);
    expect(liveTriggerAt("普通的一句话")).toBe(false);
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
  const sessionId = "session-1";

  /**
   * The production wiring in miniature: the gate's notify opens the round on
   * the session that offered the signal, and the gate's isOpen reads the
   * round, so the throttle window only budgets refreshes of a live round.
   */
  function makeWired(now: () => number = Date.now, enabled?: () => boolean): {
    round: ImeRound;
    gate: SwitchGate;
    fetchImpl: ReturnType<typeof vi.fn<CapturedFetch>>;
    detach: () => void;
  } {
    const fetchImpl = vi.fn<CapturedFetch>(async () => ({ ok: true, status: 204 }));
    const round = createImeRound({
      notify: phase => notifyInputSource(phase, fetchImpl),
      doc: document,
      win: window,
      now,
    });
    const detach = round.attach();
    const gate = createSwitchGate({
      notify: owner => round.begin(owner),
      now,
      enabled,
      isOpen: () => round.isOpen(),
    });
    return { round, gate, fetchImpl, detach };
  }

  it("keeps begin behind the settings switch but lets close through anyway", () => {
    let enabled = false;
    const { round, gate, fetchImpl, detach } = makeWired(() => 0, () => enabled);
    expect(gate.consider(signal(1), sessionId)).toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(round.isOpen()).toBe(false);
    // Enabled admits the very token the drop spared, and the pass opens the
    // round with one begin.
    enabled = true;
    expect(gate.consider(signal(1), sessionId)).toBe(true);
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

  it("lets a retrigger inside the window pass once the round has closed", () => {
    let now = 0;
    const { round, gate, fetchImpl, detach } = makeWired(() => now);
    // "/" opens the round on this session.
    expect(gate.consider(signal(1), sessionId)).toBe(true);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    // Esc: a global restore point, unnamed close, the layout goes back.
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(fetchImpl).toHaveBeenCalledTimes(2);
    // Retyping a new trigger 100ms later, well inside the old 400ms window:
    // with the round closed the window has nothing to guard, so the pass
    // must go through and reopen with a fresh begin.
    now = 100;
    expect(gate.consider(signal(2), sessionId)).toBe(true);
    expect(round.isOpen()).toBe(true);
    expect(round.ownerOf()).toBe(sessionId);
    expect(fetchImpl).toHaveBeenCalledTimes(3);
    expect(fetchImpl.mock.calls[2]?.[1].body).toBe(JSON.stringify({ op: "begin" }));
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

/** Mount one watcher session over the given stores; returns its unmounter. */
function mountWatcher(args: {
  gate: SwitchGate;
  closeRound: (owner: string) => void;
  settleRound?: (owner: string) => void;
  touchRound?: (owner: string) => void;
  input: ImeInputStoreLike;
  controller: ImeTriggerControllerLike;
  /** Defaults to session-1; a second watcher takes its own id. */
  sessionId?: string;
}): () => void {
  const Watcher = createImeSwitchWatcher({
    gate: args.gate,
    closeRound: args.closeRound,
    settleRound: args.settleRound,
    touchRound: args.touchRound,
    inputStoreFor: () => args.input,
    controllerFor: () => args.controller,
  });
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  // A case that unmounts early takes the root back out of the shared list,
  // so the afterEach sweep never unmounts the same root twice.
  const unmount = (): void => {
    const index = roots.indexOf(root);
    if (index !== -1) roots.splice(index, 1);
    act(() => root.unmount());
  };
  roots.push(root);
  act(() => root.render(createElement(Watcher, { sessionId: args.sessionId ?? "session-1" })));
  return unmount;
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
    const round = createImeRound({ notify });
    const gate = createSwitchGate({ notify: owner => round.begin(owner), now: () => 0, isOpen: () => round.isOpen() });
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

    // Close and reopen the very same token while the round is still open
    // (no settle dep here, so nothing closed it): the watcher may feed it
    // again, but token identity lives in the gate for a live round, so the
    // user is not switched twice for one token.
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
    // round was opened for is over. The close names this session: another
    // session's round (this plugin keeps one round for the machine's single
    // input source) must not be reclaimed by a send it did not make.
    act(() => {
      input.set({ draft: "", draftRev: 2, phase: "plain" });
    });
    expect(closeRound).toHaveBeenCalledTimes(1);
    expect(closeRound).toHaveBeenCalledWith("session-1");

    // Plain→plain carries no send window, so it closes nothing.
    act(() => {
      input.set({ draft: "y", draftRev: 3, phase: "plain" });
    });
    expect(closeRound).toHaveBeenCalledTimes(1);
  });

  it("touches the round with its own session id while typing stays plain", () => {
    const touchRound = vi.fn();
    const gate = createSwitchGate({ notify: () => undefined });
    const input = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
    const menu = createMenuStore({ open: false, hit: null });
    mountWatcher({ gate, closeRound: () => undefined, touchRound, input, controller: { menu } });

    // Every plain publish is typing activity: the watcher offers a touch and
    // the round itself throttles and refuses foreign or closed rounds.
    act(() => {
      input.set({ draft: "a", draftRev: 1, phase: "plain" });
    });
    expect(touchRound).toHaveBeenCalledTimes(1);
    expect(touchRound).toHaveBeenCalledWith("session-1");
    act(() => {
      input.set({ draft: "ab", draftRev: 2, phase: "plain" });
    });
    expect(touchRound).toHaveBeenCalledTimes(2);
    // The send window's own publish is not typing; the round is closing there.
    act(() => {
      input.set({ draft: "ab", draftRev: 3, phase: "sending" });
    });
    expect(touchRound).toHaveBeenCalledTimes(2);
  });

  /**
   * The menu-close wait and the unmount close run on a real `setTimeout`
   * inside the round, so these cases advance fake timers instead of sleeping
   * the 200ms.
   */
  describe("unmount close and settle handoff", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    /**
     * The production wiring in miniature: one round at plugin scope, the
     * gate opening it, and the watcher driving close and settle on its
     * session's behalf. No doc/win on the round: these cases need the
     * ledger, not the document restore points.
     */
    function mountWired(sessionId: string): {
      unmount: () => void;
      round: ImeRound;
      notify: ReturnType<typeof vi.fn>;
      closeRound: ReturnType<typeof vi.fn>;
      settleRound: ReturnType<typeof vi.fn>;
      input: ReturnType<typeof createInputStore>;
      menu: ReturnType<typeof createMenuStore>;
    } {
      const notify = vi.fn();
      const round = createImeRound({ notify });
      const closeRound = vi.fn((owner: string) => round.close(owner));
      const settleRound = vi.fn((owner: string) => round.settle(owner));
      const input = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
      const menu = createMenuStore({ open: false, hit: null });
      const unmount = mountWatcher({
        gate: createSwitchGate({ notify: owner => round.begin(owner), isOpen: () => round.isOpen() }),
        closeRound: owner => closeRound(owner),
        settleRound: owner => settleRound(owner),
        input,
        controller: { menu },
        sessionId,
      });
      return { unmount, round, notify, closeRound, settleRound, input, menu };
    }

    /** Open on a trigger, the way the host publishes the pair of snapshots. */
    function openMenu(
      input: ReturnType<typeof createInputStore>,
      menu: ReturnType<typeof createMenuStore>,
      draft: string,
      draftRev = 1,
    ): void {
      act(() => {
        input.set({ draft, draftRev, phase: "plain" });
        menu.set({ open: true, hit: null });
        menu.set({ open: true, hit: hit() });
      });
    }

    it("collects the round when the watcher unmounts inside the settle window", () => {
      const wired = mountWired("session-1");
      // A picked command carries its separator, so the token is already over
      // when the menu closes; a still-open token is covered by liveTriggerAt.
      openMenu(wired.input, wired.menu, "/flow-agent ");
      expect(wired.round.isOpen()).toBe(true);

      // Menu closed: the wait hands over to the round and counts against
      // this session.
      act(() => {
        wired.menu.set({ open: false, hit: null });
      });
      expect(wired.settleRound).toHaveBeenCalledWith("session-1");
      expect(wired.round.isOpen()).toBe(true);

      // The composer goes away before the wait fires (a session switch):
      // the unmount speaks for its own session instead of leaving an
      // ownerless round to the host's 120s sweep with the layout switched.
      wired.unmount();
      expect(wired.closeRound).toHaveBeenCalledTimes(1);
      expect(wired.closeRound).toHaveBeenCalledWith("session-1");
      expect(wired.round.isOpen()).toBe(false);
      // The settle never fires after the collect: begin, end, nothing else.
      vi.advanceTimersByTime(SETTLE_MS * 2);
      expect(wired.notify).toHaveBeenCalledTimes(2);
      expect(wired.notify).toHaveBeenNthCalledWith(2, "end");
    });

    it("holds the round open while the slash token is still live", () => {
      const wired = mountWired("session-1");
      // An empty result set closes the menu, but `/flow-agent,staddf` is one
      // token until a whitespace: restoring here is the reported bug.
      openMenu(wired.input, wired.menu, "/flow-agent");
      expect(wired.round.isOpen()).toBe(true);
      act(() => {
        wired.input.set({ draft: "/flow-agent,staddf", draftRev: 2, phase: "plain" });
        wired.menu.set({ open: false, hit: null });
      });
      expect(wired.settleRound).not.toHaveBeenCalled();
      expect(wired.round.isOpen()).toBe(true);

      // The space that ends the token arrives as an ordinary publish with the
      // menu already closed: that publish is the one that settles.
      act(() => {
        wired.input.set({ draft: "/flow-agent,staddf ", draftRev: 3, phase: "plain" });
      });
      expect(wired.settleRound).toHaveBeenCalledWith("session-1");
      vi.advanceTimersByTime(SETTLE_MS * 2);
      expect(wired.notify).toHaveBeenCalledTimes(2);
      expect(wired.notify).toHaveBeenNthCalledWith(2, "end");
    });

    it("keeps the round open when a newcomer's menu opens over a pending settle", () => {
      const notify = vi.fn();
      const round = createImeRound({ notify });
      const closeRound = vi.fn((owner: string) => round.close(owner));
      const settleRound = vi.fn((owner: string) => round.settle(owner));
      // Separate stores per session, the way the host scopes them.
      const inputA = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
      const menuA = createMenuStore({ open: false, hit: null });
      const inputB = createInputStore({ draft: "", draftRev: 0, phase: "plain" });
      const menuB = createMenuStore({ open: false, hit: null });
      const gate = createSwitchGate({ notify: owner => round.begin(owner), isOpen: () => round.isOpen() });
      const watcherArgs = {
        gate,
        closeRound: (owner: string) => closeRound(owner),
        settleRound: (owner: string) => settleRound(owner),
      };
      const unmountA = mountWatcher({ ...watcherArgs, input: inputA, controller: { menu: menuA }, sessionId: "session-a" });
      const unmountB = mountWatcher({ ...watcherArgs, input: inputB, controller: { menu: menuB }, sessionId: "session-b" });

      // A picks a command and the round opens on A's behalf.
      openMenu(inputA, menuA, "/flow-agent ");
      expect(round.isOpen()).toBe(true);
      expect(round.ownerOf()).toBe("session-a");

      // The user reads the menu for a while: A's grant goes stale well past
      // the throttle window, the way a real pick does.
      vi.advanceTimersByTime(1000);

      // A's menu closes: the settle moves into the round, counting on A.
      act(() => {
        menuA.set({ open: false, hit: null });
      });
      expect(settleRound).toHaveBeenCalledWith("session-a");

      // The user switches to B and opens B's menu inside A's settle window
      // but long past the throttle window: begin hands the round over, and
      // A's countdown must die with the handover instead of firing into B's
      // typing.
      vi.advanceTimersByTime(50);
      openMenu(inputB, menuB, "/wf ", 2);
      expect(round.ownerOf()).toBe("session-b");

      // Well past A's original settle window: still open, still B's.
      vi.advanceTimersByTime(SETTLE_MS + 50);
      expect(round.isOpen()).toBe(true);
      expect(round.ownerOf()).toBe("session-b");
      // One begin for A; the handover restated nothing and no end fired.
      expect(notify).toHaveBeenCalledTimes(1);

      unmountA();
      unmountB();
    });
  });
});
