/**
 * The divider between the case list and the detail pane.
 *
 * The same gesture the Git panel's divider offers, because a reader who has
 * resized one panel expects the other to behave identically: drag to resize,
 * arrow keys when focused, double-click to go back to the fluid default.
 *
 * The width lives in the parent's state, so this component owns only the
 * gesture. It measures the pane to its left rather than trusting the stored
 * value, because the fluid default has no number in state at all: a drag from a
 * fresh install still has to start from what is actually on screen.
 */
import { useEffect, useRef, type ReactElement } from "react";

import { attachResizeHandle, type ResizeBounds, type ResizeHandleSpec } from "dsh-resize/index.ts";

import {
  LEFT_PANE_MAX_WIDTH,
  LEFT_PANE_MIN_WIDTH,
  resetLeftPaneWidth,
  saveLeftPaneWidth,
  type PaneWidthStorage,
} from "../pane-width.ts";

/** Strings the handle announces. */
export interface PaneHandleStrings {
  readonly paneResize: string;
  readonly paneResizeHint: string;
}

/** Props the handle takes. */
export interface PaneHandleProps {
  /** The pinned width, or null while the column is fluid. */
  readonly width: number | null;
  readonly storage: PaneWidthStorage | null;
  readonly strings: PaneHandleStrings;
  /** Called with the width to show while the gesture is live. */
  readonly onWidth: (width: number | null) => void;
}

/**
 * Render the divider.
 * @param props - the current width, the store and the callbacks.
 * @returns the separator element.
 */
export function PaneHandle(props: PaneHandleProps): ReactElement {
  const handleRef = useRef<HTMLDivElement | null>(null);
  const gestureActiveRef = useRef(false);
  const pendingGestureRef = useRef(false);
  const specRef = useRef<PaneHandleProps>(props);
  // Keep the rest width stable while previews update the parent's live width.
  specRef.current = gestureActiveRef.current ? { ...props, width: specRef.current.width } : props;

  const proxyRef = useRef<ResizeHandleSpec | null>(null);
  if (proxyRef.current === null) {
    const current = (): PaneHandleProps => specRef.current;
    proxyRef.current = {
      axis: "x",
      direction: 1,
      bounds: (): ResizeBounds => ({ min: LEFT_PANE_MIN_WIDTH, max: LEFT_PANE_MAX_WIDTH }),
      measure: (): number => {
        if (!gestureActiveRef.current) pendingGestureRef.current = true;
        const pane = handleRef.current?.previousElementSibling;
        const measured = pane instanceof HTMLElement ? pane.getBoundingClientRect().width : 0;
        const spec = current();
        return measured === 0 ? (spec.width ?? LEFT_PANE_MIN_WIDTH) : measured;
      },
      value: (): number | null => {
        if (pendingGestureRef.current) {
          pendingGestureRef.current = false;
          gestureActiveRef.current = true;
        }
        return current().width;
      },
      preview: (value: number): void => {
        current().onWidth(value);
      },
      commit: (value: number): void => {
        pendingGestureRef.current = false;
        gestureActiveRef.current = false;
        const spec = current();
        spec.onWidth(saveLeftPaneWidth(spec.storage, value));
      },
      restore: (): void => {
        pendingGestureRef.current = false;
        gestureActiveRef.current = false;
        const spec = current();
        spec.onWidth(spec.width);
      },
      onReset: (): void => {
        pendingGestureRef.current = false;
        gestureActiveRef.current = false;
        const spec = current();
        resetLeftPaneWidth(spec.storage);
        spec.onWidth(null);
      },
      get label(): string {
        return current().strings.paneResize;
      },
      valuemin: LEFT_PANE_MIN_WIDTH,
      valuemax: LEFT_PANE_MAX_WIDTH,
    };
  }

  useEffect(() => {
    const handle = handleRef.current;
    const proxy = proxyRef.current;
    if (handle === null || proxy === null) return undefined;
    return attachResizeHandle(handle, proxy);
  }, []);

  return (
    <div
      ref={handleRef}
      data-testid="pane-handle"
      data-tst="pane-handle"
      title={props.strings.paneResizeHint}
      tabIndex={0}
    />
  );
}
