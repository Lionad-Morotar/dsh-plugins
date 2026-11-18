import { elasticOffset } from "./elastic.ts";

export interface ResizeBounds {
  min: number;
  max: number;
}

export interface ResizeStart {
  base: number;
  rest: number | null;
  bounds: ResizeBounds;
  limit?: number;
}

export interface ResizeFrame {
  value: number;
  elastic: number;
  overdraft: number;
}

export type ResizeOutcome =
  | { kind: "commit"; value: number }
  | { kind: "restore" }
  | { kind: "cancel" };

export interface ResizeSession {
  move(desired: number): ResizeFrame;
  finish(desired: number): ResizeOutcome;
  cancel(): ResizeOutcome;
}

const CLOSED_FRAME: ResizeFrame = { value: 0, elastic: 0, overdraft: 0 };

/**
 * Closed sessions ignore late pointer samples so an already settled resize
 * cannot be changed by an event queued before pointerup or pointercancel.
 */
export function beginResize(start: ResizeStart): ResizeSession {
  let outcome: ResizeOutcome | null = null;

  return {
    move(desired) {
      if (outcome !== null) return { ...CLOSED_FRAME };

      const value = clamp(desired, start.bounds);
      const overdraft = desired - value;
      return {
        value,
        overdraft,
        elastic: elasticOffset(overdraft, start.limit ?? 16),
      };
    },

    finish(desired) {
      if (outcome !== null) return outcome;

      outcome = dragReturnedToBase(desired, start.base)
        ? { kind: "restore" }
        : { kind: "commit", value: clamp(desired, start.bounds) };
      return outcome;
    },

    cancel() {
      if (outcome !== null) return outcome;
      outcome = { kind: "cancel" };
      return outcome;
    },
  };
}

export function dragReturnedToBase(value: number, base: number): boolean {
  return Math.round(value) === Math.round(base);
}

function clamp(value: number, bounds: ResizeBounds): number {
  return Math.min(Math.max(value, bounds.min), bounds.max);
}
