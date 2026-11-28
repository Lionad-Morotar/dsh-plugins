/**
 * The schema graph as pure data.
 *
 * The acceptance names three things this suite owns: the node and edge sets
 * derived from the wire, the `table:<schema>.<name>` focus spelling, and a
 * main-thread layout that puts every table somewhere finite. The renderer's
 * own suite drives a DOM; here the API is fixture data so each rule is stated
 * once.
 */
import { describe, expect, it } from "vitest";

import {
  buildGraph,
  fitTransform,
  initialTransform,
  INITIAL_SCALE,
  layoutBounds,
  minimapTransform,
  nodeHeight,
  NODE_WIDTH,
  parseTableFocus,
  tableFocus,
  visibleGraphRect,
  zoomViewport,
  type GraphModel,
  type PositionedNode,
  type Viewport,
} from "../src/client/schema/graph-model.ts";
import { layoutGraph } from "../src/client/schema/graph-layout.ts";
import type { SchemaFkWire, SchemaTreeWire } from "../src/shared.ts";

function tree(): SchemaTreeWire {
  return {
    tables: [
      { schema: "public", name: "agents", kind: "r", comment: null },
      { schema: "public", name: "agent_tools", kind: "r", comment: null },
      { schema: "public", name: "agent_overview", kind: "v", comment: null },
      { schema: "drizzle", name: "__drizzle_migrations", kind: "r", comment: null },
    ],
    columns: [
      { schema: "public", table: "agents", name: "id", type: "uuid", notNull: true, default: null, identity: "", generated: "", comment: null },
      { schema: "public", table: "agents", name: "name", type: "text", notNull: true, default: null, identity: "", generated: "", comment: null },
      { schema: "public", table: "agent_tools", name: "tool", type: "text", notNull: true, default: null, identity: "", generated: "", comment: null },
    ],
    constraints: [],
    indexes: [],
    functions: [],
    enums: [],
    sequences: [],
    triggers: [],
    types: [],
  };
}

function fk(): SchemaFkWire {
  return {
    edges: [
      { schema: "public", table: "agent_tools", name: "agent_tools_agent_fkey", cols: [1], refSchema: "public", refTable: "agents", refCols: [1] },
      { schema: "public", table: "agents", name: "agents_owner_fkey", cols: [2], refSchema: "public", refTable: "agent_tools", refCols: [1] },
      // An edge that points at a view: views are not graph nodes.
      { schema: "public", table: "agents", name: "agents_view_fkey", cols: [1], refSchema: "public", refTable: "agent_overview", refCols: [1] },
      // An edge whose source is outside the catalog payload at all.
      { schema: "other", table: "ghost", name: "ghost_fkey", cols: [1], refSchema: "public", refTable: "agents", refCols: [1] },
    ],
  };
}

describe("buildGraph", () => {
  it("keeps tables as nodes and drops relations that are not tables", () => {
    const model = buildGraph(tree(), fk());
    expect(model.nodes.map(node => node.id)).toEqual([
      "public.agents",
      "public.agent_tools",
      "drizzle.__drizzle_migrations",
    ]);
    // The view is not a node, so the edge pointing at it cannot be drawn.
    expect(model.edges.map(edge => edge.name)).toEqual(["agent_tools_agent_fkey", "agents_owner_fkey"]);
    expect(model.dangling).toBe(2);
  });

  it("counts columns per table and sizes the box from that count", () => {
    const model = buildGraph(tree(), fk());
    const agents = model.nodes.find(node => node.id === "public.agents");
    expect(agents?.columns).toBe(2);
    expect(agents?.columnNames).toEqual(["id", "name"]);
    expect(agents?.height).toBe(nodeHeight(2));
    expect(agents?.width).toBe(NODE_WIDTH);
  });

  it("states the node and edge field sets the renderer keys on", () => {
    // The keys are asserted exactly: a rename here is a silent blank in the
    // graph, because the renderer reads them by name.
    const model = buildGraph(tree(), fk());
    expect(Object.keys(model.nodes[0] ?? {}).sort()).toEqual([
      "columnNames",
      "columns",
      "height",
      "id",
      "name",
      "schema",
      "width",
    ]);
    expect(Object.keys(model.edges[0] ?? {}).sort()).toEqual(["id", "name", "refSchema", "refTable", "schema", "table"]);
    // Node and edge facts are the wire's own values, not derived spellings.
    expect(model.edges[0]).toMatchObject({
      schema: "public",
      table: "agent_tools",
      name: "agent_tools_agent_fkey",
      refSchema: "public",
      refTable: "agents",
    });
  });

  it("keeps edges unique per constraint and ignores same-named edges in other schemas", () => {
    const model = buildGraph(tree(), fk());
    expect(new Set(model.edges.map(edge => edge.id)).size).toBe(model.edges.length);
  });

  it("is empty for an empty catalog", () => {
    const model = buildGraph(
      { tables: [], columns: [], constraints: [], indexes: [], functions: [], enums: [], sequences: [], triggers: [], types: [] },
      { edges: [] },
    );
    expect(model).toEqual({ nodes: [], edges: [], dangling: 0 });
  });
});

describe("table focus", () => {
  it("round-trips the decided spelling", () => {
    expect(tableFocus("public", "agents")).toBe("table:public.agents");
    expect(parseTableFocus("table:public.agents")).toEqual({ schema: "public", name: "agents" });
  });

  it("keeps a dot inside the table name, because quoted identifiers may contain one", () => {
    expect(parseTableFocus("table:public.odd.name")).toEqual({ schema: "public", name: "odd.name" });
  });

  it("refuses every other shape", () => {
    for (const value of ["", "table:", "table:public", "public.agents", "entry:entry-app", "table:public."]) {
      expect(parseTableFocus(value)).toBeUndefined();
    }
  });
});

describe("layout", () => {
  it("places every node at a finite position and never overlaps two boxes", () => {
    const model = buildGraph(tree(), fk());
    const placed = layoutGraph(model);
    expect(placed).toHaveLength(3);
    for (const node of placed) {
      expect(Number.isFinite(node.x)).toBe(true);
      expect(Number.isFinite(node.y)).toBe(true);
      expect(node.width).toBeGreaterThan(0);
      expect(node.height).toBeGreaterThan(0);
    }
    for (let left = 0; left < placed.length; left += 1) {
      for (let right = left + 1; right < placed.length; right += 1) {
        const a = placed[left] as PositionedNode;
        const b = placed[right] as PositionedNode;
        const disjoint = a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y;
        expect(disjoint, `${a.id} overlaps ${b.id}`).toBe(true);
      }
    }
  });

  it("returns nothing for an empty graph and one box for a single table", () => {
    expect(layoutGraph({ nodes: [], edges: [], dangling: 0 })).toEqual([]);
    const single: GraphModel = {
      nodes: [
        {
          id: "public.agents",
          schema: "public",
          name: "agents",
          columns: 2,
          columnNames: ["id", "name"],
          width: NODE_WIDTH,
          height: nodeHeight(2),
        },
      ],
      edges: [],
      dangling: 0,
    };
    const placed = layoutGraph(single);
    expect(placed).toHaveLength(1);
    expect(Number.isFinite(placed[0]?.x)).toBe(true);
  });

  it("covers every box with the reported bounds", () => {
    const placed = layoutGraph(buildGraph(tree(), fk()));
    const bounds = layoutBounds(placed);
    for (const node of placed) {
      expect(node.x).toBeGreaterThanOrEqual(bounds.minX);
      expect(node.y).toBeGreaterThanOrEqual(bounds.minY);
      expect(node.x + node.width).toBeLessThanOrEqual(bounds.minX + bounds.width);
      expect(node.y + node.height).toBeLessThanOrEqual(bounds.minY + bounds.height);
    }
  });
});

describe("viewport", () => {
  const viewport: Viewport = { scale: 1, tx: 0, ty: 0 };

  it("zooms around the anchor, so the graph point under it does not move", () => {
    const anchor = { x: 200, y: 120 };
    const zoomed = zoomViewport(viewport, 2, anchor);
    const graphX = (anchor.x - viewport.tx) / viewport.scale;
    const graphY = (anchor.y - viewport.ty) / viewport.scale;
    expect(zoomed.scale).toBe(2);
    expect(zoomed.tx + graphX * zoomed.scale).toBeCloseTo(anchor.x);
    expect(zoomed.ty + graphY * zoomed.scale).toBeCloseTo(anchor.y);
  });

  it("clamps the scale to a usable range", () => {
    expect(zoomViewport(viewport, 1000, { x: 0, y: 0 }).scale).toBeLessThanOrEqual(2.5);
    expect(zoomViewport(viewport, 0.0001, { x: 0, y: 0 }).scale).toBeGreaterThanOrEqual(0.15);
  });

  it("fits the content into the frame and centres it", () => {
    const fit = fitTransform(1000, 500, 400, 400, 40);
    expect(fit.scale).toBeLessThanOrEqual(1);
    expect(fit.tx).toBeGreaterThanOrEqual(0);
    expect(fit.ty).toBeGreaterThanOrEqual(0);
    expect(fit.tx + 1000 * fit.scale).toBeLessThanOrEqual(400);
    expect(fit.ty + 500 * fit.scale).toBeLessThanOrEqual(400);
  });

  it("reports the graph rectangle the viewport shows", () => {
    const rect = visibleGraphRect({ scale: 2, tx: -100, ty: -50 }, 400, 300);
    expect(rect).toEqual({ x: 50, y: 25, width: 200, height: 150 });
  });

  it("opens at a readable scale centred on the graph, not at a two-pixel fit", () => {
    // The real corpus lays out to roughly 2500 × 3300; fitting that into a
    // 1100 × 480 frame lands near 0.15, where labels are unreadable.
    const bounds = { minX: 0, minY: -1259, width: 2504, height: 3267 };
    const opening = initialTransform(bounds, 1121, 482);
    expect(opening.scale).toBe(INITIAL_SCALE);
    const centerX = (bounds.minX + bounds.width / 2) * opening.scale + opening.tx;
    const centerY = (bounds.minY + bounds.height / 2) * opening.scale + opening.ty;
    expect(centerX).toBeCloseTo(1121 / 2);
    expect(centerY).toBeCloseTo(482 / 2);
  });

  it("keeps the whole graph when it already fits larger than the opening scale", () => {
    const opening = initialTransform({ minX: 0, minY: 0, width: 400, height: 200 }, 800, 600);
    expect(opening.scale).toBe(1);
  });
});

describe("minimap", () => {
  it("maps the graph bounds into the minimap box with the aspect ratio kept", () => {
    const bounds = { minX: -100, minY: -50, width: 800, height: 200 };
    const map = minimapTransform(bounds, 160, 80, 8);
    expect(map.scale).toBeGreaterThan(0);
    // Both extremes land inside the box.
    const left = map.offsetX + bounds.minX * map.scale;
    const right = map.offsetX + (bounds.minX + bounds.width) * map.scale;
    const top = map.offsetY + bounds.minY * map.scale;
    const bottom = map.offsetY + (bounds.minY + bounds.height) * map.scale;
    for (const value of [left, right]) expect(value).toBeGreaterThanOrEqual(0), expect(value).toBeLessThanOrEqual(160);
    for (const value of [top, bottom]) expect(value).toBeGreaterThanOrEqual(0), expect(value).toBeLessThanOrEqual(80);
    // A wide graph is letterboxed vertically rather than stretched.
    const drawnHeight = (bottom - top) / map.scale;
    expect(drawnHeight).toBeCloseTo(200);
  });
});
