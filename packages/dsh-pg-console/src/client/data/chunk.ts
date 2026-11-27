/**
 * The data chunk's entry.
 *
 * The grid, the drawer and the six viewers are fetched the first time the
 * reader opens the data tab. The console's tab registers on every conversation
 * boot whether or not anyone opens it, so everything that is only needed
 * *inside* the tab belongs here.
 *
 * The marker is what the build asserts on: a chunk fetched under this name must
 * contain the grid's own attribute, so a rename that leaves the entry pointing
 * at a file that is no longer the data panel fails the build instead of failing
 * at the reader.
 */
export { Data } from "./Data.tsx";
export type { DataProps } from "./Data.tsx";

// Both constants live in `shared.ts` because the entry half needs them too, and
// a value import from this file would pull the panel back into the boot bundle.
export { DATA_CHUNK, DATA_CHUNK_MARKER } from "../../shared.ts";
