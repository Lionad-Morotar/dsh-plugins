/**
 * The block widget that paints one GFM table in reading mode.
 *
 * Typing inside a rendered table is not possible by design: the source is the
 * single editable surface, and the planner shows it as soon as the selection
 * touches the table. The widget therefore has one job besides painting — turn a
 * click on a cell into a selection on that cell's first character, so the table
 * opens for editing where the reader pointed instead of only from the keyboard.
 *
 * Cells reuse the same inline scanner as the editor (`planInline`), which is
 * what keeps `**bold**`, backticks and link labels inside a table consistent
 * with the same marks in a paragraph.
 *
 * Besides painting, the widget carries the column-width gesture: the colgroup
 * applies the widths the host injected, and every header edge carries a strip
 * a reader can drag or key. The widget owns the gesture's DOM only;
 * persistence is the host's, through the `onWidthChange` callback.
 */
import { WidgetType, type EditorView } from "@codemirror/view";

import { CLASS_NAMES } from "./classes.ts";
import { planInline } from "./decorations.ts";
import { clampTableColumnWidth, columnKeyAction } from "./table-widths.ts";
import type { TableAlignment, TableBlock, TableCell, TableRow } from "./tables.ts";

/** The width a drag starts from when neither the store nor layout gives one. */
const FALLBACK_COLUMN_WIDTH = 120;

/** The store's own bounds, read back through its clamp so they cannot drift. */
const MIN_TABLE_COLUMN_WIDTH = clampTableColumnWidth(0);
const MAX_TABLE_COLUMN_WIDTH = clampTableColumnWidth(Number.MAX_SAFE_INTEGER);

/** ASCII punctuation, the characters a Markdown backslash may escape. */
function isAsciiPunctuation(char: string): boolean {
  const code = char.codePointAt(0) ?? 0;
  return (
    (code >= 33 && code <= 47) ||
    (code >= 58 && code <= 64) ||
    (code >= 91 && code <= 96) ||
    (code >= 123 && code <= 126)
  );
}

/**
 * Resolve the backslash escapes GFM processes outside code spans.
 * @param text - raw source text.
 * @returns the text a reader should see.
 */
function unescapeMarkdown(text: string): string {
  let result = "";
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index] ?? "";
    const next = text[index + 1] ?? "";
    if (char === "\\" && next !== "" && isAsciiPunctuation(next)) {
      result += next;
      index += 1;
      continue;
    }
    result += char;
  }
  return result;
}

/** The CSS `text-align` value a column declares, if any. */
function textAlign(alignment: TableAlignment): string | undefined {
  return alignment === "none" ? undefined : alignment;
}

/**
 * A stable fingerprint of injected widths: index-sorted `index:width` pairs.
 *
 * Key order in a record literal carries no meaning, so sorting by index is
 * what keeps two literals describing the same table from reading as two
 * different fingerprints.
 */
function widthsFingerprint(widths: Readonly<Record<number, number>>): string {
  return Object.keys(widths)
    .map(Number)
    .sort((left, right) => left - right)
    .map(index => `${String(index)}:${String(widths[index])}`)
    .join("|");
}

/** One draggable column edge: the strip, its column, and the cell it sits in. */
interface ColumnEdge {
  readonly index: number;
  readonly handle: HTMLDivElement;
  readonly col: HTMLTableColElement;
  readonly cell: HTMLTableCellElement;
}

/** One platform's handle-gesture wiring: the same drag on its event set. */
interface GestureEvents {
  /** The press that starts the gesture, listened for on the handle. */
  readonly start: string;
  /** The moves that paint it, listened for on the document. */
  readonly move: string;
  /** The release that rests it. */
  readonly end: string;
  /** The platform's cancel signal, when it has one. */
  readonly cancel: string | null;
  /** Grab the pointer for the gesture's life, when the platform allows it. */
  readonly capture: (handle: HTMLElement, event: PointerEvent) => void;
}

/**
 * Pointer events with capture: a finger or a pen drags an edge as well as a
 * mouse does, and capture keeps the gesture alive after the pointer leaves
 * the strip. `setPointerCapture` is guarded because hosts exist that ship
 * the event without the capture half of the API.
 */
const POINTER_GESTURE: GestureEvents = {
  start: "pointerdown",
  move: "pointermove",
  end: "pointerup",
  cancel: "pointercancel",
  capture: (handle, event) => {
    if (typeof handle.setPointerCapture !== "function") return;
    try {
      handle.setPointerCapture(event.pointerId);
    } catch {
      // A pointer already gone has nothing to capture; the document
      // listeners still carry the gesture.
    }
  },
};

/** Mouse events: the whole gesture on the platform's baseline event set. */
const MOUSE_GESTURE: GestureEvents = {
  start: "mousedown",
  move: "mousemove",
  end: "mouseup",
  cancel: null,
  capture: () => {},
};

export class TableWidget extends WidgetType {
  /** Identity fingerprint: the table's source plus the widths injected this build. */
  private readonly key: string;

  /** The host's options, defaulted: storage is the host's job, not this widget's. */
  private readonly options: Required<TableWidget.Options>;

  /**
   * The editor that mounted this widget's DOM. Width writes reflow this
   * widget's own DOM without touching the document, so the editor is kept for
   * the re-measure ask below; null before the first mount and in tests.
   */
  private view: EditorView | null = null;

  /**
   * @param table - the parsed table, in document coordinates.
   * @param text - the whole document, for cell slices and inline scanning.
   * @param options - injected widths and the drag-rest callback; all optional.
   */
  constructor(
    private readonly table: TableBlock,
    private readonly text: string,
    options: TableWidget.Options = {},
  ) {
    super();
    this.options = {
      widths: options.widths ?? {},
      onWidthChange: options.onWidthChange ?? (() => {}),
    };
    this.key = `${String(table.from)}:${String(table.to)}:${text.slice(table.from, table.to)}:${widthsFingerprint(this.options.widths)}`;
  }

  /**
   * Content fingerprint, the injected widths included: CodeMirror reuses a
   * widget's DOM while `eq` holds, and a decoration pass that re-read the
   * store with new widths must rebuild, not repaint the stale widths.
   */
  override eq(other: WidgetType): boolean {
    return other instanceof TableWidget && other.key === this.key;
  }

  /**
   * The widget handles its own pointer events; letting CodeMirror also treat a
   * click as a selection gesture would fight the cell mapping below.
   */
  override ignoreEvent(): boolean {
    return true;
  }

  override toDOM(view: EditorView): HTMLElement {
    this.view = view;
    const wrap = document.createElement("div");
    wrap.className = "fmd-table-block";
    wrap.dataset.testid = "fs-md-table";
    wrap.append(this.buildTable());
    wrap.addEventListener("mousedown", event => {
      this.revealSource(event, view);
    });
    return wrap;
  }

  /**
   * Adopt the live DOM when a landed write reran the pass and handed this
   * widget a new identity.
   *
   * The widths live in the colgroup alone, so syncing it is the whole adopt;
   * every other node keeps its listeners, and a handle the keyboard focused
   * stays the focused one instead of being replaced by an unfocused twin.
   * @param dom - the DOM the previous widget built.
   * @param view - the editor that owns it now.
   * @returns true, the DOM is adopted rather than rebuilt.
   */
  override updateDOM(dom: HTMLElement, view: EditorView): boolean {
    this.view = view;
    dom.querySelectorAll<HTMLTableColElement>("colgroup col").forEach((col, index) => {
      const width = this.options.widths[index];
      col.style.width = typeof width === "number" && Number.isFinite(width) ? `${width}px` : "";
    });
    return true;
  }

  /**
   * Move the selection into the cell under the pointer.
   *
   * The dispatch is enough to remove the widget: decorations are recomputed
   * from the selection, and a table the selection touches is shown as source.
   * @param event - the widget's mousedown event.
   * @param view - the editor that owns this widget.
   */
  private revealSource(event: MouseEvent, view: EditorView): void {
    if (event.button !== 0) return;
    const target = event.target instanceof Element ? event.target : null;
    // A press on a column handle is a width gesture, not a place in the
    // source. The handle stops the event itself; this second check is for the
    // path that reaches the wrapper anyway.
    if (target !== null && target.closest("[data-testid=fs-md-col-handle]") !== null) return;
    const cell = target?.closest<HTMLElement>("[data-fmd-pos]");
    const position = cell?.dataset.fmdPos;
    if (position === undefined) return;
    event.preventDefault();
    view.dispatch({ selection: { anchor: Number(position) } });
    view.focus();
  }

  /** Paint the table: a colgroup, one header row, then the body rows GFM normalized. */
  private buildTable(): HTMLTableElement {
    const table = document.createElement("table");
    table.className = "fmd-table";
    table.append(this.buildColgroup());
    const head = document.createElement("thead");
    const headerRow = this.buildRow("th", this.table.header);
    head.append(headerRow);
    table.append(head);
    this.mountHandles(table, headerRow);
    if (this.table.rows.length > 0) {
      const body = document.createElement("tbody");
      for (const row of this.table.rows) body.append(this.buildRow("td", row));
      table.append(body);
    }
    return table;
  }

  /**
   * One col per column, carrying the widths the host injected. A column with
   * no width keeps no inline rule: it follows the table's own content layout.
   */
  private buildColgroup(): HTMLTableColElement {
    const colgroup = document.createElement("colgroup");
    const columns = this.table.header.cells.length;
    for (let index = 0; index < columns; index += 1) {
      const col = document.createElement("col");
      const width = this.options.widths[index];
      if (typeof width === "number" && Number.isFinite(width)) col.style.width = `${width}px`;
      colgroup.append(col);
    }
    return colgroup;
  }

  /**
   * Put a resize handle on every header edge, the table's own right edge
   * included: the last edge has no neighbour to give to or take from, so
   * moving it is the table's own width that follows, which shrink-to-fit
   * renders without touching any other column.
   */
  private mountHandles(table: HTMLTableElement, headerRow: HTMLTableRowElement): void {
    const columns = this.table.header.cells.length;
    if (columns < 1) return;
    const cols = table.querySelectorAll<HTMLTableColElement>("colgroup col");
    for (let index = 0; index < columns; index += 1) {
      const col = cols[index];
      const cell = headerRow.cells[index];
      if (col === undefined || cell === undefined) continue;
      cell.append(this.buildHandle({ index, col, cell }));
    }
  }

  /**
   * The strip on one column's right edge. It is a width gesture, never a cell
   * press: its mousedown is stopped here and at the wrapper, so the table
   * opens for editing only from its cells.
   */
  private buildHandle(edge: Omit<ColumnEdge, "handle">): HTMLDivElement {
    const { index, col, cell } = edge;
    const handle = document.createElement("div");
    handle.className = "fmd-table-col-handle";
    handle.dataset.testid = "fs-md-col-handle";
    handle.dataset.colIndex = String(index);
    handle.tabIndex = 0;
    handle.setAttribute("role", "separator");
    handle.setAttribute("aria-orientation", "vertical");
    // A screen reader has to say which column and what width before the
    // gesture means anything; the injected width is the one this mount
    // painted, and the fallback stands in when nobody set one.
    const label = `列 ${String(index + 1)} 宽度`;
    handle.setAttribute("aria-label", label);
    handle.setAttribute("aria-valuemin", String(MIN_TABLE_COLUMN_WIDTH));
    handle.setAttribute("aria-valuemax", String(MAX_TABLE_COLUMN_WIDTH));
    handle.setAttribute("aria-valuenow", String(this.currentWidth(col, cell)));
    handle.title = label;
    // Feature-detected at bind time: a gesture must not switch event sets
    // mid-flight, and a host without the constructor keeps the mouse path.
    const events = typeof PointerEvent === "function" ? POINTER_GESTURE : MOUSE_GESTURE;
    handle.addEventListener(events.start, event => {
      event.preventDefault();
      event.stopPropagation();
      const press = event as MouseEvent;
      if (press.button !== 0) return;
      events.capture(handle, press as PointerEvent);
      this.beginColumnDrag({ ...edge, handle }, press.clientX, events);
    });
    handle.addEventListener("dblclick", () => {
      col.style.width = "";
      // A dropped width leaves the column to the content's own layout, which
      // is no width of its own to announce.
      handle.removeAttribute("aria-valuenow");
      this.invalidateHeightMap();
      this.options.onWidthChange(index, null);
    });
    handle.addEventListener("keydown", event => {
      this.applyColumnKey({ ...edge, handle }, event);
    });
    return handle;
  }

  /**
   * The width a gesture starts from: the col's own inline rule when the store
   * put one there, else whatever the cell measures, else the fallback a
   * layout-less host still needs.
   */
  private currentWidth(col: HTMLTableColElement, cell: HTMLTableCellElement): number {
    const px = Number.parseFloat(col.style.width);
    if (Number.isFinite(px) && px > 0) return px;
    return cell.offsetWidth || FALLBACK_COLUMN_WIDTH;
  }

  /**
   * Drag one column's edge, writing the live width into this table's own col.
   *
   * Only the resting width is reported: the moves paint the drag, and the
   * gesture ends on release or when the window loses focus, which is a
   * pointer stranded outside the document. A cancel is the platform taking
   * the gesture over, so it cleans up without storing a half drag. A press
   * that never moved the edge rests where it started and reports nothing:
   * pinning the width a click happened on is not an intent the reader
   * expressed.
   */
  private beginColumnDrag(edge: ColumnEdge, startX: number, events: GestureEvents): void {
    const { col, cell } = edge;
    const base = this.currentWidth(col, cell);
    let width = clampTableColumnWidth(base);
    const onMove = (event: Event): void => {
      width = clampTableColumnWidth(base + (event as MouseEvent).clientX - startX);
      col.style.width = `${width}px`;
      // The drag reflows the table live, and a rewrap can change its height
      // mid-gesture; the ask is cheap and CodeMirror coalesces the repeats.
      this.invalidateHeightMap();
    };
    const onEnd = (): void => finish(true);
    const onCancel = (): void => finish(false);
    const onBlur = (): void => finish(true);
    const finish = (store: boolean): void => {
      document.removeEventListener(events.move, onMove);
      document.removeEventListener(events.end, onEnd);
      if (events.cancel !== null) document.removeEventListener(events.cancel, onCancel);
      window.removeEventListener("blur", onBlur);
      document.body.classList.remove("fmd-col-resizing");
      if (!store) return;
      if (Math.round(width) === Math.round(base)) return;
      this.reportWidth(edge, width);
    };
    document.body.classList.add("fmd-col-resizing");
    document.addEventListener(events.move, onMove);
    document.addEventListener(events.end, onEnd);
    if (events.cancel !== null) document.addEventListener(events.cancel, onCancel);
    window.addEventListener("blur", onBlur);
  }

  /**
   * Rest a finished gesture on the width the browser actually renders.
   *
   * The cells keep a CSS floor wider than a small ask, so storing the ask
   * would fork the store from the layout and leave a dead zone a later drag
   * could not leave. A measured width (rounded) wins and is written back
   * into the inline rule, keeping the DOM, the store and the next read on
   * one number; a layout-less host measures 0 and keeps the gesture's value.
   */
  private reportWidth(edge: ColumnEdge, candidate: number): void {
    const rendered = Math.round(edge.col.getBoundingClientRect().width);
    const width = rendered > 0 ? rendered : candidate;
    edge.col.style.width = `${width}px`;
    edge.handle.setAttribute("aria-valuenow", String(width));
    this.invalidateHeightMap();
    this.options.onWidthChange(edge.index, width);
  }

  /**
   * Tell CodeMirror this widget's DOM may have changed height.
   *
   * Block-widget heights are cached against the document, and a width write
   * reflows the table with no doc change to invalidate that cache. Without
   * the ask, the editor maps clicks on lines below the table through stale
   * coordinates and can land them in a place the reader never pointed at.
   * Duplicate asks are merged by the editor, so every write point calls.
   */
  private invalidateHeightMap(): void {
    this.view?.requestMeasure();
  }

  /**
   * One keydown on a focused edge. The translator hands back null for a chord
   * carrying a modifier; those stay with the host, so nothing is prevented
   * and the event keeps bubbling to the editor's own keymap.
   */
  private applyColumnKey(edge: ColumnEdge, event: KeyboardEvent): void {
    const { index, col, cell } = edge;
    const modifierHeld = event.ctrlKey || event.metaKey || event.altKey || event.shiftKey;
    const action = columnKeyAction(event.key, modifierHeld);
    if (action === null) return;
    event.preventDefault();
    event.stopPropagation();
    if (action.kind === "reset") {
      col.style.width = "";
      edge.handle.removeAttribute("aria-valuenow");
      this.invalidateHeightMap();
      this.options.onWidthChange(index, null);
      return;
    }
    const next =
      action.kind === "nudge" ? this.currentWidth(col, cell) + action.delta
      : action.kind === "min" ? MIN_TABLE_COLUMN_WIDTH
      : MAX_TABLE_COLUMN_WIDTH;
    const width = clampTableColumnWidth(next);
    col.style.width = `${width}px`;
    this.reportWidth(edge, width);
  }

  /**
   * Paint one row, aligning each cell the way its column declares.
   * @param tag - `th` for the header, `td` for body rows.
   * @param row - parsed cells in document coordinates.
   * @returns the row element.
   */
  private buildRow(tag: "th" | "td", row: TableRow): HTMLTableRowElement {
    const element = document.createElement("tr");
    row.cells.forEach((cell, index) => {
      const node = document.createElement(tag);
      const align = textAlign(this.table.alignments[index] ?? "none");
      if (align !== undefined) node.style.textAlign = align;
      // The clicked cell remembers where its content starts; the widget turns
      // that into a selection on pointer down.
      node.dataset.fmdPos = String(cell.from);
      this.appendInline(node, cell);
      element.append(node);
    });
    return element;
  }

  /**
   * Paint one cell's inline marks.
   *
   * The scanner drops the source markers and styles the remaining text, so the
   * walk below copies plain stretches verbatim and wraps styled ones in the
   * class the stylesheet defines. Code spans keep their backslashes because
   * CommonMark does not process escapes inside them.
   * @param host - the cell element.
   * @param cell - trimmed content bounds.
   */
  private appendInline(host: HTMLElement, cell: TableCell): void {
    let cursor = cell.from;
    for (const range of planInline(this.text, cell.from, cell.to)) {
      if (range.from > cursor) host.append(document.createTextNode(unescapeMarkdown(this.text.slice(cursor, range.from))));
      if (range.kind === "style") {
        const style = range.style ?? "code";
        const span = document.createElement("span");
        span.className = CLASS_NAMES[style];
        const content = this.text.slice(range.from, range.to);
        span.textContent = style === "code" ? content : unescapeMarkdown(content);
        // A code span and a link label each name a place. The destination of a
        // link is the hidden `](…)` run, so the run's own source position is
        // what the follow gesture reads back: the editor re-reads the line from
        // there, which keeps one parser for both surfaces.
        if (style === "code" || style === "link") span.dataset.fmdRef = String(range.from);
        host.append(span);
      }
      cursor = range.to;
    }
    if (cursor < cell.to) host.append(document.createTextNode(unescapeMarkdown(this.text.slice(cursor, cell.to))));
  }
}

export namespace TableWidget {
  /**
   * What the host hands the widget besides the document. Everything is
   * optional: a widget built bare paints a table nobody can resize, which is
   * still a legitimate reading surface.
   */
  export interface Options {
    /** Injected column widths, sparse: a missing column follows the content. */
    readonly widths?: Readonly<Record<number, number>>;
    /**
     * Called when a gesture rests: the column's width in px, or null when the
     * column's width was dropped (double click, Delete, Backspace).
     */
    readonly onWidthChange?: (index: number, width: number | null) => void;
  }
}
