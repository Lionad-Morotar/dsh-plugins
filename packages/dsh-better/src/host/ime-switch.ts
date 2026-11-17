/**
 * Round-shaped input source control.
 *
 * The page wants to type latin; the browser sandbox has no API for the
 * system-wide input method, so the act belongs to the host half, which is the
 * only side that may spawn a process. The earlier one-way switch changed the
 * machine and never changed it back; this module instead models a *round*:
 * `begin` reads and remembers whatever source the user was on, then selects a
 * latin layout, and `end` puts the remembered source back. The composer opens
 * a round when its menu opens and closes it when the menu closes, so the
 * user's own input method survives the encounter.
 *
 * Failure stays quiet by contract — the switch is a courtesy the composer
 * performs before typing, and surfacing an error here would take the whole
 * input feature down with a preference that was never load-bearing. An `end`
 * that fails keeps the saved source, so a later `end` or `sweep` can retry;
 * `sweep` bounds how long one round may hold the machine, so a page that
 * opened a round and died without closing it still gets the layout back.
 */

/** The macOS input source id for the plain ABC latin layout. */
export const LATIN_SOURCE = "com.apple.keylayout.ABC";

/**
 * Candidate latin layout ids, tried in order. Which English layout a machine
 * has enabled is not knowable from here: ABC ships with macOS but ships
 * disabled by default on several installs, where the plain US layout is the
 * one `im-select` can actually select. The first candidate the runner
 * reports as applied wins.
 */
export const LATIN_SOURCES: readonly string[] = Object.freeze([
  LATIN_SOURCE,
  "com.apple.keylayout.US",
]);

/** Milliseconds before one switch process is killed and reported as failed. */
export const IME_SWITCH_TIMEOUT_MS = 1500;

/**
 * How long one round may keep the machine on a latin layout. The composer is
 * expected to `end` the round when its menu closes, but a menu that never
 * closes (a crashed page, a dropped request) must not hold the user's input
 * method hostage: the wiring sweeps periodically and restores anything that
 * has held past this limit.
 */
export const ROUND_LIMIT_MS = 120_000;

/** What one `im-select` run came back with. */
export interface ImeRunResult {
  readonly ok: boolean;
  readonly stdout: string;
}

/**
 * Runs one `im-select` command.
 *
 * The runner is a seam rather than a direct `execFile` call: it keeps this
 * module free of `node:child_process` and lets the wiring and the tests
 * decide what "running the command" means. The round folds a throwing runner
 * into `{ok:false}`, so a missing binary is just a failed command.
 */
export type ImeRunner = (command: string, args: readonly string[]) => Promise<ImeRunResult>;

/** The round handed to callers. */
export interface InputSourceRound {
  /** Open a round (or refresh the open one) and land on a latin layout. */
  begin(): Promise<boolean>;
  /** Restore the source saved at `begin`; false means retry later. */
  end(): Promise<boolean>;
  /** Close any round that has held past the limit. */
  sweep(): Promise<void>;
}

/** The binary that reports and selects input sources on macOS. */
const IM_SELECT_COMMAND = "im-select";

/**
 * Build the round.
 * @param runner - runs the actual command.
 * @param platform - the host's `process.platform`; anything but `darwin` has
 *   no input-source model to address, so every step is a quiet true.
 * @param options - injectable clock and limit for tests; production uses the
 *   wall clock and `ROUND_LIMIT_MS`.
 * @returns a round whose concurrent calls share one in-flight chain.
 */
export function createInputSourceRound(
  runner: ImeRunner,
  platform: string,
  options: { now?: () => number; limitMs?: number } = {},
): InputSourceRound {
  const now = options.now ?? Date.now;
  const limitMs = options.limitMs ?? ROUND_LIMIT_MS;
  const darwin = platform === "darwin";

  // One round at a time; `undefined` means nothing to restore.
  let saved: string | undefined;
  let openedAt = 0;

  // Every operation rides one in-flight chain, so rapid menu open/close never
  // stacks im-select processes against a system input source that can only
  // change serially anyway. A task failing must not sever the chain, or every
  // later call would deadlock behind a rejected promise forever.
  let chain: Promise<unknown> = Promise.resolve();
  const enqueue = <T>(task: () => Promise<T>): Promise<T> => {
    const next = chain.then(task, task);
    chain = next.catch(() => undefined);
    return next;
  };

  const run = async (args: readonly string[]): Promise<ImeRunResult> => {
    try {
      return await runner(IM_SELECT_COMMAND, args);
    } catch {
      return { ok: false, stdout: "" };
    }
  };

  const beginNow = async (): Promise<boolean> => {
    if (!darwin) return true;
    if (saved !== undefined) {
      // The round is already open and the user is already on latin, so the
      // only thing a second open can add is more time on the clock.
      openedAt = now();
      return true;
    }
    const current = await run([]);
    const source = current.ok ? current.stdout.trim() : "";
    // An unreadable current source means there is nothing worth restoring:
    // recording a blank would later `im-select ""` the user onto nothing.
    if (source === "") return false;
    for (const candidate of LATIN_SOURCES) {
      if ((await run([candidate])).ok) {
        saved = source;
        openedAt = now();
        return true;
      }
    }
    // Left unset on purpose: a round that never opened can be retried.
    return false;
  };

  const endNow = async (): Promise<boolean> => {
    if (!darwin) return true;
    if (saved === undefined) return true;
    const restored = (await run([saved])).ok;
    if (restored) saved = undefined;
    // Keeping `saved` on failure is what makes the next end (or sweep) a
    // retry instead of a round quietly forgotten with the machine stuck.
    return restored;
  };

  const sweepNow = async (): Promise<void> => {
    // A round only counts as stale once it has actually held the machine past
    // the limit; younger rounds belong to a menu that is still open.
    if (saved !== undefined && now() - openedAt >= limitMs) await endNow();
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
