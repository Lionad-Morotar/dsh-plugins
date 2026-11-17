/**
 * The read model's product decisions, without a DOM.
 *
 * The cases here are the ones a component gets wrong: a review queue ordered
 * by the wrong clock, an author shown as a login when a display name exists,
 * a repository input that accepts a path it cannot address. Each expectation
 * is a literal from the spec, not a recomputation of the implementation.
 */
import { describe, expect, it } from "vitest";

import {
  branchLabel,
  buildCommentThreads,
  churnText,
  commentAuthor,
  diffLayout,
  fileChurn,
  fill,
  formatBytes,
  formatCommentTime,
  indexCommentThreads,
  lineThreadKey,
  parseRepoInput,
  pullAuthor,
  sortFiles,
  sortPulls,
  splitPath,
  stateKey,
  statusMark,
} from "../src/client/model.ts";
import type { CompareFile, FileDiff, PrComment, PullSummary } from "../src/shared.ts";

/** One pull with the fields a case cares about; the rest are inert defaults. */
function makePull(overrides: Partial<PullSummary> & { number: number }): PullSummary {
  return {
    title: `pull ${String(overrides.number)}`,
    authorLogin: "someone",
    authorName: "",
    state: "open",
    draft: false,
    mergeable: true,
    head: { ref: "topic", sha: "a".repeat(40), label: "someone:topic" },
    base: { ref: "main", sha: "b".repeat(40), label: "acme:main" },
    createdAt: "2026-11-01T00:00:00+08:00",
    updatedAt: "2026-11-01T00:00:00+08:00",
    assignees: [],
    ...overrides,
  };
}

describe("the review queue order", () => {
  it("puts the most recently updated pull first, whatever order the platform sent", () => {
    const older = makePull({ number: 37, updatedAt: "2026-11-10T08:00:00+08:00" });
    const newest = makePull({ number: 42, updatedAt: "2026-11-17T09:30:00+08:00" });
    const middle = makePull({ number: 51, updatedAt: "2026-11-16T10:00:00+08:00" });

    const sorted = sortPulls([older, newest, middle]);

    expect(sorted.map(pull => pull.number)).toEqual([42, 51, 37]);
  });

  it("breaks an activity tie with the newer pull number first", () => {
    const same = "2026-11-16T10:00:00+08:00";
    const sorted = sortPulls([makePull({ number: 7, updatedAt: same }), makePull({ number: 9, updatedAt: same })]);
    expect(sorted.map(pull => pull.number)).toEqual([9, 7]);
  });

  it("compares instants, not spellings: a later offset can be an earlier moment", () => {
    // 10:00+08:00 is 02:00Z; 09:00+00:00 is 09:00Z, which is later.
    const east = makePull({ number: 1, updatedAt: "2026-11-16T10:00:00+08:00" });
    const utc = makePull({ number: 2, updatedAt: "2026-11-16T09:00:00+00:00" });
    expect(sortPulls([east, utc]).map(pull => pull.number)).toEqual([2, 1]);
  });

  it("does not mutate the list the platform answer came in", () => {
    const input = [makePull({ number: 1 }), makePull({ number: 2, updatedAt: "2026-11-17T00:00:00+08:00" })];
    sortPulls(input);
    expect(input.map(pull => pull.number)).toEqual([1, 2]);
  });
});

describe("the row's readings", () => {
  it("shows the display name when there is one, the login otherwise", () => {
    expect(pullAuthor(makePull({ number: 1, authorName: "Teammate A", authorLogin: "teammate-a" }))).toBe("Teammate A");
    expect(pullAuthor(makePull({ number: 2, authorName: "", authorLogin: "teammate-b" }))).toBe("teammate-b");
  });

  it("reads the branches as source into target", () => {
    const pull = makePull({
      number: 51,
      head: { ref: "feature/dashboard-style", sha: "c".repeat(40), label: "teammate-a:feature/dashboard-style" },
      base: { ref: "develop", sha: "8".repeat(40), label: "acme:develop" },
    });
    expect(branchLabel(pull)).toBe("feature/dashboard-style → develop");
  });

  it("maps the platform state words and treats anything else as unknown", () => {
    expect(stateKey("open")).toBe("open");
    expect(stateKey("closed")).toBe("closed");
    expect(stateKey("merged")).toBe("merged");
    expect(stateKey("")).toBe("unknown");
    expect(stateKey("locked")).toBe("unknown");
  });
});

describe("the repository input", () => {
  it("accepts owner/repo and trims the reader's whitespace", () => {
    expect(parseRepoInput("acme/widget")).toEqual({ owner: "acme", repo: "widget" });
    expect(parseRepoInput("  acme/widget  ")).toEqual({ owner: "acme", repo: "widget" });
  });

  it("refuses every shape that cannot address one repository", () => {
    for (const bad of ["", "acme", "acme/", "/widget", "acme/widget/extra", "../etc/widget", "acme/wi dget", "acme//widget"]) {
      expect(parseRepoInput(bad)).toBeUndefined();
    }
  });
});

describe("fill", () => {
  it("substitutes the named values", () => {
    expect(fill("{count} open pulls", { count: "3" })).toBe("3 open pulls");
  });

  it("leaves a placeholder visible when its value is missing", () => {
    // A visible {count} is a bug report; "undefined" in a header is a ticket.
    expect(fill("{count} open pulls", {})).toBe("{count} open pulls");
  });
});

/** One changed file with the fields a case cares about. */
function makeFile(overrides: Partial<CompareFile> & { filename: string }): CompareFile {
  return { status: "modified", additions: 0, deletions: 0, truncated: false, ...overrides };
}

describe("the file list order", () => {
  it("puts the largest change first, and breaks a churn tie by path", () => {
    const files = [
      makeFile({ filename: "src/z.ts", additions: 2, deletions: 1 }),
      makeFile({ filename: "src/a.ts", additions: 10, deletions: 5 }),
      makeFile({ filename: "src/b.ts", additions: 3, deletions: 0 }),
      makeFile({ filename: "src/c.ts", additions: 1, deletions: 2 }),
    ];

    const sorted = sortFiles(files);

    // a leads with 15; b, c and z tie at 3 and fall back to path order.
    expect(sorted.map(file => file.filename)).toEqual(["src/a.ts", "src/b.ts", "src/c.ts", "src/z.ts"]);
  });

  it("does not mutate the platform's list", () => {
    const input = [makeFile({ filename: "b.ts", additions: 1 }), makeFile({ filename: "a.ts", additions: 9 })];
    sortFiles(input);
    expect(input.map(file => file.filename)).toEqual(["b.ts", "a.ts"]);
  });
});

describe("the file row's readings", () => {
  it("marks the status with one letter, and an unmodelled status with a question mark", () => {
    expect(statusMark("added")).toBe("A");
    expect(statusMark("modified")).toBe("M");
    expect(statusMark("removed")).toBe("D");
    expect(statusMark("renamed")).toBe("R");
    expect(statusMark("unknown")).toBe("?");
  });

  it("omits a zero side instead of printing +0, and reads a pure rename as no churn", () => {
    expect(churnText(fileChurn(makeFile({ filename: "a", additions: 6, deletions: 3 })))).toBe("+6 −3");
    expect(churnText(fileChurn(makeFile({ filename: "a", additions: 3, deletions: 0 })))).toBe("+3");
    expect(churnText(fileChurn(makeFile({ filename: "a", additions: 0, deletions: 2 })))).toBe("−2");
    expect(churnText(fileChurn(makeFile({ filename: "a" })))).toBe("");
  });

  it("splits a path into a weak directory and a strong name", () => {
    expect(splitPath("src/dashboard/StatCard.ts")).toEqual({ dir: "src/dashboard/", name: "StatCard.ts" });
    expect(splitPath("README.md")).toEqual({ dir: "", name: "README.md" });
  });

  it("reads a binary size across the orders of magnitude", () => {
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(2048)).toBe("2.0 KB");
    expect(formatBytes(2 * 1024 * 1024)).toBe("2.0 MB");
  });
});

/** The fixture-shaped two-hunk diff: one added field, one replaced function. */
const TEXT_DIFF: FileDiff = {
  kind: "text",
  path: "src/dashboard/StatCard.ts",
  truncated: false,
  hunks: [
    {
      oldStart: 1,
      oldLines: 5,
      newStart: 1,
      newLines: 6,
      lines: [
        { kind: "context", oldLine: 1, newLine: 1, text: "export interface StatCardProps {" },
        { kind: "context", oldLine: 2, newLine: 2, text: "  title: string;" },
        { kind: "context", oldLine: 3, newLine: 3, text: "  value: number;" },
        { kind: "add", oldLine: null, newLine: 4, text: "  trend: \"up\" | \"down\";" },
        { kind: "context", oldLine: 4, newLine: 5, text: "}" },
        { kind: "context", oldLine: 5, newLine: 6, text: "" },
      ],
    },
    {
      oldStart: 6,
      oldLines: 3,
      newStart: 7,
      newLines: 5,
      lines: [
        { kind: "del", oldLine: 6, newLine: null, text: "export function statLabel(value: number): string {" },
        { kind: "del", oldLine: 7, newLine: null, text: "  return String(value);" },
        { kind: "del", oldLine: 8, newLine: null, text: "}" },
        { kind: "add", oldLine: null, newLine: 7, text: "export function formatTrend(trend: \"up\" | \"down\"): string {" },
        { kind: "add", oldLine: null, newLine: 8, text: "  return trend === \"up\" ? \"+1\" : \"-1\";" },
        { kind: "add", oldLine: null, newLine: 9, text: "}" },
        { kind: "add", oldLine: null, newLine: 10, text: "" },
        { kind: "add", oldLine: null, newLine: 11, text: "export const DEFAULT_TREND = \"up\";" },
      ],
    },
  ],
  full: [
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
  ],
};

describe("the whole-file layout", () => {
  it("spreads the change through the file: context before, between and after, deleted lines at their old position", () => {
    const layout = diffLayout(TEXT_DIFF);

    expect(layout.mode).toBe("full");
    const lines = layout.rows.filter(row => row.kind === "line");
    // 11 new-side lines + 3 deleted lines, no hunk headers in a whole file.
    expect(lines).toHaveLength(14);
    expect(layout.rows.some(row => row.kind === "hunk")).toBe(false);
    expect(lines.map(row => [row.lineKind, row.oldLine, row.newLine])).toEqual([
      ["context", 1, 1],
      ["context", 2, 2],
      ["context", 3, 3],
      ["add", null, 4],
      ["context", 4, 5],
      ["context", 5, 6],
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

  it("keys rows by line number pair so a repeated text cannot reuse another row", () => {
    const layout = diffLayout(TEXT_DIFF);
    const keys = layout.rows.map(row => (row.kind === "line" ? row.key : row.header));
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("plans one tokenize block per hunk side and maps every row into it", () => {
    const layout = diffLayout(TEXT_DIFF);
    const plan = layout.highlight;

    expect(plan).not.toBeNull();
    // One block for the whole new side, one for the replaced function's old side.
    expect(plan?.blocks).toHaveLength(2);
    expect(plan?.blocks[0]?.new).toContain("export interface StatCardProps {");
    expect(plan?.blocks[0]?.new).toContain("trend: \"up\" | \"down\";");
    expect(plan?.blocks[1]?.old).toContain("export function statLabel");
    expect(plan?.firstLine).toBe("export interface StatCardProps {");
    // Every line row has a plan entry; context is coloured from the new side.
    const lineRows = layout.rows.filter(row => row.kind === "line");
    expect(plan?.lines).toHaveLength(lineRows.length);
    const addedRow = lineRows.find(row => row.lineKind === "add" && row.newLine === 4);
    const entry = plan?.lines.find(item => item.key === addedRow?.key);
    expect(entry).toMatchObject({ block: 0, side: "new", line: 3 });
    const deletedRow = lineRows.find(row => row.lineKind === "del" && row.oldLine === 6);
    const deletedEntry = plan?.lines.find(item => item.key === deletedRow?.key);
    expect(deletedEntry).toMatchObject({ block: 1, side: "old", line: 0 });
  });
});

describe("the hunk fallback layout", () => {
  it("keeps the hunk headers and both gutters when there is no whole file", () => {
    const { full: _full, ...hunksOnly } = TEXT_DIFF;
    const layout = diffLayout(hunksOnly);

    expect(layout.mode).toBe("diff");
    const headers = layout.rows.filter(row => row.kind === "hunk");
    expect(headers).toHaveLength(2);
    expect(headers[0]?.header).toBe("@@ -1,5 +1,6 @@");
    expect(layout.rows.filter(row => row.kind === "line")).toHaveLength(14);
    // The first hunk shows line one, so an extensionless file could still be read.
    expect(layout.highlight?.firstLine).toBe("export interface StatCardProps {");
  });

  it("refuses the whole file when a hunk claims lines the full text does not have", () => {
    const layout = diffLayout({ ...TEXT_DIFF, full: TEXT_DIFF.full?.slice(0, 5) });
    expect(layout.mode).toBe("diff");
  });

  it("refuses the whole file when the patch is truncated, even with a full text", () => {
    const layout = diffLayout({ ...TEXT_DIFF, truncated: true });
    expect(layout.mode).toBe("diff");
  });
});

describe("the one-sided layouts", () => {
  it("draws a deleted file as the old side whole, every line a deletion", () => {
    const layout = diffLayout({ kind: "deleted", path: "a.ts", lines: ["one", "two"] });

    expect(layout.mode).toBe("diff");
    expect(layout.rows.map(row => (row.kind === "line" ? [row.lineKind, row.oldLine, row.newLine] : null))).toEqual([
      ["del", 1, null],
      ["del", 2, null],
    ]);
    expect(layout.highlight?.blocks).toEqual([{ old: "one\ntwo", new: "" }]);
  });

  it("draws an added file as a plain file: one gutter, no sign column", () => {
    const layout = diffLayout({ kind: "added", path: "a.ts", lines: ["one", "two"] });

    expect(layout.mode).toBe("file");
    expect(layout.rows.map(row => (row.kind === "line" ? [row.lineKind, row.oldLine, row.newLine] : null))).toEqual([
      ["add", null, 1],
      ["add", null, 2],
    ]);
    expect(layout.highlight?.blocks).toEqual([{ old: "", new: "one\ntwo" }]);
  });

  it("draws nothing for a binary and offers no highlight plan", () => {
    const layout = diffLayout({ kind: "binary", path: "a.png", bytes: 10 });
    expect(layout.rows).toEqual([]);
    expect(layout.highlight).toBeNull();
  });
});
/** One comment with the fields a case cares about; the rest are inert defaults. */
function makeComment(overrides: Partial<PrComment> & { id: number }): PrComment {
  return {
    path: "src/a.ts",
    newLine: 4,
    body: `comment ${String(overrides.id)}`,
    authorLogin: "someone",
    authorName: "",
    createdAt: "2026-11-16T10:00:00+08:00",
    inReplyToId: null,
    ...overrides,
  };
}

describe("comment threads", () => {
  it("groups replies under their root, keeping the root first", () => {
    const threads = buildCommentThreads([
      makeComment({ id: 901 }),
      makeComment({ id: 902, inReplyToId: 901 }),
      makeComment({ id: 903, inReplyToId: 901 }),
    ]);

    expect(threads).toHaveLength(1);
    expect(threads[0]?.root.id).toBe(901);
    expect(threads[0]?.replies.map(reply => reply.id)).toEqual([902, 903]);
  });

  it("keeps two roots on one line as two threads", () => {
    const threads = buildCommentThreads([
      makeComment({ id: 901 }),
      makeComment({ id: 904 }),
      makeComment({ id: 905, inReplyToId: 904 }),
    ]);

    expect(threads.map(thread => thread.root.id)).toEqual([901, 904]);
    expect(threads[1]?.replies.map(reply => reply.id)).toEqual([905]);
  });

  it("turns an orphan reply into its own root rather than dropping it", () => {
    // Gitee keeps replies whose parent was deleted; the reader still deserves
    // the text, anchored where the reply says it is.
    const threads = buildCommentThreads([
      makeComment({ id: 901 }),
      makeComment({ id: 905, inReplyToId: 99999 }),
    ]);

    expect(threads.map(thread => thread.root.id)).toEqual([901, 905]);
    expect(threads[1]?.replies).toEqual([]);
  });

  it("walks a reply-to-reply chain up to its root", () => {
    const threads = buildCommentThreads([
      makeComment({ id: 901 }),
      makeComment({ id: 902, inReplyToId: 901 }),
      makeComment({ id: 903, inReplyToId: 902 }),
    ]);

    expect(threads).toHaveLength(1);
    expect(threads[0]?.root.id).toBe(901);
    expect(threads[0]?.replies.map(reply => reply.id)).toEqual([902, 903]);
  });

  it("survives a reply cycle without losing comments or looping", () => {
    const threads = buildCommentThreads([
      makeComment({ id: 901, inReplyToId: 902 }),
      makeComment({ id: 902, inReplyToId: 901 }),
    ]);

    // Every comment still renders exactly once, as a root or a reply.
    const rendered = threads.flatMap(thread => [thread.root, ...thread.replies]);
    expect(rendered.map(comment => comment.id).sort()).toEqual([901, 902]);
  });

  it("orders threads and replies by creation time, the id breaking a tie", () => {
    const threads = buildCommentThreads([
      makeComment({ id: 9, createdAt: "2026-11-16T11:00:00+08:00" }),
      makeComment({ id: 2, createdAt: "2026-11-16T10:00:00+08:00" }),
      makeComment({ id: 5, inReplyToId: 2, createdAt: "2026-11-16T10:30:00+08:00" }),
      makeComment({ id: 3, inReplyToId: 2, createdAt: "2026-11-16T10:10:00+08:00" }),
      makeComment({ id: 4, inReplyToId: 2, createdAt: "2026-11-16T10:10:00+08:00" }),
    ]);

    expect(threads.map(thread => thread.root.id)).toEqual([2, 9]);
    expect(threads[0]?.replies.map(reply => reply.id)).toEqual([3, 4, 5]);
  });

  it("does not mutate the input list", () => {
    const comments = [makeComment({ id: 902, inReplyToId: 901 }), makeComment({ id: 901 })];
    const before = comments.map(comment => comment.id);

    buildCommentThreads(comments);

    expect(comments.map(comment => comment.id)).toEqual(before);
  });
});

describe("the comment index", () => {
  it("anchors threads by path and new-side line", () => {
    const index = indexCommentThreads(
      buildCommentThreads([
        makeComment({ id: 901, path: "src/a.ts", newLine: 4 }),
        makeComment({ id: 902, path: "src/a.ts", newLine: 4, inReplyToId: 901 }),
        makeComment({ id: 904, path: "src/a.ts", newLine: 8 }),
        makeComment({ id: 910, path: "src/b.ts", newLine: 4 }),
      ]),
    );

    expect(index.byLine.get(lineThreadKey("src/a.ts", 4))?.map(thread => thread.root.id)).toEqual([901]);
    expect(index.byLine.get(lineThreadKey("src/a.ts", 8))?.map(thread => thread.root.id)).toEqual([904]);
    expect(index.byLine.get(lineThreadKey("src/b.ts", 4))?.map(thread => thread.root.id)).toEqual([910]);
    expect(index.general).toEqual([]);
  });

  it("collects unanchored threads as general comments", () => {
    const index = indexCommentThreads(
      buildCommentThreads([
        makeComment({ id: 906, path: null, newLine: null }),
        makeComment({ id: 907, path: null, newLine: null, inReplyToId: 906 }),
      ]),
    );

    expect(index.byLine.size).toBe(0);
    expect(index.general.map(thread => thread.root.id)).toEqual([906]);
    expect(index.general[0]?.replies.map(reply => reply.id)).toEqual([907]);
  });

  it("anchors a thread by its root, not by a reply's own spelling", () => {
    // A reply inherits the thread's position; a root without an anchor is a
    // general comment even if a reply carries line fields.
    const index = indexCommentThreads(
      buildCommentThreads([
        makeComment({ id: 906, path: null, newLine: null }),
        makeComment({ id: 907, path: "src/a.ts", newLine: 4, inReplyToId: 906 }),
      ]),
    );

    expect(index.byLine.size).toBe(0);
    expect(index.general.map(thread => thread.root.id)).toEqual([906]);
  });

  it("keeps two threads on one line in creation order", () => {
    const index = indexCommentThreads(
      buildCommentThreads([
        makeComment({ id: 904, createdAt: "2026-11-16T11:00:00+08:00" }),
        makeComment({ id: 901, createdAt: "2026-11-16T10:00:00+08:00" }),
      ]),
    );

    expect(index.byLine.get(lineThreadKey("src/a.ts", 4))?.map(thread => thread.root.id)).toEqual([901, 904]);
  });
});

describe("comment display", () => {
  it("shows the display name when there is one, the login otherwise", () => {
    expect(commentAuthor(makeComment({ id: 1, authorName: "Reviewer A", authorLogin: "reviewer-a" }))).toBe("Reviewer A");
    expect(commentAuthor(makeComment({ id: 1, authorName: "", authorLogin: "reviewer-a" }))).toBe("reviewer-a");
  });

  it("formats the creation instant as a local minute reading", () => {
    const instant = new Date(2026, 10, 16, 10, 20).toISOString();
    expect(formatCommentTime(instant)).toBe("2026-11-16 10:20");
  });

  it("keeps an unparseable instant as sent rather than printing NaN", () => {
    expect(formatCommentTime("not-a-date")).toBe("not-a-date");
    expect(formatCommentTime("")).toBe("");
  });
});
