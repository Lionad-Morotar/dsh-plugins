/**
 * The read-only GFM table keeps readable columns in a narrow pane.
 *
 * `.fx-md` breaks long prose with `overflow-wrap: anywhere`, which cells
 * inherit; that collapses every column's min-content to one character, so a
 * narrow pane squeezed a README table into one glyph per line instead of
 * letting the table's own horizontal scroll take over. Node has no layout, so
 * this guards the declarations; the measured column width is a browser check.
 */
import { describe, expect, it } from "vitest";

import { FS_STYLES } from "../src/client/styles.ts";

function rule(selector: string): Map<string, string> {
  const blocks = [...FS_STYLES.replace(/\/\*[\s\S]*?\*\//gu, "").matchAll(/([^{}]+)\{([^{}]*)\}/gu)];
  const block = blocks.find(match => (match[1] ?? "").replace(/\s+/gu, " ").trim() === selector);
  if (block === undefined) throw new Error(`no rule for ${selector}`);
  const declarations = new Map<string, string>();
  for (const line of (block[2] ?? "").split(";")) {
    const index = line.indexOf(":");
    if (index >= 0) declarations.set(line.slice(0, index).trim(), line.slice(index + 1).trim());
  }
  return declarations;
}

describe("read-only markdown table layout", () => {
  it("scrolls a wide table sideways", () => {
    expect(rule(".fx-md table").get("overflow-x")).toBe("auto");
  });

  it("gives cells a readable floor and breaks only between words", () => {
    const cell = rule(".fx-md th, .fx-md td");
    expect(cell.get("min-width")).toMatch(/^\d+(\.\d+)?(em|ch)$/u);
    expect(cell.get("overflow-wrap")).toBe("normal");
    expect(cell.get("word-break")).toBe("normal");
  });
});
