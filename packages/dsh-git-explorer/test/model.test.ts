import { describe, expect, it } from "vitest";

import { DESIGN_TEXT_SIZE } from "../src/client/font-scale.ts";
import { GIT_STYLES } from "../src/client/styles.ts";

import {
  computeWindow,
  createCommitFileJump,
  createJump,
  createReviewCompareJump,
  formatCommitDetail,
  graphLaneCount,
  groupChanges,
  HISTORY_ROW_HEIGHT,
  layoutGraph,
  parsePorcelain,
  relativeTime,
  revealRowIndex,
  statusLetter,
} from "../src/client/model.ts";

const STATUS = [
  "# branch.oid abcdef",
  "# branch.head main",
  "1 .M N... 100644 100644 100644 hh ii keep.txt",
  "2 R. N... 100644 100644 100644 hh ii R100 new name.txt",
  "old name.txt",
  "? dir/",
  "? 中文 文件.txt",
  "u UU N... 100644 100644 100644 100644 h1 h2 h3 conflict.txt",
  "1 MM N... 100644 100644 100644 hh ii mixed.txt",
  "1 AM N... 000000 100644 100644 0000000 hh added then edited.txt",
].join("\0") + "\0";

describe("groupChanges", () => {
  it("groups porcelain v2 records by directory, including rename pairs", () => {
    const groups = groupChanges(STATUS);
    const flat = groups.flatMap(group => group.files);
    expect(flat.map(file => file.path)).toEqual([
      "added then edited.txt",
      "conflict.txt",
      "dir",
      "keep.txt",
      "mixed.txt",
      "new name.txt",
      "中文 文件.txt",
    ]);
    const renamed = flat.find(file => file.path === "new name.txt");
    expect(renamed).toMatchObject({ status: "renamed", origPath: "old name.txt" });
    expect(flat.find(file => file.path === "dir")).toMatchObject({ status: "untracked", isDirectory: true });
    expect(flat.find(file => file.path === "conflict.txt")?.status).toBe("conflicted");
    expect(flat.find(file => file.path === "added then edited.txt")?.status).toBe("added");
    expect(groups.map(group => group.dir)).toEqual([""]);
  });

  it("merges the two records of a partially staged file into one row", () => {
    const files = parsePorcelain(STATUS).filter(file => file.path === "mixed.txt");
    expect(files).toHaveLength(1);
    expect(files[0]).toMatchObject({ status: "modified", staged: true });
  });

  it("labels every status for the badge", () => {
    expect(statusLetter("added")).toBe("A");
    expect(statusLetter("renamed")).toBe("R");
    expect(statusLetter("untracked")).toBe("U");
    expect(statusLetter("conflicted")).toBe("!");
  });
});

describe("formatCommitDetail", () => {
  it("formats the header fields and a compact age", () => {
    const now = 1_700_000_000_000;
    const detail = formatCommitDetail(
      { hash: "0123456789abcdef", parents: ["p1"], author: "Alice", time: now / 1000 - 7200, subject: "feat: x" },
      now,
    );
    expect(detail).toEqual({ shortHash: "0123456", author: "Alice", subject: "feat: x", relative: "2h" });
  });

  it("keeps sub-minute ages language-neutral", () => {
    expect(relativeTime(1_700_000_000, 1_700_000_030_000)).toBe("now");
  });
});

describe("createJump", () => {
  it("addresses the fs explorer with a path focus and defaults the line to one", () => {
    const calls: unknown[] = [];
    const jump = createJump({ views: { open: (...args) => calls.push(args) }, sessionId: "s1" });
    jump("src/main.ts");
    jump("./README.md", 12);
    expect(calls).toEqual([
      ["s1", "fs-explorer", "path:src/main.ts:1"],
      ["s1", "fs-explorer", "path:README.md:12"],
    ]);
  });
});

describe("createCommitFileJump", () => {
  it("opens the review view on that commit's file, and never touches the explorer", () => {
    const switched: string[] = [];
    const queued: string[] = [];
    const jump = createCommitFileJump({
      seam: {
        openViewOrSwitch: (id, focus) => {
          switched.push(`${id}:${focus ?? ""}`);
          return { opened: true, focused: true };
        },
        viewFocus: {
          request: (view, focus) => queued.push(`${view}:${focus}`),
          take: () => undefined,
        },
      },
      sessionId: "s1",
    });
    jump("17B6A55", "src\\client\\view.tsx", 12);
    expect(switched).toEqual(["review-map:commit:17b6a55:src/client/view.tsx"]);
    // The queued copy is taken back once the switch delivered the focus.
    expect(queued).toEqual(["review-map:commit:17b6a55:src/client/view.tsx"]);
  });

  it("falls back to the file explorer's git focus when the review view is absent", () => {
    const switched: string[] = [];
    const jump = createCommitFileJump({
      seam: {
        openViewOrSwitch: (id, focus) => {
          switched.push(`${id}:${focus ?? ""}`);
          // A profile without the review tab answers exactly this.
          return id === "review-map" ? { opened: false, focused: false } : { opened: true, focused: true };
        },
      },
      sessionId: "s1",
    });
    jump("17b6a55", "package.json");
    expect(switched).toEqual([
      "review-map:commit:17b6a55:package.json",
      "fs-explorer:git:17b6a55:1:package.json",
    ]);
  });

  it("queues for the explorer when no seam accepts either view", () => {
    const queued: string[] = [];
    const jump = createCommitFileJump({
      seam: {
        views: { open: () => false },
        openView: () => false,
        viewFocus: { request: (view, focus) => queued.push(`${view}:${focus}`) },
      },
      sessionId: "s1",
    });
    jump("abcd1234", "src/a.ts", 7);
    expect(queued).toEqual(["fs-explorer:git:abcd1234:7:src/a.ts"]);
  });

  it("does not leave a review focus behind when the review switch is refused", () => {
    const events: string[] = [];
    const jump = createCommitFileJump({
      seam: {
        openViewOrSwitch: () => ({ opened: false, focused: false }),
        viewFocus: {
          request: (view) => events.push(`request:${view}`),
          take: (view) => {
            events.push(`take:${view}`);
            return undefined;
          },
        },
      },
      sessionId: "s1",
    });
    jump("abcd1234", "src/a.ts");
    // Each attempt requests then takes its copy back, so neither can replay; the
    // last request is the queue the explorer picks up when it next mounts.
    expect(events).toEqual([
      "request:review-map",
      "take:review-map",
      "request:fs-explorer",
      "take:fs-explorer",
      "request:fs-explorer",
    ]);
  });
});

describe("createReviewCompareJump", () => {
  it("requests the PR view with compare:hash:HEAD and takes a delivered focus back", () => {
    const requests: string[] = [];
    const takes: string[] = [];
    const jump = createReviewCompareJump({
      seam: {
        openViewOrSwitch: (id, focus) => {
          requests.push(`switch:${id}:${focus ?? ""}`);
          return { opened: true, focused: true };
        },
        viewFocus: {
          request: (view, focus) => requests.push(`request:${view}:${focus}`),
          take: view => {
            takes.push(view);
            return undefined;
          },
        },
      },
      sessionId: "s1",
    });

    jump("CE39FC40496405DDE7D61D9617C5190362505F70");

    // Queue first, then switch: the target may not be mounted yet.
    expect(requests).toEqual([
      "request:pr-explorer:compare:ce39fc40496405dde7d61d9617c5190362505f70:HEAD",
      "switch:pr-explorer:compare:ce39fc40496405dde7d61d9617c5190362505f70:HEAD",
    ]);
    // A delivered focus drops its queued copy so it cannot replay.
    expect(takes).toEqual(["pr-explorer"]);
  });

  it("keeps the queued focus when the switch lands without focus delivery", () => {
    const requests: string[] = [];
    const takes: string[] = [];
    const jump = createReviewCompareJump({
      seam: {
        openViewOrSwitch: () => ({ opened: true, focused: false }),
        viewFocus: {
          request: (view, focus) => requests.push(`${view}:${focus}`),
          take: view => {
            takes.push(view);
            return undefined;
          },
        },
      },
      sessionId: "s1",
    });

    jump("379bff4");

    expect(requests).toEqual(["pr-explorer:compare:379bff4:HEAD"]);
    expect(takes).toEqual([]);
  });

  it("falls back to the legacy seams and finally the queue", () => {
    const opened: string[] = [];
    const queued: string[] = [];
    const jump = createReviewCompareJump({
      seam: {
        views: {
          open: (_sessionId, id, focus) => {
            opened.push(`views:${id}:${focus ?? ""}`);
            return false;
          },
        },
        openView: (id, focus) => {
          opened.push(`openView:${id}:${focus ?? ""}`);
          return false;
        },
        viewFocus: { request: (view, focus) => queued.push(`${view}:${focus}`) },
      },
      sessionId: "s1",
    });

    jump("abcd1234");

    expect(opened).toEqual(["views:pr-explorer:compare:abcd1234:HEAD", "openView:pr-explorer:compare:abcd1234:HEAD"]);
    expect(queued).toEqual(["pr-explorer:compare:abcd1234:HEAD"]);
  });

  it("delivers through the legacy views seam without queuing", () => {
    const queued: string[] = [];
    const jump = createReviewCompareJump({
      seam: {
        views: { open: () => true },
        viewFocus: { request: (_view, focus) => queued.push(focus) },
      },
      sessionId: "s1",
    });

    jump("abcd1234");
    expect(queued).toEqual([]);
  });

  it("ignores an empty hash without touching the seams", () => {
    const jump = createReviewCompareJump({
      seam: {
        openViewOrSwitch: () => ({ opened: true, focused: true }),
        viewFocus: { request: () => { throw new Error("must not queue"); } },
      },
      sessionId: "s1",
    });
    expect(() => jump("   ")).not.toThrow();
  });
});

describe("computeWindow", () => {
  const rows = Array.from({ length: 5000 }, (_, row) => ({ row }));

  it("mounts at most the viewport plus overscan around the scroll offset", () => {
    const win = computeWindow(rows, { scrollTop: 2400, height: 400, rowHeight: 20 });
    expect(win.rows.length).toBeLessThanOrEqual(40);
    expect(win.rows[0]?.row).toBeGreaterThanOrEqual(100);
    expect(win.rows[0]?.row).toBeLessThanOrEqual(130);
    expect(win.startIndex).toBe(114);
  });

  it("clamps the last page so the viewport stays full", () => {
    const win = computeWindow(rows, { scrollTop: 5000 * 20, height: 400, rowHeight: 20 });
    expect(win.rows.at(-1)?.row).toBe(4999);
    expect(win.rows.length).toBe(32);
  });
});

describe("layoutGraph", () => {
  it("keeps a linear history in one lane", () => {
    const rows = layoutGraph([
      { hash: "c", parents: ["b"] },
      { hash: "b", parents: ["a"] },
      { hash: "a", parents: [] },
    ]);
    expect(rows.map(row => row.lane)).toEqual([0, 0, 0]);
    expect(graphLaneCount(rows)).toBe(1);
    expect(rows[0]?.segments.map(segment => segment.kind)).toEqual(["out"]);
    expect(rows[1]?.segments.map(segment => segment.kind).sort()).toEqual(["into", "out"]);
  });

  it("opens one lane per extra parent and converges at the merge base", () => {
    const rows = layoutGraph([
      { hash: "m", parents: ["a", "b"] },
      { hash: "a", parents: ["root"] },
      { hash: "b", parents: ["root"] },
      { hash: "root", parents: [] },
    ]);
    expect(rows[0]?.merge).toBe(true);
    expect(rows[1]?.lane).not.toBe(rows[2]?.lane);
    expect(rows[3]?.lane).toBe(0);
    const intoRoot = rows[3]?.segments.filter(segment => segment.kind === "into");
    expect(intoRoot).toHaveLength(2);
    expect(new Set(intoRoot?.map(segment => segment.from))).toEqual(new Set([0, 1]));
  });
});

describe("revealRowIndex", () => {
  it("shares its row height with the window that mounts the rows", () => {
    // The cursor follow and the virtual window must agree on the row height or
    // every reveal lands a row off from what the reader sees. One constant is
    // what makes that agreement structural rather than a review finding.
    const last = 99;
    const offset = revealRowIndex({
      scrollTop: 0,
      viewport: HISTORY_ROW_HEIGHT * 10,
      rowHeight: HISTORY_ROW_HEIGHT,
      index: last,
      rowCount: 100,
    });
    const win = computeWindow(Array.from({ length: 100 }, (_, row) => row), {
      scrollTop: offset,
      height: HISTORY_ROW_HEIGHT * 10,
      rowHeight: HISTORY_ROW_HEIGHT,
      overscan: 0,
    });
    expect(win.rows).toContain(last);
    expect(revealRowIndex({ scrollTop: 0, viewport: HISTORY_ROW_HEIGHT * 10, rowHeight: HISTORY_ROW_HEIGHT, index: 0, rowCount: 100 })).toBe(0);
    expect(offset).toBeGreaterThan(0);
  });

  it("does not move the viewport for a row that already fits", () => {
    const settled = revealRowIndex({ scrollTop: 240, viewport: 240, rowHeight: 24, index: 12, rowCount: 100 });
    expect(settled).toBe(240);
  });

  it("reveals a row above the viewport at its own top", () => {
    expect(revealRowIndex({ scrollTop: 480, viewport: 240, rowHeight: 24, index: 4, rowCount: 100 })).toBe(96);
  });

  it("reveals a row below the viewport far enough to show its bottom", () => {
    // 24 rows of 24px in a 240px viewport: row 24's bottom sits at 600.
    expect(revealRowIndex({ scrollTop: 0, viewport: 240, rowHeight: 24, index: 24, rowCount: 100 })).toBe(360);
  });

  it("clamps a cursor that outlived a shrunken list", () => {
    // A search replaced a 100-commit page with 3 commits while the cursor was
    // deep in the old list; scrolling for index 90 would land past the end.
    expect(revealRowIndex({ scrollTop: 0, viewport: 240, rowHeight: 24, index: 90, rowCount: 3 })).toBe(0);
  });
});

describe("row height sources", () => {
  it("keeps the CSS variable and the TypeScript constant in step", () => {
    // The virtual window multiplies the constant while the browser lays rows out
    // with the variable. If they disagree, the cursor's reveal lands on a
    // neighbour and the mounted slice is short or long by the difference; this is
    // the only place the two declarations are compared. The stylesheet derives
    // the row height from the host's text size at the constant's own ratio, with
    // the design row height as the floor the TypeScript helper also applies.
    const ratio = (HISTORY_ROW_HEIGHT / DESIGN_TEXT_SIZE).toFixed(4);
    expect(GIT_STYLES).toContain(
      `--gx-row-h: max(${String(HISTORY_ROW_HEIGHT)}px, calc(var(--gx-fs) * ${ratio}));`,
    );
  });
});
