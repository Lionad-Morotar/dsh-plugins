// @vitest-environment jsdom
/**
 * The node action bar from the keyboard.
 *
 * Each action is announced as a focusable button, so a reader (or an agent
 * driving the page through key events) that tabs onto one expects Enter and
 * Space to press it, exactly as a pointer press would.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { createDiagram } from "../src/client/chunk/diagram.ts";
import type { DiagramView } from "../src/client/chunk/diagram.ts";

const dump = JSON.parse(
  readFileSync(join(import.meta.dirname, "fixtures", "fixture-dump.json"), "utf8"),
) as { views: Record<string, unknown> };

const VIEWPORT = { scale: 0.75, tx: 12, ty: -8 };

function viewWithNavigate(): DiagramView {
  const view = structuredClone(dump.views.index) as unknown as DiagramView;
  const node = view.nodes.find(candidate => candidate.id === "dshPlugins") as unknown as Record<string, unknown>;
  node.navigateTo = "skin";
  return view;
}

let host: HTMLElement;

beforeEach(() => {
  document.body.replaceChildren();
  host = document.createElement("div");
  document.body.append(host);
});

const press = (target: Element, key: string): KeyboardEvent => {
  const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
  target.dispatchEvent(event);
  return event;
};

describe("node action bar keyboard activation", () => {
  it.each([
    ["Enter", "relationships"],
    [" ", "relationships"],
    ["Enter", "navigate"],
    [" ", "reference"],
  ])("%j on the focused %s button reports the action", (key, action) => {
    const onNodeAction = vi.fn();
    const diagram = createDiagram(host, viewWithNavigate(), {
      viewport: VIEWPORT,
      onNodeAction,
      nodeReference: { available: true },
    });
    diagram.select("dshPlugins");
    const button = host.querySelector(`[data-arch-action="${action}"]`) as SVGGElement;
    button.focus();
    const event = press(button, key);
    expect(onNodeAction).toHaveBeenCalledTimes(1);
    const [reported, id] = onNodeAction.mock.calls[0] as [string, string];
    expect(reported).toBe(action);
    expect(id).toBe("dshPlugins");
    // Space would otherwise scroll the surrounding pane.
    expect(event.defaultPrevented).toBe(true);
  });

  it("leaves other keys and keys outside the bar alone", () => {
    const onNodeAction = vi.fn();
    const diagram = createDiagram(host, viewWithNavigate(), { viewport: VIEWPORT, onNodeAction });
    diagram.select("dshPlugins");
    const button = host.querySelector('[data-arch-action="relationships"]') as SVGGElement;
    expect(press(button, "a").defaultPrevented).toBe(false);
    const svg = host.querySelector("svg") as SVGSVGElement;
    expect(press(svg, "Enter").defaultPrevented).toBe(false);
    expect(onNodeAction).not.toHaveBeenCalled();
  });
});
