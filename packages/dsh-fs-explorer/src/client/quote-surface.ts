/**
 * The quote channel: what a body reports about a right-click, and the menu the
 * pane builds from that report.
 *
 * Same split as the find channel: the body owns the document and the selection,
 * the pane owns the composer and the menu. A body that can answer publishes a
 * {@link QuoteSourceFace} and reports right-clicks through {@link QuoteSourceSink.menu};
 * the pane paints the rows and dispatches the gestures back. Nothing here touches
 * React or the DOM, so the menu's product decisions are assertable as pure data
 * and the module stays inside the entry bundle's budget.
 */
import type { ContextMenuAnchor, ContextMenuEntry } from "./context-menu.ts";
import { referenceBlockReason, type ReferenceTargetFacts } from "./reference.ts";

/**
 * The selection facts one right-click reports.
 *
 * Lines are 1-based and whole-document: a paged read-only body adds its page
 * offset before reporting, so the pane never has to know which page is on
 * screen. `empty` means the caret rests without a selection, which is what
 * makes the quote a single line instead of a range.
 */
export interface QuoteSelection {
  readonly fromLine: number;
  readonly toLine: number;
  readonly empty: boolean;
}

/**
 * What a body hands the pane so a right-click can quote its text.
 *
 * `scope` says how much of the file the source answers for, the same distinction
 * find keeps: an editable body holds the whole document, the shipped read-only
 * viewer holds one page. The pane reads it to decide whether restoring a quote
 * needs a page turn first.
 */
export interface QuoteSourceFace {
  /** How much text this source covers; absent means one page. */
  readonly scope?: "page" | "document";
  /** The selection under the pointer, as whole-document line facts. */
  selection(): QuoteSelection;
  /** Copy the selection (the cursor's line when there is none). */
  copy(): void;
  /** Select everything this source covers. */
  selectAll(): void;
  /** Replace the selection with text; absent on a read-only source. */
  insert?(text: string): void;
  /**
   * Restore a whole-document line range as a selection and bring it into view.
   *
   * A single line collapses to its start. A paged source clamps the range into
   * the page it holds; the pane turns to the page containing `fromLine` first.
   */
  revealLines(fromLine: number, toLine: number): void;
}

/**
 * The channel a mounted body publishes its quote source through.
 *
 * Handed to every renderer body as `quote`. Absent outside a pane with a
 * composer to answer for; a body that publishes nothing keeps the native
 * context menu, which is what the plain-text and rendered fallbacks want.
 */
export interface QuoteSourceSink {
  /** Offer the body's source, or null when the body can no longer answer. */
  register(source: QuoteSourceFace | null): void;
  /** Report one right-click: where it happened and what was selected. */
  menu(anchor: ContextMenuAnchor, facts: QuoteSelection): void;
}

/**
 * One selection-restore request on its way to a pane.
 *
 * `key` names the panel the request addresses, so a focus that lands while
 * another tab is active waits for the right pane. `nonce` makes a repeated
 * click on the same chip a fresh request: the pane consumes each nonce once,
 * and an equal range without a new nonce would otherwise be swallowed.
 */
export interface QuoteRequest {
  readonly key: string;
  readonly from: number;
  readonly to: number;
  readonly nonce: number;
}

/** Action ids the pane's quote menu dispatches on. */
export const QUOTE_MENU_ACTION = {
  reference: "quote.reference",
  copy: "quote.copy",
  paste: "quote.paste",
  selectAll: "quote.selectAll",
} as const;

/** Everything the quote menu is built from. */
export interface QuoteMenuInput {
  /** The selection the body reported. */
  readonly facts: QuoteSelection;
  /** Whether the source can insert text; a read-only body cannot. */
  readonly canInsert: boolean;
  /** Whether the clipboard can be read right now (API present, not refused). */
  readonly canPaste: boolean;
  /** Whether the panel shows a commit version, whose lines are not the tree's. */
  readonly revision?: boolean;
  /** What the composer can take, or undefined when the view could not read it. */
  readonly inputTarget?: ReferenceTargetFacts | undefined;
}

/**
 * Build the menu for one right-click in a body.
 *
 * The reference row carries the line anchor in its label, so the reader sees
 * what the chip will name before clicking. It reuses the tree menu's block
 * reasons: the composer facts fail the same way here, and a commit version is
 * blocked for the same reason the tab strip blocks it. Paste exists only for a
 * source that can insert, and says why it cannot when the clipboard is unreadable.
 * @param input - the reported facts and the channel state.
 * @param t - translator bound to this package's namespace.
 * @returns the rows to render, in display order.
 */
export function buildQuoteMenu(input: QuoteMenuInput, t: (key: string) => string): readonly ContextMenuEntry[] {
  const { facts } = input;
  const anchor =
    facts.empty || facts.fromLine === facts.toLine
      ? ` L${String(facts.fromLine)}`
      : ` L${String(facts.fromLine)}-L${String(facts.toLine)}`;
  const block = referenceBlockReason(input.inputTarget) ?? (input.revision === true ? "revision" : undefined);
  const reference: ContextMenuEntry = {
    id: QUOTE_MENU_ACTION.reference,
    label: `${t("menu.reference")}${anchor}`,
    ...(block === undefined ? {} : { disabled: true, reason: t(`menu.reference.reason.${block}`) }),
  };
  const rows: ContextMenuEntry[] = [reference, { id: QUOTE_MENU_ACTION.copy, label: t("quote.copy") }];
  if (input.canInsert) {
    rows.push({
      id: QUOTE_MENU_ACTION.paste,
      label: t("quote.paste"),
      ...(input.canPaste ? {} : { disabled: true, reason: t("quote.paste.reason") }),
    });
  }
  rows.push({ id: QUOTE_MENU_ACTION.selectAll, label: t("quote.selectAll") });
  return rows;
}

/**
 * Convert a 1-based line range into `[from, to)` offsets of one text.
 *
 * The range selects whole lines through the last character of `toLine`, never
 * the line break after it; a single line collapses to its start, which is where
 * the caret rested when the quote was made. Lines outside the text clamp into
 * it: a paged surface restores against the page it holds, and a selection is
 * not worth throwing over a range that ran past the page.
 * @param text - the text the offsets address (one page, or the whole document).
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
  let from = 0;
  for (let line = 1; line < first; line += 1) from += (lines[line - 1]?.length ?? 0) + 1;
  if (first === last) return { from, to: from };
  let to = from;
  for (let line = first; line <= last; line += 1) {
    to += lines[line - 1]?.length ?? 0;
    if (line < last) to += 1;
  }
  return { from, to };
}
