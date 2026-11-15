/**
 * The read-only editor every language chunk mounts.
 *
 * This module is copied into each language chunk on purpose. A chunk is its own
 * bundle, and the host's `require` resolves only React and the primitive kit —
 * never `@codemirror/*`. So a grammar built in one chunk cannot be handed to an
 * editor built in another: both bundles inline their own CodeMirror core, and
 * `Facet`/`Compartment` identity fails across the boundary with "multiple
 * instances of @codemirror/state are loaded".
 *
 * The consequence is that the editor and the grammar have to be born in the same
 * bundle, which is why this file is imported by the chunk entries rather than by
 * the startup bundle. The cost is one CodeMirror core per language chunk; that
 * is the host contract's price, not a mistake to optimise away.
 *
 * Colours come from the shell's tokens so the editor follows the theme. The
 * syntax palette itself lives in `style.ts` and is applied through classes, so
 * the same tokens paint an editor here and a diff row elsewhere.
 */
import { Compartment, EditorState, type Extension } from "@codemirror/state";
import { EditorView, lineNumbers } from "@codemirror/view";
import { syntaxHighlighting } from "@codemirror/language";

import type { LanguageHandle, LanguageMountOptions } from "./contract.ts";
import { SYNTAX_HIGHLIGHT } from "./style.ts";

/** What one mount needs: the page text, its path, and its first line number. */
export type ReadOnlyOptions = LanguageMountOptions;

/** The handle a mounted read-only editor exposes. */
export type ReadOnlyHandle = LanguageHandle;

const editorTheme = EditorView.theme(
  {
    "&": {
      height: "100%",
      backgroundColor: "transparent",
      color: "var(--dsw-alias-label-primary, currentColor)",
      fontSize: "12px",
    },
    "&.cm-focused": { outline: "none" },
    ".cm-scroller": {
      fontFamily: "var(--dsh-font-mono, ui-monospace, SFMono-Regular, monospace)",
      lineHeight: "1.55",
      overflow: "auto",
    },
    ".cm-content": { padding: "10px 0 48px", caretColor: "transparent" },
    ".cm-gutters": {
      backgroundColor: "transparent",
      color: "var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))",
      borderRight: "1px solid var(--dsw-alias-border-l1, color-mix(in srgb, currentColor 10%, transparent))",
    },
    ".cm-lineNumbers .cm-gutterElement": { padding: "0 10px 0 12px", minWidth: "3ch" },
    ".cm-activeLine": { backgroundColor: "transparent" },
    ".cm-activeLineGutter": {
      backgroundColor: "transparent",
      color: "var(--dsw-alias-label-secondary, currentColor)",
    },
  },
  { dark: false },
);

/**
 * Mount one read-only editor with a grammar already in place.
 *
 * The grammar goes straight into the extension array rather than into a
 * compartment: it is built in this bundle by the caller, so there is nothing to
 * wait for and nothing to swap in later. Line numbers carry the page's absolute
 * offset, so page two starts at 201 rather than at 1.
 * @param host - the element the editor fills.
 * @param options - page text, path and first line.
 * @param grammar - the language extension, built in this same bundle.
 * @returns the update/destroy handle.
 */
export function mountReadOnly(host: HTMLElement, options: ReadOnlyOptions, grammar: Extension): ReadOnlyHandle {
  const gutter = new Compartment();
  const view = new EditorView({
    parent: host,
    state: EditorState.create({
      doc: options.text,
      extensions: [
        EditorState.readOnly.of(true),
        EditorView.editable.of(false),
        gutter.of(lineNumbers({ formatNumber: line => String(line + options.offset - 1) })),
        grammar,
        syntaxHighlighting(SYNTAX_HIGHLIGHT),
        editorTheme,
      ],
    }),
  });
  return {
    update(text, offset) {
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: text },
        effects: gutter.reconfigure(lineNumbers({ formatNumber: line => String(line + offset - 1) })),
      });
      view.scrollDOM.scrollTop = 0;
    },
    revealRange(from, to) {
      const length = view.state.doc.length;
      // A page change lands between the find bar's read and this dispatch, so
      // the interval is clamped rather than trusted; a selection is not worth
      // throwing over.
      const start = Math.max(0, Math.min(from, length));
      const end = Math.max(start, Math.min(to, length));
      view.dispatch({
        selection: { anchor: start, head: end },
        scrollIntoView: true,
      });
    },
    clearSelection() {
      // Collapsing in place keeps the reader where they were reading; a find
      // that jumps the viewport back on close would lose that place.
      const head = view.state.selection.main.head;
      view.dispatch({ selection: { anchor: head } });
    },
    destroy() {
      view.destroy();
    },
  };
}

/**
 * Mount the monochrome editor for a language no block covers.
 *
 * An empty extension is not the absence of a decision: the language catalogue
 * already said this file is deliberately plain (backlog, excluded, or an unknown
 * suffix), and a guessed grammar would paint confident wrong colours. The editor
 * still gives the reader line numbers, selection and the find highlight.
 * @param host - the element the editor fills.
 * @param options - page text, path and first line.
 * @returns the update/destroy handle.
 */
export function mountPlain(host: HTMLElement, options: ReadOnlyOptions): ReadOnlyHandle {
  return mountReadOnly(host, options, []);
}
