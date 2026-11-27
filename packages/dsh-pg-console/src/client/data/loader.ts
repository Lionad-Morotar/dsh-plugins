/**
 * The entry-half handle on the data chunk.
 *
 * The capture, the cache and the retry rules live in `../lazy.ts` and are
 * shared with the REPL and editor chunks; this module only names the artifact
 * and checks that the fetched module really is the data panel.
 *
 * This module is type-only against the panel (`import type`), so nothing it
 * references ends up in the boot bundle.
 */
import type { ComponentType } from "react";

import { DATA_CHUNK, DATA_CHUNK_MARKER } from "../../shared.ts";
import { loadChunk } from "../lazy.ts";
import type { DataProps } from "./Data.tsx";

/** What the chunk must hand back. */
export interface DataChunkModule {
  readonly Data: ComponentType<DataProps>;
}

/**
 * Fetch the data chunk, once.
 * @returns the chunk module.
 */
export function loadDataChunk(): Promise<DataChunkModule> {
  return loadChunk(
    DATA_CHUNK,
    (module): module is DataChunkModule => typeof (module as { Data?: unknown } | null)?.Data === "function",
    `chunk ${DATA_CHUNK} does not export the data panel`,
  );
}

/** The marker the chunk must carry; re-exported so tests can assert on it. */
export { DATA_CHUNK, DATA_CHUNK_MARKER };
