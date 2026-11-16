/**
 * The preview's heavy half, fetched only when a file is selected.
 *
 * Two renderers share this chunk because they share the same trigger: a reader
 * who opens a source file needs CodeMirror, a reader who opens a README needs
 * the GFM renderer, and either way the fetch is one page-lifetime decision.
 *
 * No grammar lives here. A file whose language has its own chunk is drawn by
 * that chunk instead, which carries the grammar and the editor it needs in one
 * bundle; this chunk draws the monochrome fallback for everything else, plus the
 * GFM reader. The split is why a reader who opens a `.py` file never downloads
 * the json, css, html, markdown or yaml grammars.
 *
 * The editor itself is not built here: `dsh-text-highlight` owns the one
 * read-only mount and its palette, so this chunk and a review diff cannot end up
 * with two themes that look almost alike.
 */
import type { CodePreviewHandle, CodePreviewOptions, PreviewChunkModule } from "../preview-chunk.ts";
import { mountPlain } from "dsh-text-highlight/mount.tsx";

import { boot as bootChunkLoader, type LoaderRequire } from "./boot.ts";
import { MarkdownView } from "./markdown-view.tsx";

/**
 * The GFM reader lives in its own module so a test can mount it without pulling
 * CodeMirror in; re-exported here because this chunk is where the pane looks for
 * it, and the chunk's export shape must not move.
 */
export { MarkdownView } from "./markdown-view.tsx";
export type { MarkdownViewProps } from "./markdown-view.tsx";

/**
 * The chunk's own handle on the diagram loader.
 *
 * Re-exported rather than left to `boot.ts` alone because this chunk is what
 * fetches the renderer: naming the loader here is what keeps the build's route
 * assertion meaningful, and it is the entry the Markdown reader calls once a
 * fence asks for a diagram.
 */
export { loadMermaidChunk } from "./boot.ts";

/** Marker the build asserts and the pane exposes as `data-renderer`. */
export const renderer = "codemirror" as const;

/**
 * Mount one read-only editor over one page.
 *
 * Line numbers carry the page's absolute offset, so page two starts at 201
 * rather than at 1. The editor is monochrome by construction: no grammar is
 * passed and none can be added later, because a grammar built in another chunk
 * cannot be accepted here (each chunk inlines its own CodeMirror core). A file
 * that should be coloured is drawn by its language chunk, which mounts its own
 * editor over the same shared mount.
 * @param host - the element the editor fills.
 * @param options - page text, path, first line, and the optional quote channel
 * the shared mount claims right-clicks through.
 * @returns the update/destroy handle.
 */
export function mountCodePreview(host: HTMLElement, options: CodePreviewOptions): CodePreviewHandle {
  return mountPlain(host, options);
}

/**
 * Take the loader require into this bundle.
 *
 * The chunk is its own bundle with its own copy of `chunk/boot.ts`, so the `boot`
 * the startup entry calls never reaches it. `loadPreviewChunk` calls this one
 * when it resolves the chunk, which is what lets a diagram fetch the mermaid
 * chunk at all.
 * @param require - the loader's require, with `async` attached.
 */
export function boot(require: LoaderRequire): void {
  bootChunkLoader(require);
}

const chunkModule: PreviewChunkModule = { renderer, mountCodePreview, MarkdownView, boot };

export default chunkModule;
