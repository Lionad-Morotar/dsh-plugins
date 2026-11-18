/**
 * One draggable separator, on either axis.
 *
 * The gesture is the testboard divider's and the Git panel's, because a reader
 * who has resized one panel expects the others to behave identically: a native
 * pointer sequence with capture (drag to resize, the pointer may leave the
 * handle), arrow keys when focused, double-click to go back to the shipped
 * default. No drag library: the sequence is four events and a ref.
 *
 * The size lives in the parent's state, so this component owns only the
 * gesture and its persistence callbacks. It measures the box it resizes rather
 * than trusting the stored value, because the fluid default has no number in
 * state at all: a drag from a fresh install still starts from what is on
 * screen.
 */
import { useCallback, useEffect, useRef, type KeyboardEvent, type PointerEvent, type ReactElement } from "react";

import { clampOverallHeight, clampSplitWidth, dragReturnedToBase, resizeKeyAction } from "./layout.ts";

/** What one live drag remembers. */
interface DragState {
  readonly pointerId: number;
  readonly start: number;
  readonly base: number;
  readonly ceiling: number;
  /** The value state at drag start, restored when the drag lands where it began. */
  readonly rest: number | null;
  /** The latest landed size, so an unmount mid-gesture can still persist it. */
  last: number;
}

/** Props the handle takes. */
export interface ResizeHandleProps {
  /** The axis the gesture moves along: x widens, y grows downward. */
  readonly axis: "x" | "y";
  readonly testId: string;
  /** The `data-rm` paint hook the stylesheet keys on. */
  readonly rm: string;
  readonly label: string;
  readonly hint: string;
  readonly min: number;
  /** The static bound announced to assistive tech; the live ceiling may be tighter. */
  readonly max: number;
  /** The pinned size in px, or null while the box keeps its fluid default. */
  readonly value: number | null;
  /** The rendered box and the ceiling it affords, measured at gesture time. */
  readonly measure: () => { readonly base: number; readonly ceiling: number };
  /** Called with the size to show while the gesture is live, and at rest. */
  readonly onValue: (value: number | null) => void;
  /** Persist a settled size; returns the stored number. */
  readonly onSave: (px: number) => number;
  /** Drop the persisted size and return to the fluid default. */
  readonly onReset: () => void;
}

/** The body classes a live drag writes; the stylesheet spends them. */
const RESIZING_CLASS = "pr-review-resizing";
const AXIS_CLASS = { x: "pr-review-resizing-col", y: "pr-review-resizing-row" } as const;

/**
 * Render the separator.
 * @param props - the axis, the current size and the persistence callbacks.
 * @returns the separator element.
 */
export function ResizeHandle({
  axis,
  testId,
  rm,
  label,
  hint,
  min,
  max,
  value,
  measure,
  onValue,
  onSave,
  onReset,
}: ResizeHandleProps): ReactElement {
  const dragRef = useRef<DragState | null>(null);
  const clamp = axis === "x" ? clampSplitWidth : clampOverallHeight;

  const beginDrag = useCallback(
    (event: PointerEvent<HTMLDivElement>): void => {
      if (event.button !== 0 || dragRef.current !== null) return;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // jsdom implements no pointer capture, and a host without it would
        // strand the drag the moment the pointer left the handle; either way
        // the gesture is abandoned rather than half-taken.
        return;
      }
      // The drag owns the pointer: no text selection under it, and no compat
      // mouse events replaying the gesture on the panes beside it.
      event.preventDefault();
      const measured = measure();
      const base = measured.base > 0 ? measured.base : (value ?? min);
      dragRef.current = {
        pointerId: event.pointerId,
        start: axis === "x" ? event.clientX : event.clientY,
        base,
        ceiling: measured.ceiling,
        rest: value,
        last: base,
      };
      document.body.classList.add(RESIZING_CLASS, AXIS_CLASS[axis]);
    },
    [axis, measure, min, value],
  );

  const moveDrag = useCallback(
    (event: PointerEvent<HTMLDivElement>): void => {
      const drag = dragRef.current;
      if (drag === null || drag.pointerId !== event.pointerId) return;
      const at = axis === "x" ? event.clientX : event.clientY;
      drag.last = drag.base + (at - drag.start);
      onValue(clamp(drag.last, drag.ceiling));
    },
    [axis, clamp, onValue],
  );

  const endDrag = useCallback(
    (event: PointerEvent<HTMLDivElement>): void => {
      const drag = dragRef.current;
      if (drag === null || drag.pointerId !== event.pointerId) return;
      dragRef.current = null;
      document.body.classList.remove(RESIZING_CLASS, AXIS_CLASS[axis]);
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Capture is already gone; pointercancel beats this handler here.
      }
      const at = axis === "x" ? event.clientX : event.clientY;
      const landed = drag.base + (at - drag.start);
      // The moves already pinned transient pixels into state; a drag that
      // lands back where it began must undo that, or the fluid default stays
      // lost for the rest of the session.
      if (dragReturnedToBase(landed, drag.base)) {
        onValue(drag.rest);
        return;
      }
      onValue(onSave(clamp(landed, drag.ceiling)));
    },
    [axis, clamp, onSave, onValue],
  );

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>): void => {
      if (event.nativeEvent.isComposing) return;
      const action = resizeKeyAction(event.key, event.altKey || event.ctrlKey || event.metaKey || event.shiftKey, axis);
      if (action === null) return;
      // The arrows would otherwise scroll the list the handle sits beside.
      event.preventDefault();
      event.stopPropagation();
      if (action.kind === "reset") {
        onReset();
        return;
      }
      const measured = measure();
      if (action.kind === "min" || action.kind === "max") {
        // Publish the bound the box will actually take: a ceiling tighter than
        // the static max must not promise a size the pane never renders.
        const bound = action.kind === "min" ? min : max;
        onValue(onSave(clamp(bound, measured.ceiling)));
        return;
      }
      // A fluid box has no number in state, so a nudge measures the rendered
      // box and steps from what is on screen.
      const base = measured.base > 0 ? measured.base : (value ?? min);
      onValue(onSave(clamp(base + action.delta, measured.ceiling)));
    },
    [axis, clamp, max, measure, min, onReset, onSave, onValue, value],
  );

  // A drag that outlives this mount must not leave the document-level classes
  // behind. The pane can also fold under the pointer mid-gesture and unmount
  // this handle: the browser drops the capture without a lostpointercapture
  // event, so the landing is persisted here rather than lost with the ref.
  useEffect(
    () => () => {
      document.body.classList.remove(RESIZING_CLASS, AXIS_CLASS.x, AXIS_CLASS.y);
      const drag = dragRef.current;
      dragRef.current = null;
      if (drag !== null && !dragReturnedToBase(drag.last, drag.base)) {
        onSave(clamp(drag.last, drag.ceiling));
      }
    },
    [clamp, onSave],
  );

  return (
    <div
      data-testid={testId}
      data-rm={rm}
      role="separator"
      aria-orientation={axis === "x" ? "vertical" : "horizontal"}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value ?? undefined}
      title={hint}
      tabIndex={0}
      style={{ touchAction: "none" }}
      onPointerDown={beginDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      onKeyDown={onKeyDown}
      onDoubleClick={onReset}
    />
  );
}
