/**
 * The lazy routes this package owns.
 *
 * The GFM renderer and the monochrome editor are the bulk of the text preview;
 * three, utif and dxf-viewer are the bulk of the binary previews. The language
 * chunks are built from `dsh-text-highlight`, but they are still this package's
 * own files: a chunk is package-local, so the shared source is packaged once per
 * consumer. The tab registers on every conversation boot, so every heavy half
 * lives in a package-local chunk fetched the first time a file of its kind is
 * selected.
 *
 * The loader's `require.async` is the only way to reach a sibling file: it
 * resolves a relative specifier against this package's own bundle URL and puts
 * the result under `<package>/<file>` in the module table. That `require` is
 * handed to the factory after the module body has run (`boot`), which is why it
 * is captured here instead of imported.
 *
 * A family chunk is resolved only when a file of that family is opened: a
 * reader who never opens a model pays nothing for three.js, and a reader who
 * opens a drawing never fetches the mesh loader.
 */
import type { ComponentType } from "react";

import type { ReadFile } from "dsh-preview-viewers/contracts.ts";
import type { LanguageChunkModule } from "dsh-text-highlight/contract.ts";
import { createLanguageRouter } from "dsh-text-highlight/router.ts";

import type { Translate } from "./copy.ts";
import type { PreviewFamily } from "./preview.ts";
import { FAMILY_CHUNKS, PACKAGE_NAME, PREVIEW_CHUNK } from "../shared.ts";
import type { MarkdownViewProps } from "./chunk/markdown-view.tsx";

// The diagram loader lives in `chunk/boot.ts` because this module imports the
// language catalogue by value and the preview chunk must not carry it. Re-exported
// here so the package still has one route table to read. `boot` is not re-exported:
// this module's own `boot` fills the startup copy, and the chunk's copy is filled
// through `PreviewChunkModule.boot` below.
export { loadMermaidChunk, mermaidChunkRoute } from "./chunk/boot.ts";
export type { MermaidChunkModule, MermaidChunkRoute } from "./chunk/boot.ts";

/** The `require` the ModuleLoader factory receives. */
export interface LoaderRequire {
  (specifier: string): unknown;
  /** Fetch a package-local chunk; the specifier must be `./<file>`. */
  async(specifier: string): Promise<unknown>;
}

/** What the chunk needs to mount one read-only editor over one page. */
export interface CodePreviewOptions {
  readonly text: string;
  readonly path: string;
  /** First line of the page; the gutter starts numbering here. */
  readonly offset: number;
  /**
   * The optional quote channel, handed straight to the shared mount.
   *
   * Present, the editor claims right-clicks and reports whole-document line
   * facts; absent, the native menu stays. Structural mirror of the mount's own
   * option, so this module never imports the editor half into the entry.
   */
  readonly quote?: {
    menu(
      anchor: { readonly x: number; readonly y: number },
      facts: { readonly fromLine: number; readonly toLine: number; readonly empty: boolean },
    ): void;
  };
}

/** The handle the pane keeps while one editor is mounted. */
export interface CodePreviewHandle {
  update(text: string, offset: number): void;
  /**
   * Select one half-open interval of the current page and bring it into view.
   *
   * `from` and `to` are page-text offsets, which the editor's document is a
   * verbatim copy of. It cannot change the document — the state is read-only
   * and this dispatches a selection only — so a find never marks a draft dirty.
   */
  revealRange(from: number, to: number): void;
  /** Collapse the selection in place, without moving the viewport. */
  clearSelection(): void;
  /**
   * The current selection as whole-document line facts.
   *
   * Optional so a chunk built before the quote channel still mounts; the pane
   * reads its absence as an empty selection at the page's first line.
   */
  selection?(): { readonly fromLine: number; readonly toLine: number; readonly empty: boolean };
  destroy(): void;
}

/** Everything the text chunk exports. */
export interface PreviewChunkModule {
  /** Diagnostic marker asserted by the build and exposed on the pane. */
  readonly renderer: "codemirror";
  mountCodePreview(host: HTMLElement, options: CodePreviewOptions): CodePreviewHandle;
  readonly MarkdownView: ComponentType<MarkdownViewProps>;
  /**
   * Take the loader require into the chunk's own bundle.
   *
   * This module is packaged twice, once into the startup bundle and once into
   * `client.preview.js`, and each copy has its own module state. The `boot` the
   * entry calls only fills the startup copy, so the chunk's copy has no require
   * and could not fetch the mermaid chunk. Handing the require over here is what
   * initialises the copy that actually renders diagrams.
   *
   * Optional so a chunk built before this hand-over keeps working: its editor and
   * Markdown reader are fine, only diagrams would stay as source.
   */
  readonly boot?: (require: LoaderRequire) => void;
}

/**
 * What the pane hands one family view.
 *
 * The bytes are not part of it: a family view reads them itself through
 * `readFile`, which is what lets the pane stay ignorant of sizes and decoders.
 * `readFile` keeps the shared surfaces' signature rather than a session-bound
 * one, because a glTF document reaches its own sibling files through it.
 */
export interface FamilyViewProps {
  readonly path: string;
  readonly sessionId: string;
  readonly readFile: ReadFile;
  readonly t: Translate;
  /**
   * Whether this panel is the active one.
   *
   * The workbench keeps every open panel mounted and hides the inactive ones, so
   * a renderer cannot tell from its own box that nobody is looking at it; the
   * flag is what lets it stop drawing. Absent means visible, which is what a
   * host with a single always-on panel provides.
   */
  readonly visible?: boolean;
  /**
   * The annotation channel, present only while the pane is editing this image.
   *
   * Only the image family consumes it; the other families never receive one,
   * so their previews are untouched by the editing half's existence.
   */
  readonly annotate?: AnnotateChannel;
  /**
   * Copy one address through the pane's clipboard channel.
   *
   * The failure block needs a copy move, but the clipboard helper and its
   * notices belong to the pane; a family chunk that carried them would pay for
   * a feature four of the five chunks never draw. Absent means this mount has
   * no clipboard and offers no copy button.
   */
  readonly onCopyPath?: (path: string) => Promise<boolean>;
}

/** Everything one family chunk exports. */
export interface FamilyChunkModule {
  /** Diagnostic marker: which family this chunk draws. Asserted by the build. */
  readonly renderer: PreviewFamily;
  readonly FamilyView: ComponentType<FamilyViewProps>;
}

/**
 * What the annotation surface needs to draw over one image.
 *
 * The bytes are the family adapter's own read, handed straight through: the
 * surface owns its blob URL and its canvas, and the adapter never learns what
 * a stroke is. `onFinish` is the save channel's seam — absent, the surface's
 * finish action stays disabled with its reason rather than pretending to save.
 */
export interface AnnotateSurfaceProps {
  readonly bytes: Uint8Array;
  readonly path: string;
  readonly t: Translate;
  /** Leave editing; the ops are scene state and go away with the surface. */
  readonly onExit: () => void;
  /** Receive the exported full-resolution PNG; wired by the save flow. */
  readonly onFinish?: (png: Uint8Array) => void | Promise<void>;
  /** Report a refusal the surface cannot recover from (an over-size decode). */
  readonly onRefuse?: (reason: string) => void;
}

/**
 * The annotate channel the pane hands the image family's body.
 *
 * Same shape as the find and quote channels — the pane owns the state and the
 * callbacks, the body owns the pixels — plus the surface itself: the tool face
 * lives in its own lazy chunk, so the component arrives here once the fetch
 * lands and the body keeps the plain preview until then.
 */
export interface AnnotateChannel {
  readonly active: boolean;
  readonly onExit: () => void;
  readonly onFinish?: (png: Uint8Array) => void | Promise<void>;
  readonly onRefuse?: (reason: string) => void;
  /** The tool surface from the lazy chunk; absent while it is still in flight. */
  readonly surface?: ComponentType<AnnotateSurfaceProps>;
}

/** Everything the annotation chunk exports. */
export interface AnnotateChunkModule {
  /** Diagnostic marker: which surface this chunk draws. Asserted by the build. */
  readonly renderer: "annotate";
  readonly AnnotateSurface: ComponentType<AnnotateSurfaceProps>;
}

/**
 * The language-chunk contract lives in `dsh-text-highlight`.
 *
 * Re-exported rather than redeclared: the file explorer is one of two consumers,
 * and the chunk shape — an editor for a pane, a tokenizer for a diff — is decided
 * where both surfaces can see it.
 */
export type {
  HighlightedLine,
  LanguageChunkModule,
  LanguageHandle,
  LanguageMountOptions,
  TokenSpan,
} from "dsh-text-highlight/contract.ts";

/** One package-local chunk, named once. */
export interface PreviewChunkRoute {
  readonly chunk: string;
  readonly id: string;
}

const ROUTE: PreviewChunkRoute = Object.freeze({
  chunk: PREVIEW_CHUNK.chunk,
  id: `${PACKAGE_NAME}/${PREVIEW_CHUNK.chunk}`,
});

/**
 * The chunk the annotation tool surface lives in.
 *
 * Named here rather than beside the other chunk constants in `shared.ts`
 * because the editing half is the pane's own affordance, not a preview family:
 * the family table stays the catalogue's five. The same three-way agreement
 * holds — this route, the `chunk:` field the build registers, and the file
 * `scripts/build.mjs` emits.
 */
export const ANNOTATE_CHUNK = { chunk: "client.annotate.js" } as const;

const ANNOTATE_ROUTE: PreviewChunkRoute = Object.freeze({
  chunk: ANNOTATE_CHUNK.chunk,
  id: `${PACKAGE_NAME}/${ANNOTATE_CHUNK.chunk}`,
});

let loaderRequire: LoaderRequire | null = null;
let pending: Promise<PreviewChunkModule> | null = null;
const familyPending = new Map<PreviewFamily, Promise<FamilyChunkModule>>();
let annotatePending: Promise<AnnotateChunkModule> | null = null;

/** This package's handle on the shared language chunks. */
const languageRouter = createLanguageRouter(PACKAGE_NAME);

/**
 * The blocks that have a chunk, taken from the catalogue by the shared router.
 *
 * Derived rather than listed: the catalogue is what decides which blocks exist,
 * and a copy here would silently disagree the day it changes. These are block
 * names, not language ids: several languages share one block.
 */
export const LANGUAGE_CHUNK_IDS: readonly string[] = languageRouter.chunkIds;

/**
 * Take the loader require from the factory.
 *
 * Called by the build wrapper right after the module body, which is the only
 * point where the loader's `require` is reachable.
 * @param require - the factory's require, with `async` attached.
 */
export function boot(require: LoaderRequire): void {
  loaderRequire = require;
  languageRouter.boot(require);
}

/** The chunk the text preview fetches, for diagnostics and the build assertion. */
export function previewChunkRoute(): PreviewChunkRoute {
  return ROUTE;
}

/**
 * The chunk one family's renderer lives in.
 * @param family - renderer family from the shared catalogue.
 * @returns the file name and the module-table id the loader will key it as.
 */
export function familyChunkRoute(family: PreviewFamily): PreviewChunkRoute {
  const chunk = FAMILY_CHUNKS[family];
  return { chunk, id: `${PACKAGE_NAME}/${chunk}` };
}

/**
 * The chunk one language's grammar lives in, or null when it has none.
 *
 * Null is the answer for most languages: the catalogue covers 74 of them and
 * only fourteen blocks exist. The caller uses null to skip the fetch entirely,
 * which is what keeps a `.rs` file at zero requests.
 * @param id - language id from the catalogue.
 * @returns the file name and module-table id, or null when there is no chunk.
 */
export function languageChunkRoute(id: string): PreviewChunkRoute | null {
  return languageRouter.route(id);
}

/**
 * Whether a language has a grammar chunk to fetch.
 *
 * The pane asks this before calling the loader, because most catalogue ids have
 * no chunk: plaintext, the backlog languages, and every unknown file. Calling the
 * loader for those would be a rejection per mount for an answer already known,
 * and the contract is that such a file costs zero requests rather than a request
 * that fails.
 * @param id - language id from the catalogue.
 * @returns true when a chunk exists for it.
 */
export function hasLanguageChunk(id: string): boolean {
  return languageRouter.has(id);
}

/**
 * Resolve one language's grammar chunk.
 *
 * The refusals (no chunk for the id, no loader hand-over, a chunk whose marker
 * names another block) and the retry rule all live in the shared router, so a
 * review diff and this pane fail and recover the same way.
 * @param id - language id from the catalogue.
 * @returns the chunk module.
 */
export function loadLanguageChunk(id: string): Promise<LanguageChunkModule> {
  return languageRouter.load(id);
}

/**
 * Resolve the preview renderer chunk.
 *
 * A rejected request is not cached: a chunk that failed once (a load racing the
 * boot hand-over, a transient 404) must be retryable rather than failing every
 * later selection for the life of the page.
 * @returns the chunk module.
 */
export function loadPreviewChunk(): Promise<PreviewChunkModule> {
  if (pending !== null) return pending;
  const active = loaderRequire;
  if (active === null || typeof active.async !== "function") {
    return Promise.reject(new Error(`${PACKAGE_NAME}: the loader require was not handed over`));
  }
  const request = active.async(`./${ROUTE.chunk}`).then(module => {
    const chunk = module as Partial<PreviewChunkModule> | null;
    if (chunk === null || typeof chunk.mountCodePreview !== "function" || typeof chunk.MarkdownView !== "function") {
      throw new Error(`${PACKAGE_NAME}: chunk ${ROUTE.id} is missing its preview renderers`);
    }
    // Before resolving, hand this require to the chunk's own copy of the loader.
    // Without it the chunk renders its editor and Markdown fine but cannot fetch
    // the diagram renderer, which shows up only as diagrams that never arrive.
    chunk.boot?.(active);
    return chunk as PreviewChunkModule;
  });
  pending = request;
  request.catch(() => {
    if (pending === request) pending = null;
  });
  return request;
}

/**
 * Resolve one family's renderer chunk.
 *
 * The marker check is not decoration: a chunk fetched under the wrong name would
 * otherwise draw a mesh where a drawing belongs. Rejections are dropped from the
 * cache for the same reason the text chunk's are.
 * @param family - renderer family to load.
 * @returns the chunk module.
 */
export function loadFamilyChunk(family: PreviewFamily): Promise<FamilyChunkModule> {
  const cached = familyPending.get(family);
  if (cached !== undefined) return cached;
  const active = loaderRequire;
  if (active === null || typeof active.async !== "function") {
    return Promise.reject(new Error(`${PACKAGE_NAME}: the loader require was not handed over`));
  }
  const route = familyChunkRoute(family);
  const request = active.async(`./${route.chunk}`).then(module => {
    const chunk = module as Partial<FamilyChunkModule> | null;
    if (chunk === null || typeof chunk.FamilyView !== "function" || chunk.renderer !== family) {
      throw new Error(`${PACKAGE_NAME}: chunk ${route.id} is not the ${family} view`);
    }
    return chunk as FamilyChunkModule;
  });
  familyPending.set(family, request);
  request.catch(() => {
    if (familyPending.get(family) === request) familyPending.delete(family);
  });
  return request;
}

/** The chunk the annotation tool surface lives in, for diagnostics and the build. */
export function annotateChunkRoute(): PreviewChunkRoute {
  return ANNOTATE_ROUTE;
}

/**
 * Resolve the annotation tool surface chunk.
 *
 * Fetched only when the reader actually enters editing: a pane that merely
 * shows the edit button pays nothing for the canvas half. The marker check and
 * the uncached-rejection rule are the other loaders': a chunk fetched under the
 * wrong name must not mount, and a failed fetch must stay retryable.
 * @returns the chunk module.
 */
export function loadAnnotateChunk(): Promise<AnnotateChunkModule> {
  if (annotatePending !== null) return annotatePending;
  const active = loaderRequire;
  if (active === null || typeof active.async !== "function") {
    return Promise.reject(new Error(`${PACKAGE_NAME}: the loader require was not handed over`));
  }
  const request = active.async(`./${ANNOTATE_ROUTE.chunk}`).then(module => {
    const chunk = module as Partial<AnnotateChunkModule> | null;
    if (chunk === null || typeof chunk.AnnotateSurface !== "function" || chunk.renderer !== "annotate") {
      throw new Error(`${PACKAGE_NAME}: chunk ${ANNOTATE_ROUTE.id} is not the annotate surface`);
    }
    return chunk as AnnotateChunkModule;
  });
  annotatePending = request;
  request.catch(() => {
    if (annotatePending === request) annotatePending = null;
  });
  return request;
}
