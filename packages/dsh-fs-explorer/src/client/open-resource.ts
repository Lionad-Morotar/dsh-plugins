/**
 * The seam that keeps one file open from becoming two surfaces.
 *
 * Every native open — a chat file link, a tool row's `file:line`, an `@`
 * reference, a present card — calls `sidebarRight.openResource`. The host's own
 * answer is a right-sidebar tab, and the address bridge only forwards that tab's
 * address to the workbench afterwards, which is why one click could flash a
 * preview panel open and then open the file panel too.
 *
 * Claiming the call instead of the tab removes the first half: for a file this
 * view renders, the address goes straight to the workbench and the host is never
 * asked, so no panel opens and no preview is built to be thrown away. Everything
 * else — another session's address, a format the host previews better, a host
 * that has no workbench seam — falls through to the host exactly as before.
 *
 * The wrapper is a property swap on a host service, so it records what it
 * replaced and puts that back only when its own function is still the one in
 * place: a later re-apply may have installed a newer seam, and restoring over it
 * would resurrect a dead wrapper.
 */
import type { BridgeWorkbenchFace } from "./bridge.ts";

/** The host navigation service, as far as this seam touches it. */
export interface OpenResourceFace {
  openResource?: (address: string) => void;
}

/** What the seam needs from the workbench to deliver one focus. */
export type OpenResourceWorkbench = Pick<BridgeWorkbenchFace, "currentSessionId" | "openViewOrSwitch">
  & Partial<Pick<BridgeWorkbenchFace, "openView" | "viewFocus">>;

import { VIEW_ID } from "../shared.ts";

const VIEW = VIEW_ID;

/**
 * Ask the workbench to show one file.
 *
 * Mirrors the bridge's own delivery order: queue first so an unmounted view still
 * receives the focus, then switch, then drop the queued copy whether or not the
 * switch delivered it.
 * @param workbench - the workbench service.
 * @param focus - the focus string this view consumes.
 * @returns whether the view took it.
 */
function deliver(workbench: OpenResourceWorkbench, focus: string): boolean {
  const queue = workbench.viewFocus;
  queue?.request?.(VIEW, focus);
  try {
    if (typeof workbench.openViewOrSwitch === "function") {
      const result = workbench.openViewOrSwitch(VIEW, focus);
      if (!result.opened || result.focused) queue?.take?.(VIEW);
      return result.opened;
    }
    if (typeof workbench.openView === "function" && workbench.openView(VIEW, focus)) {
      queue?.take?.(VIEW);
      return true;
    }
    queue?.take?.(VIEW);
    return false;
  } catch {
    return false;
  }
}

/**
 * Install the seam on one host navigation service.
 * @param right - the host's sidebar controller.
 * @param workbench - the workbench service.
 * @returns a disposer that restores the host's own method when it is still ours.
 */
export function registerOpenResourceSeam(
  right: OpenResourceFace,
  workbench: OpenResourceWorkbench,
  claim: (address: string) => string | undefined,
): () => void {
  const original = right.openResource;
  if (typeof original !== "function") return () => {};

  const seam = (address: string): void => {
    const focus = typeof address === "string" ? claim(address) : undefined;
    if (focus !== undefined && deliver(workbench, focus)) return;
    original.call(right, address);
  };

  try {
    right.openResource = seam;
  } catch {
    return () => {};
  }

  return () => {
    if (right.openResource === seam) right.openResource = original;
  };
}
