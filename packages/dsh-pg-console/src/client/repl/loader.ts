/**
 * The entry-half handle on the REPL chunk.
 *
 * The host's ModuleLoader hands the factory a `require` whose `async` fetches a
 * sibling file of this package and keys it as `<package>/<file>`. That `require`
 * only reaches the module *after* its body has run, which is why it is captured
 * here (`boot`) instead of imported: the entry cannot import a value the loader
 * has not created yet.
 *
 * A rejected fetch is deliberately not cached. A chunk request that lost a race
 * with the hand-over, or hit a transient 404, must be retryable; caching the
 * failure would leave the REPL tab broken for the life of the page.
 *
 * This module is type-only against the panel (`import type`), so nothing it
 * references ends up in the boot bundle.
 */
import type { ComponentType } from "react";

import { PACKAGE_NAME, REPL_CHUNK, REPL_CHUNK_MARKER } from "../../shared.ts";
import type { ReplProps } from "./Repl.tsx";

/** The `require` the ModuleLoader factory receives. */
export interface LoaderRequire {
  (specifier: string): unknown;
  /** Fetch a package-local chunk; the specifier must be `./<file>`. */
  async(specifier: string): Promise<unknown>;
}

/** What the chunk must hand back. */
export interface ReplChunkModule {
  readonly Repl: ComponentType<ReplProps>;
}

let loaderRequire: LoaderRequire | null = null;
let pending: Promise<ReplChunkModule> | null = null;

/**
 * Capture the loader's `require`.
 *
 * Called by the wrapper's `boot` hand-over, which runs once per factory.
 * @param require - the loader's require.
 */
export function boot(require: LoaderRequire): void {
  loaderRequire = require;
}

/**
 * Whether a loader hand-over has happened (the preview page has none).
 * @returns true once `boot` ran with a usable require.
 */
export function hasLoader(): boolean {
  return loaderRequire !== null && typeof loaderRequire.async === "function";
}

/**
 * Fetch the REPL chunk, once.
 * @returns the chunk module.
 */
export function loadReplChunk(): Promise<ReplChunkModule> {
  if (pending !== null) return pending;
  const active = loaderRequire;
  if (active === null || typeof active.async !== "function") {
    return Promise.reject(new Error(`${PACKAGE_NAME}: the loader require was not handed over`));
  }
  const request = active.async(`./${REPL_CHUNK}`).then(module => {
    const chunk = module as Partial<ReplChunkModule> | null;
    if (chunk === null || typeof chunk.Repl !== "function") {
      throw new Error(`${PACKAGE_NAME}: chunk ${REPL_CHUNK} does not export the REPL panel`);
    }
    return chunk as ReplChunkModule;
  });
  pending = request;
  request.catch(() => {
    if (pending === request) pending = null;
  });
  return request;
}

/** Test seam: forget the captured require and any in-flight request. */
export function resetReplLoader(): void {
  loaderRequire = null;
  pending = null;
}

/** The marker the chunk must carry; re-exported so tests can assert on it. */
export { REPL_CHUNK, REPL_CHUNK_MARKER };
