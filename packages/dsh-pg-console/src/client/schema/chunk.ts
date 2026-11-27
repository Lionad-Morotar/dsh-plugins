/**
 * The schema graph chunk's entry.
 *
 * The build bundles this file into `lib/client.schema.js`; the loader fetches
 * that artifact and keys on the named `Graph` export. A default export would be
 * unwrapped by the ModuleLoader factory (`exports.default ?? exports`) and the
 * loader's shape check would then hold the component instead of the module —
 * so this file deliberately exports names only.
 */
export { Graph } from "./Graph.tsx";
