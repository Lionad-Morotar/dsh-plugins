/**
 * The one lazy route this package owns.
 *
 * The comparison surface (its two panes, its diff renderer and its stylesheet) is
 * only reachable from the panel's compare mode, so it lives in a package-local
 * chunk fetched the first time the reader switches to it. A reader who never does
 * never downloads it, and the panel's startup bundle carries none of it.
 *
 * The loader's `require.async` is the only way to reach a sibling file: it
 * resolves a relative specifier against this package's own bundle URL and puts
 * the result under `<package>/<file>` in the module table. That `require` is
 * handed to the factory after the module body has run (`boot`), which is why it is
 * captured here instead of imported.
 *
 * The route record is exported so the chunk name is data rather than a string
 * literal scattered across the entry: `scripts/build.mjs` asserts the built entry
 * still names the file it emitted.
 */
import type { ComponentType } from "react";

import type { CompareSurfaceOptions, CompareSurfaceProps } from "./view.tsx";

/** The `require` the ModuleLoader factory receives. */
export interface LoaderRequire {
  (specifier: string): unknown;
  /** Fetch a package-local chunk; the specifier must be `./<file>`. */
  async(specifier: string): Promise<unknown>;
}

/** Everything the chunk exports. */
export interface CompareChunkModule {
  readonly createCompareSurface: (options?: CompareSurfaceOptions) => ComponentType<CompareSurfaceProps>;
}

/** One package-local chunk, named once. */
export interface CompareChunkRoute {
  readonly chunk: string;
  readonly id: string;
}

/**
 * The chunk file name; must match the artifact `scripts/build.mjs` writes.
 *
 * Held as an object rather than a bare string so the built entry keeps the
 * `chunk:"<file>"` pair intact: the minifier hoists a string that is used twice
 * into a constant, and the build's assertion reads that exact pair as evidence
 * that the entry names the file the build emitted.
 */
const CHUNK = { chunk: "client.compare.js" } as const;

/** The package id the loader keys the module table on; must match `package.json#name`. */
const PACKAGE_ID = "dsh-git-explorer";

const ROUTE: CompareChunkRoute = Object.freeze({
  chunk: CHUNK.chunk,
  id: `${PACKAGE_ID}/${CHUNK.chunk}`,
});

let loaderRequire: LoaderRequire | null = null;
let pending: Promise<CompareChunkModule> | null = null;

/**
 * Take the loader require from the factory.
 *
 * Called by the build wrapper right after the module body, which is the only
 * point where the loader's `require` is reachable.
 * @param require - the factory's require, with `async` attached.
 */
export function boot(require: LoaderRequire): void {
  loaderRequire = require;
}

/**
 * The chunk this package fetches, for diagnostics and for the build assertion.
 * @returns the route record.
 */
export function compareChunkRoute(): CompareChunkRoute {
  return ROUTE;
}

/**
 * Resolve the comparison surface chunk.
 *
 * The resolved promise is cached; a rejected one is not, because a chunk that
 * failed once (a load racing the boot hand-over, a transient 404) must be
 * retryable rather than leaving compare mode unreachable for the life of the
 * page. The panel's retry button calls this again.
 * @returns the chunk module.
 */
export function loadCompareChunk(): Promise<CompareChunkModule> {
  if (pending !== null) return pending;
  const active = loaderRequire;
  if (active === null) {
    return Promise.reject(new Error(`${PACKAGE_ID}: the loader require was not handed over`));
  }
  const request = active.async(`./${ROUTE.chunk}`).then(module => {
    const chunk = module as Partial<CompareChunkModule> | null;
    if (chunk === null || typeof chunk.createCompareSurface !== "function") {
      throw new Error(`${PACKAGE_ID}: chunk ${ROUTE.id} is missing createCompareSurface`);
    }
    return chunk as CompareChunkModule;
  });
  pending = request;
  request.catch(() => {
    if (pending === request) pending = null;
  });
  return request;
}
