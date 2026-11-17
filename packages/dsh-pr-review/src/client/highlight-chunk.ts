/**
 * The PR review's highlighting entry, in a lazy chunk.
 *
 * It is a chunk for one reason: deciding a file's language needs the 74-row
 * catalogue (`dsh-text-languages`), and the review tab's startup bundle is
 * parsed on every page boot whether or not the tab is ever opened. A page that
 * never opens a review pays nothing; the first diff costs this one small chunk
 * plus the grammar block it names.
 *
 * Everything below runs inside the chunk's own module instance, so the loader
 * `require` has to be handed over by `boot` after the chunk resolves — the
 * startup bundle's `boot` fills a different copy.
 */
import type { LoaderRequire, TokenSpan } from "dsh-text-highlight/contract.ts";
import { createLanguageRouter } from "dsh-text-highlight/router.ts";
import { matchLanguage } from "dsh-text-languages/index.ts";

import { PACKAGE_NAME } from "../shared.ts";

/** Marker the build asserts and the startup loader checks. */
export const renderer = "highlight" as const;

/** This package's handle on the language chunks, created in the chunk's bundle. */
const router = createLanguageRouter(PACKAGE_NAME);

/** What the startup half needs from this chunk. */
export interface HighlightChunkModule {
  readonly renderer: "highlight";
  /**
   * Take the loader require into the chunk's own bundle.
   *
   * Optional so a chunk built before this hand-over keeps resolving languages;
   * only the grammar fetch would be unavailable.
   */
  readonly boot?: (require: LoaderRequire) => void;
  /**
   * The language id that should colour this path, or null when nothing should.
   *
   * Null covers three different answers on purpose — unknown suffix, an explicit
   * plaintext row, and a language the catalogue deliberately leaves monochrome —
   * because every one of them means the same thing to the caller: draw no
   * tokens, make no request.
   */
  languageOf(path: string, firstLine: string | undefined): string | null;
  /** Tokenize one block of text as that language, one span list per line. */
  tokenize(text: string, id: string): Promise<readonly (readonly TokenSpan[])[]>;
}

/**
 * Take the loader require into this bundle.
 * @param require - the factory's require, with `async` attached.
 */
export function boot(require: LoaderRequire): void {
  router.boot(require);
}

/**
 * Decide which language colours a path.
 * @param path - the repository-relative path.
 * @param firstLine - the file's first line when the diff shows it.
 * @returns the language id, or null for a surface that stays plain.
 */
export function languageOf(path: string, firstLine: string | undefined): string | null {
  const descriptor = matchLanguage(path, firstLine);
  return descriptor !== null && router.has(descriptor.id) ? descriptor.id : null;
}

/**
 * Tokenize one block with the grammar of `id`.
 * @param text - the block; `\n` separates lines.
 * @param id - language id from the catalogue.
 * @returns one span list per line.
 */
export async function tokenize(text: string, id: string): Promise<readonly (readonly TokenSpan[])[]> {
  const chunk = await router.load(id);
  if (typeof chunk.tokenize !== "function") {
    // A chunk from before the tokenizer existed. The caller treats this the same
    // way as a language with no grammar: the diff stays plain.
    throw new Error(`${PACKAGE_NAME}: chunk ${id} has no tokenizer`);
  }
  return chunk.tokenize(text, id);
}

const chunkModule: HighlightChunkModule = { renderer, boot, languageOf, tokenize };

export default chunkModule;
