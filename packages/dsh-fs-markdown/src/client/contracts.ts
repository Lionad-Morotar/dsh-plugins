/**
 * The slices of the file explorer this plugin is written against.
 *
 * They are copied structurally instead of imported: the explorer publishes no
 * TypeScript declarations for its client half, and importing its `lib/` would
 * tie this package to a build artifact rather than a contract. The shapes come
 * from `src/client/renderer-registry.ts` and `src/client/document-session.ts`
 * in `dsh-fs-explorer`.
 */
import type { ComponentType } from "react";

import type { Translate } from "./copy.ts";

/** The two body modes the pane switches between. */
export type RendererMode = "reading" | "source";

/** The text page the pane already holds; this renderer reads the whole file. */
export interface RendererPage {
  readonly text: string;
  readonly offset: number;
}

/**
 * What the pane needs to search and reveal this editor's own document.
 *
 * The editor holds the whole file while the pane's pager holds one page, so the
 * body is the only one who can answer both halves honestly: the text to search
 * and the selection that shows a hit. Reading them from the DOM instead would
 * see only the lines CodeMirror happened to render.
 */
export interface FindSourceFace {
  /** The editor holds the whole file, so the counter may say "whole file". */
  readonly scope?: "page" | "document";
  /**
   * The document text, read per call so an edit cannot leave the answer stale.
   *
   * Its offsets must be the editor's own document positions, which count a
   * line break as one unit whatever the file's separator is.
   */
  readonly text: () => string;
  /** Select and scroll to one `[from, to)` interval of that text. */
  readonly select: (from: number, to: number) => void;
  /** Drop the selection the last `select` made. */
  readonly clear: () => void;
}

/** The channel the pane hands a body for publishing its find source. */
export interface FindSourceSinkFace {
  register(source: FindSourceFace | null): void;
  /** Ask the bar to recount after an edit; it must not reveal again. */
  invalidate?(): void;
}

/**
 * The selection facts one right-click reports.
 *
 * Lines are 1-based and whole-document: this editor holds the whole file, so
 * no page offset is involved. `empty` means the caret rests without a
 * selection, which makes the quote a single line instead of a range.
 */
export interface QuoteSelection {
  readonly fromLine: number;
  readonly toLine: number;
  readonly empty: boolean;
}

/**
 * What the pane needs to quote this editor's selection.
 *
 * Same split as find: the body owns the document and the selection, the pane
 * owns the composer and the menu. The editor reports right-clicks through the
 * sink and answers the gestures the menu dispatches back.
 */
export interface QuoteSourceFace {
  /** This editor holds the whole file, so restores need no page turn. */
  readonly scope?: "page" | "document";
  /** The selection under the pointer, as whole-document line facts. */
  selection(): QuoteSelection;
  /** Copy the selection (the cursor's line when there is none). */
  copy(): void;
  /** Select the whole document. */
  selectAll(): void;
  /** Replace the selection with text; a user edit, so the draft hears it. */
  insert?(text: string): void;
  /** Restore a whole-document line range as a selection and scroll to it. */
  revealLines(fromLine: number, toLine: number): void;
}

/** The channel the pane hands a body for publishing its quote source. */
export interface QuoteSourceSinkFace {
  /** Offer the body's source, or null when the body can no longer answer. */
  register(source: QuoteSourceFace | null): void;
  /** Report one right-click: where it happened and what was selected. */
  menu(anchor: { readonly x: number; readonly y: number }, facts: QuoteSelection): void;
}

/** One image a renderer can display: its bytes and the type they are sent as. */
export interface MediaBytes {
  readonly data: Uint8Array;
  readonly mime: string;
}

/** What the pane hands one renderer's body. */
export interface RendererBodyProps {
  readonly path: string;
  readonly sessionId?: string;
  /**
   * Whether this panel is the active one.
   *
   * The workbench keeps every open panel mounted and hides the inactive ones,
   * so a body cannot tell from its own box that nobody is looking at it.
   * Absent means visible.
   */
  readonly visible?: boolean;
  readonly mode: RendererMode;
  /** The explorer's translator; this plugin ships its own dictionary. */
  readonly t: Translate;
  /** Present on the text path; the editor reads the whole document instead. */
  readonly page?: RendererPage;
  /**
   * The pane's find channel.
   *
   * Absent outside a pane, where no find bar exists; the editor then keeps its
   * text to itself and the pane's DOM reading answers find.
   */
  readonly find?: FindSourceSinkFace;
  /**
   * The pane's quote channel.
   *
   * Absent outside a pane with a composer to answer for; the editor then keeps
   * the native context menu, which is what a body mounted on its own wants.
   */
  readonly quote?: QuoteSourceSinkFace;
  /**
   * Follow one reference written in this document.
   *
   * The pane owns what a target means — a workspace path, a path relative to
   * this file, a directory, or somewhere outside the workspace — because it is
   * the half that holds the file service and the panel stack. A body only has to
   * say what the reader pointed at. Absent when the pane was mounted outside a
   * view, which is when there is nothing to open into.
   */
  readonly follow?: (target: string) => void;
  /**
   * The bytes of one image this document references, and the type to send them as.
   *
   * The pane owns the file service and the resolution policy; this body owns the
   * picture, including its object URL and when to release it. Absent when the
   * pane was mounted without a file service: an image then falls back to its
   * source line, which is what this renderer showed before images existed.
   */
  readonly media?: (target: string) => Promise<MediaBytes | undefined>;
}

/** What the editor chunk adds to the renderer contract: the live text. */
export interface EditorBodyProps extends RendererBodyProps {
  readonly text: string;
  /** Push one user edit back to the document session. */
  onChange(text: string): void;
  /** Write the draft; bound to the session so ⌘S needs no pane round-trip. */
  readonly onSave?: () => void;
  /**
   * Whether the cursor-block decoration layer is on.
   *
   * The planner behind it understands Markdown only, so every other text file
   * passes false: running it over TypeScript would hide characters it mistook
   * for Markdown markers. Absent means on, which is what Markdown wants.
   */
  readonly decorate?: boolean;
}

/**
 * What one editable language block needs to mount its editor.
 *
 * The block owns the editor and the grammar; the shell owns the document, the
 * draft and the find bar. These callbacks are the whole contract between them,
 * and they are the same ones the shell's own editor uses, so a `.rs` file and a
 * `.md` file behave identically.
 */
export interface EditableMountOptions {
  readonly text: string;
  readonly path: string;
  /**
   * Which language this document is.
   *
   * A block carries several grammars, so it cannot pick one from the path alone:
   * the caller resolves the language once (through the catalogue) and hands the
   * id down, which keeps the block free of any matching logic.
   */
  readonly language: string;
  /** One user edit, never an external `setText`. */
  onChange(text: string): void;
  /** Any document change; the find bar recounts against it. */
  onFindInvalidate(): void;
  /** The save chord. */
  onSave(): void;
}

/** The handle a mounted editable block exposes. */
export interface EditableHandle {
  /** Replace the document from outside; must not echo back through `onChange`. */
  setText(text: string): void;
  /**
   * The document text, normalized the way the editor counts positions.
   *
   * A find bar searches this and then asks the editor to select at the offset it
   * found, so the two have to agree on what a line break costs. The file's own
   * CRLF would put an extra character before every line and push every hit after
   * the first one out of place; the editor's document counts a break as one
   * character, so this returns the document's own text rather than the raw file.
   */
  getText(): string;
  /** Select one `[from, to)` interval of the document and scroll to it. */
  revealRange(from: number, to: number): void;
  /** Drop the selection the last `revealRange` made. */
  clearSelection(): void;
  /**
   * The current selection's offsets.
   *
   * Optional so a block built before the quote channel still mounts: the shell
   * reads its absence as an empty selection rather than refusing the block.
   */
  selection?(): { readonly from: number; readonly to: number };
  /**
   * Replace the selection with text, as a user edit (the draft hears it).
   *
   * Optional for the same reason as {@link selection}; the quote menu offers
   * paste only when the block answers this.
   */
  insert?(text: string): void;
  focus(): void;
  destroy(): void;
}

/** Everything one editable language block exports. */
export interface EditableChunkModule {
  /** Diagnostic marker: the block name. Asserted by the build and the loader. */
  readonly renderer: string;
  mount(host: HTMLElement, options: EditableMountOptions): EditableHandle;
}

/** One rendered failure, after transport envelopes are folded away. */
export interface DocumentErrorFace {
  readonly code: string;
  readonly message: string;
}

/** What one save answered, in the shape the shell needs to keep a panel open. */
export type SaveOutcomeFace =
  | { readonly ok: true; readonly version: string | null }
  | { readonly ok: false; readonly code: string };

/** The immutable state a mounted body paints. */
export interface DocumentSnapshotFace {
  readonly status: "idle" | "loading" | "ready" | "failed";
  readonly text: string;
  readonly savedText: string;
  readonly version: string | null;
  readonly dirty: boolean;
  /** Absent on an explorer half that predates the write channel. */
  readonly saving?: boolean;
  readonly conflict?: boolean;
  /** Text a forced reload replaced; the pane offers it back as a draft. */
  readonly discarded?: string | null;
  readonly error: DocumentErrorFace | null;
}

/** One shared draft, as the explorer's service exposes it. */
export interface DocumentSessionFace {
  getSnapshot(): DocumentSnapshotFace;
  subscribe(listener: () => void): () => void;
  setDraft(text: string): void;
  save(): Promise<SaveOutcomeFace>;
  reload(options?: { readonly force?: boolean }): Promise<void>;
  dispose(): void;
}

/** The draft store the explorer's client service carries. */
export interface DocumentStoreFace {
  acquire(sessionId: string, path: string): DocumentSessionFace;
}

/** What one contribution's `load()` resolves to. */
export interface RendererModule {
  readonly Body: ComponentType<RendererBodyProps>;
  /** Diagnostic marker for the pane's `data-renderer` attribute. */
  readonly renderer?: string;
}

/** The metadata a renderer declares so selection stays synchronous. */
export interface RendererContribution {
  /** Stable identity; a second registration of the same id is refused. */
  readonly id: string;
  readonly label: string;
  readonly match: {
    readonly extensions?: readonly string[];
    /** Whole basenames, for the files that have no suffix to match on. */
    readonly names?: readonly string[];
  };
  /** Larger wins; ties break on id. */
  readonly priority?: number;
  load(): Promise<RendererModule>;
}

/** The service the explorer provides to renderer plugins. */
export interface FsExplorerService {
  registerRenderer(contribution: RendererContribution): () => void;
  /**
   * Draft store shared by every renderer.
   *
   * Optional because an older explorer half predates it; a body that cannot
   * find it paints the "channel unavailable" state instead of crashing.
   */
  readonly documents?: DocumentStoreFace;
}
