/**
 * Host half entry. The build script bundles this file into `lib/index.js`;
 * keeping it a pure re-export lets the host implementation live under
 * `src/host/` without the build entry and the module layout drifting.
 */
export * from "./host/index.ts";
