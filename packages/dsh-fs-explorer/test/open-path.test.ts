/**
 * A session that moved into a worktree keeps its workspace root where it was, so
 * a chat link written from the repository root arrives here already composed
 * against the working directory and spelled from the root: the same directory
 * twice. The repair is a second spelling to probe, never a replacement, and it
 * only exists while the working directory really is a descendant of the root.
 */
import { describe, expect, it } from "vitest";

import { openPathCandidates, probeOpenPath, workingDirectoryPrefix } from "../src/client/open-path.ts";
import { createWorktreePrefixResolver, type ClientContextLike } from "../src/client/entry.ts";

const ROOT = "/Users/lionad/repo";
const WORKTREE = "/Users/lionad/repo/.agents/worktrees/feature";
const PREFIX = ".agents/worktrees/feature";
const REPORT = "docs/reports/261126/report.md";

describe("workingDirectoryPrefix", () => {
  it("spells the working directory from a root that contains it", () => {
    expect(workingDirectoryPrefix(WORKTREE, ROOT)).toBe(PREFIX);
  });

  it("answers nothing while the two are the same directory", () => {
    expect(workingDirectoryPrefix(ROOT, ROOT)).toBeUndefined();
    expect(workingDirectoryPrefix(`${ROOT}/`, `${ROOT}/`)).toBeUndefined();
  });

  it("answers nothing for a directory outside the root", () => {
    expect(workingDirectoryPrefix("/Users/lionad/elsewhere", ROOT)).toBeUndefined();
    // A sibling whose name shares the root's prefix is not inside it.
    expect(workingDirectoryPrefix(`${ROOT}-other/worktree`, ROOT)).toBeUndefined();
  });

  it("answers nothing without both facts", () => {
    expect(workingDirectoryPrefix(undefined, ROOT)).toBeUndefined();
    expect(workingDirectoryPrefix(WORKTREE, undefined)).toBeUndefined();
    expect(workingDirectoryPrefix("", ROOT)).toBeUndefined();
  });

  it("reads a Windows spelling through the same rule", () => {
    expect(workingDirectoryPrefix("C:\\repo\\.agents\\worktrees\\feature", "C:/repo")).toBe(
      ".agents/worktrees/feature",
    );
  });
});

describe("openPathCandidates", () => {
  it("offers the written spelling first and the root's own second", () => {
    expect(openPathCandidates(`${PREFIX}/${REPORT}`, PREFIX)).toEqual([`${PREFIX}/${REPORT}`, REPORT]);
  });

  it("leaves a path the composition did not prefix alone", () => {
    expect(openPathCandidates(REPORT, PREFIX)).toEqual([REPORT]);
    // A path that merely shares the first characters of the prefix is not one.
    expect(openPathCandidates("docs/.agents/worktrees/feature/x.md", PREFIX)).toEqual([
      "docs/.agents/worktrees/feature/x.md",
    ]);
  });

  it("leaves everything alone on a session that never left its root", () => {
    expect(openPathCandidates(`${PREFIX}/${REPORT}`, undefined)).toEqual([`${PREFIX}/${REPORT}`]);
  });

  it("does not offer the root itself as a file", () => {
    expect(openPathCandidates(PREFIX, PREFIX)).toEqual([PREFIX]);
  });
});

describe("probeOpenPath", () => {
  it("keeps the written spelling when it exists", async () => {
    const asked: string[] = [];
    const found = await probeOpenPath([`${PREFIX}/${REPORT}`, REPORT], async candidate => {
      asked.push(candidate);
      return candidate.startsWith(`${PREFIX}/`) ? candidate : undefined;
    });
    expect(found).toBe(`${PREFIX}/${REPORT}`);
    // The second spelling is never asked about once the first answered.
    expect(asked).toEqual([`${PREFIX}/${REPORT}`]);
  });

  it("falls back to the root's spelling when the written one is gone", async () => {
    const found = await probeOpenPath([`${PREFIX}/${REPORT}`, REPORT], async candidate =>
      candidate === REPORT ? candidate : undefined,
    );
    expect(found).toBe(REPORT);
  });

  it("answers nothing when neither spelling exists", async () => {
    expect(await probeOpenPath([`${PREFIX}/${REPORT}`, REPORT], async () => undefined)).toBeUndefined();
  });

  it("gives the probe's own spelling the last word", async () => {
    const found = await probeOpenPath(["./docs/report.md"], async () => "docs/report.md");
    expect(found).toBe("docs/report.md");
  });

  it("stops when a probe fails, rather than opening a different file", async () => {
    const asked: string[] = [];
    const found = await probeOpenPath([`${PREFIX}/${REPORT}`, REPORT], async candidate => {
      asked.push(candidate);
      throw new Error("transport is down");
    });
    expect(found).toBeUndefined();
    expect(asked).toEqual([`${PREFIX}/${REPORT}`]);
  });
});

describe("createWorktreePrefixResolver", () => {
  /** A context whose `sessions` service answers one snapshot. */
  function ctxWith(snapshot: unknown): ClientContextLike {
    return {
      get: (name: string) =>
        name === "sessions" ? { list: { getSnapshot: () => snapshot } } : undefined,
    } as unknown as ClientContextLike;
  }

  it("reads the shared projection cell once it settled", () => {
    const resolve = createWorktreePrefixResolver(
      ctxWith({
        byId: { s1: { cwd: ROOT } },
        projectionsBySession: { s1: { state: "ready", values: { workingDirectory: WORKTREE } } },
      }),
    );
    expect(resolve("s1")).toBe(PREFIX);
  });

  it("falls back to the cached per-row block while the cell is still loading", () => {
    const resolve = createWorktreePrefixResolver(
      ctxWith({
        byId: { s1: { cwd: ROOT, projectionValues: { workingDirectory: WORKTREE } } },
        projectionsBySession: { s1: { state: "idle", values: {} } },
      }),
    );
    expect(resolve("s1")).toBe(PREFIX);
  });

  it("answers nothing for a session that never moved", () => {
    const resolve = createWorktreePrefixResolver(
      ctxWith({
        byId: { s1: { cwd: ROOT, projectionValues: { workingDirectory: ROOT } } },
      }),
    );
    expect(resolve("s1")).toBeUndefined();
  });

  it("answers nothing without a session list, or when reading it throws", () => {
    const absent = createWorktreePrefixResolver({ get: () => undefined } as unknown as ClientContextLike);
    expect(absent("s1")).toBeUndefined();
    const broken = createWorktreePrefixResolver({
      get: () => ({
        list: {
          getSnapshot: () => {
            throw new Error("mid-restart");
          },
        },
      }),
    } as unknown as ClientContextLike);
    expect(broken("s1")).toBeUndefined();
  });
});
