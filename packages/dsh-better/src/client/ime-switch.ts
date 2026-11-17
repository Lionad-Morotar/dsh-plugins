/**
 * The client half of the system input-source switch.
 *
 * The page cannot change the system-wide input method: the browser sandbox has
 * no such API, and the only process escape hatch belongs to the host half,
 * which serves `POST /better/api/ime` for exactly this courtesy. The page's
 * part is therefore one fire-and-forget POST when a trigger menu genuinely
 * opens — no reply is read, no failure surfaces, and a host without the route
 * simply costs one swallowed error.
 *
 * What keeps the requests sparse is the gate. Typing bursts open and close the
 * trigger menu many times in a row (every `/`, every dismissal, every retyped
 * token), and each false→true transition would otherwise spawn a host process;
 * the gate grants one request per distinct token and drops everything inside a
 * short window, so fast retype sequences cannot machine-gun the host.
 */
import { useEffect, type ComponentType } from "react";

/** The host route the notification posts to; same-origin, no port guessing. */
export const IME_ROUTE = "/better/api/ime";

/** Window (milliseconds) after one pass during which every signal is dropped. */
export const SWITCH_THROTTLE_MS = 400;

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
 * Send the switch request, or pretend nothing happened.
 *
 * Every failure mode — a synchronous throw from a broken implementation, a
 * rejected promise, a non-2xx answer — is flattened to silence. The switch is
 * a convenience the composer performs before typing, and surfacing its errors
 * would take the whole input feature down with a preference that was never
 * load-bearing.
 * @param fetchImpl - the fetch to use; defaults to the browser's own.
 */
export function notifySwitch(fetchImpl?: SwitchFetch): void {
  const send =
    fetchImpl ?? ((globalThis as { fetch?: SwitchFetch }).fetch?.bind(globalThis) as SwitchFetch | undefined);
  if (send === undefined) return;
  const body = JSON.stringify({ op: "switch" });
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

/** The throttled one-shot gate the watcher consults. */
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
 * keystroke the user no longer means.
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

/**
 * Whether one read of the composer means "the menu just opened".
 *
 * `snapshot` merges two reads the watcher makes together in one microtask: the
 * trigger menu's `open` flag and the composer's published phase. Already-open
 * is not an opening (the watcher remembers the previous open value), and a
 * non-plain phase is a submission window during which no menu the host opens
 * describes typing intent.
 * @param prevOpen - the open value seen before this read.
 * @param snapshot - the merged menu/composer read.
 * @returns true only on a false→true transition while the composer is plain.
 */
export function menuOpened(prevOpen: boolean, snapshot: { readonly open: boolean; readonly phase: string }): boolean {
  return !prevOpen && snapshot.open && snapshot.phase === "plain";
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
 * type declares only `open`; the running host carries the active hit on every
 * open snapshot, and the watcher treats its absence as "nothing to say".
 */
export interface ImeMenuSnapshot {
  readonly open: boolean;
  readonly hit?: { readonly trigger: string; readonly span: { readonly start: number } } | null;
}

/** The controller surface this watcher needs. */
export interface ImeTriggerControllerLike {
  readonly menu: { getSnapshot(): ImeMenuSnapshot };
}

/** What the watcher needs from the wiring. */
export interface ImeSwitchWatcherDeps {
  /** The shared gate; one per plugin, so the window spans sessions. */
  readonly gate: SwitchGate;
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
 * The subscription runs once per session rather than through
 * `useSyncExternalStore`: the watcher makes no rendering decision, and wiring
 * the input store into React would re-render the composer's overlay on every
 * keystroke for a notification that fires a few times a day.
 *
 * The menu read is deferred to a microtask because the host sets `menu.open`
 * inside `track()`, which runs in the same task *after* the draft publish this
 * subscription sees — reading immediately would see the previous frame's
 * `false` and miss the transition entirely.
 * @param deps - the gate and the two session resolvers.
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
      // Seed with the state as it stands: a mount onto an already-open menu is
      // not an opening, only a later false→true is.
      let prevOpen = controller.menu.getSnapshot().open;
      let disposed = false;
      const unsubscribe = input.subscribe(() => {
        if (input.getSnapshot().phase !== "plain") return;
        queueMicrotask(() => {
          if (disposed) return;
          const latest = deps.controllerFor(sessionId);
          if (latest === undefined) return;
          const snapshot = latest.menu.getSnapshot();
          const state = input.getSnapshot();
          const opening = menuOpened(prevOpen, { open: snapshot.open, phase: state.phase });
          prevOpen = snapshot.open;
          if (!opening) return;
          const hit = snapshot.hit;
          if (hit === undefined || hit === null) return;
          deps.gate.consider({
            draftRev: state.draftRev,
            start: hit.span.start,
            trigger: hit.trigger,
          });
        });
      });
      return () => {
        disposed = true;
        unsubscribe();
      };
    }, [props.sessionId, deps.gate, deps.inputStoreFor, deps.controllerFor]);
    return null;
  };
}
