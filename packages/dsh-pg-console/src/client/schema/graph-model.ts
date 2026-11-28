/**
 * The schema graph as pure data.
 *
 * Three things live here and none of them touches a DOM:
 *
 * - **The model**: which catalog rows become nodes, which foreign keys become
 *   edges, and what happens to edges whose other end is not drawn. The node and
 *   edge objects carry the wire's own schema/table/name values, because the
 *   focus protocol and the data grid address a table by exactly that spelling.
 * - **The focus spelling**: `table:<schema>.<name>`, parsed in one place. A
 *   table name may itself contain a dot (quoted identifiers allow it), so only
 *   the first dot separates schema from name.
 * - **The viewport math**: zoom around an anchor, fit a content box into a
 *   frame, and map graph coordinates into the minimap. Keeping this arithmetic
 *   here is what lets the minimap and the zoom buttons be tested without a
 *   layout engine.
 */
import type { SchemaFkWire, SchemaTreeWire } from "../../shared.ts";

// The focus spelling lives in its own module so the boot-bundle consumers
// (`view`, `data`, `schema`) do not pull this file's viewport arithmetic in
// with it. Re-exported here because the graph is the spelling's home concept.
export { parseTableFocus, tableFocus } from "./focus.ts";

/** Box width; every node is the same width so labels line up in rows. */
export const NODE_WIDTH = 200;

/** Header plus the column-count line; the box does not grow with column count. */
const NODE_HEADER_HEIGHT = 30;
const NODE_LINE_HEIGHT = 14;
const NODE_PADDING = 8;

/** How many column names a node lists before it only shows the count. */
export const NODE_COLUMN_SAMPLE = 5;

/** The smallest zoom the reader can reach; below this labels are unreadable. */
export const MIN_SCALE = 0.15;

/** The largest zoom; the graph is for topology, not for editing. */
export const MAX_SCALE = 2.5;

/** One table, as the graph draws it. */
export interface GraphNode {
  /** `${schema}.${name}`; also the focus target's spelling. */
  readonly id: string;
  readonly schema: string;
  readonly name: string;
  /** How many columns the table has, whether or not they are all listed. */
  readonly columns: number;
  /** The first {@link NODE_COLUMN_SAMPLE} column names, in catalog order. */
  readonly columnNames: readonly string[];
  readonly width: number;
  readonly height: number;
}

/** One foreign key whose two ends are both drawn. */
export interface GraphEdge {
  readonly id: string;
  readonly schema: string;
  readonly table: string;
  readonly name: string;
  readonly refSchema: string;
  readonly refTable: string;
}

/** What the graph needs from the catalog, plus what it had to drop. */
export interface GraphModel {
  readonly nodes: readonly GraphNode[];
  readonly edges: readonly GraphEdge[];
  /**
   * Foreign keys not drawn because an endpoint is outside the node set.
   *
   * A view is a legitimate target in PostgreSQL but not a node here, and a
   * cross-schema key can point outside the chosen scope. Counting them keeps
   * the omission visible instead of silently showing a smaller graph.
   */
  readonly dangling: number;
}

/**
 * Box height for a table with `columns` columns.
 * @param columns - column count; only the presence of the sample list matters.
 * @returns the height in graph units.
 */
export function nodeHeight(columns: number): number {
  const lines = columns === 0 ? 0 : 1;
  return NODE_HEADER_HEIGHT + NODE_PADDING * 2 + NODE_LINE_HEIGHT * lines;
}

/**
 * Build the graph from one tree payload and one fk payload.
 *
 * Nodes are real relations only (`r` and `p`): views and materialized views do
 * not participate in foreign keys as sources, and the acceptance's 86-node
 * count is the table count. Edges are kept only when both endpoints are nodes;
 * the rest are counted in `dangling`.
 * @param tree - the tree domain payload for the same entry and scope.
 * @param fk - the fk domain payload for the same entry and scope.
 * @returns nodes, drawable edges and the dangling count.
 */
export function buildGraph(tree: SchemaTreeWire, fk: SchemaFkWire): GraphModel {
  const columnNames = new Map<string, string[]>();
  for (const column of tree.columns) {
    const key = `${column.schema}.${column.table}`;
    const list = columnNames.get(key);
    if (list === undefined) columnNames.set(key, [column.name]);
    else list.push(column.name);
  }

  const nodes: GraphNode[] = [];
  const byId = new Set<string>();
  for (const table of tree.tables) {
    if (table.kind !== "r" && table.kind !== "p") continue;
    const id = `${table.schema}.${table.name}`;
    if (byId.has(id)) continue;
    byId.add(id);
    const names = columnNames.get(id) ?? [];
    nodes.push({
      id,
      schema: table.schema,
      name: table.name,
      columns: names.length,
      columnNames: names.slice(0, NODE_COLUMN_SAMPLE),
      width: NODE_WIDTH,
      height: nodeHeight(names.length),
    });
  }

  const edges: GraphEdge[] = [];
  let dangling = 0;
  for (const edge of fk.edges) {
    if (!byId.has(`${edge.schema}.${edge.table}`) || !byId.has(`${edge.refSchema}.${edge.refTable}`)) {
      dangling += 1;
      continue;
    }
    edges.push({
      id: `${edge.schema}.${edge.table}.${edge.name}`,
      schema: edge.schema,
      table: edge.table,
      name: edge.name,
      refSchema: edge.refSchema,
      refTable: edge.refTable,
    });
  }

  return { nodes, edges, dangling };
}

/** One node after layout; the renderer reads these x/y values directly. */
export interface PositionedNode extends GraphNode {
  readonly x: number;
  readonly y: number;
}

/** The rectangle every node fits into, with a little air for labels. */
export interface GraphBounds {
  readonly minX: number;
  readonly minY: number;
  readonly width: number;
  readonly height: number;
}

/**
 * The bounding box of a set of placed nodes.
 * @param nodes - placed nodes.
 * @param padding - air added on every side.
 * @returns the bounds, or a zero box when there are no nodes.
 */
export function layoutBounds(nodes: readonly PositionedNode[], padding = 24): GraphBounds {
  if (nodes.length === 0) return { minX: 0, minY: 0, width: 0, height: 0 };
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const node of nodes) {
    minX = Math.min(minX, node.x);
    minY = Math.min(minY, node.y);
    maxX = Math.max(maxX, node.x + node.width);
    maxY = Math.max(maxY, node.y + node.height);
  }
  return { minX: minX - padding, minY: minY - padding, width: maxX - minX + padding * 2, height: maxY - minY + padding * 2 };
}

/** How the graph is mapped into the frame: screen = graph * scale + translation. */
export interface Viewport {
  readonly scale: number;
  readonly tx: number;
  readonly ty: number;
}

/** The untouched viewport: graph units are screen pixels, origin at the corner. */
export const IDENTITY_VIEWPORT: Viewport = { scale: 1, tx: 0, ty: 0 };

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

/**
 * Zoom around a screen anchor, so the graph point under it stays put.
 * @param viewport - the current transform.
 * @param factor - multiplied into the scale.
 * @param anchor - the screen point to keep fixed (the pointer or the frame centre).
 * @returns the new transform, with the scale clamped to the usable range.
 */
export function zoomViewport(viewport: Viewport, factor: number, anchor: { readonly x: number; readonly y: number }): Viewport {
  const scale = clamp(viewport.scale * factor, MIN_SCALE, MAX_SCALE);
  const ratio = scale / viewport.scale;
  return {
    scale,
    tx: anchor.x - (anchor.x - viewport.tx) * ratio,
    ty: anchor.y - (anchor.y - viewport.ty) * ratio,
  };
}

/**
 * Fit a content box into a frame, centred and never enlarged past 1:1.
 * @param contentWidth - content width in graph units.
 * @param contentHeight - content height in graph units.
 * @param viewWidth - frame width in pixels.
 * @param viewHeight - frame height in pixels.
 * @param padding - air kept on every side, in pixels.
 * @returns the transform that shows the whole content.
 */
export function fitTransform(
  contentWidth: number,
  contentHeight: number,
  viewWidth: number,
  viewHeight: number,
  padding = 32,
): Viewport {
  const usableWidth = Math.max(1, viewWidth - padding * 2);
  const usableHeight = Math.max(1, viewHeight - padding * 2);
  const width = Math.max(1, contentWidth);
  const height = Math.max(1, contentHeight);
  const scale = clamp(Math.min(usableWidth / width, usableHeight / height), MIN_SCALE, 1);
  return {
    scale,
    tx: (viewWidth - width * scale) / 2,
    ty: (viewHeight - height * scale) / 2,
  };
}

/**
 * The preferred opening scale.
 *
 * A whole 86-table graph fitted into the frame is unreadable (labels land
 * around two pixels tall), so the graph opens at a scale a reader can read and
 * centres on the layout; the minimap and the fit button show the whole. This is
 * the gel-ui model: zoom 1 and a centred position, not fit-to-screen.
 */
export const INITIAL_SCALE = 0.8;

/**
 * The opening transform: a readable scale centred on the graph.
 * @param bounds - the graph's bounding box.
 * @param viewWidth - frame width in pixels.
 * @param viewHeight - frame height in pixels.
 * @param preferred - the readable scale to use unless the whole graph already fits larger.
 * @returns the transform.
 */
export function initialTransform(
  bounds: GraphBounds,
  viewWidth: number,
  viewHeight: number,
  preferred = INITIAL_SCALE,
): Viewport {
  const whole = fitTransform(bounds.width, bounds.height, viewWidth, viewHeight);
  const scale = clamp(Math.max(whole.scale, preferred), MIN_SCALE, 1);
  return {
    scale,
    tx: viewWidth / 2 - (bounds.minX + bounds.width / 2) * scale,
    ty: viewHeight / 2 - (bounds.minY + bounds.height / 2) * scale,
  };
}

/** The graph rectangle a viewport currently shows. */
export function visibleGraphRect(
  viewport: Viewport,
  viewWidth: number,
  viewHeight: number,
): { readonly x: number; readonly y: number; readonly width: number; readonly height: number } {
  return {
    x: -viewport.tx / viewport.scale,
    y: -viewport.ty / viewport.scale,
    width: viewWidth / viewport.scale,
    height: viewHeight / viewport.scale,
  };
}

/** How graph coordinates map into the minimap box. */
export interface MinimapTransform {
  readonly scale: number;
  readonly offsetX: number;
  readonly offsetY: number;
}

/**
 * Fit the graph bounds into the minimap, keeping the aspect ratio.
 * @param bounds - the graph's bounding box.
 * @param boxWidth - minimap width in pixels.
 * @param boxHeight - minimap height in pixels.
 * @param padding - air kept on every side.
 * @returns scale and offsets: `px = offsetX + x * scale`.
 */
export function minimapTransform(bounds: GraphBounds, boxWidth: number, boxHeight: number, padding = 4): MinimapTransform {
  const usableWidth = Math.max(1, boxWidth - padding * 2);
  const usableHeight = Math.max(1, boxHeight - padding * 2);
  const width = Math.max(1, bounds.width);
  const height = Math.max(1, bounds.height);
  const scale = Math.min(usableWidth / width, usableHeight / height);
  return {
    scale,
    offsetX: padding + (usableWidth - width * scale) / 2 - bounds.minX * scale,
    offsetY: padding + (usableHeight - height * scale) / 2 - bounds.minY * scale,
  };
}
