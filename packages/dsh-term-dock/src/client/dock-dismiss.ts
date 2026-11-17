/**
 * The one way to hide the dock, whichever core is mounted.
 *
 * Two surfaces hide the dock: a press outside the card and Escape. They used to
 * take different routes — Escape fell back through the compat pair when the core
 * had no observable store, the press simply found no writer and did nothing —
 * so a host whose `dockVisibility` is not the subscribeable store kept the card
 * on screen through every outside click while Escape still appeared to work
 * (it returned to chat instead). One implementation removes that asymmetry.
 *
 * The order is deliberate: the store is the only writer that keeps every other
 * mounted dock in step; the compat setter is the same value through the older
 * contract; returning to chat is the reader's own gesture and the last resort,
 * because it changes which view is on screen rather than only the dock.
 */

/** The store face, narrowed to what hiding needs. */
export interface DockVisibilityWriter {
  readonly set?: (visible: boolean) => void;
}

/** The workbench members hiding may fall back through, all optional. */
export interface DockDismissHost {
  /** The core's older write pair; present on every contract version. */
  setDockVisible?(visible: boolean): boolean;
  /** The session on screen, for the return-to-chat fallback. */
  currentSessionId(): string | undefined;
  /** Return one session to the resident chat view. */
  showChat(sessionId: string): boolean;
}

/** What one dock mount dismisses with. */
export interface DockDismissal {
  /**
   * Hide the dock.
   * @returns true when something took the gesture; false when the host offers
   * no way to hide it, so the caller can leave the event alone.
   */
  hide(): boolean;
}

/**
 * Build the dismissal for one mount.
 * @param visibility - the switch this dock follows.
 * @param host - the core seams, resolved on use.
 * @returns the dismissal handle.
 */
export function createDockDismissal(visibility: DockVisibilityWriter, host: DockDismissHost): DockDismissal {
  return {
    hide() {
      if (typeof visibility.set === "function") {
        visibility.set(false);
        return true;
      }
      if (host.setDockVisible?.(false) === true) return true;
      const current = host.currentSessionId();
      if (current === undefined || current === "") return false;
      return host.showChat(current) === true;
    },
  };
}
