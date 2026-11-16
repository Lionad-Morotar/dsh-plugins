/**
 * The right panel as a floating card instead of a column.
 *
 * The host's right panel is a grid track: opening it takes its width out of the
 * conversation, and every message reflows while the reader is looking at it. The
 * same panel also accepts a presentation with no track — it is drawn against the
 * frame's right edge and simply hangs over the centre — which is the whole
 * mechanism this preference drives. Floating therefore costs the conversation
 * nothing, and the desktop shell has no reason to widen the window either.
 *
 * This module is only the durable preference and the one decision it feeds: the
 * wiring in `sidebar-float-runtime.ts` reads it at every open, so a settings
 * click lands on the next open without a reload, exactly like the window-growth
 * document beside it.
 *
 * A missing, empty, corrupt, or wrongly shaped document resolves to the default
 * rather than to "off": one bad write must not silently put the panel back into
 * the conversation's width.
 */

/** The key the preference document lives under. Namespaced by product, beside the width memory. */
export const SIDEBAR_FLOAT_STORAGE_KEY = "dsh-better.sidebar-float";

/** The document a fresh install reads. Frozen so a caller cannot mutate the shared value. */
export const DEFAULT_SIDEBAR_FLOAT: Readonly<{ float: boolean }> = Object.freeze({ float: true });

/** Whether the right panel opens as a floating card. */
export interface SidebarFloatPreference {
  readonly float: boolean;
}

/** Storage surface, narrowed to the two calls this module makes. */
export type SidebarFloatStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

/**
 * Read the preference.
 *
 * A storage that throws, a document that is not an object, or a `float` that is
 * not a boolean all fall back to the default; only an explicit `false` turns the
 * floating presentation off.
 * @param storage - the document store, or undefined when the host has none.
 * @returns the preference this open should follow.
 */
export function readSidebarFloat(storage: SidebarFloatStorage | undefined): SidebarFloatPreference {
  if (storage === undefined) return DEFAULT_SIDEBAR_FLOAT;
  let raw: string | null;
  try {
    raw = storage.getItem(SIDEBAR_FLOAT_STORAGE_KEY);
  } catch {
    return DEFAULT_SIDEBAR_FLOAT;
  }
  if (raw === null || raw === "") return DEFAULT_SIDEBAR_FLOAT;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return DEFAULT_SIDEBAR_FLOAT;
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return DEFAULT_SIDEBAR_FLOAT;
  const float: unknown = (parsed as Record<string, unknown>).float;
  return typeof float === "boolean" ? { float } : DEFAULT_SIDEBAR_FLOAT;
}

/** Persist the preference; a storage that throws loses only the memory, not this load's setting. */
export function writeSidebarFloat(storage: SidebarFloatStorage | undefined, preference: SidebarFloatPreference): void {
  if (storage === undefined) return;
  try {
    storage.setItem(SIDEBAR_FLOAT_STORAGE_KEY, JSON.stringify({ float: preference.float }));
  } catch {
    // See the module note: the setting still holds until reload.
  }
}
