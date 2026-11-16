/**
 * The quote channel's editor half, shared by both construction points.
 *
 * The shell's own editor and the four editable language blocks mount different
 * CodeMirror instances but owe the pane the same channel, so the listener and
 * the sink live here once. This module is bundled into each chunk that imports
 * it, which is why it holds no module-level state and imports no CodeMirror:
 * everything it drives arrives as an argument, and a face built in one bundle
 * is never handed to an editor in another.
 *
 * The line math mirrors the explorer's `quote-surface.ts` structurally: the
 * two packages do not import each other, and a quote must mean the same lines
 * on either side of the channel.
 */
import type { QuoteSelection, QuoteSourceFace, QuoteSourceSinkFace } from "./contracts.ts";

/**
 * The editor capabilities the quote sink drives.
 *
 * A structural face rather than an `EditorView`: the shell adapts its own view
 * and a delegated block adapts its handle, and neither has to expose the
 * other's editor type across the chunk boundary.
 */
export interface QuoteEditorFace {
  /** The document text, in the editor's own offset space (breaks count as one). */
  getText(): string;
  /** The current selection's offsets. */
  getSelection(): { readonly from: number; readonly to: number };
  /** Select one `[from, to)` interval and scroll to it. */
  revealRange(from: number, to: number): void;
  /** Replace the selection with text, as a user edit. */
  insert(text: string): void;
}

/**
 * The line one offset sits on, 1-based.
 * @param text - the document text.
 * @param offset - a position in that text.
 * @returns the line number, clamped into the text.
 */
function lineAt(text: string, offset: number): number {
  const bounded = Math.max(0, Math.min(offset, text.length));
  let line = 1;
  for (let index = 0; index < bounded; index += 1) {
    if (text[index] === "\n") line += 1;
  }
  return line;
}

/**
 * The offset where one 1-based line starts.
 * @param text - the document text.
 * @param line - the line number.
 * @returns the offset of its first character.
 */
function lineStart(text: string, line: number): number {
  let offset = 0;
  for (let current = 1; current < line; current += 1) {
    const next = text.indexOf("\n", offset);
    if (next < 0) return text.length;
    offset = next + 1;
  }
  return offset;
}

/**
 * The selection facts a right-click reports.
 *
 * A selection that ends exactly at a line's start covers through the previous
 * line: the reader who shift-arrowed down to line 5 selected lines 3-4, and
 * quoting line 5 would name a line they never touched.
 * @param text - the document text.
 * @param from - the selection's start offset.
 * @param to - the selection's end offset.
 * @returns the line facts, with `empty` for a resting caret.
 */
export function selectionFacts(text: string, from: number, to: number): QuoteSelection {
  const start = Math.min(from, to);
  const end = Math.max(from, to);
  if (end <= start) {
    const line = lineAt(text, start);
    return { fromLine: line, toLine: line, empty: true };
  }
  const fromLine = lineAt(text, start);
  let toLine = lineAt(text, end);
  if (toLine > fromLine && lineStart(text, toLine) === end) toLine -= 1;
  return { fromLine, toLine, empty: false };
}

/**
 * Convert a 1-based line range into `[from, to)` offsets of one text.
 *
 * The range selects whole lines through the last character of `toLine`, never
 * the line break after it; a single line collapses to its start, which is where
 * the caret rested when the quote was made. Lines outside the text clamp into
 * it, so a restore against a changed document selects something rather than
 * throwing.
 * @param text - the text the offsets address.
 * @param fromLine - first line of the range, 1-based.
 * @param toLine - last line of the range, 1-based.
 * @returns the half-open offset interval to select.
 */
export function lineRangeOffsets(text: string, fromLine: number, toLine: number): { from: number; to: number } {
  const lines = text.split("\n");
  const count = lines.length;
  const clamp = (value: number): number =>
    Number.isFinite(value) ? Math.min(Math.max(1, Math.trunc(value)), count) : 1;
  const first = clamp(fromLine);
  const last = Math.max(first, clamp(toLine));
  const from = lineStart(text, first);
  if (first === last) return { from, to: from };
  let to = from;
  for (let line = first; line <= last; line += 1) {
    to += lines[line - 1]?.length ?? 0;
    if (line < last) to += 1;
  }
  return { from, to };
}

/**
 * Write text to the clipboard, surviving a host without the async API.
 *
 * The textarea fallback is the pre-async idiom and the only option on a
 * deployment that refuses `navigator.clipboard`; both paths are tried in order.
 * @param text - the string to copy.
 */
async function writeClipboardText(text: string): Promise<void> {
  const asyncClipboard = typeof navigator === "undefined" ? undefined : navigator.clipboard;
  if (asyncClipboard !== undefined && typeof asyncClipboard.writeText === "function") {
    try {
      await asyncClipboard.writeText(text);
      return;
    } catch {
      // Permission denied falls through to the selection-based path.
    }
  }
  if (typeof document === "undefined") return;
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand("copy");
  } catch {
    // A refused copy is a clipboard that is not there; the menu already said so.
  } finally {
    area.remove();
  }
}

/**
 * Build the quote source one editable body publishes.
 *
 * The face is read per call, not captured: the body outlives any one editor
 * instance (a delegated block arrives late, a file switch rebuilds the view),
 * and a captured face would quote a document the reader has left. An absent
 * face answers an empty selection and does nothing, which is what a body
 * between editors can honestly offer.
 * @param face - the live editor capabilities, or null while none is mounted.
 * @returns the source to register with the pane's sink.
 */
export function createQuoteSource(face: () => QuoteEditorFace | null): QuoteSourceFace {
  return {
    scope: "document",
    selection: () => {
      const editor = face();
      if (editor === null) return { fromLine: 1, toLine: 1, empty: true };
      const range = editor.getSelection();
      return selectionFacts(editor.getText(), range.from, range.to);
    },
    copy: () => {
      const editor = face();
      if (editor === null) return;
      const text = editor.getText();
      const range = editor.getSelection();
      // A resting caret copies its whole line, the editor idiom the reader
      // already knows from Ctrl+C; a selection copies exactly itself.
      const selected =
        range.to > range.from ? text.slice(range.from, range.to) : (text.split("\n")[lineAt(text, range.from) - 1] ?? "");
      void writeClipboardText(selected);
    },
    selectAll: () => {
      const editor = face();
      if (editor !== null) editor.revealRange(0, editor.getText().length);
    },
    insert: text => {
      face()?.insert(text);
    },
    revealLines: (fromLine, toLine) => {
      const editor = face();
      if (editor === null) return;
      const { from, to } = lineRangeOffsets(editor.getText(), fromLine, toLine);
      editor.revealRange(from, to);
    },
  };
}

/**
 * Claim right-clicks on one editor host and report them to the pane.
 *
 * `preventDefault` is the whole gesture: the native menu cannot carry a
 * reference row, so the body suppresses it and the pane paints its own. A body
 * whose pane handed no sink never calls this, which is what keeps the native
 * menu on a mount outside the workbench.
 * @param host - the element the editor fills.
 * @param source - the source whose selection facts the report carries.
 * @param sink - the pane's channel.
 * @returns a disposer that removes the listener.
 */
export function attachQuoteMenu(host: HTMLElement, source: QuoteSourceFace, sink: QuoteSourceSinkFace): () => void {
  const onContextMenu = (event: MouseEvent): void => {
    event.preventDefault();
    sink.menu({ x: event.clientX, y: event.clientY }, source.selection());
  };
  host.addEventListener("contextmenu", onContextMenu);
  return () => host.removeEventListener("contextmenu", onContextMenu);
}
