/**
 * The read model: pure projections over one pull list and its diffs.
 *
 * Everything the view has to decide is decided here, so the component only
 * places values. The split is not tidiness: the awkward cases (a queue ordered
 * by the wrong clock, an author shown as a login when a name exists, a repo
 * input that accepts a path it cannot address, a deleted line drawn at the
 * wrong position in the whole file) are the ones that get a component wrong,
 * and none of them need a DOM to test.
 *
 * No React and no DOM import: this module is the part a preview, a test and
 * the tab all share.
 */
import {
  repoSegment,
  type CompareFile,
  type CompareFileStatus,
  type DiffHunk,
  type FileDiff,
  type PrComment,
  type PullSummary,
} from "../shared.ts";

/**
 * The review queue order: freshest activity first, newer number breaking a tie.
 *
 * A review queue is read by "what changed since I last looked", which is the
 * update clock, not the creation clock: an old pull that just received a push
 * is the one a reviewer must see again. Instants are compared, not spellings:
 * Gitee sends offsets, and two spellings of one moment must not reorder.
 * @param pulls - the list as the platform sent it.
 * @returns a new sorted list; the input is not mutated.
 */
export function sortPulls(pulls: readonly PullSummary[]): PullSummary[] {
  return [...pulls].sort((left, right) => {
    const byActivity = Date.parse(right.updatedAt) - Date.parse(left.updatedAt);
    if (Number.isFinite(byActivity) && byActivity !== 0) return byActivity;
    return right.number - left.number;
  });
}

/**
 * The author as a person reads it: the display name when there is one.
 * @param pull - the pull.
 * @returns the name, or the login, or empty when both are absent.
 */
export function pullAuthor(pull: PullSummary): string {
  return pull.authorName !== "" ? pull.authorName : pull.authorLogin;
}

/**
 * The branch reading: source into target, the direction the merge will go.
 * @param pull - the pull.
 * @returns the label.
 */
export function branchLabel(pull: PullSummary): string {
  return `${pull.head.ref} → ${pull.base.ref}`;
}

/** The state words the copy has a translation for; anything else is unknown. */
export type StateKey = "open" | "closed" | "merged" | "unknown";

/**
 * Narrow the platform's state word to one the copy can render.
 * @param state - the raw state.
 * @returns the key.
 */
export function stateKey(state: string): StateKey {
  return state === "open" || state === "closed" || state === "merged" ? state : "unknown";
}

/** The state word a pull row or the meta header shows; shared by both halves. */
export function stateWord(
  state: string,
  strings: { readonly stateOpen: string; readonly stateClosed: string; readonly stateMerged: string; readonly stateUnknown: string },
): string {
  const key = stateKey(state);
  if (key === "open") return strings.stateOpen;
  if (key === "closed") return strings.stateClosed;
  if (key === "merged") return strings.stateMerged;
  return strings.stateUnknown;
}

/**
 * Parse the repository input into the two segments the routes address.
 *
 * Exactly one slash, both segments valid upstream: a shape this cannot parse
 * is a shape the API cannot answer, and refusing it here keeps the round trip
 * from being spent on a 400.
 * @param text - what the reader typed.
 * @returns the two segments, or undefined.
 */
export function parseRepoInput(text: string): { readonly owner: string; readonly repo: string } | undefined {
  const trimmed = text.trim();
  const parts = trimmed.split("/");
  if (parts.length !== 2) return undefined;
  const owner = repoSegment(parts[0] ?? "");
  const repo = repoSegment(parts[1] ?? "");
  if (owner === undefined || repo === undefined) return undefined;
  return { owner, repo };
}

/**
 * The pull's page on Gitee: what a browser tab addresses.
 *
 * The repository halves come from the loaded repository, never from the
 * input's current draft: a reader may have typed a new owner/repo without
 * loading it, and opening or copying a link for the old list must still name
 * the pull they are looking at.
 * @param owner - the repository owner.
 * @param repo - the repository name.
 * @param number - the pull number.
 * @returns the absolute URL.
 */
export function pullWebUrl(owner: string, repo: string, number: number): string {
  return `https://gitee.com/${owner}/${repo}/pulls/${String(number)}`;
}

/**
 * Fill the named placeholders in one template.
 *
 * A missing value leaves its placeholder in place rather than printing
 * `undefined`: a visible `{count}` is a bug report, and `undefined` in a header
 * is a support ticket.
 * @param template - the sentence, with `{name}` placeholders.
 * @param values - the values to substitute.
 * @returns the filled sentence.
 */
export function fill(template: string, values: Readonly<Record<string, string>>): string {
  return template.replace(/\{(\w+)\}/gu, (whole, key: string) => values[key] ?? whole);
}

/**
 * The file list order: the largest change first, path breaking a tie.
 *
 * A reviewer opens the file most likely to hold the substance of the pull;
 * the platform's order is the diff's, which is alphabetical and says nothing
 * about where to start. Churn is additions plus deletions: a rewrite of equal
 * size is as much work to read as an addition of that size.
 * @param files - the compare's file list.
 * @returns a new sorted list; the input is not mutated.
 */
export function sortFiles(files: readonly CompareFile[]): CompareFile[] {
  return [...files].sort((left, right) => {
    const byChurn = right.additions + right.deletions - (left.additions + left.deletions);
    if (byChurn !== 0) return byChurn;
    return left.filename < right.filename ? -1 : left.filename > right.filename ? 1 : 0;
  });
}

/**
 * The one-letter status mark a file row leads with.
 * @param status - the compare's status.
 * @returns the letter; `?` for a status this package does not model.
 */
export function statusMark(status: CompareFileStatus): "A" | "M" | "D" | "R" | "?" {
  if (status === "added") return "A";
  if (status === "modified") return "M";
  if (status === "removed") return "D";
  if (status === "renamed") return "R";
  return "?";
}

/** One file's churn, with a zero side omitted rather than printed as +0. */
export interface FileChurn {
  readonly additions: number | null;
  readonly deletions: number | null;
}

/**
 * Read one file's churn for the row.
 * @param file - the compare's row.
 * @returns the two sides, null where the count is zero.
 */
export function fileChurn(file: CompareFile): FileChurn {
  return {
    additions: file.additions > 0 ? file.additions : null,
    deletions: file.deletions > 0 ? file.deletions : null,
  };
}

/** The minus a deletion count uses: a real minus sign, not a hyphen. */
const MINUS = "\u2212";

/**
 * Spell one file's churn the way the row reads it.
 * @param churn - the two sides.
 * @returns `+6 −3`, `+6`, `−3`, or empty for a pure rename.
 */
export function churnText(churn: FileChurn): string {
  const parts: string[] = [];
  if (churn.additions !== null) parts.push(`+${String(churn.additions)}`);
  if (churn.deletions !== null) parts.push(`${MINUS}${String(churn.deletions)}`);
  return parts.join(" ");
}

/** A path split for the row: a weak directory and a strong name. */
export interface PathParts {
  readonly dir: string;
  readonly name: string;
}

/**
 * Split a repository path so the row can de-emphasize the directory.
 * @param path - the repository-relative path.
 * @returns the directory with its trailing slash, and the file name.
 */
export function splitPath(path: string): PathParts {
  const index = path.lastIndexOf("/");
  return index === -1 ? { dir: "", name: path } : { dir: path.slice(0, index + 1), name: path.slice(index + 1) };
}

/**
 * A byte count as a reader would say it.
 *
 * Binary sizes span orders of magnitude; one decimal tells a 2MB icon from a
 * 2KB one without implying precision nobody has.
 * @param bytes - the size in bytes.
 * @returns the formatted size.
 */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${String(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * One row of the diff reading.
 *
 * Two shapes, because a diff is two things on screen: a hunk header that says
 * where in the file the reader is, and a line. Flattening them into one list
 * keeps the render a single map and the header's position meaningful.
 */
export type DiffRow =
  | { readonly kind: "hunk"; readonly header: string }
  | {
      readonly kind: "line";
      readonly key: string;
      readonly lineKind: "add" | "del" | "context";
      readonly oldLine: number | null;
      readonly newLine: number | null;
      /** The gutter character: `+`, `−`, or a space for context. */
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

/** The sign a line shows in the gutter; a space keeps context aligned. */
function signOf(kind: "add" | "del" | "context"): string {
  if (kind === "add") return "+";
  if (kind === "del") return MINUS;
  return " ";
}

/**
 * One line row, keyed by its number pair rather than an index: a diff can
 * repeat a line's text, and an index would let React reuse a row across a
 * hunk boundary when the list changes.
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
 * contiguous run. The plan hands the tokenizer one string per side per hunk
 * and remembers where each rendered line landed. A context line belongs to
 * both sides; it is coloured from the new side, the version the reader keeps.
 */
export interface DiffHighlightLayout {
  readonly blocks: readonly DiffHighlightBlock[];
  readonly lines: readonly DiffHighlightLine[];
  /**
   * First line of the file, when this diff shows it. Only used for
   * extensionless files: a shebang decides the language there.
   */
  readonly firstLine: string | undefined;
}

/**
 * How the diff is drawn.
 *
 * - `diff`: hunks with both gutters, or a deleted file's old side.
 * - `file`: one side whole (an added file): one gutter, no sign, no tint.
 * - `full`: the change spread through the whole new file, deleted lines at
 *   their old position; both gutters stay, because a line's old number is
 *   exactly what a reviewer cross-references against the base branch.
 */
export type DiffMode = "diff" | "file" | "full";

/** The rows plus the highlight plan, built in one pass so they cannot disagree. */
export interface DiffLayout {
  readonly mode: DiffMode;
  readonly rows: readonly DiffRow[];
  readonly highlight: DiffHighlightLayout | null;
}

/**
 * Lay one two-sided diff over the file it changed.
 *
 * The hunk list says where the edits are, the new side says what the file
 * looks like around them. Everything between two hunks is a plain line, and
 * its old number is the new one shifted by how many lines the edits so far
 * added or removed: a deletion moves every later old number down by one, an
 * addition up.
 *
 * The whole new side is one tokenizing block, because that is what it is: one
 * document. A hunk's deleted lines are tokenized from that hunk's own old
 * side, where they are contiguous; they have no position in the new file to
 * borrow.
 */
function wholeFileLayout(diff: Extract<FileDiff, { kind: "text" }>, full: readonly string[]): DiffLayout {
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
 * Flatten one file's diff into the rows the pane renders, with the highlight
 * plan built alongside.
 *
 * The whole-file layout is chosen only when the patch is complete and the
 * full text covers every hunk's new-side range; otherwise the hunks stand
 * alone. A binary has no rows and no plan: there is nothing to tokenize.
 * @param diff - one file's diff.
 * @returns the layout.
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
        lines: rows.map((row, index) => ({ key: row.key, block: 0, side: "old" as const, line: index })),
        firstLine: diff.lines[0],
      },
    };
  }

  if (diff.kind === "added") {
    const rows = diff.lines.map((text, index) => lineRow("add", null, index + 1, text));
    return {
      mode: "file",
      rows,
      highlight: {
        blocks: [{ old: "", new: diff.lines.join("\n") }],
        lines: rows.map((row, index) => ({ key: row.key, block: 0, side: "new" as const, line: index })),
        firstLine: diff.lines[0],
      },
    };
  }

  const rows: DiffRow[] = [];
  const blocks: DiffHighlightBlock[] = [];
  const highlightLines: DiffHighlightLine[] = [];
  let firstLine: string | undefined;
  diff.hunks.forEach((hunk, blockIndex) => {
    rows.push({ kind: "hunk", header: hunkHeader(hunk) });
    const oldText: string[] = [];
    const newText: string[] = [];
    for (const line of hunk.lines) {
      const row = lineRow(line.kind, line.oldLine, line.newLine, line.text);
      rows.push(row);
      if (line.kind === "del") {
        highlightLines.push({ key: row.key, block: blockIndex, side: "old", line: oldText.length });
        oldText.push(line.text);
      } else if (line.kind === "add") {
        highlightLines.push({ key: row.key, block: blockIndex, side: "new", line: newText.length });
        newText.push(line.text);
      } else {
        highlightLines.push({ key: row.key, block: blockIndex, side: "new", line: newText.length });
        oldText.push(line.text);
        newText.push(line.text);
      }
      // An extensionless file's language can only come from its first line,
      // and only when the diff actually shows that line.
      if (firstLine === undefined && (line.oldLine === 1 || line.newLine === 1)) firstLine = line.text;
    }
    blocks.push({ old: oldText.join("\n"), new: newText.join("\n") });
  });

  const full = diff.full;
  const covers =
    full !== undefined &&
    !diff.truncated &&
    diff.hunks.every(hunk => hunk.newLines === 0 || hunk.newStart + hunk.newLines - 1 <= full.length);
  if (covers && full !== undefined) return wholeFileLayout(diff, full);
  return { mode: "diff", rows, highlight: { blocks, lines: highlightLines, firstLine } };
}
/**
 * One comment thread: a root and the replies that belong to it.
 *
 * Gitee has no resolved field, so a thread carries no resolution state: it is
 * open because the platform says nothing else, and inventing a checkbox would
 * be inventing a fact.
 */
export interface CommentThread {
  readonly root: PrComment;
  readonly replies: readonly PrComment[];
}

/** Threads placed where a reader meets them: under a diff line, or general. */
export interface CommentIndex {
  /** Keyed by `lineThreadKey(path, newLine)`; threads in creation order. */
  readonly byLine: ReadonlyMap<string, readonly CommentThread[]>;
  /** Threads whose root anchors no line, in creation order. */
  readonly general: readonly CommentThread[];
}

/**
 * The key one diff line's threads live under.
 *
 * The line number is the suffix after the last colon, so a path that itself
 * contains a colon cannot collide with another (path, line) pair.
 * @param path - the repository-relative path.
 * @param newLine - the new-side line number.
 * @returns the index key.
 */
export function lineThreadKey(path: string, newLine: number): string {
  return `${path}:${String(newLine)}`;
}

/**
 * Aggregate a flat comment list into threads.
 *
 * Three platform facts shape this: a reply points at its parent by id, a
 * parent may be absent from the page (deleted, or beyond the page bound), and
 * the ids can even form a cycle. An orphan reply becomes its own root rather
 * than vanishing — the reader still deserves the text, anchored where the
 * reply says it is — and a cycle breaks at the first revisit so every comment
 * renders exactly once. Threads and replies are ordered by creation time, the
 * id breaking a tie, because that is the order a conversation is read in.
 * @param comments - the flat list as the wire carried it.
 * @returns the threads; the input is not mutated.
 */
export function buildCommentThreads(comments: readonly PrComment[]): CommentThread[] {
  const byId = new Map<number, PrComment>();
  for (const comment of comments) byId.set(comment.id, comment);

  const rootOf = (comment: PrComment): PrComment => {
    let current = comment;
    const visited = new Set<number>();
    while (current.inReplyToId !== null) {
      if (visited.has(current.id)) return current;
      visited.add(current.id);
      const parent = byId.get(current.inReplyToId);
      if (parent === undefined) return current;
      current = parent;
    }
    return current;
  };

  const roots: PrComment[] = [];
  const repliesOf = new Map<number, PrComment[]>();
  for (const comment of comments) {
    const root = rootOf(comment);
    if (root.id === comment.id) {
      roots.push(comment);
      continue;
    }
    const replies = repliesOf.get(root.id) ?? [];
    replies.push(comment);
    repliesOf.set(root.id, replies);
  }

  const byTime = (left: PrComment, right: PrComment): number => {
    const byCreated = Date.parse(left.createdAt) - Date.parse(right.createdAt);
    if (Number.isFinite(byCreated) && byCreated !== 0) return byCreated;
    return left.id - right.id;
  };
  roots.sort(byTime);
  return roots.map(root => ({ root, replies: (repliesOf.get(root.id) ?? []).sort(byTime) }));
}

/**
 * Place threads where the diff meets them.
 *
 * The anchor is the root's (path, newLine): a reply inherits its thread's
 * position, and a root without both fields is a general comment even when a
 * reply carries line fields of its own.
 * @param threads - the aggregated threads.
 * @returns the line index and the general list.
 */
export function indexCommentThreads(threads: readonly CommentThread[]): CommentIndex {
  const byLine = new Map<string, CommentThread[]>();
  const general: CommentThread[] = [];
  for (const thread of threads) {
    const { path, newLine } = thread.root;
    if (path === null || newLine === null) {
      general.push(thread);
      continue;
    }
    const key = lineThreadKey(path, newLine);
    const list = byLine.get(key) ?? [];
    list.push(thread);
    byLine.set(key, list);
  }
  return { byLine, general };
}

/**
 * The name a comment is read under: the display name when there is one.
 * @param comment - the comment.
 * @returns the display name, or the login.
 */
export function commentAuthor(comment: PrComment): string {
  return comment.authorName !== "" ? comment.authorName : comment.authorLogin;
}

/**
 * The creation instant as a local minute reading.
 *
 * Local because the reader sits in one timezone and the platform sends
 * offsets; an unparseable instant is kept as sent rather than printed as NaN.
 * @param createdAt - the instant as the wire carried it.
 * @returns "YYYY-MM-DD HH:mm", or the raw string.
 */
export function formatCommentTime(createdAt: string): string {
  const instant = new Date(createdAt);
  if (!Number.isFinite(instant.getTime())) return createdAt;
  const pad = (value: number): string => String(value).padStart(2, "0");
  return `${String(instant.getFullYear())}-${pad(instant.getMonth() + 1)}-${pad(instant.getDate())} ${pad(instant.getHours())}:${pad(instant.getMinutes())}`;
}

/** The prefix this package's focus strings carry; the platform is part of it. */
export const PR_FOCUS_PREFIX = "pr:gitee:";

/** One parsed focus: a pull, optionally a file, optionally a line range. */
export interface PrFocusTarget {
  readonly owner: string;
  readonly repo: string;
  readonly number: number;
  readonly path?: string;
  /** 1-based inclusive new-side lines; a single line repeats it. */
  readonly lines?: readonly [number, number];
}

/** The line anchor a target spells, or "" when it names no lines. */
function anchorOf(lines: readonly [number, number] | undefined): string {
  if (lines === undefined) return "";
  return lines[0] === lines[1] ? `#L${String(lines[0])}` : `#L${String(lines[0])}-L${String(lines[1])}`;
}

/**
 * The focus string that asks this view for one pull, file or line range.
 *
 * Lines without a file are dropped: an anchor names lines in a file, and a
 * pull-level focus carrying one would point at nothing.
 * @param target - the parsed facts.
 * @returns the focus string.
 */
export function formatPrFocus(target: PrFocusTarget): string {
  const file = target.path === undefined ? "" : `:${target.path}`;
  const anchor = target.path === undefined ? "" : anchorOf(target.lines);
  return `${PR_FOCUS_PREFIX}${target.owner}/${target.repo}:${String(target.number)}${file}${anchor}`;
}

/** A repository-relative path a focus may name: no escape, no absolute. */
function safeFocusPath(path: string): boolean {
  if (path === "" || path.startsWith("/")) return false;
  return path.split("/").every(segment => segment !== "" && segment !== "." && segment !== "..");
}

/**
 * Parse a `pr:gitee:owner/repo:number[:path][#La-Lb]` focus string.
 *
 * Malformed shapes are refused rather than truncated: a focus with a fourth
 * segment or an anchor without a file would open the wrong thing and say
 * nothing. A reversed range is ordered, because the anchor names the same
 * lines either way.
 * @param focus - the focus handed over with a view request or the queue.
 * @returns the target, or undefined when this is not a readable pr focus.
 */
export function parsePrFocus(focus: string | undefined): PrFocusTarget | undefined {
  if (focus === undefined || !focus.startsWith(PR_FOCUS_PREFIX)) return undefined;
  const rest = focus.slice(PR_FOCUS_PREFIX.length);
  const hash = rest.indexOf("#");
  const body = hash < 0 ? rest : rest.slice(0, hash);
  const anchor = hash < 0 ? undefined : rest.slice(hash + 1);
  const segments = body.split(":");
  if (segments.length < 2 || segments.length > 3) return undefined;
  const repoParts = (segments[0] ?? "").split("/");
  if (repoParts.length !== 2) return undefined;
  const owner = repoSegment(repoParts[0] ?? "");
  const repo = repoSegment(repoParts[1] ?? "");
  if (owner === undefined || repo === undefined) return undefined;
  if (!/^\d+$/u.test(segments[1] ?? "")) return undefined;
  const number = Number(segments[1]);
  if (!Number.isSafeInteger(number) || number < 1) return undefined;
  const path = segments[2];
  if (path !== undefined && !safeFocusPath(path)) return undefined;
  if (anchor !== undefined) {
    if (path === undefined) return undefined;
    const match = /^L(\d+)(?:-L(\d+))?$/u.exec(anchor);
    if (match === null) return undefined;
    const from = Number(match[1]);
    const to = match[2] === undefined ? from : Number(match[2]);
    if (from < 1 || to < 1 || !Number.isSafeInteger(from) || !Number.isSafeInteger(to)) return undefined;
    return { owner, repo, number, path, lines: from <= to ? [from, to] : [to, from] };
  }
  return path === undefined ? { owner, repo, number } : { owner, repo, number, path };
}

/**
 * The chip's visible label: the pull, then the file and lines it names.
 * @param target - the reference facts.
 * @returns "PR #51 · src/StatCard.ts#L4-L8", or the repository for a pull quote.
 */
export function prChipLabel(target: PrFocusTarget): string {
  const subject = target.path === undefined ? `${target.owner}/${target.repo}` : `${target.path}${anchorOf(target.lines)}`;
  return `PR #${String(target.number)} · ${subject}`;
}

/**
 * The draft and model text of one reference.
 *
 * The platform prefix is what tells the model this is a Gitee pull rather
 * than a local path; the file and anchor ride behind it in the same spelling
 * the focus grammar reads.
 * @param target - the reference facts.
 * @returns "[gitee pr owner/repo#51] path#L4-L8".
 */
export function prReferenceText(target: PrFocusTarget): string {
  const head = `[gitee pr ${target.owner}/${target.repo}#${String(target.number)}]`;
  return target.path === undefined ? head : `${head} ${target.path}${anchorOf(target.lines)}`;
}
