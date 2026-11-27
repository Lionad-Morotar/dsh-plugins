/**
 * The performance chunk's entry.
 *
 * The statistics table and the plan treemap only exist when the reader opens
 * the panel, so they ride a lazy chunk like the REPL and the editor. Only named
 * exports: the ModuleLoader unwraps a `default` export, and the loader-side
 * shape check would then be validating the wrong object.
 */
export { Perf } from "./Perf.tsx";
export type { PerfProps } from "./Perf.tsx";

// Both constants live in `shared.ts` because the entry half needs them too, and
// a value import from this file would pull the panel back into the boot bundle.
export { PERF_CHUNK, PERF_CHUNK_MARKER } from "../../shared.ts";
