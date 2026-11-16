/**
 * The one recovery the dock performs without asking.
 *
 * A host restart keeps the terminal *association* but not the process, and the
 * first view the dock opens afterwards cannot rebuild it: the saved id no longer
 * resolves, and a restored view is forbidden from allocating a replacement. The
 * panel therefore opens on an error the reader did not cause and cannot fix,
 * which is why the dock clears the association and asks for a new process on its
 * own.
 *
 * The restart is bounded. A shell that cannot spawn (bad path, missing binary)
 * fails the same way a dead one does, so a panel that keeps failing must end up
 * showing its reason instead of cycling. The budget lives with the dock, not with
 * one mount, because a successful restart remounts the panel.
 */
import type { TerminalInfo, TerminalViewState } from "./binding.ts";

/** The fields of a view state this decision reads. */
export type TerminalLossInput = Pick<TerminalViewState, "issue" | "phase"> & { readonly info?: TerminalInfo };

/** What one panel's recovery has done so far; one per panel mount. */
export interface TerminalRecovery {
  /**
   * Feed the latest view state.
   * @param state - the host view snapshot.
   * @returns true when this observation should trigger one restart.
   */
  observe(state: TerminalLossInput): boolean;
}

/**
 * Whether this state means "the process behind this panel is gone".
 *
 * Three shapes reach the client for the same fact: the host's own missing-terminal
 * issue, a view-level failure while resuming, and a process the host reports as
 * failed rather than exited. None of them is a reader decision, and all of them
 * are cured by the same call.
 * @param state - the host view snapshot.
 * @returns true when a restart is the right response.
 */
export function isTerminalLost(state: TerminalLossInput): boolean {
  if (state.issue === "missingTerminal") return true;
  if (state.issue !== undefined) return false;
  if (state.phase === "failed") return true;
  return state.info?.state === "failed";
}

/**
 * Create the per-panel recovery.
 * @returns the observer; it holds the "already tried here" bit itself.
 */
export function createTerminalRecovery(): TerminalRecovery {
  let tried = false;
  return {
    observe(state) {
      if (!isTerminalLost(state)) {
        // The panel came back, or settled into a failure that needs the reader.
        tried = false;
        return false;
      }
      if (tried) return false;
      tried = true;
      return true;
    },
  };
}
