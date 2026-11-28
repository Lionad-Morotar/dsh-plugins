/**
 * The entry-half handle on a package-local lazy chunk.
 *
 * The host's ModuleLoader hands the factory a `require` whose `async` fetches a
 * sibling file of this package and keys it as `<package>/<file>`. That `require`
 * only reaches the module *after* its body has run, which is why it is captured
 * here (`bootLoader`) instead of imported: the entry cannot import a value the
 * loader has not created yet.
 *
 * One hand-over serves every chunk this package fetches. A rejected fetch is
 * deliberately not cached: a chunk request that lost a race with the hand-over,
 * or hit a transient 404, must be retryable; caching the failure would leave
 * the panel broken for the life of the page.
 *
 * This module is type-only against the panels, so nothing it references ends up
 * in the boot bundle.
 */
import { PACKAGE_NAME } from "../shared.ts";

/** The `require` the ModuleLoader factory receives. */
export interface LoaderRequire {
  (specifier: string): unknown;
  /** Fetch a package-local chunk; the specifier must be `./<file>`. */
  async(specifier: string): Promise<unknown>;
}

let loaderRequire: LoaderRequire | null = null;

/** In-flight or settled fetches, keyed by artifact name. */
const pending = new Map<string, Promise<unknown>>();

/**
 * Capture the loader's `require`.
 *
 * Called by the wrapper's `boot` hand-over, which runs once per factory.
 * @param require - the loader's require.
 */
export function bootLoader(require: LoaderRequire): void {
  loaderRequire = require;
}

/**
 * Whether a loader hand-over has happened (the preview page has none).
 * @returns true once `bootLoader` ran with a usable require.
 */
export function hasLoader(): boolean {
  return loaderRequire !== null && typeof loaderRequire.async === "function";
}

/**
 * Fetch one package-local chunk, once.
 * @param file - artifact name, as `shared.ts` declares it.
 * @param accept - shape check; a chunk under the right name must expose the
 *   export the caller expects, or a rename fails here instead of at the reader.
 * @param complaint - what to say when the shape check refuses the module.
 * @returns the validated chunk module.
 */
export function loadChunk<T>(file: string, accept: (module: unknown) => module is T, complaint: string): Promise<T> {
  const cached = pending.get(file);
  if (cached !== undefined) return cached as Promise<T>;
  const active = loaderRequire;
  if (active === null || typeof active.async !== "function") {
    return Promise.reject(new Error(`${PACKAGE_NAME}: the loader require was not handed over`));
  }
  const request = active.async(`./${file}`).then(module => {
    if (!accept(module)) throw new Error(`${PACKAGE_NAME}: ${complaint}`);
    return module;
  });
  pending.set(file, request);
  request.catch(() => {
    if (pending.get(file) === request) pending.delete(file);
  });
  return request;
}

/** Test seam: forget the captured require and every in-flight request. */
export function resetLoader(): void {
  loaderRequire = null;
  pending.clear();
}
