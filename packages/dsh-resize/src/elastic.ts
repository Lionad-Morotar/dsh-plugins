export type ResizeAxis = "x" | "y";

/**
 * Keep visual overflow responsive to the real overflow while preserving a
 * finite, strictly bounded rubber-band offset.
 */
export function elasticOffset(overdraft: number, limit: number): number {
  if (!Number.isFinite(overdraft) || !Number.isFinite(limit) || limit <= 0) return 0;

  const magnitude = Math.abs(overdraft);
  if (magnitude === 0) return 0;

  const ratio = magnitude <= limit
    ? (magnitude / limit) / (1 + magnitude / limit)
    : 1 / (1 + limit / magnitude);
  let offset = limit * ratio;

  if (!Number.isFinite(offset) || offset >= limit) offset = belowLimit(limit);
  return overdraft < 0 ? -offset : offset;
}

export function elasticLimitFor(kind: "pane" | "column" | "height"): number {
  switch (kind) {
    case "pane":
      return 16;
    case "column":
      return 8;
    case "height":
      return 12;
  }
}

function belowLimit(limit: number): number {
  const scaled = limit * (1 - Number.EPSILON);
  if (scaled < limit) return scaled;
  return limit > Number.MIN_VALUE ? limit - Number.MIN_VALUE : 0;
}
