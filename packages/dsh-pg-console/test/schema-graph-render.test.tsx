// @vitest-environment jsdom
/**
 * The schema graph through a real React root.
 *
 * jsdom has no layout engine, so the geometry asserted here is what the
 * component itself computes: node count, edge count, the minimap's viewport
 * rectangle and the scale readout. The 86-node corpus is the browser
 * acceptance's job; this suite pins the interactions a reader performs —
 * open a table, zoom, fit.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { bindCopy } from "../src/client/copy.ts";
import { Graph } from "../src/client/schema/Graph.tsx";
import type { SchemaFkWire, SchemaTreeWire } from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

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
      { schema: "public", table: "agents", name: "agents_owner_fkey", cols: [1], refSchema: "public", refTable: "agent_tools", refCols: [1] },
      { schema: "public", table: "agents", name: "agents_view_fkey", cols: [1], refSchema: "public", refTable: "agent_overview", refCols: [1] },
    ],
  };
}

async function settle(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
  });
}

async function mount(options: { readonly scope?: "public" | "all"; readonly empty?: boolean } = {}) {
  const onOpenTable = vi.fn();
  await act(async () => {
    root.render(
      createElement(Graph, {
        tree: options.empty === true ? { ...tree(), tables: [] } : tree(),
        fk: fk(),
        scope: options.scope ?? "public",
        t,
        onOpenTable,
      }),
    );
  });
  await settle();
  return { onOpenTable };
}

describe("the schema graph", () => {
  it("draws one node per table and one edge per foreign key with both ends drawn", async () => {
    await mount();
    const nodes = [...container.querySelectorAll("[data-pgc-graph-node]")];
    // The view is not a node; the drizzle table is (the tree payload decides scope).
    expect(nodes.map(node => node.getAttribute("data-pgc-graph-node"))).toEqual([
      "public.agents",
      "public.agent_tools",
      "drizzle.__drizzle_migrations",
    ]);
    expect(container.querySelectorAll("[data-pgc-graph-edge]")).toHaveLength(2);
    // The third edge points at a view, so it is counted as dangling, not drawn.
    expect(container.querySelector("[data-pgc-graph]")?.getAttribute("data-pgc-graph-dangling")).toBe("1");
  });

  it("declares the engine and the scale on the root, so the chunk is provably the graph", async () => {
    await mount();
    const graph = container.querySelector("[data-pgc-graph]");
    expect(graph?.getAttribute("data-pgc-graph-engine")).toBe("webcola");
    expect(Number(graph?.getAttribute("data-pgc-graph-scale"))).toBeGreaterThan(0);
  });

  it("draws the minimap with one rectangle per node and a viewport rectangle", async () => {
    await mount();
    const minimap = container.querySelector("[data-pgc-graph-minimap]");
    expect(minimap).not.toBeNull();
    expect(minimap?.querySelectorAll("[data-pgc-minimap-node]")).toHaveLength(3);
    expect(minimap?.querySelector("[data-pgc-graph-viewport]")).not.toBeNull();
  });

  it("opens the data grid for a clicked node, including via the keyboard", async () => {
    const { onOpenTable } = await mount();
    const node = container.querySelector<SVGGElement>("[data-pgc-graph-node='public.agents']");
    expect(node).not.toBeNull();
    await act(async () => {
      node?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(onOpenTable).toHaveBeenCalledWith("public", "agents");

    onOpenTable.mockClear();
    await act(async () => {
      node?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    });
    expect(onOpenTable).toHaveBeenCalledWith("public", "agents");
  });

  it("zooms around the frame centre and fits back to the whole graph", async () => {
    await mount();
    const scaleOf = (): number =>
      Number(container.querySelector("[data-pgc-graph]")?.getAttribute("data-pgc-graph-scale"));
    const before = scaleOf();
    const zoomIn = container.querySelector<HTMLButtonElement>("[data-pgc-graph-action='zoom-in']");
    await act(async () => {
      zoomIn?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(scaleOf()).toBeGreaterThan(before);
    const zoomed = scaleOf();
    const fit = container.querySelector<HTMLButtonElement>("[data-pgc-graph-action='fit']");
    await act(async () => {
      fit?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(scaleOf()).toBeLessThan(zoomed);
    const zoomOut = container.querySelector<HTMLButtonElement>("[data-pgc-graph-action='zoom-out']");
    const fitted = scaleOf();
    await act(async () => {
      zoomOut?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(scaleOf()).toBeLessThan(fitted);
  });

  it("shows an empty state instead of an empty canvas", async () => {
    await mount({ empty: true });
    expect(container.querySelector("[data-pgc-graph-empty]")).not.toBeNull();
    expect(container.querySelectorAll("[data-pgc-graph-node]")).toHaveLength(0);
  });

  it("labels the schema on every node when the whole catalog is in scope", async () => {
    await mount({ scope: "all" });
    const labels = [...container.querySelectorAll("[data-pgc-graph-node] [data-pgc-graph-node-schema]")].map(
      node => node.textContent,
    );
    expect(labels).toEqual(["public", "public", "drizzle"]);
  });
});
