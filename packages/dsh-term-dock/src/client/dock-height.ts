/**
 * The height the reader dialled into the floating terminal card.
 *
 * The card's default rest height is a viewport-relative clamp: it reads well
 * until the reader has a 60-line log open, and then every open pays the same
 * "too short" tax. The top-edge handle answers "how tall" by pointer or
 * keyboard, so the answer is remembered.
 *
 * The document is global, not per workspace or per branch: height is a
 * property of the reader's screen and eyes, and a dock that changed size when
 * the session switched would read as a bug. Same reasoning as the right
 * panel's width, which has its own document in `dsh-better`.
 *
 * A missing, empty, corrupt or out-of-range document resolves to null, which
 * means "no opinion" and leaves the clamp in charge — the default has to stay
 * reachable for a reader who has never dragged.
 */

/** The key the height document lives under. */
export const DOCK_HEIGHT_STORAGE_KEY = "dsh-term-dock.height";

/** Shortest card that still shows a prompt and a few lines of output. */
export const DOCK_MIN_HEIGHT = 160;

/** Storage surface for reading, writing and clearing the preference. */
export type DockHeightStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
};

/**
 * Read the remembered height.
 * @param storage - the document store, or undefined when the host has none.
 * @returns the height in px, or null when nothing usable was stored.
 */
export function readDockHeight(storage: DockHeightStorage | undefined): number | null {
  if (storage === undefined) return null;
  let raw: string | null;
  try {
    raw = storage.getItem(DOCK_HEIGHT_STORAGE_KEY);
  } catch {
    return null;
  }
  if (raw === null || raw === "") return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;
  const value = (parsed as Record<string, unknown>).height;
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  return value >= DOCK_MIN_HEIGHT ? Math.round(value) : null;
}

/** Persist a settled height; a storage that throws loses only the memory. */
export function writeDockHeight(storage: DockHeightStorage | undefined, height: number): void {
  if (storage === undefined) return;
  try {
    storage.setItem(DOCK_HEIGHT_STORAGE_KEY, JSON.stringify({ height: Math.round(height) }));
  } catch {
    // The card keeps the height it was dragged to for this session.
  }
}

export function clearDockHeight(storage: DockHeightStorage | undefined): void {
  try {
    storage?.removeItem?.(DOCK_HEIGHT_STORAGE_KEY);
  } catch {
    // Storage can be unavailable even while the current view remains usable.
  }
}

/**
 * Keep one height inside the ceiling the current frame allows.
 *
 * The remembered height is not re-clamped on read: a short window must not
 * overwrite what the reader chose on a tall one, so the value is stored as
 * dragged and bounded only where it is used.
 * @param height - the height to use.
 * @param ceiling - the tallest the card may be at this anchor, when measured.
 * @returns a height at least {@link DOCK_MIN_HEIGHT} and never above the ceiling.
 */
export function clampDockHeight(height: number, ceiling: number | undefined): number {
  const top = ceiling === undefined ? Number.POSITIVE_INFINITY : Math.max(DOCK_MIN_HEIGHT, ceiling);
  return Math.round(Math.min(Math.max(height, DOCK_MIN_HEIGHT), top));
}
