/**
 * Scan budget constants and resolvers for bounded host-side search.
 *
 * Both a character ceiling and a wall-clock ceiling are enforced because they
 * defend against different failure modes: a huge session exhausts the character
 * budget, while catastrophic backtracking on short text exhausts wall time.
 */

/** Default ceiling on characters of event text one request may scan (32 MiB). */
export const DEFAULT_SCAN_BUDGET_BYTES = 32 * 1024 * 1024;

/** Default ceiling on wall-clock milliseconds one request may spend scanning. */
export const DEFAULT_SCAN_BUDGET_MS = 4000;

/**
 * Longest single message text handed to one `RegExp.prototype.exec` call.
 *
 * Wall-clock checks cannot interrupt a single blocking `exec` call on Node's
 * event loop, so per-unit input length must be bounded separately.
 */
export const MAX_UNIT_CHARS = 128 * 1024;

/** Why a scan stopped before walking every unit. */
export type StopReason = "char-budget" | "time-budget" | "max-hits" | "event-hit-cap";

/** Partial scan budget overrides from loader-row configuration. */
export interface ScanBudget {
  /** Characters of event text the scan may walk. */
  readonly bytes?: number;
  /** Wall-clock milliseconds the scan may spend. */
  readonly ms?: number;
}

/** Resolved budget with both fields guaranteed to be positive finite numbers. */
export interface ResolvedScanBudget {
  readonly bytes: number;
  readonly ms: number;
}

function positiveFinite(value: number | undefined, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : fallback;
}

/** Resolve the per-unit character ceiling, falling back when unusable. */
export function resolveUnitCeiling(value?: number): number {
  return positiveFinite(value, MAX_UNIT_CHARS);
}

/**
 * Resolve a partial budget, falling back independently per field.
 *
 * Invalid values from hand-edited YAML degrade to defaults instead of throwing,
 * so one typo never takes down the entire plugin row during boot.
 */
export function resolveScanBudget(budget?: ScanBudget): ResolvedScanBudget {
  return {
    bytes: positiveFinite(budget?.bytes, DEFAULT_SCAN_BUDGET_BYTES),
    ms: positiveFinite(budget?.ms, DEFAULT_SCAN_BUDGET_MS),
  };
}
