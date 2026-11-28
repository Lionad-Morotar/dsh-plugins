/**
 * The entry-half handle on the schema graph chunk.
 *
 * The capture, the cache and the retry rules live in `../lazy.ts` and are
 * shared with the other panels; this module only names the artifact and checks
 * that the fetched module really exposes the graph.
 *
 * This module is type-only against the panel (`import type`), so nothing it
 * references — and in particular no part of webcola — ends up in the boot
 * bundle.
 */
import type { ComponentType } from "react";

import { SCHEMA_CHUNK, SCHEMA_CHUNK_MARKER } from "../../shared.ts";
import { loadChunk } from "../lazy.ts";
import type { GraphProps } from "./Graph.tsx";

/** What the chunk must hand back. */
export interface SchemaChunkModule {
  readonly Graph: ComponentType<GraphProps>;
}

/**
 * Fetch the schema graph chunk, once.
 * @returns the chunk module.
 */
export function loadSchemaChunk(): Promise<SchemaChunkModule> {
  return loadChunk(
    SCHEMA_CHUNK,
    (module): module is SchemaChunkModule => typeof (module as { Graph?: unknown } | null)?.Graph === "function",
    `chunk ${SCHEMA_CHUNK} does not export the schema graph`,
  );
}

/** The marker the chunk must carry; re-exported so tests can assert on it. */
export { SCHEMA_CHUNK, SCHEMA_CHUNK_MARKER };
