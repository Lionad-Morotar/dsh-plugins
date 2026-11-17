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
 * round owns the reverse promise: whichever gesture ends the typing (Escape,
 * leaving the composer, hiding the page, sending the message) restores the
 * layout exactly once, regardless of the settings switch — a round already
 * open must be given back even if the user turned the feature off mid-round.
 */
import { useEffect, type ComponentType } from "react";

/** The host route the notification posts to; same-origin, no port guessing. */
export const IME_ROUTE = "/better/api/ime";

/** Window (milliseconds) after one pass during which every signal is dropped. */
export const SWITCH_THROTTLE_MS = 400;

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
   * Offer one signal.
   * @returns true when this signal was actually granted — i.e. `notify` ran.
   */
  consider(signal: SwitchSignal): boolean;
}

/**
 * Build the gate.
 *
 * Three layers, cheapest first: a switched-off setting drops the signal before
 * any bookkeeping, a token already granted never passes again, and a pass
 * opens a window during which every signal is dropped — dropped, not queued,
 * because a notification for a menu that has since moved on describes a
 * keystroke the user no longer means. The gate's `notify` is expected to open
 * a round (`round.begin()`), never to post directly: the round, not the gate,
 * keeps the begin/end ledger balanced.
 * @param deps - the notify action, the persisted switch, an injectable clock,
 *   and the window length.
 * @returns the gate.
 */
export function createSwitchGate(deps: {
  notify: () => void;
  /** Read the persisted switch; false drops the signal before any bookkeeping. */
  enabled?: () => boolean;
  now?: () => number;
  throttleMs?: number;
}): SwitchGate {
  const now = deps.now ?? Date.now;
  const throttleMs = deps.throttleMs ?? SWITCH_THROTTLE_MS;
  let grantedToken: string | undefined;
  let grantedAt = -Infinity;
  return {
    consider(signal) {
      // Checked before the token identity on purpose: a disabled switch must
      // consume neither the token nor the throttle window, so turning it back
      // on admits the very next open instead of silently eating it.
      if (deps.enabled?.() === false) return false;
      const token = JSON.stringify([signal.draftRev, signal.start, signal.trigger]);
      if (token === grantedToken) return false;
      const at = now();
      if (at - grantedAt < throttleMs) return false;
      grantedToken = token;
      grantedAt = at;
      deps.notify();
      return true;
    },
  };
}

/** The narrow window face the round's unload restore point listens on. */
export interface ImeRoundWindowLike {
  addEventListener(type: string, listener: () => void, options?: boolean): void;
  removeEventListener(type: string, listener: () => void, options?: boolean): void;
}

/** What the round needs: the notify action and the two DOM roots. */
export interface ImeRoundDeps {
  /** Posts one phase; expected to be `notifyInputSource` in production. */
  notify(phase: ImePhase): void;
  /** The document the keystroke, focus and visibility points listen on. */
  doc?: Document;
  /** The window the unload point listens on. */
  win?: ImeRoundWindowLike;
}

/** The round: open/close with one `end` owed per `begin`. */
export interface ImeRound {
  /**
   * Attach the four restore points.
   * @returns the full uninstaller; every listener it added goes with it.
   */
  attach(): () => void;
  /** Whether a round is currently open. */
  isOpen(): boolean;
  /** Open a round; silent when one is already open. */
  begin(): void;
  /** Close the open round; silent when none is. */
  close(): void;
}

/**
 * Build the round.
 *
 * The round owns one boolean and a single `close`, and every restore point
 * funnels through it: that funnel is the dedup. The gestures overlap by
 * design — Escape often fires next to a focus change, hiding the page can
 * coincide with an unload — and each one carries the same meaning ("the
 * typing is over"), so the first to arrive restores and the rest find the
 * ledger already balanced. `begin` mirrors the guard because the menu
 * republishes one open several times; the host's `begin` is idempotent, but
 * the page has no reason to spend a request restating what is already true.
 * @param deps - the notify action plus the document and window to listen on;
 *   both optional because the entry mounts in a browser or not at all.
 * @returns the round.
 */
export function createImeRound(deps: ImeRoundDeps): ImeRound {
  let open = false;
  const begin = (): void => {
    if (open) return;
    open = true;
    deps.notify("begin");
  };
  // Flip the flag before posting: re-entrancy during the notify (a focus
  // event fired from inside a listener) then reads a closed round and stays
  // silent instead of queuing a second end.
  const close = (): void => {
    if (!open) return;
    open = false;
    deps.notify("end");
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
  return { attach, isOpen: () => open, begin, close };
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
   * Close the plugin-level round. Supplied rather than imported because the
   * round is one object per plugin application and the watcher is one per
   * session; every close lands in the same idempotent funnel.
   */
  readonly closeRound: () => void;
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
 * revision and phase that produced it. The input store gets its own
 * subscription for closes: the send window ends as a phase transition there,
 * and the menu-close-with-empty-draft case reads the draft at the moment the
 * menu reports closed.
 * @param deps - the gate, the round close, and the two session resolvers.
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
      const unsubscribeMenu = controller.menu.subscribe(() => {
        if (disposed) return;
        const snapshot = controller.menu.getSnapshot();
        if (!snapshot.open) {
          fedToken = undefined;
          return;
        }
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
        deps.gate.consider({ draftRev, start: hit.span.start, trigger: hit.trigger });
      });
      // The send window: the phase transition announces it, and the close
      // rides the same funnel every other restore point uses.
      let previousPhase = input.getSnapshot().phase;
      // The abandoned trigger: a menu that closes over an emptied draft means
      // the user deleted the token and went on in their own layout — neither
      // Escape nor a focus loss will ever fire for that. A non-empty draft is
      // a picked trigger still being typed (a skill name awaiting its
      // parameters), and its round lives on until that send or gesture ends.
      // The two publish orders both occur — the draft clear can land before
      // or after the menu close — so the check straddles both stores: the
      // close is taken at once when the draft is already empty, otherwise the
      // armed flag waits for the input publish that empties it. Trim, not
      // length: the truth this tests is "is there a command left", and a lone
      // space is no command.
      let menuWasOpen = controller.menu.getSnapshot().open;
      let armedForEmptyDraft = false;
      const unsubscribeAbandoned = controller.menu.subscribe(() => {
        if (disposed) return;
        const open = controller.menu.getSnapshot().open;
        if (open) {
          menuWasOpen = true;
          armedForEmptyDraft = false;
        } else if (menuWasOpen) {
          menuWasOpen = false;
          if (input.getSnapshot().draft.trim() === "") deps.closeRound();
          else armedForEmptyDraft = true;
        }
      });
      const unsubscribeInput = input.subscribe(() => {
        if (disposed) return;
        const snapshot = input.getSnapshot();
        if (shouldCloseOnPhase(previousPhase, snapshot.phase)) deps.closeRound();
        previousPhase = snapshot.phase;
        // The half-closed case: the menu already went down over a draft that
        // still held the picked trigger, and this publish is the one that
        // finally empties it.
        if (armedForEmptyDraft && snapshot.draft.trim() === "") {
          armedForEmptyDraft = false;
          deps.closeRound();
        }
      });
      return () => {
        disposed = true;
        unsubscribeMenu();
        unsubscribeInput();
        unsubscribeAbandoned();
      };
    }, [props.sessionId, deps.gate, deps.closeRound, deps.inputStoreFor, deps.controllerFor]);
    return null;
  };
}
