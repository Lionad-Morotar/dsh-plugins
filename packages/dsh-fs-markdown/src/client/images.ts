/**
 * The block-image scanner.
 *
 * Reading mode paints a document, and a screenshot the document links to is part
 * of what it says — a literal `![alt](path)` line is the one place where a page
 * still looks like source. The rule is deliberately narrow: an image alone on
 * its line. An image written inside running prose stays literal, because the
 * inline layer has no box model and a half-rendered sentence is worse than an
 * honest one.
 *
 * The scanner is a pure function over the document so the reading rules can be
 * asserted in Node, and so the planner and the widget agree on one answer rather
 * than on two lookalike regexes.
 *
 * Out of scope, on purpose: reference-style images (`![alt][ref]`), inline
 * images inside a paragraph, and images inside a blockquote or a list item —
 * those containers are rendered by their own branches, which treat their lines
 * as one block. Fenced code and the leading frontmatter are never scanned.
 */
import { frontmatterLast, isBlankLine, pairFences, splitLines } from "./lines.ts";

/** One image line: the block widget replaces exactly this range. */
export interface ImageBlock {
  /** First character of the line. */
  readonly from: number;
  /** End of the line, its terminator excluded. */
  readonly to: number;
  readonly line: number;
  /** The alt text as written; the widget shows it while the bytes load. */
  readonly alt: string;
  /** The destination as written, angle brackets and title removed. */
  readonly destination: string;
  /** Offset of the destination's first character, for the follow gesture. */
  readonly destinationFrom: number;
  /** The line as it appears in the source, for the widget's failure state. */
  readonly source: string;
}

/** Find the `)` that closes a destination, tolerating balanced parentheses. */
function closingParen(text: string, open: number): number {
  let depth = 0;
  for (let cursor = open; cursor < text.length; cursor += 1) {
    const char = text[cursor];
    if (char === "\\") {
      cursor += 1;
      continue;
    }
    if (char === "(") depth += 1;
    else if (char === ")") {
      depth -= 1;
      if (depth === 0) return cursor;
    }
  }
  return -1;
}

/**
 * Split a destination from its optional title.
 *
 * `<a path with spaces.png>` keeps its brackets' contents; anything else ends at
 * the first whitespace, and whatever follows is a title this renderer does not
 * paint. CommonMark allows both spellings and a real document uses both.
 * @param raw - the text between `](` and the closing `)`.
 * @returns the destination, or undefined when nothing is left.
 */
function destinationOf(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (trimmed.startsWith("<")) {
    const close = trimmed.indexOf(">");
    if (close === -1) return undefined;
    const inner = trimmed.slice(1, close).trim();
    return inner === "" ? undefined : inner;
  }
  const first = trimmed.split(/\s+/u, 1)[0] ?? "";
  return first === "" ? undefined : first;
}

/**
 * Read one trimmed line as a block image.
 * @param line - the line's text without its terminator.
 * @returns alt and destination, or undefined when the line is anything else.
 */
export function parseImageLine(
  line: string,
): { readonly alt: string; readonly destination: string; readonly destinationAt: number } | undefined {
  const open = line.indexOf("![");
  if (open !== 0) return undefined;
  const labelEnd = line.indexOf("](", 2);
  if (labelEnd === -1) return undefined;
  const close = closingParen(line, labelEnd + 1);
  // The image has to be the whole line: a trailing run of text would be a
  // paragraph with an image in it, which this renderer does not paint.
  if (close === -1 || line.slice(close + 1).trim() !== "") return undefined;
  const raw = line.slice(labelEnd + 2, close);
  const destination = destinationOf(raw);
  if (destination === undefined) return undefined;
  // Point at the destination's own first character: the follow gesture reads
  // the line back from there, so the offset has to survive the trimming above.
  const lead = raw.length - raw.trimStart().length;
  const angled = raw.trimStart().startsWith("<") ? 1 : 0;
  return { alt: line.slice(2, labelEnd), destination, destinationAt: labelEnd + 2 + lead + angled };
}

/**
 * Scan one document for block images.
 * @param text - the whole document.
 * @returns the images in document order.
 */
export function planImages(text: string): readonly ImageBlock[] {
  const lines = splitLines(text);
  const frontmatterEnd = frontmatterLast(lines);
  const fenceEnds = pairFences(lines, frontmatterEnd + 1);
  const images: ImageBlock[] = [];
  let index = frontmatterEnd + 1;
  while (index < lines.length) {
    const fenceEnd = fenceEnds.get(index);
    if (fenceEnd !== undefined) {
      index = fenceEnd + 1;
      continue;
    }
    const line = lines[index];
    if (line === undefined) break;
    const source = line.text.trim();
    // The parser works on the trimmed line, so a leading run of whitespace has
    // to be added back before an offset means anything in the document.
    const indent = line.text.length - line.text.trimStart().length;
    if (!isBlankLine(line.text)) {
      const parsed = parseImageLine(source);
      if (parsed !== undefined) {
        images.push({
          from: line.start,
          to: line.end,
          line: index,
          alt: parsed.alt,
          destination: parsed.destination,
          destinationFrom: line.start + indent + parsed.destinationAt,
          source: line.text,
        });
      }
    }
    index += 1;
  }
  return images;
}

/**
 * Whether one selection touches an image block.
 *
 * The widget is only painted while the selection is elsewhere; the moment a
 * reader puts the caret in it, the source has to come back — that is the same
 * rule tables follow and the reason the editor stays the single editable
 * surface.
 * @param image - the block.
 * @param selection - the active selection, or null when nothing is focused.
 * @returns true when the source should be shown instead of the picture.
 */
export function imageIntersects(
  image: ImageBlock,
  selection: { readonly from: number; readonly to: number } | null,
): boolean {
  if (selection === null) return false;
  return selection.from <= image.to && selection.to >= image.from;
}
