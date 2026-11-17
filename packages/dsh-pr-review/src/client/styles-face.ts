/**
 * The view stylesheet loader: one lazy chunk for the panel's rules.
 *
 * The startup sheet keeps only what must paint before any fetch lands — the
 * root sizing rule the host measures the panel against, and the tab badge the
 * strip shows before the view mounts. Everything else is scoped under the
 * view root and cannot paint until the panel exists, so it rides a chunk
 * fetched on first mount.
 *
 * A failed load is silence, not a stated state: the panel stays fully
 * functional without its polish (the root rule still sizes it), and the next
 * mount retries because a rejected request is dropped from the cache. This is
 * the opposite bargain from the detail chunk, whose substance the reader
 * cannot do without.
 */
import type { LoaderRequire } from "dsh-text-highlight/contract.ts";

import { PACKAGE_NAME } from "../shared.ts";

/** The chunk this module fetches; the build names it, the entry boots it. */
const STYLES_CHUNK = "client.styles.js";

/** What the styles chunk exports once it is loaded. */
export interface ViewStylesModule {
  readonly renderer: "view-styles";
  /** Install the view stylesheet once per document. */
  ensureViewStyles(): void;
}

/** The seam the view loads its stylesheet through; tests inject their own. */
export interface ViewStylesSurface {
  load(): Promise<ViewStylesModule>;
}

let loaderRequire: LoaderRequire | null = null;
let pending: Promise<ViewStylesModule> | null = null;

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
 * Resolve the styles chunk.
 *
 * A rejected request is dropped from the cache rather than kept: a fetch that
 * lost a race with the boot hand-over or hit a transient 404 must be retryable
 * on the next mount.
 * @returns the chunk module.
 */
function loadStylesChunk(): Promise<ViewStylesModule> {
  if (pending !== null) return pending;
  const active = loaderRequire;
  if (active === null || typeof active.async !== "function") {
    return Promise.reject(new Error(`${PACKAGE_NAME}: the loader require was not handed over`));
  }
  const request = active.async(`./${STYLES_CHUNK}`).then(module => {
    const chunk = module as Partial<ViewStylesModule> | null;
    if (chunk === null || chunk.renderer !== "view-styles" || typeof chunk.ensureViewStyles !== "function") {
      throw new Error(`${PACKAGE_NAME}: chunk ${STYLES_CHUNK} is not the view stylesheet`);
    }
    return chunk as ViewStylesModule;
  });
  pending = request;
  request.catch(() => {
    if (pending === request) pending = null;
  });
  return request;
}

/**
 * The real styles surface.
 * @returns a surface backed by the lazy chunk.
 */
export function createViewStylesSurface(): ViewStylesSurface {
  return { load: loadStylesChunk };
}
