/**
 * Switch the system input source to a latin layout.
 *
 * A page cannot change the system-wide input method: the browser sandbox has no
 * API for it, so the act belongs to the host half, which is the only side that
 * may spawn a process. Failure must stay silent by contract — the switch is a
 * courtesy the composer performs before typing, and surfacing an error here
 * would take the whole input feature down with a preference that was never
 * load-bearing.
 */

/** The macOS input source id for the plain ABC latin layout. */
export const LATIN_SOURCE = "com.apple.keylayout.ABC";

/**
 * Candidate latin layout ids, tried in order. Which English layout a machine
 * has enabled is not knowable from here: ABC ships with macOS but ships
 * disabled by default on several installs, where the plain US layout is the
 * one `im-select` can actually select. The first candidate the executor
 * reports as applied wins.
 */
export const LATIN_SOURCES: readonly string[] = Object.freeze([
  LATIN_SOURCE,
  "com.apple.keylayout.US",
]);

/** Milliseconds before the switch process is killed and reported as failed. */
export const IME_SWITCH_TIMEOUT_MS = 1500;

/**
 * Runs one switch command; resolves whether the process exited cleanly.
 *
 * The executor is a seam rather than a direct `execFile` call: it keeps this
 * module free of `node:child_process` and lets the wiring and the tests decide
 * what "running the command" means.
 */
export type ImeExecutor = (command: string, args: readonly string[]) => Promise<boolean>;

/** The switch handed to callers. */
export interface InputSourceSwitch {
  switch(): Promise<boolean>;
}

/** The binary that reports and selects input sources on macOS. */
const IM_SELECT_COMMAND = "im-select";

/**
 * Build the switch.
 * @param exec - runs the actual command.
 * @param platform - the host's `process.platform`; anything but `darwin` is a
 *   flat false, because there is no input-source model to address there.
 * @returns a switch whose concurrent calls share one in-flight attempt.
 */
export function createInputSourceSwitch(exec: ImeExecutor, platform: string): InputSourceSwitch {
  let inFlight: Promise<boolean> | undefined;
  return {
    switch(): Promise<boolean> {
      if (platform !== "darwin") return Promise.resolve(false);
      // Composer focus events can arrive in bursts; one attempt per instant is
      // both cheaper and race-free against the system input source. A whole
      // candidate chain counts as that one attempt.
      if (inFlight !== undefined) return inFlight;
      inFlight = (async () => {
        for (const source of LATIN_SOURCES) {
          if (await exec(IM_SELECT_COMMAND, [source]).catch(() => false)) return true;
        }
        return false;
      })().finally(() => {
        inFlight = undefined;
      });
      return inFlight;
    },
  };
}
