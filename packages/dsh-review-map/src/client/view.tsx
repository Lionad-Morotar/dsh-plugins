/**
 * The review view: a change set as a triage list, with one file's detail beside it.
 *
 * Three bands, top to bottom: the repository's identity and the range being
 * compared, two readings (source lines, files), then the split region. The
 * readings are above the list because they answer "is this review big" before
 * the reader has to scroll, and the list is sorted by churn for the same reason.
 *
 * The split region is one grid that changes its column count rather than two
 * layouts: with the panel closed the list takes the whole width, and with it open
 * the list keeps a readable minimum and the panel takes the rest. The list is
 * never unmounted, so a reader comparing two files does not lose their place.
 *
 * The view owns only the reading state: which range is selected, which row is
 * selected, which file's detail is open, and the last answer for each. Every
 * decision about what a row or a diff line says is in `model.ts`, so the awkward
 * cases are tested without a DOM.
 *
 * Three behaviours are worth naming here because they look like details and are
 * not:
 *
 * - Request counters, not booleans. Switching range or file twice quickly
 *   produces answers that can arrive in either order; only the newest may be
 *   shown, and a late answer for a superseded request is dropped rather than
 *   rendered. The list and the panel have separate counters because they are
 *   separate questions.
 * - A session change resets the range and closes the panel. A new conversation
 *   is a new review: keeping the previous range would show one session's branch
 *   comparison under another session's name, and keeping the panel open would
 *   show a file that is not in the new list.
 * - Roving tabindex. The list is one tab stop, not one per row: a reader tabbing
 *   past the panel should not walk three hundred files.
 *
 * The root carries `data-conversation-composer-overlay`, the attribute the host
 * keys on to give the conversation view a definite height and to float the
 * composer over it. Without it the panel collapses to its content height.
 */
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";

import type { TokenSpan } from "dsh-text-highlight/contract.ts";

import { createHttpRuntime, type ReviewRuntime } from "./runtime.ts";
import { parseReviewFocus, type WorkbenchFace } from "./interop.ts";
import { createReviewMapMemoryRegistry } from "./view-memory.ts";
import { createDiffHighlighter, NO_HIGHLIGHT, type DiffHighlight, type DiffHighlighter } from "./highlight.ts";
import { readSidebarCollapsed, writeSidebarCollapsed, type SidebarCollapseStorage } from "dsh-workbench-core/sidebar-collapse.ts";
import {
  churnOf,
  churnText,
  diffLayout,
  fill,
  formatBytes,
  indexReadings,
  shortRef,
  signedCount,
  sortFiles,
  splitPath,
  statusMark,
  summaryOf,
} from "./model.ts";
import { VIEW_ID } from "../shared.ts";
import type {
  ChangedFile,
  ChangedFileStatus,
  FileDiff,
  ReviewErrorCode,
  ReviewIndex,
  ReviewScope,
  ReviewSnapshot,
} from "../shared.ts";

/** The request the conversation shell carries when it switches to this tab. */
export interface ReviewMapViewRequestLike {
  readonly view: string;
  readonly focus: string;
}

/** Owner props the host passes to a `conversation.view` entry. */
export interface ConversationViewProps {
  readonly sessionId?: string;
  readonly viewRequest?: ReviewMapViewRequestLike | null;
  readonly completeViewRequest?: () => void;
}

/** Strings the view renders, bound through the locale seat by the entry. */
export interface ReviewMapViewStrings {
  readonly title: string;
  readonly repoFallback: string;
  readonly scopeWorktree: string;
  readonly scopeBranch: string;
  /** A selected commit badge; `{hash}` receives its short, lowercase hash. */
  readonly scopeCommit: string;
  readonly refresh: string;
  readonly statLines: string;
  readonly statFiles: string;
  /**
   * The index readings.
   *
   * Optional because a harness written before the index should not have to grow
   * keys to keep compiling. The entry always supplies them; the fallbacks below
   * are the English words, which is the same thing the dictionaries say.
   */
  readonly statNewImports?: string;
  readonly statDroppedImports?: string;
  readonly indexPartial?: string;
  readonly unresolved?: string;
  readonly unresolvedHint?: string;
  readonly uncommitted: string;
  readonly listMetaWorktree: string;
  readonly listMetaBranch: string;
  readonly listSort: string;
  /** Sidebar collapse affordances; optional for hosts wired before them. */
  readonly collapseSidebar?: string;
  readonly expandSidebar?: string;
  /** The sentence a collapsed list leaves beside the detail. */
  readonly listCollapsedHint?: string;
  readonly listEmpty: string;
  /** Optional for the same reason the map's copy is; the English is the fallback. */
  readonly listEmptyBranch?: string;
  readonly listEmptyToBranch?: string;
  /** Empty-state sentence for a commit with no changes; absent on older hosts. */
  readonly listEmptyCommit?: string;
  readonly detailUntrackedDir?: string;
  readonly markBinary: string;
  readonly markUntracked: string;
  readonly markConflicted: string;
  readonly renameHint: string;
  readonly statusAdded: string;
  readonly statusModified: string;
  readonly statusDeleted: string;
  readonly statusRenamed: string;
  readonly statusCopied: string;
  readonly statusTypeChanged: string;
  readonly statusUntracked: string;
  readonly statusConflicted: string;
  readonly statusUnknown: string;
  readonly errorNotARepo: string;
  readonly errorNoBase: string;
  readonly errorNoSession: string;
  readonly errorTooLarge: string;
  readonly errorConflicted: string;
  readonly errorUnreadable: string;
  readonly errorUnknown: string;
  readonly loading: string;
  readonly empty: string;
  readonly emptyHint: string;
  readonly detailClose: string;
  readonly detailTruncated: string;
  readonly detailBinary: string;
  readonly detailUnknownSize: string;
  readonly detailEmpty: string;
  readonly detailErrorConflicted: string;
  readonly detailErrorTooLarge: string;
  readonly detailErrorUnreadable: string;
  readonly detailErrorBadRequest: string;
  readonly detailErrorUnknown: string;
}

/** What the entry hands the view factory. */
export interface ReviewMapViewOptions {
  readonly strings: ReviewMapViewStrings;
  /** The host seam; absent means the real HTTP runtime. */
  readonly runtime?: ReviewRuntime;
  /** The focus queue, when the workbench core is present. */
  readonly workbench?: WorkbenchFace;
  /** The highlighter; absent means the real lazy-chunk implementation. */
  readonly highlighter?: DiffHighlighter;
}

/** The two ranges a reader can choose manually. */
type ScopeKind = "worktree" | "branch";

const WORKTREE_SCOPE: ReviewScope = { kind: "worktree" };

function manualScope(kind: ScopeKind): ReviewScope {
  return kind === "branch" ? { kind: "branch" } : WORKTREE_SCOPE;
}

/** A primitive effect key: object identity must never trigger another read. */
function reviewScopeKey(scope: ReviewScope): string {
  if (scope.kind === "commit") return `commit:${scope.hash}`;
  if (scope.kind === "branch") return `branch:${scope.baseRef ?? ""}`;
  return "worktree";
}

/** What the list is showing right now. */
type Phase =
  | { readonly kind: "idle" }
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly snapshot: ReviewSnapshot }
  | { readonly kind: "error"; readonly code: ReviewErrorCode };

/**
 * localStorage for the sidebar's memory; null outside a browser or when access
 * throws.
 */
function collapseStorage(): SidebarCollapseStorage | null {
  if (typeof document === "undefined") return null;
  try {
    return document.defaultView?.localStorage ?? null;
  } catch {
    return null;
  }
}

/**
 * What the structure index is doing right now.
 *
 * A phase of its own rather than a field on the list's: the index is the slow
 * half and the list must not wait for it. `error` is separate from `idle` for
 * the same reason the list's is — a failed index and a session with no index are
 * different sentences.
 */
type IndexPhase =
  | { readonly kind: "idle" }
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly index: ReviewIndex }
  | { readonly kind: "error"; readonly code: ReviewErrorCode };

/** What the detail panel is showing right now. */
type DetailPhase =
  | { readonly kind: "dir" }
  | { readonly kind: "loading"; readonly path: string }
  | { readonly kind: "ready"; readonly diff: FileDiff }
  | { readonly kind: "error"; readonly code: ReviewErrorCode };

/**
 * The status word for one row's accessible name.
 *
 * The letter in the badge is not enough on its own: a screen reader reads "M",
 * and a reader who does not know git's alphabet has nothing to go on.
 * @param status - the change status.
 * @param strings - the bound copy.
 * @returns the word for that status.
 */
function statusWord(status: ChangedFileStatus, strings: ReviewMapViewStrings): string {
  switch (status) {
    case "added":
      return strings.statusAdded;
    case "modified":
      return strings.statusModified;
    case "deleted":
      return strings.statusDeleted;
    case "renamed":
      return strings.statusRenamed;
    case "copied":
      return strings.statusCopied;
    case "type-changed":
      return strings.statusTypeChanged;
    case "untracked":
      return strings.statusUntracked;
    case "conflicted":
      return strings.statusConflicted;
    default:
      return strings.statusUnknown;
  }
}

/**
 * The sentence for one list error code.
 *
 * A code this build does not know falls back to a generic sentence rather than
 * rendering nothing: a blank panel reads as "no changes", which is the one thing
 * an error must not look like.
 * @param code - the wire error code.
 * @param strings - the bound copy.
 * @returns the sentence to show.
 */
function errorText(code: ReviewErrorCode, strings: ReviewMapViewStrings): string {
  switch (code) {
    case "not-a-repo":
      return strings.errorNotARepo;
    case "no-base":
      return strings.errorNoBase;
    case "no-session":
      return strings.errorNoSession;
    case "too-large":
      return strings.errorTooLarge;
    case "conflicted":
      return strings.errorConflicted;
    case "unreadable":
      return strings.errorUnreadable;
    default:
      return strings.errorUnknown;
  }
}

/**
 * The sentence for one detail error code.
 *
 * Separate from the list's vocabulary on purpose: "this file is in conflict" and
 * "this workspace is not a repository" are different answers to different
 * questions, and one dictionary entry for both would have to be vague enough to
 * cover neither.
 * @param code - the wire error code.
 * @param strings - the bound copy.
 * @returns the sentence to show.
 */
function detailErrorText(code: ReviewErrorCode, strings: ReviewMapViewStrings): string {
  switch (code) {
    case "conflicted":
      return strings.detailErrorConflicted;
    case "too-large":
      return strings.detailErrorTooLarge;
    case "unreadable":
      return strings.detailErrorUnreadable;
    case "bad-request":
      return strings.detailErrorBadRequest;
    default:
      return strings.detailErrorUnknown;
  }
}

/**
 * The label that replaces a row's line counts, when there are none to show.
 * @param note - the churn note.
 * @param strings - the bound copy.
 * @returns the label, or null when the row prints numbers instead.
 */
function noteText(note: "binary" | "untracked" | "conflicted" | null, strings: ReviewMapViewStrings): string | null {
  if (note === "binary") return strings.markBinary;
  if (note === "untracked") return strings.markUntracked;
  if (note === "conflicted") return strings.markConflicted;
  return null;
}

/** What one list row needs from the view. */
interface RowProps {
  readonly file: ChangedFile;
  readonly strings: ReviewMapViewStrings;
  readonly selected: boolean;
  readonly hovered: boolean;
  readonly onSelect: (path: string) => void;
  readonly onOpen: (path: string) => void;
  readonly onHover: (path: string | null) => void;
  readonly onKey: (event: KeyboardEvent<HTMLElement>, path: string) => void;
}

/**
 * One row of the change list.
 *
 * The row is a `div` with a button role rather than a `button`, because it holds
 * three columns of its own and a button would put them all in one accessible
 * name. The keyboard contract is spelled out in `onKey` on the container.
 * @param props - the file, its strings, its selection and the handlers.
 * @returns the row.
 */
function ReviewRow({ file, strings, selected, hovered, onSelect, onOpen, onHover, onKey }: RowProps): ReactElement {
  const parts = splitPath(file.path);
  const churn = churnOf(file);
  const note = noteText(churn.note, strings);
  const deleted = file.status === "deleted";
  // The old path has no column of its own, so it goes in the row's accessible
  // name: without it a reader cannot tell what a rename renamed.
  const label = file.oldPath === undefined ? undefined : fill(strings.renameHint, { path: file.oldPath });
  return (
    <div
      data-testid="review-row"
      data-path={file.path}
      data-status={file.status}
      data-deleted={deleted ? "true" : undefined}
      data-selected={selected ? "true" : "false"}
      data-hovered={hovered ? "true" : undefined}
      role="option"
      aria-selected={selected}
      // Roving tabindex: the list is one tab stop, and the arrow keys move
      // within it. A tab stop per row would make tabbing past the panel walk
      // every file in the workspace.
      tabIndex={selected ? 0 : -1}
      title={label}
      aria-label={label}
      onClick={() => {
        onSelect(file.path);
        onOpen(file.path);
      }}
      onKeyDown={event => onKey(event, file.path)}
      // `pointerenter`/`pointerleave` rather than `mouseover`/`mouseout`: the
      // latter bubble again for every child the pointer crosses, so a row with
      // three spans would report four entries for one visit.
      onPointerEnter={() => onHover(file.path)}
      onPointerLeave={() => onHover(null)}
    >
      <span data-rm="mark" data-status={file.status} title={statusWord(file.status, strings)}>
        {statusMark(file.status)}
      </span>
      <span data-rm="path">
        {parts.dir === "" ? null : <span data-rm="path-dir">{parts.dir}</span>}
        <span data-rm="path-name" className={deleted ? "rm-struck" : undefined}>
          {parts.name}
        </span>
      </span>
      <span data-rm="churn" data-note={churn.note ?? undefined}>
        {note ?? churnText(churn)}
      </span>
    </div>
  );
}

/** What the detail panel needs from the view. */
interface DetailProps {
  readonly path: string;
  readonly file: ChangedFile | undefined;
  readonly phase: DetailPhase;
  readonly strings: ReviewMapViewStrings;
  readonly highlighter: DiffHighlighter;
  readonly onClose: () => void;
  readonly bodyRef: { current: HTMLDivElement | null };
}

/**
 * The detail panel: one file's header and its diff.
 * @param props - the file, its state, its strings and the close handler.
 * @returns the panel.
 */
function DetailPanel({ path, file, phase, strings, highlighter, onClose, bodyRef }: DetailProps): ReactElement {
  const churn = file === undefined ? undefined : churnOf(file);
  const note = churn === undefined ? null : noteText(churn.note, strings);
  return (
    <div data-testid="review-detail" data-rm="detail">
      <div data-rm="detail-header">
        <span data-rm="detail-path">{path}</span>
        {file === undefined ? null : <span data-rm="detail-status">{statusWord(file.status, strings)}</span>}
        {churn === undefined || note !== null ? null : <span data-rm="detail-churn">{churnText(churn)}</span>}
        <button type="button" data-rm="detail-close" aria-label={strings.detailClose} onClick={onClose}>
          ×
        </button>
      </div>
      <div data-rm="detail-body" ref={bodyRef}>
        {phase.kind === "dir" ? (
          <p data-rm="detail-dir">
            {strings.detailUntrackedDir ?? "Untracked directory: git folds it into one row and does not list its files"}
          </p>
        ) : null}
        {phase.kind === "loading" ? <p data-rm="detail-loading">{strings.loading}</p> : null}
        {phase.kind === "error" ? <p data-rm="detail-error">{detailErrorText(phase.code, strings)}</p> : null}
        {phase.kind === "ready" ? (
          <DetailBody diff={phase.diff} path={path} strings={strings} highlighter={highlighter} bodyRef={bodyRef} />
        ) : null}
      </div>
    </div>
  );
}

/**
 * One line's text, painted with whatever tokens the highlighter found.
 *
 * Unstyled text is emitted as plain strings rather than wrapped in spans: a
 * diff row is mostly punctuation and whitespace, and a span per gap would
 * multiply the DOM for nothing. `children` stay in the same text order the row
 * had before highlighting, so selecting and copying still yields the line.
 * @param props - the line's text and its token spans, when the language has any.
 * @returns the line's content.
 */
function DiffText({ text, spans }: { readonly text: string; readonly spans: readonly TokenSpan[] | undefined }): ReactElement {
  if (spans === undefined || spans.length === 0) return <>{text}</>;
  const nodes: ReactNode[] = [];
  let cursor = 0;
  spans.forEach((span, index) => {
    if (span.from > cursor) nodes.push(text.slice(cursor, span.from));
    nodes.push(
      <span key={index} className={span.className}>
        {text.slice(span.from, span.to)}
      </span>,
    );
    cursor = span.to;
  });
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}

/**
 * One file's diff, in whichever shape the host answered with.
 *
 * The rows and the highlight plan come from one walk (`diffLayout`), so a row
 * cannot be coloured from another row's tokens. Highlighting is asynchronous and
 * strictly additive: the rows render plain first, and a late answer repaints
 * them. Nothing about the panel's structure waits on it.
 *
 * An addition is drawn as the whole file rather than as a diff: every line is
 * new, so the second line-number column, the sign column and the add tint would
 * be three ways of repeating the header's `+N`. The mode comes from the diff
 * itself, so an untracked file and a staged new file read the same way.
 * @param props - the diff, the path it belongs to, the copy and the highlighter.
 * @returns the body.
 */
function DetailBody({
  diff,
  path,
  strings,
  highlighter,
  bodyRef,
}: {
  readonly diff: FileDiff;
  readonly path: string;
  readonly strings: ReviewMapViewStrings;
  readonly highlighter: DiffHighlighter;
  readonly bodyRef: { current: HTMLDivElement | null };
}): ReactElement {
  const layout = useMemo(() => diffLayout(diff), [diff]);
  const plan = layout.highlight;
  const [tokens, setTokens] = useState<DiffHighlight>(NO_HIGHLIGHT);
  // Land on the change. A whole-file view of a 2000-line file would otherwise
  // open at line 1 and leave the reader scrolling to find what the review is
  // about. Three rows of context above the first change is enough to read the
  // surroundings; when everything changed, or nothing did, the top is already
  // the answer.
  useLayoutEffect(() => {
    const body = bodyRef.current;
    if (body === null) return;
    // Only a whole-file view needs hunting: a hunk list already starts at the
    // first change, and a one-sided file starts at its first line.
    const changed = layout.mode === "full"
      ? body.querySelector<HTMLElement>('[data-rm=diff-line][data-kind=add],[data-rm=diff-line][data-kind=del]')
      : null;
    if (changed === null) {
      body.scrollTop = 0;
      return;
    }
    const offset = changed.getBoundingClientRect().top - body.getBoundingClientRect().top;
    body.scrollTop = Math.max(0, body.scrollTop + offset - 60);
  }, [layout, bodyRef]);

  useEffect(() => {
    if (plan === null) return;
    let live = true;
    setTokens(NO_HIGHLIGHT);
    highlighter.highlight(path, plan).then(
      next => {
        if (live) setTokens(next);
      },
      () => {
        if (live) setTokens(NO_HIGHLIGHT);
      },
    );
    return () => {
      live = false;
    };
  }, [plan, highlighter, path]);

  if (diff.kind === "binary") {
    const size = diff.bytes === null ? strings.detailUnknownSize : formatBytes(diff.bytes);
    return <p data-rm="detail-binary">{fill(strings.detailBinary, { size })}</p>;
  }
  const rows = layout.rows;
  if (rows.length === 0) return <p data-rm="detail-empty">{strings.detailEmpty}</p>;
  const singleGutter = layout.mode !== "diff";
  return (
    <>
      {diff.kind === "text" && diff.truncated ? <p data-rm="detail-truncated">{strings.detailTruncated}</p> : null}
      <div data-rm="diff" data-mode={layout.mode}>
        {rows.map(row =>
          row.kind === "hunk" ? (
            <div key={`hunk:${row.header}`} data-rm="diff-hunk">
              {row.header}
            </div>
          ) : (
            <div key={row.key} data-rm="diff-line" data-kind={row.lineKind}>
              {singleGutter ? null : <span data-rm="diff-old">{row.oldLine ?? ""}</span>}
              {/* One gutter in the file-shaped views: the new side's number, or
                  the old one for a line that no longer exists. */}
              <span data-rm="diff-new">{singleGutter ? row.newLine ?? row.oldLine : row.newLine}</span>
              {layout.mode === "file" ? null : <span data-rm="diff-sign">{row.sign}</span>}
              <span data-rm="diff-text">
                <DiffText text={row.text} spans={tokens.get(row.key)} />
              </span>
            </div>
          ),
        )}
      </div>
    </>
  );
}

/**
 * Build the conversation view component.
 *
 * @param options - the strings the entry resolved, and the host seam.
 * @returns a component the slot registry can mount.
 */
export function createReviewMapView({
  strings,
  runtime = createHttpRuntime(),
  workbench,
  highlighter = createDiffHighlighter(),
}: ReviewMapViewOptions): (props: ConversationViewProps) => ReactElement {
  // The browsing state per session: the host unmounts this view on every tab
  // switch, so the range and the two selected paths live in this factory
  // closure instead of the component.
  const memoryRegistry = createReviewMapMemoryRegistry();
  return function ReviewMapView({ sessionId, viewRequest, completeViewRequest }: ConversationViewProps): ReactElement {
    // What this conversation remembers from its last mount. Mutated in place,
    // so the next mount of the same session reads exactly what this one left.
    const memory = useMemo(() => memoryRegistry.forSession(sessionId), [memoryRegistry, sessionId]);
    const [scope, setScope] = useState<ReviewScope>(() => memory.scope ?? WORKTREE_SCOPE);
    const scopeRef = useRef(scope);
    scopeRef.current = scope;
    const selectedScopeKey = reviewScopeKey(scope);
    const [phase, setPhase] = useState<Phase>({ kind: "idle" });
    const [selectedPath, setSelectedPath] = useState<string | undefined>(() => memory.selectedPath);
    const [openPath, setOpenPath] = useState<string | undefined>(() => memory.openPath);
    // A file named by an incoming focus. The list it belongs to has not arrived
    // yet, so the path waits here and is opened by the effect below once the
    // commit's own files are known; a path that commit does not contain is
    // dropped rather than opened over another range's list.
    const [pendingPath, setPendingPath] = useState<string | undefined>(undefined);
    const [detailPhase, setDetailPhase] = useState<DetailPhase | undefined>(undefined);
    const [indexPhase, setIndexPhase] = useState<IndexPhase>({ kind: "idle" });
    // The path the pointer is over, from the list side. It is kept as state so
    // the row that is lit does not depend on the browser's own hover paint.
    const [hoveredPath, setHoveredPath] = useState<string | null>(null);
    // The identity of the newest list request. A response whose id is not this
    // one is an answer to a question the reader has already moved on from.
    const listRequest = useRef(0);
    // The same, for the panel: opening two files quickly must not let the first
    // answer land on the second file's panel.
    const detailRequest = useRef(0);
    // The same, for the index: it is the slowest of the three, so it is the one
    // most likely to answer after the reader has moved on.
    const indexRequest = useRef(0);
    // A session change resets the range, so the reset and the load have to be
    // one effect: two effects would let the first load run against the old range.
    const lastSession = useRef<string | undefined>(sessionId);
    const detailBody = useRef<HTMLDivElement | null>(null);
    const restoredDetail = useRef<string | undefined>(memory.openPath);
    const handledRequest = useRef<string | undefined>(undefined);

    const load = useCallback(
      (session: string, scope: ReviewScope): void => {
        listRequest.current += 1;
        const mine = listRequest.current;
        setPhase({ kind: "loading" });
        runtime.loadSnapshot(session, scope).then(
          result => {
            if (listRequest.current !== mine) return;
            setPhase(result.ok ? { kind: "ready", snapshot: result.snapshot } : { kind: "error", code: result.error.code });
          },
          () => {
            // A transport failure is not a domain answer: the host did not say
            // "no changes", it failed to answer at all.
            if (listRequest.current !== mine) return;
            setPhase({ kind: "error", code: "unreadable" });
          },
        );
      },
      [runtime],
    );

    const openDetail = useCallback(
      (session: string, scope: ReviewScope, path: string): void => {
        detailRequest.current += 1;
        const mine = detailRequest.current;
        setOpenPath(path);
        // `git status` folds a new directory into one `dir/` record. It has no
        // text of its own, so asking the host for it can only come back as a
        // read failure, which tells the reader something broke when nothing did.
        if (path.endsWith("/")) {
          setDetailPhase({ kind: "dir" });
          return;
        }
        setDetailPhase({ kind: "loading", path });
        runtime.loadDiff(session, scope, path).then(
          result => {
            if (detailRequest.current !== mine) return;
            setDetailPhase(result.ok ? { kind: "ready", diff: result.diff } : { kind: "error", code: result.error.code });
          },
          () => {
            if (detailRequest.current !== mine) return;
            setDetailPhase({ kind: "error", code: "unreadable" });
          },
        );
      },
      [runtime],
    );

    /**
     * Ask for the structure index.
     *
     * Separate from `load` because it answers a different question and is
     * allowed to fail on its own: a review whose index cannot be read is still
     * a usable review, so an index failure never touches the list's phase.
     * @param session - the session whose workspace to index.
     * @param scope - the complete comparison to index.
     */
    const loadIndex = useCallback(
      (session: string, scope: ReviewScope): void => {
        const ask = runtime.loadIndex;
        if (ask === undefined) {
          // A runtime without an index route serves the list and nothing else.
          setIndexPhase({ kind: "idle" });
          return;
        }
        indexRequest.current += 1;
        const mine = indexRequest.current;
        setIndexPhase({ kind: "loading" });
        ask.call(runtime, session, scope).then(
          result => {
            // The generational check: an answer for a range the reader has left
            // is dropped rather than painted over the new readings.
            if (indexRequest.current !== mine) return;
            setIndexPhase(result.ok ? { kind: "ready", index: result.index } : { kind: "error", code: result.error.code });
          },
          () => {
            if (indexRequest.current !== mine) return;
            setIndexPhase({ kind: "error", code: "unreadable" });
          },
        );
      },
      [runtime],
    );

    const applyScope = useCallback((next: ReviewScope): void => {
      if (reviewScopeKey(scopeRef.current) === reviewScopeKey(next)) return;
      // Every answer and remembered selection belongs to the old comparison.
      // Invalidate all three channels together; bumping only the detail would
      // let a late list or index repaint the commit the reader already left.
      listRequest.current += 1;
      detailRequest.current += 1;
      indexRequest.current += 1;
      restoredDetail.current = undefined;
      delete memory.selectedPath;
      delete memory.openPath;
      setSelectedPath(undefined);
      setOpenPath(undefined);
      setDetailPhase(undefined);
      setHoveredPath(null);
      // A file named by the previous focus belongs to the range being left.
      setPendingPath(undefined);
      setPhase({ kind: "loading" });
      setIndexPhase({ kind: "loading" });
      scopeRef.current = next;
      setScope(next);
    }, [memory]);

    useEffect(() => {
      if (sessionId === undefined || sessionId === "") {
        // Nothing to ask about. Bumping the counters drops any answer still in
        // flight for the session that just went away.
        listRequest.current += 1;
        detailRequest.current += 1;
        indexRequest.current += 1;
        lastSession.current = sessionId;
        restoredDetail.current = undefined;
        setPhase({ kind: "idle" });
        setIndexPhase({ kind: "idle" });
        setSelectedPath(undefined);
        setOpenPath(undefined);
        setDetailPhase(undefined);
        return;
      }
      if (lastSession.current !== sessionId) {
        lastSession.current = sessionId;
        restoredDetail.current = undefined;
        delete memory.selectedPath;
        delete memory.openPath;
        scopeRef.current = WORKTREE_SCOPE;
        setScope(WORKTREE_SCOPE);
        // The panel is about a file in the previous list; keeping it open would
        // show a path the new session may not have.
        detailRequest.current += 1;
        setOpenPath(undefined);
        setDetailPhase(undefined);
        setSelectedPath(undefined);
        load(sessionId, WORKTREE_SCOPE);
        loadIndex(sessionId, WORKTREE_SCOPE);
        return;
      }
      load(sessionId, scope);
      loadIndex(sessionId, scope);
    }, [sessionId, selectedScopeKey, load, loadIndex]);

    // Delivery path one: the shell's owner props. Non-review requests are not
    // ours to acknowledge; valid and invalid review requests are both completed
    // exactly once so the shell never waits forever on a malformed payload.
    useEffect(() => {
      const request = viewRequest;
      if (request === null || request === undefined || request.view !== VIEW_ID) return;
      const key = `${request.view}:${request.focus}`;
      if (handledRequest.current === key) return;
      handledRequest.current = key;
      const focused = parseReviewFocus(request.focus);
      if (focused !== undefined) {
        applyScope(focused.scope);
        setPendingPath(focused.path);
      }
      completeViewRequest?.();
    }, [viewRequest, completeViewRequest, applyScope]);

    // Delivery path two: take a waiting focus once, then subscribe for jumps
    // that arrive while this view remains mounted.
    useEffect(() => {
      const queue = workbench?.viewFocus;
      if (queue === undefined) return undefined;
      const consume = (): void => {
        const focus = queue.take(VIEW_ID);
        if (focus === undefined) return;
        const focused = parseReviewFocus(focus);
        if (focused === undefined) return;
        applyScope(focused.scope);
        setPendingPath(focused.path);
      };
      consume();
      return queue.subscribe?.(consume);
    }, [workbench, applyScope]);

    // A focus may name one file of the commit. Opening it waits for that commit's
    // list: the path is only trusted once `git` says the commit contains it, and
    // the check is against the loaded snapshot rather than the request, so a
    // stale focus cannot open a file from the range the reader just left.
    useEffect(() => {
      if (pendingPath === undefined || sessionId === undefined || sessionId === "") return;
      if (phase.kind !== "ready") return;
      const target = phase.snapshot.files.find(file => file.path === pendingPath);
      setPendingPath(undefined);
      if (target === undefined) return;
      setSelectedPath(target.path);
      // A focus for the file already on screen changes nothing on screen; asking
      // again would only flash the loading state for the same answer.
      if (target.path === openPath) return;
      openDetail(sessionId, scopeRef.current, target.path);
    }, [pendingPath, phase, sessionId, openPath, openDetail]);

    // The index copy, with the dictionary's own wording as the fallback.
    const indexCopy = useMemo(() => ({
      statNewImports: strings.statNewImports ?? "New imports",
      statDroppedImports: strings.statDroppedImports ?? "Dropped imports",
      indexPartial: strings.indexPartial ?? "indexed {parsed}/{total}",
      unresolved: strings.unresolved ?? "≥{count} unresolved (incl. external)",
      unresolvedHint:
        strings.unresolvedHint ??
        "External packages and dynamic imports are counted here and are not drawn as edges.",
    }), [
      strings.statNewImports,
      strings.statDroppedImports,
      strings.indexPartial,
      strings.unresolved,
      strings.unresolvedHint,
    ]);

    const readyIndex = indexPhase.kind === "ready" ? indexPhase.index : undefined;

    const hoverRow = useCallback((path: string | null): void => {
      setHoveredPath(path);
    }, []);

    const selectScope = (kind: ScopeKind): void => {
      applyScope(manualScope(kind));
    };

    const refresh = (): void => {
      if (sessionId === undefined || sessionId === "") return;
      load(sessionId, scope);
      loadIndex(sessionId, scope);
    };

    const hasSession = sessionId !== undefined && sessionId !== "";
    const readings = readyIndex === undefined ? undefined : indexReadings(readyIndex);
    const snapshot = phase.kind === "ready" ? phase.snapshot : undefined;

    // The list column's collapse, remembered per workspace. The workspace key
    // is the repository root the snapshot names; a snapshot that has not
    // arrived yet means clicks move the screen but write nothing, so one
    // repository's choice cannot leak into another's bucket (or into the
    // no-repository one an older host falls back to).
    const workspaceKey = snapshot?.root ?? "";
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    // True once this mount applied the stored choice for the workspace on
    // screen, so a later snapshot (a refresh, a range switch) never re-applies
    // what the reader may since have changed.
    const appliedCollapseKey = useRef<string | null>(null);
    // True once the reader toggled the sidebar in this mount: their gesture
    // outranks whatever a later-arriving identity would restore.
    const collapseTouched = useRef(false);
    useEffect(() => {
      if (snapshot === undefined) return;
      if (appliedCollapseKey.current === workspaceKey) return;
      appliedCollapseKey.current = workspaceKey;
      // A reader who already moved the sidebar this mount holds the newer
      // intent: once the key is known, the store learns their state rather
      // than the other way round.
      if (collapseTouched.current) {
        writeSidebarCollapsed(collapseStorage(), VIEW_ID, workspaceKey, sidebarCollapsed);
        return;
      }
      setSidebarCollapsed(readSidebarCollapsed(collapseStorage(), VIEW_ID, workspaceKey));
    }, [snapshot, workspaceKey, sidebarCollapsed]);

    /** Toggle the list column away or back, remembering the choice per workspace. */
    const toggleSidebar = useCallback((): void => {
      collapseTouched.current = true;
      const next = !sidebarCollapsed;
      // An arrived snapshot is what makes the write land under the right key.
      if (snapshot !== undefined) writeSidebarCollapsed(collapseStorage(), VIEW_ID, workspaceKey, next);
      setSidebarCollapsed(next);
    }, [snapshot, sidebarCollapsed, workspaceKey]);

    // The collapse affordances, with the dictionary's own wording as the
    // fallback so a host wired before these keys still reads sensibly.
    const collapseLabel = strings.collapseSidebar ?? "Collapse the list";
    const expandLabel = strings.expandSidebar ?? "Expand the list";
    const collapsedHint = strings.listCollapsedHint ?? "The change list is collapsed";
    const summary = snapshot === undefined ? undefined : summaryOf(snapshot);
    const files = snapshot === undefined ? [] : sortFiles(snapshot.files);
    const commitLabel =
      scope.kind === "commit" ? fill(strings.scopeCommit, { hash: scope.hash.slice(0, 7) }) : undefined;
    const meta =
      snapshot === undefined
        ? undefined
        : commitLabel !== undefined
          ? commitLabel
          : snapshot.scope === "branch" && snapshot.baseRef !== null
            ? fill(strings.listMetaBranch, { base: shortRef(snapshot.baseRef) })
            : strings.listMetaWorktree;

    // The selection follows the list: a path that is no longer in it (a refresh
    // that dropped the file) falls back to the first row rather than leaving the
    // list with no tab stop at all.
    const selected = files.some(file => file.path === selectedPath) ? selectedPath : files[0]?.path;
    const openFile = openPath === undefined ? undefined : files.find(file => file.path === openPath);
    // The panel is open only while its file is still in the list. A refresh can
    // drop the file the panel is showing (the change was committed, or reverted),
    // and a panel left standing would name a path the reader can no longer find
    // in the list beside it, with no status and no churn to explain it. Deriving
    // this rather than clearing it in an effect also covers the scope and session
    // switches, which change the list for the same reason.
    const panelPath = openFile === undefined ? undefined : openPath;

    // The detail of a remembered panel is loaded once the list that proves the
    // file still exists has arrived. The complete remembered scope pins that
    // request to the same commit, rather than merely the same scope kind.
    useEffect(() => {
      const path = restoredDetail.current;
      if (path === undefined || snapshot === undefined) return;
      restoredDetail.current = undefined;
      if (sessionId === undefined || sessionId === "" || !files.some(file => file.path === path)) return;
      openDetail(sessionId, scope, path);
    }, [snapshot, files, sessionId, selectedScopeKey, openDetail]);

    // Every change writes straight into the session record. The writes wait for
    // the first snapshot because before it the list is empty, and persisting
    // that empty derivation would erase what the previous mount left.
    useEffect(() => {
      memory.scope = scope;
    }, [memory, selectedScopeKey]);

    useEffect(() => {
      if (snapshot === undefined) return;
      if (selected === undefined) delete memory.selectedPath;
      else memory.selectedPath = selected;
    }, [memory, selected, snapshot]);

    useEffect(() => {
      if (snapshot === undefined) return;
      if (panelPath === undefined) delete memory.openPath;
      else memory.openPath = panelPath;
    }, [memory, panelPath, snapshot]);

    const open = (path: string): void => {
      if (sessionId === undefined || sessionId === "") return;
      // A second click on the open row is a no-op: the panel already shows that
      // file, and re-fetching would flash the loading state for nothing.
      if (path === openPath) return;
      openDetail(sessionId, scope, path);
    };

    const move = (delta: number): void => {
      if (files.length === 0) return;
      const current = files.findIndex(file => file.path === selected);
      const next = Math.min(files.length - 1, Math.max(0, (current < 0 ? 0 : current) + delta));
      const target = files[next];
      if (target === undefined) return;
      setSelectedPath(target.path);
      // Moving the cursor is not opening: a reader scanning a list should not
      // trigger a request per keystroke.
      const element = document.querySelector<HTMLElement>(`[data-testid="review-row"][data-path="${CSS.escape(target.path)}"]`);
      element?.focus();
    };

    const onKey = (event: KeyboardEvent<HTMLElement>, path: string): void => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setSelectedPath(path);
        open(path);
        return;
      }
      if (event.key === "Escape") {
        // Escape is layered, and the panel is the only layer this view owns.
        // Closing it leaves the row selected, so the reader's place in the list
        // survives.
        if (openPath !== undefined) {
          event.preventDefault();
          setOpenPath(undefined);
          setDetailPhase(undefined);
        }
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        move(1);
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        move(-1);
      }
    };

    return (
      <div data-testid="review-map" data-conversation-composer-overlay="">
        <div data-rm="header">
          <h2 data-rm="title">{strings.title}</h2>
          <span data-rm="repo-name">{snapshot?.repo ?? strings.repoFallback}</span>
          {snapshot === undefined ? null : (
            <span data-rm="head" data-head-kind={snapshot.head.kind}>
              {snapshot.head.kind === "branch" ? snapshot.head.ref : "HEAD"} {snapshot.head.shortHash}
            </span>
          )}
          <span data-rm="scope" role="group">
            <button
              type="button"
              data-rm="scope-worktree"
              aria-pressed={scope.kind === "worktree"}
              onClick={() => selectScope("worktree")}
            >
              {strings.scopeWorktree}
            </button>
            <button
              type="button"
              data-rm="scope-branch"
              aria-pressed={scope.kind === "branch"}
              onClick={() => selectScope("branch")}
            >
              {strings.scopeBranch}
            </button>
            {scope.kind === "commit" ? (
              <button
                type="button"
                data-rm="scope-commit"
                data-hash={scope.hash}
                title={scope.hash}
                aria-pressed="true"
                disabled
              >
                {commitLabel}
              </button>
            ) : null}
          </span>
          <button type="button" data-rm="refresh" onClick={refresh} disabled={!hasSession}>
            {strings.refresh}
          </button>
        </div>

        {phase.kind === "idle" ? (
          <div data-rm="empty">
            <p data-rm="empty-title">{strings.empty}</p>
            <p data-rm="empty-hint">{strings.emptyHint}</p>
          </div>
        ) : null}

        {phase.kind === "loading" ? <p data-rm="loading">{strings.loading}</p> : null}

        {phase.kind === "error" ? <p data-rm="error">{errorText(phase.code, strings)}</p> : null}

        {snapshot !== undefined && summary !== undefined ? (
          <>
            <div data-rm="stats">
              <div data-rm="stat" data-stat="lines">
                <span data-rm="stat-label">{strings.statLines}</span>
                <span data-rm="stat-value">
                  {/* Once the index is ready its change entries are the source
                      for every reading on this row, so the four cards cannot
                      disagree with each other. Before that the snapshot's own
                      summary is the only answer there is. */}
                  <span data-rm="stat-add">{signedCount("+", readings?.additions ?? summary.additions)}</span>{" "}
                  <span data-rm="stat-del">{signedCount("-", readings?.deletions ?? summary.deletions)}</span>
                </span>
              </div>
              <div data-rm="stat" data-stat="files">
                <span data-rm="stat-label">{strings.statFiles}</span>
                <span data-rm="stat-value">{readings?.files ?? summary.files}</span>
                {scope.kind === "worktree" ? (
                  <span data-rm="uncommitted">{fill(strings.uncommitted, { count: String(snapshot.uncommitted) })}</span>
                ) : null}
              </div>
              {/* The import readings come from the index, so they are absent
                  until it answers: a card showing a definite 0 before the
                  index has run would be the "unknown drawn as zero" failure. */}
              {readings === undefined ? null : (
                <>
                  <div data-rm="stat" data-stat="new-imports">
                    <span data-rm="stat-label">{indexCopy.statNewImports}</span>
                    <span data-rm="stat-value" data-rm-value="new-imports">
                      {signedCount("+", readings.newImports)}
                    </span>
                  </div>
                  <div data-rm="stat" data-stat="dropped-imports">
                    <span data-rm="stat-label">{indexCopy.statDroppedImports}</span>
                    <span data-rm="stat-value" data-rm-value="dropped-imports">
                      {signedCount("-", readings.droppedImports)}
                    </span>
                    {readings.unresolved > 0 ? (
                      <span
                        data-rm="unresolved"
                        data-count={readings.unresolved}
                        // The count is a lower bound and includes external
                        // packages, so the tooltip states the rule rather than
                        // leaving the reader to guess what was counted.
                        title={indexCopy.unresolvedHint}
                      >
                        {fill(indexCopy.unresolved, { count: String(readings.unresolved) })}
                      </span>
                    ) : null}
                    {readings.partial === null ? null : (
                      <span
                        data-rm="index-partial"
                        data-parsed={readings.partial.parsed}
                        data-total={readings.partial.total}
                        title={readings.note ?? undefined}
                      >
                        {fill(indexCopy.indexPartial, {
                          parsed: String(readings.partial.parsed),
                          total: String(readings.partial.total),
                        })}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>

            <div
              data-rm="split"
              data-open={panelPath === undefined ? "false" : "true"}
              data-collapsed={sidebarCollapsed ? "true" : "false"}
            >
              {sidebarCollapsed ? (
                <div data-rm="sidebar-rail" data-testid="review-sidebar-rail">
                  <button
                    type="button"
                    data-rm="sidebar-toggle"
                    data-testid="review-sidebar-expand"
                    aria-label={expandLabel}
                    title={expandLabel}
                    aria-expanded="false"
                    onClick={toggleSidebar}
                  >
                    »
                  </button>
                </div>
              ) : (
                <div data-rm="list" role="listbox" aria-label={strings.title}>
                  <div data-rm="list-meta">
                    <span data-rm="list-scope">{meta}</span>
                    <span data-rm="list-meta-right">
                      <span data-rm="list-sort">{strings.listSort}</span>
                      <button
                        type="button"
                        data-rm="sidebar-toggle"
                        data-testid="review-sidebar-collapse"
                        aria-label={collapseLabel}
                        title={collapseLabel}
                        aria-expanded="true"
                        onClick={toggleSidebar}
                      >
                        «
                      </button>
                    </span>
                  </div>
                  {files.length === 0 ? (
                    <>
                      <p data-rm="list-empty">
                        {scope.kind === "commit"
                          ? strings.listEmptyCommit ?? "This commit has no changes"
                          : snapshot.scope === "branch"
                            ? strings.listEmptyBranch ?? "No difference from the base"
                            : strings.listEmpty}
                      </p>
                      {/* A clean worktree is the normal state right after a
                          commit, and the review a reader wants then is the
                          branch's own. The branch side has nowhere left to go,
                          and a repository without a base answers the switch with
                          its own no-base sentence. */}
                      {snapshot.scope === "worktree" ? (
                        <button
                          type="button"
                          data-testid="review-empty-to-branch"
                          data-rm="list-empty-action"
                          onClick={() => selectScope("branch")}
                        >
                          {strings.listEmptyToBranch ?? "Compare the branch"}
                        </button>
                      ) : null}
                    </>
                  ) : (
                    files.map(file => (
                      <ReviewRow
                        key={file.path}
                        file={file}
                        strings={strings}
                        selected={file.path === selected}
                        hovered={file.path === hoveredPath}
                        onSelect={setSelectedPath}
                        onOpen={open}
                        onHover={hoverRow}
                        onKey={onKey}
                      />
                    ))
                  )}
                </div>
              )}
              {panelPath === undefined || detailPhase === undefined ? (
                sidebarCollapsed ? <p data-rm="list-collapsed-hint">{collapsedHint}</p> : null
              ) : (
                <DetailPanel
                  path={panelPath}
                  file={openFile}
                  phase={detailPhase}
                  strings={strings}
                  highlighter={highlighter}
                  bodyRef={detailBody}
                  onClose={() => {
                    setOpenPath(undefined);
                    setDetailPhase(undefined);
                  }}
                />
              )}
            </div>
          </>
        ) : null}
      </div>
    );
  };
}
