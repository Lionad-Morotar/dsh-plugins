/**
 * The plan treemap.
 *
 * Every plan node becomes one absolutely positioned rectangle whose area is its
 * share of the parent's weight (time or cost). The rectangles are fractions of
 * their parent, so the drawing is resolution independent; the only pixel fact
 * the layout needs is the container's aspect ratio, read with a ResizeObserver
 * and defaulted to a square when no layout engine exists (tests, first paint).
 *
 * Children are rendered even when their weight rounds to zero. gel-ui folds
 * tiny nodes into a "hidden" bucket for readability; this panel does not, because
 * the acceptance compares the DOM's node set against the plan tree's and an
 * aggregated bucket would hide a node the reader asked to see.
 */
import { useEffect, useRef, useState } from "react";

import type { PerfMode, PlanNode, PlanRect } from "./plan.ts";
import { formatMs, layoutPlanNode } from "./plan.ts";

/** The narrowest share that still gets a label; smaller nodes stay as boxes. */
const LABEL_AREA = 0.012;

/**
 * Track one element's aspect ratio.
 * @param ref - the measured element.
 * @returns width / height, or 2 until the first measurement.
 */
function useAspect(ref: { readonly current: HTMLDivElement | null }): number {
  const [aspect, setAspect] = useState(2);
  useEffect(() => {
    const element = ref.current;
    if (element === null || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(entries => {
      const entry = entries[0];
      if (entry === undefined) return;
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setAspect(width / height);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return aspect;
}

export interface TreemapProps {
  readonly plan: PlanNode;
  readonly mode: PerfMode;
  readonly hoveredId: string | undefined;
  readonly onHover: (id: string | undefined) => void;
  readonly label: (id: string) => string;
}

/**
 * Draw one plan tree.
 * @param props - the parsed plan, the weight mode and the hover wiring.
 * @returns the treemap.
 */
export function Treemap({ plan, mode, hoveredId, onHover, label }: TreemapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const aspect = useAspect(ref);
  return (
    <div
      ref={ref}
      className="pgc-perf-treemap"
      data-pgc-treemap=""
      data-pgc-plan-mode={mode}
      onMouseLeave={() => onHover(undefined)}
    >
      <TreemapNode
        node={plan}
        rect={{ top: 0, left: 0, width: 1, height: 1 }}
        area={1}
        aspect={aspect}
        mode={mode}
        hoveredId={hoveredId}
        onHover={onHover}
        label={label}
      />
    </div>
  );
}

interface TreemapNodeProps {
  readonly node: PlanNode;
  readonly rect: PlanRect;
  readonly area: number;
  readonly aspect: number;
  readonly mode: PerfMode;
  readonly hoveredId: string | undefined;
  readonly onHover: (id: string | undefined) => void;
  readonly label: (id: string) => string;
}

function TreemapNode({ node, rect, area, aspect, mode, hoveredId, onHover, label }: TreemapNodeProps) {
  const ratio = aspect * (rect.height === 0 ? 1 : rect.width / rect.height);
  const children = layoutPlanNode(node, mode, ratio);
  const selected = hoveredId === node.id;
  return (
    <div
      className={`pgc-perf-plan-node${selected ? " pgc-perf-plan-node-hover" : ""}`}
      data-pgc-plan-node=""
      data-pgc-plan-id={node.id}
      data-pgc-plan-name={node.name}
      data-pgc-plan-area={area.toFixed(6)}
      data-pgc-plan-selected={selected ? "true" : undefined}
      style={{
        top: `${String(rect.top * 100)}%`,
        left: `${String(rect.left * 100)}%`,
        width: `${String(rect.width * 100)}%`,
        height: `${String(rect.height * 100)}%`,
      }}
      onMouseEnter={() => onHover(node.id)}
      title={`${node.name}${node.totalTime === null ? "" : ` · ${formatMs(node.totalTime)} ms`}`}
    >
      {children.map(child =>
        child.node === null ? (
          // The parent's own share carries its label, the way gel-ui does it:
          // a label on the whole node would sit under every child's label.
          area * child.area >= LABEL_AREA ? (
            <span
              key="self"
              className="pgc-perf-plan-label"
              style={{
                top: `${String(child.rect.top * 100)}%`,
                left: `${String(child.rect.left * 100)}%`,
                width: `${String(child.rect.width * 100)}%`,
                height: `${String(child.rect.height * 100)}%`,
              }}
            >
              {label(node.id)}
            </span>
          ) : null
        ) : (
          <TreemapNode
            key={child.node.id}
            node={child.node}
            rect={child.rect}
            area={area * child.area}
            aspect={aspect}
            mode={mode}
            hoveredId={hoveredId}
            onHover={onHover}
            label={label}
          />
        ),
      )}
    </div>
  );
}
