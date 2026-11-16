/**
 * The host-seeded DOM package, for the one thing this card needs from it.
 *
 * The terminal card has to live outside the conversation subtree. It is a fixed
 * box, but `position: fixed` is only relative to the viewport while no ancestor
 * establishes a containing block: a view transition or any transform on the
 * conversation wrapper silently re-anchors it, and the card lands one sidebar
 * width to the right, clipped by the window edge. A portal to `body` removes the
 * question instead of compensating for it, and keeps the card from scrolling
 * with the transcript.
 *
 * `react-dom` is seeded by the host rather than bundled, so it is resolved
 * lazily. A host that does not seed it degrades to rendering the card in place:
 * the geometry is then only wrong where an ancestor transforms, never absent.
 */
import type { ReactNode } from "react";

import { platformModule } from "./chunk-loader.ts";

/** Where a floating surface is rendered; the host's own `createPortal`. */
export type PortalHook = (children: ReactNode, container: Element) => ReactNode;

let cached: PortalHook | null | undefined;

/**
 * The host's `createPortal`, resolved once per page.
 * @returns the hook, or undefined when this host ships no DOM package.
 */
export function resolvePortal(): PortalHook | undefined {
  if (cached !== undefined) return cached ?? undefined;
  const reactDom = platformModule<{ createPortal?: unknown }>("react-dom");
  cached = typeof reactDom?.createPortal === "function" ? (reactDom.createPortal as PortalHook) : null;
  return cached ?? undefined;
}
