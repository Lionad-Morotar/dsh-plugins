import { useEffect, useRef, type ReactElement } from "react";

import { attachResizeHandle, type ResizeBounds, type ResizeHandleSpec } from "dsh-resize/index.ts";

export interface ResizeHandleProps {
  readonly axis: "x" | "y";
  readonly testId: string;
  readonly rm: string;
  readonly label: string;
  readonly hint: string;
  readonly min: number;
  readonly max: number;
  readonly value: number | null;
  readonly measure: () => { readonly base: number; readonly ceiling: number };
  readonly onValue: (value: number | null) => void;
  readonly onSave: (px: number) => number;
  readonly onReset: () => void;
  readonly kind?: "pane" | "height";
}

export function ResizeHandle(props: ResizeHandleProps): ReactElement {
  const nodeRef = useRef<HTMLDivElement | null>(null);
  const specRef = useRef<ResizeHandleProps>(props);
  // Preview updates the parent props, so cancellation keeps its own rest value.
  const restRef = useRef<number | null | undefined>(undefined);
  specRef.current = props;

  const proxyRef = useRef<ResizeHandleSpec | null>(null);
  if (proxyRef.current === null) {
    const current = (): ResizeHandleProps => specRef.current;
    proxyRef.current = {
      get axis() {
        return current().axis;
      },
      direction: 1,
      bounds: (): ResizeBounds => {
        const spec = current();
        return {
          min: spec.min,
          max: Math.min(spec.max, spec.measure().ceiling),
        };
      },
      measure: (): number => {
        const spec = current();
        restRef.current = spec.value;
        const measured = spec.measure();
        return measured.base === 0 ? (spec.value ?? spec.min) : measured.base;
      },
      value: (): number | null => current().value,
      preview: (value: number): void => {
        current().onValue(value);
      },
      commit: (value: number): void => {
        const spec = current();
        spec.onValue(spec.onSave(value));
        restRef.current = undefined;
      },
      restore: (): void => {
        const spec = current();
        spec.onValue(restRef.current === undefined ? spec.value : restRef.current);
        restRef.current = undefined;
      },
      onReset: (): void => {
        current().onReset();
        restRef.current = undefined;
      },
      get limit() {
        const spec = current();
        return (spec.kind ?? (spec.axis === "y" ? "height" : "pane")) === "height" ? 12 : 16;
      },
      get label() {
        return current().label;
      },
      get valuemin() {
        return current().min;
      },
      get valuemax() {
        return current().max;
      },
    };
  }

  useEffect(() => {
    const node = nodeRef.current;
    const proxy = proxyRef.current;
    if (node === null || proxy === null) return undefined;
    return attachResizeHandle(node, proxy);
  }, []);

  return (
    <div
      ref={nodeRef}
      data-testid={props.testId}
      data-rm={props.rm}
      title={props.hint}
      tabIndex={0}
      style={{ touchAction: "none" }}
    />
  );
}
