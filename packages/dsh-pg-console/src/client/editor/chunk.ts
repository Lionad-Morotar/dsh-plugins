/**
 * The editor chunk's entry.
 *
 * CodeMirror and the SQL language load the first time the reader opens the
 * editor tab, never on page boot. The marker is what the build asserts on: a
 * chunk fetched under this name must contain the editor's own attribute, so a
 * rename that leaves the entry pointing at the wrong file fails the build
 * instead of failing at the reader.
 */
export { Editor } from "./Editor.tsx";
export type { EditorProps } from "./Editor.tsx";

// Both constants live in `shared.ts` because the entry half needs them too, and
// a value import from this file would pull CodeMirror back into the boot bundle.
export { EDITOR_CHUNK, EDITOR_CHUNK_MARKER } from "../../shared.ts";
