/**
 * The read model: pure projections over one snapshot.
 *
 * Everything the view has to decide is decided here, so the component only
 * places values. The split is not tidiness: the awkward cases (a `+0` that
 * should have been omitted, a binary file that must not claim zero lines, a
 * rename that has to keep its old path reachable) are the ones that get a
 * component wrong, and none of them need a DOM to test.
 *
 * No React and no DOM import: this module is the part a future preview, a test
 * and the tab all share.
 */
import type {
  ChangedFile,
  ChangedFileStatus,
  DiffHunk,
  FileDiff,
  ReviewIndex,
  ReviewSnapshot,
} from "../shared.ts";

/** The minus sign for a deletion count. U+2212, not a hyphen. */
const MINUS = "\u2212";

/** The plus sign for an addition count. */
const PLUS = "+";

/**
 * What a row's churn column reads.
 *
 * `null` means "do not print this side". A zero side is omitted rather than
 * printed as `+0`, because a file that only grew should read as one number, and
 * a pure rename should read as none.
 */
export interface Churn {
  readonly additions: number | null;
  readonly deletions: number | null;
  /** A label that replaces the numbers entirely, when there are none to show. */
  readonly note: "binary" | "untracked" | "conflicted" | null;
}

/** One path split for a two-part row: a weak directory and a strong name. */
export interface PathParts {
  /** The directory with its trailing slash, or "" for a root-level file. */
  readonly dir: string;
  readonly name: string;
}

/** The two numbers the stats row shows. */
export interface ReviewSummaryView {
  readonly files: number;
  readonly additions: number;
  readonly deletions: number;
}

/**
 * The one-letter mark for a status.
 *
 * `!` for a conflict and `?` for a status this package does not model: both are
 * deliberately not letters, so a reader cannot mistake them for a git code.
 * @param status - the change status.
 * @returns the mark shown in the row's badge.
 */
export function statusMark(status: ChangedFileStatus): "A" | "M" | "D" | "R" | "C" | "T" | "U" | "!" | "?" {
  switch (status) {
    case "added":
      return "A";
    case "modified":
      return "M";
    case "deleted":
      return "D";
    case "renamed":
      return "R";
    case "copied":
      return "C";
    case "type-changed":
      return "T";
    case "untracked":
      return "U";
    case "conflicted":
      return "!";
    default:
      return "?";
  }
}

/**
 * The churn a row shows.
 *
 * A conflict wins over a binary label: a conflicted path may also be binary, and
 * the conflict is the thing the reader has to act on. An untracked file has no
 * counts at all, so it is labelled rather than counted.
 * @param file - one changed file.
 * @returns the numbers to print, and the label that replaces them.
 */
export function churnOf(file: ChangedFile): Churn {
  if (file.status === "conflicted") return { additions: null, deletions: null, note: "conflicted" };
  if (file.untracked) return { additions: null, deletions: null, note: "untracked" };
  if (file.binary) return { additions: null, deletions: null, note: "binary" };
  const additions = file.additions !== null && file.additions > 0 ? file.additions : null;
  const deletions = file.deletions !== null && file.deletions > 0 ? file.deletions : null;
  return { additions, deletions, note: null };
}

/**
 * The text of a churn column.
 *
 * Kept beside `churnOf` so the two signs are spelled once: a caller that
 * formatted its own would be free to reach for a hyphen, and a hyphen does not
 * line up with the plus in a monospace face.
 * @param churn - the projection.
 * @returns the column's text, or "" when there is nothing to say.
 */
/**
 * One side of a churn reading, with the zero case spelled out.
 *
 * `+0` and `−0` are the failure this exists to prevent: a sign in front of a zero
 * reads as "a tiny amount of something" when the truth is "none", and a reader
 * scanning a row of numbers takes the sign as the fact. A zero side prints as a
 * bare `0` instead, and the other side keeps its sign.
 * @param sign - the side's sign, `+` or `−`.
 * @param value - the count.
 * @returns the label for that side.
 */
export function signedCount(sign: "+" | "-", value: number): string {
  if (value === 0) return "0";
  return `${sign === "+" ? PLUS : MINUS}${String(value)}`;
}

export function churnText(churn: Churn): string {
  const parts: string[] = [];
  if (churn.additions !== null) parts.push(`${PLUS}${String(churn.additions)}`);
  if (churn.deletions !== null) parts.push(`${MINUS}${String(churn.deletions)}`);
  return parts.join(" ");
}

/**
 * Split a path into its directory and its file name.
 *
 * The directory keeps its trailing slash so the two halves concatenate back to
 * the original path, which is what lets a row render them as two spans without
 * a separator of its own.
 * @param path - a repository-relative path.
 * @returns the two halves; the directory is "" for a root-level file.
 */
export function splitPath(path: string): PathParts {
  const cut = path.lastIndexOf("/");
  if (cut < 0) return { dir: "", name: path };
  return { dir: path.slice(0, cut + 1), name: path.slice(cut + 1) };
}

/**
 * Order the change list for reading.
 *
 * Largest churn first, because that is what a reviewer triages by, and a path
 * tiebreak so two reads of one tree agree. A file whose counts are unknown (a
 * binary, an untracked file) sorts as zero churn rather than being dropped: it
 * is still a change, it just has nothing to rank on.
 *
 * The input is not mutated: the snapshot is the host's answer, and reordering it
 * in place would make the next render depend on the last one.
 * @param files - the snapshot's file list.
 * @returns a new list, largest change first.
 */
export function sortFiles(files: readonly ChangedFile[]): ChangedFile[] {
  const churn = (file: ChangedFile): number => (file.additions ?? 0) + (file.deletions ?? 0);
  return [...files].sort((left, right) => {
    const difference = churn(right) - churn(left);
    if (difference !== 0) return difference;
    return left.path < right.path ? -1 : left.path > right.path ? 1 : 0;
  });
}

/**
 * The totals the stats row shows.
 *
 * The snapshot's own summary is preferred, because the host computed it over the
 * same file list and rounding it again here would be a second opinion. It is
 * aggregated from the files when the field is missing or its file count is zero,
 * which is what a host that grew the field later would send.
 * @param snapshot - one review snapshot.
 * @returns the file count and the two line totals.
 */
export function summaryOf(snapshot: ReviewSnapshot): ReviewSummaryView {
  const declared = snapshot.summary;
  const files = declared !== undefined && declared.files > 0 ? declared.files : snapshot.files.length;
  if (declared !== undefined && declared.files > 0) {
    return { files, additions: declared.additions, deletions: declared.deletions };
  }
  let additions = 0;
  let deletions = 0;
  for (const file of snapshot.files) {
    additions += file.additions ?? 0;
    deletions += file.deletions ?? 0;
  }
  return { files, additions, deletions };
}

/**
 * The short form of a revision, for a header that has no room for forty hex.
 * @param ref - a full sha, a short sha, or a ref name.
 * @returns the first seven characters.
 */
export function shortRef(ref: string): string {
  return ref.slice(0, 7);
}

/**
 * Fill the named placeholders in one template.
 *
 * A missing value leaves its placeholder in place rather than printing
 * `undefined`: a visible `{base}` is a bug report, and `undefined` in a header is
 * a support ticket.
 * @param template - the sentence, with `{name}` placeholders.
 * @param values - the values to substitute.
 * @returns the filled sentence.
 */
export function fill(template: string, values: Readonly<Record<string, string>>): string {
  return template.replace(/\{(\w+)\}/gu, (whole, key: string) => values[key] ?? whole);
}

/**
 * One row of the detail panel.
 *
 * Two shapes, because a diff is two things on screen: a hunk header that says
 * where in the file the reader is, and a line. Flattening them into one list
 * keeps the render a single `map`, and it keeps the hunk header's position
 * meaningful, which a nested structure would have to re-derive.
 */
export type DiffRow =
  | { readonly kind: "hunk"; readonly header: string }
  | {
      readonly kind: "line";
      readonly key: string;
      readonly lineKind: "add" | "del" | "context";
      readonly oldLine: number | null;
      readonly newLine: number | null;
      /** The gutter character: `+`, `\u2212` or a space for context. */
      readonly sign: string;
      readonly text: string;
    };

/**
 * The `@@` header of one hunk, spelled the way git spells it.
 * @param hunk - one hunk.
 * @returns the header line, with the function heading when the hunk has one.
 */
export function hunkHeader(hunk: DiffHunk): string {
  const range = `@@ -${String(hunk.oldStart)},${String(hunk.oldLines)} +${String(hunk.newStart)},${String(hunk.newLines)} @@`;
  return hunk.heading === undefined || hunk.heading === "" ? range : `${range} ${hunk.heading}`;
}

/**
 * The sign a line shows in the gutter.
 * @param kind - the line's kind.
 * @returns the character, with a space for a context line so the text does not
 *   shift left against the changed lines.
 */
function signOf(kind: "add" | "del" | "context"): string {
  if (kind === "add") return "+";
  if (kind === "del") return MINUS;
  return " ";
}

/**
 * One line row.
 *
 * The key is the pair of line numbers rather than an index: a diff can repeat a
 * line's text, and an index would make React reuse a row across a hunk boundary
 * when the list changes.
 * @param lineKind - add, del or context.
 * @param oldLine - the old side's number, or null.
 * @param newLine - the new side's number, or null.
 * @param text - the line's text.
 * @returns the row.
 */
function lineRow(
  lineKind: "add" | "del" | "context",
  oldLine: number | null,
  newLine: number | null,
  text: string,
): Extract<DiffRow, { kind: "line" }> {
  return {
    kind: "line",
    key: `${String(oldLine ?? "x")}:${String(newLine ?? "x")}`,
    lineKind,
    oldLine,
    newLine,
    sign: signOf(lineKind),
    text,
  };
}

/** One side of one hunk, as contiguous text the tokenizer can parse. */
export interface DiffHighlightBlock {
  readonly old: string;
  readonly new: string;
}

/** Where one rendered line sits in the block its tokens come from. */
export interface DiffHighlightLine {
  readonly key: string;
  /** Index into {@link DiffHighlightLayout.blocks}. */
  readonly block: number;
  readonly side: "old" | "new";
  /** 0-based line index inside that block's side text. */
  readonly line: number;
}

/**
 * The tokenizing plan for one diff.
 *
 * A diff is not a document: hunks jump, and each side of a hunk is a different
 * contiguous run of a different file. So the plan hands the tokenizer one string
 * per side per hunk and remembers where each rendered line landed in it. A
 * context line belongs to both sides; it is coloured from the new side because
 * that is the version the reader keeps.
 */
export interface DiffHighlightLayout {
  readonly blocks: readonly DiffHighlightBlock[];
  readonly lines: readonly DiffHighlightLine[];
  /**
   * First line of the file, when this diff shows it.
   *
   * Only used for extensionless files: a shebang is how they say what they are.
   * A hunk that starts at line 40 must not offer its first line as evidence.
   */
  readonly firstLine: string | undefined;
}

/**
 * How the detail panel should draw this file.
 *
 * `diff` is the hunk table: only the changed regions, which is all a file past
 * the read budget can offer.
 *
 * `full` is the whole file with the changes still marked in place: every line of
 * the new side, the deleted lines where they used to sit, no hunk headers. This
 * is what a reviewer reads, because "what changed" is a question about a file
 * they have not seen.
 *
 * `file` is the whole file as a file: one line number per line, no sign column,
 * no tint. It is used when the change *is* the file (a new or a deleted one), so
 * there is no second position to compare against and every line would otherwise
 * carry the same mark.
 */
export type DiffMode = "diff" | "file" | "full";

/** One file's detail, flattened once for both the renderer and the tokenizer. */
export interface DiffLayout {
  readonly mode: DiffMode;
  readonly rows: DiffRow[];
  /** Null for a binary diff: there are no lines to colour. */
  readonly highlight: DiffHighlightLayout | null;
}

/**
 * Whether this change adds the file rather than editing it.
 *
 * Two answers reach the panel for the same fact: an untracked file arrives as its
 * own shape, while a newly added tracked file arrives as a diff whose every hunk
 * has zero old lines. The second is only treated as a whole file when the new
 * side really is contiguous from line one; a hunk set with gaps is a partial
 * picture and stays a diff.
 * @param diff - one file's detail.
 * @returns true when the panel should draw the file instead of a diff.
 */
export function isWholeFileAddition(diff: FileDiff): boolean {
  if (diff.kind === "untracked") return true;
  if (diff.kind !== "text" || diff.hunks.length === 0) return false;
  let expected = 1;
  for (const hunk of diff.hunks) {
    if (hunk.oldLines !== 0) return false;
    for (const line of hunk.lines) {
      if (line.kind === "del" || line.newLine !== expected) return false;
      expected += 1;
    }
  }
  return true;
}

/**
 * Lay one two-sided diff over the file it changed.
 *
 * The hunk list says where the edits are, the new side says what the file looks
 * like around them. Everything between two hunks is a plain line, and its old
 * number is the new one shifted by how many lines the edits so far added or
 * removed: a deletion moves every later line down by one, an addition up.
 *
 * The whole new side is one tokenizing block, because that is what it is: one
 * document. A hunk's deleted lines are tokenized from that hunk's own old side,
 * where they are contiguous; they have no position in the new file to borrow.
 * @param diff - the text diff, with the new side attached.
 * @param full - the new side, line for line.
 * @returns the rows and the plan that colours them.
 */
function wholeFileLayout(
  diff: Extract<FileDiff, { kind: "text" }>,
  full: readonly string[],
): DiffLayout {
  const rows: DiffRow[] = [];
  const blocks: DiffHighlightBlock[] = [{ old: "", new: full.join("\n") }];
  const plans: DiffHighlightLine[] = [];
  // Line numbers: old = new + shift, where shift counts deletions minus additions.
  let shift = 0;
  let emitted = 0;
  const plain = (newLine: number): void => {
    const row = lineRow("context", newLine + shift, newLine, full[newLine - 1] ?? "");
    rows.push(row);
    plans.push({ key: row.key, block: 0, side: "new", line: newLine - 1 });
    emitted = newLine;
  };

  for (const hunk of diff.hunks) {
    const firstNew = hunk.lines.find(line => line.newLine !== null)?.newLine ?? hunk.newStart + 1;
    for (let line = emitted + 1; line < firstNew; line += 1) plain(line);
    const deleted = hunk.lines.some(line => line.kind === "del");
    const oldBlock = deleted
      ? blocks.push({ old: hunk.lines.filter(line => line.kind !== "add").map(line => line.text).join("\n"), new: "" }) - 1
      : 0;
    let oldIndex = 0;
    for (const line of hunk.lines) {
      const row = lineRow(line.kind, line.oldLine, line.newLine, line.text);
      rows.push(row);
      if (line.kind === "del") {
        plans.push({ key: row.key, block: oldBlock, side: "old", line: oldIndex });
        oldIndex += 1;
        shift += 1;
      } else {
        plans.push({ key: row.key, block: 0, side: "new", line: (line.newLine ?? 1) - 1 });
        // A context line is on both sides; an added one only on the new side,
        // which is why it moves every later old number up by one.
        if (line.kind === "context") oldIndex += 1;
        else shift -= 1;
        emitted = line.newLine ?? emitted;
      }
    }
  }
  for (let line = emitted + 1; line <= full.length; line += 1) plain(line);
  return { mode: "full", rows, highlight: { blocks, lines: plans, firstLine: full[0] } };
}

/**
 * Flatten one file's detail into the rows the panel renders.
 *
 * The line numbers are taken from the wire, never recounted: git already
 * computed them, and a second count drifts at the first gap between hunks. That
 * is also why a deleted or untracked file gets its numbers here rather than in
 * the component: those two shapes carry no numbers at all, so this is the only
 * place that knows a whole file is numbered from one.
 *
 * The same walk builds the highlight plan, because the plan is keyed by row and
 * a second walk would be free to disagree about which line is which. A binary
 * file produces no rows and no plan: the panel shows a size instead, and an
 * empty table with a header would read as a broken render.
 * @param diff - one file's detail.
 * @returns the rows in reading order, and the plan that colours them.
 */
export function diffLayout(diff: FileDiff): DiffLayout {
  if (diff.kind === "binary") return { mode: "diff", rows: [], highlight: null };
  if (diff.kind === "deleted") {
    const rows = diff.lines.map((text, index) => lineRow("del", index + 1, null, text));
    return {
      mode: "diff",
      rows,
      highlight: {
        blocks: [{ old: diff.lines.join("\n"), new: "" }],
        lines: rows.map((row, index) => ({ key: row.key, block: 0, side: "old", line: index })),
        firstLine: diff.lines[0],
      },
    };
  }
  if (diff.kind === "untracked") {
    const rows = diff.lines.map((text, index) => lineRow("add", null, index + 1, text));
    return {
      mode: "file",
      rows,
      highlight: {
        blocks: [{ old: "", new: diff.lines.join("\n") }],
        lines: rows.map((row, index) => ({ key: row.key, block: 0, side: "new", line: index })),
        firstLine: diff.lines[0],
      },
    };
  }
  const rows: DiffRow[] = [];
  const blocks: DiffHighlightBlock[] = [];
  const lines: DiffHighlightLine[] = [];
  let firstLine: string | undefined;
  for (const hunk of diff.hunks) {
    const block = blocks.length;
    blocks.push({
      old: hunk.lines.filter(line => line.kind !== "add").map(line => line.text).join("\n"),
      new: hunk.lines.filter(line => line.kind !== "del").map(line => line.text).join("\n"),
    });
    rows.push({ kind: "hunk", header: hunkHeader(hunk) });
    let oldIndex = 0;
    let newIndex = 0;
    for (const line of hunk.lines) {
      const row = lineRow(line.kind, line.oldLine, line.newLine, line.text);
      rows.push(row);
      if (line.kind === "del") {
        lines.push({ key: row.key, block, side: "old", line: oldIndex });
        oldIndex += 1;
      } else if (line.kind === "add") {
        lines.push({ key: row.key, block, side: "new", line: newIndex });
        newIndex += 1;
      } else {
        lines.push({ key: row.key, block, side: "new", line: newIndex });
        oldIndex += 1;
        newIndex += 1;
      }
      if (firstLine === undefined && (line.oldLine === 1 || line.newLine === 1)) firstLine = line.text;
    }
  }
  if (isWholeFileAddition(diff)) {
    // One file, one block: the new side of every hunk in order is the file, and
    // the hunk headers would only explain a comparison the reader is not making.
    const fileRows = rows
      .filter((row): row is Extract<DiffRow, { kind: "line" }> => row.kind === "line")
      .map(row => lineRow(row.lineKind, null, row.newLine, row.text));
    return {
      mode: "file",
      rows: fileRows,
      highlight: {
        blocks: [{ old: "", new: blocks.map(block => block.new).filter(part => part !== "").join("\n") }],
        lines: fileRows.map((row, index) => ({ key: row.key, block: 0, side: "new", line: index })),
        firstLine: fileRows[0]?.text,
      },
    };
  }
  // A file that changed between the diff and the read of it would leave the last
  // hunks pointing past the end of the text; the hunk view is still honest, a
  // whole-file view built from a shorter file is not.
  const full = diff.full;
  const covers = full !== undefined && !diff.truncated && diff.hunks.every(hunk =>
    hunk.newLines === 0 || hunk.newStart + hunk.newLines - 1 <= full.length,
  );
  if (covers && full !== undefined) return wholeFileLayout(diff, full);
  return { mode: "diff", rows, highlight: { blocks, lines, firstLine } };
}

/**
 * Flatten one file's detail into the rows the panel renders.
 * @param diff - one file's detail.
 * @returns the rows, in reading order.
 */
export function diffRows(diff: FileDiff): DiffRow[] {
  return diffLayout(diff).rows;
}

/**
 * A byte count as a reader would say it.
 *
 * Binary sizes span four orders of magnitude, and a raw byte count is unreadable
 * at the top of that range: a 2MB icon and a 2048-byte one should not look
 * alike. One decimal is enough to tell them apart without implying precision
 * nobody has.
 * @param bytes - the size in bytes.
 * @returns the formatted size.
 */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${String(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * One reading of the index, as the four cards and their annotations need it.
 *
 * `partial` is null when the index finished, and otherwise the "320/400" pair
 * the card prints beside its number. It is a separate field rather than a
 * formatted string so the view can decide where it goes and a test can assert
 * the numbers rather than a sentence.
 *
 * `unresolved` is a lower bound and is carried as one: a count of zero means
 * "nothing failed to resolve", which is a fact, while a count above zero means
 * "at least this many", because the index may not have looked at everything.
 */
export interface IndexReadings {
  readonly additions: number;
  readonly deletions: number;
  readonly files: number;
  readonly newImports: number;
  readonly droppedImports: number;
  readonly unresolved: number;
  /** Parsed-of-total, when the index stopped before finishing. */
  readonly partial: { readonly parsed: number; readonly total: number } | null;
  /** Why the index stopped, when it did; the host's own words. */
  readonly note: string | null;
  /** Every file the index covered, including the ones nothing happened to. */
  readonly indexedFiles: number;
}

/**
 * Project the four headline readings off one index.
 *
 * The line counts come from the change entries rather than from the directory
 * totals: the totals sum the same numbers, but a directory aggregate is a
 * subtree sum and the headline is about the change set. Reading them from the
 * entries keeps the card and the list on one source.
 *
 * A file count of zero is a real zero — the change set is empty — while an
 * unfinished index is reported through `partial` instead, so the card never has
 * to guess which of the two it is looking at.
 * @param index - the host's index answer.
 * @returns the readings.
 */
export function indexReadings(index: ReviewIndex): IndexReadings {
  let additions = 0;
  let deletions = 0;
  for (const entry of index.changed) {
    additions += entry.additions ?? 0;
    deletions += entry.deletions ?? 0;
  }
  return {
    additions,
    deletions,
    files: index.changed.length,
    newImports: index.imports.newImports,
    droppedImports: index.imports.droppedImports,
    unresolved: index.unresolved.count,
    partial: index.indexed.complete
      ? null
      : { parsed: index.indexed.parsed, total: index.indexed.files },
    note: index.indexed.note,
    indexedFiles: index.indexed.files,
  };
}
