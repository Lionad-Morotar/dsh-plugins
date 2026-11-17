/**
 * The persisted switch for the IME watcher.
 *
 * The gate re-reads this document on every menu-open rather than caching it:
 * a click in settings then takes effect on the very next `/` without a reload
 * or a subscription to wire up, and the read is one `localStorage` hit on a
 * path that already costs a host process when it passes. Every failure mode —
 * a host without storage, a corrupt document, a field of the wrong type —
 * resolves to "on", which is the behaviour a reader had before this switch
 * existed; one bad write must not silently switch layouts for everyone.
 */

/** The key the settings page writes and the gate reads. */
export const IME_SWITCH_KEY = "dsh-better.ime-switch";

/** Whether the watcher may ask the host to switch the input source. */
export interface ImeSwitchPreference {
  readonly enabled: boolean;
}

/** The document a fresh install reads. Frozen so a caller cannot mutate the shared value. */
export const DEFAULT_IME_SWITCH: ImeSwitchPreference = Object.freeze({ enabled: true });

/** Storage surface, narrowed to the two calls this module makes. */
export type ImeSwitchStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

/**
 * Read the preference.
 * @param storage - the document store, or undefined when the host has none.
 * @returns the preference the next menu-open should follow.
 */
export function readImeSwitch(storage: ImeSwitchStorage | undefined): ImeSwitchPreference {
  if (storage === undefined) return DEFAULT_IME_SWITCH;
  let raw: string | null;
  try {
    raw = storage.getItem(IME_SWITCH_KEY);
  } catch {
    return DEFAULT_IME_SWITCH;
  }
  if (raw === null || raw === "") return DEFAULT_IME_SWITCH;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return DEFAULT_IME_SWITCH;
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return DEFAULT_IME_SWITCH;
  const value: unknown = (parsed as Record<string, unknown>).enabled;
  return typeof value === "boolean" ? { enabled: value } : DEFAULT_IME_SWITCH;
}

/** Persist the preference; a storage that throws loses only the document, not the click's own state. */
export function writeImeSwitch(storage: ImeSwitchStorage | undefined, next: ImeSwitchPreference): void {
  if (storage === undefined) return;
  try {
    storage.setItem(IME_SWITCH_KEY, JSON.stringify({ enabled: next.enabled }));
  } catch {
    // The page's switch keeps its own React state, so the failed save costs
    // nothing visible; the document simply stays where it was.
  }
}
