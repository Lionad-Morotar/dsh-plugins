/**
 * The preview pane.
 *
 * VS Code's editor area, reduced to what this workbench actually promises: one
 * path, one page of at most {@link PREVIEW_MAX_LINES} lines, a page range, the
 * two page gestures and a copy-path action. The heavy renderers live in lazy
 * chunks; until one arrives (or if it never does) Markdown renders through the
 * dependency-free tree in `markdown.ts` and source files fall back to a plain
 * `<pre>`, so selecting a file always paints something.
 *
 * Which component draws the body is the registry's answer, not this file's: the
 * Markdown reader, the source editor and the three binary families are ordinary
 * contributions registered next to whatever a plugin adds. The pane keeps the
 * toolbar, the paging loader and the state machine, and asks the registry for a
 * body once per path. A file the shared format catalogue claims is handed whole
 * to its family's renderer, in a chunk that carries that family's engine and
 * nothing else; the text pager never sees a binary file, and a family renderer
 * never sees a page.
 */
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactElement } from "react";

import { EN as FS_ADDRESS_EN, ZH as FS_ADDRESS_ZH } from "dsh-fs-address/copy.ts";
import { mimeFor } from "dsh-preview-viewers/image.ts";
import { ALL_LANGUAGES, BY_ID } from "dsh-text-languages/catalog.ts";

import { FAMILY_CHUNKS } from "../shared.ts";
import { writeClipboard } from "./clipboard.ts";
import type { Translate } from "./copy.ts";
import type { AddressLocator, DocumentStore, LocatedAddress, OpenDocument, SaveAnnotation,
} from "./document-session.ts";
import { renderMarkdown } from "./markdown.ts";
import {
  classifyPreviewFailure,
  createPreviewLoader,
  describePage,
  familyOf,
  IDLE_PREVIEW,
  isMarkdownFile,
  matchLanguage,
  PREVIEW_MAX_LINES,
  type PreviewFailure,
  type PreviewFamily,
  type PreviewLoader,
  type PreviewSnapshot,
} from "./preview.ts";
import {
  hasLanguageChunk,
  loadAnnotateChunk,
  loadFamilyChunk,
  loadLanguageChunk,
  loadPreviewChunk,
  type AnnotateChunkModule,
  type CodePreviewHandle,
  type FamilyChunkModule,
  type PreviewChunkModule,
} from "./preview-chunk.ts";
import {
  createDomSurface,
  createOffsetSurface,
  type FindSourceSink,
  type FindSurface,
} from "./find-surface.ts";
import {
  QUOTE_MENU_ACTION,
  buildQuoteMenu,
  lineRangeOffsets,
  type QuoteMenuInput,
  type QuoteRequest,
  type QuoteSelection,
  type QuoteSourceFace,
  type QuoteSourceSink,
} from "./quote-surface.ts";
import { ContextMenu } from "./context-menu-view.tsx";
import type { ReferenceTargetFacts } from "./reference.ts";
import {
  PreviewFailureView,
  PreviewLoadingView,
  type PreviewFailureAction,
} from "./preview-failure.tsx";
import { PreviewFindBar } from "./preview-find.tsx";
import { PREVIEW_CRUMBS_COPY, PreviewCrumbs, type PreviewCrumbsExternal } from "./preview-crumbs.tsx";
import { isAbsolutePath } from "./model.ts";
import { createImageLinks, type ImageLinks } from "./image-links.ts";
import {
  directoryOf,
  followCandidates,
  matchFollowCandidate,
  parseFollowTarget,
} from "./reference-follow.ts";
import {
  usePreviewScrollMemory,
  type PreviewScrollMemory,
} from "./preview-scroll.ts";
import {
  createRendererRegistry,
  loadRenderer,
  type RendererBodyProps,
  type RendererContribution,
  type RendererModule,
  type RendererRegistry,
} from "./renderer-registry.ts";
import {
  createByteReader,
  createGitPreviewReader,
  createPreviewReader,
  followSymlinkReader,
  normalizeListing,
  readAddressActions,
  type GitShowFace,
  type WorkspaceFilesFace, outsideDocumentReader,
} from "./wire.ts";

/** Props the view hands the preview pane. */
export interface PreviewPaneProps {
  readonly sessionId?: string;
  readonly files?: WorkspaceFilesFace;
  readonly path?: string;
  /** Commit object id when this panel shows a commit version. */
  readonly revision?: string;
  /** The Git `show` face; only read when {@link revision} is set. */
  readonly git?: GitShowFace;
  readonly t: Translate;
  /**
   * Whether this panel is the active one.
   *
   * The view keeps a pane mounted per open panel and hides the inactive ones, so
   * the pane is the first place that knows a renderer is drawing for nobody.
   * Absent means visible.
   */
  readonly visible?: boolean;
  /**
   * The registry the client service exposes.
   *
   * Absent means the pane is mounted outside the service (a test, a probe); it
   * then uses a pane-local registry with the shipped renderers only.
   */
  readonly renderers?: RendererRegistry;
  /**
   * The shared draft store.
   *
   * The toolbar reads it to paint the save affordance; it never acquires a
   * session here, because a file whose renderer keeps no draft must not gain one
   * just because a toolbar wanted to offer a button.
   */
  readonly documents?: DocumentStore;
  /**
   * The document channel's whole-file opener for the pane's session.
   *
   * The read-only paged face falls back through it when an outside absolute
   * file's workspace read refuses; absent leaves the pane on the refusal.
   */
  readonly openDocument?: OpenDocument;
  /**
   * Follows a symbolic link the workspace service refused, and reveals a real
   * address on the desktop.
   *
   * Absent keeps the refusal the workspace service already gave, and leaves the
   * failure block without a reveal move.
   */
  readonly locate?: AddressLocator;
  /**
   * The authorized channel behind the breadcrumb flyout outside the workspace.
   *
   * Undefined means this host has no consent door, and an absolute path keeps
   * its non-interactive crumb row rather than a flyout that can only fail.
   */
  readonly external?: PreviewCrumbsExternal;
  /**
   * Opens a file beside the one on screen.
   *
   * The sibling flyout is the caller's gesture, not this pane's: only the view
   * owns the panel stack, so the pane asks rather than acting. Absent means the
   * breadcrumb stays a label.
   */
  readonly onOpenPeer?: (path: string, kind: "file" | "directory") => void;
  /**
   * Opens something a reference in the body named.
   *
   * A follow gesture is the reader's, not this pane's: only the view owns the
   * panel stack and the tree, so the pane resolves the target and asks. Absent
   * means the body is offered no follow gesture, which is what a probe mount
   * gets.
   */
  readonly onOpenReference?: (path: string, kind: "file" | "directory", absolute: boolean) => void;
  /**
   * Where this panel's reader stopped last time.
   *
   * The host unmounts the view on a conversation switch, so the panel stack
   * survives but the DOM does not. The session's memory carries the page and the
   * pixel offset in, and {@link PreviewPaneProps.onScrollChange} carries them
   * back out. Read once at mount: the pane tracks its own place afterwards.
   */
  readonly initialScroll?: PreviewScrollMemory;
  /** Reports a changed place so the next mount of this panel can hand it back. */
  readonly onScrollChange?: (memory: PreviewScrollMemory) => void;
  /**
   * One selection-restore request, delivered once per nonce.
   *
   * The view hands it to the pane whose key it names; the pane waits for the
   * body's quote source, turns to the page containing `from` when the source
   * is paged, and restores the range exactly once.
   */
  readonly quoteRequest?: QuoteRequest;
  /**
   * Write the quoted selection into the composer, the view's half of the menu.
   *
   * The pane reports the facts; the view owns the composer facade and decides
   * the record's path and absoluteness, because it holds the panel the body
   * belongs to.
   */
  readonly onQuoteReference?: (facts: QuoteSelection) => void;
  /** What the composer can take, read when the quote menu opens. */
  readonly quoteInputTarget?: () => ReferenceTargetFacts | undefined;
  /** A paste the clipboard refused; the view says so in its notice bar. */
  readonly onQuotePasteFailure?: () => void;
  /**
   * The annotation save channel, bound to this session.
   *
   * Absent on hosts that predate the endpoint: the surface's finish action
   * then stays disabled with its reason rather than offering a save that
   * cannot land.
   */
  readonly saveAnnotation?: SaveAnnotation;
  /**
   * Report a saved annotation's absolute path.
   *
   * The view owns the composer facade, so the chip write and the success
   * notice happen there; the pane keeps the save, the clipboard and the exit.
   */
  readonly onAnnotationSaved?: (absolutePath: string) => void;
}

/** Copy this pane owns; the entry merges it into the package namespace. */
export const PREVIEW_COPY = {
  zh: {
    // The address policy's own words: the failure block labels its actions with
    // those keys, so the label and the move cannot drift apart.
    ...FS_ADDRESS_ZH,
    ...PREVIEW_CRUMBS_COPY.zh,
    "preview.crumbs.unavailable": "提交版本的路径没有同级面板",
    "preview.save": "保存",
    "preview.saving": "保存中…",
    "preview.saveFailed": "保存失败：{message}",
    "preview.saveUnavailable": "当前部署没有提供保存通道",
    "preview.saveNotReady": "文档还没有读取完成",
    "preview.saveBusy": "正在保存，请稍候",
    "preview.conflict.title": "磁盘文件已变化",
    "preview.conflict.hint": "你的草稿还在内存里，没有被覆盖。",
    "preview.conflict.reload": "重新载入",
    "preview.conflict.discard": "确认丢弃草稿",
    "preview.conflict.discardedTitle": "已载入磁盘版本",
    "preview.conflict.discardedHint": "被丢弃的草稿还留在内存里，可以恢复。",
    "preview.conflict.restore": "恢复草稿",
    "preview.conflict.copy": "复制草稿",
    "preview.conflict.copied": "已复制",
  },
  en: {
    ...FS_ADDRESS_EN,
    ...PREVIEW_CRUMBS_COPY.en,
    "preview.crumbs.unavailable": "Commit versions expose no sibling panels",
    "preview.save": "Save",
    "preview.saving": "Saving…",
    "preview.saveFailed": "Save failed: {message}",
    "preview.saveUnavailable": "This deployment exposes no save channel",
    "preview.saveNotReady": "The document has not been read yet",
    "preview.saveBusy": "A save is already running",
    "preview.conflict.title": "The file changed on disk",
    "preview.conflict.hint": "Your draft is still in memory; it was not overwritten.",
    "preview.conflict.reload": "Reload",
    "preview.conflict.discard": "Discard draft",
    "preview.conflict.discardedTitle": "The on-disk version is loaded",
    "preview.conflict.discardedHint": "The discarded draft is still in memory; you can restore it.",
    "preview.conflict.restore": "Restore draft",
    "preview.conflict.copy": "Copy draft",
    "preview.conflict.copied": "Copied",
  },
} as const;

const NO_SUBSCRIBE = (): (() => void) => () => undefined;
const NO_DRAFT = (): undefined => undefined;
/** A pane mounted without a stack still renders the crumb row; it just cannot act. */
const noopOpenPeer = (): void => undefined;

/**
 * Whether the clipboard can be read at all right now.
 *
 * Only the API's presence is knowable before a gesture; a permission refusal
 * surfaces on the first read and is remembered afterwards, so the menu's paste
 * row degrades from enabled to explained rather than promising and failing.
 * @returns whether `readText` exists to call.
 */
function clipboardReadAvailable(): boolean {
  return (
    typeof navigator !== "undefined" &&
    navigator.clipboard !== undefined &&
    typeof navigator.clipboard.readText === "function"
  );
}

/**
 * The human half of a refused save, without the sentence it is embedded in.
 *
 * The pane wraps it in "save failed" and the close bar wraps it in "the panel
 * stays open"; only this function knows which codes have their own wording.
 * @param code - the transport or session failure code.
 * @param message - the backend message, when it sent one.
 * @param t - the explorer's translator.
 * @returns one short reason.
 */
export function saveFailureReason(code: string, message: string, t: Translate): string {
  switch (code) {
    case "unavailable":
      return t("preview.saveUnavailable");
    case "not-ready":
    case "closed":
      return t("preview.saveNotReady");
    case "busy":
      return t("preview.saveBusy");
    default:
      return message === "" ? code : message;
  }
}

/**
 * Spell bytes as base64 without overflowing the call stack.
 *
 * `String.fromCharCode(...bytes)` spreads the whole array as arguments, which
 * a multi-megabyte PNG blows past; one 32 KiB chunk per call stays under every
 * engine's argument limit, and `btoa` then encodes the assembled binary string.
 * @param bytes - the exported PNG.
 * @returns the base64 text the save endpoint decodes.
 */
export function bytesToBase64(bytes: Uint8Array): string {
  const CHUNK = 0x8000;
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + CHUNK));
  }
  return btoa(binary);
}

type PreviewMode = "reading" | "source";

/** What the pane knows about the renderer chosen for its path. */
type RendererState =
  | { readonly status: "idle" }
  | { readonly status: "loading"; readonly contribution: RendererContribution }
  | { readonly status: "ready"; readonly contribution: RendererContribution; readonly module: RendererModule }
  | { readonly status: "failed"; readonly contribution: RendererContribution; readonly failure: PreviewFailure };

const IDLE_RENDERER: RendererState = { status: "idle" };

/**
 * Suffixes the built-in Markdown reader claims.
 *
 * Derived from the catalogue rather than listed: this was the third copy of the
 * same list, and a copy is what let the reader and the highlighter disagree
 * about whether `.mdx` is markdown.
 */
const MARKDOWN_EXTENSIONS: readonly string[] = (BY_ID.get("markdown")?.extensions ?? []).filter(
  extension => extension.startsWith(".") && !/[*?[\]]/u.test(extension),
);

/**
 * The rows whose files are plain text and will never have a grammar.
 *
 * Two kinds qualify: the explicit plaintext row (`.txt`, `.text`, and the
 * `LICENSE` / `README` / `CHANGELOG` names) and the backlog rows, which are
 * deliberately monochrome because no grammar covers them. The excluded rows are
 * not here: they have no file entry of their own, so nothing can open as them.
 */
const PLAINTEXT_ROWS = ALL_LANGUAGES.filter(row => row.id === "plaintext" || row.disposition === "backlog");

/**
 * The suffixes these rows own, minus the ones that are not suffixes.
 *
 * `*.log.?` is a wildcard upstream wrote into the extensions column; it can never
 * match a real name and the registry does not do globs, so it is dropped rather
 * than registered as a literal that would never fire.
 */
const PLAINTEXT_EXTENSIONS: readonly string[] = [
  ...new Set(PLAINTEXT_ROWS.flatMap(row => row.extensions).filter(extension => !/[*?[\]]/u.test(extension))),
];

/**
 * The exact filenames these rows own: `Makefile`, `LICENSE`, `COMMIT_EDITMSG`.
 *
 * Derived from the same rows as the suffixes, so the two cannot disagree about
 * what counts as plain text.
 */
const PLAINTEXT_NAMES: readonly string[] = [...new Set(PLAINTEXT_ROWS.flatMap(row => row.filenames))];

/** Priority of the plaintext renderer: below the readers that name a language, above the catch-all. */
const PLAINTEXT_RENDERER_PRIORITY = -100;

/**
 * Priority of the built-in source viewer.
 *
 * It is the catch-all, so it has to lose to every contribution that names what
 * it claims: the family viewers and the Markdown reader ship with priority 0,
 * and a plugin that wants to take a format over declares a positive priority.
 */
const SOURCE_RENDERER_PRIORITY = -1000;

/**
 * The built-in source renderer's id.
 *
 * Named once because the pane compares against it: the language-chunk branch
 * replaces this renderer and only this one, so a plugin's claim or the markdown
 * reader is never overruled by it.
 */
const SOURCE_RENDERER_ID = "builtin.source";

/**
 * The image types the editing entry accepts.
 *
 * Bitmaps only: svg is vector source, and rasterizing it to annotate would
 * lose its semantics and its size, so the family's svg member stays read-only.
 * The MIME spellings come from the shared image catalogue, the same source the
 * family surface wraps its bytes in.
 */
const ANNOTATE_MIMES: ReadonlySet<string> = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/bmp",
  "image/x-icon",
]);

/** The block every path paints when the reader for that path cannot read it. */
function UnavailableBody({ t, revision }: { readonly t: Translate; readonly revision?: string }) {
  return (
    <div className="fx-empty" data-testid="fs-preview-unavailable">
      <strong>{t("preview.unavailable.title")}</strong>
      <span>{t(revision === undefined ? "preview.unavailable.description" : "preview.commitUnavailable.description")}</span>
    </div>
  );
}

/**
 * The first line of the page on screen, for the first-line tier.
 *
 * Only the first page answers: a shebang is evidence about the file, while the
 * first line of page two is just the next line of the same file. Returning
 * undefined past page one keeps the tier from guessing.
 * @param snapshot - the held page.
 * @returns the page's first line, or undefined when this is not the first page.
 */
function snapshotFirstLine(snapshot: { readonly offset: number; readonly text: string }): string | undefined {
  if (snapshot.offset !== 1) return undefined;
  return snapshot.text.split(/\r?\n/u, 1)[0];
}

/**
 * Mount one read-only editor and keep it across page changes.
 *
 * The editor is created once per (chunk, path); a page change is a document
 * replacement plus a gutter renumber, not a destroy/rebuild. If the editor
 * throws (an embedding without a measurable viewport, a DOM the host replaced
 * under us), the same page stays readable as plain text.
 *
 * Two editors can end up here, and only one of them is ever fetched. A file
 * whose language ships its own chunk is drawn by that chunk, which carries the
 * grammar and the editor together; everything else uses the monochrome editor
 * from the preview chunk. The language chunk is preferred because a grammar
 * cannot cross a bundle boundary: each chunk inlines its own CodeMirror core, so
 * an extension built in one chunk is rejected by an editor built in another.
 */
function CodeSurface({
  chunk,
  text,
  path,
  offset,
  find,
  quote,
}: {
  /** The monochrome editor, or null while it is still loading. */
  readonly chunk: PreviewChunkModule | null;
  readonly text: string;
  readonly path: string;
  readonly offset: number;
  readonly find?: FindSourceSink;
  readonly quote?: QuoteSourceSink;
}) {
  const host = useRef<HTMLDivElement>(null);
  const handle = useRef<CodePreviewHandle | null>(null);
  const pageText = useRef(text);
  pageText.current = text;
  // The page on screen right now, for the language chunk to catch up to when it
  // finally arrives. A ref rather than a dependency: re-running the fetch effect
  // on every page turn would refetch a chunk that is already in flight.
  const pageOffset = useRef(offset);
  pageOffset.current = offset;
  const pagePath = useRef(path);
  pagePath.current = path;
  // The page the handle's document actually holds, which lags the page on
  // screen while a chunk is still mounting or an update has not run yet. A
  // restore may only be spent once the two agree.
  const handlePage = useRef<number | null>(null);
  const [failed, setFailed] = useState(false);

  // The quote channel is read through a ref so the mount effects keep their
  // dependency lists: a menu report must reach the current sink even though
  // the editor is not rebuilt when the channel identity changes.
  const quoteRef = useRef(quote);
  quoteRef.current = quote;
  const quoteOption = useMemo(
    () =>
      quote === undefined
        ? undefined
        : { menu: (anchor: { x: number; y: number }, facts: QuoteSelection) => quoteRef.current?.menu(anchor, facts) },
    [quote],
  );

  // A restore that arrives before the editor can answer waits here: the
  // language chunk mounts asynchronously, and the page a quote names may still
  // be in flight. It carries the page and path it was asked for, and is spent
  // only when that exact page is on screen AND the handle's document is that
  // page — a mount or update still in flight must not consume it against the
  // wrong page, and a file swap drops it rather than selecting a stranger.
  const pendingQuote = useRef<{ from: number; to: number; offset: number; path: string } | null>(null);
  const applyPendingQuote = (): void => {
    const pending = pendingQuote.current;
    if (pending === null) return;
    if (pending.path !== pagePath.current) {
      pendingQuote.current = null;
      return;
    }
    const current = handle.current;
    if (current === null || pageOffset.current !== pending.offset || handlePage.current !== pending.offset) return;
    pendingQuote.current = null;
    // Whole-document lines become page-local lines, then page-text offsets.
    // The clamp is lineRangeOffsets': a range that ran past the page selects
    // what the page holds rather than throwing.
    const base = pending.offset;
    const { from, to } = lineRangeOffsets(pageText.current, pending.from - base + 1, pending.to - base + 1);
    current.revealRange(from, to);
  };
  // A language chunk may be the only editor this file ever gets, so the surface
  // must be able to draw without the preview chunk having arrived.
  //
  // The first line is only offered on the first page: it is how a suffixless file
  // says what it is (a shebang), and page two's first line is just the next line
  // of the same file, which would be a guess rather than evidence.
  const firstLine = offset === 1 ? text.split(/\r?\n/u, 1)[0] : undefined;
  const descriptor = matchLanguage(path, firstLine);
  const languageId = descriptor?.id ?? null;
  const languageChunked = languageId !== null && hasLanguageChunk(languageId);

  useEffect(() => {
    setFailed(false);
  }, [chunk, path]);

  // The monochrome editor, mounted only when no language chunk will draw this
  // file. Mounting it first and replacing it later would flash an unstyled
  // document over a styled one.
  useEffect(() => {
    const element = host.current;
    if (chunk === null || element === null || languageChunked) return;
    try {
      const created = chunk.mountCodePreview(element, {
        text,
        path,
        offset,
        ...(quoteOption === undefined ? {} : { quote: quoteOption }),
      });
      handle.current = created;
      handlePage.current = offset;
      applyPendingQuote();
      return () => {
        created.destroy();
        // Only drop the handle if it is still this editor: a language chunk may
        // have replaced it already, and clearing it here would orphan that one.
        if (handle.current === created) {
          handle.current = null;
          handlePage.current = null;
        }
      };
    } catch {
      setFailed(true);
      return;
    }
    // Page text and offset are applied by the update effect below; rebuilding
    // the editor on every page would drop its scroll and selection state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chunk, path, languageChunked]);

  // The language chunk, which mounts its own editor. The token makes a late
  // arrival harmless: a reader who switched files mid-fetch must not get the
  // previous file drawn here, and the language is re-derived on arrival rather
  // than trusted from the fetch start.
  useEffect(() => {
    const element = host.current;
    if (element === null || !languageChunked) return;
    let live = true;
    /** The editor this effect mounted, so cleanup only destroys its own. */
    let mine: CodePreviewHandle | null = null;
    loadLanguageChunk(languageId).then(
      module => {
        if (!live) return;
        // Re-derive rather than trust the id captured above: the path or the
        // first line can change between the fetch starting and the module
        // landing, and the answer must describe the file on screen.
        const current = matchLanguage(path, pageOffset.current === 1 ? pageText.current.split(/\r?\n/u, 1)[0] : undefined);
        if (current?.id !== languageId) return;
        try {
          // Read the page from the refs, not from the closure: the reader may have
          // turned the page while the chunk was in flight, and mounting the page
          // that was showing when the fetch started would show stale text.
          const created = module.mount(
            element,
            { text: pageText.current, path, offset: pageOffset.current, ...(quoteOption === undefined ? {} : { quote: quoteOption }) },
            languageId,
          );
          mine = created;
          handle.current?.destroy();
          handle.current = created;
          handlePage.current = pageOffset.current;
          applyPendingQuote();
        } catch {
          // A chunk that cannot mount leaves the page to the plain-text fallback,
          // which is a readable page; the reader is not told about a failure that
          // costs them nothing.
          setFailed(true);
        }
      },
      // A chunk that never arrives falls back the same way. Reporting it would
      // put an error over text that is fine. Nothing is mounted here, so the
      // plain-text branch below is what the reader gets.
      () => {
        if (live) setFailed(true);
      },
    );
    return () => {
      live = false;
      // Destroy what this effect created: switching to a file with no chunk
      // mounts a monochrome editor into the same host, and leaving this one alive
      // would stack two editors and orphan this handle.
      mine?.destroy();
      if (handle.current === mine) {
        handle.current = null;
        handlePage.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [languageChunked, languageId, path]);

  useEffect(() => {
    const current = handle.current;
    if (current !== null) {
      current.update(text, offset);
      handlePage.current = offset;
    }
    // A quote may have been waiting for this page: the pane turns to the page
    // the range names, and the selection lands once the editor holds it.
    applyPendingQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, offset, chunk]);

  // The editor answers in page-text offsets because its document is that text:
  // this shipped viewer is always mounted over one page, unlike the editable
  // bodies another plugin contributes. The scope says so, so the counter names
  // the page instead of promising the whole file.
  useEffect(() => {
    if (find === undefined || failed) return;
    find.register({
      scope: "page",
      text: () => pageText.current,
      select: (from, to) => handle.current?.revealRange(from, to),
      clear: () => handle.current?.clearSelection(),
    });
    return () => find.register(null);
  }, [find, failed]);

  // Publish the quote source. Registration does not wait for the editor: the
  // menu must be reportable as soon as the body is on screen, and a restore
  // that arrives early waits in pendingQuote until the handle can answer.
  useEffect(() => {
    if (quote === undefined || failed) return;
    const factsOf = (): QuoteSelection =>
      handle.current?.selection?.() ?? { fromLine: pageOffset.current, toLine: pageOffset.current, empty: true };
    quote.register({
      scope: "page",
      selection: factsOf,
      copy: () => {
        // Line-granular, the same unit the quote anchors: this surface holds a
        // page and reports lines, so the copy names the lines the menu showed.
        const facts = factsOf();
        const lines = pageText.current.split("\n");
        const base = pageOffset.current;
        const from = Math.min(Math.max(1, facts.fromLine - base + 1), lines.length);
        const to = Math.min(Math.max(from, facts.toLine - base + 1), lines.length);
        void writeClipboard(lines.slice(from - 1, to).join("\n"));
      },
      selectAll: () => handle.current?.revealRange(0, pageText.current.length),
      revealLines: (from, to) => {
        // The pane only asks once the snapshot holds the target page, so the
        // page on screen now is the page this restore is for; the wait is for
        // the editor to catch up to it, not for another turn.
        pendingQuote.current = { from, to, offset: pageOffset.current, path: pagePath.current };
        applyPendingQuote();
      },
    });
    return () => quote.register(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quote, failed]);

  // No editor and no pending fetch means nothing would ever mount, so the page
  // itself is the body. This is the state the surface used to render as an empty
  // host: a file whose renderer was pinned to the monochrome module but whose own
  // language has no block, and a first-line-routed file turned past page one where
  // the evidence disappears and the language editor is torn down.
  const editorPossible = !failed && (languageChunked || chunk !== null);
  if (!editorPossible) {
    return (
      <pre className="fx-pre" data-testid="fs-preview-plain">
        {text}
      </pre>
    );
  }
  return (
    <div
      className="fx-code-host"
      ref={host}
      data-testid="fs-preview-code"
      data-renderer={languageChunked ? languageId : (chunk?.renderer ?? "plain")}
    />
  );
}

/**
 * The body a text file keeps when its renderer is still loading or failed.
 *
 * Both built-in text renderers resolve to the same chunk, so this is what they
 * degrade to while it is in flight and after it fails: the reader always gets
 * a page, never a spinner over text the pane already holds.
 */
function FallbackTextBody({ page, path, mode }: RendererBodyProps) {
  const text = page?.text ?? "";
  if (mode === "reading" && isMarkdownFile(path)) {
    return (
      <div className="fx-preview-read" data-testid="fs-preview-markdown" data-renderer="fallback">
        {renderMarkdown(text)}
      </div>
    );
  }
  return (
    <pre className="fx-pre" data-testid="fs-preview-plain">
      {text}
    </pre>
  );
}

/** The built-in Markdown body: reading mode upgrades to GFM once the chunk is in. */
function createMarkdownRenderer(chunk: PreviewChunkModule): RendererModule {
  function MarkdownBody({ page, path, mode, find, quote, t }: RendererBodyProps) {
    if (mode === "reading") {
      return (
        <div className="fx-preview-read" data-testid="fs-preview-markdown" data-renderer="gfm">
          <chunk.MarkdownView text={page?.text ?? ""} t={t} />
        </div>
      );
    }
    return <CodeSurface chunk={chunk} text={page?.text ?? ""} path={path} offset={page?.offset ?? 1} find={find} quote={quote} />;
  }
  return { Body: MarkdownBody, renderer: chunk.renderer };
}

/**
 * The plaintext body: the page as text, with a line-number gutter.
 *
 * No editor and no chunk. A file that is only ever plain text does not need a
 * parser, and the monochrome editor costs 132 KB of preview chunk to draw it. The
 * gutter carries the page's absolute line numbers, the same contract the editor's
 * gutter keeps, so page two starts at 201 rather than at 1.
 */
function PlainTextBody({ page, find }: RendererBodyProps) {
  const text = page?.text ?? "";
  const offset = page?.offset ?? 1;
  // `split` on a trailing newline yields a final empty string; dropping it keeps
  // the gutter from numbering a line that does not exist.
  const lines = text === "" ? [] : text.replace(/\n$/u, "").split("\n");
  const pageText = useRef(text);
  pageText.current = text;

  // The find bar counts against this page's text. There is no selection to drive
  // here, so `select` and `clear` are no-ops: the bar still counts and highlights
  // through its own layer, which is what the plain-text fallback has always done.
  useEffect(() => {
    if (find === undefined) return;
    find.register({
      scope: "page",
      text: () => pageText.current,
      select: () => undefined,
      clear: () => undefined,
    });
    return () => find.register(null);
  }, [find]);

  return (
    <div className="fx-plaintext" data-testid="fs-preview-plaintext">
      <div className="fx-plaintext-gutter" data-testid="fs-preview-plaintext-gutter" aria-hidden="true">
        {lines.map((_line, index) => (
          <span key={index}>{offset + index}</span>
        ))}
      </div>
      <pre className="fx-plaintext-body">{text}</pre>
    </div>
  );
}

/**
 * The plaintext renderer module.
 *
 * Returned synchronously by the contribution's `load`, which is the point: this
 * renderer must never reach a chunk loader.
 */
function createPlaintextRenderer(): RendererModule {
  return { renderer: "plaintext", Body: PlainTextBody };
}

/** The built-in source body: read-only CodeMirror over the held page. */
function createSourceRenderer(chunk: PreviewChunkModule): RendererModule {
  function SourceBody({ page, path, find, quote }: RendererBodyProps) {
    return <CodeSurface chunk={chunk} text={page?.text ?? ""} path={path} offset={page?.offset ?? 1} find={find} quote={quote} />;
  }
  return { Body: SourceBody, renderer: chunk.renderer };
}

/**
 * The source body for a file whose language chunk draws it.
 *
 * It exists so the pane can name a renderer without fetching the preview chunk:
 * `loadRenderer` needs a module to resolve to, and the language chunk is the one
 * that will actually mount. `chunk` is null because there is no monochrome
 * editor to hand over; `CodeSurface` takes the language branch from the path.
 */
const MONOCHROME_MODULE: RendererModule = {
  Body: ({ page, path, find, quote }: RendererBodyProps) => (
    <CodeSurface chunk={null} text={page?.text ?? ""} path={path} offset={page?.offset ?? 1} find={find} quote={quote} />
  ),
  // Named for what it is rather than for the engine: the entry bundle must not
  // contain the string "codemirror" at all, because that is how the build proves
  // no editor leaked into it.
  renderer: "plain",
};

/**
 * One binary family's body.
 *
 * The pane already paints its "unavailable" block when the host cannot read
 * bytes; the body repeats that guard because a plugin may mount it directly,
 * and a family viewer does nothing useful without bytes.
 */
function FamilyBody({
  chunk,
  path,
  sessionId,
  files,
  t,
  visible,
  locate,
  annotate,
}: RendererBodyProps & { readonly chunk: FamilyChunkModule }) {
  // The reader owns the link policy, so the surface's own buffers are followed
  // by the same rule as the file the pane opened: only a refused link crosses,
  // and only when the locator says it lands on a file.
  const readFile = useMemo(() => createByteReader(files, locate), [files, locate]);
  if (sessionId === undefined || readFile === undefined) return <UnavailableBody t={t} />;
  return (
    <chunk.FamilyView
      path={path}
      sessionId={sessionId}
      readFile={readFile}
      t={t}
      visible={visible}
      annotate={annotate}
      onCopyPath={writeClipboard}
    />
  );
}

/** The built-in body for one binary family. */
function createFamilyRenderer(chunk: FamilyChunkModule): RendererModule {
  return { Body: props => <FamilyBody chunk={chunk} {...props} />, renderer: chunk.renderer };
}

/**
 * The renderers this package ships.
 *
 * They are registered into the same registry a plugin registers into, so "no
 * plugin installed" is the registry's own answer rather than a second branch in
 * the pane. Each `load()` goes through `preview-chunk.ts`, which is what keeps
 * CodeMirror, react-markdown and the three engines out of the entry bundle.
 * @returns the contributions, in registration order.
 */
export function createBuiltinRenderers(): readonly RendererContribution[] {
  return [
    {
      id: "builtin.markdown",
      label: "Markdown",
      match: { extensions: [...MARKDOWN_EXTENSIONS] },
      priority: 0,
      // Reads the page the pane holds, so a commit version gets the same GFM
      // reader the working tree does.
      pageOnly: true,
      load: () => loadPreviewChunk().then(createMarkdownRenderer),
    },
    {
      id: "builtin.plaintext",
      label: "纯文本",
      match: { extensions: [...PLAINTEXT_EXTENSIONS], names: [...PLAINTEXT_NAMES] },
      priority: PLAINTEXT_RENDERER_PRIORITY,
      pageOnly: true,
      // Synchronous on purpose: this renderer draws text and needs no chunk, so
      // it must not touch a loader even to resolve an already-cached module.
      load: () => Promise.resolve(createPlaintextRenderer()),
    },
    {
      id: SOURCE_RENDERER_ID,
      label: "源码",
      match: {},
      priority: SOURCE_RENDERER_PRIORITY,
      pageOnly: true,
      load: () => loadPreviewChunk().then(createSourceRenderer),
    },
    ...(Object.keys(FAMILY_CHUNKS) as PreviewFamily[]).map(family => ({
      id: `builtin.family.${family}`,
      label: family,
      match: { families: [family] },
      priority: 0,
      load: () => loadFamilyChunk(family).then(createFamilyRenderer),
    })),
  ];
}

/** The pane-local registry, for a mount no client service reached. */
let paneRegistry: RendererRegistry | undefined;

/**
 * The registry a bare mount uses.
 *
 * Built once per module: a pane mounted per open file would otherwise register
 * a copy of the built-in table per tab.
 */
function fallbackRegistry(): RendererRegistry {
  if (paneRegistry !== undefined) return paneRegistry;
  const registry = createRendererRegistry();
  for (const contribution of createBuiltinRenderers()) registry.register(contribution);
  paneRegistry = registry;
  return registry;
}

/**
 * Render one selected file.
 * @param props - session, file face, selected path, translator and registry.
 * @returns the preview column.
 */
export function PreviewPane({
  sessionId,
  files,
  path,
  revision,
  git,
  t,
  visible = true,
  renderers,
  documents,
  openDocument,
  locate,
  external,
  onOpenPeer,
  onOpenReference,
  initialScroll,
  onScrollChange,
  quoteRequest,
  onQuoteReference,
  quoteInputTarget,
  onQuotePasteFailure,
  saveAnnotation,
  onAnnotationSaved,
}: PreviewPaneProps) {
  const reader = useMemo(() => {
    const base =
      revision === undefined
        ? createPreviewReader(files, sessionId)
        : git === undefined || sessionId === undefined
          ? undefined
          : createGitPreviewReader(git, sessionId, revision);
    if (base === undefined) return undefined;
    // An outside absolute file's paged read can refuse where the document
    // channel succeeds; the fallback cuts pages from the whole document.
    const sessionOpen =
      openDocument === undefined || sessionId === undefined ? undefined : (path: string, signal?: AbortSignal) => openDocument(sessionId, path, signal);
    const paged = outsideDocumentReader(base, sessionOpen);
    // A commit version is read from the object store, which has no link to follow.
    return revision !== undefined || locate === undefined ? paged : followSymlinkReader(paged, locate, sessionOpen);
  }, [files, sessionId, revision, git, locate, openDocument]);
  const byteReader = useMemo(() => (revision === undefined ? createByteReader(files) : undefined), [files, revision]);
  const registry = renderers ?? fallbackRegistry();
  // Resolved once per mount: the pane is created per open file, so the family
  // cannot change under a mounted loader.
  const family = path === undefined ? null : familyOf(path);
  const binary = family !== null;
  // A commit version's bytes belong to the Git object store. Reading them
  // through the workspace file service would show the working tree under the
  // same name, so a revision panel has no byte source on purpose.
  const byteSource =
    revision === undefined && sessionId !== undefined && byteReader !== undefined
      ? { sessionId, readFile: byteReader }
      : null;
  // Editing is offered only where it can actually run: a bitmap of the working
  // tree (a commit version has no byte source) that the file service can read.
  const annotateEligible =
    family === "image" &&
    revision === undefined &&
    byteSource !== null &&
    path !== undefined &&
    ANNOTATE_MIMES.has(mimeFor(path) ?? "");

  const [loader, setLoader] = useState<PreviewLoader | null>(null);
  const [snapshot, setSnapshot] = useState<PreviewSnapshot>(IDLE_PREVIEW);
  const [rendererState, setRendererState] = useState<RendererState>(IDLE_RENDERER);
  const [rendererRevision, setRendererRevision] = useState(0);
  const [rendererAttempt, setRendererAttempt] = useState(0);
  // One module promise per contribution object. The resolution effect re-runs
  // whenever the page's first-line evidence changes — every turn past page one
  // drops it — and a freshly built module carries a new Body identity: React
  // would remount the body and destroy the editor (with a quote selection
  // already restored into it) although the winner never changed. Keyed by the
  // contribution object, so a re-registration loads again; rejections are
  // dropped, so a retry does the same.
  const rendererModules = useRef(new Map<RendererContribution, Promise<RendererModule>>());
  // Bumped whenever a body changes what it can answer for, so a query typed
  // before the answer existed is counted again instead of staying stale.
  const [findRevision, setFindRevision] = useState(0);
  const [mode, setMode] = useState<PreviewMode>("reading");
  const [copied, setCopied] = useState(false);
  const [draftCopied, setDraftCopied] = useState(false);
  // A binary file has no page, so the follow that names its target lives here.
  // The whole answer is kept, not only the path: a target that is not a file
  // has to reach the failure block as a link, so the block can name what it
  // points at instead of reading the target and reporting a generic refusal.
  const [binaryLink, setBinaryLink] = useState<LocatedAddress | undefined>(undefined);
  // The reload button becomes a confirmation before it drops a dirty draft.
  const [discardArmed, setDiscardArmed] = useState(false);
  // The find bar is a transient surface: opening it is the only state it keeps.
  const [finding, setFinding] = useState(false);
  // Editing is pane state, the strokes are the surface's: leaving edit mode
  // unmounts the surface and the ops go with it (a disclosed v1 boundary).
  const [annotating, setAnnotating] = useState(false);
  const [annotateModule, setAnnotateModule] = useState<AnnotateChunkModule | null>(null);
  const [annotateNotice, setAnnotateNotice] = useState<string | null>(null);
  const bodyHost = useRef<HTMLDivElement>(null);
  // Whichever body published a find source; null means the DOM reading of
  // `.fx-preview-body` is the answer, which is what the shipped fallback
  // renderers need and what every editor body deliberately overrides.
  const editorSurface = useRef<FindSurface | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const draftCopyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // The last recovery move's outcome, shown under the failure block. Kept as
  // text rather than a bar: the block is where the reader is looking.
  const [failureNotice, setFailureNotice] = useState<string | undefined>(undefined);

  /**
   * The recovery moves the failure block may offer.
   *
   * A refused link whose target is a folder or is gone will refuse again, so
   * the block gets the address and the moves that can change something instead
   * of a retry. Each move appears only when this pane can perform it: opening a
   * folder needs the file view seam, the desktop reveal needs the session-bound
   * channel, and the copy always works because the pane owns the clipboard.
   */
  const failureActions = useMemo((): readonly PreviewFailureAction[] => {
    const failure = snapshot.status === "failed" ? snapshot.failure : undefined;
    const actions = readAddressActions(failure?.actions);
    if (failure?.address === undefined || failure.targetKind === undefined || actions.length === 0) return [];
    const reveal = locate?.reveal;
    const moves: PreviewFailureAction[] = [];
    for (const action of actions) {
      if (action.id === "open-directory") {
        const open = onOpenReference;
        if (open === undefined) continue;
        // The action carries the directory it opens. The workspace spelling is
        // display sugar and must never overwrite that target: a host that
        // remaps the root would otherwise send the button somewhere else.
        const target = action.path;
        moves.push({
          id: action.id,
          label: t(action.labelKey),
          run: () => open(target, "directory", isAbsolutePath(target)),
        });
        continue;
      }
      if (action.id === "reveal-parent") {
        if (reveal === undefined) continue;
        moves.push({
          id: action.id,
          label: t(action.labelKey),
          run: () => {
            void reveal(action.path).then(
              ok => setFailureNotice(t(ok ? "preview.link.revealed" : "preview.link.revealFailed")),
              () => setFailureNotice(t("preview.link.revealFailed")),
            );
          },
        });
        continue;
      }
      moves.push({
        id: action.id,
        label: t(action.labelKey),
        run: () => {
          void writeClipboard(action.path).then(ok =>
            setFailureNotice(t(ok ? "preview.link.copied" : "preview.link.copyFailed")),
          );
        },
      });
    }
    return moves;
  }, [snapshot, t, onOpenReference, locate]);

  // A new read starts a new story: yesterday's "copied" would otherwise sit
  // under a file the reader just switched to.
  useEffect(() => {
    if (snapshot.status !== "failed") setFailureNotice(undefined);
  }, [snapshot.status]);

  // The toolbar is a reader of the shared draft, never its owner: `peek` answers
  // only for a session a renderer already acquired, so a plain text or binary
  // file never grows a save button it cannot honour.
  const draft = useSyncExternalStore(
    documents?.subscribe ?? NO_SUBSCRIBE,
    () => (documents === undefined || sessionId === undefined || path === undefined
      ? NO_DRAFT()
      : documents.peek(sessionId, path)),
    NO_DRAFT,
  );
  const draftSession =
    documents === undefined || sessionId === undefined || path === undefined
      ? undefined
      : documents.find(sessionId, path);

  // A panel keeps one reading place across mounts. The body that scrolls is a
  // different box per renderer (the column itself, CodeMirror, a `<pre>`), so
  // the hook owns finding it and the pane only says which surface is on screen.
  const scrollReading = path !== undefined && !binary && isMarkdownFile(path) && mode === "reading";
  const scrollReady = binary
    ? rendererState.status === "ready"
    : snapshot.status === "ready" && (rendererState.status === "ready" || rendererState.status === "failed");
  const scrollStamp = [path ?? "", String(scrollReading), rendererState.status, snapshot.status].join("|");
  const scroll = usePreviewScrollMemory({
    hostRef: bodyHost,
    reading: scrollReading,
    ready: scrollReady,
    visible,
    stamp: scrollStamp,
    ...(initialScroll === undefined ? {} : { initial: initialScroll }),
    ...(onScrollChange === undefined ? {} : { onChange: onScrollChange }),
  });
  // Read once: a later parent render must not yank the loader to another page.
  const requestedOffset = useRef(initialScroll?.offset);
  // The page this mount has settled on. A change after mount is a page turn,
  // not a restore, and starts a fresh scroll offset at the top.
  const pageRef = useRef(initialScroll?.offset ?? 1);
  // Whether the panel was on screen last render, so "became visible" is a
  // tab switch and not every re-render while already showing.
  const wasVisible = useRef(visible);

  useEffect(() => {
    if (reader === undefined) {
      setLoader(null);
      return;
    }
    const created = createPreviewLoader({ files: reader, maxLines: PREVIEW_MAX_LINES });
    setLoader(created);
    return () => created.close();
  }, [reader]);

  useEffect(() => {
    if (loader === null) {
      setSnapshot(IDLE_PREVIEW);
      return;
    }
    setSnapshot(loader.getSnapshot());
    return loader.subscribe(() => setSnapshot(loader.getSnapshot()));
  }, [loader]);

  useEffect(() => {
    // A family file is read as bytes by its own renderer; asking the pager for
    // pages of it would spend a read to reach the host's binary refusal.
    if (loader === null || path === undefined || family !== null) return;
    void loader.open(path, requestedOffset.current);
  }, [loader, path, family]);

  useEffect(() => {
    // A hidden panel keeps the snapshot it failed with. Coming back to that tab
    // is the reader asking for the file again, so a stale "deleted" (a restart,
    // a transient read, an outside file whose channel has since caught up) gets
    // one honest retry instead of standing there forever.
    const becameVisible = visible && !wasVisible.current;
    wasVisible.current = visible;
    if (!becameVisible || loader === null || path === undefined || family !== null) return;
    if (loader.getSnapshot().status !== "failed") return;
    void loader.retry();
  }, [visible, loader, path, family]);

  useEffect(() => {
    // The page the pane holds is part of the panel's place, not just its pixel
    // offset: a conversation switch re-mounts the pane, and page one with the
    // old scrollTop would be a different place in the file.
    if (binary || snapshot.path !== path || snapshot.status !== "ready") return;
    if (pageRef.current === snapshot.offset) return;
    pageRef.current = snapshot.offset;
    scroll.rememberOffset(snapshot.offset);
    // A page turn paints a different slice of the file; the old pixel offset
    // would point at unrelated words, so the new page starts at the top.
    scroll.resetSurface();
  }, [binary, path, snapshot.status, snapshot.offset, snapshot.path, scroll]);

  useEffect(() => {
    if (!binary || path === undefined || locate === undefined) {
      setBinaryLink(undefined);
      return;
    }
    const controller = new AbortController();
    let alive = true;
    void (async () => {
      const located = await locate(path, controller.signal);
      if (alive && !controller.signal.aborted) setBinaryLink(located);
    })();
    return () => {
      alive = false;
      controller.abort();
    };
  }, [binary, path, locate]);

  useEffect(() => {
    setMode("reading");
    setCopied(false);
    setDiscardArmed(false);
    setAnnotating(false);
    setAnnotateNotice(null);
  }, [path]);

  // The tool surface is fetched on the first edit gesture, not on selection:
  // a reader who never annotates pays nothing for the canvas half. A failed
  // fetch exits editing with a reason; the loader does not cache rejections,
  // so the next gesture tries again.
  useEffect(() => {
    if (!annotating || !annotateEligible || annotateModule !== null) return;
    let alive = true;
    loadAnnotateChunk().then(
      module => {
        if (alive) setAnnotateModule(module);
      },
      () => {
        if (!alive) return;
        setAnnotating(false);
        setAnnotateNotice(t("preview.annotate.loadFailed"));
      },
    );
    return () => {
      alive = false;
    };
  }, [annotating, annotateEligible, annotateModule, t]);

  const exitAnnotate = useCallback((): void => {
    setAnnotating(false);
  }, []);

  // A refusal the surface cannot recover from (an over-size decode) ends the
  // edit and keeps the reason on screen; the plain preview is already back.
  const refuseAnnotate = useCallback((reason: string): void => {
    setAnnotating(false);
    setAnnotateNotice(reason);
  }, []);

  /**
   * Land the exported PNG, then the three-piece set: chip, clipboard, exit.
   *
   * A failed save keeps the edit mode and its strokes: the ops live in the
   * surface, and unmounting it on a refusal would discard the reader's work
   * along with the error. The chip write and the success notice belong to the
   * view, which owns the composer facade; the clipboard is the pane's own.
   */
  const finishAnnotation = useCallback(
    async (png: Uint8Array): Promise<void> => {
      if (saveAnnotation === undefined || path === undefined) return;
      const sourceName = path.split(/[\\/]/u).pop() ?? "image";
      const result = await saveAnnotation({ sourceName, dataBase64: bytesToBase64(png) });
      if (!result.ok) {
        const reason =
          result.code === "unavailable" ? t("annotate.finish.unwired") : result.message === "" ? result.code : result.message;
        setAnnotateNotice(t("preview.annotate.saveFailed").replace("{message}", reason));
        return;
      }
      onAnnotationSaved?.(result.absolutePath);
      void writeClipboard(result.absolutePath);
      setAnnotating(false);
    },
    [saveAnnotation, path, t, onAnnotationSaved],
  );

  useEffect(
    () => () => {
      if (copyTimer.current !== undefined) clearTimeout(copyTimer.current);
      if (draftCopyTimer.current !== undefined) clearTimeout(draftCopyTimer.current);
    },
    [],
  );

  // The bar goes away on its own; a stale "copied" label would otherwise greet
  // the next conflict as if the reader had already copied that draft.
  useEffect(() => {
    if (draft?.conflict === true) return;
    setDraftCopied(false);
    setDiscardArmed(false);
    if (draftCopyTimer.current !== undefined) clearTimeout(draftCopyTimer.current);
  }, [draft?.conflict]);

  useEffect(() => {
    // A late registration must be able to take over a pane that is already
    // open, so the pane re-resolves on every registry change instead of
    // freezing the answer it happened to see at mount.
    return registry.subscribe(() => setRendererRevision(value => value + 1));
  }, [registry]);

  // The renderer is fetched only for the winner of the synchronous match; a
  // losing contribution is never downloaded, whatever its priority.
  // The first-line evidence for this file, as a dependency rather than a value
  // read inside the effect: the page arrives asynchronously, and the effect has to
  // run again when it does or the first-line tier answers against an idle page.
  const firstLine = snapshot.path === path ? snapshotFirstLine(snapshot) : undefined;
  // An empty first line is not evidence: the loading snapshot carries the path but
  // no text yet, and answering the tier against "" would send the file to the
  // preview chunk before its own page lands.
  const evidence = firstLine === undefined || firstLine === "" ? undefined : firstLine;
  // Whether this file's page has landed, which is what the effect actually waits
  // for. It is a separate dependency because a blank first line leaves `evidence`
  // undefined both before and after the page arrives, so an evidence-only
  // dependency would never re-run and the renderer would stay idle.
  const pageSettled = snapshot.path === path && (snapshot.status === "ready" || snapshot.status === "failed");

  useEffect(() => {
    if (path === undefined) {
      setRendererState(IDLE_RENDERER);
      return;
    }
    // A commit version arrives through the Git `show` route: the pane holds its
    // text, but no renderer may reach a draft session or read working-tree bytes
    // for it. The query restricts the answer to renderers that draw that page,
    // so the shipped Markdown reader renders the commit's tables while a plugin
    // that owns an editable document stays out of the revision panel.
    const pageOnly = revision !== undefined;
    // A file with no suffix can only be routed by its first line, and that
    // evidence arrives with the page. Loading the preview chunk before then would
    // download it for a file that turns out to have a block of its own, so the
    // effect waits for this file's page rather than guessing.
    //
    // What it waits for is the page, not the evidence: a file whose first line is
    // blank has no evidence and never will, so waiting on evidence would leave the
    // renderer idle for good. A failed page counts as settled too, or the wait
    // would never end.
    const suffixless = !/[^/]\.[^/]+$/u.test(path);
    if (suffixless && !pageSettled) return;
    const winner = registry.resolve({ path, pageOnly });
    // A text file whose language ships its own chunk is drawn by that chunk, and
    // that chunk carries its own editor. Fetching the preview chunk as well
    // would download a second CodeMirror core whose extensions the language
    // chunk cannot accept, so the branch happens before `load()` is reached.
    //
    // Only the built-in source renderer is replaced. A plugin that claimed the
    // file keeps its claim, and markdown keeps the GFM reader, because both are
    // decisions the registry already made and this branch is not entitled to
    // overrule them.
    // The same three-tier question the surface asks, so the two agree on which
    // files are drawn by a block. Asking by suffix here would miss `Dockerfile`
    // and send it through the preview chunk first.
    // The evidence has to describe this file: a snapshot still holding the
    // previous file's page would answer the first-line tier for the wrong path,
    // and an idle snapshot would answer it for no path at all.
    const routed = matchLanguage(path, evidence);
    if (
      winner !== undefined &&
      winner.id === SOURCE_RENDERER_ID &&
      routed !== null &&
      hasLanguageChunk(routed.id)
    ) {
      setRendererState({ status: "ready", contribution: winner, module: MONOCHROME_MODULE });
      return;
    }
    const contribution = winner;
    if (contribution === undefined) {
      setRendererState(IDLE_RENDERER);
      return;
    }
    let modulePromise = rendererModules.current.get(contribution);
    if (modulePromise === undefined) {
      const selection = loadRenderer(registry, { path, pageOnly });
      if (selection === undefined) {
        setRendererState(IDLE_RENDERER);
        return;
      }
      const loaded = selection.module;
      rendererModules.current.set(contribution, loaded);
      loaded.catch(() => {
        if (rendererModules.current.get(contribution) === loaded) rendererModules.current.delete(contribution);
      });
      modulePromise = loaded;
    }
    let alive = true;
    setRendererState(current =>
      current.status === "ready" && current.contribution.id === contribution.id
        ? current
        : { status: "loading", contribution },
    );
    modulePromise.then(
      module => {
        if (alive) setRendererState({ status: "ready", contribution, module });
      },
      (error: unknown) => {
        if (alive) setRendererState({ status: "failed", contribution, failure: classifyPreviewFailure(error) });
      },
    );
    return () => {
      alive = false;
    };
    // `evidence` is the dependency that makes the first-line tier re-run when the
    // page lands: without it the effect answered once against an idle snapshot,
    // fetched the preview chunk, and only then discovered the file routes to a
    // block.
  }, [registry, path, revision, rendererRevision, rendererAttempt, evidence, pageSettled]);

  if (path === undefined) {
    return (
      <section className="fx-preview" data-testid="fs-preview" data-state="empty">
        <div className="fx-empty fx-preview-empty" data-testid="fs-preview-empty">
          <strong>{t("preview.empty.title")}</strong>
          <span>{t("preview.empty.description")}</span>
        </div>
      </section>
    );
  }

  const commitBinary = binary && revision !== undefined;
  const page = describePage(snapshot);
  const shownPath = snapshot.linkPath ?? path;
  const linkTarget = binary ? binaryLink?.absolutePath : snapshot.linkTarget;
  // A commit version lives in the object store and has no directory to list,
  // so its crumb row stays a label there. An absolute path used to be gated the
  // same way because the workspace listing refuses it; the authorized external
  // channel now answers those, so the gate only stands while it is absent.
  const crumbInteractive =
    revision === undefined &&
    sessionId !== undefined &&
    files !== undefined &&
    onOpenPeer !== undefined &&
    (!isAbsolutePath(shownPath) || external !== undefined);
  const markdown = !binary && isMarkdownFile(path);
  const busy = binary
    ? !commitBinary && byteSource !== null && rendererState.status !== "ready" && rendererState.status !== "failed"
    : snapshot.status === "loading";
  // The page gestures exist only on the text path, so this answers for it alone.
  const textReady = snapshot.status === "ready";
  const reading = markdown && mode === "reading";
  const state = binary
    ? commitBinary || byteSource === null
      ? "unavailable"
      : rendererState.status === "failed"
        ? "failed"
        : rendererState.status === "ready"
          ? "ready"
          : "loading"
    : snapshot.status;

  // The marker names the engine actually drawing, so a plugin's renderer is
  // reported by its own chunk rather than by the pane's fallback vocabulary.
  const engine =
    rendererState.status === "ready"
      ? (rendererState.module.renderer ?? rendererState.contribution.id)
      : binary
        ? "pending"
        : reading
          ? "fallback"
          : "plain";

  // A body that can answer for its own offsets publishes a source; the pane
  // turns it into the surface the bar drives. Everything else is found by
  // reading the rendered DOM. The bar asks this on every gesture, so a renderer
  // swap mid-find just works.
  const domSurface = useMemo(() => createDomSurface(() => bodyHost.current), []);
  const surface = useMemo<() => FindSurface>(
    () => () => editorSurface.current ?? domSurface,
    [domSurface],
  );
  const findSourceSink = useMemo<FindSourceSink>(
    () => ({
      register: source => {
        editorSurface.current = source === null ? null : createOffsetSurface(source);
        setFindRevision(value => value + 1);
      },
      // A body under an open query changed its text (an edit, a reload): the
      // counter is a snapshot and has to be taken again. No selection is made
      // here, so the reader's caret stays where they are working.
      invalidate: () => setFindRevision(value => value + 1),
    }),
    [],
  );
  // Anything that replaces the words under the bar re-runs the count: a page
  // change, a mode switch, a renderer arriving, a body publishing its text, a
  // file swap.
  const findStamp = [
    shownPath,
    String(mode),
    snapshot.offset,
    snapshot.text.length,
    engine,
    String(findRevision),
  ].join("|");
  // Binary families draw pixels, not text; a find bar there would have nothing
  // to search and no way to say so honestly.
  const findable = !binary && textReady;

  // The quote channel: whichever body published a source answers the menu's
  // gestures; null means no body can quote, and the native menu stays.
  const quoteSource = useRef<QuoteSourceFace | null>(null);
  const [quoteRevision, setQuoteRevision] = useState(0);
  const [quoteMenu, setQuoteMenu] = useState<{ anchor: { x: number; y: number }; facts: QuoteSelection } | null>(null);
  // A clipboard refusal is remembered: the next menu says why instead of
  // offering a row that cannot run again.
  const pasteDenied = useRef(false);
  const quoteSink = useMemo<QuoteSourceSink>(
    () => ({
      register: source => {
        quoteSource.current = source;
        setQuoteRevision(value => value + 1);
      },
      menu: (anchor, facts) => setQuoteMenu({ anchor, facts }),
    }),
    [],
  );

  // A menu belongs to the page it opened over: a file swap or a mode switch
  // closes it, the way the tree's menu closes when its row goes away.
  useEffect(() => {
    setQuoteMenu(null);
  }, [path, mode]);

  // The selection-restore chain. One nonce restores exactly once, and only
  // when a source can answer: a request that lands before the body registers
  // waits for the registration bump, and a paged source gets its page turned
  // first. The page-start arithmetic assumes pages of `maxLines` from line 1,
  // which is how the loader's own open seeds them; a host that answers shorter
  // pages lands the request on a nearby page, and the body's clamp selects what
  // that page holds rather than pretending to an offset it does not have.
  const consumedQuote = useRef(0);
  const turningQuote = useRef(0);
  useEffect(() => {
    const request = quoteRequest;
    if (request === undefined || request.nonce <= consumedQuote.current) return;
    const source = quoteSource.current;
    if (source === null) return;
    if (binary || path === undefined) {
      consumedQuote.current = request.nonce;
      return;
    }
    if (source.scope === "document") {
      consumedQuote.current = request.nonce;
      source.revealLines(request.from, request.to);
      return;
    }
    if (loader === null || snapshot.status === "loading" || snapshot.status === "idle") return;
    if (snapshot.status === "failed") {
      consumedQuote.current = request.nonce;
      return;
    }
    const pageEnd = snapshot.offset + Math.max(snapshot.lines, 1) - 1;
    const holds = snapshot.path === path && request.from >= snapshot.offset && request.from <= pageEnd;
    // Past the last line the final page is the honest destination: the clamp
    // in the body selects its end instead of turning forever.
    const pastEnd = snapshot.path === path && snapshot.eof && request.from > pageEnd;
    if (holds || pastEnd) {
      consumedQuote.current = request.nonce;
      source.revealLines(request.from, request.to);
      return;
    }
    if (turningQuote.current !== request.nonce) {
      turningQuote.current = request.nonce;
      const start = Math.floor((request.from - 1) / loader.maxLines) * loader.maxLines + 1;
      void loader.open(path, start);
    }
  }, [quoteRequest, quoteRevision, binary, path, loader, snapshot]);

  /**
   * Run one quote menu row.
   *
   * The menu closes first, so a gesture that opens something else (a paste
   * into the editor, a reference into the composer) does not leave a card
   * floating over the result. Copy and select-all go straight to the source;
   * paste reads the clipboard and inserts, and a refusal is both remembered
   * and reported, because a row that silently does nothing teaches distrust.
   * @param id - the row's action id.
   */
  const runQuoteMenuAction = useCallback(
    (id: string): void => {
      const menu = quoteMenu;
      setQuoteMenu(null);
      if (menu === null) return;
      const source = quoteSource.current;
      if (id === QUOTE_MENU_ACTION.copy) {
        source?.copy();
        return;
      }
      if (id === QUOTE_MENU_ACTION.selectAll) {
        source?.selectAll();
        return;
      }
      if (id === QUOTE_MENU_ACTION.paste) {
        if (!clipboardReadAvailable()) return;
        void navigator.clipboard.readText().then(
          text => source?.insert?.(text),
          () => {
            pasteDenied.current = true;
            onQuotePasteFailure?.();
          },
        );
        return;
      }
      if (id === QUOTE_MENU_ACTION.reference) onQuoteReference?.(menu.facts);
    },
    [quoteMenu, onQuoteReference, onQuotePasteFailure],
  );

  const quoteMenuInput: QuoteMenuInput | null =
    quoteMenu === null
      ? null
      : {
          facts: quoteMenu.facts,
          canInsert: quoteSource.current?.insert !== undefined,
          canPaste: clipboardReadAvailable() && !pasteDenied.current,
          revision: revision !== undefined,
          inputTarget: quoteInputTarget?.(),
        };

  /**
   * Follow one reference written in the document on screen.
   *
   * The candidates are probed in the order a reader would try them, and the
   * first one the file service confirms is opened: a file joins the panel stack,
   * a directory enters the tree. Nothing is opened on a guess — an underline or
   * a follow that lands on a missing path would teach the reader to distrust the
   * gesture — so a name that is not there does nothing at all.
   *
   * The base is the document actually on screen — the symlink target once this
   * pane has followed one — because a reference is written from where the file
   * that carries it sits, not from the name the panel was opened with.
   */
  const follow = useMemo((): ((target: string) => void) | undefined => {
    if (onOpenReference === undefined || files === undefined || sessionId === undefined) return undefined;
    const documentPath = linkTarget ?? path;
    return (raw: string): void => {
      const parsed = parseFollowTarget(raw);
      if (parsed === undefined) return;
      if (parsed.kind === "external") {
        // The host routes a window open to the system browser; the app itself
        // must never navigate to a page it did not render.
        try {
          window.open(parsed.href, "_blank", "noopener,noreferrer");
        } catch {
          // A blocked popup is the deployment's answer, not an error to report.
        }
        return;
      }
      const candidates = followCandidates(documentPath, parsed.path);
      const probe = async (index: number): Promise<void> => {
        const candidate = candidates[index];
        if (candidate === undefined) return;
        const listing = normalizeListing(await files.list(sessionId, directoryOf(candidate.path)));
        const hit = listing.ok ? matchFollowCandidate(listing.listing.entries, candidate) : undefined;
        if (hit === undefined) {
          await probe(index + 1);
          return;
        }
        onOpenReference(hit.path, hit.kind, hit.absolute);
      };
      void probe(0).catch(() => undefined);
    };
  }, [onOpenReference, files, sessionId, path, linkTarget]);

  /**
   * The image sink the body asks for bytes.
   *
   * One resolver per mounted pane: it survives re-renders (so scrolling does not
   * re-read the same screenshot) and is keyed by the document doing the
   * referring, because the same relative path means different files in two
   * folders. The body owns the object URL, so there is nothing to release here.
   */
  const imageLinks = useMemo((): ImageLinks | undefined => {
    if (files === undefined || sessionId === undefined || path === undefined) return undefined;
    return createImageLinks({ files, sessionId, documentPath: linkTarget ?? path });
  }, [files, sessionId, path, linkTarget]);

  // The family surface resolves its siblings against the path it is given, so a
  // link that lands on a real file is handed the target. Any other target is
  // handed back as the link itself: the byte reader follows it and the failure
  // block names where it points.
  const bodyPath = binary
    ? binaryLink?.kind === "file" && binaryLink.outside !== true
      ? binaryLink.absolutePath
      : path
    : (linkTarget ?? path);
  const bodyProps: RendererBodyProps = {
    path: bodyPath,
    sessionId,
    files,
    t,
    visible,
    mode,
    ...(binary ? {} : { page: { text: snapshot.text, offset: snapshot.offset } }),
    ...(locate === undefined ? {} : { locate }),
    ...(findable ? { find: findSourceSink, quote: quoteSink } : {}),
    ...(follow === undefined ? {} : { follow }),
    ...(imageLinks === undefined ? {} : { media: (target: string) => imageLinks.load(target) }),
    // The finish action is wired only while a save channel exists: on a host
    // that predates the endpoint the surface keeps it disabled with its reason.
    ...(annotating && annotateEligible
      ? {
          annotate: {
            active: true,
            onExit: exitAnnotate,
            onRefuse: refuseAnnotate,
            ...(saveAnnotation === undefined ? {} : { onFinish: finishAnnotation }),
            ...(annotateModule === null ? {} : { surface: annotateModule.AnnotateSurface }),
          },
        }
      : {}),
  };

  const copyPath = (): void => {
    // A followed link copies the file it names: that is the path a terminal can open.
    void writeClipboard(linkTarget ?? shownPath).then(ok => {
      if (!ok) return;
      setCopied(true);
      if (copyTimer.current !== undefined) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1400);
    });
  };

  // The conflict answer that never depends on the disk: whatever the reader
  // typed is handed over verbatim, because the alternative is losing it.
  const copyDraft = (): void => {
    const text = draftSession?.copyDraft();
    if (text === undefined) return;
    void writeClipboard(text).then(ok => {
      if (!ok) return;
      setDraftCopied(true);
      if (draftCopyTimer.current !== undefined) clearTimeout(draftCopyTimer.current);
      draftCopyTimer.current = setTimeout(() => setDraftCopied(false), 1400);
    });
  };

  const saveError = draft?.error;
  const showSaveError = saveError !== null && saveError !== undefined && draft?.conflict !== true;
  const conflict = draft?.conflict === true;
  const discarded = draft?.discarded ?? null;
  // After a confirmed reload the bar stays for the one action that still has
  // something to offer: putting the discarded text back as a draft. Once the
  // draft already holds that text (restored and saved) the offer is empty.
  const offerRestore =
    !conflict && discarded !== null && draft?.dirty !== true && discarded !== draft?.text;

  let body: ReactElement;
  if (binary) {
    const Body = rendererState.status === "ready" ? rendererState.module.Body : undefined;
    body =
      commitBinary ? (
        <div className="fx-empty" data-testid="fs-preview-commit-binary">
          <strong>{t("preview.commitBinary.title")}</strong>
          <span>{t("preview.commitBinary.description")}</span>
        </div>
      ) : byteSource === null ? (
        <UnavailableBody t={t} revision={revision} />
      ) : rendererState.status === "failed" ? (
        <PreviewFailureView failure={rendererState.failure} t={t} onRetry={() => setRendererAttempt(value => value + 1)} />
      ) : Body === undefined ? (
        <PreviewLoadingView t={t} />
      ) : (
        <Body {...bodyProps} />
      );
  } else if (reader === undefined) {
    body = <UnavailableBody t={t} revision={revision} />;
  } else if (snapshot.status === "failed") {
    const failure = snapshot.failure ?? { kind: "unknown", code: "", message: "" };
    body =
      <PreviewFailureView
        failure={failure}
        t={t}
        onRetry={() => void loader?.retry()}
        actions={failureActions}
        notice={failureNotice}
      />;
  } else if (!textReady) {
    body = <PreviewLoadingView t={t} />;
  } else {
    // A registered body that has not arrived yet (or never will) leaves the
    // page readable through the shipped fallback rather than blanking it.
    const Body = rendererState.status === "ready" ? rendererState.module.Body : FallbackTextBody;
    body = <Body {...bodyProps} />;
  }

  return (
    <section
      className="fx-preview"
      data-testid="fs-preview"
      data-state={state}
      data-mode={binary ? "binary" : reading ? "reading" : "code"}
      data-renderer={engine}
    >
      <header className="fx-preview-bar">
        <div
          className="fx-preview-path"
          title={linkTarget === undefined ? shownPath : `${shownPath} \u2192 ${linkTarget}`}
          data-testid="fs-preview-path"
          {...(linkTarget === undefined ? {} : { "data-link": "followed" })}
        >
          <PreviewCrumbs
            path={shownPath}
            sessionId={sessionId}
            files={files}
            external={external}
            t={t}
            interactive={crumbInteractive}
            unavailableReason={t("preview.crumbs.unavailable")}
            onOpenPeer={onOpenPeer ?? noopOpenPeer}
          />
          {linkTarget === undefined ? null : (
            <span className="fx-preview-link" data-testid="fs-preview-link-target">
              {" \u2192 "}
              {linkTarget}
            </span>
          )}
        </div>
        {binary ? null : (
          <span className="fx-preview-range" data-testid="fs-preview-range" title={t("preview.range")}>
            {page.range}
            {page.range === "—" ? null : <> {t("preview.lines")}</>}
            {page.total === undefined ? null : (
              <span className="fx-preview-total">
                {" / "}
                {page.total} {t("preview.lines")}
              </span>
            )}
          </span>
        )}
        <div className="fx-preview-actions">
          {draft === undefined ? null : (
            <button
              type="button"
              className="fx-pbtn"
              data-testid="fs-preview-save"
              disabled={!draft.dirty || draft.saving || draft.status !== "ready"}
              onClick={() => void draftSession?.save()}
            >
              {draft.saving ? t("preview.saving") : t("preview.save")}
            </button>
          )}
          {markdown ? (
            <button
              type="button"
              className="fx-pbtn"
              onClick={() => setMode(current => (current === "reading" ? "source" : "reading"))}
              data-testid="fs-preview-mode"
            >
              {mode === "reading" ? t("preview.source") : t("preview.reading")}
            </button>
          ) : null}
          {binary ? null : (
            <>
              <button
                type="button"
                className="fx-pbtn"
                disabled={!textReady || busy || snapshot.offset <= 1}
                onClick={() => void loader?.prev()}
                data-testid="fs-preview-prev"
              >
                {t("preview.prev")}
              </button>
              <button
                type="button"
                className="fx-pbtn"
                disabled={!textReady || busy || snapshot.eof}
                onClick={() => void loader?.next()}
                data-testid="fs-preview-next"
              >
                {t("preview.next")}
              </button>
            </>
          )}
          {findable ? (
            <button
              type="button"
              className="fx-pbtn"
              data-testid="fs-preview-find"
              data-open={finding ? "true" : "false"}
              title={t("preview.find")}
              aria-label={t("preview.find")}
              aria-pressed={finding}
              onClick={() => setFinding(open => !open)}
            >
              {t("preview.find")}
            </button>
          ) : null}
          {annotateEligible ? (
            <button
              type="button"
              className="fx-pbtn"
              data-testid="fs-preview-annotate"
              data-open={annotating ? "true" : "false"}
              aria-pressed={annotating}
              onClick={() => {
                setAnnotateNotice(null);
                setAnnotating(value => !value);
              }}
            >
              {annotating ? t("preview.annotate.exit") : t("preview.annotate")}
            </button>
          ) : null}
          <button type="button" className="fx-pbtn" onClick={copyPath} data-testid="fs-preview-copy">
            {copied ? t("preview.copied") : t("preview.copyPath")}
          </button>
          {busy ? <span className="fx-spinner" aria-hidden="true" /> : null}
        </div>
      </header>
      {finding && findable ? (
        <PreviewFindBar t={t} surface={surface} stamp={findStamp} onClose={() => setFinding(false)} />
      ) : null}
      {snapshot.source === "first-parent" ? (
        <div className="fx-preview-notice" data-testid="fs-preview-deleted">
          {t("preview.deletedCommit")}
        </div>
      ) : null}
      {annotateNotice !== null ? (
        <div className="fx-preview-notice" role="alert" data-testid="fs-preview-annotate-notice">
          {annotateNotice}
        </div>
      ) : null}
      {conflict || offerRestore ? (
        <div
          className="fx-conflict"
          role="alert"
          data-testid="fs-preview-conflict"
          data-state={conflict ? "conflict" : "discarded"}
        >
          <strong>{conflict ? t("preview.conflict.title") : t("preview.conflict.discardedTitle")}</strong>
          <span className="fx-conflict-hint">
            {conflict ? t("preview.conflict.hint") : t("preview.conflict.discardedHint")}
          </span>
          <span className="fx-spacer" />
          {conflict ? (
            <button
              type="button"
              className="fx-pbtn"
              data-testid="fs-conflict-reload"
              data-confirm={discardArmed ? "discard" : undefined}
              onClick={() => {
                // A clean draft has nothing to lose, so one click is enough.
                if (!discardArmed && draft?.dirty === true) {
                  setDiscardArmed(true);
                  return;
                }
                setDiscardArmed(false);
                void draftSession?.reload({ force: true });
              }}
            >
              {discardArmed ? t("preview.conflict.discard") : t("preview.conflict.reload")}
            </button>
          ) : null}
          {offerRestore ? (
            <button
              type="button"
              className="fx-pbtn"
              data-testid="fs-conflict-restore"
              onClick={() => {
                if (discarded !== null) draftSession?.setDraft(discarded);
              }}
            >
              {t("preview.conflict.restore")}
            </button>
          ) : null}
          {conflict ? (
            <button type="button" className="fx-pbtn" data-testid="fs-conflict-copy" onClick={copyDraft}>
              {draftCopied ? t("preview.conflict.copied") : t("preview.conflict.copy")}
            </button>
          ) : null}
        </div>
      ) : null}
      {showSaveError ? (
        <div className="fx-save-error" role="alert" data-testid="fs-preview-save-error">
          {t("preview.saveFailed").replace(
            "{message}",
            saveFailureReason(saveError?.code ?? "io-error", saveError?.message ?? "", t),
          )}
        </div>
      ) : null}
      <div
        className="fx-preview-body"
        data-scroll={reading ? "y" : "none"}
        data-testid="fs-preview-body"
        // Focusable by script only: a request that opened this file has to be
        // able to hand the keyboard to its text without adding a tab stop the
        // reader never asked for.
        tabIndex={-1}
        ref={bodyHost}
      >
        {body}
      </div>
      {quoteMenu === null || quoteMenuInput === null ? null : (
        <ContextMenu
          entries={buildQuoteMenu(quoteMenuInput, t)}
          anchor={quoteMenu.anchor}
          onSelect={runQuoteMenuAction}
          onClose={() => setQuoteMenu(null)}
        />
      )}
    </section>
  );
}
