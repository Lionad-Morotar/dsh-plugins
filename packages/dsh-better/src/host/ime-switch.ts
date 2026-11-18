/**
 * Round-shaped input method control.
 *
 * The page wants to type latin; the browser sandbox has no API for the system
 * input method, so the act belongs to the host half, which is the only side
 * that may spawn a process.
 *
 * The round toggles the *input method's own* Chinese/English mode instead of
 * switching the system input source. Switching the source — `im-select` to
 * ABC and back — looks like the obvious way and is what dsh-jump does, but it
 * breaks the focused text field for the rest of the window's life: macOS
 * detaches the input method from that Chromium input context, and coming back
 * selects the source while composing stays dead — no candidate window, no
 * Chinese, until the user presses Shift or the window is recreated. Measured
 * on this machine with real key codes: after one ABC round trip the editor
 * stops receiving `compositionstart`, while a fresh window composes again.
 *
 * A Shift tap is the toggle every Chinese input method ships (Doubao, Sogou,
 * Apple Pinyin): it flips 中/英 without leaving the source, so nothing is
 * detached. It is also an involution, which is what makes the round safe: one
 * tap at `begin`, one at `end`, and the user's mode is back where it started
 * whatever it was. A machine whose input method binds the toggle to something
 * else simply sees nothing happen — the failure mode is "no English", never a
 * stuck editor.
 *
 * Failure stays quiet by contract — this is a courtesy the composer performs
 * before typing, and surfacing an error would take the input feature down with
 * a preference that was never load-bearing. An `end` that fails keeps the
 * round open so a later `end` or `sweep` retries; `sweep` bounds how long one
 * round may hold the machine, so a page that opened a round and died without
 * closing it still gets its mode back.
 */

/**
 * The event tap that reaches input methods.
 *
 * `CGEventPost(kCGHIDEventTap)` is the only poster the input method reacts to:
 * the AppleScript `key code` path (combined-session state) is silently ignored
 * by Doubao and Sogou, verified by typing pinyin before and after. JXA reaches
 * CoreGraphics through the ObjC bridge, so no helper binary is needed.
 *
 * Key code 56 is the left Shift, posted down, held 60ms, released — a real
 * toggle is a tap, and a zero-length one can be coalesced away.
 */
export const IME_TOGGLE_SCRIPT = `ObjC.import("CoreGraphics");
$.CGEventPost($.kCGHIDEventTap, $.CGEventCreateKeyboardEvent($.NULL, 56, true));
delay(0.06);
$.CGEventPost($.kCGHIDEventTap, $.CGEventCreateKeyboardEvent($.NULL, 56, false));`;

/** Milliseconds before one toggle process is killed and reported as failed. */
export const IME_TOGGLE_TIMEOUT_MS = 1500;

/**
 * How long one round may keep the input method in English. The composer is
 * expected to `end` the round when its menu closes, but a menu that never
 * closes (a crashed page, a dropped request) must not leave the user typing
 * latin into Chinese prose: the wiring sweeps periodically and toggles back
 * anything that has held past this limit.
 */
export const ROUND_LIMIT_MS = 120_000;

/** What one toggle run came back with. */
export interface ImeRunResult {
  readonly ok: boolean;
  readonly stdout: string;
}

/**
 * Runs one command.
 *
 * The runner is a seam rather than a direct `execFile` call: it keeps this
 * module free of `node:child_process` and lets the wiring and the tests
 * decide what "running the command" means. The round folds a throwing runner
 * into `{ok:false}`, so a missing interpreter is just a failed run.
 */
export type ImeRunner = (command: string, args: readonly string[]) => Promise<ImeRunResult>;

/** The round handed to callers. */
export interface InputMethodRound {
  /** Open a round (or refresh the open one) and toggle the method to English. */
  begin(): Promise<boolean>;
  /** Toggle back to the mode the user started in; false means retry later. */
  end(): Promise<boolean>;
  /** Close any round that has held past the limit. */
  sweep(): Promise<void>;
}

/** The interpreter that hosts the toggle script. */
const OSASCRIPT_COMMAND = "osascript";

/**
 * Build the round.
 * @param runner - runs the actual command.
 * @param platform - the host's `process.platform`; anything but `darwin` has
 *   no input-method toggle to address, so every step is a quiet true.
 * @param options - injectable clock and limit for tests; production uses the
 *   wall clock and `ROUND_LIMIT_MS`.
 * @returns a round whose concurrent calls share one in-flight chain.
 */
export function createInputMethodRound(
  runner: ImeRunner,
  platform: string,
  options: { now?: () => number; limitMs?: number } = {},
): InputMethodRound {
  const now = options.now ?? Date.now;
  const limitMs = options.limitMs ?? ROUND_LIMIT_MS;
  const darwin = platform === "darwin";

  // Whether the method is in its English half right now. There is nothing to
  // remember beyond this: the toggle is its own inverse, so closing the round
  // is the same act as opening it.
  let open = false;
  let openedAt = 0;

  // Every operation rides one in-flight chain, so rapid menu open/close never
  // stacks shifts against an input method that handles them serially anyway.
  // A task failing must not sever the chain, or every later call would
  // deadlock behind a rejected promise forever.
  let chain: Promise<unknown> = Promise.resolve();
  const enqueue = <T>(task: () => Promise<T>): Promise<T> => {
    const next = chain.then(task, task);
    chain = next.catch(() => undefined);
    return next;
  };

  const toggle = async (): Promise<boolean> => {
    try {
      return (await runner(OSASCRIPT_COMMAND, ["-l", "JavaScript", "-e", IME_TOGGLE_SCRIPT])).ok;
    } catch {
      return false;
    }
  };

  const beginNow = async (): Promise<boolean> => {
    if (!darwin) return true;
    if (open) {
      // The round is already running and the method is already English, so
      // the only thing a second open can add is more time on the clock.
      // Toggling again here would hand the user Chinese back mid-command.
      openedAt = now();
      return true;
    }
    const flipped = await toggle();
    if (flipped) {
      open = true;
      openedAt = now();
    }
    // Left closed on failure: a round that never opened can be retried.
    return flipped;
  };

  const endNow = async (): Promise<boolean> => {
    if (!darwin) return true;
    if (!open) return true;
    const flipped = await toggle();
    // Keeping the round open on failure is what makes the next end (or
    // sweep) a retry instead of a mode quietly left in English.
    if (flipped) open = false;
    return flipped;
  };

  const sweepNow = async (): Promise<void> => {
    // A round only counts as stale once it has actually held the method past
    // the limit; younger rounds belong to a menu that is still open.
    if (open && now() - openedAt >= limitMs) await endNow();
  };

  return {
    begin(): Promise<boolean> {
      return enqueue(beginNow);
    },
    end(): Promise<boolean> {
      return enqueue(endNow);
    },
    sweep(): Promise<void> {
      return enqueue(sweepNow);
    },
  };
}
