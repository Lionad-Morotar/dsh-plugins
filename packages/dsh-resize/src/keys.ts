import type { ResizeAxis } from "./elastic.ts";

export type ResizeKeyAction =
  | { kind: "nudge"; delta: number }
  | { kind: "min" }
  | { kind: "max" }
  | { kind: "reset" };

export function resizeKeyAction(
  key: string,
  modifierHeld: boolean,
  axis: ResizeAxis,
): ResizeKeyAction | null {
  if (modifierHeld) return null;

  switch (key) {
    case "Home":
      return { kind: "min" };
    case "End":
      return { kind: "max" };
    case "Backspace":
    case "Delete":
      return { kind: "reset" };
    case "ArrowLeft":
      return axis === "x" ? { kind: "nudge", delta: -16 } : null;
    case "ArrowRight":
      return axis === "x" ? { kind: "nudge", delta: 16 } : null;
    case "ArrowUp":
      return axis === "y" ? { kind: "nudge", delta: -16 } : null;
    case "ArrowDown":
      return axis === "y" ? { kind: "nudge", delta: 16 } : null;
    default:
      return null;
  }
}
