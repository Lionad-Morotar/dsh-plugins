/**
 * The history header's preview-scope trigger and its popover.
 *
 * The list can preview any branch, remote-tracking ref or tag without checking
 * it out: reading another branch's history is a review task, and moving the
 * reader's worktree to do it would cost them their uncommitted work for a look.
 * The trigger names the ref currently scoped (or "all branches"), and the panel
 * is where a name gets picked; typing the same thing as `branch:<name>` in the
 * search box is the other door into the same state.
 *
 * The panel is portalled and positioned fixed for the reason the header's
 * branch popover is: the history pane clips its own overflow, and a panel drawn
 * inside it would lose the rows below the fold.
 */
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

import type { Translate } from "./copy.ts";
import { truncateRefName } from "./ref-label.ts";
import type { GitRef } from "../host/types.ts";

/** Popover width, matching the session header's own dropdowns. */
const PANEL_WIDTH = 320;

/** Keep the panel inside a phone-width viewport with a gutter on both sides. */
const PANEL_MAX_WIDTH = "min(420px, 100vw - 32px)";

/** Distance kept between the trigger and the panel. */
const PANEL_GAP = 5;

/** Distance kept between the panel and each viewport edge. */
const VIEWPORT_MARGIN = 8;

/** Below this much room the panel flips above the trigger. */
const MIN_PANEL_HEIGHT = 200;

/** The most of the trigger's width one ref name may take. */
const TRIGGER_NAME_CHARS = 26;

/** One row a reader can pick: a ref, or the all-refs walk. */
interface ScopeRow {
  /** The ref this row scopes to; undefined is the all-refs row. */
  readonly ref: string | undefined;
  readonly kind: GitRef["kind"] | "all";
  readonly name: string;
  /** The branch checked out in the worktree, marked so it is recognisable. */
  readonly head: boolean;
}

/** One labelled band of rows. */
interface ScopeGroup {
  readonly label: string;
  readonly rows: readonly ScopeRow[];
}

/** What the scope trigger needs from its caller. */
export interface ScopePickerProps {
  /**
   * The ref the list is scoped to, or undefined for every ref.
   *
   * Named `current` rather than `ref`: React reserves `ref` on a component's
   * props, and a pending scope read as a DOM handle would be the kind of
   * collision that only shows up on one host version.
   */
  readonly current: string | undefined;
  /** The refs the repository reported; the rows are built from these. */
  readonly refs: readonly GitRef[];
  readonly t: Translate;
  readonly onPick: (ref: string | undefined) => void;
}

/** Order rows of one kind by name, so two panes always list them the same way. */
function byName(left: ScopeRow, right: ScopeRow): number {
  return left.name.localeCompare(right.name);
}

/**
 * Build the panel's bands out of the repository's refs.
 *
 * The all-refs row is its own band rather than a member of one: it is not a ref
 * at all, it is the absence of a scope, and burying it inside "local branches"
 * would suggest picking it is picking a branch.
 * @param refs - every ref the snapshot reported.
 * @param t - locale-bound translator.
 * @returns the bands, in render order.
 */
export function scopeGroups(refs: readonly GitRef[], t: Translate): ScopeGroup[] {
  const rows = refs.map((ref): ScopeRow => ({ ref: ref.name, kind: ref.kind, name: ref.name, head: ref.head }));
  const local = rows.filter(row => row.kind === "branch").sort(byName);
  const remote = rows.filter(row => row.kind === "remote").sort(byName);
  const tags = rows.filter(row => row.kind === "tag").sort(byName);
  return [
    // Unlabelled on purpose: the way out of every scope is not a scope of its
    // own, and a band heading over one row would dress it up as a choice among
    // branches rather than the undo of one.
    { label: "", rows: [{ ref: undefined, kind: "all", name: t("history.scope.all"), head: false }] },
    ...(local.length === 0 ? [] : [{ label: t("history.scope.local"), rows: local }]),
    ...(remote.length === 0 ? [] : [{ label: t("history.scope.remote"), rows: remote }]),
    ...(tags.length === 0 ? [] : [{ label: t("history.scope.tags"), rows: tags }]),
  ];
}

/**
 * Narrow the bands to the rows matching one query.
 *
 * The filter matches the ref name, not the band label: a reader who types
 * "origin" wants the remote-tracking refs, not every row under a heading that
 * happens to contain the word.
 * @param groups - the full bands.
 * @param query - raw filter input; surrounding whitespace is ignored.
 * @returns the bands with non-matching rows dropped; empty bands are dropped
 * because a heading over nothing is noise rather than context.
 */
export function filterScopeGroups(groups: readonly ScopeGroup[], query: string): ScopeGroup[] {
  const needle = query.trim().toLowerCase();
  if (needle === "") return [...groups];
  const kept: ScopeGroup[] = [];
  for (const group of groups) {
    // The all-refs row is a way out of the filter, not a match for it.
    const rows = group.rows.filter(row => row.ref === undefined || row.name.toLowerCase().includes(needle));
    if (rows.length > 0) kept.push({ label: group.label, rows });
  }
  return kept;
}

/** Flatten the bands into the row order the keyboard walks. */
export function flattenScopeRows(groups: readonly ScopeGroup[]): ScopeRow[] {
  return groups.flatMap(group => [...group.rows]);
}

/**
 * Split a name into plain and highlighted spans.
 *
 * Ranges arrive sorted and merged, so this only emits the gaps between them; an
 * empty range list yields the whole name as one plain span.
 */
function highlightName(name: string, ranges: readonly (readonly [number, number])[]): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  ranges.forEach((range, index) => {
    const [start, end] = range;
    if (start > cursor) nodes.push(<span key={`plain-${String(index)}`}>{name.slice(cursor, start)}</span>);
    nodes.push(
      <span key={`hit-${String(index)}`} className="gx-branch-match">
        {name.slice(start, end)}
      </span>,
    );
    cursor = end;
  });
  if (cursor < name.length) nodes.push(<span key="tail">{name.slice(cursor)}</span>);
  return nodes;
}

/** Every index range where `needle` appears in `name`, case-insensitively. */
function highlightRanges(name: string, needle: string): (readonly [number, number])[] {
  if (needle === "") return [];
  const haystack = name.toLowerCase();
  const ranges: [number, number][] = [];
  let from = 0;
  for (;;) {
    const at = haystack.indexOf(needle, from);
    if (at < 0) break;
    ranges.push([at, at + needle.length]);
    from = at + needle.length;
  }
  return ranges;
}

/** A branch mark for the trigger, drawn here so no host icon is required. */
function BranchGlyph(): ReactNode {
  return (
    <svg className="gx-scope-glyph" width="11" height="11" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <circle cx="3" cy="2.5" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="3" cy="9.5" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="9" cy="4.5" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <path d="M3 4.1v3.8" stroke="currentColor" strokeWidth="1.1" fill="none" />
      <path d="M9 6.1c0 2-2.2 1.6-4.6 2.4" stroke="currentColor" strokeWidth="1.1" fill="none" />
    </svg>
  );
}

/** A chevron for the trigger and the panel's disclosure affordance. */
function ChevronGlyph(): ReactNode {
  return (
    <svg className="gx-scope-chevron" width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" focusable="false">
      <path d="M1.5 3l2.5 2.5L6.5 3" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * Place the panel under the trigger, flipping above it when the fold is close.
 *
 * Fixed positioning is what keeps the panel out of the history pane's clip, and
 * the max height is measured from whichever side it opened to, so a short window
 * still shows as many rows as it can instead of hanging off the edge.
 */
function usePanelPosition(open: boolean, anchorRef: RefObject<HTMLButtonElement | null>): CSSProperties | undefined {
  const [position, setPosition] = useState<CSSProperties | undefined>(undefined);
  useLayoutEffect(() => {
    if (!open) {
      setPosition(undefined);
      return;
    }
    const place = (): void => {
      const anchor = anchorRef.current;
      if (anchor === null) return;
      const rect = anchor.getBoundingClientRect();
      const width = Math.min(PANEL_WIDTH, Math.max(160, window.innerWidth - VIEWPORT_MARGIN * 2));
      const left = Math.min(Math.max(rect.left, VIEWPORT_MARGIN), window.innerWidth - width - VIEWPORT_MARGIN);
      const below = window.innerHeight - rect.bottom - VIEWPORT_MARGIN - PANEL_GAP;
      const above = rect.top - VIEWPORT_MARGIN - PANEL_GAP;
      if (below < MIN_PANEL_HEIGHT && above > below) {
        setPosition({ left, bottom: window.innerHeight - rect.top + PANEL_GAP, width, maxHeight: above });
        return;
      }
      setPosition({ left, top: rect.bottom + PANEL_GAP, width, maxHeight: Math.max(MIN_PANEL_HEIGHT, below) });
    };
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [open, anchorRef]);
  return position;
}

/**
 * Render the preview-scope trigger and, while it is open, its panel.
 * @param props - the current scope, the ref inventory and the pick callback.
 * @returns the trigger element.
 */
export function ScopePicker({ current, refs, t, onPick }: ScopePickerProps): ReactNode {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const activeRowRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const panelId = useId();

  const groups = useMemo(() => filterScopeGroups(scopeGroups(refs, t), query), [refs, query, t]);
  const rows = useMemo(() => flattenScopeRows(groups), [groups]);
  const position = usePanelPosition(open, triggerRef);

  const close = useCallback((): void => {
    setOpen(false);
    setQuery("");
  }, []);

  const pick = useCallback(
    (row: ScopeRow): void => {
      close();
      onPick(row.ref);
      triggerRef.current?.focus({ preventScroll: true });
    },
    [close, onPick],
  );

  // A session switch, or a scope set from the search box while the panel is up,
  // replaces what the panel describes; a cursor left on the old row would pick a
  // name the reader never looked at.
  useEffect(() => {
    setActiveIndex(0);
  }, [rows]);

  useEffect(() => {
    if (open) return;
    setQuery("");
  }, [open]);

  useLayoutEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    activeRowRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [activeIndex, rows]);

  // Outside presses and Escape both close. The listener is on the document
  // because the panel is portalled: a container-scoped handler would never see
  // a press that landed on the page beside it.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent): void => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (rootRef.current?.contains(target) === true) return;
      if (panelRef.current?.contains(target) === true) return;
      setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== "Escape" || event.isComposing) return;
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>): void => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (rows.length === 0) return;
      const delta = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex(index => (index + delta + rows.length) % rows.length);
      return;
    }
    if (event.key === "Enter") {
      const row = rows[activeIndex];
      if (row === undefined) return;
      event.preventDefault();
      pick(row);
    }
  };

  const activeName = current === undefined ? t("history.scope.all") : truncateRefName(current, TRIGGER_NAME_CHARS);
  const title = current === undefined ? t("history.scope.triggerAll") : `${t("history.scope.title")}: ${current}`;
  const needle = query.trim().toLowerCase();

  const panel = (
    <div
      ref={panelRef}
      id={panelId}
      className="gx-scope-panel"
      data-testid="gx-scope-panel"
      role="dialog"
      aria-label={t("history.scope.title")}
      style={position}
    >
      <input
        ref={inputRef}
        type="text"
        className="gx-scope-search"
        data-testid="gx-scope-search"
        value={query}
        placeholder={t("history.scope.search")}
        aria-label={t("history.scope.search")}
        autoComplete="off"
        spellCheck={false}
        onChange={event => setQuery(event.currentTarget.value)}
        onKeyDown={onInputKeyDown}
      />
      <div className="gx-scope-list" id={listId} role="listbox" aria-label={t("history.scope.title")}>
        {refs.length === 0 ? <div className="gx-scope-hint">{t("history.scope.empty")}</div> : null}
        {rows.length === 0 ? (
          <div className="gx-scope-nomatch" data-testid="gx-scope-no-match">
            {t("history.scope.noMatch")}
          </div>
        ) : null}
        {groups.map(group => (
          <div
            key={group.label === "" ? "all" : group.label}
            className="gx-scope-band"
            role="group"
            aria-label={group.label === "" ? undefined : group.label}
          >
            {group.label === "" ? null : <div className="gx-scope-band-label">{group.label}</div>}
            {group.rows.map(row => {
              const rowIndex = rows.indexOf(row);
              const active = rowIndex === activeIndex;
              const selected = row.ref === current;
              return (
                <button
                  key={row.ref ?? "all"}
                  ref={active ? activeRowRef : undefined}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  data-active={active ? "true" : undefined}
                  data-selected={selected ? "true" : undefined}
                  className="gx-scope-row"
                  data-testid={`gx-scope-row-${row.ref ?? "all"}`}
                  title={row.ref ?? t("history.scope.hint")}
                  onMouseEnter={() => setActiveIndex(rowIndex)}
                  onClick={() => pick(row)}
                >
                  <span className="gx-scope-row-name">
                    {highlightName(row.name, row.ref === undefined ? [] : highlightRanges(row.name, needle))}
                  </span>
                  {row.head ? <span className="gx-scope-tag">{t("history.scope.current")}</span> : null}
                  {selected ? <span className="gx-scope-check" aria-hidden="true">✓</span> : null}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="gx-scope" ref={rootRef} data-testid="gx-scope">
      <button
        ref={triggerRef}
        type="button"
        className="gx-scope-trigger"
        data-testid="gx-scope-trigger"
        data-scoped={current === undefined ? "false" : "true"}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={title}
        title={title}
        onClick={() => {
          if (open) close();
          else setOpen(true);
        }}
      >
        <BranchGlyph />
        <span className="gx-scope-name" data-testid="gx-scope-name">
          {activeName}
        </span>
        <ChevronGlyph />
      </button>
      {open ? portalPanel(panel) : null}
    </div>
  );
}

/**
 * Mount the panel on the document body.
 *
 * The history pane is a scroll container with its own clip, so a panel drawn
 * inside it would be cut off at the pane's bottom edge; the conversation shell
 * above it is no better, because a host transform on that frame would make it a
 * containing block for a fixed child and move the panel off its trigger. A body
 * portal has neither problem. A document-less render (a unit test mounting the
 * pane without one) keeps the panel in place rather than dropping it.
 * @param panel - the rendered panel.
 * @returns the panel, inside a body portal when there is a body.
 */
function portalPanel(panel: ReactNode): ReactNode {
  if (typeof document === "undefined") return panel;
  return createPortal(panel, document.body);
}
