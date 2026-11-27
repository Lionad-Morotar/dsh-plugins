/** The right column's top half: a virtualized commit list with an SVG graph, a row cursor and a host-side search. */
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type UIEvent,
} from "react";

import { attachResizeHandle, type ResizeBounds, type ResizeHandleSpec } from "dsh-resize/index.ts";

import { computeWindow, graphLaneCount, HISTORY_ROW_HEIGHT, relativeTime, revealRowIndex, type ChangeGroup, type GraphRow } from "./model.ts";
import { cursorActionOf, nearTail, pageRowCount, stepCursor } from "./cursor.ts";
import type { Translate } from "./copy.ts";
import {
  commitMenuTarget,
  refMenuTarget,
  UNCOMMITTED,
  type CommitMenuAnchor,
  type CommitMenuTarget,
  type RefMenuTarget,
} from "./commit-menu.ts";
import { useRowHeight } from "./font-scale.ts";
import { truncateRefName } from "./ref-label.ts";
import { refTone } from "./ref-tone.ts";
import { ScopePicker } from "./scope-picker.tsx";
import type { GitCommitNode, GitRef } from "../host/types.ts";
import { GraphSvg } from "./graph.tsx";
import {
  DEFAULT_HISTORY_COLUMN_WIDTHS,
  HISTORY_COLUMN_SPECS,
  readHistoryColumnWidths,
  saveHistoryColumnWidth,
  type HistoryColumnId,
  type HistoryColumnSpec,
  type HistoryColumnWidths,
} from "./history-columns.ts";
import type { PaneWidthStorage } from "./pane-width.ts";
import type { HistoryMemory } from "./view-memory.ts";

export { HISTORY_ROW_HEIGHT };
/**
 * The working-tree sentinel is part of the menu model now that the menu has to
 * refuse that row; it stays exported here because this pane's callers and tests
 * have always addressed the working tree through this module.
 */
export { UNCOMMITTED };
/** How close to the last loaded row a cursor may walk before the list fetches. */
const CURSOR_FETCH_AHEAD = 12;

/** What the synthetic first row needs to describe the working tree. */
export interface WorkingTreeSummary {
  readonly groups: readonly ChangeGroup[];
  readonly stats: ReadonlyMap<string, { readonly additions: number | null; readonly deletions: number | null }>;
  readonly fileCount: number;
}

/**
 * Resolve a remembered row identity against the rows this mount loaded.
 *
 * A page can replace the list under a remembered hash, so the identity is not an
 * index: the working tree is the sentinel and commits are their hashes. The row
 * only resolves when the row is actually present; a hash on a page not fetched
 * yet keeps waiting, which is what lets a restored search land its cursor after
 * its own page arrives.
 * @param id - a commit hash or the working-tree sentinel.
 * @param commits - the commits currently loaded.
 * @param hasUncommitted - whether row 0 is the working tree.
 * @returns the row index, or undefined when the row is not in this page.
 */
export function resolveRowIndex(
  id: string | undefined,
  commits: readonly GitCommitNode[],
  hasUncommitted: boolean,
  rowOffset: number,
): number | undefined {
  if (id === undefined) return undefined;
  if (id === UNCOMMITTED) return hasUncommitted ? 0 : undefined;
  const index = commits.findIndex(commit => commit.hash === id);
  return index < 0 ? undefined : index + rowOffset;
}

/**
 * The graph column's width for a lane count, matching `GraphSvg`'s own sizing.
 * The two have to agree: the row grid reserves this track while the SVG paints
 * inside it, and a formula that drifted would clip the outermost lane.
 *
 * The floor is 36px because the header label needs it, not because the lanes
 * do: a single lane asks for 12px, and a 12px column truncates "Graph" to
 * "Gr…". From three lanes up the lane arithmetic already exceeds 36px, so this
 * floor only changes the one- and two-lane case, where the node stays centred
 * on lane 0.
 */
function graphColumnWidth(laneCount: number): number {
  return Math.min(116, Math.max(36, laneCount * 12));
}

/**
 * localStorage for column widths; null outside a browser or when access throws.
 * Mirrors the view's own accessor so both stores fail the same way.
 */
function columnWidthStorage(): PaneWidthStorage | null {
  if (typeof document === "undefined") return null;
  try {
    return document.defaultView?.localStorage ?? null;
  } catch {
    return null;
  }
}

/**
 * What the header's preview-scope trigger needs.
 *
 * It is one object rather than three props because the three only ever mean
 * something together: a ref with no inventory has nothing to pick from, and an
 * inventory with no callback would draw a control that cannot move the list.
 */
export interface HistoryScopeFace {
  /** The ref the list is scoped to, or undefined for every ref. */
  readonly ref: string | undefined;
  /** Every ref the snapshot reported, in the order the panel bands them. */
  readonly refs: readonly GitRef[];
  readonly onPick: (ref: string | undefined) => void;
}

/** Props one history pane mount reads. */
export interface HistoryPaneProps {
  readonly commits: readonly GitCommitNode[];
  readonly graph: readonly GraphRow[];
  readonly selectedHash: string | undefined;
  readonly headHash: string | null;
  readonly total: number;
  readonly hasMore: boolean;
  readonly loadingMore: boolean;
  readonly loadError: string | undefined;
  readonly searching: boolean;
  readonly search: string;
  /**
   * The preview scope, when the pane may show one.
   *
   * Omitted by any mount with no ref inventory to offer: the trigger without a
   * list of names would be a control that opens an empty panel, which is worse
   * than no control at all.
   */
  readonly scope?: HistoryScopeFace;
  readonly t: Translate;
  readonly onSelect: (hash: string) => void;
  readonly onLoadMore: () => void;
  readonly onSearch: (query: string) => void;
  /**
   * Commit a `branch:<name>` token the reader finished typing.
   *
   * Enter is the keyboard's equivalent of the space that commits the token in
   * the box; without it a reader who never types a trailing space would leave
   * the name as search text and wonder why the list did not move.
   */
  readonly onCommitScope?: () => void;
  /** Empty-repository copy replaces the list when the repo has no commit yet. */
  readonly emptyTitle?: string;
  readonly emptyDescription?: string;
  readonly onRetry?: () => void;
  readonly retryLabel?: string;
  /**
   * Where column widths are read and written. Omitted, the pane takes the
   * document's localStorage; tests inject a stand-in.
   */
  readonly columnStorage?: PaneWidthStorage | null;
  /**
   * The working tree, when it is dirty. Absent means clean, and the list is the
   * commits alone with no row reserved for a tree that has nothing to show.
   */
  readonly workingTree?: WorkingTreeSummary;
  /** Select the working tree; the view swaps the detail column for its summary. */
  readonly onSelectUncommitted?: () => void;
  /**
   * Open the commit row's context menu.
   *
   * The pane names the row and where the gesture happened; what the menu
   * renders, and what its rows do, belongs to the view, which owns selection and
   * the host seams. Without a callback the row leaves right-click to the
   * browser rather than swallowing it into a menu that cannot exist.
   */
  readonly onCommitMenu?: (target: CommitMenuTarget, anchor: CommitMenuAnchor, trigger: HTMLElement) => void;
  /**
   * Open a ref chip's context menu.
   *
   * The chips live inside the row's button, so a right-click on one names a ref
   * rather than a commit. Without a callback the gesture falls back to the
   * commit menu, which is still a truthful answer about the row it landed on.
   */
  readonly onRefMenu?: (target: RefMenuTarget, anchor: CommitMenuAnchor, trigger: HTMLElement) => void;
  /**
   * The session's remembered browsing state.
   *
   * The host unmounts the whole view on a tab switch, so the cursor and the
   * scroll offset live in the view's per-session record rather than in this
   * component: the pane reads them on mount and writes every movement back.
   * Omitted by tests and by any mount that has nothing to restore.
   */
  readonly memory?: HistoryMemory;
}

/**
 * Whether a key is the platform's "open the context menu" gesture.
 *
 * Shift+F10 is the keyboard equivalent desktop platforms agree on; the dedicated
 * ContextMenu key is the other. Both are claimed only when no other modifier
 * rides along, so a host shortcut that happens to use F10 stays out of reach.
 * @param event - the keydown seen by a row or by the list.
 * @returns whether this gesture belongs to the commit menu.
 */
function commitMenuKey(event: ReactKeyboardEvent<HTMLElement>): boolean {
  if (event.nativeEvent.isComposing) return false;
  if (event.key === "ContextMenu") return !event.altKey && !event.ctrlKey && !event.metaKey;
  return event.key === "F10" && event.shiftKey && !event.altKey && !event.ctrlKey && !event.metaKey;
}

/**
 * The ref chip under the pointer, if the gesture landed on one.
 *
 * The chips are plain spans inside the row's single button, so the event target
 * is the chip's own box or a span inside it. The full name rides the chip as a
 * data attribute; resolving it back against the row's refs is what keeps the
 * `head` flag, which the DOM does not spell, on the menu's target.
 * @param event - the row's contextmenu event.
 * @param refs - the refs painted on that row.
 * @returns the ref the chip stands for, or undefined when the pointer was on
 * the row's own blank space.
 */
function refUnder(event: ReactMouseEvent<HTMLElement>, refs: readonly GitRef[]): GitRef | undefined {
  // A text node can be an event target in theory; closest() only exists on an
  // Element, and the chip's text is wrapped in spans anyway.
  if (!(event.target instanceof Element)) return undefined;
  const chip = event.target.closest<HTMLElement>("[data-ref-kind]");
  if (chip === null) return undefined;
  const kind = chip.dataset.refKind;
  const name = chip.dataset.refName;
  return refs.find(candidate => candidate.kind === kind && candidate.name === name);
}

function CommitRow({
  commit,
  rowIndex,
  row,
  laneCount,
  rowHeight,
  top,
  selected,
  head,
  cursor,
  onSelect,
  onOpenMenu,
  onOpenRefMenu,
}: {
  readonly commit: GitCommitNode;
  readonly rowIndex: number;
  readonly row: GraphRow | undefined;
  readonly laneCount: number;
  readonly rowHeight: number;
  readonly top: number;
  readonly selected: boolean;
  readonly head: boolean;
  readonly cursor: boolean;
  readonly onSelect: (hash: string) => void;
  readonly onOpenMenu: ((x: number, y: number, trigger: HTMLElement) => void) | undefined;
  readonly onOpenRefMenu: ((target: RefMenuTarget, x: number, y: number, trigger: HTMLElement) => void) | undefined;
}) {
  return (
    <button
      type="button"
      className="gx-row"
      style={{ top }}
      data-selected={selected ? "true" : "false"}
      data-head={head ? "true" : "false"}
      data-cursor={cursor ? "true" : "false"}
      data-row-index={String(rowIndex)}
      data-testid="git-history-row"
      title={`${commit.hash.slice(0, 7)} ${commit.subject}`}
      onClick={() => onSelect(commit.hash)}
      onContextMenu={event => {
        const ref = refUnder(event, commit.refs);
        const target = ref === undefined ? undefined : refMenuTarget(ref);
        if (target !== undefined && onOpenRefMenu !== undefined) {
          event.preventDefault();
          // The row is one button: the menu is rendered by the view, never
          // inside this element, so the browser's own menu is all this replaces.
          event.stopPropagation();
          // No cursor or selection move: the gesture named a ref, and the copy
          // row it opens must not read as "show me that commit".
          onOpenRefMenu(target, event.clientX, event.clientY, event.currentTarget);
          return;
        }
        if (onOpenMenu === undefined) return;
        event.preventDefault();
        event.stopPropagation();
        onOpenMenu(event.clientX, event.clientY, event.currentTarget);
      }}
      onKeyDown={event => {
        if (onOpenMenu === undefined || !commitMenuKey(event)) return;
        event.preventDefault();
        event.stopPropagation();
        // A keyboard-opened menu hangs from the row's bottom-left corner: there
        // is no pointer to point at, and that edge is where a native menu would
        // have opened.
        const rect = event.currentTarget.getBoundingClientRect();
        onOpenMenu(rect.left, rect.bottom, event.currentTarget);
      }}
    >
      {row === undefined ? <span className="gx-graph" style={{ width: graphColumnWidth(laneCount) }} /> : <GraphSvg row={row} laneCount={laneCount} height={rowHeight} />}
      {/* The refs ride inside the subject cell: a dedicated column spent most of
          its width as blank space on rows without refs, and the subject is the
          elastic track that can lend the chips room without a second column
          model. */}
      <span className="gx-subject">
        <span className="gx-refs" data-testid="git-history-refs">
          {commit.refs.map(ref => (
            // The row is one button, and a button's own title wins over a child's,
            // so the chip carries its full name in a hover label instead. The
            // same full name rides `data-ref-name`, which is what the row's
            // contextmenu reads; `data-tone` is what the stylesheet colours by,
            // while `data-kind` keeps the raw git fact the tone abstracts away.
            <span
              key={`${ref.kind}:${ref.name}`}
              className="gx-ref"
              data-kind={ref.kind}
              data-ref-kind={ref.kind}
              data-ref-name={ref.name}
              data-tone={refTone(ref.kind, ref.name)}
            >
              <span className="gx-ref-name">{truncateRefName(ref.name)}</span>
              <span className="gx-ref-tip" role="tooltip">{ref.name}</span>
            </span>
          ))}
        </span>
        <span className="gx-subject-text">{commit.subject}</span>
      </span>
      <span className="gx-time" title={new Date(commit.time * 1000).toLocaleString()}>
        {relativeTime(commit.time)}
      </span>
      <span className="gx-author">{commit.author}</span>
      <span className="gx-hash">{commit.hash.slice(0, 7)}</span>
    </button>
  );
}

/**
 * The synthetic first row: the working tree, drawn in the same grid as a commit.
 *
 * It is a row rather than a banner because the reader walks it with the same
 * keys and selects it with the same click; anything else would be a second
 * navigation model for one line. The graph cell is a hollow ring so the eye can
 * tell it from a commit dot before reading the label.
 */
function UncommittedRow({
  summary,
  laneCount,
  rowHeight,
  top,
  selected,
  cursor,
  t,
  onSelect,
}: {
  readonly summary: WorkingTreeSummary;
  readonly laneCount: number;
  readonly rowHeight: number;
  readonly top: number;
  readonly selected: boolean;
  readonly cursor: boolean;
  readonly t: Translate;
  readonly onSelect: () => void;
}) {
  const width = graphColumnWidth(laneCount);
  const laneWidth = width / Math.max(1, laneCount);
  // The ring sits on lane 0's centre, the same spot a commit node would take.
  const cx = laneWidth / 2;
  let additions = 0;
  let deletions = 0;
  let counted = 0;
  for (const group of summary.groups) {
    for (const file of group.files) {
      const stat = summary.stats.get(file.path);
      if (stat === undefined) continue;
      additions += stat.additions ?? 0;
      deletions += stat.deletions ?? 0;
      counted += 1;
    }
  }
  return (
    <button
      type="button"
      className="gx-row gx-uncommitted"
      style={{ top }}
      data-selected={selected ? "true" : "false"}
      data-cursor={cursor ? "true" : "false"}
      data-testid="git-uncommitted-row"
      title={t("uncommitted.hint")}
      // No aria-label: it would replace the visible "Uncommitted changes (N)
      // +A -D" as the accessible name, so screen readers and agents locating
      // the row by its text would only ever find the generic hint.
      onClick={onSelect}
    >
      <svg
        className="gx-graph"
        width={width}
        height={rowHeight}
        viewBox={`0 0 ${String(width)} ${String(rowHeight)}`}
        aria-hidden="true"
        focusable="false"
      >
        <circle
          data-testid="git-uncommitted-node"
          cx={cx}
          cy={rowHeight / 2}
          r={3.6}
          fill="none"
          stroke="var(--gx-accent)"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </svg>
      <span className="gx-subject gx-uncommitted-label">
        <span className="gx-subject-text">{`${t("uncommitted.label")} (${String(summary.fileCount)})`}</span>
      </span>
      <span className="gx-time">
        {/* A tree of only untracked paths has no line counts, so the cell stays
            empty rather than reporting a misleading +0 -0. */}
        {counted === 0 ? null : (
          <>
            <span className="gx-add">{`+${String(additions)}`}</span>{" "}
            <span className="gx-del">{`-${String(deletions)}`}</span>
          </>
        )}
      </span>
      <span className="gx-author" />
      <span className="gx-hash" />
    </button>
  );
}

/** The five column labels, in the same order the row grid lays its cells out. */
const COLUMN_LABELS = [
  { id: "graph", key: "history.col.graph" },
  { id: "subject", key: "history.col.subject" },
  { id: "time", key: "history.col.time" },
  { id: "author", key: "history.col.author" },
  { id: "hash", key: "history.col.hash" },
] as const;

/** One history-column separator wired to the shared resize adapter. */
function HistoryColumnHandle({
  spec,
  width,
  label,
  hint,
  onPreview,
  onCommit,
  onReset,
}: {
  readonly spec: HistoryColumnSpec;
  readonly width: number;
  readonly label: string;
  readonly hint: string;
  readonly onPreview: (id: HistoryColumnId, width: number) => void;
  readonly onCommit: (id: HistoryColumnId, width: number) => void;
  readonly onReset: (id: HistoryColumnId) => void;
}) {
  const handleRef = useRef<HTMLSpanElement | null>(null);
  const specRef = useRef<{
    readonly spec: HistoryColumnSpec;
    readonly width: number;
    readonly label: string;
    readonly hint: string;
    readonly onPreview: (id: HistoryColumnId, width: number) => void;
    readonly onCommit: (id: HistoryColumnId, width: number) => void;
    readonly onReset: (id: HistoryColumnId) => void;
  }>({ spec, width, label, hint, onPreview, onCommit, onReset });
  specRef.current = { spec, width, label, hint, onPreview, onCommit, onReset };
  const restRef = useRef<number | undefined>(undefined);
  const proxyRef = useRef<ResizeHandleSpec | null>(null);

  if (proxyRef.current === null) {
    const current = () => specRef.current;
    proxyRef.current = {
      axis: "x",
      direction: 1,
      bounds: (): ResizeBounds => ({ min: current().spec.min, max: current().spec.max }),
      measure: (): number => {
        restRef.current = current().width;
        return current().width;
      },
      value: (): number => current().width,
      preview: (value: number): void => {
        const props = current();
        props.onPreview(props.spec.id, value);
      },
      commit: (value: number): void => {
        const props = current();
        props.onCommit(props.spec.id, value);
        restRef.current = undefined;
      },
      restore: (rest: number | null): void => {
        const props = current();
        // A column is always pinned, so the gesture rest is a number; the null
        // arm only exists because the shared spec allows fluid panes.
        props.onPreview(props.spec.id, rest ?? props.width);
        restRef.current = undefined;
      },
      onReset: (): void => {
        const props = current();
        props.onReset(props.spec.id);
        restRef.current = undefined;
      },
      limit: 8,
      get label(): string {
        return current().label;
      },
      get valuemin(): number {
        return current().spec.min;
      },
      get valuemax(): number {
        return current().spec.max;
      },
    };
  }

  useEffect(() => {
    const handle = handleRef.current;
    const proxy = proxyRef.current;
    if (handle === null || proxy === null) return undefined;
    return attachResizeHandle(handle, proxy);
  }, []);

  return (
    <span
      ref={handleRef}
      className="gx-col-handle"
      title={hint}
      tabIndex={0}
      data-testid={`gx-col-handle-${spec.id}`}
    />
  );
}

/**
 * The header row above the list.
 *
 * It lives outside the scroll container so its handles stay reachable while the
 * list scrolls, which also means it spans the full width while the rows inside
 * give up the scrollbar gutter. `gutter` is that difference, measured by the
 * pane and applied as padding so the two grids line up to the pixel.
 */
function ColumnHeader({
  widths,
  gutter,
  t,
  onPreview,
  onCommit,
  onReset,
}: {
  readonly widths: HistoryColumnWidths;
  readonly gutter: number;
  readonly t: Translate;
  readonly onPreview: (id: HistoryColumnId, width: number) => void;
  readonly onCommit: (id: HistoryColumnId, width: number) => void;
  readonly onReset: (id: HistoryColumnId) => void;
}) {
  const specOf = (id: HistoryColumnId) => HISTORY_COLUMN_SPECS.find(spec => spec.id === id);
  return (
    <div
      className="gx-colhead"
      data-testid="git-history-colhead"
      style={{ paddingRight: gutter === 0 ? undefined : gutter }}
    >
      {COLUMN_LABELS.map(cell => {
        const spec = cell.id === "graph" || cell.id === "subject" ? undefined : specOf(cell.id);
        return (
          <span key={cell.id} className={`gx-colhead-cell gx-colhead-${cell.id}`}>
            {/* The label is its own box so the cell can stop clipping. The cell
                has to overflow visibly for the handle to straddle the column
                boundary, which means the cell can no longer be what truncates
                the text; this inner span does that instead. */}
            <span className="gx-colhead-label">{t(cell.key)}</span>
            {spec === undefined ? null : (
              <HistoryColumnHandle
                spec={spec}
                width={widths[spec.id]}
                label={`${t("history.col.resize")}: ${t(cell.key)}`}
                hint={t("history.col.resizeHint")}
                onPreview={onPreview}
                onCommit={onCommit}
                onReset={onReset}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

/**
 * Render the history list.
 * @param props - commits, graph layout, paging state, the search query and selection callbacks.
 * @returns the pane element.
 */
export function HistoryPane(props: HistoryPaneProps) {
  const { commits, graph, selectedHash, headHash, total, hasMore, loadingMore, loadError, searching, search, scope, t, onSelect, onLoadMore, onSearch, onCommitScope, onSelectUncommitted, onCommitMenu, onRefMenu, memory } = props;
  const scroller = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [height, setHeight] = useState(0);
  const pending = useRef(false);
  // The store is taken once per mount: a fresh identity on every render would
  // restart the drag callbacks and re-read localStorage mid-gesture.
  const [widthStorage] = useState<PaneWidthStorage | null>(() =>
    props.columnStorage === undefined ? columnWidthStorage() : props.columnStorage,
  );
  const [widths, setWidths] = useState<HistoryColumnWidths>(() => readHistoryColumnWidths(widthStorage));
  // The scrollbar gutter the rows give up and the header does not. jsdom lays
  // nothing out, so it measures 0 there and the header simply spans full width.
  const [gutter, setGutter] = useState(0);
  // One row height for the virtual window, the scroll math and the SVG graph; a
  // second source would drift the cursor off the row it highlights.
  const rowHeight = useRowHeight(HISTORY_ROW_HEIGHT);
  // The cursor is an index into `commits` and doubles as this pane's notion of
  // "which commit is under the keyboard". Moving it selects the commit, which is
  // what the detail pane follows; `selectedHash` can also change from a click or
  // a cross-panel jump, so the two are kept in sync in one direction only.
  const [cursor, setCursor] = useState<number | undefined>(undefined);
  // The row set the cursor indexes: the working tree first when it is dirty,
  // then the commits. Every keyboard move, reveal and fetch decision reads this
  // length, so the synthetic row cannot shift one of them by one.
  const workingTree = props.workingTree;
  const hasUncommitted = workingTree !== undefined && workingTree.fileCount > 0;
  const rowOffset = hasUncommitted ? 1 : 0;
  const rowCount = commits.length + rowOffset;
  // The selection as a row index, so a sentinel and a hash resolve the same way.
  const selectedIndex =
    selectedHash === undefined
      ? -1
      : selectedHash === UNCOMMITTED
        ? hasUncommitted
          ? 0
          : -1
        : commits.findIndex(commit => commit.hash === selectedHash) + (hasUncommitted ? 1 : 0);
  const cursorPath = cursor === undefined ? undefined : cursor < rowOffset ? UNCOMMITTED : commits[cursor - rowOffset]?.hash;
  const seenSelection = useRef<string | undefined>(undefined);
  /**
   * Move the cursor and record it in one step.
   *
   * The write is synchronous because a click may switch the conversation to the
   * file panel as part of the same gesture, and the unmount can beat a passive
   * effect; the record must already name the row the reader left on.
   */
  const rememberCursor = useCallback(
    (index: number | undefined): void => {
      if (memory !== undefined) {
        const path =
          index === undefined ? undefined : index < rowOffset ? UNCOMMITTED : commits[index - rowOffset]?.hash;
        if (path === undefined) delete memory.cursor;
        else memory.cursor = path;
      }
      setCursor(index);
    },
    [memory, commits, rowOffset],
  );

  // Restoring a returning mount: the remembered cursor is resolved against the
  // rows this mount actually loaded. A restored search lands its own page a beat
  // later, so the attempt keeps waiting instead of giving up on the first paint.
  const pendingCursor = useRef<string | undefined>(memory?.cursor);
  const pendingScroll = useRef<number | undefined>(memory?.scrollTop);

  useEffect(() => {
    if (pendingCursor.current === undefined) return;
    // A key press before the remembered row loaded owns the cursor from then on.
    if (cursor !== undefined) {
      pendingCursor.current = undefined;
      return;
    }
    const index = resolveRowIndex(pendingCursor.current, commits, hasUncommitted, rowOffset);
    if (index === undefined) return;
    pendingCursor.current = undefined;
    rememberCursor(index);
  }, [commits, cursor, hasUncommitted, rowOffset]);

  useEffect(() => {
    const element = scroller.current;
    const offset = pendingScroll.current;
    if (element === null || offset === undefined) return;
    pendingScroll.current = undefined;
    // The browser clamps an offset past the end of this page; the state reads
    // back what actually landed, not what was remembered.
    element.scrollTop = offset;
    setScrollTop(element.scrollTop);
  }, []);

  useEffect(() => {
    const element = scroller.current;
    if (element === null) return;
    const measure = (): void => {
      setHeight(element.clientHeight);
      // offsetWidth counts the scrollbar, clientWidth does not: the difference
      // is exactly what the rows lose and the header has to pad back.
      setGutter(Math.max(0, element.offsetWidth - element.clientWidth));
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [commits.length]);

  useEffect(() => {
    if (!loadingMore) pending.current = false;
  }, [loadingMore]);

  const maybeLoad = useCallback((): void => {
    if (!hasMore || loadingMore || pending.current) return;
    pending.current = true;
    onLoadMore();
  }, [hasMore, loadingMore, onLoadMore]);

  const handleScroll = (event: UIEvent<HTMLDivElement>): void => {
    const element = event.currentTarget;
    setScrollTop(element.scrollTop);
    if (memory !== undefined) memory.scrollTop = element.scrollTop;
    if (element.scrollTop + element.clientHeight >= element.scrollHeight - 160) maybeLoad();
  };

  // A new page or a new query replaces the list under the cursor. The hash is
  // the identity that survives that, so the cursor is re-resolved from it and
  // dropped when the commit is no longer loaded rather than pointing at whatever
  // row now happens to sit at the old index. The sentinel is an identity too:
  // it resolves to row 0 while the working tree is dirty and to nothing once it
  // is clean.
  useEffect(() => {
    const path = cursorPath;
    if (path === undefined) return;
    const index = path === UNCOMMITTED ? (hasUncommitted ? 0 : -1) : commits.findIndex(commit => commit.hash === path) + rowOffset;
    if (index !== cursor && index >= 0) rememberCursor(index);
    else if (index < 0) rememberCursor(undefined);
  }, [commits, cursor, cursorPath, hasUncommitted, rowOffset]);

  // A click or a cross-panel jump moves the selection without the keyboard, and
  // the cursor should continue from where the reader is looking. It only follows
  // once the cursor exists: `data-cursor` is the keyboard's place, and painting
  // it on entry would put a second highlight on screen while the changes pane
  // already owns the arrival claim. A selection the cursor itself caused cannot
  // bounce it back, because that is the same index.
  useEffect(() => {
    const moved = seenSelection.current !== selectedHash;
    seenSelection.current = selectedHash;
    if (!moved || cursor === undefined || selectedHash === undefined) return;
    if (selectedIndex >= 0 && selectedIndex !== cursor) rememberCursor(selectedIndex);
  }, [selectedHash, commits, cursor, selectedIndex]);

  // Minimum-movement reveal, computed from the same row height the virtual
  // window mounts with; a formula that disagreed would land the cursor a row off
  // from what the reader sees.
  useEffect(() => {
    if (cursor === undefined) return;
    const element = scroller.current;
    if (element === null) return;
    const next = revealRowIndex({
      scrollTop: element.scrollTop,
      viewport: element.clientHeight === 0 ? 480 : element.clientHeight,
      rowHeight,
      index: cursor,
      rowCount,
    });
    if (next === element.scrollTop) return;
    element.scrollTop = next;
    setScrollTop(next);
    if (memory !== undefined) memory.scrollTop = next;
  }, [cursor, rowCount, rowHeight, memory]);

  // Walking into the tail asks for the next page, so the cursor keeps going
  // instead of stopping at the last loaded row. The scroll path above does the
  // same for a pointer; both go through `maybeLoad`, which owns the guard. The
  // proximity rule counts commits, not rows: the synthetic row is not a commit
  // and must neither trigger a fetch early nor hold one back.
  useEffect(() => {
    if (cursor === undefined) return;
    const commitIndex = cursor - rowOffset;
    if (commitIndex < 0 || !nearTail(commitIndex, commits.length, CURSOR_FETCH_AHEAD)) return;
    maybeLoad();
  }, [cursor, commits.length, maybeLoad, rowOffset]);

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>): void => {
      // The context-menu gesture works from the list's keyboard cursor too: rows
      // take focus only through Tab, while the cursor is how this pane's reader
      // names a row. The target is the same either way.
      if (onCommitMenu !== undefined && commitMenuKey(event)) {
        const index = cursor ?? (selectedIndex >= 0 ? selectedIndex : undefined);
        if (index === undefined || index < rowOffset) return;
        const commit = commits[index - rowOffset];
        if (commit === undefined) return;
        const target = commitMenuTarget(commit);
        if (target === undefined) return;
        event.preventDefault();
        rememberCursor(index);
        const row = scroller.current?.querySelector<HTMLElement>(
          `[data-testid="git-history-row"][data-row-index="${String(index)}"]`,
        );
        const rect = row?.getBoundingClientRect();
        onCommitMenu(target, { x: rect?.left ?? 0, y: rect?.bottom ?? 0 }, row ?? event.currentTarget);
        return;
      }
      const action = cursorActionOf({
        key: event.key,
        composing: event.nativeEvent.isComposing,
        alt: event.altKey,
        ctrl: event.ctrlKey,
        meta: event.metaKey,
        shift: event.shiftKey,
      });
      if (action === null) return;
      event.preventDefault();
      // With no cursor yet, the walk starts from the row the detail pane is
      // showing: the reader is looking at it, so "next" means the one below it.
      const seed = cursor ?? (selectedIndex >= 0 ? selectedIndex : undefined);
      const next = stepCursor(seed, action, rowCount, pageRowCount(height === 0 ? 480 : height, rowHeight));
      if (next === undefined) return;
      rememberCursor(next);
      // Moving the cursor is selecting: the detail pane is what the reader is
      // reading, and it must not need a second Enter to catch up.
      if (next === 0 && hasUncommitted) {
        onSelectUncommitted?.();
        return;
      }
      const commit = commits[next - rowOffset];
      if (commit !== undefined) onSelect(commit.hash);
    },
    [commits, cursor, hasUncommitted, height, onCommitMenu, onSelect, onSelectUncommitted, rowCount, rowHeight, rowOffset, selectedIndex],
  );

  // The virtual window is computed over the row set, not the commit array: the
  // synthetic row occupies a real slot, and a window derived from the commits
  // alone would mount one row too few at the bottom.
  const slice = computeWindow(
    Array.from({ length: rowCount }, (_, index) => index),
    {
      scrollTop,
      height: height === 0 ? 480 : height,
      rowHeight,
    },
  );
  const laneCount = Math.max(1, graphLaneCount(graph));

  // The adapter previews into the grid state and writes the sparse store only
  // when a pointer gesture settles. Keyboard and reset actions use the same path.
  const previewColumn = useCallback((id: HistoryColumnId, width: number): void => {
    setWidths(current => ({ ...current, [id]: width }));
  }, []);

  const commitColumn = useCallback(
    (id: HistoryColumnId, width: number): void => {
      setWidths(saveHistoryColumnWidth(widthStorage, id, width));
    },
    [widthStorage],
  );

  const resetColumn = useCallback(
    (id: HistoryColumnId): void => {
      // Resetting one column keeps the others: writing the default through the
      // normal save path drops that column's entry from the sparse object and
      // removes the key once nothing differs. `resetHistoryColumnWidths` would
      // drop the whole key, which would reset all four columns from a handle
      // that only ever spoke for one.
      setWidths(saveHistoryColumnWidth(widthStorage, id, DEFAULT_HISTORY_COLUMN_WIDTHS[id]));
    },
    [widthStorage],
  );

  const columnVars = useMemo(
    () =>
      ({
        "--gx-col-graph": `${String(graphColumnWidth(laneCount))}px`,
        "--gx-col-time": `${String(widths.time)}px`,
        "--gx-col-author": `${String(widths.author)}px`,
        "--gx-col-hash": `${String(widths.hash)}px`,
        // The window positions rows by an integer, so the stylesheet sizes them
        // by the same integer. It sits on the pane instead of the scroller
        // because the column header lives outside the scroller and must share
        // the height; the sheet's ratio form stays as the no-JavaScript fallback.
        "--gx-row-h": `${String(rowHeight)}px`,
      }) as CSSProperties,
    [laneCount, rowHeight, widths],
  );
  // An empty list means two different things: the repository has no commit, or
  // the current query matched none. The query is what decides, not the in-flight
  // flag, because the flag is already false by the time the empty page lands.
  // A scoped list is a query even when the box carries no search text of its
  // own: `branch:develop` alone narrows the list to one branch's commits, and
  // the empty state must say "no match" rather than "no commits yet".
  const queried = search.trim() !== "" || scope?.ref !== undefined;
  const emptyLabel = queried ? t("history.noMatch") : (props.emptyTitle ?? t("history.empty"));
  const emptyDescription = queried ? undefined : props.emptyDescription;

  return (
    <section className="gx-pane" data-testid="git-history" style={columnVars}>
      <header className="gx-pane-head">
        <span>{t("history.title")}</span>
        <span className="gx-count">{`${String(commits.length)} / ${String(total)}`}</span>
        <span className="gx-spacer" />
        {/* The scope and the search share one bar because they are one
            question: which commits are on screen. Two separately-styled
            controls would read as two filters that could disagree. */}
        <div className="gx-filterbar">
          {scope === undefined ? null : (
            <ScopePicker current={scope.ref} refs={scope.refs} t={t} onPick={scope.onPick} />
          )}
          <input
            className="gx-filter"
            type="search"
            value={search}
            spellCheck={false}
            placeholder={t("history.search")}
            aria-label={t("history.search")}
            title={t("history.searchHint")}
            data-testid="gx-history-search"
            onChange={event => onSearch(event.currentTarget.value)}
            onKeyDown={event => {
              if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
              if (onCommitScope === undefined) return;
              event.preventDefault();
              onCommitScope();
            }}
          />
        </div>
      </header>
      {/* Three cases, not two. A repository with no commits yet can still have a
          working tree worth showing: a fresh `git init` with staged or untracked
          files has nothing to list but has the uncommitted row, and the empty
          state would swallow the one line that explains why the panel is not
          blank. A query is different: it asks about commits, and the working
          tree is not an answer to it, so no-match keeps the empty state. */}
      {commits.length === 0 && !(hasUncommitted && !queried) ? (
        <div className="gx-empty">
          <strong>{emptyLabel}</strong>
          {emptyDescription === undefined ? null : <span>{emptyDescription}</span>}
          {props.onRetry === undefined ? null : (
            <button type="button" className="gx-btn" onClick={props.onRetry}>
              {props.retryLabel ?? t("action.retry")}
            </button>
          )}
        </div>
      ) : (
        <>
          {/* The header stays outside the scroller so its handles remain
              clickable while the list scrolls under them. */}
          <ColumnHeader
            widths={widths}
            gutter={gutter}
            t={t}
            onPreview={previewColumn}
            onCommit={commitColumn}
            onReset={resetColumn}
          />
          <div
            className="gx-scroll"
            ref={scroller}
            tabIndex={0}
            data-testid="git-history-scroll"
            // The cursor moves on the bare page key only, so the claim on the
            // global page-key routing is "bare": the Shift chord (the session
            // list) and Ctrl/Meta page strokes stay with the global layer
            // instead of dying in a keymap that refuses them.
            data-page-keys="bare"
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
          >
          <div className="gx-vlist" style={{ height: rowCount * rowHeight }}>
            {slice.rows.map(rowIndex => {
              const top = rowIndex * rowHeight;
              if (rowIndex === 0 && hasUncommitted && workingTree !== undefined) {
                return (
                  <UncommittedRow
                    key="uncommitted"
                    summary={workingTree}
                    laneCount={laneCount}
                    rowHeight={rowHeight}
                    top={top}
                    selected={selectedHash === UNCOMMITTED}
                    cursor={cursor === 0}
                    t={t}
                    onSelect={() => {
                      rememberCursor(0);
                      onSelectUncommitted?.();
                    }}
                  />
                );
              }
              const index = rowIndex - rowOffset;
              const commit = commits[index];
              if (commit === undefined) return null;
              return (
                <CommitRow
                  key={commit.hash}
                  commit={commit}
                  rowIndex={rowIndex}
                  row={graph[index]}
                  laneCount={laneCount}
                  rowHeight={rowHeight}
                  top={top}
                  selected={commit.hash === selectedHash}
                  head={commit.hash === headHash}
                  cursor={rowIndex === cursor}
                  onSelect={hash => {
                    rememberCursor(rowIndex);
                    onSelect(hash);
                  }}
                  onOpenMenu={
                    onCommitMenu === undefined
                      ? undefined
                      : (x, y, trigger) => {
                          const target = commitMenuTarget(commit);
                          if (target === undefined) return;
                          rememberCursor(rowIndex);
                          onCommitMenu(target, { x, y }, trigger);
                        }
                  }
                  onOpenRefMenu={onRefMenu === undefined ? undefined : (target, x, y, trigger) => onRefMenu(target, { x, y }, trigger)}
                />
              );
            })}
          </div>
        </div>
        </>
      )}
      <footer className="gx-loadbar">
        <span>{`${t("history.loaded")} ${String(commits.length)}`}</span>
        {loadError === undefined ? null : <span className="gx-del">{loadError}</span>}
        {searching ? <span className="gx-search-status">{t("history.searching")}</span> : null}
        <span className="gx-spacer" />
        {hasMore ? (
          <button type="button" className="gx-linkbtn" disabled={loadingMore} onClick={maybeLoad}>
            {loadingMore ? t("history.loading") : t("history.loadMore")}
          </button>
        ) : (
          <span>{commits.length === 0 ? "" : t("history.noMore")}</span>
        )}
      </footer>
    </section>
  );
}
