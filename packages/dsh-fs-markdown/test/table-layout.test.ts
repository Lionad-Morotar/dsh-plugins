/**
 * The reading-view table's layout contract.
 *
 * A narrow pane used to squeeze every column until text broke one character per
 * line: the table was capped at the pane width, so the wrapper's horizontal
 * scroll never engaged. The product decision is that columns keep a readable
 * width and a wide table scrolls sideways inside the reading column. Node has
 * no layout, so this guards the declarations that decide it; the measured
 * column width is a real-browser check.
 */
import { describe, expect, it } from "vitest";

import { MARKDOWN_STYLES } from "../src/client/styles.ts";

/** The declarations of the first rule whose selector list is exactly `selector`. */
function rule(selector: string): Map<string, string> {
  const blocks = [...MARKDOWN_STYLES.matchAll(/([^{}]+)\{([^{}]*)\}/gu)];
  const block = blocks.find(match => (match[1] ?? "").replace(/\/\*[\s\S]*?\*\//gu, "").replace(/\s+/gu, " ").trim() === selector);
  if (block === undefined) throw new Error(`no rule for ${selector}`);
  const declarations = new Map<string, string>();
  for (const line of (block[2] ?? "").replace(/\/\*[\s\S]*?\*\//gu, "").split(";")) {
    const index = line.indexOf(":");
    if (index < 0) continue;
    declarations.set(line.slice(0, index).trim(), line.slice(index + 1).trim());
  }
  return declarations;
}

describe("reading-view table layout", () => {
  it("lets the wrapper scroll a wide table instead of capping it at the pane width", () => {
    expect(rule(".fmd-table-block").get("overflow-x")).toBe("auto");
    // Shrink-to-fit: a short table fits its content, a long prose table wraps
    // at the pane width, and only the per-cell floors below push it wider.
    const table = rule(".fmd-table");
    expect(table.get("width") ?? "auto").toBe("auto");
    expect(table.get("max-width") ?? "none").toBe("none");
  });

  it("gives every cell a readable minimum width and breaks only between words", () => {
    const cell = rule(".fmd-table th, .fmd-table td");
    // CJK text may break between any two characters, so the floor is explicit.
    expect(cell.get("min-width")).toMatch(/^\d+(\.\d+)?(em|ch)$/u);
    // Cells sit inside CodeMirror's .cm-lineWrapping, which sets
    // overflow-wrap: anywhere and collapses every column's min-content to one
    // character; inheriting it is the bug, so the reset must be explicit.
    expect(cell.get("word-break")).toBe("normal");
    expect(cell.get("overflow-wrap")).toBe("normal");
    expect(cell.get("white-space")).toBe("normal");
  });
});
