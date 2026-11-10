// @vitest-environment jsdom
/**
 * SVG diagram renderer over the real 15-view fixture dump.
 *
 * Layout assertions use the dump's explicit coordinates (jsdom has no layout
 * layer: getBBox/getBoundingClientRect report zeros), DOM assertions use
 * attribute strings. Interaction goes through the renderer's public seams —
 * jsdom's pointer event support is incomplete by design.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { createDiagram } from "../src/client/chunk/diagram.ts";
import type { DiagramAnchor, DiagramNode, DiagramView } from "../src/client/chunk/diagram.ts";

interface DumpNode {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  level?: number;
  parent?: string | null;
  children?: string[];
}

interface DumpEdge {
  id: string;
  source: string;
  target: string;
  label?: string | null;
  points?: Array<[number, number]>;
}

interface DumpView {
  id: string;
  nodes: DumpNode[];
  edges: DumpEdge[];
  bounds: { x: number; y: number; width: number; height: number };
}

const dump = JSON.parse(
  readFileSync(join(import.meta.dirname, "fixtures", "fixture-dump.json"), "utf8"),
) as { views: Record<string, DumpView> };

const VIEWPORT = { scale: 0.75, tx: 12, ty: -8 };

let host: HTMLElement;

function mount(): void {
  host = document.createElement("div");
  document.body.append(host);
}

function nodeG(id: string): SVGGElement {
  const g = host.querySelector(`g[data-id="${id}"]`);
  expect(g, `node ${id} should be rendered`).not.toBeNull();
  return g as SVGGElement;
}

beforeEach(() => {
  document.body.replaceChildren();
  mount();
});

describe("rendering", () => {
  it("renders every view from the fixture dump without losses", () => {
    for (const [id, view] of Object.entries(dump.views)) {
      document.body.replaceChildren();
      mount();
      createDiagram(host, structuredClone(view), { viewport: VIEWPORT });
      expect(host.querySelectorAll("g[data-id]"), `nodes of view ${id}`).toHaveLength(view.nodes.length);
      const shaped = view.edges.filter(edge => Array.isArray(edge.points) && edge.points.length > 0);
      expect(host.querySelectorAll("path.arch-edge-path"), `edges of view ${id}`).toHaveLength(shaped.length);
    }
  });

  it("renders the index view with its 10 nodes and 11 edges", () => {
    const view = structuredClone(dump.views.index as DumpView);
    expect(view.nodes).toHaveLength(10);
    expect(view.edges).toHaveLength(11);
    createDiagram(host, view, { viewport: VIEWPORT });
    expect(host.querySelectorAll("g[data-id]")).toHaveLength(10);
    expect(host.querySelectorAll("path.arch-edge-path")).toHaveLength(11);
  });

  it("decodes every edge path without undefined or NaN coordinates", () => {
    createDiagram(host, structuredClone(dump.views.index as DumpView), { viewport: VIEWPORT });
    for (const path of host.querySelectorAll("path.arch-edge-path")) {
      expect(path.getAttribute("d")).not.toMatch(/undefined|NaN/u);
    }
    const first = host.querySelector("path.arch-edge-path")?.getAttribute("d") ?? "";
    expect(first).toMatch(/^M-?\d+(\.\d+)?,-?\d+(\.\d+)?/u);
  });

  it("places nested-container children at their laid-out absolute coordinates", () => {
    createDiagram(host, structuredClone(dump.views.jump as DumpView), { viewport: VIEWPORT });
    const child = nodeG("dshPlugins.jump.jumpEntry");
    expect(child.getAttribute("transform")).toBe("translate(58 1491)");
    const container = nodeG("dshPlugins.jump");
    expect(container.getAttribute("transform")).toBe("translate(8 8)");
  });

  it("paints containers before their children so children land on top", () => {
    createDiagram(host, structuredClone(dump.views.jump as DumpView), { viewport: VIEWPORT });
    const order = [...host.querySelectorAll("g[data-id]")].map(g => g.getAttribute("data-id"));
    const containerAt = order.indexOf("dshPlugins.jump");
    const childAt = order.indexOf("dshPlugins.jump.jumpEntry");
    expect(containerAt).toBeLessThan(childAt);
  });

  it("leaves cards a wash while containers carry the grouping", () => {
    createDiagram(host, structuredClone(dump.views.jump as DumpView), { viewport: VIEWPORT });
    // `dshPlugins.jump` stops short of the view bounds (its siblings sit below
    // it), so it is an inner container and gets the faint grouping wash. Only
    // a container that covers the whole bounds stays transparent, which the
    // dedicated wash tests pin.
    const containerBody = nodeG("dshPlugins.jump").querySelectorAll("rect")[1];
    const containerFill = containerBody?.getAttribute("fill") ?? "";
    expect(containerFill).toContain("color-mix");
    // Cards are a wash mixed from the host's own tokens: a literal fill is a
    // scheme assumption, and the old saturated block buried its captions on a
    // light host.
    const cardBody = nodeG("dshPlugins.jump.jumpEntry").querySelectorAll("rect")[1];
    const fill = cardBody?.getAttribute("fill") ?? "";
    expect(fill).toContain("color-mix");
    expect(fill).toContain("var(--dsw-alias-bg-layer-1");
  });

  it("applies the given viewport as the initial root transform", () => {
    createDiagram(host, structuredClone(dump.views.index as DumpView), { viewport: VIEWPORT });
    const root = host.querySelector("svg > g");
    expect(root?.getAttribute("transform")).toBe("translate(12 -8) scale(0.75)");
  });
});

describe("interaction seams", () => {
  it("rings the selected node instead of fading the rest", () => {
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView), { viewport: VIEWPORT });
    const ringOf = (id: string): string | null =>
      nodeG(id).querySelector("rect")?.getAttribute("display") ?? null;
    diagram.select("user");
    expect(ringOf("user")).toBe("inline");
    expect(ringOf("dshPlugins")).toBe("none");
    // Selection must never dim the drawing: the fade washed labels into the
    // canvas, which is the readability bug the ring exists to avoid.
    expect(nodeG("user").getAttribute("opacity")).toBeNull();
    expect(nodeG("dshPlugins").getAttribute("opacity")).toBeNull();
    diagram.select(null);
    expect(ringOf("user")).toBe("none");
  });

  it("reports selection changes through onSelect", () => {
    const onSelect = vi.fn();
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView), {
      viewport: VIEWPORT,
      onSelect,
    });
    diagram.select("user");
    expect(onSelect).toHaveBeenCalledWith("user");
  });

  it("pans by screen pixels and reflects it in viewport and transform", () => {
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView), { viewport: VIEWPORT });
    diagram.pan(30, 20);
    expect(diagram.viewport()).toEqual({ scale: 0.75, tx: 42, ty: 12 });
    const root = host.querySelector("svg > g");
    expect(root?.getAttribute("transform")).toBe("translate(42 12) scale(0.75)");
  });

  it("zooms anchored at the given screen point", () => {
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView), { viewport: VIEWPORT });
    diagram.zoomBy(1.12, { x: 10, y: 100 });
    const vp = diagram.viewport();
    expect(vp.scale).toBeCloseTo(0.84, 10);
    expect(vp.tx).toBeCloseTo(12.24, 10);
    expect(vp.ty).toBeCloseTo(-20.96, 10);
  });

  it("clamps zoom into the readable range", () => {
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView), { viewport: VIEWPORT });
    diagram.zoomBy(100, { x: 0, y: 0 });
    expect(diagram.viewport().scale).toBe(4);
    diagram.zoomBy(0.0001, { x: 0, y: 0 });
    expect(diagram.viewport().scale).toBe(0.05);
  });

  it("drags a node by screen pixels, scaling to view coordinates, and reports the move", () => {
    const onMove = vi.fn();
    const view = structuredClone(dump.views.index as DumpView);
    const user = view.nodes.find(node => node.id === "user");
    expect(user).toBeDefined();
    const diagram = createDiagram(host, view, { viewport: VIEWPORT, onMove });
    diagram.dragNode("user", 75, 0);
    const movedX = (user as DumpNode).x + 75 / VIEWPORT.scale;
    expect(onMove).toHaveBeenCalledWith("user", movedX, (user as DumpNode).y);
    expect(nodeG("user").getAttribute("transform")).toBe(`translate(${movedX} ${(user as DumpNode).y})`);
  });

  it("drags a container with its descendants and reports every moved node", () => {
    const onMove = vi.fn();
    const view = structuredClone(dump.views.skin as DumpView);
    const container = view.nodes.find(node => node.id === "dshPlugins.skin");
    expect(container).toBeDefined();
    const childIds = (container as DumpNode).children ?? [];
    expect(childIds.length).toBeGreaterThan(0);
    createDiagram(host, view, { viewport: VIEWPORT, onMove }).dragNode("dshPlugins.skin", 75, 0);
    const dx = 75 / VIEWPORT.scale;
    for (const id of ["dshPlugins.skin", ...childIds]) {
      const node = view.nodes.find(candidate => candidate.id === id) as DumpNode;
      expect(nodeG(id).getAttribute("transform")).toBe(`translate(${node.x + dx} ${node.y})`);
      expect(onMove).toHaveBeenCalledWith(id, node.x + dx, node.y);
    }
    expect(onMove).toHaveBeenCalledTimes(childIds.length + 1);
  });

  it("restores a persisted viewport through setViewport", () => {
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView), { viewport: VIEWPORT });
    diagram.setViewport({ scale: 0.6, tx: -40, ty: 12 });
    expect(diagram.viewport()).toEqual({ scale: 0.6, tx: -40, ty: 12 });
    const root = host.querySelector("svg > g");
    expect(root?.getAttribute("transform")).toBe("translate(-40 12) scale(0.6)");
  });
});

describe("edge labels", () => {
  it("renders each line of a multi-line label as its own text, inside the plate", () => {
    const view = structuredClone(dump.views.index as DumpView);
    // A real label from the model: three lines in the dump, one long span on screen.
    const multi = view.edges.find(edge => typeof edge.label === "string" && edge.label.includes("\n"));
    expect(multi).toBeDefined();
    createDiagram(host, view, { viewport: VIEWPORT });

    const texts = [...host.querySelectorAll("text")];
    expect(texts.filter(text => (text.textContent ?? "").includes("\n"))).toEqual([]);
    for (const line of (multi as DumpEdge).label!.split("\n")) {
      expect(
        texts.some(text => text.textContent === line),
        `line ${JSON.stringify(line)} should have its own text node`,
      ).toBe(true);
    }
  });

  it("hands focus to the diagram container on pointerdown despite preventDefault", () => {
    host.tabIndex = 0;
    createDiagram(host, structuredClone(dump.views.index as DumpView), { viewport: VIEWPORT });
    expect(document.activeElement).not.toBe(host);
    host.querySelector("svg")?.dispatchEvent(
      new PointerEvent("pointerdown", { clientX: 10, clientY: 10, cancelable: true, bubbles: true }),
    );
    expect(document.activeElement).toBe(host);
  });
});

describe("event binding thin layer", () => {
  it("zooms from the pointer position on wheel", () => {
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView), { viewport: VIEWPORT });
    const svg = host.querySelector("svg");
    expect(svg).not.toBeNull();
    (svg as SVGSVGElement).dispatchEvent(
      new WheelEvent("wheel", { deltaY: -100, clientX: 10, clientY: 100, cancelable: true }),
    );
    const vp = diagram.viewport();
    // One mouse notch (100px) applies twice the old fixed 1.12 step, and the
    // zoom stays anchored on the pointer rather than the canvas origin.
    const factor = Math.exp(Math.log(1.12) * 2);
    expect(vp.scale).toBeCloseTo(0.75 * factor, 10);
    expect(vp.tx).toBeCloseTo(10 - (10 - 12) * factor, 10);
    expect(vp.ty).toBeCloseTo(100 - (100 - -8) * factor, 10);
  });

  it("scales the zoom with the wheel delta, so a small trackpad tick barely moves", () => {
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView), { viewport: VIEWPORT });
    host.querySelector("svg")?.dispatchEvent(new WheelEvent("wheel", { deltaY: -8, cancelable: true }));
    expect(diagram.viewport().scale).toBeCloseTo(0.75 * Math.exp((-(-8) / 100) * Math.log(1.12) * 2), 10);
  });

  it("selects and drags a node through pointer events", () => {
    const onSelect = vi.fn();
    const onMove = vi.fn();
    const view = structuredClone(dump.views.index as DumpView);
    const user = view.nodes.find(node => node.id === "user");
    expect(user).toBeDefined();
    createDiagram(host, view, { viewport: VIEWPORT, onSelect, onMove });
    const svg = host.querySelector("svg");
    expect(svg).not.toBeNull();

    nodeG("user").dispatchEvent(
      new PointerEvent("pointerdown", { clientX: 300, clientY: 300, cancelable: true, bubbles: true }),
    );
    expect(onSelect).toHaveBeenCalledWith("user");

    (svg as SVGSVGElement).dispatchEvent(new PointerEvent("pointermove", { clientX: 375, clientY: 300 }));
    (svg as SVGSVGElement).dispatchEvent(new PointerEvent("pointerup", {}));
    expect(onMove).toHaveBeenCalledWith("user", (user as DumpNode).x + 100, (user as DumpNode).y);
    expect(nodeG("user").getAttribute("transform")).toBe(
      `translate(${(user as DumpNode).x + 100} ${(user as DumpNode).y})`,
    );
  });

  it("drags a container through pointer events with its descendants following", () => {
    const onMove = vi.fn();
    const view = structuredClone(dump.views.skin as DumpView);
    const container = view.nodes.find(node => node.id === "dshPlugins.skin");
    expect(container).toBeDefined();
    const childIds = (container as DumpNode).children ?? [];
    createDiagram(host, view, { viewport: VIEWPORT, onMove });
    const svg = host.querySelector("svg");
    expect(svg).not.toBeNull();

    nodeG("dshPlugins.skin").dispatchEvent(
      new PointerEvent("pointerdown", { clientX: 300, clientY: 300, cancelable: true, bubbles: true }),
    );
    (svg as SVGSVGElement).dispatchEvent(new PointerEvent("pointermove", { clientX: 375, clientY: 300 }));
    (svg as SVGSVGElement).dispatchEvent(new PointerEvent("pointerup", {}));
    for (const id of ["dshPlugins.skin", ...childIds]) {
      const node = view.nodes.find(candidate => candidate.id === id) as DumpNode;
      expect(nodeG(id).getAttribute("transform")).toBe(`translate(${node.x + 100} ${node.y})`);
      expect(onMove).toHaveBeenCalledWith(id, node.x + 100, node.y);
    }
  });
});

describe("edge markers and line styles", () => {
  /** A two-node view with one edge carrying exactly the given arrow fields. */
  function edgeView(edge: Record<string, unknown>): DiagramView {
    return {
      id: "probe",
      nodes: [
        { id: "a", x: 0, y: 0, width: 100, height: 50, title: "A" },
        { id: "b", x: 300, y: 0, width: 100, height: 50, title: "B" },
      ],
      edges: [{ id: "e1", source: "a", target: "b", points: [[100, 25], [300, 25]], ...edge }],
      bounds: { x: 0, y: 0, width: 400, height: 50 },
    } as unknown as DiagramView;
  }

  const edgePath = (): SVGPathElement => {
    const path = host.querySelector("path.arch-edge-path");
    expect(path).not.toBeNull();
    return path as SVGPathElement;
  };

  const markerOf = (id: string): SVGMarkerElement | null => host.querySelector(`defs marker[id="${id}"]`);

  it("maps every LikeC4 arrow type to its official marker geometry", () => {
    const expected: Record<string, string> = {
      normal: "M 0 0 L 8 3 L 0 6 L 1 3 z",
      crow: "M 8 0 L 0 4 L 8 8 M 8 4 L 0 4",
      onormal: "M 0 0 L 8 3 L 0 6 L 1 3 z",
      diamond: "M5,0 L10,4 L5,8 L0,4 Z",
      odiamond: "M5,0 L10,4 L5,8 L0,4 Z",
      open: "M0,0 L7,4 L0,8 L4,4 Z",
      vee: "M0,0 L7,4 L0,8 L4,4 Z",
    };
    for (const [head, d] of Object.entries(expected)) {
      document.body.replaceChildren();
      mount();
      createDiagram(host, edgeView({ head }), { viewport: VIEWPORT });
      const marker = markerOf("arch-marker-e1-end");
      expect(marker, `marker for head=${head}`).not.toBeNull();
      expect(marker?.querySelector("path")?.getAttribute("d")).toBe(d);
      expect(edgePath().getAttribute("marker-end")).toBe("url(#arch-marker-e1-end)");
    }
  });

  it("renders the dot family as circles rather than paths", () => {
    for (const head of ["dot", "odot"]) {
      document.body.replaceChildren();
      mount();
      createDiagram(host, edgeView({ head }), { viewport: VIEWPORT });
      const marker = markerOf("arch-marker-e1-end");
      expect(marker, `marker for head=${head}`).not.toBeNull();
      expect(marker?.querySelector("circle")?.getAttribute("r")).toBe("3");
      expect(marker?.querySelector("path")).toBeNull();
    }
  });

  it("draws no marker for an absent or explicitly none arrow", () => {
    // An absent tail is bare; `none` is the explicit spelling of the same.
    createDiagram(host, edgeView({ head: "none", tail: "none" }), { viewport: VIEWPORT });
    expect(host.querySelectorAll("defs marker")).toHaveLength(0);
    expect(edgePath().getAttribute("marker-start")).toBeNull();
    expect(edgePath().getAttribute("marker-end")).toBeNull();
  });

  it("gives an edge with no head field the default arrow LikeC4 draws", () => {
    createDiagram(host, edgeView({}), { viewport: VIEWPORT });
    expect(edgePath().getAttribute("marker-end")).toBe("url(#arch-marker-e1-end)");
    expect(edgePath().getAttribute("marker-start")).toBeNull();
  });

  it("keeps every marker in defs with an id unique to its edge and end", () => {
    const view = structuredClone(dump.views.index as DumpView) as unknown as DiagramView;
    createDiagram(host, view, { viewport: VIEWPORT });
    const markers = [...host.querySelectorAll("marker")];
    expect(markers.length).toBeGreaterThan(0);
    for (const marker of markers) {
      // Inside <defs>, never inside the transformed root group.
      expect(marker.closest("defs")).not.toBeNull();
      expect(marker.closest("g[transform]")).toBeNull();
      expect(marker.getAttribute("orient")).toBe("auto-start-reverse");
    }
    const ids = markers.map(marker => marker.getAttribute("id"));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("splits the three line styles into their dash patterns", () => {
    const cases: [string | undefined, string | null][] = [
      ["dotted", "1 8"],
      ["dashed", "8 10"],
      ["solid", null],
      [undefined, null],
    ];
    for (const [line, dash] of cases) {
      document.body.replaceChildren();
      mount();
      createDiagram(host, edgeView({ line }), { viewport: VIEWPORT });
      expect(edgePath().getAttribute("stroke-dasharray"), `line=${String(line)}`).toBe(dash);
    }
  });

  it("swaps the two markers when dir is back", () => {
    createDiagram(host, edgeView({ head: "normal", tail: "crow", dir: "back" }), { viewport: VIEWPORT });
    const path = edgePath();
    // The crow was asked for at the tail, so it lands at the start; the arrow
    // that would have been the head points back at the source instead.
    expect(path.getAttribute("marker-start")).toBe("url(#arch-marker-e1-start)");
    expect(path.getAttribute("marker-end")).toBe("url(#arch-marker-e1-end)");
    expect(markerOf("arch-marker-e1-start")?.querySelector("path")?.getAttribute("d")).toBe(
      "M 0 0 L 8 3 L 0 6 L 1 3 z",
    );
    expect(markerOf("arch-marker-e1-end")?.querySelector("path")?.getAttribute("d")).toBe(
      "M 8 0 L 0 4 L 8 8 M 8 4 L 0 4",
    );
  });
});

describe("edge motion and hit area", () => {
  const styleText = (): string => host.querySelector("svg > style")?.textContent ?? "";

  const hitOf = (id: string): SVGPathElement => {
    const hit = host.querySelector(`path.arch-edge-hit[data-edge-id="${id}"]`);
    expect(hit, `hit path for ${id}`).not.toBeNull();
    return hit as SVGPathElement;
  };

  const visibleOf = (id: string): SVGPathElement => {
    const path = host.querySelector(`path.arch-edge-path[data-edge-id="${id}"]`);
    expect(path, `visible path for ${id}`).not.toBeNull();
    return path as SVGPathElement;
  };

  it("declares the flow animation as paused by default", () => {
    createDiagram(host, structuredClone(dump.views.index as DumpView) as unknown as DiagramView, {
      viewport: VIEWPORT,
    });
    const css = styleText();
    expect(css).toContain("@keyframes arch-edge-flow");
    expect(css).toContain("animation-play-state:paused");
    // Running is opt-in through the active attribute, never the default.
    expect(css).toContain("[data-arch-edge-active]{animation-play-state:running}");
    expect(visibleOf("1icru9q").hasAttribute("data-arch-edge-active")).toBe(false);
  });

  it("drops the animation entirely under prefers-reduced-motion", () => {
    createDiagram(host, structuredClone(dump.views.index as DumpView) as unknown as DiagramView, {
      viewport: VIEWPORT,
    });
    const css = styleText();
    expect(css).toContain("@media (prefers-reduced-motion:reduce)");
    expect(css).toMatch(/prefers-reduced-motion:reduce\)\{\.arch-edge-path\{animation:none\}/u);
  });

  it("reverses the animation direction for a back edge", () => {
    // Built from the index view with one edge flipped rather than read from a
    // view that happens to contain a back edge: the assertion is about the
    // renderer's contract, so it must not break when the fixture is re-exported
    // and its edge directions change.
    const view = structuredClone(dump.views.index as DumpView) as unknown as DiagramView;
    const target = view.edges[0] as unknown as Record<string, unknown>;
    expect(target).toBeDefined();
    target.dir = "back";
    createDiagram(host, view, { viewport: VIEWPORT });
    // The attribute lives on the path itself, so the rule has to be a compound
    // selector; a descendant selector would never match and the reversed edge
    // would flow forwards.
    expect(styleText()).toContain(".arch-edge-path[data-edge-dir=back]{animation-direction:reverse}");
    expect(styleText()).not.toContain("[data-edge-dir=back] .arch-edge-path");
    const back = [...host.querySelectorAll("path.arch-edge-path")].filter(
      path => path.getAttribute("data-edge-dir") === "back",
    );
    expect(back).toHaveLength(1);
    expect(back[0]?.getAttribute("data-edge-id")).toBe(String(target.id));
  });

  it("leaves a solid edge without a dash pattern, which is why it does not flow", () => {
    // The official animation moves stroke-dashoffset, so a solid line has no
    // offset to shift and stays still. That is the upstream semantic, not a
    // missing feature: forcing a dasharray here would turn every solid
    // relation into a dashed one.
    const view = structuredClone(dump.views.index as DumpView) as unknown as DiagramView;
    const solid = view.edges[0] as unknown as Record<string, unknown>;
    solid.line = "solid";
    createDiagram(host, view, { viewport: VIEWPORT });
    const path = visibleOf(String(solid.id));
    expect(path.getAttribute("stroke-dasharray")).toBeNull();
    // Still a normal animated edge: the animation is declared and merely
    // paused, not special-cased away for solid lines.
    expect(styleText()).toContain("animation-name:arch-edge-flow");
    expect(styleText()).toContain("animation-play-state:paused");
    // Hover goes through the hit path, which is where the pointer listener is.
    hitOf(String(solid.id)).dispatchEvent(new PointerEvent("pointerenter", { bubbles: false }));
    expect(path.hasAttribute("data-arch-edge-active")).toBe(true);
    expect(path.getAttribute("stroke-dasharray")).toBeNull();
  });

  it("lays a transparent 12px hit path under every visible edge", () => {
    createDiagram(host, structuredClone(dump.views.index as DumpView) as unknown as DiagramView, {
      viewport: VIEWPORT,
    });
    const visible = [...host.querySelectorAll("path.arch-edge-path")];
    const hits = [...host.querySelectorAll("path.arch-edge-hit")];
    expect(hits).toHaveLength(visible.length);
    for (const hit of hits) {
      expect(hit.getAttribute("stroke-width")).toBe("12");
      expect(hit.getAttribute("stroke")).toBeNull();
      // The stylesheet carries the transparent stroke and the stroke-only
      // pointer target; the visible line keeps its own weight.
      expect(styleText()).toContain(".arch-edge-hit{fill:none;stroke:transparent;stroke-width:12;pointer-events:stroke");
    }
    // Same geometry as the line it shadows, so the hit band is exactly there.
    for (const hit of hits) {
      const id = hit.getAttribute("data-edge-id") ?? "";
      expect(hit.getAttribute("d")).toBe(visibleOf(id).getAttribute("d"));
    }
  });

  it("turns one edge's animation on through setEdgeActive and off again", () => {
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView) as unknown as DiagramView, {
      viewport: VIEWPORT,
    });
    const path = visibleOf("1icru9q");
    expect(path.hasAttribute("data-arch-edge-active")).toBe(false);
    diagram.setEdgeActive("1icru9q", true);
    expect(path.hasAttribute("data-arch-edge-active")).toBe(true);
    diagram.setEdgeActive("1icru9q", false);
    expect(path.hasAttribute("data-arch-edge-active")).toBe(false);
  });

  it("flows an edge while the pointer is on its hit path", () => {
    createDiagram(host, structuredClone(dump.views.index as DumpView) as unknown as DiagramView, {
      viewport: VIEWPORT,
    });
    const hit = hitOf("1icru9q");
    hit.dispatchEvent(new PointerEvent("pointerenter", { bubbles: false }));
    expect(visibleOf("1icru9q").hasAttribute("data-arch-edge-active")).toBe(true);
    hit.dispatchEvent(new PointerEvent("pointerleave", { bubbles: false }));
    expect(visibleOf("1icru9q").hasAttribute("data-arch-edge-active")).toBe(false);
  });

  it("thickens and recolours the selected edge and keeps it flowing", () => {
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView) as unknown as DiagramView, {
      viewport: VIEWPORT,
    });
    const path = visibleOf("1icru9q");
    expect(path.getAttribute("stroke-width")).toBe("1.6");
    diagram.selectEdge("1icru9q");
    expect(path.getAttribute("stroke-width")).toBe("2.5");
    // The selected ink is the host accent, not a literal: a selected edge has
    // to read in both schemes.
    expect(path.getAttribute("stroke")).toContain("--dsw-alias-state-business-primary");
    expect(path.hasAttribute("data-arch-edge-active")).toBe(true);
    diagram.selectEdge(null);
    expect(path.getAttribute("stroke-width")).toBe("1.6");
    expect(path.hasAttribute("data-arch-edge-active")).toBe(false);
  });

  it("reports an edge press with the label anchor in host pixels", () => {
    const onEdgeClick = vi.fn();
    const view = structuredClone(dump.views.index as DumpView) as unknown as DiagramView;
    createDiagram(host, view, { viewport: VIEWPORT, onEdgeClick });
    const edge = view.edges.find(candidate => candidate.id === "1icru9q");
    expect(edge?.labelBBox).toBeTruthy();
    hitOf("1icru9q").dispatchEvent(
      new PointerEvent("pointerdown", { clientX: 10, clientY: 10, cancelable: true, bubbles: true }),
    );
    expect(onEdgeClick).toHaveBeenCalledTimes(1);
    const [id, anchor] = onEdgeClick.mock.calls[0] as [string, { x: number; y: number; width: number }];
    expect(id).toBe("1icru9q");
    const box = edge?.labelBBox as { x: number; y: number; width: number };
    expect(anchor.x).toBeCloseTo(box.x * VIEWPORT.scale + VIEWPORT.tx, 6);
    expect(anchor.width).toBeCloseTo(box.width * VIEWPORT.scale, 6);
  });

  it("does not start a pan when an edge is pressed", () => {
    const onViewportChange = vi.fn();
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView) as unknown as DiagramView, {
      viewport: VIEWPORT,
      onViewportChange,
    });
    const svg = host.querySelector("svg") as SVGSVGElement;
    hitOf("1icru9q").dispatchEvent(
      new PointerEvent("pointerdown", { clientX: 10, clientY: 10, cancelable: true, bubbles: true }),
    );
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: 90, clientY: 90 }));
    svg.dispatchEvent(new PointerEvent("pointerup", {}));
    expect(onViewportChange).not.toHaveBeenCalled();
    expect(diagram.viewport()).toEqual(VIEWPORT);
  });
});

describe("node action bar", () => {
  /** The index view with `navigateTo` set on one node, as the model would. */
  function viewWithNavigate(): DiagramView {
    const view = structuredClone(dump.views.index as DumpView) as unknown as DiagramView;
    const node = view.nodes.find(candidate => candidate.id === "dshPlugins") as unknown as Record<string, unknown>;
    expect(node).toBeDefined();
    node.navigateTo = "skin";
    return view;
  }

  const actionOf = (action: string): SVGGElement | null =>
    host.querySelector(`[data-arch-action="${action}"]`);

  it("shows both buttons for a node that carries navigateTo", () => {
    const diagram = createDiagram(host, viewWithNavigate(), { viewport: VIEWPORT });
    diagram.select("dshPlugins");
    expect(actionOf("navigate")).not.toBeNull();
    expect(actionOf("relationships")).not.toBeNull();
    expect(host.querySelectorAll("[data-arch-action]")).toHaveLength(2);
  });

  it("shows only the browse button for a node without navigateTo", () => {
    const diagram = createDiagram(host, structuredClone(dump.views.index as DumpView) as unknown as DiagramView, {
      viewport: VIEWPORT,
    });
    diagram.select("user");
    expect(actionOf("navigate")).toBeNull();
    expect(actionOf("relationships")).not.toBeNull();
    expect(host.querySelectorAll("[data-arch-action]")).toHaveLength(1);
  });

  it("hides the bar again when the selection clears", () => {
    const diagram = createDiagram(host, viewWithNavigate(), { viewport: VIEWPORT });
    diagram.select("dshPlugins");
    expect(host.querySelectorAll("[data-arch-action]")).toHaveLength(2);
    diagram.select(null);
    expect(host.querySelectorAll("[data-arch-action]")).toHaveLength(0);
    const layer = host.querySelector("[data-arch-actions]");
    expect(layer === null || layer.getAttribute("display") === "none").toBe(true);
  });

  it("hangs the bar off the node's bottom edge, centred", () => {
    const view = viewWithNavigate();
    const diagram = createDiagram(host, view, { viewport: VIEWPORT });
    diagram.select("dshPlugins");
    const node = view.nodes.find(candidate => candidate.id === "dshPlugins") as DiagramNode;
    const layer = host.querySelector("[data-arch-actions]") as SVGGElement;
    const transform = layer.getAttribute("transform") ?? "";
    const match = /translate\(([-\d.]+) ([-\d.]+)\)/u.exec(transform);
    expect(match).not.toBeNull();
    const [, tx, ty] = match as unknown as [string, string, string];
    // Two 26px buttons with a 6px gap: 58 wide, so the row starts 29 left of centre.
    expect(Number(tx)).toBeCloseTo(node.x + node.width / 2 - 29, 6);
    expect(Number(ty)).toBeCloseTo(node.y + node.height + 2, 6);
  });

  it("adds the reference button only when the host can take one", () => {
    const view = viewWithNavigate();
    const without = createDiagram(host, structuredClone(view), { viewport: VIEWPORT });
    without.select("dshPlugins");
    expect(actionOf("reference")).toBeNull();
    expect(host.querySelectorAll("[data-arch-action]")).toHaveLength(2);

    const withSeam = createDiagram(host, structuredClone(view), {
      viewport: VIEWPORT,
      nodeReference: { available: true },
    });
    withSeam.select("dshPlugins");
    expect(actionOf("reference")).not.toBeNull();
    expect(host.querySelectorAll("[data-arch-action]")).toHaveLength(3);
    // Last in the bar: the two existing buttons keep their positions.
    const ids = [...host.querySelectorAll("[data-arch-action]")].map(node =>
      node.getAttribute("data-arch-action"),
    );
    expect(ids).toEqual(["navigate", "relationships", "reference"]);
  });

  it("keeps the bar centred when the reference button widens it", () => {
    const view = viewWithNavigate();
    const diagram = createDiagram(host, view, { viewport: VIEWPORT, nodeReference: { available: true } });
    diagram.select("dshPlugins");
    const node = view.nodes.find(candidate => candidate.id === "dshPlugins") as DiagramNode;
    const layer = host.querySelector("[data-arch-actions]") as SVGGElement;
    const match = /translate\(([-\d.]+) ([-\d.]+)\)/u.exec(layer.getAttribute("transform") ?? "");
    const [, tx] = match as unknown as [string, string];
    // Three 26px buttons with two 6px gaps: 90 wide, so 45 left of centre.
    expect(Number(tx)).toBeCloseTo(node.x + node.width / 2 - 45, 6);
  });

  it("reports the reference action with the node anchor", () => {
    const onNodeAction = vi.fn();
    const diagram = createDiagram(host, viewWithNavigate(), {
      viewport: VIEWPORT,
      onNodeAction,
      nodeReference: { available: true },
    });
    diagram.select("dshPlugins");
    (actionOf("reference") as SVGGElement).dispatchEvent(
      new PointerEvent("pointerdown", { clientX: 300, clientY: 300, cancelable: true, bubbles: true }),
    );
    expect(onNodeAction).toHaveBeenCalledTimes(1);
    const [action, id] = onNodeAction.mock.calls[0] as [string, string];
    expect(action).toBe("reference");
    expect(id).toBe("dshPlugins");
  });

  it("reports the action with the node anchor and never starts a drag", () => {
    const onNodeAction = vi.fn();
    const onMove = vi.fn();
    const onViewportChange = vi.fn();
    const view = viewWithNavigate();
    const diagram = createDiagram(host, view, { viewport: VIEWPORT, onNodeAction, onMove, onViewportChange });
    diagram.select("dshPlugins");
    const svg = host.querySelector("svg") as SVGSVGElement;
    const node = view.nodes.find(candidate => candidate.id === "dshPlugins") as DiagramNode;

    const button = actionOf("relationships") as SVGGElement;
    button.dispatchEvent(
      new PointerEvent("pointerdown", { clientX: 300, clientY: 300, cancelable: true, bubbles: true }),
    );
    // A press that leaked into the drag path would move the node on the next
    // pointermove; this proves the button swallowed it.
    svg.dispatchEvent(new PointerEvent("pointermove", { clientX: 400, clientY: 400 }));
    svg.dispatchEvent(new PointerEvent("pointerup", {}));

    expect(onNodeAction).toHaveBeenCalledTimes(1);
    const [action, id, anchor] = onNodeAction.mock.calls[0] as [string, string, DiagramAnchor];
    expect(action).toBe("relationships");
    expect(id).toBe("dshPlugins");
    expect(anchor.x).toBeCloseTo(node.x * VIEWPORT.scale + VIEWPORT.tx, 6);
    expect(anchor.width).toBeCloseTo(node.width * VIEWPORT.scale, 6);
    expect(onMove).not.toHaveBeenCalled();
    expect(onViewportChange).not.toHaveBeenCalled();
  });

  it("reports navigate with the same node anchor", () => {
    const onNodeAction = vi.fn();
    const diagram = createDiagram(host, viewWithNavigate(), { viewport: VIEWPORT, onNodeAction });
    diagram.select("dshPlugins");
    (actionOf("navigate") as SVGGElement).dispatchEvent(
      new PointerEvent("pointerdown", { clientX: 300, clientY: 300, cancelable: true, bubbles: true }),
    );
    expect(onNodeAction).toHaveBeenCalledTimes(1);
    expect((onNodeAction.mock.calls[0] as [string])[0]).toBe("navigate");
  });
});

describe("element shapes", () => {
  /**
   * A one-node view, so a shape assertion cannot be satisfied by a neighbour.
   * jsdom has no layout layer, so every check reads attributes.
   */
  function viewWithShape(shape: string | undefined, children: string[] = [], size = { width: 320, height: 180 }): DiagramView {
    return {
      id: "shapes",
      nodes: [
        {
          id: "subject",
          x: 0,
          y: 0,
          width: size.width,
          height: size.height,
          title: "Subject",
          children,
          ...(shape === undefined ? {} : { shape }),
        },
      ],
      edges: [],
      bounds: { x: 0, y: 0, width: 320, height: 180 },
    };
  }

  const render = (shape: string | undefined, children: string[] = []): SVGGElement => {
    createDiagram(host, viewWithShape(shape, children), { viewport: VIEWPORT });
    return nodeG("subject");
  };

  it("draws a head for a person", () => {
    const head = render("person").querySelector("circle");
    expect(head, "a person needs a head").not.toBeNull();
    // Centred over the card: a head off to one side reads as a bullet.
    expect(Number(head?.getAttribute("cx"))).toBeCloseTo(160, 6);
    expect(Number(head?.getAttribute("r"))).toBeGreaterThan(0);
  });

  it("draws a title bar divider for a browser", () => {
    const divider = render("browser").querySelector("line");
    expect(divider, "a browser needs a window chrome divider").not.toBeNull();
    // Horizontal and spanning the card: a vertical or inset line reads as a
    // column rule instead of window chrome.
    expect(Number(divider?.getAttribute("y1"))).toBe(Number(divider?.getAttribute("y2")));
    expect(Number(divider?.getAttribute("x1"))).toBe(0);
    expect(Number(divider?.getAttribute("x2"))).toBe(320);
  });

  it("draws a rim for storage", () => {
    const rim = render("storage").querySelector("ellipse");
    expect(rim, "storage needs a cylinder rim").not.toBeNull();
    expect(Number(rim?.getAttribute("cx"))).toBeCloseTo(160, 6);
    expect(Number(rim?.getAttribute("rx"))).toBeCloseTo(160, 6);
    expect(Number(rim?.getAttribute("ry"))).toBeGreaterThan(0);
  });

  it("keeps the cylinder body a card wash rather than a literal fill", () => {
    const body = render("storage").querySelector("path");
    expect(body).not.toBeNull();
    // The body is a path, so it has to carry the wash the rect used to: a
    // literal fill is a scheme assumption the light host proved wrong.
    const fill = body?.getAttribute("fill") ?? "";
    expect(fill).toContain("color-mix");
    expect(fill).toContain("var(--dsw-alias-bg-layer-1");
  });

  it("inks the person glyph with the card's own stroke", () => {
    const g = render("person");
    const head = g.querySelector("circle");
    // Mark and outline share one ink: a glyph in a second colour reads as a
    // badge stuck onto the card instead of part of its silhouette.
    const body = g.querySelectorAll("rect")[1];
    expect(head?.getAttribute("stroke")).toBe(body?.getAttribute("stroke"));
    expect(head?.getAttribute("stroke") ?? "").toContain("color-mix");
  });

  it("leaves rectangle, component and unshaped nodes as plain cards", () => {
    for (const shape of ["rectangle", "component", undefined]) {
      document.body.replaceChildren();
      mount();
      const g = render(shape);
      expect(g.querySelector("circle"), `circle on ${String(shape)}`).toBeNull();
      expect(g.querySelector("ellipse"), `ellipse on ${String(shape)}`).toBeNull();
      expect(g.querySelector("line"), `line on ${String(shape)}`).toBeNull();
      // Still a card: the plain body keeps its rounded rect. Index 0 is the
      // selection ring, which is always present and always hidden.
      expect(g.querySelectorAll("rect")[1]?.getAttribute("rx")).toBe("8");
    }
  });

  it("draws no glyph on a container, which is a frame rather than a card", () => {
    // A container paints its grouping wash, but no card glyph: the silhouette
    // is the boundary, so a card's mark there would read as a child of itself.
    // The node is smaller than the view bounds so it is an inner container; a
    // node covering them exactly would stay transparent.
    createDiagram(host, viewWithShape("person", ["subject.child"], { width: 200, height: 120 }), {
      viewport: VIEWPORT,
    });
    const g = nodeG("subject");
    expect(g.querySelector("circle")).toBeNull();
    expect(g.querySelectorAll("rect")[1]?.getAttribute("fill")).not.toBe("none");
  });
});

describe("description wrapping", () => {
  /** A one-node view with an explicit description and card width. */
  function viewWithDescription(description: string, width = 320, shape?: string): DiagramView {
    return {
      id: "wrap",
      nodes: [
        {
          id: "subject",
          x: 0,
          y: 0,
          width,
          height: 180,
          title: "Subject",
          description,
          ...(shape === undefined ? {} : { shape }),
        },
      ],
      edges: [],
      bounds: { x: 0, y: 0, width, height: 180 },
    };
  }

  /** The description lines, in document order. */
  const descLines = (): string[] =>
    [...nodeG("subject").querySelectorAll("text")]
      .slice(1)
      .map(text => text.textContent ?? "");

  const render = (description: string, width = 320, shape?: string): void => {
    createDiagram(host, viewWithDescription(description, width, shape), { viewport: VIEWPORT });
  };

  it("wraps a description wider than the card onto several lines", () => {
    // 60 CJK chars is 60em: far past the ~30em a 320px card holds at 13px.
    render("这是一段很长的说明文字用来验证折行是否按照卡片宽度进行而不是被裁成一行加省略号然后丢掉后面所有内容".repeat(2));
    const lines = descLines();
    expect(lines.length).toBeGreaterThan(1);
    expect(lines.length).toBeLessThanOrEqual(4);
  });

  it("keeps a short description on one line", () => {
    render("设置持久化");
    expect(descLines()).toEqual(["设置持久化"]);
  });

  it("marks the cut with an ellipsis on the last line only", () => {
    render("这是一段很长的说明文字用来验证折行是否按照卡片宽度进行而不是被裁成一行加省略号然后丢掉后面所有内容".repeat(3));
    const lines = descLines();
    expect(lines).toHaveLength(4);
    expect(lines[3]?.endsWith("…")).toBe(true);
    for (const line of lines.slice(0, 3)) expect(line.endsWith("…")).toBe(false);
  });

  it("never lets a line run past the card's inner width", () => {
    // measureEm counts CJK as one em, so a line's em count times the 13px type
    // size is its width. The card keeps a 10px gutter on each side.
    render("这是一段很长的说明文字用来验证折行是否按照卡片宽度进行而不是被裁成一行加省略号然后丢掉后面所有内容".repeat(2));
    for (const line of descLines()) {
      const ems = [...line].reduce(
        (sum, char) => sum + (/[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/u.test(char) ? 1 : 0.62),
        0,
      );
      expect(ems * 13).toBeLessThanOrEqual(320 - 20);
    }
  });

  it("starts the wrapped block below the shape's marks and above the card's bottom edge", () => {
    // A person's head and shoulders occupy the top of the card, so the first
    // line has to clear them; the last line still has to sit inside the card.
    render("这是一段很长的说明文字用来验证折行是否按照卡片宽度进行而不是被裁成一行加省略号然后丢掉后面所有内容".repeat(2), 320, "person");
    const texts = [...nodeG("subject").querySelectorAll("text")];
    const first = Number(texts[1]?.getAttribute("y"));
    const last = Number(texts[texts.length - 1]?.getAttribute("y"));
    const head = nodeG("subject").querySelector("circle");
    const headBottom = Number(head?.getAttribute("cy")) + Number(head?.getAttribute("r"));
    expect(first).toBeGreaterThan(headBottom);
    expect(last).toBeLessThan(180);
  });

  it("keeps the ellipsis on the last line a short card can still show", () => {
    // A 70px card fits the title and one description line. The four-line cut's
    // ellipsis sits on a line this card drops, so the line that survives has to
    // carry it instead, or the cut becomes invisible.
    const base = viewWithDescription("这是一段很长的说明文字用来验证折行是否按照卡片宽度进行而不是被裁成一行加省略号然后丢掉后面所有内容".repeat(3));
    const node = base.nodes[0]!;
    createDiagram(
      host,
      { ...base, nodes: [{ ...node, height: 70 }] },
      { viewport: VIEWPORT },
    );
    const lines = descLines();
    expect(lines.length).toBeGreaterThan(0);
    expect(lines.length).toBeLessThan(4);
    expect(lines[lines.length - 1]?.endsWith("…")).toBe(true);
  });

  it("breaks a latin description on word boundaries", () => {
    render("the quick brown fox jumps over the lazy dog and keeps running past the card edge");
    for (const line of descLines()) expect(line).not.toMatch(/\s$/u);
    expect(descLines().length).toBeGreaterThan(1);
  });
});

describe("container wash", () => {
  /** A view whose bounds and single container are given explicitly. */
  function viewWithContainer(
    container: { x: number; y: number; width: number; height: number },
    bounds: { x: number; y: number; width: number; height: number },
  ): DiagramView {
    return {
      id: "wash",
      nodes: [
        { id: "frame", x: container.x, y: container.y, width: container.width, height: container.height, title: "Frame", children: ["frame.child"] },
      ],
      edges: [],
      bounds,
    };
  }

  const fillOf = (): string => nodeG("frame").querySelectorAll("rect")[1]?.getAttribute("fill") ?? "";

  it("tints an inner container with a faint surface wash", () => {
    createDiagram(host, viewWithContainer({ x: 100, y: 100, width: 400, height: 300 }, { x: 0, y: 0, width: 1200, height: 900 }), {
      viewport: VIEWPORT,
    });
    const fill = fillOf();
    expect(fill).not.toBe("none");
    expect(fill).toContain("color-mix");
    expect(fill).toContain("var(--dsw-alias-bg-layer-1");
  });

  it("leaves a container that covers the whole view transparent", () => {
    // Filling this one is filling the canvas: every label on it would sit on a
    // slab the user cannot see past.
    createDiagram(host, viewWithContainer({ x: 0, y: 0, width: 1200, height: 900 }, { x: 0, y: 0, width: 1200, height: 900 }), {
      viewport: VIEWPORT,
    });
    expect(fillOf()).toBe("none");
  });

  it("treats a few pixels of slack as still covering the view", () => {
    createDiagram(host, viewWithContainer({ x: 4, y: 4, width: 1194, height: 894 }, { x: 0, y: 0, width: 1200, height: 900 }), {
      viewport: VIEWPORT,
    });
    expect(fillOf()).toBe("none");
  });

  it("tints a container that stops short of the view even when it starts at the origin", () => {
    // Level is not the test: a top-level container beside its peers must not be
    // mistaken for the canvas.
    createDiagram(host, viewWithContainer({ x: 0, y: 0, width: 1200, height: 400 }, { x: 0, y: 0, width: 1200, height: 900 }), {
      viewport: VIEWPORT,
    });
    expect(fillOf()).not.toBe("none");
  });

  it("keeps the container border logic untouched", () => {
    createDiagram(host, viewWithContainer({ x: 100, y: 100, width: 400, height: 300 }, { x: 0, y: 0, width: 1200, height: 900 }), {
      viewport: VIEWPORT,
    });
    const body = nodeG("frame").querySelectorAll("rect")[1];
    expect(body?.getAttribute("stroke") ?? "").toContain("var(--dsw-alias-label-primary");
    expect(body?.getAttribute("stroke-width")).toBe("1");
  });
});

