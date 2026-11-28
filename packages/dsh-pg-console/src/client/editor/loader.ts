/**
 * The entry-half handle on the query editor chunk.
 *
 * CodeMirror and the SQL language are the largest thing this package ships;
 * they are fetched on the first click that opens the editor, not on every page
 * boot. The capture, cache and retry rules are the shared ones in `../lazy.ts`;
 * this module names the artifact and checks the fetch really produced the
 * editor panel.
 *
 * Type-only against the panel, so nothing here reaches the boot bundle.
 */
import type { ComponentType } from "react";

import { EDITOR_CHUNK, EDITOR_CHUNK_MARKER } from "../../shared.ts";
import { loadChunk } from "../lazy.ts";
import type { EditorProps } from "./Editor.tsx";

/** What the chunk must hand back. */
export interface EditorChunkModule {
  readonly Editor: ComponentType<EditorProps>;
}

/**
 * Fetch the editor chunk, once.
 * @returns the chunk module.
 */
export function loadEditorChunk(): Promise<EditorChunkModule> {
  return loadChunk(
    EDITOR_CHUNK,
    (module): module is EditorChunkModule => typeof (module as { Editor?: unknown } | null)?.Editor === "function",
    `chunk ${EDITOR_CHUNK} does not export the editor panel`,
  );
}

/** The marker the chunk must carry; re-exported so tests can assert on it. */
export { EDITOR_CHUNK, EDITOR_CHUNK_MARKER };
