/**
 * The entry-half handle on the REPL chunk.
 *
 * The capture, the cache and the retry rules live in `../lazy.ts` and are
 * shared with the editor chunk; this module only names the artifact and checks
 * that the fetched module really is the REPL panel.
 *
 * This module is type-only against the panel (`import type`), so nothing it
 * references ends up in the boot bundle.
 */
import type { ComponentType } from "react";

import { REPL_CHUNK, REPL_CHUNK_MARKER } from "../../shared.ts";
import { bootLoader, hasLoader, loadChunk, resetLoader, type LoaderRequire } from "../lazy.ts";
import type { ReplProps } from "./Repl.tsx";

/** What the chunk must hand back. */
export interface ReplChunkModule {
  readonly Repl: ComponentType<ReplProps>;
}

/**
 * Capture the loader's `require`.
 *
 * Kept as this module's own name because the entry half's boot hand-over calls
 * it before any panel is in play.
 * @param require - the loader's require.
 */
export function boot(require: LoaderRequire): void {
  bootLoader(require);
}

/**
 * Fetch the REPL chunk, once.
 * @returns the chunk module.
 */
export function loadReplChunk(): Promise<ReplChunkModule> {
  return loadChunk(
    REPL_CHUNK,
    (module): module is ReplChunkModule => typeof (module as { Repl?: unknown } | null)?.Repl === "function",
    `chunk ${REPL_CHUNK} does not export the REPL panel`,
  );
}

/** Test seam: forget the captured require and any in-flight request. */
export function resetReplLoader(): void {
  resetLoader();
}

/** Whether a loader hand-over has happened (the preview page has none). */
export { hasLoader };

/** The marker the chunk must carry; re-exported so tests can assert on it. */
export { REPL_CHUNK, REPL_CHUNK_MARKER };
