/**
 * The diff module: Gitee's patch string into hunks, and the whole-file
 * assembly that puts the change back into the file it happened in.
 *
 * The product decisions under test are the reader's: a change is read in its
 * file (deleted lines inserted at the hunk's new-side position, not appended),
 * a truncated patch degrades to hunks instead of lying about the whole file,
 * and a file over the reading budget is refused rather than half-drawn.
 */
import { describe, expect, it } from "vitest";

import {
  MAX_DIFF_LINES,
  assembleTextDiff,
  overBudget,
  parseHunkHeader,
  parseHunks,
  splitLines,
  wholeFileLines,
} from "../src/host/diff.ts";
import type { CompareFile } from "../src/shared.ts";

const FILE: CompareFile = {
  filename: "src/dashboard/StatCard.ts",
  status: "modified",
  additions: 6,
  deletions: 3,
  truncated: false,
};

/** The fixture patch: one added field, one replaced function. */
const PATCH = [
  "@@ -1,5 +1,6 @@",
  " export interface StatCardProps {",
  "   title: string;",
  "   value: number;",
  "+  trend: \"up\" | \"down\";",
  " }",
  " ",
  "@@ -6,3 +7,5 @@",
  "-export function statLabel(value: number): string {",
  "-  return String(value);",
  "-}",
  "+export function formatTrend(trend: \"up\" | \"down\"): string {",
  "+  return trend === \"up\" ? \"+1\" : \"-1\";",
  "+}",
  "+",
  "+export const DEFAULT_TREND = \"up\";",
].join("\n");

/** The new side the contents API answers with, consistent with PATCH. */
const FULL = [
  "export interface StatCardProps {",
  "  title: string;",
  "  value: number;",
  "  trend: \"up\" | \"down\";",
  "}",
  "",
  "export function formatTrend(trend: \"up\" | \"down\"): string {",
  "  return trend === \"up\" ? \"+1\" : \"-1\";",
  "}",
  "",
  "export const DEFAULT_TREND = \"up\";",
];

describe("splitLines", () => {
  it("does not invent an empty last line from the trailing newline", () => {
    expect(splitLines("a\nb\n")).toEqual(["a", "b"]);
    expect(splitLines("")).toEqual([]);
    expect(splitLines("a")).toEqual(["a"]);
  });
});

describe("parseHunkHeader", () => {
  it("reads both ranges and the heading git leaves after the closing @@", () => {
    expect(parseHunkHeader("@@ -10,7 +12,9 @@ export function load()")).toEqual({
      oldStart: 10,
      oldLines: 7,
      newStart: 12,
      newLines: 9,
      heading: "export function load()",
    });
  });

  it("treats an omitted count as one line, per the format", () => {
    expect(parseHunkHeader("@@ -1 +1 @@")).toEqual({ oldStart: 1, oldLines: 1, newStart: 1, newLines: 1 });
  });

  it("answers null for a line that is not a header", () => {
    expect(parseHunkHeader("+added line")).toBeNull();
    expect(parseHunkHeader("@@ nonsense @@")).toBeNull();
  });
});

describe("parseHunks", () => {
  it("counts line numbers from the header, advancing only the side a line belongs to", () => {
    const hunks = parseHunks(PATCH);

    expect(hunks).toHaveLength(2);
    const first = hunks[0];
    expect(first?.lines.map(line => [line.kind, line.oldLine, line.newLine])).toEqual([
      ["context", 1, 1],
      ["context", 2, 2],
      ["context", 3, 3],
      ["add", null, 4],
      ["context", 4, 5],
      ["context", 5, 6],
    ]);
    const second = hunks[1];
    expect(second?.lines.map(line => [line.kind, line.oldLine, line.newLine])).toEqual([
      ["del", 6, null],
      ["del", 7, null],
      ["del", 8, null],
      ["add", null, 7],
      ["add", null, 8],
      ["add", null, 9],
      ["add", null, 10],
      ["add", null, 11],
    ]);
  });

  it("skips a diff preamble and keeps an empty context line as a line", () => {
    const hunks = parseHunks(`diff --git a/a.ts b/a.ts\nindex 111..222 100644\n--- a/a.ts\n+++ b/a.ts\n${PATCH}`);
    expect(hunks).toHaveLength(2);
    // The blank context line between the interface and the function.
    expect(hunks[0]?.lines[5]).toEqual({ kind: "context", oldLine: 5, newLine: 6, text: "" });
  });

  it("drops the no-newline marker instead of shifting every number after it", () => {
    const hunks = parseHunks("@@ -1,2 +1,2 @@\n-old\n\\ No newline at end of file\n+new\n\\ No newline at end of file");
    expect(hunks[0]?.lines).toEqual([
      { kind: "del", oldLine: 1, newLine: null, text: "old" },
      { kind: "add", oldLine: null, newLine: 1, text: "new" },
    ]);
  });

  it("answers no hunks for an empty or preamble-only patch", () => {
    expect(parseHunks("")).toEqual([]);
    expect(parseHunks("diff --git a/a b/a\n")).toEqual([]);
  });
});

describe("the reading budget", () => {
  it("refuses a file over the line limit", () => {
    const text = `${"line\n".repeat(MAX_DIFF_LINES + 1)}`;
    expect(overBudget(text)).toBe(true);
    expect(wholeFileLines(text)).toBeUndefined();
  });

  it("refuses a pathological single line over the byte limit", () => {
    expect(overBudget("x".repeat(1024 * 1024 + 1))).toBe(true);
  });

  it("keeps a legitimate file, trailing newline and all", () => {
    expect(wholeFileLines("a\nb\n")).toEqual(["a", "b"]);
  });
});

describe("assembleTextDiff", () => {
  it("attaches the whole new side when the patch is complete and the full text covers it", () => {
    const diff = assembleTextDiff(FILE.filename, FILE, PATCH, FULL);

    expect(diff.kind).toBe("text");
    if (diff.kind !== "text") return;
    expect(diff.truncated).toBe(false);
    expect(diff.full).toEqual(FULL);
    expect(diff.hunks).toHaveLength(2);
  });

  it("degrades to hunks when the platform truncated the patch, without pretending to have the file", () => {
    const diff = assembleTextDiff(FILE.filename, { ...FILE, truncated: true }, PATCH, FULL);

    expect(diff.kind).toBe("text");
    if (diff.kind !== "text") return;
    expect(diff.truncated).toBe(true);
    expect(diff.full).toBeUndefined();
    expect(diff.hunks).toHaveLength(2);
  });

  it("degrades to hunks when the full text is shorter than the hunks claim", () => {
    const diff = assembleTextDiff(FILE.filename, FILE, PATCH, FULL.slice(0, 5));

    expect(diff.kind).toBe("text");
    if (diff.kind !== "text") return;
    expect(diff.truncated).toBe(false);
    expect(diff.full).toBeUndefined();
  });

  it("degrades to hunks when no full text could be read at all", () => {
    const diff = assembleTextDiff(FILE.filename, FILE, PATCH, undefined);

    expect(diff.kind).toBe("text");
    if (diff.kind !== "text") return;
    expect(diff.full).toBeUndefined();
    expect(diff.hunks).toHaveLength(2);
  });

  it("clamps an over-budget patch to a prefix whose line numbers stay honest", () => {
    const lines = Array.from({ length: MAX_DIFF_LINES + 50 }, (_, index) => `+line ${String(index)}`);
    const patch = `@@ -0,0 +1,${String(lines.length)} @@\n${lines.join("\n")}`;

    const diff = assembleTextDiff("big.ts", { ...FILE, filename: "big.ts" }, patch, undefined);

    expect(diff.kind).toBe("text");
    if (diff.kind !== "text") return;
    expect(diff.truncated).toBe(true);
    const kept = diff.hunks.flatMap(hunk => hunk.lines);
    expect(kept).toHaveLength(MAX_DIFF_LINES);
    expect(kept[0]?.newLine).toBe(1);
    expect(kept[kept.length - 1]?.newLine).toBe(MAX_DIFF_LINES);
  });

  it("keeps the first change of an enormous single hunk instead of dropping it", () => {
    const patch = `@@ -1,1 +1,${String(MAX_DIFF_LINES + 10)} @@\n-old\n${Array.from({ length: MAX_DIFF_LINES + 9 }, (_, i) => `+n${String(i)}`).join("\n")}`;

    const diff = assembleTextDiff("big.ts", { ...FILE, filename: "big.ts" }, patch, undefined);

    expect(diff.kind).toBe("text");
    if (diff.kind !== "text") return;
    expect(diff.hunks).toHaveLength(1);
    expect(diff.hunks[0]?.lines[0]).toMatchObject({ kind: "del", text: "old" });
  });
});
