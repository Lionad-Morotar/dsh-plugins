/**
 * Reading-view table column widths, DOM-free so tests inject the store.
 *
 * A reader who drags a squeezed GFM column wide expects every table in that
 * file to follow and the widths to survive a reopen, so they are cached per
 * file path in one storage key. Each file's entry stays a sparse map of
 * column index to width: a column nobody dragged keeps following the
 * content's own layout instead of having some width frozen into storage.
 * The bounds live here rather than in CSS so a width is validated once, at
 * the store, and the view can apply what it reads without re-judging it.
 */

/** The three-method store this module reads and writes; never the DOM global. */
export interface TableWidthStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/**
 * The single key every file's widths live under. Its value is a doc of shape
 * `{ [path]: { [colIndex]: px } }`: one entry per file, and within it a
 * sparse map of column index to width.
 */
export const TABLE_COLUMN_WIDTHS_KEY = "dsh-fs-markdown:table-col-widths:v1";

const MIN_TABLE_COLUMN_WIDTH = 48;
const MAX_TABLE_COLUMN_WIDTH = 960;

/** Keyboard nudge per arrow press on a focused column edge, in CSS pixels. */
const TABLE_COLUMN_STEP = 16;

/**
 * Pull a desired width onto the draggable range. Bounds are inclusive: a
 * width parked exactly on a bound is a legitimate intent. A non-finite input
 * carries no direction to clamp towards, so it reads as the floor.
 */
export function clampTableColumnWidth(px: number): number {
  if (!Number.isFinite(px)) return MIN_TABLE_COLUMN_WIDTH;
  return Math.min(MAX_TABLE_COLUMN_WIDTH, Math.max(MIN_TABLE_COLUMN_WIDTH, px));
}

/** Parse the stored JSON into a widths doc, or null when it is not one. */
function parseDoc(raw: string): Record<string, unknown> | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;
  return parsed as Record<string, unknown>;
}

/** The doc out of the store, or null when storage is absent or unusable. */
function readDoc(storage: TableWidthStorage | null | undefined): Record<string, unknown> | null {
  if (storage === null || storage === undefined) return null;
  let raw: string | null;
  try {
    raw = storage.getItem(TABLE_COLUMN_WIDTHS_KEY);
  } catch {
    return null;
  }
  if (raw === null) return null;
  return parseDoc(raw);
}

/** One file's raw entry out of a doc, or an empty record for unusable ones. */
function entryOf(doc: Record<string, unknown> | null, path: string): Record<string, unknown> {
  if (doc === null) return {};
  const entry: unknown = doc[path];
  if (typeof entry !== "object" || entry === null || Array.isArray(entry)) return {};
  return entry as Record<string, unknown>;
}

/**
 * Keep only the widths a table can actually use.
 *
 * A column index is a bare non-negative integer; any other key was never
 * written by this module and reads as absent. A value outside today's bounds
 * was written under older ones and is not a deliberate width under these:
 * pinning it to an edge would invent an intent nobody expressed, so it too
 * reads as absent. One bad entry cannot drag its neighbours down with it.
 */
function validWidths(entry: Record<string, unknown>): Record<number, number> {
  const widths: Record<number, number> = {};
  for (const [key, value] of Object.entries(entry)) {
    if (!/^\d+$/u.test(key)) continue;
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    if (value < MIN_TABLE_COLUMN_WIDTH || value > MAX_TABLE_COLUMN_WIDTH) continue;
    widths[Number(key)] = value;
  }
  return widths;
}

/**
 * Read one file's persisted column widths.
 * @param storage - the store to read, or null/undefined when unavailable.
 * @param path - the file whose tables share these widths.
 */
export function readTableWidths(
  storage: TableWidthStorage | null | undefined,
  path: string,
): Readonly<Record<number, number>> {
  return validWidths(entryOf(readDoc(storage), path));
}

/**
 * Write one file's entry back into its doc.
 *
 * The entry is rebuilt from validated widths rather than patched, so corrupt
 * data inside it is dropped by the next save instead of lingering. Other
 * files' entries pass through untouched: rebuilding those too would judge
 * data this write was never asked to judge.
 */
function writeEntry(
  storage: TableWidthStorage | null | undefined,
  doc: Record<string, unknown>,
  path: string,
  widths: Record<number, number>,
): void {
  if (storage === null || storage === undefined) return;
  const next: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(doc)) {
    if (key !== path) next[key] = value;
  }
  next[path] = widths;
  try {
    storage.setItem(TABLE_COLUMN_WIDTHS_KEY, JSON.stringify(next));
  } catch {
    // A refusing store (private mode) leaves the widths session-only.
  }
}

/**
 * Persist one column's width at drag rest. The width is always written
 * explicitly, bound included: there is no default table for it to equal, so
 * an explicit width is real intent however small it clamped.
 * @returns the file's full table after the write, so the view's state
 * matches what the next read would give.
 */
export function saveTableColumnWidth(
  storage: TableWidthStorage | null | undefined,
  path: string,
  index: number,
  px: number,
): Readonly<Record<number, number>> {
  const width = Math.round(clampTableColumnWidth(px));
  const doc = readDoc(storage);
  const widths: Record<number, number> = { ...validWidths(entryOf(doc, path)), [index]: width };
  writeEntry(storage, doc ?? {}, path, widths);
  return widths;
}

/**
 * Drop one column's persisted width, cascading the cleanups an empty record
 * deserves: a file with no widths left loses its entry, and a doc with no
 * files left loses the key, because an empty object in storage is noise.
 * @returns the file's full table after the deletion.
 */
export function resetTableColumnWidth(
  storage: TableWidthStorage | null | undefined,
  path: string,
  index: number,
): Readonly<Record<number, number>> {
  const doc = readDoc(storage);
  if (doc === null) return {};
  const widths = validWidths(entryOf(doc, path));
  delete widths[index];
  if (Object.keys(widths).length === 0) {
    try {
      delete doc[path];
      if (Object.keys(doc).length === 0) storage?.removeItem(TABLE_COLUMN_WIDTHS_KEY);
      else storage?.setItem(TABLE_COLUMN_WIDTHS_KEY, JSON.stringify(doc));
    } catch {
      // A refusing store keeps its entry; nothing further can be done here.
    }
    return {};
  }
  writeEntry(storage, doc, path, widths);
  return widths;
}

/** What one keydown on a focused column edge asks that column's width to do. */
export type TableColumnKeyAction =
  | { readonly kind: "nudge"; readonly delta: number }
  | { readonly kind: "min" }
  | { readonly kind: "max" }
  | { readonly kind: "reset" };

/**
 * Translate a keypress on a focused column edge. Left narrows and right
 * widens, matching the visual direction of the column. Home and End park the
 * edge on the bounds, Delete and Backspace drop the stored width. The action
 * carries no column index: the edge knows which column it belongs to, and
 * guessing here would only be wrong the first time an edge is reused.
 * Chords carrying a modifier stay with the host: those are accelerators.
 */
export function columnKeyAction(key: string, modifierHeld: boolean): TableColumnKeyAction | null {
  if (modifierHeld) return null;
  switch (key) {
    case "ArrowLeft":
      return { kind: "nudge", delta: -TABLE_COLUMN_STEP };
    case "ArrowRight":
      return { kind: "nudge", delta: TABLE_COLUMN_STEP };
    case "Home":
      return { kind: "min" };
    case "End":
      return { kind: "max" };
    case "Backspace":
    case "Delete":
      return { kind: "reset" };
    default:
      return null;
  }
}
