/**
 * The comparison surface's chunk entry.
 *
 * Everything the panel needs from the lazy half is re-exported here, and nothing
 * else is: the chunk's public surface is one factory plus the types the panel and
 * the next slice name. Keeping the surface's own modules out of this list is what
 * makes the build's "no diff renderer in the startup bundle" assertion possible.
 */
export { createCompareSurface } from "./view.tsx";
export type { CompareSurfaceOptions, CompareSurfaceProps, CompareViewStrings } from "./view.tsx";
export type { CompareRuntime } from "./runtime.ts";
export type { CompareTab, CompareViewMemory } from "./view-memory.ts";
export { ensureStyles } from "./styles.ts";
