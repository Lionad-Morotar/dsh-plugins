/**
 * The vocabulary the two consumers share with the language chunks.
 *
 * Everything here is a shape, not an implementation: the startup half of a
 * consumer needs these types but must never pull CodeMirror into its bundle, and
 * a type-only import is erased by esbuild. Keeping them in their own module is
 * what makes that possible — importing a class or a constant from the editor
 * module would drag the whole editor along.
 */

/** The `require` the ModuleLoader factory receives. */
export interface LoaderRequire {
  (specifier: string): unknown;
  /** Fetch a package-local chunk; the specifier must be `./<file>`. */
  async(specifier: string): Promise<unknown>;
}

/**
 * The selection facts one right-click reports.
 *
 * Lines are 1-based and whole-document: a paged mount adds its page offset
 * before reporting, because the pane quotes the file, not the page. `empty`
 * means the caret rests without a selection, which makes the quote a single
 * line instead of a range.
 */
export interface QuoteSelection {
  readonly fromLine: number;
  readonly toLine: number;
  readonly empty: boolean;
}

/** Where a right-click happened, in viewport coordinates. */
export interface QuoteMenuAnchor {
  readonly x: number;
  readonly y: number;
}

/** What one mount needs: the page text, its path, and its first line number. */
export interface LanguageMountOptions {
  readonly text: string;
  readonly path: string;
  /** First line of the page; the gutter starts numbering here. */
  readonly offset: number;
  /**
   * The optional quote channel.
   *
   * Present, the mount claims right-clicks and reports them here so the pane
   * can paint its own menu; absent, the native menu stays, which is what a
   * consumer that never asked for quoting (the review diff) keeps.
   */
  readonly quote?: {
    menu(anchor: QuoteMenuAnchor, facts: QuoteSelection): void;
  };
}

/** The handle a mounted read-only editor exposes. */
export interface LanguageHandle {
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
   * Optional so a chunk built before the quote channel still mounts: a surface
   * that wants the facts reads its absence as an empty selection at the page's
   * first line rather than refusing the chunk.
   */
  selection?(): QuoteSelection;
  destroy(): void;
}

/**
 * One styled range inside one line of text.
 *
 * Offsets are relative to the line, not the document, because every surface that
 * consumes tokens draws line by line: a diff row knows its own text and nothing
 * about the lines around it.
 */
export interface TokenSpan {
  readonly from: number;
  readonly to: number;
  readonly className: string;
}

/** The tokens of one line, in order, non-overlapping. */
export type HighlightedLine = readonly TokenSpan[];

/** Everything one language chunk exports. */
export interface LanguageChunkModule {
  /** Diagnostic marker: the block this chunk is; checked against the fetch. */
  readonly renderer: string;
  /**
   * Mount the editor for one language.
   *
   * The id is required because a block can carry several languages: the four
   * batch blocks dispatch on it, and the single-language blocks ignore it.
   */
  mount(host: HTMLElement, options: LanguageMountOptions, id: string): LanguageHandle;
  /**
   * Tokenize one text into styled ranges per line, for surfaces that draw their
   * own lines (a diff) instead of handing a document to an editor.
   *
   * Same id contract as `mount`: a batch block picks the grammar for the id it is
   * given, a single-language block ignores it.
   *
   * Optional so a chunk built before the tokenizer existed still draws files in
   * the pane. A surface that wants tokens treats its absence as "plain text",
   * which is the same outcome as a language without a grammar.
   */
  tokenize?(text: string, id: string): readonly HighlightedLine[];
}
