/**
 * Main-thread layout for the schema graph.
 *
 * The engine is webcola's stress-majorization layout, vendored under
 * `vendor/webcola` (MIT, see VENDOR.md). It is deliberately not a worker: the
 * accepted corpus is 86 nodes and 51 edges, and webcola's `start()` runs its
 * iterations synchronously — a worker would add a message protocol and a
 * second copy of the graph without changing what the reader sees.
 *
 * The adapter is the part adapted from gel-ui's `webcolaLayout.ts`: node
 * margins and the overlap-removal pass. The gel node types (object / linkprop /
 * virtual) are gone; only tables are nodes and only foreign keys are links, so
 * the port machinery (`aStar`, `grid`, port assignment) has no input and is not
 * vendored.
 */
import { Layout, type Link, type Node } from "./vendor/webcola/layout.js";
import { Rectangle, removeOverlaps } from "./vendor/webcola/rectangle.js";
import type { GraphModel, PositionedNode } from "./graph-model.ts";

/** Air kept around every box during layout, in graph units. */
const NODE_MARGIN = 28;

/**
 * How far apart linked boxes try to sit, in graph units.
 *
 * Large distances give the stress pass more room than 86 boxes need and push
 * the graph past 3000 units tall, which makes the fit view useless. 200 keeps
 * connected clusters readable without turning the layout into a pile.
 */
const LINK_DISTANCE = 200;

/**
 * Layout iterations.
 *
 * webcola's three phases: unconstrained stress majorization, user constraints,
 * then all constraints (which is where the non-overlap pass participates).
 * Fixed counts keep the output deterministic for a given starting grid; the
 * counts are the port's, not tuned for a particular corpus.
 */
const ITERATIONS: readonly [number, number, number] = [40, 20, 40];

/** A webcola node that remembers which table it belongs to. */
interface ColaBox {
  readonly id: string;
  readonly index: number;
  x: number;
  y: number;
  readonly width: number;
  readonly height: number;
}

/**
 * Place every node.
 *
 * Starting positions are a deterministic grid: webcola's force pass is much
 * better behaved from a spread-out start than from all-zero coordinates, and a
 * deterministic start keeps tests and screenshots comparable between runs.
 * @param model - the nodes and edges to place.
 * @returns the same nodes with finite x/y values.
 */
export function layoutGraph(model: GraphModel): readonly PositionedNode[] {
  if (model.nodes.length === 0) return [];

  const tallest = model.nodes.reduce((height, node) => Math.max(height, node.height), 0);
  const perRow = Math.max(1, Math.ceil(Math.sqrt(model.nodes.length)));
  const boxes: ColaBox[] = model.nodes.map((node, index) => ({
    id: node.id,
    index,
    x: (index % perRow) * (node.width + NODE_MARGIN * 2),
    y: Math.floor(index / perRow) * (tallest + NODE_MARGIN * 2),
    width: node.width,
    height: node.height,
  }));

  const boxOf = new Map(boxes.map(box => [box.id, box]));
  const links: Link<Node | number>[] = [];
  for (const edge of model.edges) {
    const source = boxOf.get(`${edge.schema}.${edge.table}`);
    const target = boxOf.get(`${edge.refSchema}.${edge.refTable}`);
    if (source === undefined || target === undefined) continue;
    links.push({ source, target });
  }

  const layout = new Layout();
  layout
    .handleDisconnected(false)
    .linkDistance(LINK_DISTANCE)
    .avoidOverlaps(true)
    .nodes(boxes)
    .links(links);
  const [unconstrained, userConstraints, allConstraints] = ITERATIONS;
  layout.start(unconstrained, userConstraints, allConstraints, 0);

  const rects = boxes.map(box => new Rectangle(box.x, box.x + box.width, box.y, box.y + box.height));
  removeOverlaps(rects);

  return model.nodes.map((node, index) => {
    const rect = rects[index];
    return {
      ...node,
      x: rect === undefined ? 0 : Math.round(rect.x),
      y: rect === undefined ? 0 : Math.round(rect.y),
    };
  });
}

/** Where a ray from a node's centre toward a point leaves the node's box. */
function borderPoint(node: PositionedNode, toward: { readonly x: number; readonly y: number }): { x: number; y: number } {
  const cx = node.x + node.width / 2;
  const cy = node.y + node.height / 2;
  const dx = toward.x - cx;
  const dy = toward.y - cy;
  if (dx === 0 && dy === 0) return { x: cx, y: cy };
  const halfWidth = node.width / 2;
  const halfHeight = node.height / 2;
  const scaleX = dx === 0 ? Infinity : halfWidth / Math.abs(dx);
  const scaleY = dy === 0 ? Infinity : halfHeight / Math.abs(dy);
  const t = Math.min(scaleX, scaleY);
  return { x: cx + dx * t, y: cy + dy * t };
}

/**
 * A cubic Bézier between two node borders, with parallel edges fanned out.
 *
 * The bend is perpendicular to the dominant axis and depends on the edge's
 * index among the edges it shares a node pair with, so two foreign keys between
 * the same tables do not draw one line on top of the other.
 * @param source - the referencing table.
 * @param target - the referenced table.
 * @param bend - fan-out offset in graph units; 0 draws the direct curve.
 * @returns an SVG path `d` attribute.
 */
export function edgePath(source: PositionedNode, target: PositionedNode, bend = 0): string {
  const sourceCenter = { x: source.x + source.width / 2, y: source.y + source.height / 2 };
  const targetCenter = { x: target.x + target.width / 2, y: target.y + target.height / 2 };
  const start = borderPoint(source, targetCenter);
  const end = borderPoint(target, sourceCenter);
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const horizontal = Math.abs(dx) >= Math.abs(dy);
  const c1 = horizontal ? { x: start.x + dx * 0.4, y: start.y + bend } : { x: start.x + bend, y: start.y + dy * 0.4 };
  const c2 = horizontal ? { x: end.x - dx * 0.4, y: end.y + bend } : { x: end.x + bend, y: end.y - dy * 0.4 };
  return `M ${start.x} ${start.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${end.x} ${end.y}`;
}

/**
 * Fan-out offsets for a set of edges, so parallel edges stay distinguishable.
 * @param model - the graph whose edges are being drawn.
 * @returns one bend value per edge, in the model's edge order.
 */
export function edgeBends(model: GraphModel): readonly number[] {
  const groups = new Map<string, number>();
  return model.edges.map(edge => {
    const key = [edge.schema, edge.table, edge.refSchema, edge.refTable].sort().join(".");
    const index = groups.get(key) ?? 0;
    groups.set(key, index + 1);
    return index === 0 ? 0 : (index % 2 === 0 ? 1 : -1) * Math.ceil(index / 2) * 26;
  });
}
