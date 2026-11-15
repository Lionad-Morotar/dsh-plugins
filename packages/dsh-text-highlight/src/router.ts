/**
 * The lazy language routes, shared by every package that draws highlighted text.
 *
 * The chunk contract is the host's, not ours: a chunk is a package-local file
 * fetched through `require.async("./<file>")`, and its factory registers under
 * `<package>/<file>`. So the *set* of chunks can be shared, but the fetch has to
 * name the consumer's own package. That is the single reason this is a factory
 * over a package name rather than a set of module-level functions.
 *
 * The block plan itself is not here: which languages exist as chunks, and what
 * each file is called, comes from `dsh-text-languages`. A copy of that list in a
 * consumer would silently disagree the day the catalogue grows — the reader would
 * fetch a file nobody built.
 */
import { LANGUAGE_CHUNK_LANGUAGES, LANGUAGE_CHUNKS } from "dsh-text-languages/index.ts";

import type { LanguageChunkModule, LoaderRequire } from "./contract.ts";

/** One package-local chunk, named once. */
export interface LanguageRoute {
  readonly chunk: string;
  /** The module-table id the loader will key the chunk as. */
  readonly id: string;
}

/** One package's handle on the language chunks. */
export interface LanguageRouter {
  /** Every block name, in the catalogue's order; block names, not language ids. */
  readonly chunkIds: readonly string[];
  /**
   * The chunk one language lives in, or null when it has none.
   *
   * Null is the common answer: the catalogue covers 74 languages and only 14
   * blocks exist. A caller uses it to skip the fetch entirely.
   */
  route(id: string): LanguageRoute | null;
  /** Whether a language has a chunk, so a caller can avoid a guaranteed rejection. */
  has(id: string): boolean;
  /** Resolve one language's chunk, caching per artifact. */
  load(id: string): Promise<LanguageChunkModule>;
  /** Take the loader require from the ModuleLoader factory. */
  boot(require: LoaderRequire): void;
}

/** The block name encoded in a chunk file name: `client.lang-python.js` → `python`. */
function blockOf(chunk: string): string {
  return chunk.replace(/^client\.lang-/u, "").replace(/\.js$/u, "");
}

/**
 * Build one package's router.
 *
 * A rejected request is dropped from the cache, never kept: a grammar that failed
 * once (a chunk racing the boot hand-over, a transient 404) must be retryable,
 * because the alternative is a file type that stays monochrome for the life of
 * the page.
 * @param packageName - the consumer's package name, used for chunk ids and errors.
 * @returns the router for that package.
 */
export function createLanguageRouter(packageName: string): LanguageRouter {
  let loaderRequire: LoaderRequire | null = null;
  const pending = new Map<string, Promise<LanguageChunkModule>>();
  // Block order, not language order: the build derives the same list from the
  // same table, and a diff between the two should mean a real disagreement.
  const chunkIds = Object.freeze(Object.keys(LANGUAGE_CHUNK_LANGUAGES));

  function route(id: string): LanguageRoute | null {
    const chunk = LANGUAGE_CHUNKS[id];
    return chunk === undefined ? null : { chunk, id: `${packageName}/${chunk}` };
  }

  function load(id: string): Promise<LanguageChunkModule> {
    const target = route(id);
    if (target === null) {
      return Promise.reject(new Error(`${packageName}: no language chunk for ${id}`));
    }
    // Keyed by the artifact, not the language: `vue`, `svelte` and `razor` are all
    // drawn by the html block, and opening two of them must cost one fetch.
    const cached = pending.get(target.chunk);
    if (cached !== undefined) return cached;
    const active = loaderRequire;
    if (active === null || typeof active.async !== "function") {
      return Promise.reject(new Error(`${packageName}: the loader require was not handed over`));
    }
    // The marker names the block, so that is what it is compared against. Comparing
    // it to the language id would reject every shared block: `vue` arrives from a
    // chunk whose marker is `html`.
    const block = blockOf(target.chunk);
    const request = active.async(`./${target.chunk}`).then(module => {
      const chunk = module as Partial<LanguageChunkModule> | null;
      if (chunk === null || typeof chunk.mount !== "function" || chunk.renderer !== block) {
        throw new Error(`${packageName}: chunk ${target.id} is not the ${block} renderer`);
      }
      return chunk as LanguageChunkModule;
    });
    pending.set(target.chunk, request);
    request.catch(() => {
      if (pending.get(target.chunk) === request) pending.delete(target.chunk);
    });
    return request;
  }

  return {
    chunkIds,
    route,
    has: id => LANGUAGE_CHUNKS[id] !== undefined,
    load,
    boot(require) {
      loaderRequire = require;
    },
  };
}
