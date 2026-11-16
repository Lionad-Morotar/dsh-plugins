/**
 * The highlight plan: which row's tokens come from where.
 *
 * The assertions are about the two things a wrong plan breaks — a line coloured
 * from the other side of the hunk, and an offset that points into a different
 * line because the block was joined differently than the rows were built.
 */
import { describe, expect, it } from "vitest";

import { diffLayout } from "../src/client/model.ts";
import type { FileDiff } from "../src/shared.ts";

/** One hunk with context, a deletion and an addition, starting at line 10. */
const MID_FILE: FileDiff = {
  kind: "text",
  path: "src/a.ts",
  truncated: false,
  hunks: [
    {
      oldStart: 10,
      oldLines: 3,
      newStart: 10,
      newLines: 3,
      lines: [
        { kind: "context", oldLine: 10, newLine: 10, text: "keep()" },
        { kind: "del", oldLine: 11, newLine: null, text: "before()" },
        { kind: "add", oldLine: null, newLine: 11, text: "after()" },
      ],
    },
  ],
};

describe("diffLayout", () => {
  it("splits a hunk into its two sides and points every row at its own line", () => {
    const { rows, highlight } = diffLayout(MID_FILE);
    expect(rows.map(row => row.kind)).toEqual(["hunk", "line", "line", "line"]);
    expect(highlight).not.toBeNull();
    expect(highlight?.blocks).toEqual([{ old: "keep()\nbefore()", new: "keep()\nafter()" }]);
    const context = highlight?.lines.find(line => line.key === "10:10");
    const deleted = highlight?.lines.find(line => line.key === "11:x");
    const added = highlight?.lines.find(line => line.key === "x:11");
    expect(context).toEqual({ key: "10:10", block: 0, side: "new", line: 0 });
    expect(deleted).toEqual({ key: "11:x", block: 0, side: "old", line: 1 });
    expect(added).toEqual({ key: "x:11", block: 0, side: "new", line: 1 });
  });

  it("does not offer a mid-file hunk's first line as the file's first line", () => {
    expect(diffLayout(MID_FILE).highlight?.firstLine).toBeUndefined();
  });

  it("uses the first line when the diff actually shows line one", () => {
    const diff: FileDiff = {
      kind: "text",
      path: "bin/run",
      truncated: false,
      hunks: [
        {
          oldStart: 1,
          oldLines: 1,
          newStart: 1,
          newLines: 1,
          lines: [{ kind: "context", oldLine: 1, newLine: 1, text: "#!/usr/bin/env node" }],
        },
      ],
    };
    expect(diffLayout(diff).highlight?.firstLine).toBe("#!/usr/bin/env node");
  });

  it("gives a deleted file one old-side block and an untracked file one new-side block", () => {
    const deleted = diffLayout({
      kind: "deleted",
      path: "gone.ts",
      lines: ["one", "two"],
    });
    expect(deleted.highlight?.blocks).toEqual([{ old: "one\ntwo", new: "" }]);
    expect(deleted.highlight?.lines.map(line => [line.side, line.line])).toEqual([
      ["old", 0],
      ["old", 1],
    ]);
    expect(deleted.highlight?.firstLine).toBe("one");

    const untracked = diffLayout({
      kind: "untracked",
      path: "new.ts",
      lines: ["alpha"],
    });
    expect(untracked.highlight?.blocks).toEqual([{ old: "", new: "alpha" }]);
    expect(untracked.highlight?.lines).toEqual([{ key: "x:1", block: 0, side: "new", line: 0 }]);
  });

  it("lays the whole file around the change, with old numbers shifted by the edits", () => {
    // A deletion with no replacement: every later line keeps its content and
    // moves down one new-side number, which is what the two columns have to show.
    const full = ["one", "two", "four", "five", "six"];
    const diff: FileDiff = {
      kind: "text",
      path: "a.ts",
      truncated: false,
      full,
      hunks: [
        {
          oldStart: 2,
          oldLines: 2,
          newStart: 2,
          newLines: 1,
          lines: [
            { kind: "context", oldLine: 2, newLine: 2, text: "two" },
            { kind: "del", oldLine: 3, newLine: null, text: "three" },
          ],
        },
      ],
    };

    const { mode, rows, highlight } = diffLayout(diff);
    expect(mode).toBe("full");
    // Every line is present, in order, and the deleted one still sits where it was.
    expect(rows.filter(row => row.kind === "line").map(row => row.text)).toEqual([
      "one", "two", "three", "four", "five", "six",
    ]);
    const after = rows.find(row => row.kind === "line" && row.newLine === 3);
    expect(after).toMatchObject({ oldLine: 4, newLine: 3, lineKind: "context", text: "four" });
    // One tokenizing block for the file; deleted lines come from their own hunk.
    expect(highlight?.blocks[0]?.new).toBe(full.join("\n"));
    expect(highlight?.blocks[1]?.old).toBe("two\nthree");
  });

  it("falls back when the new side is shorter than the hunks describe", () => {
    // The file changed between the diff and the read of it. Laying the hunks over
    // a shorter text would drop the tail and call it unchanged.
    const diff: FileDiff = {
      kind: "text",
      path: "a.ts",
      truncated: false,
      full: ["one", "two"],
      hunks: [
        {
          oldStart: 9,
          oldLines: 1,
          newStart: 9,
          newLines: 1,
          lines: [{ kind: "add", oldLine: null, newLine: 9, text: "nine" }],
        },
      ],
    };
    expect(diffLayout(diff).mode).toBe("diff");
  });

  it("keeps a hunk-only view when the wire omitted the new side", () => {
    const diff: FileDiff = {
      kind: "text",
      path: "big.ts",
      truncated: false,
      hunks: [
        {
          oldStart: 40,
          oldLines: 1,
          newStart: 40,
          newLines: 1,
          lines: [{ kind: "add", oldLine: null, newLine: 40, text: "one" }],
        },
      ],
    };
    // The reader gets the change without the file around it; there is no
    // invented context, and no line number pretending to be the whole document.
    expect(diffLayout(diff).mode).toBe("diff");
  });

  it("draws an addition as one block of file lines, without hunk headers", () => {
    const added: FileDiff = {
      kind: "text",
      path: "src/new.ts",
      truncated: false,
      hunks: [
        {
          oldStart: 0,
          oldLines: 0,
          newStart: 1,
          newLines: 2,
          lines: [
            { kind: "add", oldLine: null, newLine: 1, text: "one" },
            { kind: "add", oldLine: null, newLine: 2, text: "two" },
          ],
        },
        {
          oldStart: 0,
          oldLines: 0,
          newStart: 3,
          newLines: 1,
          lines: [{ kind: "add", oldLine: null, newLine: 3, text: "three" }],
        },
      ],
    };
    const { mode, rows, highlight } = diffLayout(added);
    expect(mode).toBe("file");
    expect(rows.map(row => row.kind)).toEqual(["line", "line", "line"]);
    expect(highlight?.blocks).toEqual([{ old: "", new: "one\ntwo\nthree" }]);
    expect(highlight?.lines.map(line => [line.side, line.line])).toEqual([
      ["new", 0],
      ["new", 1],
      ["new", 2],
    ]);
  });

  it("keeps a partial addition a diff, because its new side has gaps", () => {
    const partial: FileDiff = {
      kind: "text",
      path: "big.ts",
      truncated: true,
      hunks: [
        {
          oldStart: 0,
          oldLines: 0,
          newStart: 1,
          newLines: 1,
          lines: [{ kind: "add", oldLine: null, newLine: 1, text: "one" }],
        },
        {
          oldStart: 0,
          oldLines: 0,
          newStart: 900,
          newLines: 1,
          lines: [{ kind: "add", oldLine: null, newLine: 900, text: "far away" }],
        },
      ],
    };
    expect(diffLayout(partial).mode).toBe("diff");
  });

  it("has no plan for a binary file", () => {
    const { rows, highlight } = diffLayout({ kind: "binary", path: "logo.png", bytes: 2048 });
    expect(rows).toEqual([]);
    expect(highlight).toBeNull();
  });
});
