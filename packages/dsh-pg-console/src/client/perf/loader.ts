/**
 * The entry-half handle on the performance chunk.
 *
 * The capture, cache and retry rules live in `../lazy.ts`; this module names the
 * artifact and checks that the fetched module really is the panel. It is
 * type-only against the panel, so nothing here reaches the boot bundle.
 */
import type { ComponentType } from "react";

import { PERF_CHUNK } from "../../shared.ts";
import { loadChunk } from "../lazy.ts";
import type { PerfProps } from "./Perf.tsx";

/** What the chunk must hand back. */
export interface PerfChunkModule {
  readonly Perf: ComponentType<PerfProps>;
}

/**
 * Fetch the performance chunk, once.
 * @returns the chunk module.
 */
export function loadPerfChunk(): Promise<PerfChunkModule> {
  return loadChunk(
    PERF_CHUNK,
    (module): module is PerfChunkModule => typeof (module as { Perf?: unknown } | null)?.Perf === "function",
    `chunk ${PERF_CHUNK} does not export the performance panel`,
  );
}

/** The chunk's name; re-exported so the entry can name one constant. */
export { PERF_CHUNK };
