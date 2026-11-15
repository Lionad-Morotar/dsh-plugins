/**
 * Turn a block of text into styled ranges, line by line.
 *
 * This is the half of highlighting a diff can use. A diff row is not a document
 * — its line numbers come from git, the lines above and below are separated by
 * hunks — so handing the row to an editor would draw a second, wrong gutter and
 * a second scrollbar. What a diff does need from the language is the tokens, and
 * those can be produced from an `EditorState` alone: no view, no DOM, no layout.
 *
 * The caller is responsible for the text it passes. A hunk's old side is a
 * contiguous run of the old file and its new side is a contiguous run of the new
 * one, so each side is tokenized as its own document. That resets the parser at
 * every hunk, which is the honest approximation: the real document continues
 * somewhere the diff did not send us, and guessing continuity would paint the
 * next hunk's first line as if it were inside the previous hunk's string.
 */
import { ensureSyntaxTree, syntaxTree } from "@codemirror/language";
import { EditorState, type Extension } from "@codemirror/state";
import { highlightTree } from "@lezer/highlight";

import type { HighlightedLine, TokenSpan } from "./contract.ts";
import { SYNTAX_HIGHLIGHT } from "./style.ts";

/** How long one block may spend parsing before we colour what is ready. */
const PARSE_BUDGET_MS = 200;

/**
 * Tokenize one text.
 *
 * Returns one entry per line of `text`, in document order. Offsets inside a line
 * are relative to that line, so the caller can slice its own string without
 * knowing where the line sits in the block.
 *
 * A parse that runs past the budget is not an error: the tree returned so far is
 * still real, and the tail of a very long block reads as plain text instead of
 * delaying the panel. Nothing here throws on syntax errors — a diff of a file
 * mid-edit is a normal input, and a parser that refuses one is useless.
 * @param text - the block to tokenize; `\n` separates lines.
 * @param grammar - the language extension, built in the same bundle.
 * @returns one span list per line.
 */
export function highlightLines(text: string, grammar: Extension): readonly HighlightedLine[] {
  const state = EditorState.create({ doc: text, extensions: [grammar] });
  const lines: TokenSpan[][] = Array.from({ length: state.doc.lines }, () => []);
  const tree = ensureSyntaxTree(state, state.doc.length, PARSE_BUDGET_MS) ?? syntaxTree(state);
  highlightTree(tree, SYNTAX_HIGHLIGHT, (from, to, classes) => {
    let position = from;
    while (position < to) {
      const line = state.doc.lineAt(position);
      const end = Math.min(line.to, to);
      if (end > position) {
        lines[line.number - 1]?.push({ from: position - line.from, to: end - line.from, className: classes });
      }
      // A highlight range can cross a line break (a block comment, a template
      // literal); the break itself is not part of any line's text, so step over
      // it rather than emitting a zero-width span.
      position = end >= to ? to : end + 1;
    }
  });
  return lines;
}
