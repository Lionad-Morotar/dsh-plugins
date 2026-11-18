/**
 * The tree's rendering layer.
 *
 * Rows are positioned absolutely inside one virtual list; only the slice the
 * viewport asks for is mounted, so a 5 000-file workspace costs the same DOM as
 * a 30-file one. The row vocabulary is deliberately small: an entry row (file
 * or directory) and a status row for loading, failure, emptiness and host-side
 * truncation.
 */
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

import type { ContextMenuAnchor } from "./context-menu.ts";
import type { Translate } from "./copy.ts";
import { EntryMark, FolderIcon } from "./entry-mark.tsx";
import { useRowHeight } from "./font-scale.ts";
import {
  adoptsOpenFile,
  computeTreeWindow,
  isAbsolutePath,
  firstChildIndex,
  formatSize,
  pageEntryIndex,
  pageRowCount,
  revealScrollTop,
  type TreeRow,
} from "./model.ts";
import { statusBadge, statusLabelKey, statusTone } from "./status.ts";
import { entriesInScope, liveTypeaheadQuery, typeaheadScopeKey, typeaheadStep } from "./typeahead.ts";

/**
 * Row height at the design font size; {@link useRowHeight} scales it to the
 * host's type scale. The virtual window, the CSS and the scroll math all read
 * that one value, because a row one pixel taller than its offset would clip the
 * text and drift the cursor a row away after a few screens.
 */
export const TREE_ROW_HEIGHT = 22;

/** The entry half of {@link TreeRow}. */
export type EntryRow = Extract<TreeRow, { type: "entry" }>;
/** The status half of {@link TreeRow}. */
export type StatusRow = Extract<TreeRow, { type: "status" }>;

/** The opened or closed folder glyph, drawn inline so the bundle stays icon-free. */
export { FolderIcon };

/** The disclosure chevron; the CSS rotates the wrapper when the directory opens. */
export function ChevronIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  );
}

/** The header's refresh glyph. */
export function RefreshIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 6.2A5.3 5.3 0 1 0 13.1 10" />
      <path d="M13 2.8v3.4H9.6" />
    </svg>
  );
}

/** The header's search glyph. */
export function SearchIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="7" cy="7" r="4.2" />
      <path d="m10.2 10.2 3.3 3.3" />
    </svg>
  );
}

/** The header's collapse-all glyph. */
export function CollapseIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6.2 8 2.5l4 3.7M4 9.8l4 3.7 4-3.7" />
    </svg>
  );
}


/**
 * One context-menu gesture.
 *
 * `row` is undefined for the tree's blank area: the reader right-clicked past
 * the last row, which is a different menu (nothing to act on yet), not a bug.
 * `trigger` is the element the menu was opened from, which is where the keyboard
 * goes back to when it closes: a right-click leaves focus on the body, and the
 * next Tab from there restarts at the top of the page.
 */
export type ContextMenuGesture = (
  row: EntryRow | undefined,
  anchor: ContextMenuAnchor,
  trigger: HTMLElement | undefined,
) => void;

/** Props for one entry row. */
export interface TreeRowViewProps {
  readonly row: EntryRow;
  readonly selected: boolean;
  /** Whether the keyboard cursor rests on this row, regardless of open tabs. */
  readonly cursor: boolean;
  readonly top: number;
  readonly t: Translate;
  readonly onToggle: (path: string) => void;
  readonly onSelect: (path: string) => void;
  /** Announced on every row activation so the tree cursor follows the mouse. */
  readonly onRowActivate: (path: string) => void;
  /** Right-click on this row; the browser's own menu is suppressed first. */
  readonly onContextMenu: (row: EntryRow, event: ReactMouseEvent<HTMLElement>) => void;
}

/**
 * Render one file or directory row.
 * @param props - the row, its selected state and the two tree gestures.
 * @returns the row element.
 */
export function TreeRowView({
  row,
  selected,
  cursor,
  top,
  t,
  onToggle,
  onSelect,
  onRowActivate,
  onContextMenu,
}: TreeRowViewProps) {
  const directory = row.kind === "directory";
  const style: CSSProperties = { top, paddingLeft: 8 + row.depth * 12 };
  return (
    <button
      type="button"
      className="fx-row"
      role="treeitem"
      aria-level={row.depth + 1}
      aria-selected={selected}
      {...(directory ? { "aria-expanded": row.expanded } : {})}
      data-kind={row.kind}
      data-selected={selected ? "true" : "false"}
      data-cursor={cursor ? "true" : "false"}
      data-expanded={directory ? (row.expanded ? "true" : "false") : undefined}
      data-status={row.status}
      data-path={row.path}
      data-testid="fx-row"
      {...(row.ignored === true ? { "data-ignored": "true" } : {})}
      title={row.ignored === true ? `${row.path} · ${t("status.ignored")}` : row.path}
      style={style}
      onClick={() => {
        onRowActivate(row.path);
        if (directory) onToggle(row.path);
        else onSelect(row.path);
      }}
      onContextMenu={event => {
        // The browser's menu would cover the panel and offer actions that do not
        // know which file this is.
        event.preventDefault();
        event.stopPropagation();
        onContextMenu(row, event);
      }}
    >
      <span
        className="fx-chevron"
        data-open={directory && row.expanded ? "true" : "false"}
        data-visible={directory ? "true" : "false"}
        aria-hidden="true"
      >
        <ChevronIcon />
      </span>
      <EntryMark name={row.name} kind={row.kind} open={directory && row.expanded} />
      <span className="fx-name">{row.name}</span>
      {row.directory === undefined || row.directory === "" ? null : (
        <span className="fx-row-dir" data-testid="fx-row-dir">
          {row.directory}
        </span>
      )}
      {row.tag === undefined ? null : (
        <span
          className="fx-tag"
          data-tag={row.tag}
          data-testid="fx-tag"
          title={t(`tag.${row.tag}`)}
          aria-label={t(`tag.${row.tag}`)}
        >
          {row.tag === "submodule" ? "SUB" : "PKG"}
        </span>
      )}
      {row.status === undefined ? null : (
        <span
          className="fx-status-badge fx-tone"
          data-tone={statusTone(row.status)}
          data-testid="fx-file-status"
          title={t(statusLabelKey(row.status))}
          aria-label={t(statusLabelKey(row.status))}
        >
          {statusBadge(row.status)}
        </span>
      )}
      {row.statusCount === undefined ? null : (
        <span
          className="fx-dir-status fx-tone"
          data-tone={row.statusTone ?? "neutral"}
          data-testid="fx-dir-status"
        >
          {t("status.directoryChanges").replace("{count}", String(row.statusCount))}
        </span>
      )}
      <span className="fx-row-fill" />
      {row.diff === undefined ? null : (
        <span className="fx-diff" data-testid="fx-diff" aria-hidden="true">
          {"binary" in row.diff ? (
            <span className="fx-diff-bin">{t("row.binary")}</span>
          ) : (
            <>
              <span className="fx-diff-add">{`+${String(row.diff.additions)}`}</span>
              <span className="fx-diff-del">{`-${String(row.diff.deletions)}`}</span>
            </>
          )}
        </span>
      )}
      {row.size === undefined ? null : <span className="fx-size">{formatSize(row.size)}</span>}
    </button>
  );
}

/** Props for one status row. */
export interface StatusRowViewProps {
  readonly row: StatusRow;
  readonly top: number;
  readonly t: Translate;
  readonly onRetry: (path: string) => void;
  /**
   * The consent gesture for an outside-workspace refusal, or undefined when
   * the view has no channel to carry it. The button exists only when both the
   * row's failure is that refusal and this gesture exists.
   */
  readonly onAuthorize?: (path: string) => void;
}

/**
 * Render a loading, failure, empty-directory or truncation row.
 *
 * An outside-workspace failure keeps its retry button — a refusal can be a
 * transient permission state — and gains the authorize button ahead of it:
 * the one action that can actually change the answer, labeled as the consent
 * it is, with the resolved target in its tooltip.
 * @param props - the status row, its top offset and the retry gesture.
 * @returns the row element.
 */
export function StatusRowView({ row, top, t, onRetry, onAuthorize }: StatusRowViewProps) {
  const message =
    row.state === "loading"
      ? t("state.loadingDirectory")
      : row.state === "empty"
        ? row.label ?? t("state.emptyDirectory")
        : row.state === "failed"
          ? row.message ?? t("state.failedDirectory")
          : row.label ?? t("state.truncated");
  const authorize = row.state === "failed" && row.authorize === true && onAuthorize !== undefined;
  return (
    <div
      className="fx-status"
      data-state={row.state}
      data-testid="fx-status"
      role="note"
      style={{ top, paddingLeft: 8 + row.depth * 12 + 22 }}
    >
      {row.state === "loading" ? <span className="fx-spinner" aria-hidden="true" /> : null}
      <span className="fx-status-text" title={message}>
        {authorize ? t("state.failedExternal") : message}
      </span>
      {row.state === "truncated" ? <span className="fx-status-note" aria-hidden="true">↧</span> : null}
      {authorize ? (
        <button
          type="button"
          className="fx-linkbtn"
          data-testid="fx-authorize"
          title={
            row.target === undefined
              ? t("action.authorize.title")
              : `${t("action.authorize.title")}\n${row.target}`
          }
          onClick={() => onAuthorize?.(row.path)}
        >
          {t("action.authorize")}
        </button>
      ) : null}
      {row.state === "failed" ? (
        <button type="button" className="fx-linkbtn" onClick={() => onRetry(row.path)}>
          {t("action.retry")}
        </button>
      ) : null}
    </div>
  );
}

/** The arrival gesture the view hands down once, on entry into the view. */
export interface TreeEntryFocus {
  /** Row to highlight before the reader touches anything; undefined means none. */
  readonly path: string | undefined;
}

/**
 * Give the keyboard to the tree.
 *
 * DOM focus stays on the scroll container, which is where the key handler lives
 * and where the next arrow press would put it anyway; the arrival row is shown
 * by the cursor highlight instead of a second focus ring. Focus already inside
 * the tree is left alone, so a click that landed first wins.
 * @param scroller - the scroll container, or null before the first render.
 */
export function focusTreeEntry(scroller: HTMLElement | null): void {
  if (scroller === null) return;
  const doc = scroller.ownerDocument;
  if (doc.activeElement !== null && scroller.contains(doc.activeElement)) return;
  scroller.focus({ preventScroll: true });
}

/**
 * A cursor move asked for from outside the tree's own key handler.
 *
 * The search bar sits outside the scroll container, so its gesture cannot reach
 * the handler that owns the cursor. This is the channel back in: a nonce makes
 * the request idempotent across renders, and `focus` says whether the tree may
 * take the keyboard — a result cursor moved while the reader is still typing
 * must leave the caret in the field.
 */
export interface TreeCursorRequest {
  readonly nonce: number;
  /** Land on this row's path when present; otherwise step from the cursor. */
  readonly path?: string;
  /** `1` steps down, `-1` steps up; only read when {@link path} is absent. */
  readonly delta?: number;
  /** Whether the scroll container takes DOM focus; false leaves it alone. */
  readonly focus?: boolean;
}

/** Props for the virtualized tree body. */
export interface TreeBodyProps {
  readonly rows: readonly TreeRow[];
  readonly selectedPath: string | undefined;
  readonly entryFocus: TreeEntryFocus | undefined;
  readonly t: Translate;
  readonly onToggle: (path: string) => void;
  readonly onSelect: (path: string) => void;
  readonly onRetry: (path: string) => void;
  /** The consent gesture behind the failed row's authorize button, when the channel exists. */
  readonly onAuthorize?: (path: string) => void;
  readonly onEntryFocusSettled: (() => void) | undefined;
  /** Right-click on a row or on the blank area below the rows. */
  readonly onContextMenu: ContextMenuGesture;
  /** Moves the cursor from outside the key handler; absent leaves it driven locally. */
  readonly cursorRequest?: TreeCursorRequest;
  /** Reports the row the cursor rests on, so an outside field can activate it. */
  readonly onCursorMove?: (path: string | undefined) => void;
  /** The row to put the cursor on once it exists, for a returning mount. */
  readonly initialCursorPath?: string;
  /** The scroll offset to restore before the cursor's reveal runs. */
  readonly initialScrollTop?: number;
  /** Reports scroll changes, so a returning mount can restore the offset. */
  readonly onScrollTopChange?: (top: number) => void;
}

/**
 * Render the viewport-windowed tree.
 * @param props - flattened rows, selection and the tree gestures.
 * @returns the scroll container and the mounted slice.
 */
export function TreeBody({
  rows,
  selectedPath,
  entryFocus,
  t,
  onToggle,
  onSelect,
  onRetry,
  onAuthorize,
  onEntryFocusSettled,
  onContextMenu,
  cursorRequest,
  onCursorMove,
  initialCursorPath,
  initialScrollTop,
  onScrollTopChange,
}: TreeBodyProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [height, setHeight] = useState(0);
  // The host's type scale can change while the panel is mounted, and the
  // virtual window, the CSS and the scroll arithmetic must all read one height.
  const rowHeight = useRowHeight(TREE_ROW_HEIGHT);
  // The keyboard cursor is an index into `rows` and only ever rests on entry
  // rows; status placeholders (loading, failed, truncated) are skipped.
  const [cursor, setCursor] = useState<number | undefined>(undefined);
  // The view clears `entryFocus` once it is served; the guard keeps a listing
  // refresh landing in the same tick from serving the same arrival twice.
  const servedEntry = useRef<TreeEntryFocus | undefined>(undefined);
  // The prefix the reader is spelling. It lives in a ref because the window is
  // measured against the clock, not against a render, and a miss must not move it.
  const typed = useRef({ query: "", at: 0 });
  // A directory the right arrow just opened. Its listing arrives a render
  // later, and the cursor should land on the first child then rather than stay
  // on the directory the reader already left.
  const pendingDrill = useRef<string | undefined>(undefined);
  // The panel path the adoption effect last saw. A rebuilt row list (a folder
  // collapsing, a listing landing) must not be mistaken for the reader opening
  // a file: only a path that actually changed earns the cursor back.
  const seenSelection = useRef<string | undefined>(undefined);
  // The row the cursor names. The effect below reads it without subscribing,
  // so deciding whether to follow the open file never feeds back into itself.
  const cursorRef = useRef(cursor);
  cursorRef.current = cursor;
  const entryIndexes = useMemo(
    () => rows.flatMap((row, index) => (row.type === "entry" ? [index] : [])),
    [rows],
  );
  // The returning mount's place. Both refs are spent once, and only after the
  // list can carry a row: before the root listing lands, an empty list is
  // "nothing read yet", not "the row is gone".
  const initialCursor = useRef(initialCursorPath);
  const restoredScroll = useRef(initialScrollTop === undefined);
  const scrollReporter = useRef(onScrollTopChange);
  scrollReporter.current = onScrollTopChange;

  // Scroll first, then cursor: the cursor's reveal reads the element's offset,
  // and restoring the offset afterwards would undo the reveal or scroll away
  // from the row it just made visible.
  useEffect(() => {
    if (restoredScroll.current) return;
    const element = scroller.current;
    if (element === null || rows.length === 0) return;
    restoredScroll.current = true;
    if (initialScrollTop === undefined) return;
    element.scrollTop = initialScrollTop;
    setScrollTop(element.scrollTop);
    scrollReporter.current?.(element.scrollTop);
  }, [rows, initialScrollTop]);

  useEffect(() => {
    if (entryFocus !== undefined) {
      // An explicit arrival outranks a remembered place.
      initialCursor.current = undefined;
      return;
    }
    const path = initialCursor.current;
    if (path === undefined) return;
    const index = rows.findIndex(row => row.type === "entry" && row.path === path);
    if (index < 0) return;
    initialCursor.current = undefined;
    setCursor(index);
  }, [rows, entryFocus]);

  // A click or an outside jump keeps the cursor honest so the very first arrow
  // key press continues from where the user is looking. A rebuilt row list is
  // not such a jump: left arrow collapses a folder while the panel still shows
  // the file opened on arrival, and copying that file back would undo the key.
  // A drill in progress is the same exception from the other direction.
  useEffect(() => {
    const selectionMoved = seenSelection.current !== selectedPath;
    seenSelection.current = selectedPath;
    if (pendingDrill.current !== undefined || selectedPath === undefined) return;
    // An absolute path is a file outside the workspace: no row can ever name
    // it, so keeping the cursor on whatever row it last rested on would claim
    // the open file is that other one.
    if (isAbsolutePath(selectedPath)) {
      setCursor(undefined);
      return;
    }
    const resting = cursorRef.current === undefined ? undefined : rows[cursorRef.current];
    if (!adoptsOpenFile({
      cursorPath: resting?.type === "entry" ? resting.path : undefined,
      selectionMoved,
    })) return;
    const index = rows.findIndex(row => row.type === "entry" && row.path === selectedPath);
    if (index >= 0) setCursor(index);
  }, [selectedPath, rows]);

  // Finish a drill once the opened directory's first child is actually a row.
  // The listing is async, so the key handler can only record the intent; this
  // is where the cursor moves, and where a failed or empty listing gives up.
  useEffect(() => {
    const path = pendingDrill.current;
    if (path === undefined) return;
    const parent = rows.findIndex(row => row.type === "entry" && row.path === path);
    const row = rows[parent];
    if (row?.type !== "entry" || row.kind !== "directory" || !row.expanded) {
      pendingDrill.current = undefined;
      return;
    }
    const child = firstChildIndex(rows, path);
    if (child === undefined) return;
    pendingDrill.current = undefined;
    setCursor(child);
  }, [rows]);

  // Discard a cursor that pointed into a row the outside world removed (a
  // directory collapse from a cross-panel jump, a refreshed listing).
  useEffect(() => {
    if (cursor !== undefined && rows[cursor]?.type !== "entry") setCursor(undefined);
  }, [rows, cursor]);

  // Keep the cursor visible with minimum scrolling, unlike the centered reveal
  // a cross-panel jump performs.
  useEffect(() => {
    const element = scroller.current;
    if (cursor === undefined || element === null) return;
    const next = revealScrollTop({
      scrollTop: element.scrollTop,
      viewport: element.clientHeight,
      rowHeight,
      index: cursor,
    });
    if (next !== element.scrollTop) element.scrollTop = next;
  }, [cursor, rowHeight]);

  const moveCursor = useCallback(
    (index: number, focus = true): void => {
      setCursor(index);
      if (focus) scroller.current?.focus({ preventScroll: true });
    },
    [],
  );

  // A cursor moved from outside (the search bar owns the keys while it is open)
  // lands through the same state the arrow keys write, so the follow effect and
  // the row highlight are unchanged. The nonce is what keeps a re-render from
  // replaying a request the reader already saw served.
  const servedCursor = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (cursorRequest === undefined || servedCursor.current === cursorRequest.nonce) return;
    const last = entryIndexes.at(-1);
    if (cursorRequest.path !== undefined) {
      const index = rows.findIndex(row => row.type === "entry" && row.path === cursorRequest.path);
      servedCursor.current = cursorRequest.nonce;
      if (index >= 0) moveCursor(index, cursorRequest.focus);
      return;
    }
    if (cursorRequest.delta === undefined) {
      servedCursor.current = cursorRequest.nonce;
      return;
    }
    servedCursor.current = cursorRequest.nonce;
    if (cursor === undefined) {
      const landing = cursorRequest.delta > 0 ? entryIndexes[0] : last;
      if (landing !== undefined) moveCursor(landing, cursorRequest.focus);
      return;
    }
    const ordered =
      cursorRequest.delta > 0
        ? entryIndexes.find(index => index > cursor)
        : [...entryIndexes].reverse().find(index => index < cursor);
    if (ordered !== undefined) moveCursor(ordered, cursorRequest.focus);
  }, [cursorRequest, cursor, entryIndexes, moveCursor, rows]);

  // The row the cursor names, spelled out for a field that has no index space of
  // its own.
  useEffect(() => {
    if (onCursorMove === undefined) return;
    const row = cursor === undefined ? undefined : rows[cursor];
    onCursorMove(row?.type === "entry" ? row.path : undefined);
  }, [cursor, rows, onCursorMove]);

  const handleRowActivate = useCallback((path: string): void => {
    const index = rows.findIndex(row => row.type === "entry" && row.path === path);
    if (index >= 0) setCursor(index);
  }, [rows]);

  /**
   * Open the context menu for one row, from the pointer or from the keyboard.
   *
   * The row is selected first so the menu and the tree agree on which entry the
   * actions address, and so closing the menu leaves the reader where the menu
   * was about.
   * @param row - the row the gesture landed on.
   * @param anchor - where the menu should open, in viewport coordinates.
   */
  const openRowMenu = useCallback(
    (row: EntryRow, anchor: ContextMenuAnchor, trigger: HTMLElement | undefined): void => {
      handleRowActivate(row.path);
      onContextMenu(row, anchor, trigger);
    },
    [handleRowActivate, onContextMenu],
  );

  /**
   * Open the menu for the tree's blank area.
   *
   * A right-click below the last row lands on the scroll container rather than
   * on a row, and a right-click on a row stops its own event, so this only ever
   * sees the empty part of the pane.
   * @param event - the pointer event on the scroll container.
   */
  const handleBlankContextMenu = useCallback(
    (event: ReactMouseEvent<HTMLDivElement>): void => {
      event.preventDefault();
      onContextMenu(undefined, { x: event.clientX, y: event.clientY }, event.currentTarget);
    },
    [onContextMenu],
  );

  const handleTreeKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>): void => {
      // The host's modifier families are refused as before. Shift is refused
      // on the page keys only: there it names the session list (the global
      // layer's chord), while elsewhere it stays the reader's — capitals in
      // typeahead, the Shift+F10 menu.
      if (event.nativeEvent.isComposing || event.altKey || event.metaKey || event.ctrlKey) return;
      if ((event.key === "PageUp" || event.key === "PageDown") && event.shiftKey) return;
      const last = entryIndexes.at(-1);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (cursor === undefined) {
          if (entryIndexes[0] !== undefined) moveCursor(entryIndexes[0]);
          return;
        }
        const next = entryIndexes.find(index => index > cursor);
        if (next !== undefined) moveCursor(next);
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        if (cursor === undefined) {
          if (last !== undefined) moveCursor(last);
          return;
        }
        const previous = [...entryIndexes].reverse().find(index => index < cursor);
        if (previous !== undefined) moveCursor(previous);
        return;
      }
      if (event.key === "PageDown" || event.key === "PageUp") {
        // Half a viewport of rows, the same reading step the transcript and the
        // editor use. The cursor leads; the keep-visible effect scrolls after
        // it with the least movement.
        event.preventDefault();
        const viewport = scroller.current?.clientHeight || height || 480;
        const target = pageEntryIndex(
          entryIndexes,
          cursor,
          event.key === "PageUp" ? -1 : 1,
          pageRowCount(viewport, rowHeight),
        );
        if (target !== undefined) moveCursor(target);
        return;
      }
      if (cursor === undefined) return;
      const row = rows[cursor];
      if (row === undefined || row.type !== "entry") return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        if (row.kind === "directory" && !row.expanded) {
          // The children do not exist until the listing lands, so the cursor
          // moves in the effect above rather than here.
          pendingDrill.current = row.path;
          onToggle(row.path);
        } else {
          const next = entryIndexes.find(index => index > cursor);
          if (next !== undefined && rows[next]?.depth === row.depth + 1) moveCursor(next);
        }
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        if (row.kind === "directory" && row.expanded) onToggle(row.path);
        else {
          const parent = [...entryIndexes]
            .reverse()
            .find(index => index < cursor && rows[index]?.type === "entry" && rows[index].depth < row.depth);
          if (parent !== undefined) moveCursor(parent);
        }
        return;
      }
      if (event.key === "Enter" && row.kind !== "directory") {
        event.preventDefault();
        onSelect(row.path);
        return;
      }
      // The ContextMenu key and Shift+F10 are the keyboard's right-click. The
      // menu opens at the row's own box rather than at a pointer that is not
      // there, which is where a keyboard reader expects it. The box is computed
      // from the virtual list's own geometry, so no DOM lookup is needed and a
      // path with quotes or brackets cannot break a selector.
      if (event.key === "ContextMenu" || (event.key === "F10" && event.shiftKey)) {
        event.preventDefault();
        const box = scroller.current?.getBoundingClientRect();
        const top = box === undefined ? 0 : box.top + cursor * rowHeight - (scroller.current?.scrollTop ?? 0);
        openRowMenu(row, { x: box?.left ?? 0, y: top + rowHeight }, scroller.current ?? undefined);
        return;
      }
      if (event.key === "Home") {
        event.preventDefault();
        if (entryIndexes[0] !== undefined) moveCursor(entryIndexes[0]);
        return;
      }
      if (event.key === "End") {
        event.preventDefault();
        if (last !== undefined) moveCursor(last);
        return;
      }
      // A printable character jumps within the cursor's level: a directory's
      // children, or a file's siblings. The prefix accumulates across quick
      // keystrokes, so `docs` is one name rather than four separate jumps.
      const now = Date.now();
      const scope = typeaheadScopeKey(rows, cursor);
      const indexes = entriesInScope(rows, scope);
      const names = indexes.map(index => {
        const candidate = rows[index];
        return candidate?.type === "entry" ? candidate.name : "";
      });
      const step = typeaheadStep({
        query: liveTypeaheadQuery(typed.current.query, typed.current.at, now),
        key: event.key,
        composing: false,
        alt: false,
        meta: false,
        ctrl: false,
        repeat: event.nativeEvent.repeat,
        names,
        active: cursor === undefined ? -1 : indexes.indexOf(cursor),
      });
      if (step.kind === "clear") {
        typed.current = { query: "", at: 0 };
        return;
      }
      if (step.kind !== "jump") return;
      const target = indexes[step.index];
      if (target === undefined) return;
      const landed = rows[target];
      if (landed?.type !== "entry") return;
      typed.current = { query: step.query, at: now };
      event.preventDefault();
      moveCursor(target);
      // A directory only moves the cursor: opening it is what the next
      // keystroke searches, and a preview has no directory to show. A file is
      // the preview, which is the whole point of the jump.
      if (landed.kind !== "directory") onSelect(landed.path);
    },
    [cursor, entryIndexes, height, moveCursor, onToggle, onSelect, openRowMenu, rowHeight, rows],
  );

  useEffect(() => {
    const element = scroller.current;
    if (element === null) return;
    const measure = (): void => setHeight(element.clientHeight);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // A jump from the Git panel selects a row that may sit outside the current
  // window; centering it once keeps the reveal gesture honest.
  useEffect(() => {
    if (selectedPath === undefined) return;
    const element = scroller.current;
    if (element === null) return;
    const index = rows.findIndex(row => row.type === "entry" && row.path === selectedPath);
    if (index < 0) return;
    const top = index * rowHeight;
    if (top < element.scrollTop || top + rowHeight > element.scrollTop + element.clientHeight) {
      element.scrollTop = Math.max(0, top - element.clientHeight / 2);
    }
  }, [selectedPath, rows, rowHeight]);

  // Arrival: the view hands down where the keyboard should start on entry.
  // The highlight is the cursor, not a second focus ring, so an arrow key
  // continues from the row the reader sees.
  useEffect(() => {
    if (entryFocus === undefined || servedEntry.current === entryFocus) return;
    const element = scroller.current;
    if (element === null) return;
    const index =
      entryFocus.path === undefined
        ? -1
        : rows.findIndex(row => row.type === "entry" && row.path === entryFocus.path);
    // A target the current rows cannot carry yet (a level still listing) keeps
    // the claim unspent rather than burning it on a row that does not exist.
    if (entryFocus.path !== undefined && index < 0) return;
    servedEntry.current = entryFocus;
    if (index >= 0) {
      const next = revealScrollTop({
        scrollTop: element.scrollTop,
        viewport: element.clientHeight === 0 ? 480 : element.clientHeight,
        rowHeight,
        index,
      });
      // The scroll state, not the DOM property, drives the window this render
      // is about to mount; both are written so the row exists before it is
      // highlighted.
      if (next !== element.scrollTop) {
        element.scrollTop = next;
        setScrollTop(next);
      }
      setCursor(index);
    }
    focusTreeEntry(element);
    onEntryFocusSettled?.();
  }, [entryFocus, rows, onEntryFocusSettled, rowHeight]);

  const handleScroll = (event: UIEvent<HTMLDivElement>): void => {
    const top = event.currentTarget.scrollTop;
    setScrollTop(top);
    scrollReporter.current?.(top);
  };

  const window = computeTreeWindow(rows, {
    scrollTop,
    height: height === 0 ? 480 : height,
    rowHeight,
  });
  // The window positions rows by an integer, so the stylesheet has to size them
  // by that same integer; publishing it above every row leaves the sheet's
  // ratio form as the no-JavaScript fallback only.
  const geometryStyle = { "--fx-row-h": `${String(rowHeight)}px` } as CSSProperties;

  return (
    <div
      className="fx-scroll"
      ref={scroller}
      style={geometryStyle}
      onScroll={handleScroll}
      onKeyDown={handleTreeKeyDown}
      onContextMenu={handleBlankContextMenu}
      tabIndex={0}
      data-testid="fs-tree-scroll"
      // The cursor moves on the bare page key only, so the claim on the
      // global page-key routing is "bare": the Shift chord (the session
      // list) and Ctrl/Meta page strokes stay with the global layer.
      data-page-keys="bare"
      role="tree"
      aria-label={t("view.tree")}
    >
      <div className="fx-vlist" style={{ height: rows.length * rowHeight }}>
        {window.rows.map((row, offset) => {
          const top = (window.startIndex + offset) * rowHeight;
          return row.type === "entry" ? (
            <TreeRowView
              key={row.path}
              row={row}
              top={top}
              selected={row.path === selectedPath}
              cursor={cursor === window.startIndex + offset}
              t={t}
              onToggle={onToggle}
              onSelect={onSelect}
              onRowActivate={handleRowActivate}
              onContextMenu={(entry, event) =>
                openRowMenu(
                  entry,
                  { x: event.clientX, y: event.clientY },
                  event.currentTarget instanceof HTMLElement ? event.currentTarget : undefined,
                )
              }
            />
          ) : (
            <StatusRowView key={row.key} row={row} top={top} t={t} onRetry={onRetry} onAuthorize={onAuthorize} />
          );
        })}
      </div>
    </div>
  );
}
