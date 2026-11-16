/**
 * Pinned-script preference, per workspace, in localStorage. A pin is a
 * coordinate ({pkgPath, script}), not a snapshot: the row re-resolves against
 * the live enumeration so a renamed command still runs what the package now
 * declares, and a removed script surfaces as stale instead of silently vanishing.
 */

/** One pinned script coordinate. */
export interface PinnedRef {
  pkgPath: string;
  script: string;
}

/** Identity key shared with the live-task map (pkgPath + script). */
export function pinKey(ref: PinnedRef): string {
  return `${ref.pkgPath}\n${ref.script}`;
}

const PINNED_KEY_PREFIX = "dsh-repo-tasks.pinned:";

function storageOrUndefined(): Storage | undefined {
  return typeof localStorage === "undefined" ? undefined : localStorage;
}

function isRef(value: unknown): value is PinnedRef {
  if (value === null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return typeof record.pkgPath === "string" && typeof record.script === "string";
}

/** Read one workspace's pins; missing/corrupt/unavailable storage reads as []. */
export function readPinned(workspace: string): PinnedRef[] {
  const storage = storageOrUndefined();
  if (storage === undefined) return [];
  try {
    const raw = storage.getItem(PINNED_KEY_PREFIX + workspace);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isRef);
  } catch {
    return [];
  }
}

/** Persist one workspace's pins; quota/private mode degrades silently. */
export function writePinned(workspace: string, refs: readonly PinnedRef[]): void {
  const storage = storageOrUndefined();
  if (storage === undefined) return;
  try {
    storage.setItem(PINNED_KEY_PREFIX + workspace, JSON.stringify(refs));
  } catch {
    // Preference-only state: losing it is acceptable, throwing is not.
  }
}

/** Whether a coordinate is pinned. */
export function isPinned(refs: readonly PinnedRef[], ref: PinnedRef): boolean {
  const key = pinKey(ref);
  return refs.some((candidate) => pinKey(candidate) === key);
}

/** Toggle a pin: remove when present, otherwise prepend (newest first). Pure. */
export function togglePin(refs: readonly PinnedRef[], ref: PinnedRef): PinnedRef[] {
  const key = pinKey(ref);
  const without = refs.filter((candidate) => pinKey(candidate) !== key);
  return without.length === refs.length ? [ref, ...refs] : without;
}
