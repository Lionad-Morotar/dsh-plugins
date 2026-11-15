/**
 * The diff highlighter: one lazy chunk, one map from row key to tokens.
 *
 * Three rules shape this file.
 *
 * - It is a loader, not a highlighter. The language catalogue lives in
 *   `client.highlight.js`, because the startup bundle is parsed on every page
 *   boot and the catalogue is 74 rows of data most pages never need.
 * - Tokens are keyed by row, not by index. The panel re-renders when a late
 *   answer lands, and a row list that changed in between (a truncation note, a
 *   re-read) must not shift colours onto other lines.
 * - Every failure is silence. A missing chunk, an unsupported language, a
 *   parser that throws on a half-written file: the diff is still readable
 *   without colour, and an error bar over a diff that draws fine would be a
 *   worse outcome than the colours being absent.
 */
import type { LoaderRequire, TokenSpan } from "dsh-text-highlight/contract.ts";

import type { DiffHighlightLayout } from "./model.ts";
import type { HighlightChunkModule } from "./highlight-chunk.ts";
import { PACKAGE_NAME } from "../shared.ts";

/** The chunk this module fetches; the build names it, the entry boots it. */
const HIGHLIGHT_CHUNK = "client.highlight.js";

/** Token spans by diff row key. */
export type DiffHighlight = ReadonlyMap<string, readonly TokenSpan[]>;

/** The answer for "nothing to paint" — shared so a render can compare by identity. */
export const NO_HIGHLIGHT: DiffHighlight = new Map();

/** What the view needs from a highlighter, so a test can inject its own. */
export interface DiffHighlighter {
  /**
   * Tokenize one diff's sides.
   * @param path - the repository-relative path the language is decided from.
   * @param layout - the plan built alongside the rows.
   * @returns spans by row key; empty when the surface stays plain.
   */
  highlight(path: string, layout: DiffHighlightLayout): Promise<DiffHighlight>;
}

let loaderRequire: LoaderRequire | null = null;
let pending: Promise<HighlightChunkModule> | null = null;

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
 * Resolve the highlighting chunk.
 *
 * A rejected request is dropped from the cache rather than kept: a fetch that
 * lost a race with the boot hand-over or hit a transient 404 must be retryable,
 * or the review stays monochrome for the life of the page.
 * @returns the chunk module.
 */
function loadHighlightChunk(): Promise<HighlightChunkModule> {
  if (pending !== null) return pending;
  const active = loaderRequire;
  if (active === null || typeof active.async !== "function") {
    return Promise.reject(new Error(`${PACKAGE_NAME}: the loader require was not handed over`));
  }
  const request = active.async(`./${HIGHLIGHT_CHUNK}`).then(module => {
    const chunk = module as Partial<HighlightChunkModule> | null;
    if (chunk === null || typeof chunk.languageOf !== "function" || chunk.renderer !== "highlight") {
      throw new Error(`${PACKAGE_NAME}: chunk ${HIGHLIGHT_CHUNK} is not the highlighter`);
    }
    // The chunk is its own bundle with its own router; without this hand-over it
    // could decide languages but never fetch a grammar.
    chunk.boot?.(active);
    return chunk as HighlightChunkModule;
  });
  pending = request;
  request.catch(() => {
    if (pending === request) pending = null;
  });
  return request;
}

/**
 * The real highlighter.
 * @returns a highlighter backed by the lazy chunk.
 */
export function createDiffHighlighter(): DiffHighlighter {
  return {
    async highlight(path, layout) {
      let chunk: HighlightChunkModule;
      try {
        chunk = await loadHighlightChunk();
      } catch {
        return NO_HIGHLIGHT;
      }
      const id = chunk.languageOf(path, layout.firstLine);
      if (id === null) return NO_HIGHLIGHT;
      try {
        const tokenized = await Promise.all(
          layout.blocks.map(async block => ({
            old: block.old === "" ? [] : await chunk.tokenize(block.old, id),
            new: block.new === "" ? [] : await chunk.tokenize(block.new, id),
          })),
        );
        const byRow = new Map<string, readonly TokenSpan[]>();
        for (const line of layout.lines) {
          const block = tokenized[line.block];
          if (block === undefined) continue;
          byRow.set(line.key, (line.side === "old" ? block.old : block.new)[line.line] ?? []);
        }
        return byRow;
      } catch {
        return NO_HIGHLIGHT;
      }
    },
  };
}
