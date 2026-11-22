/**
 * Local search-history ring buffer (up to 10 recent queries).
 *
 * Persisted best-effort to `localStorage` while keeping an in-memory fallback
 * so private windows or restricted storage environments still support Up/Down
 * history within the session.
 */

const STORAGE_KEY = "dsh-chat-search:history";
const MAX_HISTORY = 10;

function readStorage(doc: Document): Storage | null {
  try {
    return doc.defaultView?.localStorage ?? null;
  } catch {
    return null;
  }
}

/** Load recent queries (newest first). */
export function loadHistory(doc: Document): string[] {
  const storage = readStorage(doc);
  if (storage === null) return [];
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === "string" && item.trim() !== "")
      .slice(0, MAX_HISTORY);
  } catch {
    return [];
  }
}

function saveHistory(doc: Document, items: readonly string[]): void {
  const storage = readStorage(doc);
  if (storage === null) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore quota or privacy-mode storage errors.
  }
}

/** Stateful Up/Down history browser for the search input. */
export interface HistoryBrowser {
  record(query: string): void;
  resetCursor(): void;
  move(direction: -1 | 1, currentValue: string): string | null;
}

export function createHistoryBrowser(doc: Document): HistoryBrowser {
  let items = loadHistory(doc);
  let cursor = -1;
  let draft = "";

  return {
    record(query: string): void {
      const trimmed = query.trim();
      if (trimmed === "") return;
      const persisted = loadHistory(doc);
      const base = persisted.length > 0 ? persisted : items;
      items = [trimmed, ...base.filter(item => item !== trimmed)].slice(0, MAX_HISTORY);
      saveHistory(doc, items);
      cursor = -1;
      draft = "";
    },
    resetCursor(): void {
      cursor = -1;
      draft = "";
    },
    move(direction: -1 | 1, currentValue: string): string | null {
      if (items.length === 0) return null;
      if (direction === -1) {
        if (cursor === -1) draft = currentValue;
        const nextIndex = Math.min(cursor + 1, items.length - 1);
        if (nextIndex === cursor) return null;
        cursor = nextIndex;
        return items[cursor] ?? null;
      }
      if (cursor === -1) return null;
      const nextIndex = cursor - 1;
      cursor = nextIndex;
      return cursor === -1 ? draft : (items[cursor] ?? null);
    },
  };
}
