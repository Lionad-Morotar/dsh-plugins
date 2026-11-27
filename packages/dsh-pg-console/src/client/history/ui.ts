/**
 * The history panel's open/closed state, kept in localStorage.
 *
 * Ticket 09 splits persistence by kind: domain data (the records themselves)
 * lives on the host, UI state lives in the browser. Whether a panel was left
 * open is the second kind. Reads are tolerant by repo discipline: a hand-edited
 * or truncated document falls back to the default instead of throwing in the
 * middle of a render.
 */
import type { StorageTier } from "../../shared.ts";

/** The one key both panels share; the slot decides which flag is read. */
export const HISTORY_UI_KEY = "dsh-pg-console.history";

/** Which panel a flag belongs to. */
export type HistorySlot = "repl" | "editor";

/** The decoded document; anything unreadable decodes to this. */
export interface HistoryUiState {
  readonly repl: boolean;
  readonly editor: boolean;
}

const CLOSED: HistoryUiState = { repl: false, editor: false };

/** The slice of `Storage` this module uses, so tests can inject a fake. */
export interface HistoryStorageFace {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** The page's localStorage, or undefined where there is none (node, privacy mode). */
export function browserStorage(): HistoryStorageFace | undefined {
  try {
    return typeof localStorage === "undefined" ? undefined : localStorage;
  } catch {
    // Access can throw when storage is disabled by policy; the panel must still
    // mount, just without memory.
    return undefined;
  }
}

/**
 * Read the stored flags.
 * @param storage - the storage to read; absent means "no memory".
 * @returns the flags, defaulting to closed.
 */
export function readHistoryUi(storage: HistoryStorageFace | undefined = browserStorage()): HistoryUiState {
  if (storage === undefined) return CLOSED;
  let raw: string | null;
  try {
    raw = storage.getItem(HISTORY_UI_KEY);
  } catch {
    return CLOSED;
  }
  if (raw === null || raw === "") return CLOSED;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    return CLOSED;
  }
  if (typeof parsed !== "object" || parsed === null) return CLOSED;
  const document = parsed as { version?: unknown; repl?: unknown; editor?: unknown };
  if (document.version !== 1) return CLOSED;
  return { repl: document.repl === true, editor: document.editor === true };
}

/**
 * Write one panel's flag, preserving the other.
 * @param slot - which panel changed.
 * @param open - its new state.
 * @param storage - the storage to write; absent is a no-op.
 */
export function writeHistoryOpen(slot: HistorySlot, open: boolean, storage: HistoryStorageFace | undefined = browserStorage()): void {
  if (storage === undefined) return;
  const current = readHistoryUi(storage);
  const next: HistoryUiState = { ...current, [slot]: open };
  try {
    storage.setItem(HISTORY_UI_KEY, JSON.stringify({ version: 1, ...next }));
  } catch {
    // A full or read-only storage costs the reader a remembered toggle, nothing
    // more; the panel state in React is still correct for this session.
  }
}

/** Which tier the panel's storage badge names (re-exported for the component). */
export type HistoryStorageTier = StorageTier;
