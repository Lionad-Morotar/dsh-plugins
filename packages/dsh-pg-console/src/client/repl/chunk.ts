/**
 * The REPL chunk's entry.
 *
 * Everything the REPL needs — the panel, the SQLSTATE table, its styles — is
 * fetched the first time the reader opens the REPL tab, not on every page boot.
 * The console's tab registers on every conversation boot whether or not anyone
 * opens it, so anything that is only needed *inside* a tab belongs here.
 *
 * The marker is what the build asserts on: a chunk fetched under this name must
 * contain the panel's own attribute, so a rename that leaves the entry pointing
 * at a file that is no longer the REPL fails the build instead of failing at
 * the reader.
 */
export { Repl } from "./Repl.tsx";
export type { ReplProps } from "./Repl.tsx";

// Both constants live in `shared.ts` because the entry half needs them too, and
// a value import from this file would pull the panel back into the boot bundle.
export { REPL_CHUNK, REPL_CHUNK_MARKER } from "../../shared.ts";
