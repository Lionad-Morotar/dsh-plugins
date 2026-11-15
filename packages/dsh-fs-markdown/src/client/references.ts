/**
 * Following a reference out of the rendered document.
 *
 * Reading mode is a page, not an editor: a path or a link in it is meant to be
 * opened, and the gesture for that is the platform's own — the primary modifier
 * plus a click, which the browser uses for "open this in the background" and
 * every editor uses for "go to definition". A plain click keeps the editor's
 * meaning, which is to put the caret in the block and let the source show.
 *
 * Two shapes can name somewhere else, and they are recognised in that order:
 * a construct the decoration planner already knows (a link's destination, a
 * code span's text), then a bare path written as running text. The first is
 * exact because the scanner found its bounds; the second is a guess bounded by
 * what a path may contain, and is only offered when the text reads as a name
 * rather than as prose.
 */
import { referenceAt, type DocumentReference } from "./decorations.ts";

/** The parts of a `MouseEvent` this module reads. */
export interface ModifierEvent {
  readonly metaKey?: boolean;
  readonly ctrlKey?: boolean;
}

/**
 * Whether this gesture is the follow gesture.
 *
 * Command on macOS and Control elsewhere are the same intent, and a document
 * opened on either platform should not need a second rule. Both are accepted on
 * both platforms because a Mac user on a PC keyboard and a Windows user with a
 * Mac layout both hit the other one.
 * @param event - the pointer event.
 * @returns true when the modifier that means "follow this" is held.
 */
export function hasFollowModifier(event: ModifierEvent): boolean {
  return event.metaKey === true || event.ctrlKey === true;
}

/**
 * Characters a path may be written with.
 *
 * `#` and `:` are here because a document writes `docs/a.md#L12` and
 * `src/a.ts:12`, and the fragment is stripped by whoever resolves the path. A
 * space is deliberately absent: prose puts spaces around its words, and a name
 * with a space in it is a path the reader would have written in a code span.
 */
const PATH_CHARACTER = /[A-Za-z0-9_\-./~\\:@%+$#]/u;

/** Trailing punctuation that belongs to the sentence rather than to the name. */
const TRAILING_PUNCTUATION = /[.,;:!?、。，）)\]}"'」』】]+$/u;

/** Leading punctuation a sentence or a bracket puts before a name. */
const LEADING_PUNCTUATION = /^[([{"'「『【]+/u;

/** A single segment reads as a file name only when it carries a real suffix. */
const BARE_FILE_NAME = /^[\w@+~-]+\.[A-Za-z][A-Za-z0-9]{0,9}$/u;

/**
 * Whether one stretch of text reads as a path rather than as a word.
 *
 * A separator makes the answer obvious. Without one, the text has to look like
 * a file name: an alphabetic suffix of a few characters, which is what keeps a
 * version (`v1.2`) and a decimal (`1.0`) out. A URL is kept because it is the
 * other thing a document links to, and the resolver tells the two apart.
 * @param token - the candidate, already trimmed.
 * @returns true when the reader could mean a file.
 */
function readsAsPath(token: string): boolean {
  if (token.length < 2) return false;
  // A leading dash is a command-line flag, not a name.
  if (token.startsWith("-")) return false;
  if (/^[A-Za-z][A-Za-z0-9+.-]*:\/\//u.test(token)) return true;
  if (token.includes("/") || token.includes("\\")) return true;
  return BARE_FILE_NAME.test(token);
}

/**
 * The bare path the pointer sits in, if the text around it reads as one.
 *
 * The token is grown in both directions over the characters a path may hold and
 * then trimmed of the punctuation its sentence put there, which is what lets
 * `see docs/a.md.` answer `docs/a.md`.
 * @param text - the whole document.
 * @param position - the offset the reader pointed at.
 * @returns the candidate path, or undefined when the text is prose.
 */
export function pathTokenAt(text: string, position: number): string | undefined {
  if (position < 0 || position >= text.length) return undefined;
  let start = position;
  while (start > 0 && PATH_CHARACTER.test(text[start - 1] ?? "")) start -= 1;
  let end = position;
  while (end < text.length && PATH_CHARACTER.test(text[end] ?? "")) end += 1;
  if (end <= start) return undefined;
  const token = text
    .slice(start, end)
    .replace(LEADING_PUNCTUATION, "")
    .replace(TRAILING_PUNCTUATION, "");
  return readsAsPath(token) ? token : undefined;
}

/**
 * The target the reader pointed at, in either shape.
 *
 * A construct the planner recognised wins: its bounds came from the same scan
 * that painted the page, so it is exact. A code span's text is held to the path
 * rules — a document is full of `` `npm run build` `` and following that would
 * open nothing — while a link's destination is taken as written, because the
 * author already said it is a link.
 * @param text - the whole document.
 * @param position - the offset the reader pointed at.
 * @returns what to follow, or undefined when nothing is there.
 */
export function followTargetAt(text: string, position: number): string | undefined {
  const reference: DocumentReference | undefined = referenceAt(text, position);
  if (reference !== undefined) {
    const target = reference.target.trim();
    if (target === "") return undefined;
    if (reference.kind === "link") return target;
    return readsAsPath(target) ? target : undefined;
  }
  return pathTokenAt(text, position);
}

/** The browser's answer for "which character is under this point". */
interface CaretPoint {
  readonly node: Node;
  readonly offset: number;
}

/**
 * The text position under one viewport point.
 *
 * Chromium and Firefox expose the caret-position API, WebKit only the range one;
 * a document that has neither (a test shim, an old embedding) answers undefined
 * and the gesture degrades to the element the event named. Both are probed
 * through `typeof` because the declarations are part of the DOM types while the
 * implementations are not part of every environment this runs in.
 * @param doc - the document the editor lives in.
 * @param x - viewport coordinate.
 * @param y - viewport coordinate.
 * @returns the node and the offset inside it, or undefined.
 */
export function caretPointAt(doc: Document, x: number, y: number): CaretPoint | undefined {
  if (typeof doc.caretPositionFromPoint === "function") {
    const position = doc.caretPositionFromPoint(x, y);
    if (position !== null && position.offsetNode.isConnected) {
      return { node: position.offsetNode, offset: position.offset };
    }
  }
  if (typeof doc.caretRangeFromPoint === "function") {
    const range = doc.caretRangeFromPoint(x, y);
    if (range !== null) return { node: range.startContainer, offset: range.startOffset };
  }
  return undefined;
}
