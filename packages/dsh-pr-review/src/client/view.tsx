/**
 * The PR review view: one repository's open pulls, and the change a selected
 * pull makes, read file by file.
 *
 * The header answers "what am I reviewing" (the repository input, the load and
 * refresh actions) and "may I read it" (the credential badge). Below it the
 * left pane is the review queue, freshest activity first. Selecting a pull
 * opens the right pane: the pull's meta header, its three-dot file list
 * (largest change first), and the selected file's diff spread through the
 * whole new side, landing on the first change.
 *
 * The view owns only the reading state: which repository is typed, which pull
 * and file are selected, and the last answers. Every decision about what a row
 * says is in `model.ts`, so the awkward cases are tested without a DOM.
 *
 * Three behaviours are worth naming here because they look like details and
 * are not:
 *
 * - Request counters, not booleans. Loading two repositories, two pulls or two
 *   files in quick succession produces answers that can arrive in either
 *   order; only the newest may be shown.
 * - The browsing state lives in the factory closure, per session. The host
 *   unmounts this view on every tab switch, so component state alone would
 *   forget the repository, the pull and the open file on every return.
 * - Highlighting is strictly additive. The diff renders plain first; a late
 *   token answer repaints it, and a failed one changes nothing.
 *
 * The root carries `data-conversation-composer-overlay`, the attribute the
 * host keys on to give the conversation view a definite height and to float
 * the composer over it. Without it the panel collapses to its content height.
 */
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactElement,
} from "react";

import { createHttpRuntime, type PrReviewRuntime } from "./runtime.ts";
import { createDiffHighlighter, type DiffHighlighter } from "./highlight.ts";
import { createDetailSurface, type DetailModule, type DetailSurface } from "./detail.ts";
import { createViewStylesSurface, type ViewStylesSurface } from "./styles-face.ts";
import {
  DETAIL_FOLD_WIDTH,
  OVERALL_HEIGHT_KEY,
  OVERALL_MIN_HEIGHT,
  SPLIT_MAX_WIDTH,
  SPLIT_MIN_WIDTH,
  SPLIT_WIDTH_KEY,
  clampOverallHeight,
  clampSplitWidth,
  layoutStorage,
  overallCeiling,
  readOverallHeight,
  readSplitWidth,
  resetStoredPx,
  saveOverallHeight,
  saveSplitWidth,
  splitCeiling,
} from "./layout.ts";
import { ResizeHandle } from "./resize-handle.tsx";

export type { DetailModule, DetailSurface } from "./detail.ts";
import type { PrInputActions, PrReferenceResolver, PrViewFocusFace } from "./interop.ts";

/**
 * The read-state face the entry wires to the badge.
 *
 * The view reports facts, never counts: a landed list and the pull a reader
 * opened. The store decides unread, the badge paints it, and both live in the
 * startup half because the tab strip shows the count before this view mounts.
 */
export interface PrReadStateFace {
  /** A fresh list landed for the repository; recompute the unread count. */
  observe(repo: string, pulls: readonly PullSummary[]): void;
  /** The reader opened a pull; write its current watermark (and comment high-water). */
  markRead(repo: string, pull: PullSummary, comments?: number): void;
}
import {
  branchLabel,
  churnText,
  fileChurn,
  fill,
  parseRepoInput,
  PR_FOCUS_PREFIX,
  pullAuthor,
  pullWebUrl,
  sortFiles,
  sortPulls,
  splitPath,
  stateWord,
  statusMark,
  type PrFocusTarget,
} from "./model.ts";
import type { DiffLineRange } from "./detail-chunk.tsx";
import { VIEW_ID } from "../shared.ts";
import type {
  CompareFile,
  CompareFileStatus,
  CredentialStatus,
  FileDiff,
  PrComment,
  PrReviewErrorCode,
  PullDetail,
  PullSummary,
} from "../shared.ts";

/** Strings the view renders, bound through the locale seat by the entry. */
export interface PrReviewViewStrings {
  readonly title: string;
  readonly repoLabel: string;
  readonly repoPlaceholder: string;
  readonly load: string;
  readonly refresh: string;
  readonly credentialConfigured: string;
  readonly credentialMissing: string;
  readonly loading: string;
  readonly idleTitle: string;
  readonly idleHint: string;
  readonly listEmpty: string;
  readonly listEmptyHint: string;
  readonly pullsCount: string;
  readonly truncated: string;
  readonly detailEmpty: string;
  readonly filesCount: string;
  readonly filesTruncated: string;
  readonly filesEmpty: string;
  readonly diffEmpty: string;
  readonly diffTruncated: string;
  readonly diffBinary: string;
  readonly diffUnknownSize: string;
  readonly diffNoChange: string;
  readonly diffBadRequest: string;
  readonly assigneesLabel: string;
  readonly testersLabel: string;
  readonly mergeableConflict: string;
  readonly accepted: string;
  readonly pendingReview: string;
  readonly fileStatusAdded: string;
  readonly fileStatusModified: string;
  readonly fileStatusRemoved: string;
  readonly fileStatusRenamed: string;
  readonly fileStatusUnknown: string;
  readonly stateOpen: string;
  readonly stateClosed: string;
  readonly stateMerged: string;
  readonly stateUnknown: string;
  readonly draft: string;
  readonly errorNoCredential: string;
  readonly errorUnauthorized: string;
  readonly errorNotFound: string;
  readonly errorRateLimited: string;
  readonly errorTooLarge: string;
  readonly errorTimeout: string;
  readonly errorUpstream: string;
  readonly errorBadRequest: string;
  readonly errorUnreadable: string;
  readonly errorUnknown: string;
  readonly commentsGeneral: string;
  readonly detailUnavailable: string;
  readonly detailRetry: string;
  readonly quotePull: string;
  readonly metaExpand: string;
  readonly metaCollapse: string;
  readonly quoteFile: string;
  readonly quoteLines: string;
  readonly referenceFailed: string;
  readonly openInBrowser: string;
  readonly copyPullLink: string;
  readonly copyPath: string;
  readonly quoteToInput: string;
  readonly copyFailed: string;
  readonly openBlocked: string;
  readonly splitResize: string;
  readonly splitResizeHint: string;
  readonly overallResize: string;
  readonly overallResizeHint: string;
}

/** What the factory is handed. */
export interface PrReviewViewOptions {
  readonly strings: PrReviewViewStrings;
  /** The host seam; tests and the preview inject their own. */
  readonly runtime?: PrReviewRuntime;
  /** The token source; tests inject a fake, the tab uses the lazy chunk. */
  readonly highlighter?: DiffHighlighter;
  /** The detail component source; tests inject the chunk, the tab fetches it. */
  readonly detail?: DetailSurface;
  /** The per-session composer facade; resolved per click, never cached. */
  readonly resolveReference?: PrReferenceResolver;
  /** Whether the trigger source is registered; read per write. */
  readonly referenceSourceAvailable?: () => boolean;
  /** The workbench focus queue, for arrivals without the host capability. */
  readonly focusQueue?: PrViewFocusFace;
  /** The read-state reporting face; absent when no badge is wired (tests). */
  readonly readState?: PrReadStateFace;
  /** The view stylesheet source; tests inject the chunk, the tab fetches it. */
  readonly viewStyles?: ViewStylesSurface;
}

/** Owner props the host passes to a `conversation.view` entry. */
export interface ConversationViewProps {
  readonly sessionId?: string;
  /**
   * What to open, when the switch was made by a caller holding the host's own
   * `openView(id, focus)` capability. The core has two delivery paths and they
   * do not overlap: a caller with the capability lands here, a caller without
   * it leaves the focus in the queue. A view that read only one would ignore
   * every jump made from the other side.
   */
  readonly viewRequest?: { readonly view: string; readonly focus: string } | null;
  /** Ack the shell once the request was consumed or refused. */
  readonly completeViewRequest?: () => void;
  /** The composer's own capture and text channel. */
  readonly inputActions?: PrInputActions;
}

/** The list's phase: one question, one answer at a time. */
type Phase =
  | { readonly kind: "idle" }
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly pulls: readonly PullSummary[]; readonly truncated: boolean }
  | { readonly kind: "error"; readonly code: PrReviewErrorCode };

/** The file list's phase, per selected pull. */
type FilesPhase =
  | { readonly kind: "idle" }
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly files: readonly CompareFile[]; readonly truncated: boolean }
  | { readonly kind: "error"; readonly code: PrReviewErrorCode };

/** One file's diff phase. */
type DiffPhase =
  | { readonly kind: "idle" }
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly diff: FileDiff }
  | { readonly kind: "error"; readonly code: PrReviewErrorCode };

/** The selected pull's comments phase; threads are the chunk's reading. */
type CommentsPhase =
  | { readonly kind: "idle" }
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly comments: readonly PrComment[] }
  | { readonly kind: "error"; readonly code: PrReviewErrorCode };

/** What one conversation remembers across tab switches. */
interface ReviewMemory {
  repo?: string;
  selected?: number;
  file?: string;
}

/**
 * The row menu's target and anchor.
 *
 * The pull number is captured when the menu opens rather than read from the
 * selection at click time: a reader may right-click one pull while another is
 * selected, and the action must follow the row the gesture named. A file menu
 * carries the pull it belongs to for the same reason.
 */
type MenuState =
  | {
      readonly kind: "pull";
      readonly number: number;
      readonly x: number;
      readonly y: number;
      readonly trigger: HTMLElement;
    }
  | {
      readonly kind: "file";
      readonly number: number;
      readonly path: string;
      readonly x: number;
      readonly y: number;
      readonly trigger: HTMLElement;
    };

/**
 * The layout's live bounds, measured rather than assumed: the queue's ceiling
 * follows the panel's width, the overall area's follows the pane's height and
 * the viewport, and the vertical handle yields when the detail pane folds.
 */
interface LayoutBounds {
  readonly splitCeiling: number;
  readonly overallCeiling: number;
  readonly narrow: boolean;
}

/** Per-session memory, held by the factory because the host unmounts the view. */
function createMemoryRegistry() {
  const sessions = new Map<string, ReviewMemory>();
  return {
    forSession(sessionId: string | undefined): ReviewMemory {
      const key = sessionId ?? "";
      let memory = sessions.get(key);
      if (memory === undefined) {
        memory = {};
        sessions.set(key, memory);
      }
      return memory;
    },
  };
}

/** The sentence for one error code; an unknown code still reads as an error. */
function errorText(code: PrReviewErrorCode, strings: PrReviewViewStrings): string {
  switch (code) {
    case "no-credential":
      return strings.errorNoCredential;
    case "unauthorized":
      return strings.errorUnauthorized;
    case "not-found":
      return strings.errorNotFound;
    case "rate-limited":
      return strings.errorRateLimited;
    case "too-large":
      return strings.errorTooLarge;
    case "timeout":
      return strings.errorTimeout;
    case "upstream":
      return strings.errorUpstream;
    case "bad-request":
      return strings.errorBadRequest;
    case "unreadable":
      return strings.errorUnreadable;
    default:
      return strings.errorUnknown;
  }
}

/** A file question's bad-request is about the path, not the repository input. */
function fileErrorText(code: PrReviewErrorCode, strings: PrReviewViewStrings): string {
  return code === "bad-request" ? strings.diffBadRequest : errorText(code, strings);
}

/** The status word a file mark's tooltip reads. */
function statusWord(status: CompareFileStatus, strings: PrReviewViewStrings): string {
  if (status === "added") return strings.fileStatusAdded;
  if (status === "modified") return strings.fileStatusModified;
  if (status === "removed") return strings.fileStatusRemoved;
  if (status === "renamed") return strings.fileStatusRenamed;
  return strings.fileStatusUnknown;
}

/**
 * Whether a key is the platform's "open the context menu" gesture.
 *
 * The ContextMenu key and Shift+F10 are the equivalents; any other modifier
 * rides a host shortcut, so those chords stay with the host.
 * @param event - the keydown seen by a row.
 * @returns whether the gesture belongs to the row's menu.
 */
function isMenuKey(event: {
  readonly key: string;
  readonly shiftKey: boolean;
  readonly altKey: boolean;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly nativeEvent: { readonly isComposing?: boolean };
}): boolean {
  if (event.nativeEvent.isComposing === true) return false;
  if (event.altKey || event.ctrlKey || event.metaKey) return false;
  if (event.key === "ContextMenu") return !event.shiftKey;
  return event.key === "F10" && event.shiftKey;
}

/** One row of the review queue. */
function PullRow({
  pull,
  strings,
  selected,
  tabStop,
  onSelect,
  onMenu,
}: {
  readonly pull: PullSummary;
  readonly strings: PrReviewViewStrings;
  readonly selected: boolean;
  readonly tabStop: boolean;
  readonly onSelect: (number: number) => void;
  readonly onMenu: (number: number, x: number, y: number, trigger: HTMLElement) => void;
}): ReactElement {
  return (
    <div
      role="option"
      data-testid="pr-row"
      data-rm="row"
      data-number={pull.number}
      data-selected={selected ? "true" : "false"}
      data-draft={pull.draft ? "true" : "false"}
      aria-selected={selected}
      tabIndex={tabStop ? 0 : -1}
      onClick={() => onSelect(pull.number)}
      onContextMenu={event => {
        event.preventDefault();
        event.stopPropagation();
        onMenu(pull.number, event.clientX, event.clientY, event.currentTarget);
      }}
      onKeyDown={event => {
        if (!isMenuKey(event)) return;
        event.preventDefault();
        event.stopPropagation();
        const box = event.currentTarget.getBoundingClientRect();
        onMenu(pull.number, box.left, box.bottom, event.currentTarget);
      }}
    >
      <span data-rm="number">#{pull.number}</span>
      <span data-rm="title" title={pull.title}>
        {pull.title}
      </span>
      <span data-rm="meta">
        <span data-rm="author">{pullAuthor(pull)}</span>
        <span data-rm="branches" title={branchLabel(pull)}>
          {branchLabel(pull)}
        </span>
        <span data-rm="state">{stateWord(pull.state, strings)}</span>
        {pull.draft ? <span data-rm="draft">{strings.draft}</span> : null}
      </span>
    </div>
  );
}

/** One row of the file list: status mark, path with a weak directory, churn. */
function FileRow({
  file,
  strings,
  selected,
  tabStop,
  onSelect,
  onMenu,
}: {
  readonly file: CompareFile;
  readonly strings: PrReviewViewStrings;
  readonly selected: boolean;
  readonly tabStop: boolean;
  readonly onSelect: (path: string) => void;
  readonly onMenu: (path: string, x: number, y: number, trigger: HTMLElement) => void;
}): ReactElement {
  const parts = splitPath(file.filename);
  const churn = churnText(fileChurn(file));
  return (
    <div
      role="option"
      data-testid="pr-file-row"
      data-rm="file-row"
      data-path={file.filename}
      data-status={file.status}
      data-selected={selected ? "true" : "false"}
      aria-selected={selected}
      tabIndex={tabStop ? 0 : -1}
      onClick={() => onSelect(file.filename)}
      onContextMenu={event => {
        event.preventDefault();
        event.stopPropagation();
        onMenu(file.filename, event.clientX, event.clientY, event.currentTarget);
      }}
      onKeyDown={event => {
        if (!isMenuKey(event)) return;
        event.preventDefault();
        event.stopPropagation();
        const box = event.currentTarget.getBoundingClientRect();
        onMenu(file.filename, box.left, box.bottom, event.currentTarget);
      }}
    >
      <span data-rm="file-mark" data-status={file.status} title={statusWord(file.status, strings)}>
        {statusMark(file.status)}
      </span>
      <span data-rm="file-path" title={file.filename}>
        <span data-rm="file-dir">{parts.dir}</span>
        <span data-rm="file-name">{parts.name}</span>
      </span>
      {churn === "" ? null : <span data-rm="file-churn">{churn}</span>}
    </div>
  );
}

/**
 * Build the conversation view component.
 * @param options - the strings the entry resolved, and the host seam.
 * @returns a component the slot registry can mount.
 */
export function createPrReviewView({
  strings,
  runtime = createHttpRuntime(),
  highlighter = createDiffHighlighter(),
  detail = createDetailSurface(),
  viewStyles = createViewStylesSurface(),
  resolveReference,
  referenceSourceAvailable,
  focusQueue,
  readState,
}: PrReviewViewOptions): (props: ConversationViewProps) => ReactElement {
  const memoryRegistry = createMemoryRegistry();

  return function PrReviewView({ sessionId, viewRequest, completeViewRequest, inputActions }: ConversationViewProps): ReactElement {
    const memory = useMemo(() => memoryRegistry.forSession(sessionId), [memoryRegistry, sessionId]);
    const [repoInput, setRepoInput] = useState(memory.repo ?? "");
    const [credential, setCredential] = useState<CredentialStatus | undefined>(undefined);
    const [phase, setPhase] = useState<Phase>({ kind: "idle" });
    const [selected, setSelected] = useState<number | undefined>(memory.selected);
    const [filesPhase, setFilesPhase] = useState<FilesPhase>({ kind: "idle" });
    const [selectedFile, setSelectedFile] = useState<string | undefined>(memory.file);
    const [diffPhase, setDiffPhase] = useState<DiffPhase>({ kind: "idle" });
    const [commentsPhase, setCommentsPhase] = useState<CommentsPhase>({ kind: "idle" });
    const [detailModule, setDetailModule] = useState<DetailModule | undefined>(undefined);
    const [detailFailed, setDetailFailed] = useState(false);
    // The selected pull's detail (body, labels, testers, mergeable), read from
    // /pull so the meta header shows more than the list summary carries.
    const [pullDetail, setPullDetail] = useState<PullDetail | undefined>(undefined);
    // A retry bumps this tick so the load effect re-runs for the same selected
    // pull: a failed chunk load must be recoverable without changing selection.
    const [detailRetry, setDetailRetry] = useState(0);
    const [selection, setSelection] = useState<DiffLineRange | undefined>(undefined);
    const [focusMark, setFocusMark] = useState<DiffLineRange | undefined>(undefined);
    // One row menu at a time, and one status sentence for copy/open failures.
    const [menu, setMenu] = useState<MenuState | undefined>(undefined);
    const [notice, setNotice] = useState<string | undefined>(undefined);
    // A refresh re-reads the spine even when the list answers the same pull
    // objects: the files effect keys on this tick, not on selection identity.
    const [refreshTick, setRefreshTick] = useState(0);
    // The two sizes the reader dials in, read once per mount: the host unmounts
    // this view on every tab switch, and the global store carries them across.
    // A corrupt or below-floor entry reads as null, keeping the shipped default.
    const storage = useMemo(() => layoutStorage(), []);
    const [splitWidth, setSplitWidth] = useState<number | null>(() => readSplitWidth(storage));
    const [overallHeight, setOverallHeight] = useState<number | null>(() => readOverallHeight(storage));
    const [bounds, setBounds] = useState<LayoutBounds>(() => ({
      splitCeiling: SPLIT_MAX_WIDTH,
      overallCeiling: overallCeiling(0, 0),
      narrow: false,
    }));
    const splitRef = useRef<HTMLDivElement>(null);
    const listPaneRef = useRef<HTMLDivElement>(null);
    const detailPaneRef = useRef<HTMLDivElement>(null);
    const generalRef = useRef<HTMLDivElement>(null);
    // The identity of the newest request of each kind. A response whose id is
    // not the current one answers a question the reader has already moved on
    // from.
    const listRequest = useRef(0);
    const credentialRequest = useRef(0);
    const repoDefaultRequest = useRef(0);
    const filesRequest = useRef(0);
    const diffRequest = useRef(0);
    const commentsRequest = useRef(0);
    const pullDetailRequest = useRef(0);
    const lastSession = useRef<string | undefined>(sessionId);
    // A focus arrival in flight: the target survives the list and files hops
    // until the diff lands, because its lines are only readable then.
    const pendingFocus = useRef<PrFocusTarget | undefined>(undefined);
    const handledRequest = useRef<string | undefined>(undefined);
    // The refresh tick the last files read already spent. A read whose tick is
    // newer busts the cached spine; the list re-read's loading transient (the
    // selection briefly absent) cannot lose the bust the way a pending flag would.
    const appliedRefreshTick = useRef(0);

    /**
     * Read one repository's open list; only the newest answer may land.
     * @param text - the repository input as typed.
     * @param refresh - re-read the selected pull's cached spine, not just the list.
     */
    const load = useCallback(
      (text: string, refresh = false): void => {
        const parsed = parseRepoInput(text);
        if (parsed === undefined) {
          setPhase({ kind: "error", code: "bad-request" });
          return;
        }
        if (refresh) setRefreshTick(tick => tick + 1);
        memory.repo = `${parsed.owner}/${parsed.repo}`;
        const id = ++listRequest.current;
        setPhase({ kind: "loading" });
        runtime
          .loadPulls(parsed.owner, parsed.repo)
          .then(result => {
            if (id !== listRequest.current) return;
            if (!result.ok) {
              setPhase({ kind: "error", code: result.error });
              return;
            }
            // The badge reads the same landed list; the strip's count updates
            // even while this panel is the one that fetched it.
            readState?.observe(`${parsed.owner}/${parsed.repo}`, result.pulls);
            const pulls = sortPulls(result.pulls);
            setPhase({ kind: "ready", pulls, truncated: result.truncated });
            // A selection the new list no longer contains is dropped rather
            // than kept pointing at a pull the reader cannot see.
            setSelected(current => {
              const keep = current !== undefined && pulls.some(pull => pull.number === current) ? current : undefined;
              memory.selected = keep;
              return keep;
            });
          })
          .catch(() => {
            if (id === listRequest.current) setPhase({ kind: "error", code: "unreadable" });
          });
      },
      [runtime, memory, readState],
    );

    /** Read one file's diff; only the newest answer may land. */
    const openDiff = useCallback(
      (owner: string, repo: string, number: number, path: string, refresh = false): void => {
        const id = ++diffRequest.current;
        setDiffPhase({ kind: "loading" });
        runtime
          .loadDiff(owner, repo, number, path, refresh)
          .then(result => {
            if (id !== diffRequest.current) return;
            if (!result.ok) {
              setDiffPhase({ kind: "error", code: result.error });
              return;
            }
            setDiffPhase({ kind: "ready", diff: result.diff });
          })
          .catch(() => {
            if (id === diffRequest.current) setDiffPhase({ kind: "error", code: "unreadable" });
          });
      },
      [runtime],
    );

    // Mount and session change: read the credential badge, then the remembered
    // repository, then the workspace default. The reset and the load share one
    // effect so a session switch cannot load the previous session's repository
    // against the new memory.
    useEffect(() => {
      let live = true;
      if (lastSession.current !== sessionId) {
        lastSession.current = sessionId;
        const next = memoryRegistry.forSession(sessionId);
        setRepoInput(next.repo ?? "");
        setSelected(next.selected);
        setSelectedFile(next.file);
        setPhase({ kind: "idle" });
        setFilesPhase({ kind: "idle" });
        setDiffPhase({ kind: "idle" });
        setCommentsPhase({ kind: "idle" });
        setSelection(undefined);
        setFocusMark(undefined);
        pendingFocus.current = undefined;
        handledRequest.current = undefined;
        appliedRefreshTick.current = refreshTick;
        // A default still in flight for the old session must not land on this one.
        repoDefaultRequest.current += 1;
      }
      const id = ++credentialRequest.current;
      runtime
        .loadCredential()
        .then(status => {
          if (id === credentialRequest.current) setCredential(status);
        })
        .catch(() => {
          if (id === credentialRequest.current) setCredential(undefined);
        });
      const remembered = memoryRegistry.forSession(sessionId).repo;
      if (remembered !== undefined) {
        load(remembered);
      } else if (sessionId !== undefined && sessionId !== "") {
        // No memory yet: the workspace's gitee remote prefills the input and
        // loads the list, so the reader reviews the repository they are
        // already working in without typing it. A failure keeps manual input.
        const defaultId = ++repoDefaultRequest.current;
        runtime
          .loadRepoDefault(sessionId)
          .then(result => {
            if (!live || defaultId !== repoDefaultRequest.current || !result.ok) return;
            // A manual load or a focus arrival while the read was in flight is
            // the newer statement of what to review; the default yields to it.
            if (memoryRegistry.forSession(sessionId).repo !== undefined) return;
            const repo = `${result.owner}/${result.repo}`;
            setRepoInput(repo);
            load(repo);
          })
          .catch(() => {
            // No default is silence, not an error state: the idle invitation
            // stays and the reader can type a repository themselves.
          });
      }
      return () => {
        live = false;
      };
    }, [sessionId, runtime, memoryRegistry, load]);

    // The panel's polish rides a lazy chunk: fetch it on mount and install it
    // once per document. A failed fetch leaves the panel functional but
    // unpolished (the startup root rule still sizes it); the next mount retries.
    useEffect(() => {
      let live = true;
      viewStyles.load().then(
        module => {
          if (live) module.ensureViewStyles();
        },
        () => {
          // Silence is the stated degradation: no error pane for missing paint.
        },
      );
      return () => {
        live = false;
      };
    }, [viewStyles]);

    const ready = phase.kind === "ready" ? phase : undefined;
    const selectedPull = ready?.pulls.find(pull => pull.number === selected);

    // The split's live bounds. One observer measures the panel and the detail
    // pane; the state only moves when a number actually changed, so a drag
    // cannot spin the observer into a loop. The vertical handle yields when
    // the detail pane folds into a band (the stylesheet's container query),
    // while the reader's pinned width stays applied: dropping it there would
    // widen the pane, un-fold it, and oscillate across the breakpoint.
    const hasSplit = ready !== undefined;
    useEffect(() => {
      if (!hasSplit) return undefined;
      const measureBounds = (): void => {
        const splitBox = splitRef.current?.getBoundingClientRect();
        const detailBox = detailPaneRef.current?.getBoundingClientRect();
        const next: LayoutBounds = {
          splitCeiling: splitCeiling(splitBox?.width ?? 0),
          overallCeiling: overallCeiling(detailBox?.height ?? 0, typeof window === "undefined" ? 0 : window.innerHeight),
          narrow: detailBox !== undefined && detailBox.width > 0 && detailBox.width < DETAIL_FOLD_WIDTH,
        };
        setBounds(current =>
          current.splitCeiling === next.splitCeiling &&
          current.overallCeiling === next.overallCeiling &&
          current.narrow === next.narrow
            ? current
            : next,
        );
      };
      measureBounds();
      // jsdom has no ResizeObserver; the bounds then stay at their defaults
      // and the gesture measures at drag time instead.
      if (typeof ResizeObserver === "undefined") return undefined;
      const observer = new ResizeObserver(measureBounds);
      if (splitRef.current !== null) observer.observe(splitRef.current);
      if (detailPaneRef.current !== null) observer.observe(detailPaneRef.current);
      return () => observer.disconnect();
    }, [hasSplit]);

    /** The queue's rendered width and the ceiling the panel affords. */
    const measureSplit = useCallback(
      (): { base: number; ceiling: number } => ({
        base: listPaneRef.current?.getBoundingClientRect().width ?? 0,
        ceiling: splitCeiling(splitRef.current?.getBoundingClientRect().width ?? 0),
      }),
      [],
    );

    /** The overall area's rendered height and the ceiling the pane affords. */
    const measureOverall = useCallback(
      (): { base: number; ceiling: number } => ({
        base: generalRef.current?.getBoundingClientRect().height ?? 0,
        ceiling: overallCeiling(
          detailPaneRef.current?.getBoundingClientRect().height ?? 0,
          typeof window === "undefined" ? 0 : window.innerHeight,
        ),
      }),
      [],
    );

    const saveSplit = useCallback((px: number): number => saveSplitWidth(storage, px), [storage]);
    const resetSplit = useCallback((): void => {
      resetStoredPx(storage, SPLIT_WIDTH_KEY);
      setSplitWidth(null);
    }, [storage]);
    const saveOverall = useCallback((px: number): number => saveOverallHeight(storage, px), [storage]);
    const resetOverall = useCallback((): void => {
      resetStoredPx(storage, OVERALL_HEIGHT_KEY);
      setOverallHeight(null);
    }, [storage]);

    // Opening a pull is the read: write its current watermark so the badge
    // clears it. A refresh re-runs this with the fresh facts, which is what
    // keeps a re-read pull read at its new activity level.
    useEffect(() => {
      if (selectedPull === undefined || readState === undefined) return;
      const parsed = parseRepoInput(memory.repo ?? "");
      if (parsed === undefined) return;
      readState.markRead(`${parsed.owner}/${parsed.repo}`, selectedPull);
    }, [selectedPull, memory, readState]);

    // The selected pull's file list. Selecting a pull opens its largest change
    // automatically: a review starts at the substance, not at an empty pane.
    // A remembered file wins when the new list still contains it.
    useEffect(() => {
      if (selectedPull === undefined) {
        filesRequest.current += 1;
        diffRequest.current += 1;
        setFilesPhase({ kind: "idle" });
        setDiffPhase({ kind: "idle" });
        setSelectedFile(undefined);
        return;
      }
      const parsed = parseRepoInput(memory.repo ?? "");
      if (parsed === undefined) return;
      const number = selectedPull.number;
      // A refresh busts the spine once for this read and the file it reopens;
      // ordinary file switches afterwards reuse the cached spine.
      const refresh = refreshTick !== appliedRefreshTick.current;
      appliedRefreshTick.current = refreshTick;
      const id = ++filesRequest.current;
      setFilesPhase({ kind: "loading" });
      setDiffPhase({ kind: "idle" });
      runtime
        .loadFiles(parsed.owner, parsed.repo, number, refresh)
        .then(result => {
          if (id !== filesRequest.current) return;
          if (!result.ok) {
            setFilesPhase({ kind: "error", code: result.error });
            return;
          }
          const files = sortFiles(result.files);
          setFilesPhase({ kind: "ready", files, truncated: result.truncated });
          // A focus arrival names the file to open; it wins over the remembered
          // one because it is the newer statement of where the reader wants to
          // be. A path the comparison does not contain falls through silently.
          const focusPath = pendingFocus.current?.path;
          const remembered = memory.file;
          const target =
            focusPath !== undefined && files.some(file => file.filename === focusPath)
              ? focusPath
              : remembered !== undefined && files.some(file => file.filename === remembered)
                ? remembered
                : files[0]?.filename;
          memory.file = target;
          setSelectedFile(target);
          setSelection(undefined);
          if (target !== undefined) openDiff(parsed.owner, parsed.repo, number, target, refresh);
        })
        .catch(() => {
          if (id === filesRequest.current) setFilesPhase({ kind: "error", code: "unreadable" });
        });
    }, [selectedPull, runtime, memory, openDiff, refreshTick]);

    // The detail chunk loads when a pull is selected, alongside the files
    // request: it is a local fetch and the files are a remote one, so the
    // component is ready before there is anything to draw. A failed load is
    // retryable from the error state's retry button (detailRetry bumps this
    // effect for the same selection); the loader drops a rejected request so the
    // retry can succeed.
    useEffect(() => {
      if (selectedPull === undefined) return;
      let live = true;
      setDetailFailed(false);
      detail.load().then(
        module => {
          if (!live) return;
          module.ensureStyles();
          setDetailModule(module);
        },
        () => {
          if (!live) return;
          setDetailModule(undefined);
          setDetailFailed(true);
        },
      );
      return () => {
        live = false;
      };
    }, [selectedPull, detail, detailRetry]);

    // The selected pull's comments, fetched beside its files. A failure is a
    // state line under the meta header, not a broken diff: the change is still
    // readable without its conversation.
    useEffect(() => {
      if (selectedPull === undefined) {
        commentsRequest.current += 1;
        setCommentsPhase({ kind: "idle" });
        return;
      }
      const parsed = parseRepoInput(memory.repo ?? "");
      if (parsed === undefined) return;
      const id = ++commentsRequest.current;
      setCommentsPhase({ kind: "loading" });
      runtime
        .loadComments(parsed.owner, parsed.repo, selectedPull.number)
        .then(result => {
          if (id !== commentsRequest.current) return;
          if (!result.ok) {
            setCommentsPhase({ kind: "error", code: result.error });
            return;
          }
          setCommentsPhase({ kind: "ready", comments: result.comments });
          // The conversation is now read too: record its high-water id so a
          // later comment beyond it can make the pull unread again.
          const highest = result.comments.reduce((max, comment) => Math.max(max, comment.id), 0);
          if (highest > 0) readState?.markRead(`${parsed.owner}/${parsed.repo}`, selectedPull, highest);
        })
        .catch(() => {
          if (id === commentsRequest.current) setCommentsPhase({ kind: "error", code: "unreadable" });
        });
    }, [selectedPull, runtime, memory, readState]);

    // The selected pull's detail, read from /pull beside its files and comments.
    // The meta header draws the list summary immediately and fills the body,
    // labels, testers and mergeable verdict in place once this answers; a failure
    // leaves the summary's identity readable rather than blanking the header.
    useEffect(() => {
      if (selectedPull === undefined) {
        pullDetailRequest.current += 1;
        setPullDetail(undefined);
        return;
      }
      const parsed = parseRepoInput(memory.repo ?? "");
      if (parsed === undefined) return;
      const number = selectedPull.number;
      const id = ++pullDetailRequest.current;
      runtime
        .loadPull(parsed.owner, parsed.repo, number)
        .then(result => {
          if (id !== pullDetailRequest.current) return;
          setPullDetail(result.ok && result.pull.number === number ? result.pull : undefined);
        })
        .catch(() => {
          if (id === pullDetailRequest.current) setPullDetail(undefined);
        });
    }, [selectedPull, runtime, memory, refreshTick]);

    const commentsReady = commentsPhase.kind === "ready" ? commentsPhase.comments : undefined;
    const commentIndex = useMemo(
      () => (detailModule !== undefined && commentsReady !== undefined ? detailModule.indexComments(commentsReady) : undefined),
      [detailModule, commentsReady],
    );
    const ThreadList = detailModule?.ThreadList;
    const DiffBodyComponent = detailModule?.DiffBody;
    const MetaHeaderComponent = detailModule?.MetaHeader;
    const DiffToolbarComponent = detailModule?.DiffToolbar;
    const FocusIntakeComponent = detailModule?.FocusIntake;
    const RowMenuComponent = detailModule?.RowMenu;

    /**
     * Open what a focus names: the repository, the pull, and (later hops) the
     * file and lines. The target stays in flight until the diff lands, because
     * the lines are only readable then; the list and files effects read it on
     * their way past.
     */
    const applyFocus = useCallback(
      (target: PrFocusTarget): void => {
        pendingFocus.current = target;
        const repo = `${target.owner}/${target.repo}`;
        memory.repo = repo;
        memory.selected = target.number;
        setRepoInput(repo);
        setSelected(target.number);
        setSelection(undefined);
        setFocusMark(undefined);
        load(repo);
      },
      [load, memory],
    );

    // A focus arrival is buffered raw and the detail chunk is woken; the chunk's
    // FocusIntake owns the grammar and hands the parsed target back to applyFocus.
    // The startup half only tells a PR focus from a foreign one by its prefix, so
    // the parser rides in the chunk and a foreign focus is acked without a fetch.
    const [inboundFocus, setInboundFocus] = useState<string | undefined>(undefined);
    const clearInbound = useCallback((): void => setInboundFocus(undefined), []);
    const wakeDetail = useCallback((): void => {
      detail.load().then(
        module => {
          setDetailModule(module);
          setDetailFailed(false);
          module.ensureStyles();
        },
        () => {
          setDetailModule(undefined);
          setDetailFailed(true);
        },
      );
    }, [detail]);

    // Delivery path one: a caller holding the host's own openView capability
    // lands the request on the view's owner props. The same request arrives
    // again on parent re-renders, so the key is remembered. A focus this view
    // cannot read is acked all the same: the shell must not wait forever.
    useEffect(() => {
      const request = viewRequest;
      if (request === null || request === undefined || request.view !== VIEW_ID) return;
      const key = `${request.view}:${request.focus}`;
      if (handledRequest.current === key) return;
      handledRequest.current = key;
      if (request.focus.startsWith(PR_FOCUS_PREFIX)) {
        setInboundFocus(request.focus);
        wakeDetail();
      }
      completeViewRequest?.();
    }, [viewRequest, completeViewRequest, wakeDetail]);

    // Delivery path two: a caller the host gave no capability leaves the focus
    // in the core's queue. Take whatever is waiting at mount and keep listening
    // while the view stays up, so a lazily mounted tab never loses the target.
    useEffect(() => {
      if (focusQueue === undefined) return undefined;
      const consume = (): void => {
        const focus = focusQueue.take(VIEW_ID);
        if (focus === undefined || !focus.startsWith(PR_FOCUS_PREFIX)) return;
        setInboundFocus(focus);
        wakeDetail();
      };
      consume();
      return focusQueue.subscribe?.(consume);
    }, [focusQueue, wakeDetail]);

    // A focus whose pull the list does not contain is dropped rather than kept
    // pointing at a row the reader cannot see; the list load already cleared
    // the selection, this clears the rest of the flight.
    useEffect(() => {
      const target = pendingFocus.current;
      if (target === undefined || phase.kind !== "ready") return;
      if (!phase.pulls.some(pull => pull.number === target.number)) pendingFocus.current = undefined;
    }, [phase]);

    // The diff is where a focus's lines become readable: mark them once the
    // answer lands, then end the flight. A failed read ends it too, so the
    // next file the reader opens is not haunted by an old target.
    useEffect(() => {
      const target = pendingFocus.current;
      if (target === undefined) return;
      if (diffPhase.kind === "ready") {
        if (target.path === diffPhase.diff.path && target.lines !== undefined) {
          setFocusMark({ from: target.lines[0], to: target.lines[1] });
        }
        pendingFocus.current = undefined;
      } else if (diffPhase.kind === "error") {
        pendingFocus.current = undefined;
      }
    }, [diffPhase]);

    /** The repository the quotes name: the loaded one, not the typed draft. */
    const quoteRepo = parseRepoInput(memory.repo ?? "");

    /** One quote gesture, three scopes: the pull, the open file, the dragged lines. */
    const quote = (kind: "pull" | "file" | "lines"): void => {
      if (quoteRepo === undefined || selectedPull === undefined || detailModule === undefined) return;
      const path = kind === "pull" ? undefined : selectedFile;
      if (kind !== "pull" && path === undefined) return;
      if (kind === "lines" && selection === undefined) return;
      detailModule.writeQuote(
        { sessionId, resolveReference, referenceSourceAvailable, inputActions, failedText: strings.referenceFailed },
        {
          owner: quoteRepo.owner,
          repo: quoteRepo.repo,
          number: selectedPull.number,
          ...(path === undefined ? {} : { path }),
          ...(kind === "lines" && selection !== undefined ? { lines: [selection.from, selection.to] } : {}),
        },
      );
    };

    /**
     * Open a row menu, waking the detail chunk that draws and runs it.
     *
     * The card, the clipboard write and the quote writer all ride in the
     * chunk: a reader who never opens the panel should not parse a menu, and
     * the list itself can be right-clicked before any pull selected one.
     */
    const openMenu = (next: MenuState): void => {
      if (detailModule !== undefined) {
        setMenu(next);
        return;
      }
      void detail.load().then(
        module => {
          module.ensureStyles();
          setDetailModule(module);
          setMenu(next);
        },
        () => {
          setNotice(strings.detailUnavailable);
        },
      );
    };

    /** Open the menu for one pull row; the row, never the selection, is the target. */
    const openPullMenu = (number: number, x: number, y: number, trigger: HTMLElement): void => {
      openMenu({ kind: "pull", number, x, y, trigger });
    };

    /** Open the menu for one file row, remembering the pull it belongs to. */
    const openFileMenu = (path: string, x: number, y: number, trigger: HTMLElement): void => {
      if (selectedPull === undefined) return;
      openMenu({ kind: "file", number: selectedPull.number, path, x, y, trigger });
    };

    /** Select one pull row, remembering it for the next mount. */
    const select = useCallback(
      (number: number): void => {
        memory.selected = number;
        setSelected(number);
      },
      [memory],
    );

    /** Select one file row and read its diff. */
    const selectFile = useCallback(
      (path: string): void => {
        memory.file = path;
        setSelectedFile(path);
        // A manual move supersedes any focus still in flight, and the quote
        // gesture starts over on the new file.
        pendingFocus.current = undefined;
        setFocusMark(undefined);
        setSelection(undefined);
        const parsed = parseRepoInput(memory.repo ?? "");
        if (parsed !== undefined && selected !== undefined) openDiff(parsed.owner, parsed.repo, selected, path);
      },
      [memory, selected, openDiff],
    );

    /**
     * The queue is one tab stop with a roving cursor: arrows move by one,
     * page keys by ten, Home/End to the ends.
     * @param event - the keydown on the list container.
     */
    const onKey = (event: KeyboardEvent<HTMLDivElement>): void => {
      if (ready === undefined || ready.pulls.length === 0) return;
      const pulls = ready.pulls;
      const index = pulls.findIndex(pull => pull.number === selected);
      const move = (target: number): void => {
        const clamped = Math.min(pulls.length - 1, Math.max(0, target));
        const pull = pulls[clamped];
        if (pull !== undefined) select(pull.number);
      };
      const base = index === -1 ? 0 : index;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        move(index === -1 ? 0 : base + 1);
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        move(base - 1);
        return;
      }
      if (event.key === "PageDown") {
        event.preventDefault();
        move(base + 10);
        return;
      }
      if (event.key === "PageUp") {
        event.preventDefault();
        move(base - 10);
        return;
      }
      if (event.key === "Home") {
        event.preventDefault();
        move(0);
        return;
      }
      if (event.key === "End") {
        event.preventDefault();
        move(pulls.length - 1);
      }
    };

    const filesReady = filesPhase.kind === "ready" ? filesPhase : undefined;

    /** The file list shares the queue's keyboard grammar. */
    const onFileKey = (event: KeyboardEvent<HTMLDivElement>): void => {
      if (filesReady === undefined || filesReady.files.length === 0) return;
      const files = filesReady.files;
      const index = files.findIndex(file => file.filename === selectedFile);
      const move = (target: number): void => {
        const clamped = Math.min(files.length - 1, Math.max(0, target));
        const file = files[clamped];
        if (file !== undefined) selectFile(file.filename);
      };
      const base = index === -1 ? 0 : index;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        move(index === -1 ? 0 : base + 1);
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        move(base - 1);
        return;
      }
      if (event.key === "PageDown") {
        event.preventDefault();
        move(base + 10);
        return;
      }
      if (event.key === "PageUp") {
        event.preventDefault();
        move(base - 10);
        return;
      }
      if (event.key === "Home") {
        event.preventDefault();
        move(0);
        return;
      }
      if (event.key === "End") {
        event.preventDefault();
        move(files.length - 1);
      }
    };

    return (
      <div data-testid="pr-review" data-conversation-composer-overlay="">
        {FocusIntakeComponent !== undefined ? (
          <FocusIntakeComponent rawFocus={inboundFocus} onFocusTarget={applyFocus} onConsumed={clearInbound} />
        ) : null}
        <div data-rm="header">
          <h2 data-rm="title">{strings.title}</h2>
          <span
            data-rm="credential"
            data-testid="credential-status"
            data-configured={credential?.configured === true ? "true" : "false"}
          >
            {credential === undefined ? "" : credential.configured ? strings.credentialConfigured : strings.credentialMissing}
          </span>
          <label data-rm="repo-field">
            <span data-rm="repo-label">{strings.repoLabel}</span>
            <input
              data-testid="repo-input"
              type="text"
              value={repoInput}
              placeholder={strings.repoPlaceholder}
              spellCheck={false}
              onChange={event => setRepoInput(event.target.value)}
              onKeyDown={event => {
                if (event.key === "Enter") load(repoInput);
              }}
            />
          </label>
          {/* Load stays enabled mid-read: a reader who retypes the repository
              must be able to change their mind, and the request counter is
              what keeps the stale answer from landing. */}
          <button type="button" data-testid="load" onClick={() => load(repoInput)}>
            {strings.load}
          </button>
          <button
            type="button"
            data-testid="refresh"
            onClick={() => load(repoInput, true)}
            disabled={parseRepoInput(repoInput) === undefined}
          >
            {strings.refresh}
          </button>
        </div>

        {notice === undefined ? null : (
          <p data-rm="notice" data-testid="pr-notice" role="status">
            {notice}
          </p>
        )}

        {phase.kind === "idle" ? (
          <div data-rm="empty">
            <p data-rm="empty-title">{strings.idleTitle}</p>
            <p data-rm="empty-hint">{strings.idleHint}</p>
          </div>
        ) : null}

        {phase.kind === "loading" ? <p data-rm="loading">{strings.loading}</p> : null}

        {phase.kind === "error" ? <p data-rm="error">{errorText(phase.code, strings)}</p> : null}

        {ready !== undefined ? (
          <>
            <div data-rm="summary">
              <span data-rm="count">{fill(strings.pullsCount, { count: String(ready.pulls.length) })}</span>
              {ready.truncated ? <span data-rm="truncated">{strings.truncated}</span> : null}
            </div>
            <div
              data-rm="split"
              ref={splitRef}
              style={
                splitWidth === null
                  ? undefined
                  : ({ "--rm-split-track": `${String(clampSplitWidth(splitWidth, bounds.splitCeiling))}px` } as CSSProperties)
              }
            >
              <div data-rm="list-pane" ref={listPaneRef}>
                <div
                  data-rm="list"
                  data-testid="pr-list"
                  role="listbox"
                  aria-label={strings.repoLabel}
                  data-page-keys="own"
                  tabIndex={-1}
                  onKeyDown={onKey}
                >
                  {ready.pulls.length === 0 ? (
                    <p data-rm="list-empty">
                      {strings.listEmpty}
                      <br />
                      {strings.listEmptyHint}
                    </p>
                  ) : (
                    ready.pulls.map((pull, index) => (
                      <PullRow
                        key={pull.number}
                        pull={pull}
                        strings={strings}
                        selected={pull.number === selected}
                        tabStop={pull.number === selected || (selected === undefined && index === 0)}
                        onSelect={select}
                        onMenu={openPullMenu}
                      />
                    ))
                  )}
                </div>
              </div>
              {bounds.narrow ? null : (
                <ResizeHandle
                  axis="x"
                  testId="pr-review-split-resizer"
                  rm="split-resizer"
                  label={strings.splitResize}
                  hint={strings.splitResizeHint}
                  min={SPLIT_MIN_WIDTH}
                  max={SPLIT_MAX_WIDTH}
                  value={splitWidth}
                  measure={measureSplit}
                  onValue={setSplitWidth}
                  onSave={saveSplit}
                  onReset={resetSplit}
                />
              )}
              <div data-rm="detail-pane" data-testid="pr-detail" ref={detailPaneRef}>
                {selectedPull === undefined ? (
                  <p data-rm="detail-empty">{strings.detailEmpty}</p>
                ) : (
                  <>
                    {detailFailed ? (
                      <div data-rm="detail-failed" data-testid="detail-failed">
                        <p data-rm="error" data-testid="detail-unavailable">{strings.detailUnavailable}</p>
                        <button
                          type="button"
                          data-testid="detail-retry"
                          onClick={() => setDetailRetry(tick => tick + 1)}
                        >
                          {strings.detailRetry}
                        </button>
                      </div>
                    ) : MetaHeaderComponent !== undefined ? (
                      <MetaHeaderComponent
                        // One header per pull: the description's clamp state is
                        // the reader's reading of *this* body, and a reused
                        // instance would carry an expanded band to the next pull.
                        key={selectedPull.number}
                        pull={pullDetail !== undefined && pullDetail.number === selectedPull.number ? pullDetail : selectedPull}
                        strings={strings}
                        onQuote={() => quote("pull")}
                        openUrl={quoteRepo === undefined ? undefined : pullWebUrl(quoteRepo.owner, quoteRepo.repo, selectedPull.number)}
                        onNotice={setNotice}
                      />
                    ) : null}
                    {commentsPhase.kind === "error" ? (
                      <p data-rm="comments-error" data-testid="comments-error">
                        {errorText(commentsPhase.code, strings)}
                      </p>
                    ) : null}
                    {commentIndex !== undefined && commentIndex.general.length > 0 && ThreadList !== undefined ? (
                      <>
                        <div
                          data-rm="general-comments"
                          data-testid="general-comments"
                          ref={generalRef}
                          data-pinned={overallHeight === null ? undefined : "true"}
                          style={
                            overallHeight === null
                              ? undefined
                              : ({
                                  "--rm-overall-h": `${String(clampOverallHeight(overallHeight, bounds.overallCeiling))}px`,
                                } as CSSProperties)
                          }
                        >
                          <h3 data-rm="general-title">{strings.commentsGeneral}</h3>
                          <ThreadList threads={commentIndex.general} />
                        </div>
                        <ResizeHandle
                          axis="y"
                          testId="pr-review-overall-resizer"
                          rm="overall-resizer"
                          label={strings.overallResize}
                          hint={strings.overallResizeHint}
                          min={OVERALL_MIN_HEIGHT}
                          max={Math.round(bounds.overallCeiling)}
                          value={overallHeight}
                          measure={measureOverall}
                          onValue={setOverallHeight}
                          onSave={saveOverall}
                          onReset={resetOverall}
                        />
                      </>
                    ) : null}
                    <div data-rm="review-split">
                      <div data-rm="files-pane">
                        {filesPhase.kind === "loading" ? <p data-rm="loading">{strings.loading}</p> : null}
                        {filesPhase.kind === "error" ? (
                          <p data-rm="error">{fileErrorText(filesPhase.code, strings)}</p>
                        ) : null}
                        {filesReady !== undefined ? (
                          <>
                            <div data-rm="files-summary">
                              <span data-rm="files-count">
                                {fill(strings.filesCount, { count: String(filesReady.files.length) })}
                              </span>
                              {filesReady.truncated ? (
                                <span data-rm="files-truncated" data-testid="files-truncated">
                                  {strings.filesTruncated}
                                </span>
                              ) : null}
                              <button
                                type="button"
                                data-rm="quote"
                                data-testid="quote-file"
                                disabled={selectedFile === undefined}
                                onClick={() => quote("file")}
                              >
                                {strings.quoteFile}
                              </button>
                            </div>
                            {filesReady.files.length === 0 ? (
                              <p data-rm="files-empty">{strings.filesEmpty}</p>
                            ) : (
                              <div
                                data-rm="files"
                                data-testid="pr-files"
                                role="listbox"
                                aria-label={strings.filesCount}
                                data-page-keys="own"
                                tabIndex={-1}
                                onKeyDown={onFileKey}
                              >
                                {filesReady.files.map((file, index) => (
                                  <FileRow
                                    key={file.filename}
                                    file={file}
                                    strings={strings}
                                    selected={file.filename === selectedFile}
                                    tabStop={
                                      file.filename === selectedFile || (selectedFile === undefined && index === 0)
                                    }
                                    onSelect={selectFile}
                                    onMenu={openFileMenu}
                                  />
                                ))}
                              </div>
                            )}
                          </>
                        ) : null}
                      </div>
                      <div data-rm="diff-pane" data-testid="pr-diff">
                        {diffPhase.kind === "idle" ? <p data-rm="diff-empty">{strings.diffEmpty}</p> : null}
                        {diffPhase.kind === "loading" ? <p data-rm="loading">{strings.loading}</p> : null}
                        {diffPhase.kind === "error" ? (
                          <p data-rm="error">{fileErrorText(diffPhase.code, strings)}</p>
                        ) : null}
                        {diffPhase.kind === "ready" ? (
                          // The retry banner above the split already states the
                          // failed chunk; the diff pane stays quiet rather than
                          // repeating the sentence without the retry entry.
                          detailFailed ? null : DiffBodyComponent === undefined ? (
                            <p data-rm="loading">{strings.loading}</p>
                          ) : (
                            <>
                              {DiffToolbarComponent !== undefined ? (
                                <DiffToolbarComponent selection={selection} onQuote={() => quote("lines")} strings={strings} />
                              ) : null}
                              <DiffBodyComponent
                                key={diffPhase.diff.path}
                                diff={diffPhase.diff}
                                strings={strings}
                                highlighter={highlighter}
                                threadsByLine={commentIndex?.byLine}
                                ThreadList={ThreadList}
                                onSelectionChange={setSelection}
                                selection={selection}
                                focusRange={focusMark}
                              />
                            </>
                          )
                        ) : null}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </>
        ) : null}

        {menu === undefined || RowMenuComponent === undefined || quoteRepo === undefined ? null : (
          <RowMenuComponent
            x={menu.x}
            y={menu.y}
            kind={menu.kind}
            owner={quoteRepo.owner}
            repo={quoteRepo.repo}
            number={menu.number}
            {...(menu.kind === "file" ? { path: menu.path } : {})}
            trigger={menu.trigger}
            labels={{
              openInBrowser: strings.openInBrowser,
              copyPullLink: strings.copyPullLink,
              copyPath: strings.copyPath,
              quoteToInput: strings.quoteToInput,
              copyFailed: strings.copyFailed,
              openBlocked: strings.openBlocked,
            }}
            quoteDeps={{
              sessionId,
              resolveReference,
              referenceSourceAvailable,
              inputActions,
              failedText: strings.referenceFailed,
            }}
            onClose={() => setMenu(undefined)}
            onNotice={setNotice}
          />
        )}
      </div>
    );
  };
}
