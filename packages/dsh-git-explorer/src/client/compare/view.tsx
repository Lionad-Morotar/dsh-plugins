/**
 * The comparison surface: one x...y range as a two-pane reading.
 *
 * This module is the package's one lazy chunk. The Git panel mounts it only when
 * the reader switches to compare mode, so a reader who never does fetches neither
 * the surface nor its stylesheet, and the panel's own startup bundle carries no
 * diff renderer.
 *
 * The header answers "what am I comparing" (two pickers, a swap, a refresh) and
 * "how big is it" (ahead, behind, files, lines). Below it the left pane is one
 * list with two tabs, because a range is read two ways: by commit, to follow the
 * story, and by file, to review the result. The right pane is whatever the
 * selected row is about: a file's diff, or the changed files of a commit and
 * the diff of the one the reader picked.
 *
 * The view owns only the reading state: which refs are selected, which tab is
 * showing, which row is selected, and the last answer for each. Every decision
 * about what a row or a diff line says is in `model.ts`, so the awkward cases are
 * tested without a DOM.
 *
 * Three behaviours are worth naming here because they look like details and are
 * not:
 *
 * - Request counters, not booleans. Swapping and refreshing in quick succession
 *   produces answers that can arrive in either order; only the newest may be
 *   shown. The comparison and the detail have separate counters because they are
 *   separate questions.
 * - A pair change clears the selection and the detail. The panel was about a file
 *   in the previous range, and the new range may not contain it at all.
 * - Roving tabindex. The list is one tab stop, not one per row: a reader tabbing
 *   past the panel should not walk four hundred commits.
 *
 * The root carries `data-conversation-composer-overlay`, the attribute the host
 * keys on to give the conversation view a definite height and to float the
 * composer over it. Without it the panel collapses to its content height.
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

import { pageRowCount } from "../cursor.ts";
import { fileMenuKey, type FileMenuAnchor } from "../file-menu.ts";
import { ensureStyles } from "./styles.ts";
import type { CompareRuntime } from "./runtime.ts";
import type { CompareTab, CompareViewMemory } from "./view-memory.ts";
import { VIEW_ID } from "../../shared.ts";
import {
  LEFT_COLUMN_MAX_WIDTH,
  LEFT_COLUMN_MIN_WIDTH,
  readLeftColumnWidth,
  resetLeftColumnWidth,
  saveLeftColumnWidth,
  type PaneWidthStorage,
} from "../pane-width.ts";
import { attachResizeHandle, type ResizeBounds, type ResizeHandleSpec } from "dsh-resize/index.ts";
import { readSidebarCollapsed, writeSidebarCollapsed, type SidebarCollapseStorage } from "dsh-workbench-core/sidebar-collapse.ts";
import {
  churnOf,
  churnText,
  defaultPair,
  diffLines,
  diffTitle,
  fill,
  formatBytes,
  refOptions,
  sortCommits,
  sortFiles,
  splitPath,
  statusMark,
  summaryReading,
  type Churn,
} from "./model.ts";
import type {
  CommitEntry,
  CompareSnapshot,
  CompareChangedFile,
  CompareErrorCode,
  CompareFileDiff,
  CompareFileStatus,
  RefListing,
} from "../../host/compare/types.ts";

/**
 * The sidebar-collapse key this surface owns.
 *
 * The panel's own view id, on purpose: compare mode is the same panel showing a
 * second list, so folding the left column in one mode must fold it in the other.
 * Two keys would make the reader's choice depend on which mode they last used.
 */
const COLLAPSE_VIEW_ID = VIEW_ID;

/**
 * The narrow-window breakpoint, kept in sync with the media query in the panel's
 * stylesheet (the comparison body stacks there) and with `PaneResizeHandle`'s own
 * check. A drag started while stacked would write a width no layout is using.
 */
const stackedLayout = (): boolean =>
  typeof window === "undefined" || window.matchMedia("(max-width: 720px)").matches;

/**
 * Everything the panel tells the surface about the mount it is serving.
 *
 * The surface takes its data, its copy and its per-session record as props rather
 * than reading them from a host context: it is mounted by the panel, from a chunk
 * the panel fetched, and every seam it needs has already been resolved one level
 * up.
 */
export interface CompareSurfaceProps {
  readonly sessionId: string;
  readonly runtime: CompareRuntime;
  readonly strings: CompareViewStrings;
  /** Per-session record; the surface reads and writes it in place. */
  readonly memory: CompareViewMemory;
  /**
   * The pair an external focus asked for.
   *
   * Spent once and then acknowledged: the panel keeps it only until the surface
   * says it has it, which is what lets a focus survive the chunk still loading.
   */
  readonly initialPair?: { readonly base: string; readonly head: string };
  readonly onFocusConsumed?: () => void;
  /** Show one commit in the panel's history mode. */
  readonly onOpenInGit: (hash: string) => void;
  /** Open one path in the file panel; absent when the host publishes no workbench. */
  readonly onOpenInFiles?: (path: string) => void;
  /**
   * Open the file row's context menu.
   *
   * The panel owns the menu, the clipboard and the composer. The surface only
   * reports which row the gesture named, so the file menu stays one
   * implementation across the workspace and comparison rows.
   */
  readonly onFileMenu?: (path: string, anchor: FileMenuAnchor, trigger: HTMLElement) => void;
  /** Leave compare mode. */
  readonly onExit: () => void;
}

/** Strings the view renders, bound through the locale seat by the entry. */
export interface CompareViewStrings {
  readonly title: string;
  readonly repoFallback: string;
  readonly baseLabel: string;
  readonly headLabel: string;
  readonly swap: string;
  readonly refresh: string;
  readonly tabCommits: string;
  readonly tabFiles: string;
  /** Sidebar collapse affordances; optional for hosts wired before them. */
  readonly collapseSidebar?: string;
  readonly expandSidebar?: string;
  /** The way back to history; optional for the same reason. */
  readonly exit?: string;
  /** The divider's accessible name; optional for the same reason. */
  readonly resizeHint?: string;
  readonly ahead: string;
  readonly behind: string;
  readonly filesCount: string;
  readonly commitsTruncated: string;
  readonly markBinary: string;
  readonly markUnknown: string;
  readonly statusAdded: string;
  readonly statusModified: string;
  readonly statusDeleted: string;
  readonly statusRenamed: string;
  readonly statusCopied: string;
  readonly statusTypeChanged: string;
  readonly statusUnknown: string;
  readonly loading: string;
  readonly empty: string;
  readonly emptyHint: string;
  readonly noDifference: string;
  readonly detailEmpty: string;
  readonly detailTruncated: string;
  readonly detailBinary: string;
  readonly detailUnknownSize: string;
  readonly commitHash: string;
  readonly commitAuthor: string;
  readonly commitDate: string;
  readonly commitSubject: string;
  readonly commitRefs: string;
  /** Heading over the changed-file list inside a commit. `{count}` is filled. */
  readonly commitFiles: string;
  /** Shown for a commit with no parent, where there is no old side to diff. */
  readonly commitRoot: string;
  /** Shown for a commit that has a parent but changed no files. */
  readonly commitEmpty: string;
  readonly openInFiles: string;
  readonly openInGit: string;
  readonly errorNotARepo: string;
  readonly errorInvalidRef: string;
  readonly errorNoMergeBase: string;
  readonly errorNoSession: string;
  readonly errorTooLarge: string;
  readonly errorUnreadable: string;
  readonly errorBadRequest: string;
  readonly errorUnknown: string;
}

/** What the panel hands the chunk when it builds a surface. */
export interface CompareSurfaceOptions {
  /**
   * Replace the stylesheet installer.
   *
   * The sheet belongs to this chunk, so the default is this module's own
   * `ensureStyles`; the hook exists so a test can mount the surface without
   * touching the document, and so a host that skins the panel itself can opt out.
   */
  readonly installStyles?: () => void;
}

/** Which list the left pane is showing. */
type Tab = CompareTab;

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

/** What the panel is showing right now. */
type Phase =
  | { readonly kind: "idle" }
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly listing: RefListing; readonly compare: CompareSnapshot }
  | { readonly kind: "error"; readonly code: CompareErrorCode };

/** What the commit detail is doing with the selected changed file. */
type CommitDiffState =
  | { readonly kind: "idle" }
  | { readonly kind: "loading"; readonly path: string }
  | { readonly kind: "ready"; readonly diff: CompareFileDiff }
  | { readonly kind: "error"; readonly code: CompareErrorCode }
  /** The commit has no parent, so there is no old side to diff against. */
  | { readonly kind: "root" }
  /** The commit has a parent but changed no files. */
  | { readonly kind: "empty" };

/** What the right pane is showing right now. */
type DetailPhase =
  | { readonly kind: "none" }
  | {
      readonly kind: "commit";
      readonly commit: CommitEntry;
      readonly files: readonly CompareChangedFile[];
      /** False while the change list is still being read. */
      readonly filesReady: boolean;
      readonly selectedPath?: string;
      readonly diff: CommitDiffState;
    }
  | { readonly kind: "loading"; readonly path: string }
  /** `file` is the row the reader picked: the diff carries no status or churn. */
  | { readonly kind: "file"; readonly diff: CompareFileDiff; readonly file?: CompareChangedFile }
  | { readonly kind: "error"; readonly code: CompareErrorCode };

/**
 * The status word for one row's accessible name.
 *
 * The letter in the badge is not enough on its own: a screen reader reads "M",
 * and a reader who does not know git's alphabet has nothing to go on.
 * @param status - the change status.
 * @param strings - the bound copy.
 * @returns the word for that status.
 */
function statusWord(status: CompareFileStatus, strings: CompareViewStrings): string {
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
    default:
      return strings.statusUnknown;
  }
}

/**
 * The sentence for one error code.
 *
 * A code this build does not know falls back to a generic sentence rather than
 * rendering nothing: a blank panel reads as "no changes", which is the one thing
 * an error must not look like.
 * @param code - the wire error code.
 * @param strings - the bound copy.
 * @returns the sentence to show.
 */
function errorText(code: CompareErrorCode, strings: CompareViewStrings): string {
  switch (code) {
    case "not-a-repo":
      return strings.errorNotARepo;
    case "invalid-ref":
      return strings.errorInvalidRef;
    case "no-merge-base":
      return strings.errorNoMergeBase;
    case "no-session":
      return strings.errorNoSession;
    case "too-large":
      return strings.errorTooLarge;
    case "unreadable":
      return strings.errorUnreadable;
    case "bad-request":
      return strings.errorBadRequest;
    default:
      return strings.errorUnknown;
  }
}

/**
 * The label that replaces a row's line counts, when there are none to show.
 * @param note - the churn note.
 * @param strings - the bound copy.
 * @returns the label, or null when the row prints numbers instead.
 */
function noteText(note: "binary" | "unknown" | null, strings: CompareViewStrings): string | null {
  if (note === "binary") return strings.markBinary;
  if (note === "unknown") return strings.markUnknown;
  return null;
}

/** What one commit row needs from the view. */
interface CommitRowProps {
  readonly commit: CommitEntry;
  readonly selected: boolean;
  readonly onSelect: (hash: string) => void;
  readonly onKey: (event: KeyboardEvent<HTMLElement>, hash: string) => void;
}

/**
 * One row of the commit list, at the history list's row height.
 * @param props - the commit, its selection and the handlers.
 * @returns the row.
 */
function CommitRow({ commit, selected, onSelect, onKey }: CommitRowProps): ReactElement {
  return (
    <div
      className="gx-compare-commit"
      data-testid="commit-row"
      data-hash={commit.hash}
      data-selected={selected ? "true" : "false"}
      role="option"
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      onClick={() => onSelect(commit.hash)}
      onKeyDown={event => onKey(event, commit.hash)}
    >
      <span className="gx-compare-hash" data-rm="commit-short">
        {commit.short}
      </span>
      <span className="gx-compare-subject" data-rm="commit-subject">
        {commit.subject}
      </span>
      <span className="gx-compare-meta" data-rm="commit-meta">
        {commit.author} · {commit.date}
      </span>
    </div>
  );
}

/**
 * The churn column, each half in its own state colour.
 *
 * The text is the model's: `churnText` owns the signs and the space between
 * them, and this only splits the one string it returns so the two halves can
 * carry `--gx-add` / `--gx-del`. Spelling the signs here would let the row and
 * the summary drift apart on a glyph that does not line up in a mono face.
 * @param props - the projection.
 * @returns the two halves, or nothing when the file has no line counts.
 */
function ChurnReading({ churn }: { readonly churn: Churn }): ReactElement {
  const halves = churnText(churn).split(" ");
  const added = churn.additions === null ? undefined : halves[0];
  const removed = churn.deletions === null ? undefined : halves[churn.additions === null ? 0 : 1];
  return (
    <>
      {added === undefined ? null : <span className="gx-add">{added}</span>}
      {added === undefined || removed === undefined ? null : " "}
      {removed === undefined ? null : <span className="gx-del">{removed}</span>}
    </>
  );
}

/** What one file row needs from the view. */
interface FileRowProps {
  readonly file: CompareChangedFile;
  readonly strings: CompareViewStrings;
  readonly selected: boolean;
  readonly onSelect: (path: string) => void;
  readonly onKey: (event: KeyboardEvent<HTMLElement>, path: string) => void;
  /** Absent when the host publishes no workbench to switch to. */
  readonly onOpenInFiles?: (path: string) => void;
  /** Open the row's context menu; absent when the panel draws none. */
  readonly onMenu?: (path: string, anchor: FileMenuAnchor, trigger: HTMLElement) => void;
}

/**
 * One row of the file list, in the changes pane's row anatomy: status badge,
 * two-part path, churn on the right.
 * @param props - the file, its strings, its selection and the handlers.
 * @returns the row.
 */
function FileRow({ file, strings, selected, onSelect, onKey, onOpenInFiles, onMenu }: FileRowProps): ReactElement {
  const parts = splitPath(file.path);
  const churn = churnOf(file);
  const note = noteText(churn.note, strings);
  const deleted = file.status === "deleted";
  // The old path has no column of its own, so it goes in the row's accessible
  // name: without it a reader cannot tell what a rename renamed.
  const label = file.oldPath === undefined ? undefined : `${file.oldPath} → ${file.path}`;
  return (
    <div
      className="gx-file gx-compare-file"
      data-testid="file-row"
      data-path={file.path}
      data-status={file.status}
      data-deleted={deleted ? "true" : undefined}
      data-selected={selected ? "true" : "false"}
      role="option"
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      title={label}
      aria-label={label}
      onClick={() => onSelect(file.path)}
      onContextMenu={event => {
        if (onMenu === undefined) return;
        event.preventDefault();
        event.stopPropagation();
        onMenu(file.path, { x: event.clientX, y: event.clientY }, event.currentTarget);
      }}
      onKeyDown={event => {
        // The list's keymap owns Enter, Space and the arrows; the menu gesture
        // is not part of it, so the row claims it before the list sees it.
        if (onMenu !== undefined && fileMenuKey(event)) {
          event.preventDefault();
          event.stopPropagation();
          const rect = event.currentTarget.getBoundingClientRect();
          onMenu(file.path, { x: rect.left, y: rect.bottom }, event.currentTarget);
          return;
        }
        onKey(event, file.path);
      }}
    >
      <span className="gx-badge" data-rm="mark" data-status={file.status} title={statusWord(file.status, strings)}>
        {statusMark(file.status)}
      </span>
      <span className="gx-file-name" data-rm="path">
        {parts.dir === "" ? null : <span className="gx-file-dir">{parts.dir}</span>}
        <span data-rm="path-name">{parts.name}</span>
      </span>
      <span className="gx-file-stats" data-rm="churn" data-note={churn.note ?? undefined}>
        {note ?? <ChurnReading churn={churn} />}
      </span>
      {onOpenInFiles === undefined ? null : (
        <button
          type="button"
          className="gx-btn gx-compare-open"
          data-rm="open-in-files"
          aria-label={strings.openInFiles}
          title={strings.openInFiles}
          onClick={event => {
            // The row click selects; this click is a different action and must
            // not also change the selection under the reader.
            event.stopPropagation();
            onOpenInFiles(file.path);
          }}
        >
          ↗
        </button>
      )}
    </div>
  );
}

/**
 * The comparison body's divider, wired to the panel's own width store.
 *
 * The panel's handle is module-private to `view.tsx`, and the chunk cannot
 * import that module without pulling the whole panel into the lazy half. What
 * the two share is the store and the gesture contract: the same
 * `git-explorer.leftColumnWidth` entry, the same bounds, and the same
 * `attachResizeHandle` spec shape, so a width dragged in either mode is the
 * width the other mode opens with.
 * @param props - the current width, the store, the copy and the width setter.
 * @returns the divider element.
 */
function CompareResizeHandle(props: {
  readonly width: number | null;
  readonly storage: PaneWidthStorage | null;
  readonly label: string;
  readonly onWidth: (width: number | null) => void;
}): ReactElement {
  const nodeRef = useRef<HTMLDivElement | null>(null);
  const specRef = useRef(props);
  specRef.current = props;
  const restRef = useRef<number | null | undefined>(undefined);
  const proxyRef = useRef<ResizeHandleSpec | null>(null);

  if (proxyRef.current === null) {
    const current = () => specRef.current;
    proxyRef.current = {
      axis: "x",
      direction: 1,
      bounds: (): ResizeBounds => ({ min: LEFT_COLUMN_MIN_WIDTH, max: LEFT_COLUMN_MAX_WIDTH }),
      measure: (): number => {
        restRef.current = current().width;
        const pane = nodeRef.current?.previousElementSibling;
        const measured = pane instanceof HTMLElement ? pane.getBoundingClientRect().width : 0;
        return measured === 0 ? (current().width ?? LEFT_COLUMN_MIN_WIDTH) : measured;
      },
      value: (): number | null => current().width,
      preview: value => current().onWidth(value),
      commit: value => {
        const spec = current();
        spec.onWidth(saveLeftColumnWidth(spec.storage, value));
        restRef.current = undefined;
      },
      restore: (rest: number | null) => {
        current().onWidth(rest);
        restRef.current = undefined;
      },
      onReset: () => {
        const spec = current();
        resetLeftColumnWidth(spec.storage);
        spec.onWidth(null);
        restRef.current = undefined;
      },
      disabled: stackedLayout,
      label: props.label,
      valuemin: LEFT_COLUMN_MIN_WIDTH,
      valuemax: LEFT_COLUMN_MAX_WIDTH,
    };
  }

  useEffect(() => {
    const node = nodeRef.current;
    const proxy = proxyRef.current;
    if (node === null || proxy === null) return undefined;
    return attachResizeHandle(node, proxy);
  }, []);

  return <div ref={nodeRef} className="gx-pane-handle" title={props.label} tabIndex={0} data-testid="compare-pane-handle" />;
}

/**
 * A state block in the panel's shape: a dashed box with one bold line.
 *
 * The panel's `StateBlock` is private to `view.tsx`, so the chunk reproduces its
 * markup and lets the panel's own `.gx-empty` rules style it. The comparison's
 * variants are the compact ones (a notice under a head, not a whole-pane
 * answer), which is what the `gx-compare-*` modifiers are for.
 * @param props - the line, the variant, and the attribute the tests select by.
 * @returns the block.
 */
function StateBlock(props: {
  readonly title: string;
  readonly description?: string;
  readonly attribute?: string;
  readonly compact?: boolean;
  readonly action?: { readonly label: string; readonly onAction: () => void };
}): ReactElement {
  const attribute = props.attribute === undefined ? {} : { "data-rm": props.attribute };
  return (
    <div
      className={props.compact === true ? "gx-empty gx-compare-notice" : "gx-empty gx-compare-state"}
      role="note"
      {...attribute}
    >
      <strong>{props.title}</strong>
      {props.description === undefined ? null : <span>{props.description}</span>}
      {props.action === undefined ? null : (
        <button type="button" className="gx-btn" onClick={props.action.onAction}>
          {props.action.label}
        </button>
      )}
    </div>
  );
}

/**
 * The right pane's head: what the pane is about, and the two ways out.
 *
 * A file's head is its path and churn; a commit's is its short hash and subject.
 * Both carry the status word, because the badge in the list is a letter and the
 * pane is where a reader looks for the word.
 * @param props - the phase, the copy and the two jump callbacks.
 * @returns the head, or null when the pane has nothing to head.
 */
function DetailHead({
  phase,
  strings,
  onOpenInFiles,
  onOpenInGit,
}: {
  readonly phase: DetailPhase;
  readonly strings: CompareViewStrings;
  readonly onOpenInFiles?: (path: string) => void;
  readonly onOpenInGit?: (hash: string) => void;
}): ReactElement | null {
  if (phase.kind === "file") {
    const entry = phase.file;
    const churn = entry === undefined ? undefined : churnOf(entry);
    const note = churn === undefined ? null : noteText(churn.note, strings);
    return (
      <div className="gx-detail-head">
        <span className="gx-compare-title" data-rm="detail-file-name">
          {diffTitle(phase.diff)}
        </span>
        {entry === undefined ? null : (
          <span className="gx-compare-status">{statusWord(entry.status, strings)}</span>
        )}
        {churn === undefined ? null : (
          <span className="gx-compare-total" data-rm="detail-churn">
            {note ?? <ChurnReading churn={churn} />}
          </span>
        )}
        {onOpenInFiles === undefined ? null : (
          <button
            type="button"
            className="gx-btn"
            data-rm="open-in-files"
            onClick={() => onOpenInFiles(diffTitle(phase.diff))}
          >
            {strings.openInFiles}
          </button>
        )}
      </div>
    );
  }
  if (phase.kind === "commit") {
    return (
      <div className="gx-detail-head">
        <span className="gx-compare-title" data-rm="detail-file-name">
          {phase.commit.short}
        </span>
        {onOpenInGit === undefined ? null : (
          <button type="button" className="gx-btn" data-rm="open-in-git" onClick={() => onOpenInGit(phase.commit.hash)}>
            {strings.openInGit}
          </button>
        )}
      </div>
    );
  }
  return null;
}

/**
 * The right pane: a file's diff, a commit's metadata, or a state.
 * @param props - the phase, the bound copy and the body ref.
 * @returns the pane.
 */
function DetailPane({
  phase,
  strings,
  bodyRef,
  onOpenInFiles,
  onOpenInGit,
  onSelectCommitFile,
}: {
  readonly phase: DetailPhase;
  readonly strings: CompareViewStrings;
  readonly bodyRef: { current: HTMLDivElement | null };
  /** Absent when the host publishes no workbench to switch to. */
  readonly onOpenInFiles?: (path: string) => void;
  readonly onOpenInGit?: (hash: string) => void;
  readonly onSelectCommitFile: (path: string) => void;
}): ReactElement {
  return (
    <div className="gx-detail gx-compare-detail" data-rm="detail">
      <DetailHead
        phase={phase}
        strings={strings}
        {...(onOpenInFiles === undefined ? {} : { onOpenInFiles })}
        {...(onOpenInGit === undefined ? {} : { onOpenInGit })}
      />
      <div className="gx-detail-body" data-rm="detail-body" ref={bodyRef}>
        {phase.kind === "none" ? (
          <StateBlock title={strings.detailEmpty} attribute="detail-empty" />
        ) : null}
        {phase.kind === "loading" ? (
          <p className="gx-compare-note" data-rm="detail-loading">
            {strings.loading}
          </p>
        ) : null}
        {phase.kind === "error" ? (
          <StateBlock title={errorText(phase.code, strings)} attribute="detail-error" compact />
        ) : null}
        {phase.kind === "commit" ? (
          <CommitDetail
            commit={phase.commit}
            files={phase.files}
            filesReady={phase.filesReady}
            diff={phase.diff}
            strings={strings}
            onSelectFile={onSelectCommitFile}
            {...(phase.selectedPath === undefined ? {} : { selectedPath: phase.selectedPath })}
            {...(onOpenInFiles === undefined ? {} : { onOpenInFiles })}
          />
        ) : null}
        {phase.kind === "file" ? <FileDetail diff={phase.diff} strings={strings} /> : null}
      </div>
    </div>
  );
}

/**
 * One commit's metadata, its changed files and the diff of the selected one.
 *
 * A commit in a range is usually read to see what it did, not only who wrote
 * it, so the metadata is a compact label/value block rather than the whole
 * pane. The file list reuses the range list's row anatomy; picking a file loads
 * its diff under the list.
 *
 * @param props - the commit, its files, the selected diff and the handlers.
 * @returns the detail.
 */
function CommitDetail({
  commit,
  files,
  filesReady,
  selectedPath,
  diff,
  strings,
  onSelectFile,
  onOpenInFiles,
}: {
  readonly commit: CommitEntry;
  readonly files: readonly CompareChangedFile[];
  readonly filesReady: boolean;
  readonly selectedPath?: string;
  readonly diff: CommitDiffState;
  readonly strings: CompareViewStrings;
  readonly onSelectFile: (path: string) => void;
  readonly onOpenInFiles?: (path: string) => void;
}): ReactElement {
  return (
    <div data-testid="commit-detail">
      <div className="gx-compare-meta-block">
        <div className="gx-compare-kv">
          <span className="gx-compare-kv-label">{strings.commitHash}</span>
          <span className="gx-compare-kv-value" data-rm="commit-detail-value">
            {commit.hash}
          </span>
        </div>
        <div className="gx-compare-kv">
          <span className="gx-compare-kv-label">{strings.commitSubject}</span>
          <span className="gx-compare-kv-value">{commit.subject}</span>
        </div>
        <div className="gx-compare-kv">
          <span className="gx-compare-kv-label">{strings.commitAuthor}</span>
          <span className="gx-compare-kv-value">{commit.author}</span>
        </div>
        <div className="gx-compare-kv">
          <span className="gx-compare-kv-label">{strings.commitDate}</span>
          <span className="gx-compare-kv-value">{commit.date}</span>
        </div>
        {commit.refs === undefined ? null : (
          <div className="gx-compare-kv">
            <span className="gx-compare-kv-label">{strings.commitRefs}</span>
            <span className="gx-compare-kv-value">{commit.refs}</span>
          </div>
        )}
      </div>

      {filesReady ? (
        <div className="gx-compare-files">
          <div className="gx-compare-files-title">{fill(strings.commitFiles, { count: String(files.length) })}</div>
          {files.length === 0 ? null : (
            <div
              className="gx-compare-files-list"
              role="listbox"
              aria-label={fill(strings.commitFiles, { count: String(files.length) })}
            >
              {files.map(file => {
                const parts = splitPath(file.path);
                const churn = churnOf(file);
                const note = noteText(churn.note, strings);
                const selected = file.path === selectedPath;
                return (
                  <button
                    key={file.path}
                    type="button"
                    className="gx-file gx-compare-file"
                    data-testid="commit-file-row"
                    data-path={file.path}
                    data-status={file.status}
                    data-deleted={file.status === "deleted" ? "true" : undefined}
                    data-selected={selected ? "true" : "false"}
                    role="option"
                    aria-selected={selected}
                    onClick={() => onSelectFile(file.path)}
                  >
                    <span className="gx-badge" data-rm="mark" data-status={file.status} title={statusWord(file.status, strings)}>
                      {statusMark(file.status)}
                    </span>
                    <span className="gx-file-name" data-rm="path">
                      {parts.dir === "" ? null : <span className="gx-file-dir">{parts.dir}</span>}
                      <span data-rm="path-name">{parts.name}</span>
                    </span>
                    <span className="gx-file-stats" data-rm="churn" data-note={churn.note ?? undefined}>
                      {note ?? <ChurnReading churn={churn} />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <p className="gx-compare-note" data-rm="detail-loading">
          {strings.loading}
        </p>
      )}

      {diff.kind === "idle" ? null : (
        <div className="gx-compare-commit-diff">
          {diff.kind === "loading" ? (
            <p className="gx-compare-note" data-rm="detail-loading">
              {strings.loading}
            </p>
          ) : null}
          {diff.kind === "root" ? <StateBlock title={strings.commitRoot} attribute="detail-empty" compact /> : null}
          {diff.kind === "empty" ? <StateBlock title={strings.commitEmpty} attribute="detail-empty" compact /> : null}
          {diff.kind === "error" ? (
            <StateBlock title={errorText(diff.code, strings)} attribute="detail-error" compact />
          ) : null}
          {diff.kind === "ready" ? (
            <FileDetail diff={diff.diff} strings={strings} />
          ) : null}
        </div>
      )}
    </div>
  );
}

/**
 * One file's diff, in whichever shape the host answered with.
 *
 * The head is the detail pane's, so this renders the body only: a binary note,
 * a truncation note, then the rows.
 * @param props - the diff and the bound copy.
 * @returns the detail.
 */
function FileDetail({
  diff,
  strings,
}: {
  readonly diff: CompareFileDiff;
  readonly strings: CompareViewStrings;
}): ReactElement {
  if (diff.kind === "binary") {
    const size = diff.bytes === null ? strings.detailUnknownSize : formatBytes(diff.bytes);
    return (
      <StateBlock
        title={fill(strings.detailBinary, { size })}
        attribute="detail-binary"
        compact
      />
    );
  }
  const rows = diffLines(diff);
  return (
    <div data-rm="detail-file">
      {diff.kind === "text" && diff.truncated ? (
        <StateBlock title={strings.detailTruncated} attribute="detail-truncated" compact />
      ) : null}
      <div className="gx-compare-diff" data-rm="diff">
        {rows.map(row =>
          row.kind === "hunk" ? (
            <div key={`hunk:${row.header}`} className="gx-compare-hunk" data-rm="diff-hunk">
              {row.header}
            </div>
          ) : (
            <div key={row.key} className="gx-compare-line" data-rm="diff-line" data-kind={row.lineKind}>
              <span className="gx-compare-old" data-rm="diff-old">
                {row.oldLine ?? ""}
              </span>
              <span className="gx-compare-new" data-rm="diff-new">
                {row.newLine ?? ""}
              </span>
              <span className="gx-compare-sign" data-rm="diff-sign">
                {row.sign}
              </span>
              <span className="gx-compare-text" data-rm="diff-text">
                {row.text}
              </span>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

/**
 * Build the comparison surface component.
 *
 * @param options - the chunk's own seams; every per-mount value arrives as a prop.
 * @returns the component the panel renders.
 */
export function createCompareSurface(options: CompareSurfaceOptions = {}): (props: CompareSurfaceProps) => ReactElement {
  (options.installStyles ?? ensureStyles)();
  return function CompareSurface(props: CompareSurfaceProps): ReactElement {
    const { runtime, strings, memory, onOpenInFiles, onOpenInGit, onExit, onFileMenu } = props;
    // An empty id is how the panel spells "no session", and the branches below
    // are written against the absence rather than the empty string.
    const sessionId = props.sessionId === "" ? undefined : props.sessionId;
    const [phase, setPhase] = useState<Phase>({ kind: "idle" });
    const [base, setBase] = useState<string | undefined>(() => memory.base);
    const [head, setHead] = useState<string | undefined>(() => memory.head);
    const [tab, setTab] = useState<Tab>(() => memory.tab ?? "commits");
    const [selectedCommit, setSelectedCommit] = useState<string | undefined>(() => memory.selectedCommit);
    const [selectedFile, setSelectedFile] = useState<string | undefined>(() => memory.selectedFile);
    const [detail, setDetail] = useState<DetailPhase>({ kind: "none" });
    // Bumped by every user action that should re-read the comparison. The effect
    // below keys on this rather than on `base`/`head`, because those are also
    // *set by* a load: keying on them would make the first load schedule a
    // second one the moment it resolved the default pair.
    const [reloadToken, setReloadToken] = useState(0);
    // The identity of the newest comparison request, and of the newest detail
    // request. A response whose id is not the current one is an answer to a
    // question the reader has already moved on from.
    const compareRequest = useRef(0);
    const detailRequest = useRef(0);
    // A session change resets the pair, so the reset and the load have to be one
    // effect: two effects would let the first load run against the old pair.
    const lastSession = useRef<string | undefined>(sessionId);
    const detailBody = useRef<HTMLDivElement | null>(null);
    const listScroller = useRef<HTMLDivElement | null>(null);
    // A remembered pair is tried first, and an invalid ref falls back to the
    // repository's default pair exactly once; a reader's own pick then owns the
    // pair again.
    const restoringPair = useRef(memory.base !== undefined && memory.head !== undefined);
    // The row and tab a returning mount carries in, restored once the comparison
    // that could contain that row has landed.
    const restoredSelection = useRef(
      memory.tab === undefined
        ? undefined
        : { tab: memory.tab, commit: memory.selectedCommit, file: memory.selectedFile },
    );

    /**
     * Load one comparison and, on the first load, the ref listing.
     * @param session - the conversation to read.
     * @param pair - the two refs; absent means "resolve the default pair".
     */
    const load = useCallback(
      (session: string, pair: { readonly base: string; readonly head: string } | undefined): void => {
        compareRequest.current += 1;
        const mine = compareRequest.current;
        setPhase({ kind: "loading" });
        void (async () => {
          try {
            // The listing is read once per load rather than cached: a branch can
            // appear while the panel is open, and a stale picker is worse than a
            // second round trip.
            const refs = await runtime.loadRefs(session);
            if (compareRequest.current !== mine) return;
            if (!refs.ok) {
              setPhase({ kind: "error", code: refs.error.code });
              return;
            }
            let chosen = pair ?? defaultPair(refs.listing);
            const remembered = restoringPair.current && pair !== undefined;
            setBase(chosen.base);
            setHead(chosen.head);
            let compared = await runtime.loadCompare(session, chosen.base, chosen.head);
            if (compareRequest.current !== mine) return;
            if (!compared.ok && compared.error.code === "invalid-ref" && remembered) {
              // The remembered pair named refs that no longer exist (a deleted
              // branch, a rewritten commit). Fall back once to the repository's
              // default instead of stranding the panel in an error state.
              restoringPair.current = false;
              // The remembered row belonged to the pair that no longer exists;
              // landing it on the fallback range would select a row the reader
              // never picked there.
              restoredSelection.current = undefined;
              delete memory.selectedCommit;
              delete memory.selectedFile;
              chosen = defaultPair(refs.listing);
              setBase(chosen.base);
              setHead(chosen.head);
              compared = await runtime.loadCompare(session, chosen.base, chosen.head);
              if (compareRequest.current !== mine) return;
            }
            restoringPair.current = false;
            memory.base = chosen.base;
            memory.head = chosen.head;
            setPhase(
              compared.ok
                ? { kind: "ready", listing: refs.listing, compare: compared.compare }
                : { kind: "error", code: compared.error.code },
            );
          } catch {
            // A transport failure is not a domain answer: the host did not say
            // "no difference", it failed to answer at all.
            if (compareRequest.current !== mine) return;
            setPhase({ kind: "error", code: "unreadable" });
          }
        })();
      },
      [memory, runtime],
    );

    /**
     * Load one file's diff into the right pane.
     * @param session - the conversation to read.
     * @param pair - the two refs the comparison is pinned to.
     * @param path - the repository-relative path.
     * @param file - the row the reader picked, for the pane's head.
     */
    const loadFile = useCallback(
      (
        session: string,
        pair: { readonly base: string; readonly head: string },
        path: string,
        file: CompareChangedFile | undefined,
      ): void => {
        detailRequest.current += 1;
        const mine = detailRequest.current;
        setDetail({ kind: "loading", path });
        runtime.loadDiff(session, pair.base, pair.head, path).then(
          result => {
            if (detailRequest.current !== mine) return;
            setDetail(
              result.ok
                ? { kind: "file", diff: result.diff, ...(file === undefined ? {} : { file }) }
                : { kind: "error", code: result.error.code },
            );
          },
          () => {
            if (detailRequest.current !== mine) return;
            setDetail({ kind: "error", code: "unreadable" });
          },
        );
      },
      [runtime],
    );

    /**
     * Load one commit's changed files and the first file's diff.
     *
     * A commit is diffed against its first parent. The range routes already
     * express that as `<hash>^..<hash>`, so no new host route is needed; a root
     * commit has no parent and is answered as such rather than shown an empty
     * patch that would read as "this commit changed nothing".
     * @param session - the conversation to read.
     * @param commit - the commit the reader picked.
     */
    const loadCommit = useCallback(
      (session: string, commit: CommitEntry): void => {
        detailRequest.current += 1;
        const mine = detailRequest.current;
        setDetail({ kind: "commit", commit, files: [], filesReady: false, diff: { kind: "idle" } });
        const base = `${commit.hash}^`;
        runtime.loadCompare(session, base, commit.hash).then(
          result => {
            if (detailRequest.current !== mine) return;
            if (!result.ok) {
              const root = result.error.code === "invalid-ref";
              setDetail({
                kind: "commit",
                commit,
                files: [],
                filesReady: true,
                diff: root ? { kind: "root" } : { kind: "error", code: result.error.code },
              });
              return;
            }
            const files = sortFiles(result.compare.files.files);
            const first = files[0];
            if (first === undefined) {
              setDetail({ kind: "commit", commit, files, filesReady: true, diff: { kind: "empty" } });
              return;
            }
            setDetail({
              kind: "commit",
              commit,
              files,
              filesReady: true,
              selectedPath: first.path,
              diff: { kind: "loading", path: first.path },
            });
            runtime.loadDiff(session, base, commit.hash, first.path).then(
              detailResult => {
                if (detailRequest.current !== mine) return;
                setDetail({
                  kind: "commit",
                  commit,
                  files,
                  filesReady: true,
                  selectedPath: first.path,
                  diff: detailResult.ok
                    ? { kind: "ready", diff: detailResult.diff }
                    : { kind: "error", code: detailResult.error.code },
                });
              },
              () => {
                if (detailRequest.current !== mine) return;
                setDetail({
                  kind: "commit",
                  commit,
                  files,
                  filesReady: true,
                  selectedPath: first.path,
                  diff: { kind: "error", code: "unreadable" },
                });
              },
            );
          },
          () => {
            if (detailRequest.current !== mine) return;
            setDetail({ kind: "commit", commit, files: [], filesReady: true, diff: { kind: "error", code: "unreadable" } });
          },
        );
      },
      [runtime],
    );

    /**
     * Load one changed file of the commit already open in the detail pane.
     * @param path - the repository-relative path picked from the commit's list.
     */
    const selectCommitFile = useCallback(
      (path: string): void => {
        if (
          sessionId === undefined ||
          sessionId === "" ||
          detail.kind !== "commit" ||
          detail.commit === undefined
        ) {
          return;
        }
        const commit = detail.commit;
        detailRequest.current += 1;
        const mine = detailRequest.current;
        setDetail({ ...detail, selectedPath: path, diff: { kind: "loading", path } });
        runtime.loadDiff(sessionId, `${commit.hash}^`, commit.hash, path).then(
          result => {
            if (detailRequest.current !== mine) return;
            setDetail({
              ...detail,
              selectedPath: path,
              diff: result.ok ? { kind: "ready", diff: result.diff } : { kind: "error", code: result.error.code },
            });
          },
          () => {
            if (detailRequest.current !== mine) return;
            setDetail({ ...detail, selectedPath: path, diff: { kind: "error", code: "unreadable" } });
          },
        );
      },
      [detail, runtime, sessionId],
    );

    useEffect(() => {
      if (sessionId === undefined || sessionId === "") {
        // Nothing to ask about. Bumping the counters drops any answer still in
        // flight for the session that just went away.
        compareRequest.current += 1;
        detailRequest.current += 1;
        lastSession.current = sessionId;
        setPhase({ kind: "idle" });
        setBase(undefined);
        setHead(undefined);
        setDetail({ kind: "none" });
        delete memory.base;
        delete memory.head;
        delete memory.selectedCommit;
        delete memory.selectedFile;
        memory.tab = "commits";
        restoredSelection.current = undefined;
        restoringPair.current = false;
        return;
      }
      if (lastSession.current !== sessionId) {
        lastSession.current = sessionId;
        // A new conversation is a new comparison: the tab, the selection and the
        // detail all belong to the old one.
        detailRequest.current += 1;
        setTab("commits");
        setSelectedCommit(undefined);
        setSelectedFile(undefined);
        setDetail({ kind: "none" });
        delete memory.base;
        delete memory.head;
        delete memory.selectedCommit;
        delete memory.selectedFile;
        memory.tab = "commits";
        restoredSelection.current = undefined;
        restoringPair.current = false;
        load(sessionId, undefined);
        return;
      }
      // A reload re-reads the pair the panel is showing; the first load of a
      // session resolves the default pair instead.
      load(sessionId, base === undefined || head === undefined ? undefined : { base, head });
    }, [sessionId, reloadToken, load]);

    /**
     * Show one comparison the reader was sent to.
     *
     * The selection and the range snapshot belong to the range that was on
     * screen, so they are cleared in the same write that moves the pair; the
     * reload token is what actually re-reads, because base/head are also written
     * by a load.
     * @param pair - the two refs.
     */
    const applyFocus = useCallback(
      (pair: { readonly base: string; readonly head: string }): void => {
        detailRequest.current += 1;
        // The requested pair is the reader's new target: a remembered row from
        // the previous range must not land on top of it.
        restoredSelection.current = undefined;
        restoringPair.current = false;
        delete memory.selectedCommit;
        delete memory.selectedFile;
        setSelectedCommit(undefined);
        setSelectedFile(undefined);
        setDetail({ kind: "none" });
        setBase(pair.base);
        setHead(pair.head);
        setReloadToken(token => token + 1);
      },
      [memory],
    );

    // The panel owns both focus delivery paths (the shell's request and the
    // core's queue) and hands this surface one already-parsed pair. It stays in
    // the panel's state until the surface acknowledges it, because a focus that
    // arrives while the chunk is still loading has no other place to wait.
    useEffect(() => {
      const pair = props.initialPair;
      if (pair === undefined) return;
      props.onFocusConsumed?.();
      applyFocus(pair);
    }, [props.initialPair, props.onFocusConsumed, applyFocus]);

    // A new file starts at its first line. Doing it in an effect rather than in
    // the click handler keeps it tied to the render that changed the content.
    useEffect(() => {
      if (detailBody.current !== null) detailBody.current.scrollTop = 0;
    }, [
      detail.kind === "file" ? detail.diff.path : "",
      detail.kind === "commit" ? (detail.selectedPath ?? "") : "",
      detail.kind,
    ]);

    const ready = phase.kind === "ready" ? phase.compare : undefined;
    const listing = phase.kind === "ready" ? phase.listing : undefined;

    // The list pane's collapse, remembered per workspace. The workspace key is
    // the repository root the ref listing names; a listing that has not
    // arrived yet means clicks move the screen but write nothing, so one
    // repository's choice cannot leak into another's bucket (or into the
    // no-repository one an older host falls back to).
    const workspaceKey = listing?.root ?? "";
    // The width store is the panel's own, so the two modes share one column
    // width; the state below is this mount's copy of it.
    const paneStorage = useMemo(() => collapseStorage(), []);
    const [leftWidth, setLeftWidth] = useState<number | null>(() => readLeftColumnWidth(paneStorage));
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    // True once this mount applied the stored choice for the workspace on
    // screen, so a later listing (a refresh, a re-read) never re-applies what
    // the reader may since have changed.
    const appliedCollapseKey = useRef<string | null>(null);
    // True once the reader toggled the sidebar in this mount: their gesture
    // outranks whatever a later-arriving identity would restore.
    const collapseTouched = useRef(false);
    useEffect(() => {
      if (listing === undefined) return;
      if (appliedCollapseKey.current === workspaceKey) return;
      appliedCollapseKey.current = workspaceKey;
      // A reader who already moved the sidebar this mount holds the newer
      // intent: once the key is known, the store learns their state rather
      // than the other way round.
      if (collapseTouched.current) {
        writeSidebarCollapsed(collapseStorage(), COLLAPSE_VIEW_ID, workspaceKey, sidebarCollapsed);
        return;
      }
      setSidebarCollapsed(readSidebarCollapsed(collapseStorage(), COLLAPSE_VIEW_ID, workspaceKey));
    }, [listing, workspaceKey, sidebarCollapsed]);

    /** Toggle the list pane away or back, remembering the choice per workspace. */
    const toggleSidebar = useCallback((): void => {
      collapseTouched.current = true;
      const next = !sidebarCollapsed;
      // An arrived listing is what makes the write land under the right key.
      if (listing !== undefined) writeSidebarCollapsed(collapseStorage(), COLLAPSE_VIEW_ID, workspaceKey, next);
      setSidebarCollapsed(next);
    }, [listing, sidebarCollapsed, workspaceKey]);

    // The collapse affordances, with the dictionary's own wording as the
    // fallback so a host wired before these keys still reads sensibly.
    const collapseLabel = strings.collapseSidebar ?? "Collapse the list";
    const expandLabel = strings.expandSidebar ?? "Expand the list";
    const exitLabel = strings.exit ?? "Back to history";
    const summary = ready === undefined ? undefined : summaryReading(ready);
    const commits = ready === undefined ? [] : sortCommits(ready.commits.commits);
    const files = ready === undefined ? [] : sortFiles(ready.files.files);
    const options = listing === undefined ? [] : refOptions(listing, { current: [base ?? "", head ?? ""] });
    const empty = ready !== undefined && commits.length === 0 && files.length === 0;

    /**
     * Change one end of the pair and reload.
     * @param which - the end to change.
     * @param value - the ref it becomes.
     */
    const pick = (which: "base" | "head", value: string): void => {
      // The panel was about a row in the previous range, and the new range may
      // not contain it at all.
      detailRequest.current += 1;
      restoredSelection.current = undefined;
      delete memory.selectedCommit;
      delete memory.selectedFile;
      setSelectedCommit(undefined);
      setSelectedFile(undefined);
      setDetail({ kind: "none" });
      if (which === "base") setBase(value);
      else setHead(value);
      setReloadToken(token => token + 1);
    };

    const swap = (): void => {
      if (base === undefined || head === undefined) return;
      detailRequest.current += 1;
      restoredSelection.current = undefined;
      delete memory.selectedCommit;
      delete memory.selectedFile;
      setSelectedCommit(undefined);
      setSelectedFile(undefined);
      setDetail({ kind: "none" });
      setBase(head);
      setHead(base);
      setReloadToken(token => token + 1);
    };

    const refresh = (): void => {
      if (sessionId === undefined || sessionId === "" || base === undefined || head === undefined) return;
      detailRequest.current += 1;
      setDetail({ kind: "none" });
      setReloadToken(token => token + 1);
    };

    /**
     * Select one row and show its detail.
     * @param which - the tab the row belongs to.
     * @param key - the commit hash or the file path.
     */
    const select = (which: Tab, key: string): void => {
      if (which === "commits") {
        memory.selectedCommit = key;
        setSelectedCommit(key);
        const commit = commits.find(entry => entry.hash === key);
        if (commit !== undefined) {
          if (sessionId === undefined || sessionId === "") {
            detailRequest.current += 1;
            setDetail({ kind: "commit", commit, files: [], filesReady: false, diff: { kind: "idle" } });
            return;
          }
          loadCommit(sessionId, commit);
        }
        return;
      }
      memory.selectedFile = key;
      setSelectedFile(key);
      if (sessionId === undefined || sessionId === "" || base === undefined || head === undefined) return;
      // The list was read against a pinned pair, so the detail must be too. The
      // remembered names may have moved since (a commit, a fetch, a rebase), and
      // a diff read against a re-resolved range would describe a different
      // comparison than the row the reader just clicked.
      const pinned =
        ready === undefined ? { base, head } : { base: ready.reading.base.hash, head: ready.reading.head.hash };
      loadFile(sessionId, pinned, key, files.find(entry => entry.path === key));
    };

    // A returning mount restores the row once the comparison that could contain
    // it has landed; a file's diff is re-read under the remembered pair, and a
    // row that is no longer in the range is simply left alone.
    useEffect(() => {
      const pending = restoredSelection.current;
      if (pending === undefined || ready === undefined) return;
      restoredSelection.current = undefined;
      if (pending.tab === "commits" && pending.commit !== undefined && commits.some(entry => entry.hash === pending.commit)) {
        select("commits", pending.commit);
        return;
      }
      if (pending.tab === "files" && pending.file !== undefined && files.some(entry => entry.path === pending.file)) {
        select("files", pending.file);
      }
    }, [ready, commits, files, select]);

    const rows = tab === "commits" ? commits : files;
    // The selection falls back to the first row: a list with no tab stop cannot
    // be reached by keyboard at all, and the first row is where a reader starts
    // anyway.
    const activeCommit = commits.some(entry => entry.hash === selectedCommit) ? selectedCommit : commits[0]?.hash;
    const activeFile = files.some(entry => entry.path === selectedFile) ? selectedFile : files[0]?.path;

    /**
     * Move the selection by one row or by a page.
     * @param delta - how many rows to move.
     */
    /**
     * How far one page key moves the row cursor.
     *
     * The two panes move by half a screen, and a page key that meant a fixed
     * number of rows here would drift from that as soon as the reader changed
     * the font axis. Measured off the scroller and one mounted row, with the
     * panel's own row count as the fallback while nothing is mounted yet.
     * @returns the row count for one page stroke.
     */
    const pageStep = (): number => {
      const viewport = listScroller.current?.clientHeight ?? 0;
      const mounted = listScroller.current?.querySelector<HTMLElement>(".gx-compare-rows > *");
      const rowHeight = mounted?.getBoundingClientRect().height ?? 0;
      return viewport > 0 && rowHeight > 0 ? pageRowCount(viewport, rowHeight) : 10;
    };

    const move = (delta: number): void => {
      if (rows.length === 0) return;
      const current =
        tab === "commits"
          ? commits.findIndex(entry => entry.hash === activeCommit)
          : files.findIndex(entry => entry.path === activeFile);
      const next = Math.min(rows.length - 1, Math.max(0, (current < 0 ? 0 : current) + delta));
      const target = rows[next];
      if (target === undefined) return;
      const key = tab === "commits" ? (target as CommitEntry).hash : (target as CompareChangedFile).path;
      if (tab === "commits") {
        memory.selectedCommit = key;
        setSelectedCommit(key);
      } else {
        memory.selectedFile = key;
        setSelectedFile(key);
      }
      // Moving the cursor is not opening: a reader scanning a list should not
      // trigger a request per keystroke.
      const selector = tab === "commits" ? `[data-testid="commit-row"][data-hash="${CSS.escape(key)}"]` : `[data-testid="file-row"][data-path="${CSS.escape(key)}"]`;
      document.querySelector<HTMLElement>(selector)?.focus();
    };

    const onKey = (event: KeyboardEvent<HTMLElement>, key: string): void => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        select(tab, key);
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
        return;
      }
      // The page keys are taken bare only: the Shift chord names the session
      // list and Ctrl/Meta page strokes follow the pointer, both routed by the
      // global layer — cancelling or moving here would strand the chord.
      const chorded = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
      if (event.key === "PageDown" && !chorded) {
        event.preventDefault();
        move(pageStep());
        return;
      }
      if (event.key === "PageUp" && !chorded) {
        event.preventDefault();
        move(-pageStep());
      }
    };

    /**
     * Open one path in the file panel.
     * @param path - the repository-relative path.
     */
    const openInFiles = (path: string): void => {
      onOpenInFiles?.(path);
    };

    /**
     * Show one commit in the panel's history mode.
     * @param hash - the commit hash.
     */
    const openInGit = (hash: string): void => {
      onOpenInGit(hash);
    };

    const switchTab = (next: Tab): void => {
      if (next === tab) return;
      detailRequest.current += 1;
      memory.tab = next;
      setTab(next);
      setDetail({ kind: "none" });
    };

    return (
      <div data-testid="git-compare" data-conversation-composer-overlay="">
        {/* The range bar is the panel header's second strip: the two pickers,
            the swap, then the readings the reader came for. */}
        <div className="gx-compare-bar" data-rm="bar">
          <label className="gx-compare-field" data-rm="base-field">
            <span className="gx-compare-label" data-rm="base-label">
              {strings.baseLabel}
            </span>
            <select
              className="gx-compare-select"
              data-rm="base"
              value={base ?? ""}
              onChange={event => pick("base", event.target.value)}
              disabled={options.length === 0}
            >
              {options.map(option => (
                <option key={`base:${option.name}`} value={option.name}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="gx-btn gx-compare-swap"
            data-rm="swap"
            aria-label={strings.swap}
            title={strings.swap}
            onClick={swap}
            disabled={base === undefined || head === undefined}
          >
            ⇄
          </button>
          <label className="gx-compare-field" data-rm="head-field">
            <span className="gx-compare-label" data-rm="head-label">
              {strings.headLabel}
            </span>
            <select
              className="gx-compare-select"
              data-rm="head"
              value={head ?? ""}
              onChange={event => pick("head", event.target.value)}
              disabled={options.length === 0}
            >
              {options.map(option => (
                <option key={`head:${option.name}`} value={option.name}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>
          <span className="gx-compare-spacer" />
          {ready === undefined || summary === undefined ? null : (
            <div className="gx-head-meta gx-compare-reading" data-rm="summary">
              <span data-rm="ahead">{fill(strings.ahead, { count: String(summary.ahead) })}</span>
              <span data-rm="behind">{fill(strings.behind, { count: String(summary.behind) })}</span>
              <span className="gx-compare-dot" aria-hidden="true">
                ·
              </span>
              <span data-rm="files-count">{fill(strings.filesCount, { count: String(summary.files) })}</span>
              <span data-rm="lines">
                <span className="gx-add" data-rm="stat-add">
                  +{summary.additions}
                </span>{" "}
                <span className="gx-del" data-rm="stat-del">
                  −{summary.deletions}
                </span>
              </span>
              {/* A truncated commit list is a footnote on the reading, not a row
                  of its own: the counts beside it are still the answer. */}
              {summary.truncatedCommitList ? (
                <span className="gx-compare-truncated" data-rm="commits-truncated">
                  {strings.commitsTruncated}
                </span>
              ) : null}
            </div>
          )}
          <button
            type="button"
            className="gx-btn"
            data-rm="refresh"
            aria-label={strings.refresh}
            title={strings.refresh}
            onClick={refresh}
            disabled={base === undefined || head === undefined}
          >
            ↻
          </button>
          <button type="button" className="gx-btn" data-rm="exit" onClick={onExit}>
            {exitLabel}
          </button>
        </div>

        {phase.kind === "idle" ? (
          <StateBlock title={strings.empty} description={strings.emptyHint} attribute="empty" />
        ) : null}

        {phase.kind === "loading" ? (
          <div className="gx-skeleton" data-rm="loading">
            {strings.loading}
          </div>
        ) : null}

        {phase.kind === "error" ? <StateBlock title={errorText(phase.code, strings)} attribute="error" /> : null}

        {ready !== undefined && summary !== undefined ? (
          <div
            className="gx-compare-body"
            data-sidebar={sidebarCollapsed ? "collapsed" : "open"}
            style={leftWidth === null ? undefined : ({ "--gx-left-col": `${leftWidth}px` } as CSSProperties)}
          >
            {sidebarCollapsed ? (
              <div className="gx-sidebar-rail" data-testid="compare-sidebar-rail">
                <button
                  type="button"
                  className="gx-btn"
                  data-testid="compare-sidebar-expand"
                  title={expandLabel}
                  aria-label={expandLabel}
                  aria-expanded="false"
                  onClick={toggleSidebar}
                >
                  »
                </button>
              </div>
            ) : (
              <>
                <section className="gx-pane">
                  {/* The tabs sit in the pane head, outside the scroller and
                      outside the listbox: a listbox may only own options, so a
                      tablist nested in one is dropped by assistive tech. The
                      collapse affordance parks at the head's right end, one
                      gesture from the column it acts on. */}
                  <header className="gx-pane-head">
                    <div className="gx-compare-tabs" role="tablist">
                      <button
                        type="button"
                        role="tab"
                        className="gx-compare-tab"
                        data-rm="tab-commits"
                        data-testid="compare-tab-commits"
                        aria-selected={tab === "commits"}
                        onClick={() => switchTab("commits")}
                      >
                        {strings.tabCommits}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        className="gx-compare-tab"
                        data-rm="tab-files"
                        data-testid="compare-tab-files"
                        aria-selected={tab === "files"}
                        onClick={() => switchTab("files")}
                      >
                        {strings.tabFiles}
                      </button>
                    </div>
                    <span className="gx-spacer" />
                    <span className="gx-pane-actions">
                      <button
                        type="button"
                        className="gx-btn"
                        data-testid="compare-sidebar-collapse"
                        title={collapseLabel}
                        aria-label={collapseLabel}
                        aria-expanded="true"
                        onClick={toggleSidebar}
                      >
                        «
                      </button>
                    </span>
                  </header>
                  {/* The page-key claim is "bare": the row cursor moves on the
                      unmodified key only, and every chord stays with the
                      global layer. */}
                  <div className="gx-scroll" data-rm="list" tabIndex={0} data-page-keys="bare" ref={listScroller}>
                    <div
                      className="gx-compare-rows"
                      data-rm="rows"
                      role="listbox"
                      aria-label={tab === "commits" ? strings.tabCommits : strings.tabFiles}
                    >
                      {tab === "commits"
                        ? commits.map(commit => (
                            <CommitRow
                              key={commit.hash}
                              commit={commit}
                              selected={commit.hash === activeCommit}
                              onSelect={hash => select("commits", hash)}
                              onKey={onKey}
                            />
                          ))
                        : files.map(file => (
                            <FileRow
                              key={file.path}
                              file={file}
                              strings={strings}
                              selected={file.path === activeFile}
                              onSelect={path => select("files", path)}
                              onKey={onKey}
                              {...(onOpenInFiles === undefined ? {} : { onOpenInFiles: openInFiles })}
                              {...(onFileMenu === undefined ? {} : { onMenu: onFileMenu })}
                            />
                          ))}
                    </div>
                  </div>
                </section>
                <CompareResizeHandle
                  width={leftWidth}
                  storage={paneStorage}
                  label={strings.resizeHint ?? "Resize the list"}
                  onWidth={setLeftWidth}
                />
              </>
            )}
            {empty ? (
              <StateBlock title={strings.noDifference} attribute="no-difference" />
            ) : (
              <DetailPane
                phase={detail}
                strings={strings}
                bodyRef={detailBody}
                onSelectCommitFile={selectCommitFile}
                {...(onOpenInFiles === undefined ? {} : { onOpenInFiles: openInFiles })}
                onOpenInGit={openInGit}
              />
            )}
          </div>
        ) : null}
      </div>
    );
  };
}
