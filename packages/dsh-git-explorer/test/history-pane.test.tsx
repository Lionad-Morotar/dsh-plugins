// @vitest-environment jsdom
/**
 * The history pane's row cursor and its host-side search seat.
 *
 * jsdom implements no layout, so the cursor is asserted by identity
 * (`data-cursor`, `data-selected`) rather than by measuring the viewport; the
 * reveal arithmetic is covered in `model.test.ts` against the same row-height
 * constant the virtual window uses.
 */
import { act, createElement, type ComponentType } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HistoryPane, UNCOMMITTED } from "../src/client/history-pane.tsx";
import {
  DEFAULT_HISTORY_COLUMN_WIDTHS,
  HISTORY_COLUMNS_KEY,
  HISTORY_COLUMN_STEP,
} from "../src/client/history-columns.ts";
import type { PaneWidthStorage } from "../src/client/pane-width.ts";
import { setBranchKitForTest, type HostMenuProps } from "../src/client/platform.ts";
import { createGitExplorerView } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";
import type { GitCommitNode, GitQueryResult, GitRef, GitSnapshot, GitSnapshotResult } from "../src/host/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

function commits(count: number): GitCommitNode[] {
  return Array.from({ length: count }, (_, index) => ({
    hash: `hash${String(index).padStart(2, "0")}`,
    parents: [],
    author: "Alice",
    time: 1_700_000_000 - index,
    subject: `subject ${String(index)}`,
    refs: [],
  }));
}

function press(element: HTMLElement, key: string): void {
  element.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
}

function cursorRow(host: HTMLElement): HTMLElement | undefined {
  return host.querySelector<HTMLElement>('[data-cursor="true"]') ?? undefined;
}

function selectedRow(host: HTMLElement): HTMLElement | undefined {
  return host.querySelector<HTMLElement>('[data-selected="true"]') ?? undefined;
}

describe("HistoryPane row cursor", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
  });

  async function mount(
    options: {
      rows?: number;
      selectedHash?: string;
      hasMore?: boolean;
      onLoadMore?: () => void;
      onSelect?: (hash: string) => void;
      search?: string;
    } = {},
  ): Promise<{ onSelect: ReturnType<typeof vi.fn>; onLoadMore: ReturnType<typeof vi.fn>; onSearch: ReturnType<typeof vi.fn>; scroll: HTMLElement; rerender: (next: { selectedHash?: string; search?: string; hasMore?: boolean }) => Promise<void> }> {
    const list = commits(options.rows ?? 30);
    const onSelect = vi.fn(options.onSelect ?? (() => undefined));
    const onLoadMore = vi.fn(options.onLoadMore ?? (() => undefined));
    const onSearch = vi.fn();
    const tree = (state: { selectedHash?: string; search?: string; hasMore?: boolean }) =>
      createElement(HistoryPane, {
        commits: list,
        graph: list.map(() => ({ lane: 0, color: 0, merge: false, segments: [] })),
        selectedHash: state.selectedHash ?? options.selectedHash,
        headHash: list[0]?.hash ?? null,
        total: list.length,
        hasMore: state.hasMore ?? options.hasMore ?? false,
        loadingMore: false,
        loadError: undefined,
        searching: false,
        search: state.search ?? options.search ?? "",
        t,
        onSelect,
        onLoadMore,
        onSearch,
      });
    await act(async () => {
      root.render(tree({}));
    });
    const scroll = host.querySelector<HTMLElement>('[data-testid="git-history-scroll"]');
    if (scroll === null) throw new Error("history scroll container missing");
    return {
      onSelect,
      onLoadMore,
      onSearch,
      scroll,
      rerender: async next => {
        await act(async () => {
          root.render(tree(next));
        });
      },
    };
  }

  it("makes the scroll container focusable and takes the bare arrows", async () => {
    const { scroll, onSelect } = await mount({ selectedHash: "hash00" });
    expect(scroll.tabIndex).toBe(0);

    await act(async () => press(scroll, "ArrowDown"));
    expect(cursorRow(host)?.textContent).toContain("hash01");
    // Moving the cursor is selecting: the detail pane follows without a second
    // Enter.
    expect(onSelect).toHaveBeenLastCalledWith("hash01");
  });

  it("claims only the bare page keys, giving the chords to the global layer", async () => {
    // The cursor moves on the modifier-less stroke only, so the pane claims
    // "bare": Shift names the session list, and an `own` claim would strand
    // that chord in a pane whose keymap refuses it, leaving the browser to
    // natively page the pane.
    const { scroll } = await mount({ selectedHash: "hash00" });
    expect(scroll.getAttribute("data-page-keys")).toBe("bare");

    const before = cursorRow(host)?.textContent;
    const chord = new KeyboardEvent("keydown", {
      key: "PageDown",
      bubbles: true,
      cancelable: true,
      metaKey: true,
      shiftKey: true,
    });
    await act(async () => {
      scroll.dispatchEvent(chord);
    });
    expect(chord.defaultPrevented).toBe(false);
    expect(cursorRow(host)?.textContent).toBe(before);
  });

  it("starts from the selected commit when the arrow keys arrive", async () => {
    const { scroll } = await mount({ selectedHash: "hash04" });
    await act(async () => press(scroll, "ArrowDown"));
    expect(cursorRow(host)?.textContent).toContain("hash05");
  });

  it("jumps to the first and last loaded row on Home and End", async () => {
    const { scroll } = await mount({ rows: 30, selectedHash: "hash10" });
    await act(async () => press(scroll, "End"));
    expect(cursorRow(host)?.textContent).toContain("hash29");
    await act(async () => press(scroll, "Home"));
    expect(cursorRow(host)?.textContent).toContain("hash00");
  });

  it("keeps the cursor and the selection as two attributes", async () => {
    const { scroll, onSelect } = await mount({ rows: 5, selectedHash: "hash00" });
    await act(async () => press(scroll, "ArrowDown"));
    // Selection is owned by the view, so the pane reports the move and leaves
    // `data-selected` where the view put it. The two attributes are distinct:
    // the cursor says where the keyboard is, the selection says what is shown.
    expect(cursorRow(host)?.textContent).toContain("hash01");
    expect(cursorRow(host)?.dataset.selected).toBe("false");
    expect(selectedRow(host)?.textContent).toContain("hash00");
    expect(onSelect).toHaveBeenLastCalledWith("hash01");
  });

  it("does not paint a cursor before the keyboard is used", async () => {
    // The changes pane owns the arrival claim, so a second highlight on entry
    // would compete with it. The selection is what the reader is looking at.
    await mount({ rows: 10, selectedHash: "hash03" });
    expect(cursorRow(host)).toBeUndefined();
    expect(selectedRow(host)?.textContent).toContain("hash03");
  });

  it("starts the walk from the commit the detail pane shows when no cursor exists", async () => {
    const { scroll } = await mount({ rows: 10, selectedHash: "hash04" });
    expect(cursorRow(host)).toBeUndefined();
    await act(async () => press(scroll, "ArrowDown"));
    // From hash04 down, not from the top of the list.
    expect(cursorRow(host)?.textContent).toContain("hash05");
  });

  it("follows a selection made outside the keyboard", async () => {
    const { scroll, rerender } = await mount({ rows: 10, selectedHash: "hash00" });
    await act(async () => press(scroll, "ArrowDown"));
    expect(cursorRow(host)?.textContent).toContain("hash01");
    // A click elsewhere or a cross-panel jump: the cursor continues from there.
    await rerender({ selectedHash: "hash06" });
    expect(cursorRow(host)?.textContent).toContain("hash06");
  });

  it("asks for the next page when the cursor walks into the tail", async () => {
    const { scroll, onLoadMore } = await mount({ rows: 30, selectedHash: "hash00", hasMore: true });
    expect(onLoadMore).not.toHaveBeenCalled();
    await act(async () => press(scroll, "End"));
    expect(onLoadMore).toHaveBeenCalledTimes(1);
  });

  it("keeps the cursor after a page is appended", async () => {
    const { scroll, rerender } = await mount({ rows: 30, selectedHash: "hash00", hasMore: true });
    await act(async () => press(scroll, "End"));
    expect(cursorRow(host)?.textContent).toContain("hash29");
    // The page lands: the row list grows underneath a cursor that must stay put.
    await rerender({ selectedHash: "hash29" });
    expect(cursorRow(host)?.textContent).toContain("hash29");
    await act(async () => press(scroll, "ArrowDown"));
    expect(cursorRow(host)?.textContent).toContain("hash29");
  });

  it("leaves unrelated keys and chords to the browser and the host", async () => {
    const { scroll } = await mount({ rows: 5, selectedHash: "hash00" });
    const before = cursorRow(host)?.textContent;
    const typed = new KeyboardEvent("keydown", { key: "a", bubbles: true, cancelable: true });
    scroll.dispatchEvent(typed);
    expect(typed.defaultPrevented).toBe(false);
    const chorded = new KeyboardEvent("keydown", { key: "ArrowDown", ctrlKey: true, bubbles: true, cancelable: true });
    scroll.dispatchEvent(chorded);
    expect(chorded.defaultPrevented).toBe(false);
    expect(cursorRow(host)?.textContent).toBe(before);
  });
});

describe("HistoryPane search seat", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
  });

  it("reports every keystroke so the view can query the repository", async () => {
    const onSearch = vi.fn();
    const list = commits(3);
    await act(async () => {
      root.render(
        createElement(HistoryPane, {
          commits: list,
          graph: [],
          selectedHash: undefined,
          headHash: null,
          total: 3,
          hasMore: false,
          loadingMore: false,
          loadError: undefined,
          searching: false,
          search: "fix",
          t,
          onSelect: () => undefined,
          onLoadMore: () => undefined,
          onSearch,
        }),
      );
    });
    const input = host.querySelector<HTMLInputElement>('[data-testid="gx-history-search"]');
    if (input === null) throw new Error("search input missing");
    expect(input.value).toBe("fix");

    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, "fix bug");
    await act(async () => {
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(onSearch).toHaveBeenCalledWith("fix bug");
  });

  it("uses the no-match copy for an empty search result rather than the repo-is-empty one", async () => {
    await act(async () => {
      root.render(
        createElement(HistoryPane, {
          commits: [],
          graph: [],
          selectedHash: undefined,
          headHash: null,
          total: 42,
          hasMore: false,
          loadingMore: false,
          loadError: undefined,
          searching: false,
          search: "nothing",
          t,
          onSelect: () => undefined,
          onLoadMore: () => undefined,
          onSearch: () => undefined,
        }),
      );
    });
    expect(host.querySelector(".gx-empty")?.textContent).toContain("history.noMatch");
  });

  it("keeps the repository-is-empty copy when there is no query", async () => {
    await act(async () => {
      root.render(
        createElement(HistoryPane, {
          commits: [],
          graph: [],
          selectedHash: undefined,
          headHash: null,
          total: 0,
          hasMore: false,
          loadingMore: false,
          loadError: undefined,
          searching: false,
          search: "",
          t,
          onSelect: () => undefined,
          onLoadMore: () => undefined,
          onSearch: () => undefined,
          emptyTitle: "state.emptyRepository.title",
          emptyDescription: "state.emptyRepository.description",
        }),
      );
    });
    expect(host.querySelector(".gx-empty")?.textContent).toContain("state.emptyRepository.title");
  });
});

/** An in-memory stand-in; the pane only needs localStorage's three-item face. */
function memoryStorage(initial: Record<string, string> = {}): PaneWidthStorage {
  const data = new Map(Object.entries(initial));
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
    removeItem: key => void data.delete(key),
  };
}

describe("HistoryPane columns", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
  });

  /** A list whose first commit carries two refs, so the subject cell's chips have content. */
  function refCommits(): GitCommitNode[] {
    const list = commits(6);
    const first = list[0];
    if (first !== undefined) {
      list[0] = {
        ...first,
        refs: [
          { kind: "branch", name: "main", head: true },
          { kind: "tag", name: "v1.0.0", head: false },
        ],
      };
    }
    return list;
  }

  async function mount(
    options: { rows?: number; storage?: PaneWidthStorage | null; list?: GitCommitNode[] } = {},
  ): Promise<void> {
    const list = options.list ?? commits(options.rows ?? 6);
    await act(async () => {
      root.render(
        createElement(HistoryPane, {
          commits: list,
          graph: list.map(() => ({ lane: 0, color: 0, merge: false, segments: [] })),
          selectedHash: undefined,
          headHash: list[0]?.hash ?? null,
          total: list.length,
          hasMore: false,
          loadingMore: false,
          loadError: undefined,
          searching: false,
          search: "",
          t,
          onSelect: () => undefined,
          onLoadMore: () => undefined,
          onSearch: () => undefined,
          columnStorage: options.storage,
        }),
      );
    });
  }

  /** The pane root, which carries the column-width variables both halves inherit. */
  function pane(): HTMLElement {
    const found = host.querySelector<HTMLElement>('[data-testid="git-history"]');
    if (found === null) throw new Error("history pane missing");
    return found;
  }

  /** One column's width as the pane currently declares it. */
  function columnWidth(id: string): string {
    return pane().style.getPropertyValue(`--gx-col-${id}`);
  }

  function handle(id: string): HTMLElement {
    const found = host.querySelector<HTMLElement>(`[data-testid="gx-col-handle-${id}"]`);
    if (found === null) throw new Error(`handle ${id} missing`);
    return found;
  }

  async function pressOn(id: string, key: string, modifiers: KeyboardEventInit = {}): Promise<KeyboardEvent> {
    const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...modifiers });
    await act(async () => {
      handle(id).dispatchEvent(event);
    });
    return event;
  }

  it("lays each row out as graph, subject, time, author, hash", async () => {
    await mount({ list: refCommits() });
    const row = host.querySelector<HTMLElement>('[data-testid="git-history-row"]');
    if (row === null) throw new Error("row missing");
    // The graph cell is an SVG, whose `className` is an SVGAnimatedString; the
    // class attribute is the only form that reads the same on both.
    const classes = [...row.children].map(child => child.getAttribute("class"));
    expect(classes).toEqual(["gx-graph", "gx-subject", "gx-time", "gx-author", "gx-hash"]);
  });

  it("rides the refs chips inside the subject cell, ahead of its text", async () => {
    await mount({ list: refCommits() });
    const row = host.querySelector<HTMLElement>('[data-testid="git-history-row"]');
    if (row === null) throw new Error("row missing");
    const subject = row.querySelector<HTMLElement>(".gx-subject");
    if (subject === null) throw new Error("subject missing");
    const refs = subject.querySelector<HTMLElement>('[data-testid="git-history-refs"]');
    const text = subject.querySelector<HTMLElement>(".gx-subject-text");
    if (refs === null || text === null) throw new Error("refs or subject text missing");
    // Node.DOCUMENT_POSITION_FOLLOWING: the text comes after the chips.
    expect(refs.compareDocumentPosition(text) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(refs.querySelectorAll(".gx-ref")).toHaveLength(2);
  });

  it("shows a ref name in full when it fits the label budget", async () => {
    const list = commits(2);
    const first = list[0];
    if (first !== undefined) {
      list[0] = { ...first, refs: [{ kind: "branch", name: "worktree-panel-empty-state", head: false }] };
    }
    await mount({ list });
    const chip = host.querySelector<HTMLElement>('[data-testid="git-history-refs"] .gx-ref');
    expect(chip?.querySelector(".gx-ref-name")?.textContent).toBe("worktree-panel-empty-state");
    expect(chip?.querySelector(".gx-ref-tip")?.textContent).toBe("worktree-panel-empty-state");
  });

  it("middle-truncates a long ref name so the distinguishing tail survives", async () => {
    const full = "worktree-git-explorer-refs-inline-and-a-long-slug-tail";
    const list = commits(2);
    const first = list[0];
    if (first !== undefined) {
      list[0] = { ...first, refs: [{ kind: "branch", name: full, head: false }] };
    }
    await mount({ list });
    const chip = host.querySelector<HTMLElement>('[data-testid="git-history-refs"] .gx-ref');
    const label = chip?.querySelector(".gx-ref-name")?.textContent;
    if (label === undefined || label === null) throw new Error("ref label missing");
    expect(label.length).toBeLessThanOrEqual(40);
    expect(label).toContain("...");
    expect(label.startsWith("worktree-git-explorer-r")).toBe(true);
    expect(label.endsWith("long-slug-tail")).toBe(true);
    // The hover label keeps the full name the chip no longer shows.
    expect(chip?.querySelector(".gx-ref-tip")?.textContent).toBe(full);
  });

  it("tones each ref chip by its family while keeping the raw kind", async () => {
    const list = commits(3);
    const first = list[0];
    if (first === undefined) throw new Error("list empty");
    list[0] = {
      ...first,
      refs: [
        { kind: "branch", name: "main", head: true },
        { kind: "branch", name: "feat/x", head: false },
        { kind: "branch", name: "worktree-abc", head: false },
        { kind: "tag", name: "v1.2.3", head: false },
      ],
    };
    await mount({ list });
    const chips = [...host.querySelectorAll<HTMLElement>('[data-testid="git-history-refs"] .gx-ref')];
    expect(chips.map(chip => chip.dataset.tone)).toEqual(["trunk", "feature", "other", "tag-release"]);
    // The tone names a family, not a kind: `tag` is still readable as the git
    // fact it is.
    expect(chips.map(chip => chip.dataset.refKind)).toEqual(["branch", "branch", "branch", "tag"]);
  });

  it("keeps the short hash in the last column", async () => {
    await mount();
    const row = host.querySelector<HTMLElement>('[data-testid="git-history-row"]');
    if (row === null) throw new Error("row missing");
    expect(row.lastElementChild?.className).toBe("gx-hash");
    expect(row.lastElementChild?.textContent).toBe("hash00");
  });

  it("renders a header with the five column labels in the same order", async () => {
    await mount();
    const head = host.querySelector<HTMLElement>('[data-testid="git-history-colhead"]');
    if (head === null) throw new Error("column header missing");
    const labels = [...head.children].map(cell => cell.textContent);
    expect(labels).toEqual([
      "history.col.graph",
      "history.col.subject",
      "history.col.time",
      "history.col.author",
      "history.col.hash",
    ]);
  });

  it("puts each header label in its own box so the cell can stop clipping", async () => {
    await mount();
    const cells = [...host.querySelectorAll<HTMLElement>(".gx-colhead-cell")];
    expect(cells).toHaveLength(5);
    for (const cell of cells) {
      const label = cell.querySelector<HTMLElement>(":scope > .gx-colhead-label");
      // The text lives in the inner box: the cell itself must overflow visibly
      // so the handle can straddle the column boundary, which means the cell can
      // no longer be what truncates the label.
      expect(label).not.toBeNull();
      expect(label?.textContent).not.toBe("");
    }
  });

  it("keeps each handle a child of its own header cell", async () => {
    await mount();
    for (const id of ["time", "author", "hash"]) {
      const handle = host.querySelector<HTMLElement>(`[data-testid="gx-col-handle-${id}"]`);
      if (handle === null) throw new Error(`handle ${id} missing`);
      const cell = handle.parentElement;
      expect(cell?.className).toContain("gx-colhead-cell");
      expect(cell?.className).toContain(`gx-colhead-${id}`);
      // The handle is a sibling of the label, not a wrapper around it: the cell's
      // own box is what the handle is positioned against.
      expect(handle.previousElementSibling?.className).toBe("gx-colhead-label");
    }
  });

  it("keeps the header out of the scrolling container", async () => {
    await mount();
    const head = host.querySelector<HTMLElement>('[data-testid="git-history-colhead"]');
    const scroll = host.querySelector<HTMLElement>('[data-testid="git-history-scroll"]');
    if (head === null || scroll === null) throw new Error("header or scroller missing");
    expect(scroll.contains(head)).toBe(false);
  });

  it("renders no header when the list is empty, leaving the empty state alone", async () => {
    await mount({ list: [] });
    expect(host.querySelector('[data-testid="git-history-colhead"]')).toBeNull();
    expect(host.querySelector(".gx-empty")).not.toBeNull();
  });

  it("exposes one separator per resizable column, with its bounds", async () => {
    await mount();
    for (const id of ["time", "author", "hash"]) {
      const separator = handle(id);
      expect(separator.getAttribute("role")).toBe("separator");
      expect(separator.getAttribute("aria-orientation")).toBe("vertical");
      expect(separator.tabIndex).toBe(0);
      expect(separator.getAttribute("aria-valuemin")).not.toBeNull();
      expect(separator.getAttribute("aria-valuemax")).not.toBeNull();
      expect(separator.getAttribute("aria-valuenow")).not.toBeNull();
    }
    // The graph and the subject are not resizable, so they carry no handle.
    expect(host.querySelector('[data-testid="gx-col-handle-graph"]')).toBeNull();
    expect(host.querySelector('[data-testid="gx-col-handle-subject"]')).toBeNull();
  });

  it("starts every column on its shipped default", async () => {
    await mount();
    expect(columnWidth("time")).toBe(`${String(DEFAULT_HISTORY_COLUMN_WIDTHS.time)}px`);
    expect(columnWidth("author")).toBe(`${String(DEFAULT_HISTORY_COLUMN_WIDTHS.author)}px`);
    expect(columnWidth("hash")).toBe(`${String(DEFAULT_HISTORY_COLUMN_WIDTHS.hash)}px`);
  });

  it("keeps the graph column wide enough for its header label", async () => {
    // A linear history is one lane, so the lane arithmetic alone would ask for
    // 12px and the header label would be truncated to "图.." in every ordinary
    // repository. The floor is the label's width, not the lane count's.
    await mount();
    expect(columnWidth("graph")).toBe("36px");
  });

  it("nudges a column by one step on the bare arrows", async () => {
    const store = memoryStorage();
    await mount({ storage: store });
    const start = DEFAULT_HISTORY_COLUMN_WIDTHS.time;
    const event = await pressOn("time", "ArrowRight");
    expect(event.defaultPrevented).toBe(true);
    expect(columnWidth("time")).toBe(`${String(start + HISTORY_COLUMN_STEP)}px`);
    await pressOn("time", "ArrowLeft");
    expect(columnWidth("time")).toBe(`${String(start)}px`);
  });

  it("parks a column on its bounds with Home and End", async () => {
    await mount({ storage: memoryStorage() });
    await pressOn("author", "Home");
    expect(columnWidth("author")).toBe("56px");
    await pressOn("author", "End");
    expect(columnWidth("author")).toBe("200px");
  });

  it("restores a column's default on Delete and Backspace", async () => {
    const store = memoryStorage({ [HISTORY_COLUMNS_KEY]: JSON.stringify({ hash: 100 }) });
    await mount({ storage: store });
    expect(columnWidth("hash")).toBe("100px");
    await pressOn("hash", "Delete");
    expect(columnWidth("hash")).toBe(`${String(DEFAULT_HISTORY_COLUMN_WIDTHS.hash)}px`);
    expect(store.getItem(HISTORY_COLUMNS_KEY)).toBeNull();
  });

  it("updates the accessible value when a column is reset by double-click", async () => {
    const store = memoryStorage({ [HISTORY_COLUMNS_KEY]: JSON.stringify({ time: 120, hash: 100 }) });
    await mount({ storage: store });
    const separator = handle("time");
    await act(async () => separator.dispatchEvent(new MouseEvent("dblclick", { bubbles: true })));
    await act(async () => {
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    });
    expect(columnWidth("time")).toBe("84px");
    expect(separator.getAttribute("aria-valuenow")).toBe("84");
    expect(store.getItem(HISTORY_COLUMNS_KEY)).toBe(JSON.stringify({ hash: 100 }));
  });

  it("resets only the column whose handle was pressed", async () => {
    const store = memoryStorage({ [HISTORY_COLUMNS_KEY]: JSON.stringify({ time: 120, hash: 100 }) });
    await mount({ storage: store });
    await pressOn("hash", "Delete");
    expect(columnWidth("hash")).toBe(`${String(DEFAULT_HISTORY_COLUMN_WIDTHS.hash)}px`);
    // The handle speaks for one column, so the neighbour keeps the width the
    // user gave it.
    expect(columnWidth("time")).toBe("120px");
    expect(store.getItem(HISTORY_COLUMNS_KEY)).toBe(JSON.stringify({ time: 120 }));
  });

  it("leaves modified chords and unrelated keys to the host", async () => {
    await mount({ storage: memoryStorage() });
    const before = columnWidth("time");
    const chorded = await pressOn("time", "ArrowRight", { ctrlKey: true });
    expect(chorded.defaultPrevented).toBe(false);
    const shifted = await pressOn("time", "ArrowRight", { shiftKey: true });
    expect(shifted.defaultPrevented).toBe(false);
    const typed = await pressOn("time", "a");
    expect(typed.defaultPrevented).toBe(false);
    expect(columnWidth("time")).toBe(before);
  });

  it("persists a keyboard nudge so the next mount reads it back", async () => {
    const store = memoryStorage();
    await mount({ storage: store });
    await pressOn("time", "ArrowRight");
    expect(store.getItem(HISTORY_COLUMNS_KEY)).toBe(JSON.stringify({ time: DEFAULT_HISTORY_COLUMN_WIDTHS.time + HISTORY_COLUMN_STEP }));
    await act(async () => root.unmount());
    root = createRoot(host);
    await mount({ storage: store });
    expect(columnWidth("time")).toBe(`${String(DEFAULT_HISTORY_COLUMN_WIDTHS.time + HISTORY_COLUMN_STEP)}px`);
  });

  it("starts from a stored width instead of the default", async () => {
    const store = memoryStorage({ [HISTORY_COLUMNS_KEY]: JSON.stringify({ time: 120, hash: 100 }) });
    await mount({ storage: store });
    expect(columnWidth("time")).toBe("120px");
    expect(columnWidth("hash")).toBe("100px");
    // A column the entry does not carry keeps following the shipped default.
    expect(columnWidth("author")).toBe(`${String(DEFAULT_HISTORY_COLUMN_WIDTHS.author)}px`);
  });

  it("drags a column edge and writes once at rest", async () => {
    const store = memoryStorage();
    await mount({ storage: store });
    const separator = handle("time");
    separator.setPointerCapture = () => undefined;
    separator.releasePointerCapture = () => undefined;

    await act(async () => {
      separator.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientX: 300, button: 0, bubbles: true }));
      separator.dispatchEvent(new PointerEvent("pointermove", { pointerId: 1, clientX: 340, bubbles: true }));
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    });
    // Moving only changes state; the store is untouched until the pointer rests.
    expect(store.getItem(HISTORY_COLUMNS_KEY)).toBeNull();
    expect(columnWidth("time")).toBe(`${String(DEFAULT_HISTORY_COLUMN_WIDTHS.time + 40)}px`);
    expect(separator.getAttribute("aria-valuenow")).toBe(String(DEFAULT_HISTORY_COLUMN_WIDTHS.time + 40));

    await act(async () => {
      separator.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1, clientX: 340, bubbles: true }));
    });
    expect(store.getItem(HISTORY_COLUMNS_KEY)).toBe(JSON.stringify({ time: DEFAULT_HISTORY_COLUMN_WIDTHS.time + 40 }));
  });

  it.each(["pointercancel", "lostpointercapture"])("restores the column on %s", async type => {
    const store = memoryStorage({ [HISTORY_COLUMNS_KEY]: JSON.stringify({ time: 120, hash: 100 }) });
    await mount({ storage: store });
    const separator = handle("time");
    separator.setPointerCapture = () => undefined;
    separator.releasePointerCapture = () => undefined;
    await act(async () => {
      separator.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientX: 300, button: 0, bubbles: true }));
      separator.dispatchEvent(new PointerEvent("pointermove", { pointerId: 1, clientX: 330, bubbles: true }));
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    });
    expect(columnWidth("time")).toBe("150px");
    await act(async () => {
      separator.dispatchEvent(new PointerEvent(type, { pointerId: 1, clientX: 330, bubbles: true }));
    });
    expect(columnWidth("time")).toBe("120px");
    expect(columnWidth("hash")).toBe("100px");
    await act(async () => {
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()));
    });
    expect(separator.getAttribute("aria-valuenow")).toBe("120");
    expect(store.getItem(HISTORY_COLUMNS_KEY)).toBe(JSON.stringify({ time: 120, hash: 100 }));
  });

  it("undoes a drag that lands back where it began instead of pinning the pixels", async () => {
    const store = memoryStorage();
    await mount({ storage: store });
    const separator = handle("time");
    separator.setPointerCapture = () => undefined;
    separator.releasePointerCapture = () => undefined;

    await act(async () => {
      separator.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientX: 300, button: 0, bubbles: true }));
      separator.dispatchEvent(new PointerEvent("pointermove", { pointerId: 1, clientX: 340, bubbles: true }));
      separator.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1, clientX: 300, bubbles: true }));
    });
    expect(columnWidth("time")).toBe(`${String(DEFAULT_HISTORY_COLUMN_WIDTHS.time)}px`);
    expect(store.getItem(HISTORY_COLUMNS_KEY)).toBeNull();
  });

  it("marks the document while a column drag is live", async () => {
    await mount({ storage: memoryStorage() });
    const separator = handle("time");
    separator.setPointerCapture = () => undefined;
    separator.releasePointerCapture = () => undefined;
    await act(async () => {
      separator.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 1, clientX: 300, button: 0, bubbles: true }));
    });
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(true);
    expect(document.body.classList.contains("dsh-resize-x")).toBe(true);
    await act(async () => {
      separator.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1, clientX: 300, bubbles: true }));
    });
    expect(document.body.classList.contains("dsh-resize-dragging")).toBe(false);
    expect(document.body.classList.contains("dsh-resize-x")).toBe(false);
  });
});

describe("the uncommitted row's resting band", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
  });

  async function mountDirty(selectedHash: string | undefined): Promise<void> {
    const list = commits(4);
    await act(async () => {
      root.render(
        createElement(HistoryPane, {
          commits: list,
          graph: list.map(() => ({ lane: 0, color: 0, merge: false, segments: [] })),
          selectedHash,
          headHash: list[0]?.hash ?? null,
          total: list.length,
          hasMore: false,
          loadingMore: false,
          loadError: undefined,
          searching: false,
          search: "",
          t,
          onSelect: () => undefined,
          onLoadMore: () => undefined,
          onSearch: () => undefined,
          workingTree: {
            groups: [
              {
                dir: "src",
                files: [{ path: "src/a.ts", status: "modified", staged: false, isDirectory: false }],
              },
            ],
            stats: new Map([["src/a.ts", { additions: 2, deletions: 1 }]]),
            fileCount: 1,
          },
          onSelectUncommitted: () => undefined,
        }),
      );
    });
  }

  it("carries its band without being selected", async () => {
    await mountDirty(undefined);
    const row = host.querySelector<HTMLElement>('[data-testid="git-uncommitted-row"]');
    if (row === null) throw new Error("uncommitted row missing");
    // The band is a resting style, not a selection effect: a row that only
    // differs once selected cannot be found while scanning the list. This pins
    // the row as unselected so nobody later swaps the band for `data-selected`.
    expect(row.dataset.selected).toBe("false");
    expect(row.classList.contains("gx-uncommitted")).toBe(true);
  });

  it("still reports selection when the working tree is the selected row", async () => {
    await mountDirty(UNCOMMITTED);
    const row = host.querySelector<HTMLElement>('[data-testid="git-uncommitted-row"]');
    if (row === null) throw new Error("uncommitted row missing");
    expect(row.dataset.selected).toBe("true");
  });
});

describe("the commit row's context menu", () => {
  let host: HTMLDivElement;
  let root: Root;
  let writeText: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    writeText = vi.fn(async (_text: string): Promise<void> => undefined);
    Object.defineProperty(window.navigator, "clipboard", { configurable: true, value: { writeText } });
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    Reflect.deleteProperty(window.navigator, "clipboard");
    setBranchKitForTest(null);
  });

  function pressKey(element: HTMLElement, key: string, init: KeyboardEventInit = {}): KeyboardEvent {
    const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init });
    element.dispatchEvent(event);
    return event;
  }

  function rightClick(element: HTMLElement, x: number, y: number): MouseEvent {
    const event = new MouseEvent("contextmenu", {
      bubbles: true,
      cancelable: true,
      clientX: x,
      clientY: y,
      button: 2,
    });
    element.dispatchEvent(event);
    return event;
  }

  function commitRows(): HTMLElement[] {
    return Array.from(host.querySelectorAll<HTMLElement>('[data-testid="git-history-row"]'));
  }

  function menu(): HTMLElement | undefined {
    return host.querySelector<HTMLElement>('[data-testid="gx-commit-menu"]') ?? undefined;
  }

  function menuItem(action: string): HTMLElement {
    const item = host.querySelector<HTMLElement>(`[data-testid="gx-commit-menu-item"][data-action="${action}"]`);
    if (item === null) throw new Error(`menu item ${action} missing`);
    return item;
  }

  async function mountPane(
    options: { rows?: number; dirty?: boolean; selectedHash?: string } = {},
  ): Promise<{
    onCommitMenu: ReturnType<typeof vi.fn>;
    onSelect: ReturnType<typeof vi.fn>;
    onSelectUncommitted: ReturnType<typeof vi.fn>;
    scroll: HTMLElement;
  }> {
    const list = commits(options.rows ?? 6);
    const onCommitMenu = vi.fn();
    const onSelect = vi.fn();
    const onSelectUncommitted = vi.fn();
    await act(async () => {
      root.render(
        createElement(HistoryPane, {
          commits: list,
          graph: list.map(() => ({ lane: 0, color: 0, merge: false, segments: [] })),
          selectedHash: options.selectedHash,
          headHash: list[0]?.hash ?? null,
          total: list.length,
          hasMore: false,
          loadingMore: false,
          loadError: undefined,
          searching: false,
          search: "",
          t,
          onSelect,
          onLoadMore: () => undefined,
          onSearch: () => undefined,
          onCommitMenu,
          ...(options.dirty === true
            ? {
                workingTree: {
                  groups: [
                    {
                      dir: "src",
                      files: [{ path: "src/a.ts", status: "modified", staged: false, isDirectory: false }],
                    },
                  ],
                  stats: new Map([["src/a.ts", { additions: 1, deletions: 1 }]]),
                  fileCount: 1,
                },
                onSelectUncommitted,
              }
            : {}),
        }),
      );
    });
    const scroll = host.querySelector<HTMLElement>('[data-testid="git-history-scroll"]');
    if (scroll === null) throw new Error("history scroll container missing");
    return { onCommitMenu, onSelect, onSelectUncommitted, scroll };
  }

  it("reports the right-clicked commit with the pointer position", async () => {
    const { onCommitMenu } = await mountPane({ selectedHash: "hash00" });
    const target = commitRows()[2];
    if (target === undefined) throw new Error("third commit row missing");

    await act(async () => {
      rightClick(target, 140, 72);
    });

    expect(onCommitMenu).toHaveBeenCalledTimes(1);
    expect(onCommitMenu.mock.calls[0]?.[0]).toEqual({ hash: "hash02", subject: "subject 2" });
    expect(onCommitMenu.mock.calls[0]?.[1]).toEqual({ x: 140, y: 72 });
    expect(onCommitMenu.mock.calls[0]?.[2]).toBe(target);
    // The row under the pointer is the keyboard's place from then on; the view
    // turns the same callback into the selection the detail pane follows.
    expect(target.dataset.cursor).toBe("true");
  });

  it("opens on Shift+F10 from a focused row", async () => {
    const { onCommitMenu } = await mountPane();
    const target = commitRows()[3];
    if (target === undefined) throw new Error("fourth commit row missing");
    target.focus();

    await act(async () => {
      pressKey(target, "F10", { shiftKey: true });
    });

    expect(onCommitMenu).toHaveBeenCalledTimes(1);
    expect(onCommitMenu.mock.calls[0]?.[0]).toEqual({ hash: "hash03", subject: "subject 3" });
    expect(onCommitMenu.mock.calls[0]?.[2]).toBe(target);
  });

  it("opens on the ContextMenu key", async () => {
    const { onCommitMenu } = await mountPane();
    const target = commitRows()[1];
    if (target === undefined) throw new Error("second commit row missing");
    target.focus();

    await act(async () => {
      pressKey(target, "ContextMenu");
    });

    expect(onCommitMenu.mock.calls[0]?.[0]).toEqual({ hash: "hash01", subject: "subject 1" });
  });

  it("opens for the cursor row when the list itself has focus", async () => {
    const { onCommitMenu, scroll } = await mountPane({ selectedHash: "hash02" });
    scroll.focus();

    await act(async () => {
      pressKey(scroll, "F10", { shiftKey: true });
    });

    expect(onCommitMenu).toHaveBeenCalledTimes(1);
    expect(onCommitMenu.mock.calls[0]?.[0]).toEqual({ hash: "hash02", subject: "subject 2" });
    expect(commitRows()[2]?.dataset.cursor).toBe("true");
  });

  it("leaves the working-tree row without a menu and without moving the selection", async () => {
    const { onCommitMenu, onSelect, onSelectUncommitted, scroll } = await mountPane({
      dirty: true,
      selectedHash: "hash00",
    });
    const row = host.querySelector<HTMLElement>('[data-testid="git-uncommitted-row"]');
    if (row === null) throw new Error("uncommitted row missing");

    const event = rightClick(row, 40, 40);
    expect(event.defaultPrevented).toBe(false);
    expect(onCommitMenu).not.toHaveBeenCalled();
    expect(onSelect).not.toHaveBeenCalled();
    expect(onSelectUncommitted).not.toHaveBeenCalled();

    // The keyboard cannot reach a menu there either: Home parks the cursor on
    // the working tree, and Shift+F10 must not open anything for it.
    await act(async () => {
      pressKey(scroll, "Home");
    });
    await act(async () => {
      pressKey(scroll, "F10", { shiftKey: true });
    });
    expect(onCommitMenu).not.toHaveBeenCalled();
  });

  function viewCommit(hash: string, subject: string, refs: readonly GitRef[] = []): GitCommitNode {
    return { hash, parents: [], author: "Alice", time: 1_700_000_000, subject, refs };
  }

  function viewSnapshot(hashes: readonly string[], refs: Readonly<Record<string, readonly GitRef[]>> = {}): GitSnapshot {
    return {
      root: "/repo",
      isRepository: true,
      head: { hash: hashes[0] ?? "", branch: "main", detached: false, ahead: 0, behind: 0 },
      branches: [],
      changes: [],
      stats: [],
      status: "",
      commits: hashes.map(hash => viewCommit(hash, `subject ${hash}`, refs[hash] ?? [])),
      lanes: [],
      remotes: [],
      counts: { commits: hashes.length, branches: 0, changes: 0 },
    };
  }

  interface RemoteHarness {
    readonly face: GitRemoteFace;
    readonly snapshotCalls: () => number;
    readonly commitCalls: () => readonly string[];
  }

  function remoteHarness(
    options: {
      hashes?: readonly string[];
      snapshots?: readonly (readonly string[])[];
      refs?: Readonly<Record<string, readonly GitRef[]>>;
    } = {},
  ): RemoteHarness {
    const queued = [...(options.snapshots ?? [])];
    let snapshots = 0;
    const requested: string[] = [];
    const face = {
      snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => {
        snapshots += 1;
        const hashes = queued.shift() ?? options.hashes ?? ["hash00", "hash01", "hash02"];
        return { ok: true, value: { ok: true, snapshot: viewSnapshot(hashes, options.refs) } };
      }),
      query: vi.fn(
        async (): Promise<RemoteResult<GitQueryResult>> => ({
          ok: true,
          value: { ok: true, page: { commits: [], lanes: [], hasMore: false } },
        }),
      ),
      commit: vi.fn(async (request: { readonly hash: string }) => {
        requested.push(request.hash);
        return {
          ok: true as const,
          value: { ok: false as const, error: { code: "not-implemented", message: "not-implemented" } },
        };
      }),
      branches: vi.fn(),
      switchBranch: vi.fn(),
      show: vi.fn(),
    } as unknown as GitRemoteFace;
    return { face, snapshotCalls: () => snapshots, commitCalls: () => requested };
  }

  async function mountView(face: GitRemoteFace): Promise<void> {
    const View = createGitExplorerView({
      workbench: { version: 1, currentSessionId: () => "s1" },
      version: 1,
      t,
      remote: () => face,
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });
  }

  it("selects the right-clicked commit and opens the menu at the pointer", async () => {
    const harness = remoteHarness();
    await mountView(harness.face);
    const target = commitRows()[1];
    if (target === undefined) throw new Error("second commit row missing");

    await act(async () => {
      rightClick(target, 210, 96);
    });

    expect(menu()).toBeDefined();
    expect(menu()?.textContent).toContain("commit.menu.copyHash");
    // The menu is a sibling of the list, not a child of the row's button: a row
    // is one interactive element and cannot host another.
    expect(target.contains(menu() ?? null)).toBe(false);
    expect(target.dataset.selected).toBe("true");
    expect(target.dataset.cursor).toBe("true");
    expect(harness.commitCalls()).toContain("hash01");
  });

  it("copies the full hash without refreshing the repository or moving the selection", async () => {
    const harness = remoteHarness();
    await mountView(harness.face);
    const snapshotCalls = harness.snapshotCalls();
    const target = commitRows()[1];
    if (target === undefined) throw new Error("second commit row missing");
    await act(async () => {
      rightClick(target, 210, 96);
    });
    const detailCalls = harness.commitCalls().length;

    await act(async () => {
      menuItem("commit.copy.hash").dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith("hash01");
    expect(menu()).toBeUndefined();
    expect(harness.snapshotCalls()).toBe(snapshotCalls);
    expect(harness.commitCalls().length).toBe(detailCalls);
    expect(target.dataset.selected).toBe("true");
  });

  it("copies the subject as git reported it", async () => {
    const harness = remoteHarness();
    await mountView(harness.face);
    const target = commitRows()[2];
    if (target === undefined) throw new Error("third commit row missing");
    await act(async () => {
      rightClick(target, 10, 10);
    });

    await act(async () => {
      menuItem("commit.copy.subject").dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith("subject hash02");
  });

  it("closes on Escape and returns focus to the row", async () => {
    const harness = remoteHarness();
    await mountView(harness.face);
    const target = commitRows()[1];
    if (target === undefined) throw new Error("second commit row missing");
    await act(async () => {
      rightClick(target, 30, 30);
    });
    expect(document.activeElement).not.toBe(target);

    await act(async () => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    });

    expect(menu()).toBeUndefined();
    expect(document.activeElement).toBe(target);
  });

  it("closes on a click outside and returns focus to the row", async () => {
    const harness = remoteHarness();
    await mountView(harness.face);
    const target = commitRows()[1];
    if (target === undefined) throw new Error("second commit row missing");
    await act(async () => {
      rightClick(target, 30, 30);
    });
    expect(menu()).toBeDefined();

    await act(async () => {
      document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    });

    expect(menu()).toBeUndefined();
    expect(document.activeElement).toBe(target);
  });

  it("returns focus to the list when the row left the page under the open menu", async () => {
    const harness = remoteHarness({ snapshots: [["hash00", "hash01", "hash02"], ["hash00", "hash02"]] });
    await mountView(harness.face);
    const target = commitRows()[1];
    if (target === undefined) throw new Error("second commit row missing");
    await act(async () => {
      rightClick(target, 30, 30);
    });

    const refresh = host.querySelector<HTMLElement>('[aria-label="head.refresh"]');
    if (refresh === null) throw new Error("refresh button missing");
    await act(async () => {
      refresh.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(commitRows()).toHaveLength(2);
    expect(target.isConnected).toBe(false);

    await act(async () => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    });

    expect(menu()).toBeUndefined();
    expect(document.activeElement).toBe(host.querySelector('[data-testid="git-history-scroll"]'));
  });

  it("hands the host Menu the pointer anchor and the same two rows", async () => {
    const seen: HostMenuProps[] = [];
    const FakeMenu: ComponentType<HostMenuProps> = props => {
      seen.push(props);
      return createElement(
        "div",
        { "data-testid": "fake-host-menu" },
        (props.items ?? []).map(item =>
          createElement(
            "button",
            {
              key: item.id,
              type: "button",
              "data-testid": "fake-host-menu-item",
              "data-action": item.id,
              onClick: () => props.onSelect?.(item.id),
            },
            item.label,
          ),
        ),
      );
    };
    setBranchKitForTest({ Menu: FakeMenu });
    const harness = remoteHarness();
    await mountView(harness.face);
    const target = commitRows()[1];
    if (target === undefined) throw new Error("second commit row missing");

    await act(async () => {
      rightClick(target, 210, 96);
    });

    const props = seen.at(-1);
    if (props === undefined) throw new Error("host Menu never rendered");
    expect(props.contextual).toBe(true);
    expect(props.portal).toBe(true);
    expect(props.autoFocus).toBe(true);
    expect(props.anchorPoint).toEqual({ x: 210, y: 96 });
    expect(props.getAnchorRect?.()?.x).toBe(210);
    expect(props.items?.map(item => item.id)).toEqual(["commit.copy.hash", "commit.copy.subject"]);

    await act(async () => {
      props.onSelect?.("commit.copy.subject");
      await Promise.resolve();
    });
    expect(writeText).toHaveBeenCalledWith("subject hash01");
  });

  it("falls back to the selection command when the async clipboard refuses", async () => {
    writeText.mockRejectedValueOnce(new Error("denied"));
    let copied: string | undefined;
    const execCommand = vi.fn(() => {
      copied = document.querySelector("textarea")?.value;
      return true;
    });
    Object.defineProperty(document, "execCommand", { configurable: true, value: execCommand });
    const harness = remoteHarness();
    await mountView(harness.face);
    const target = commitRows()[1];
    if (target === undefined) throw new Error("second commit row missing");
    await act(async () => {
      rightClick(target, 30, 30);
    });

    await act(async () => {
      menuItem("commit.copy.hash").dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(execCommand).toHaveBeenCalledWith("copy");
    expect(copied).toBe("hash01");
  });

  it("copies a tag name from the chip menu through the same clipboard path", async () => {
    const harness = remoteHarness({ refs: { hash01: [{ kind: "tag", name: "v1.0.0", head: false }] } });
    await mountView(harness.face);
    const snapshotCalls = harness.snapshotCalls();
    const target = commitRows()[1];
    const chip = target?.querySelector<HTMLElement>('.gx-ref[data-ref-kind="tag"]');
    if (target === undefined || chip === null || chip === undefined) throw new Error("tag chip missing");

    await act(async () => {
      rightClick(chip, 210, 96);
    });

    expect(menu()?.textContent).toContain("ref.menu.copyTag");
    // The gesture names a ref, not a commit: it must not move the selection.
    expect(target.dataset.selected).toBe("false");

    await act(async () => {
      menuItem("ref.copyTag").dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith("v1.0.0");
    expect(menu()).toBeUndefined();
    expect(harness.snapshotCalls()).toBe(snapshotCalls);
    expect(target.dataset.selected).toBe("false");
  });
});

describe("the ref chip's context menu", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
  });

  /** One row carrying all three chip kinds plus a row with none. */
  function taggedCommits(): GitCommitNode[] {
    return [
      {
        hash: "hash00",
        parents: [],
        author: "Alice",
        time: 1_700_000_000,
        subject: "release",
        refs: [
          { kind: "tag", name: "v1.0.0", head: false },
          { kind: "branch", name: "main", head: true },
          { kind: "remote", name: "origin/main", head: false },
        ],
      },
      { hash: "hash01", parents: [], author: "Alice", time: 1_699_999_000, subject: "plain", refs: [] },
    ];
  }

  async function mountPane(): Promise<{ onRefMenu: ReturnType<typeof vi.fn>; onCommitMenu: ReturnType<typeof vi.fn> }> {
    const list = taggedCommits();
    const onRefMenu = vi.fn();
    const onCommitMenu = vi.fn();
    await act(async () => {
      root.render(
        createElement(HistoryPane, {
          commits: list,
          graph: list.map(() => ({ lane: 0, color: 0, merge: false, segments: [] })),
          selectedHash: undefined,
          headHash: list[0]?.hash ?? null,
          total: list.length,
          hasMore: false,
          loadingMore: false,
          loadError: undefined,
          searching: false,
          search: "",
          t,
          onSelect: () => undefined,
          onLoadMore: () => undefined,
          onSearch: () => undefined,
          onCommitMenu,
          onRefMenu,
        }),
      );
    });
    return { onRefMenu, onCommitMenu };
  }

  function rightClick(element: HTMLElement, x: number, y: number): MouseEvent {
    const event = new MouseEvent("contextmenu", {
      bubbles: true,
      cancelable: true,
      clientX: x,
      clientY: y,
      button: 2,
    });
    element.dispatchEvent(event);
    return event;
  }

  function chip(kind: string): HTMLElement {
    const found = host.querySelector<HTMLElement>(`[data-testid="git-history-refs"] .gx-ref[data-ref-kind="${kind}"]`);
    if (found === null) throw new Error(`${kind} chip missing`);
    return found;
  }

  it("reports the right-clicked chip's kind and name instead of the commit", async () => {
    const { onRefMenu, onCommitMenu } = await mountPane();

    await act(async () => {
      rightClick(chip("tag"), 160, 80);
    });

    expect(onRefMenu).toHaveBeenCalledTimes(1);
    expect(onRefMenu.mock.calls[0]?.[0]).toEqual({ kind: "tag", name: "v1.0.0", current: false });
    expect(onRefMenu.mock.calls[0]?.[1]).toEqual({ x: 160, y: 80 });
    expect(onCommitMenu).not.toHaveBeenCalled();
  });

  it("names a branch chip as the current branch when HEAD is on it", async () => {
    const { onRefMenu } = await mountPane();

    await act(async () => {
      rightClick(chip("branch"), 10, 10);
    });

    expect(onRefMenu.mock.calls[0]?.[0]).toEqual({ kind: "branch", name: "main", current: true });
  });

  it("names a remote chip with the remote kept in the name", async () => {
    const { onRefMenu } = await mountPane();

    await act(async () => {
      rightClick(chip("remote"), 10, 10);
    });

    expect(onRefMenu.mock.calls[0]?.[0]).toEqual({ kind: "remote", name: "origin/main", current: false });
  });

  it("keeps the full ref name on the chip for the menu, not the truncated label", async () => {
    const full = "worktree-git-explorer-refs-inline-and-a-long-slug-tail";
    const list: GitCommitNode[] = [
      { hash: "hash00", parents: [], author: "Alice", time: 1_700_000_000, subject: "release", refs: [{ kind: "tag", name: full, head: false }] },
    ];
    const onRefMenu = vi.fn();
    await act(async () => {
      root.render(
        createElement(HistoryPane, {
          commits: list,
          graph: list.map(() => ({ lane: 0, color: 0, merge: false, segments: [] })),
          selectedHash: undefined,
          headHash: "hash00",
          total: 1,
          hasMore: false,
          loadingMore: false,
          loadError: undefined,
          searching: false,
          search: "",
          t,
          onSelect: () => undefined,
          onLoadMore: () => undefined,
          onSearch: () => undefined,
          onCommitMenu: () => undefined,
          onRefMenu,
        }),
      );
    });
    const target = host.querySelector<HTMLElement>('.gx-ref[data-ref-kind="tag"]');
    if (target === null) throw new Error("tag chip missing");
    expect(target.dataset.refName).toBe(full);

    await act(async () => {
      rightClick(target, 20, 20);
    });

    expect(onRefMenu.mock.calls[0]?.[0]).toMatchObject({ kind: "tag", name: full });
  });

  it("keeps the commit menu for a right-click on the row's blank area", async () => {
    const { onRefMenu, onCommitMenu } = await mountPane();
    const row = host.querySelector<HTMLElement>('[data-testid="git-history-row"]');
    const subjectText = row?.querySelector<HTMLElement>(".gx-subject-text");
    if (row === null || subjectText === null || subjectText === undefined) throw new Error("row or subject text missing");

    await act(async () => {
      rightClick(subjectText, 240, 30);
    });

    expect(onRefMenu).not.toHaveBeenCalled();
    expect(onCommitMenu).toHaveBeenCalledTimes(1);
    expect(onCommitMenu.mock.calls[0]?.[0]).toEqual({ hash: "hash00", subject: "release" });
  });

  it("keeps Shift+F10 on the commit menu, because the keyboard has no chip under it", async () => {
    const { onRefMenu, onCommitMenu } = await mountPane();
    const row = host.querySelector<HTMLElement>('[data-testid="git-history-row"]');
    if (row === null) throw new Error("row missing");
    row.focus();

    // The chip that happens to be focused or hovered is not where the keyboard
    // gesture points: the row is.
    await act(async () => {
      row.dispatchEvent(new KeyboardEvent("keydown", { key: "F10", shiftKey: true, bubbles: true, cancelable: true }));
    });

    expect(onRefMenu).not.toHaveBeenCalled();
    expect(onCommitMenu).toHaveBeenCalledTimes(1);
    expect(onCommitMenu.mock.calls[0]?.[0]).toEqual({ hash: "hash00", subject: "release" });
  });
});
