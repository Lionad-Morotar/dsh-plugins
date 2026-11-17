/**
 * Gitee's patch string into hunks, and the whole-file assembly that puts a
 * change back into the file it happened in.
 *
 * The logic is the review map's, adapted to a patch that arrives as a plain
 * string from the compare endpoint (the pulls/files endpoint wraps it in an
 * object; this package reads compare, so there is nothing to unwrap). Line
 * numbers are counted from each `@@` header rather than trusted from any
 * other source, and a `\ No newline at end of file` marker is dropped: it is
 * a property of the neighbouring line, and keeping it would shift every
 * number after it.
 *
 * No Node builtins: the preview imports this module into a browser bundle to
 * assemble its fixtures through the same code the host uses, so the byte
 * budget is measured with the global TextEncoder rather than Buffer.
 */
import type { CompareFile, DiffHunk, DiffLine, FileDiff } from "../shared.ts";

/**
 * Where a diff stops being worth rendering.
 *
 * A generated lockfile can be tens of thousands of lines and no reader wants
 * it, while a 4000-line source file is a legitimate review. The byte limit
 * catches the pathological single-line case the line limit cannot see.
 */
export const MAX_DIFF_BYTES = 1024 * 1024;
export const MAX_DIFF_LINES = 5000;

/** One parsed `@@` header. */
export interface HunkHeader {
  readonly oldStart: number;
  readonly oldLines: number;
  readonly newStart: number;
  readonly newLines: number;
  readonly heading?: string;
}

/**
 * Split text into lines without inventing an empty last line.
 *
 * A file's trailing newline terminates its last line; it does not start
 * another one. Treating it as a line would show a phantom blank row at the
 * bottom of every whole file.
 * @param text - the file or block text.
 * @returns the lines.
 */
export function splitLines(text: string): string[] {
  if (text === "") return [];
  const lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines;
}

/**
 * Parse one `@@ -a,b +c,d @@ heading` line.
 *
 * The counts are optional in the format (`@@ -1 +1 @@` means one line each),
 * and the heading is everything after the closing `@@`.
 * @param line - the header line.
 * @returns the parsed header, or null when the line is not one.
 */
export function parseHunkHeader(line: string): HunkHeader | null {
  const match = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/u.exec(line);
  if (match === null) return null;
  const heading = match[5] ?? "";
  return {
    oldStart: Number.parseInt(match[1] ?? "0", 10),
    oldLines: Number.parseInt(match[2] ?? "1", 10),
    newStart: Number.parseInt(match[3] ?? "0", 10),
    newLines: Number.parseInt(match[4] ?? "1", 10),
    ...(heading === "" ? {} : { heading }),
  };
}

/**
 * Turn one file's unified diff into hunks with absolute line numbers.
 *
 * A preamble (`diff --git`, `index`, `---`, `+++`) is skipped: Gitee's compare
 * patch usually starts at the first header, but a preamble must not become a
 * phantom hunk when one is present.
 * @param text - the patch string.
 * @returns the hunks, in file order.
 */
export function parseHunks(text: string): DiffHunk[] {
  const hunks: DiffHunk[] = [];
  let current: { header: HunkHeader; lines: DiffLine[]; oldLine: number; newLine: number } | null = null;

  const flush = (): void => {
    if (current === null) return;
    hunks.push({ ...current.header, lines: current.lines });
    current = null;
  };

  for (const line of splitLines(text)) {
    const header = parseHunkHeader(line);
    if (header !== null) {
      flush();
      current = { header, lines: [], oldLine: header.oldStart, newLine: header.newStart };
      continue;
    }
    if (current === null) continue;
    if (line.startsWith("\\")) continue;
    const marker = line[0];
    const body = line.slice(1);
    if (marker === "+") {
      current.lines.push({ kind: "add", oldLine: null, newLine: current.newLine, text: body });
      current.newLine += 1;
    } else if (marker === "-") {
      current.lines.push({ kind: "del", oldLine: current.oldLine, newLine: null, text: body });
      current.oldLine += 1;
    } else {
      // A context line starts with a space; an empty line inside a hunk is a
      // blank context line, not a terminator.
      current.lines.push({ kind: "context", oldLine: current.oldLine, newLine: current.newLine, text: body });
      current.oldLine += 1;
      current.newLine += 1;
    }
  }
  flush();
  return hunks;
}

/** The UTF-8 byte length of a text, without Node's Buffer. */
function byteLength(text: string): number {
  return new TextEncoder().encode(text).length;
}

/**
 * Whether a text is over the reading budget, by lines or by bytes.
 * @param text - the file or patch text.
 * @returns true when it should not be rendered whole.
 */
export function overBudget(text: string): boolean {
  if (byteLength(text) > MAX_DIFF_BYTES) return true;
  return splitLines(text).length > MAX_DIFF_LINES;
}

/**
 * The lines of a whole file, or undefined when it is over the budget.
 * @param text - the file text.
 * @returns the lines, or undefined.
 */
export function wholeFileLines(text: string): readonly string[] | undefined {
  if (overBudget(text)) return undefined;
  return splitLines(text);
}

/**
 * Keep the leading hunks within the line budget, cutting the last one short.
 *
 * A prefix keeps its line numbers honest: each line's number was computed
 * from the header, and nothing after the cut is renumbered. The first change
 * of an enormous single hunk survives, because dropping it would return an
 * empty diff that tells the reader nothing.
 * @param hunks - the parsed hunks.
 * @returns the leading hunks, with the last one possibly cut short.
 */
function clampHunks(hunks: readonly DiffHunk[]): DiffHunk[] {
  const kept: DiffHunk[] = [];
  let lines = 0;
  for (const hunk of hunks) {
    const room = MAX_DIFF_LINES - lines;
    if (room <= 0) break;
    if (hunk.lines.length <= room) {
      kept.push(hunk);
      lines += hunk.lines.length;
      continue;
    }
    kept.push({ ...hunk, lines: hunk.lines.slice(0, room) });
    break;
  }
  return kept;
}

/**
 * Whether the whole new side covers every hunk's new-side range.
 *
 * A contents read can answer a file that has moved on since the compare (a
 * push between the two reads); attaching it would put deleted lines at
 * positions the text no longer has. Hunks alone are the honest fallback.
 * @param full - the new side's lines.
 * @param hunks - the parsed hunks.
 * @returns true when the assembly is safe.
 */
function covers(full: readonly string[], hunks: readonly DiffHunk[]): boolean {
  for (const hunk of hunks) {
    if (hunk.newLines > 0 && hunk.newStart + hunk.newLines - 1 > full.length) return false;
  }
  return true;
}

/**
 * Assemble one two-sided file's diff from its patch and (maybe) its full text.
 *
 * Truncation has three sources, and all of them degrade to hunks only: the
 * platform cut this file's patch, the patch is over our own budget, or the
 * whole file could not be read / does not cover the hunks. The reader is told
 * via `truncated` whenever the patch itself is incomplete; a missing `full`
 * with `truncated: false` means the file read failed, and the hunks still
 * stand on their own.
 * @param path - the repository-relative path.
 * @param file - the compare's row for this path (its truncated flag).
 * @param patch - the compare's patch string.
 * @param full - the new side's lines, when a contents read established them.
 * @returns the text diff.
 */
export function assembleTextDiff(
  path: string,
  file: CompareFile,
  patch: string,
  full: readonly string[] | undefined,
): FileDiff {
  const hunks = parseHunks(patch);
  const lineCount = hunks.reduce((total, hunk) => total + hunk.lines.length, 0);
  const truncated = file.truncated || byteLength(patch) > MAX_DIFF_BYTES || lineCount > MAX_DIFF_LINES;
  const kept = truncated ? clampHunks(hunks) : hunks;
  const attachable =
    !truncated && full !== undefined && !overBudget(full.join("\n")) && covers(full, kept) ? full : undefined;
  return {
    kind: "text",
    path,
    hunks: kept,
    truncated,
    ...(attachable === undefined ? {} : { full: attachable }),
  };
}
