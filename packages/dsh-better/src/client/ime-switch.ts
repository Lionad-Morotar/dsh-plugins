/**
 * The client half of the input-source round.
 *
 * The page cannot change the system-wide input method: the browser sandbox has
 * no such API, and the only process escape hatch belongs to the host half,
 * which serves `POST /better/api/ime` for exactly this courtesy. The earlier
 * one-way `switch` op left the user's Chinese layout buried under a latin one
 * forever; the host now models a round instead — `begin` remembers the current
 * source and lands a latin layout, `end` puts the remembered source back — so
 * this half opens a round when the trigger menu opens and owes the host one
 * `end` per `begin`.
 *
 * Two concerns keep the traffic honest, and they live apart on purpose. The
 * gate keeps `begin` sparse while typing bursts open and close the menu; the
 * round owns the reverse promise: whichever gesture ends the typing (a menu
 * close that survives its settle window, Escape, leaving the composer,
 * hiding the page, sending the message) restores the layout exactly once,
 * regardless of the settings switch — a round already open must be given
 * back even if the user turned the feature off mid-round.
 *
 * The machine's input source is one, but sessions are many: the composer
 * overlay mounts per session and every session's watcher feeds the same
 * plugin-level round. The round therefore carries an owner — the session that
 * opened it — and a close either names that owner (a session's own phase
 * falling back, its own menu settling closed) or names nothing (a document
 * fact like Escape or the page hiding). Only the owner's own signals close the
 * round; unnamed ones are page-level facts any holder obeys. Without that
 * split, session B's submit would reclaim the layout out from under session
 * A's mid-typing parameters.
 */
import { useEffect, type ComponentType } from "react";

/** The host route the notification posts to; same-origin, no port guessing. */
export const IME_ROUTE = "/better/api/ime";

/** Window (milliseconds) after one pass during which every signal is dropped. */
export const SWITCH_THROTTLE_MS = 400;

/**
 * How long (milliseconds) a closed menu must stay closed before the round
 * closes with it.
 *
 * The host's slash menu does not only close because the typing ended: after
 * an alias or a skill pick lands, it closes and gets reopened — dsh-better's
 * own alias watcher reopens it 80ms later. Closing the round on the first
 * close would restore the input source and switch it back to English within
 * that gap, which the user sees as a flicker; the settle treats such a flap
 * as one continuous open instead.
 */
export const SETTLE_MS = 200;

/**
 * Minimum spacing (milliseconds) between two host clock renewals.
 *
 * The host sweeps away any round older than 120s, counting from the last
 * activity it saw. Long parameter typing outlives that from a single begin,
 * so an open round re-`begin`s on a slow tick; 20s buys six renewals inside
 * one 120s budget while costing one cheap POST per interval.
 */
export const TOUCH_INTERVAL_MS = 20_000;

const WORD_CHAR = /[\p{L}\p{N}_]/u;
const WHITESPACE = /\s/u;

/**
 * Whether a trigger char at `index` opens a token: start of draft, after
 * whitespace, or after punctuation. The two URL carve-outs are the host's own
 * (a scheme separator is punctuation, not a trigger).
 */
function boundaryOk(draft: string, index: number, char: string): boolean {
  if (index === 0) return true;
  const prev = draft.charAt(index - 1);
  if (WHITESPACE.test(prev)) return true;
  if (WORD_CHAR.test(prev)) return false;
  if (char === "/") {
    if (prev === "/") return false;
    if (prev === ":" && index >= 2 && !WHITESPACE.test(draft.charAt(index - 2))) return false;
  }
  return true;
}

/**
 * Whether the draft still ends inside a trigger token the menu owns.
 *
 * The slash token runs to the next whitespace, so `/flow-agent,staddf` is one
 * live token even though the menu has already closed on the empty result set.
 * Restoring the input source there would hand the user a Chinese IME at a
 * caret that can only accept command text: the composition has nowhere to go
 * and the keystrokes vanish. English is the honest layout for a live token,
 * and the space that ends it comes through as an ordinary publish.
 *
 * Mirrors the host's own scan (`detectTrigger` walks back to the first
 * whitespace; the boundary rule above is copied from it) because the
 * controller keeps its authoritative hit private. The copy is asymmetric on
 * purpose: it can only *delay* a restore, never open a menu, so a rule that
 * drifts from the host costs a late switch rather than a wrong one. The caret
 * is taken as the draft end because the input store publishes text without
 * one, and typing is what moves a trigger token.
 * @param draft - the published draft.
 * @returns true while the draft's last token is a live trigger.
 */
export function liveTriggerAt(draft: string): boolean {
  for (let i = draft.length - 1; i >= 0; i--) {
    const ch = draft.charAt(i);
    if (WHITESPACE.test(ch)) return false;
    if (ch !== "/" && ch !== "@") continue;
    if (!boundaryOk(draft, i, ch)) continue;
    return true;
  }
  return false;
}

/** The two ops the host route understands; the old `switch` is gone. */
export type ImePhase = "begin" | "end";

/**
 * The fetch shape the notification needs, narrowed to one call.
 *
 * A seam rather than a bare `fetch` reference: tests inject a stub so no test
 * ever reaches the network, and the wiring relies on the browser default.
 */
export type SwitchFetch = (
  url: string,
  init: { method: "POST"; headers: Record<string, string>; body: string },
) => Promise<unknown>;

/**
 * Send one round-phase request, or pretend nothing happened.
 *
 * Every failure mode — a synchronous throw from a broken implementation, a
 * rejected promise, a non-2xx answer — is flattened to silence. The round is
 * a courtesy the composer performs around typing, and surfacing its errors
 * would take the whole input feature down with a preference that was never
 * load-bearing. The host also self-heals (a 1s sweep restores anything left
 * open past 120s), so a lost request degrades into a timeout, not a lockup.
 * @param phase - which op to post.
 * @param fetchImpl - the fetch to use; defaults to the browser's own.
 */
export function notifyInputSource(phase: ImePhase, fetchImpl?: SwitchFetch): void {
  const send =
    fetchImpl ?? ((globalThis as { fetch?: SwitchFetch }).fetch?.bind(globalThis) as SwitchFetch | undefined);
  if (send === undefined) return;
  const body = JSON.stringify({ op: phase });
  try {
    void Promise.resolve(
      send(IME_ROUTE, { method: "POST", headers: { "content-type": "application/json" }, body }),
    ).catch(() => undefined);
  } catch {
    // A broken implementation throws synchronously; still a courtesy.
  }
}

/** One menu-open fact worth notifying about. */
export interface SwitchSignal {
  /** Draft revision the menu opened on. */
  readonly draftRev: number;
  /** Draft offset the trigger token starts at. */
  readonly start: number;
  /** Trigger character that opened the menu. */
  readonly trigger: string;
}

/** The throttled one-shot gate the watcher consults before a `begin`. */
export interface SwitchGate {
  /**
   * Offer one signal on behalf of a session; the owner rides to the notify
   * so the round it opens can later tell that session's own close signals
   * from everyone else's.
   * @returns true when this signal was actually granted — i.e. `notify` ran.
   */
  consider(signal: SwitchSignal, owner: string): boolean;
}

/**
 * Build the gate.
 *
 * Layers, cheapest first: a switched-off setting drops the signal before any
 * bookkeeping, a token already granted never passes again, and a pass is
 * budgeted by the throttle window. The gate's `notify` is expected to open a
 * round (`round.begin(owner)`), never to post directly: the round, not the
 * gate, keeps the begin/end ledger balanced.
 *
 * The window budgets one thing only: restating a begin for a round that is
 * already open. With the round closed neither memory means anything — a pass
 * is the user opening a new round on purpose, whether it restates the token
 * they just deleted or lands inside the old window — so the `isOpen` seam
 * short-circuits both, and the pass refreshes them for the round it reopens.
 * The gate cannot read the round itself (it is built before it), hence the
 * seam rather than an import. Dropped stays dropped, not queued: a
 * notification for a menu that has since moved on describes a keystroke the
 * user no longer means.
 * @param deps - the notify action, the persisted switch, an open probe, an
 *   injectable clock, and the window length.
 * @returns the gate.
 */
export function createSwitchGate(deps: {
  notify: (owner: string) => void;
  /** Read the persisted switch; false drops the signal before any bookkeeping. */
  enabled?: () => boolean;
  /** Whether the round the notify opens is currently open; absent means never throttled. */
  isOpen?: () => boolean;
  now?: () => number;
  throttleMs?: number;
}): SwitchGate {
  const now = deps.now ?? Date.now;
  const throttleMs = deps.throttleMs ?? SWITCH_THROTTLE_MS;
  let grantedToken: string | undefined;
  let grantedAt = -Infinity;
  return {
    consider(signal, owner) {
      // Checked before the token identity on purpose: a disabled switch must
      // consume neither the token nor the throttle window, so turning it back
      // on admits the very next open instead of silently eating it.
      if (deps.enabled?.() === false) return false;
      const token = JSON.stringify([signal.draftRev, signal.start, signal.trigger]);
      // Both memories budget refreshes of a live round only. A closed round
      // leaves them talking about a round that no longer exists: re-granting
      // the very token the user just deleted is them opening a new round on
      // purpose, and refusing it would stand the menu open with no round and
      // the layout already restored. The pass refreshes both memories, so a
      // reopened round starts its bookkeeping afresh.
      const live = deps.isOpen?.() === true;
      if (live && token === grantedToken) return false;
      const at = now();
      if (live && at - grantedAt < throttleMs) return false;
      grantedToken = token;
      grantedAt = at;
      deps.notify(owner);
      return true;
    },
  };
}

/** The narrow window face the round's unload restore point listens on. */
export interface ImeRoundWindowLike {
  addEventListener(type: string, listener: () => void, options?: boolean): void;
  removeEventListener(type: string, listener: () => void, options?: boolean): void;
}

/** What the round needs: the notify action, the two DOM roots, and a clock. */
export interface ImeRoundDeps {
  /** Posts one phase; expected to be `notifyInputSource` in production. */
  notify(phase: ImePhase): void;
  /** The document the keystroke, focus and visibility points listen on. */
  doc?: Document;
  /** The window the unload point listens on. */
  win?: ImeRoundWindowLike;
  /** Injectable clock for the touch throttle; defaults to the wall clock. */
  now?: () => number;
}

/** The round: open/close with one `end` owed per `begin`, owned by a session. */
export interface ImeRound {
  /**
   * Attach the four restore points.
   * @returns the full uninstaller; every listener it added goes with it.
   */
  attach(): () => void;
  /** Whether a round is currently open. */
  isOpen(): boolean;
  /** The session that opened the live round, or null when none is open. */
  ownerOf(): string | null;
  /** Open a round owned by a session; silent while one is already open. */
  begin(owner: string): void;
  /**
   * Close the open round. Unnamed closes are global restore points and any
   * holder obeys them; a named close is that session's own state signal and
   * only the round's owner acts on it — everyone else's is a no-op.
   */
  close(owner?: string): void;
  /**
   * Arm (or restart) the settle countdown that closes the round once the
   * owner's menu has stayed closed for `SETTLE_MS`. The wait lives in the
   * round rather than in the session watcher: the round can change hands
   * mid-window, and a watcher-local timer would keep firing for a composer
   * that no longer owns the round. Foreign or closed-round calls are
   * silent, like everything else here.
   */
  settle(owner: string): void;
  /**
   * Renew the host's clock on the owner's behalf; throttled and foreign-owner
   * and closed-round calls are silent.
   */
  touch(owner: string): void;
}

/**
 * Build the round.
 *
 * The round owns one boolean, the session that opened it, and a single
 * `close`, and every restore point funnels through it: that funnel is the
 * dedup. The gestures overlap by design — Escape often fires next to a focus
 * change, hiding the page can coincide with an unload — and each one carries
 * the same meaning ("the typing is over"), so the first to arrive restores
 * and the rest find the ledger already balanced. `begin` mirrors the guard
 * because the menu republishes one open several times; the host's `begin` is
 * idempotent, but the page has no reason to spend a request restating what is
 * already true. A second session's begin while the round is open is that same
 * restatement in traffic terms — the machine's input source is one, the host
 * keeps the saved one, so nothing is re-read or re-switched — but it does
 * move the round to the newcomer: that session's composer is the live one,
 * its menu is the open one, and a countdown armed by the previous owner's
 * menu close must die with the handover rather than fire into the newcomer's
 * typing. Whoever began last is whose state signals may later close it.
 * @param deps - the notify action plus the document and window to listen on;
 *   both optional because the entry mounts in a browser or not at all.
 * @returns the round.
 */
export function createImeRound(deps: ImeRoundDeps): ImeRound {
  const now = deps.now ?? Date.now;
  let open = false;
  let owner: string | null = null;
  // Seed at -Infinity so the first touch of a fresh round is never swallowed
  // by a stale interval from a previous round's typing.
  let lastTouchAt = -Infinity;
  // The settle countdown, armed by the owner's menu closing and killed by
  // every other state change below. Keeping the timer here (not in the
  // session watcher) is what makes a mid-window session switch safe: the
  // newcomer's begin kills the countdown, where a watcher-local timer would
  // outlive its composer and close a round the newcomer is typing into.
  let settleTimer: ReturnType<typeof setTimeout> | undefined;
  const clearSettle = (): void => {
    if (settleTimer === undefined) return;
    clearTimeout(settleTimer);
    settleTimer = undefined;
  };
  const begin = (nextOwner: string): void => {
    // The wait dies on any begin, restatement or handover: a menu opening
    // again (the alias watcher's 80ms reopen after a pick) means the typing
    // is not over, whatever the timer was counting down to.
    clearSettle();
    if (open) {
      // The machine's input source is one and the host already holds the
      // saved one, so a second session's begin needs no source read and no
      // re-switch. It does move the round: the newcomer's composer is the
      // live one, and from here on it is whose state signals may close the
      // round and whose settles count.
      owner = nextOwner;
      return;
    }
    open = true;
    owner = nextOwner;
    // The host restarts its 120s budget at this begin, so the touch clock
    // restarts with it.
    lastTouchAt = now();
    deps.notify("begin");
  };
  // Flip the flag before posting: re-entrancy during the notify (a focus
  // event fired from inside a listener) then reads a closed round and stays
  // silent instead of queuing a second end.
  const close = (closer?: string): void => {
    if (!open) return;
    // A named closer speaks for one session's composer (its phase fell back,
    // its draft emptied); only the owner's own signal means the owner's
    // typing ended. The unnamed close is a page-level fact — Escape, the
    // page hiding, the tab going away — and the machine's single input
    // source must follow it whatever the owner was.
    if (closer !== undefined && owner !== closer) return;
    // Cancelled only once the close is real: a refused close speaks nothing
    // about the owner's typing, and eating its pending settle there would
    // leave the round straying past the wait to the host's 120s sweep.
    clearSettle();
    open = false;
    owner = null;
    deps.notify("end");
  };
  const settle = (settler: string): void => {
    if (!open || owner !== settler) return;
    clearSettle();
    settleTimer = setTimeout(() => {
      settleTimer = undefined;
      // Re-check at fire time: every begin and close was supposed to cancel
      // this tick already, so the re-read only keeps a stray late tick from
      // closing over a round that moved on without cancelling.
      if (!open || owner !== settler) return;
      close(settler);
    }, SETTLE_MS);
  };
  const touch = (toucher: string): void => {
    if (!open || owner !== toucher) return;
    const at = now();
    if (at - lastTouchAt < TOUCH_INTERVAL_MS) return;
    lastTouchAt = at;
    // The host treats a begin over an open round as a clock refresh only:
    // no source read, no re-switch, no second ledger entry. One cheap POST
    // per interval keeps the 120s sweep from reclaiming the layout while
    // the owner is still typing long parameters.
    deps.notify("begin");
  };
  const attach = (): (() => void) => {
    const { doc, win } = deps;
    // Off-browser mounts get a no-op lifecycle rather than a throw: the round
    // still balances, it simply has no surface to listen on.
    if (doc === undefined || win === undefined) return () => undefined;
    const onKeydown = (event: KeyboardEvent): void => {
      // Capture phase on purpose: the menu's own Escape handling stops
      // propagation inside the composer, and this round only needs to know
      // the key happened, never to fight anyone for it.
      if (event.key !== "Escape") return;
      close();
    };
    const onFocusout = (event: FocusEvent): void => {
      const target = event.target;
      // Only a real element can name its subtree; non-node targets (the
      // document itself losing focus) carry no composer information.
      if (!(target instanceof Element)) return;
      if (target.closest("[data-composer-input]") === null) return;
      close();
    };
    const onVisibility = (): void => {
      if (doc.visibilityState !== "hidden") return;
      close();
    };
    const onPagehide = (): void => {
      close();
    };
    doc.addEventListener("keydown", onKeydown, true);
    doc.addEventListener("focusout", onFocusout, true);
    doc.addEventListener("visibilitychange", onVisibility);
    win.addEventListener("pagehide", onPagehide);
    return () => {
      doc.removeEventListener("keydown", onKeydown, true);
      doc.removeEventListener("focusout", onFocusout, true);
      doc.removeEventListener("visibilitychange", onVisibility);
      win.removeEventListener("pagehide", onPagehide);
    };
  };
  return { attach, isOpen: () => open, ownerOf: () => owner, begin, close, settle, touch };
}

/**
 * Whether one input-state publish closes the send window.
 *
 * The round exists for typing between trigger and send, so the send itself is
 * the last restore point: "not plain → plain" is the one transition that
 * means the message went out and the round's job is done. Plain→plain is an
 * ordinary edit, plain→not-plain is the message leaving — neither closes.
 * @param previous - the phase before this publish.
 * @param next - the phase this publish lands on.
 */
export function shouldCloseOnPhase(previous: string, next: string): boolean {
  return previous !== "plain" && next === "plain";
}

/** The input state this watcher reads; the host publishes more fields. */
export interface ImeInputState {
  readonly draft: string;
  readonly draftRev: number;
  readonly phase: string;
}

/** One session's published input state; a snapshot store. */
export interface ImeInputStoreLike {
  getSnapshot(): ImeInputState;
  subscribe(listener: () => void): () => void;
}

/**
 * The menu snapshot fields the watcher reads, at the host's real shape.
 *
 * `hit` is optional in this narrow view because the plugin's own controller
 * type declares only `open`. The host opens a trigger by seeding the groups
 * and lands the active hit one reduce later, so an open snapshot can
 * legitimately lack a hit; the watcher waits for one that carries it.
 */
export interface ImeMenuSnapshot {
  readonly open: boolean;
  readonly hit?: { readonly trigger: string; readonly span: { readonly start: number } } | null;
}

/** The controller surface this watcher needs. */
export interface ImeTriggerControllerLike {
  readonly menu: {
    getSnapshot(): ImeMenuSnapshot;
    subscribe(listener: () => void): () => void;
  };
}

/** What the watcher needs from the wiring. */
export interface ImeSwitchWatcherDeps {
  /** The shared gate; one per plugin, so the window spans sessions. */
  readonly gate: SwitchGate;
  /**
   * Close the plugin-level round on this session's behalf. Supplied rather
   * than imported because the round is one object per plugin application and
   * the watcher is one per session; the id rides along so the round can
   * refuse a close spoken by a session that does not own it.
   */
  readonly closeRound: (owner: string) => void;
  /**
   * Hand the round the menu-close settle: an open→closed transition arms the
   * round's `SETTLE_MS` wait (see the constant), and the round closes when
   * the menu has stayed closed past it. The wait lives in the round rather
   * than here because it must also die when a foreign session takes the
   * round over mid-window — a timer in this effect would keep firing after
   * its composer is gone and close a round the newcomer is typing into.
   * Optional so bare mounts (tests without a round) skip it.
   */
  readonly settleRound?: (owner: string) => void;
  /**
   * Renew the plugin-level round's host clock on this session's behalf.
   * Optional so bare mounts (tests without a round) skip it; the round
   * itself throttles and ignores foreign or closed rounds, so the watcher
   * may offer on every plain publish without bookkeeping of its own.
   */
  readonly touchRound?: (owner: string) => void;
  /** Resolve the session's published input store, or undefined while the scope is gone. */
  inputStoreFor(sessionId: string): ImeInputStoreLike | undefined;
  /** Resolve the session's trigger controller, or undefined while the scope is gone. */
  controllerFor(sessionId: string): ImeTriggerControllerLike | undefined;
}

/** Props the overlay slot hands this entry. */
export interface ImeSwitchWatcherProps {
  /** Id of the session whose composer is mounted, supplied by the registration inject. */
  readonly sessionId?: string;
}

/**
 * Build the IME switch watcher.
 *
 * The subscriptions run once per session rather than through
 * `useSyncExternalStore`: the watcher makes no rendering decision, and wiring
 * the stores into React would re-render the composer's overlay on every
 * keystroke for a notification that fires a few times a day.
 *
 * The menu store is watched for opens, not the input store: `open` and `hit`
 * change there, and a dismissal that leaves the draft alone (Esc) publishes
 * nothing on the input side, so an input subscription cannot even hear the
 * close and would mistake the next open for an already-open menu. The input
 * store is read at the moment the menu moves — `track()` runs after the draft
 * publish, in the same task — so that read always pairs this open with the
 * revision and phase that produced it. The close is a menu fact as well: an
 * open→closed transition hands the round the settle wait (see the constant),
 * and a reopen re-feeds the gate, whose granted offer reaches `begin` and
 * cancels the round's wait, so the input store keeps its own subscription
 * only for the send window, which is a phase transition there.
 * @param deps - the gate, the round close and touch, and the two session
 *   resolvers.
 * @returns the slot component; it renders nothing.
 */
export function createImeSwitchWatcher(deps: ImeSwitchWatcherDeps): ComponentType<ImeSwitchWatcherProps> {
  return function ImeSwitchWatcher(props: ImeSwitchWatcherProps) {
    useEffect(() => {
      const sessionId = props.sessionId;
      if (sessionId === undefined) return;
      const input = deps.inputStoreFor(sessionId);
      const controller = deps.controllerFor(sessionId);
      if (input === undefined || controller === undefined) return;
      let disposed = false;
      // The token fed for the current open, held only until the close: the
      // menu republishes one open several times (group reseeds, highlight
      // moves), and each publish must not become a fresh offer to the gate.
      let fedToken: string | undefined;
      let menuOpen = controller.menu.getSnapshot().open;
      const unsubscribeMenu = controller.menu.subscribe(() => {
        if (disposed) return;
        const snapshot = controller.menu.getSnapshot();
        if (!snapshot.open) {
          // Only a true open→closed transition starts (or re-anchors) the
          // round's countdown; repeated closed publishes describe the same
          // close.
          if (menuOpen) {
            menuOpen = false;
            // A token the menu owns can outlive the menu itself: an empty
            // result set closes it while the slash token runs on to the next
            // whitespace. No restore there — see `liveTriggerAt`. The space
            // that ends the token reaches the input subscription below and
            // settles from that publish instead.
            if (!liveTriggerAt(input.getSnapshot().draft)) deps.settleRound?.(sessionId);
          }
          fedToken = undefined;
          return;
        }
        menuOpen = true;
        const hit = snapshot.hit;
        // track() seeds the groups with a hitless snapshot before the hit
        // reduce lands, so open-without-hit is mid-flight, not a handled
        // trigger: hold the token back until a snapshot carries one.
        if (hit === undefined || hit === null) return;
        const { draftRev, phase } = input.getSnapshot();
        if (phase !== "plain") return;
        const token = JSON.stringify([draftRev, hit.span.start, hit.trigger]);
        if (token === fedToken) return;
        fedToken = token;
        deps.gate.consider({ draftRev, start: hit.span.start, trigger: hit.trigger }, sessionId);
      });
      // The send window: the phase transition announces it, and the close
      // rides the same funnel every other restore point uses.
      let previousPhase = input.getSnapshot().phase;
      const unsubscribeInput = input.subscribe(() => {
        if (disposed) return;
        const snapshot = input.getSnapshot();
        if (shouldCloseOnPhase(previousPhase, snapshot.phase)) deps.closeRound(sessionId);
        previousPhase = snapshot.phase;
        // Plain publishes are the owner's typing being alive: offer a renewal
        // on each one. The round refuses everything but the owner's own live
        // round and spaces the POSTs itself, so this stays a no-op check per
        // keystroke.
        if (snapshot.phase === "plain") {
          deps.touchRound?.(sessionId);
          // The token ended while the menu was already closed (the space
          // that closes a slash token leaves `open` at false): nothing else
          // would ever hand the round its settle, and the layout would stay
          // English until the host's sweep.
          if (!menuOpen && !liveTriggerAt(snapshot.draft)) deps.settleRound?.(sessionId);
        }
      });
      return () => {
        disposed = true;
        unsubscribeMenu();
        unsubscribeInput();
        // The composer is going away, and only its own session can close a
        // round it owns — a stranger's close is refused inside the round — so
        // the unmount speaks for itself. Skipping this would leave a round
        // whose owner is gone (and whose pending settle died with this
        // effect) sitting open until the host's 120s sweep, with the layout
        // still switched. No-op when this session does not own the round or
        // none is open.
        deps.closeRound(sessionId);
      };
    }, [props.sessionId, deps.gate, deps.closeRound, deps.settleRound, deps.inputStoreFor, deps.controllerFor]);
    return null;
  };
}
