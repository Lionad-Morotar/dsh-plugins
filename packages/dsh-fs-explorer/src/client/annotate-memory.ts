/**
 * Global annotation preference memory: the last used tool and each tool's
 * secondary configuration, shared across workspaces and sessions.
 *
 * Deliberately a global localStorage key rather than storageDomain:
 * storageDomain isolates per workspace, while these preferences must follow
 * the reader everywhere (web and desktop share the origin). Precedents are
 * the git-explorer column widths and the dsh-better tab order. A corrupt or
 * missing document reads as defaults, and the document is small enough that
 * every change writes immediately, no debounce.
 *
 * The storage face is injected (the getItem/setItem subset): nothing here
 * touches globalThis.localStorage, so tests pin an in-memory store and the
 * caller owns the decision of what to pass when the runtime has no store.
 */
import { normalizeStyle, type AnnotateTool, type ToolStyle } from "./annotate-model.ts";

/** The one global key the annotation preference document lives under. */
export const ANNOTATE_MEMORY_KEY = "dsh-fs-explorer:annotate:v1";

/** Each tool's remembered secondary configuration, as its relevant subset. */
export interface AnnotateMemoryStyles {
  readonly shape: ToolStyle;
  readonly pencil: ToolStyle;
  readonly arrow: ToolStyle;
  readonly text: ToolStyle;
  readonly serial: ToolStyle;
}

/** The persisted preference document; serial numbering is scene state, not here. */
export interface AnnotateMemory {
  readonly version: 1;
  readonly tool: AnnotateTool;
  readonly styles: AnnotateMemoryStyles;
}

/** The localStorage subset this module needs; injectable for tests and SSR. */
export interface AnnotateMemoryStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTool(value: unknown): value is AnnotateTool {
  return value === "shape" || value === "pencil" || value === "arrow" || value === "text" || value === "serial";
}

/**
 * Normalize any payload into a valid preference document.
 *
 * A missing or mismatched version discards the whole record: it was written
 * under rules this version cannot read. Within a version-1 record the
 * fallback is per field, so one corrupt style or an unknown tool (a newer
 * version's tool) costs only that field, not the reader's other preferences.
 * @param raw - the parsed payload, or anything at all.
 * @returns a complete, valid document.
 */
export function normalizeMemory(raw: unknown): AnnotateMemory {
  const record = isRecord(raw) && raw["version"] === 1 ? raw : {};
  const styles = isRecord(record["styles"]) ? record["styles"] : {};
  return {
    version: 1,
    tool: isTool(record["tool"]) ? record["tool"] : "shape",
    styles: {
      shape: normalizeStyle("shape", styles["shape"]),
      pencil: normalizeStyle("pencil", styles["pencil"]),
      arrow: normalizeStyle("arrow", styles["arrow"]),
      text: normalizeStyle("text", styles["text"]),
      serial: normalizeStyle("serial", styles["serial"]),
    },
  };
}

/** The document a fresh install starts from. */
export function defaultMemory(): AnnotateMemory {
  return normalizeMemory(undefined);
}

/**
 * Read the preference document from the store.
 * @param storage - the store to read, or null/undefined when unavailable.
 * @returns the stored document normalized; defaults on a missing store, a
 * missing entry, unreadable JSON or a store that refuses access.
 */
export function readMemory(storage: AnnotateMemoryStorage | null | undefined): AnnotateMemory {
  if (storage === null || storage === undefined) return defaultMemory();
  let raw: string | null;
  try {
    raw = storage.getItem(ANNOTATE_MEMORY_KEY);
  } catch {
    return defaultMemory();
  }
  if (raw === null) return defaultMemory();
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return defaultMemory();
  }
  return normalizeMemory(parsed);
}

/**
 * Persist the preference document.
 *
 * Normalizes before writing so a corrupt caller state can never land in the
 * store and poison the next read. A missing or refusing store (private mode)
 * leaves the preferences session-only; there is nothing further to do here.
 * @param storage - the store to write, or null/undefined when unavailable.
 * @param memory - the document to persist; any payload is normalized first.
 */
export function writeMemory(storage: AnnotateMemoryStorage | null | undefined, memory: unknown): void {
  if (storage === null || storage === undefined) return;
  try {
    storage.setItem(ANNOTATE_MEMORY_KEY, JSON.stringify(normalizeMemory(memory)));
  } catch {
    // A refusing store keeps its entry; the preferences stay session-only.
  }
}
