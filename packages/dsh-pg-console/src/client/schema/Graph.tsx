/**
 * The schema graph: tables as boxes, foreign keys as arrows, a minimap.
 *
 * The component is the lazy chunk's whole payload (webcola rides with it). It
 * receives the already-fetched tree and fk payloads, derives the model, lays it
 * out on the main thread and renders one SVG. Nothing here talks to the
 * gateway: the schema panel owns the entry/scope selector and the fetch, and
 * this component only draws what it was handed.
 *
 * Two interactions are deliberate:
 *
 * - Clicking a table (or pressing Enter/Space on it) opens the data grid for
 *   that table. The panel delivers it as the decided `table:<schema>.<name>`
 *   focus, so the graph and an outside caller share one protocol.
 * - Zoom and pan are view-local. `fit` returns to the whole graph; the minimap
 *   shows where the frame currently is and centres on a click.
 */
import { useCallback, useEffect, useId, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from "react";

import type { SchemaFkWire, SchemaScope, SchemaTreeWire } from "../../shared.ts";
import { SCHEMA_GRAPH_ENGINE } from "../../shared.ts";
import type { Translate } from "../copy.ts";
import {
  buildGraph,
  fitTransform,
  initialTransform,
  layoutBounds,
  minimapTransform,
  visibleGraphRect,
  zoomViewport,
  type Viewport,
} from "./graph-model.ts";
import { edgeBends, edgePath, layoutGraph } from "./graph-layout.ts";

/** What the schema panel hands the graph. */
export interface GraphProps {
  readonly tree: SchemaTreeWire;
  readonly fk: SchemaFkWire;
  /** The scope the payloads were read under; `all` labels every node's schema. */
  readonly scope: SchemaScope;
  readonly t: Translate;
  /** Deliver the table as the console's `table:<schema>.<name>` focus. */
  readonly onOpenTable: (schema: string, name: string) => void;
}

/** The minimap box, in pixels. Kept small: it is orientation, not navigation. */
const MINIMAP_WIDTH = 180;
const MINIMAP_HEIGHT = 110;
const MINIMAP_PADDING = 6;

/** The frame used before the browser reports a size (and in jsdom, which has none). */
const DEFAULT_FRAME = { width: 960, height: 600 };

/**
 * Draw the schema graph.
 * @param props - both catalog payloads, the scope, the translator and the focus sink.
 */
export function Graph({ tree, fk, scope, t, onOpenTable }: GraphProps) {
  const model = useMemo(() => buildGraph(tree, fk), [tree, fk]);
  const placed = useMemo(() => layoutGraph(model), [model]);
  const bounds = useMemo(() => layoutBounds(placed, 40), [placed]);
  const bends = useMemo(() => edgeBends(model), [model]);
  const byId = useMemo(() => new Map(placed.map(node => [node.id, node])), [placed]);

  const [frame, setFrame] = useState(DEFAULT_FRAME);
  const [viewport, setViewport] = useState<Viewport>();
  const frameRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // A new payload is a new graph; keeping the old zoom over it would land the
  // reader on empty space after a scope switch.
  useEffect(() => {
    setViewport(undefined);
  }, [model]);

  useEffect(() => {
    const element = frameRef.current;
    if (element === null) return undefined;
    const measure = (): void => {
      const rect = element.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) setFrame({ width: rect.width, height: rect.height });
    };
    measure();
    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(measure);
    observer?.observe(element);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const fit = useMemo(
    () => fitTransform(bounds.width, bounds.height, frame.width, frame.height),
    [bounds, frame],
  );
  const opening = useMemo(
    () => initialTransform(bounds, frame.width, frame.height),
    [bounds, frame],
  );
  const active = viewport ?? opening;

  const zoom = useCallback(
    (factor: number) => {
      setViewport(zoomViewport(active, factor, { x: frame.width / 2, y: frame.height / 2 }));
    },
    [active, frame],
  );

  // React attaches wheel listeners passively, so the zoom listener is native
  // and non-passive: otherwise the page scrolls behind the graph.
  useEffect(() => {
    const element = svgRef.current;
    if (element === null) return undefined;
    const onWheel = (event: WheelEvent): void => {
      event.preventDefault();
      const rect = element.getBoundingClientRect();
      const anchor = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      setViewport(current => zoomViewport(current ?? fit, Math.exp(-event.deltaY * 0.0015), anchor));
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [fit]);

  const pan = useRef<{ readonly x: number; readonly y: number } | null>(null);
  const onPointerDown = useCallback((event: ReactPointerEvent<SVGSVGElement>) => {
    if (event.button !== 0) return;
    // A press that starts on a node belongs to the node (open its table), not
    // to the canvas. Capturing the pointer here would also redirect the click
    // event to the SVG and the node's handler would never run.
    const origin = event.target as Element | null;
    if (origin !== null && origin.closest("[data-pgc-graph-node]") !== null) return;
    pan.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }, []);
  const onPointerMove = useCallback(
    (event: ReactPointerEvent<SVGSVGElement>) => {
      const start = pan.current;
      if (start === null) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      pan.current = { x: event.clientX, y: event.clientY };
      setViewport(current => {
        const from = current ?? fit;
        return { ...from, tx: from.tx + dx, ty: from.ty + dy };
      });
    },
    [fit],
  );
  const endPan = useCallback(() => {
    pan.current = null;
  }, []);

  const markerId = `pgc-arrow-${useId().replace(/[^a-zA-Z0-9_-]/gu, "")}`;

  const map = minimapTransform(bounds, MINIMAP_WIDTH, MINIMAP_HEIGHT, MINIMAP_PADDING);
  const visible = visibleGraphRect(active, frame.width, frame.height);

  const centerOnMinimap = useCallback(
    (event: ReactMouseEvent<SVGRectElement>) => {
      const rect = event.currentTarget.ownerSVGElement?.getBoundingClientRect();
      if (rect === undefined || rect.width === 0) return;
      const mapX = (event.clientX - rect.left) * (MINIMAP_WIDTH / rect.width);
      const mapY = (event.clientY - rect.top) * (MINIMAP_HEIGHT / rect.height);
      const graphX = (mapX - map.offsetX) / map.scale;
      const graphY = (mapY - map.offsetY) / map.scale;
      setViewport({ ...active, tx: frame.width / 2 - graphX * active.scale, ty: frame.height / 2 - graphY * active.scale });
    },
    [active, frame, map],
  );

  const rootAttributes = {
    "data-pgc-graph": "",
    "data-pgc-graph-engine": SCHEMA_GRAPH_ENGINE,
    "data-pgc-graph-scale": active.scale.toFixed(3),
    "data-pgc-graph-dangling": String(model.dangling),
  } as const;

  if (model.nodes.length === 0) {
    return (
      <section className="pgc-graph pgc-graph-empty" {...rootAttributes}>
        <p className="pgc-empty" data-pgc-graph-empty="">
          {t("pg-console.graphEmpty")}
        </p>
      </section>
    );
  }

  return (
    <section className="pgc-graph" {...rootAttributes}>
      <header className="pgc-graph-toolbar">
        <p className="pgc-graph-hint">{t("pg-console.graphHint")}</p>
        {model.dangling === 0 ? null : (
          <span className="pgc-graph-dangling" data-pgc-graph-dangling-note="">
            {t("pg-console.graphDangling", { count: model.dangling })}
          </span>
        )}
        <span className="pgc-graph-controls" role="group" aria-label={t("pg-console.graphMinimap")}>
          <button type="button" className="pgc-button" data-pgc-graph-action="zoom-in" onClick={() => zoom(1.25)}>
            {t("pg-console.graphZoomIn")}
          </button>
          <button type="button" className="pgc-button" data-pgc-graph-action="zoom-out" onClick={() => zoom(0.8)}>
            {t("pg-console.graphZoomOut")}
          </button>
          <button type="button" className="pgc-button" data-pgc-graph-action="fit" onClick={() => setViewport(fit)}>
            {t("pg-console.graphFit")}
          </button>
        </span>
      </header>

      <div className="pgc-graph-frame" ref={frameRef}>
        <svg
          className="pgc-graph-canvas"
          ref={svgRef}
          role="img"
          aria-label={t("pg-console.schemaModeGraph")}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endPan}
          onPointerLeave={endPan}
        >
          <defs>
            <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="pgc-graph-arrow" />
            </marker>
          </defs>
          <g transform={`translate(${active.tx} ${active.ty}) scale(${active.scale})`}>
            {model.edges.map((edge, index) => {
              const source = byId.get(`${edge.schema}.${edge.table}`);
              const target = byId.get(`${edge.refSchema}.${edge.refTable}`);
              if (source === undefined || target === undefined) return null;
              return (
                <path
                  key={edge.id}
                  className="pgc-graph-edge"
                  data-pgc-graph-edge={edge.id}
                  d={edgePath(source, target, bends[index] ?? 0)}
                  markerEnd={`url(#${markerId})`}
                >
                  <title>{`${edge.schema}.${edge.table} → ${edge.refSchema}.${edge.refTable}`}</title>
                </path>
              );
            })}
            {placed.map(node => (
              <g
                key={node.id}
                className="pgc-graph-node"
                data-pgc-graph-node={node.id}
                transform={`translate(${node.x} ${node.y})`}
                role="button"
                tabIndex={0}
                aria-label={`${node.schema}.${node.name}`}
                onClick={() => onOpenTable(node.schema, node.name)}
                onKeyDown={event => {
                  if (event.key !== "Enter" && event.key !== " ") return;
                  event.preventDefault();
                  onOpenTable(node.schema, node.name);
                }}
              >
                <rect className="pgc-graph-node-box" width={node.width} height={node.height} rx={8} />
                {scope === "all" ? (
                  <text className="pgc-graph-node-schema" data-pgc-graph-node-schema="" x={12} y={17}>
                    {node.schema}
                  </text>
                ) : null}
                <text className="pgc-graph-node-name" x={12} y={scope === "all" ? 34 : 22}>
                  {node.name}
                </text>
                {node.columns === 0 ? null : (
                  <text className="pgc-graph-node-count" x={12} y={scope === "all" ? 50 : 40}>
                    {t("pg-console.graphNodeColumns", { count: node.columns })}
                  </text>
                )}
              </g>
            ))}
          </g>
        </svg>

        <svg
          className="pgc-graph-minimap"
          data-pgc-graph-minimap=""
          viewBox={`0 0 ${String(MINIMAP_WIDTH)} ${String(MINIMAP_HEIGHT)}`}
          role="img"
          aria-label={t("pg-console.graphMinimap")}
        >
          {placed.map(node => (
            <rect
              key={node.id}
              data-pgc-minimap-node={node.id}
              x={map.offsetX + node.x * map.scale}
              y={map.offsetY + node.y * map.scale}
              width={node.width * map.scale}
              height={node.height * map.scale}
              rx={1}
            />
          ))}
          <rect
            className="pgc-graph-viewport"
            data-pgc-graph-viewport=""
            x={map.offsetX + visible.x * map.scale}
            y={map.offsetY + visible.y * map.scale}
            width={visible.width * map.scale}
            height={visible.height * map.scale}
            rx={2}
            onClick={centerOnMinimap}
          />
        </svg>
      </div>
    </section>
  );
}
