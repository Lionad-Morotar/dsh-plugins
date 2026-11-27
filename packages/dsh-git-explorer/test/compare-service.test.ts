/**
 * The three comparison endpoints as the host actually reaches them.
 *
 * The data layer is tested on its own, and the surface is tested against a fake
 * runtime, so the seam between them is the one place nothing else covers: a
 * session id has to resolve to a workspace, that workspace has to reach the
 * runner, and the pinned pair the list was read against has to be the one the
 * detail is read against. A break here is invisible to both neighbours and
 * shows up as an empty panel in the host.
 */
import { Context } from "@deepseek-ai/cordis";
import { afterEach, describe, expect, it } from "vitest";

import GitExplorerService from "../src/index.ts";
import { commitAll, createRepoWithCommit, realSubprocess, type RepoHandle } from "./fixtures/compare-repo.ts";

let repo: RepoHandle | undefined;

afterEach(async () => {
  await repo?.dispose();
  repo = undefined;
});

/**
 * Build the two-branch shape these cases read: a fork point, two commits on the
 * feature branch, one on main.
 * @returns the service wired to real git and to a session in that repository.
 */
async function serviceOverRepo(): Promise<GitExplorerService> {
  repo = await createRepoWithCommit({ "a.txt": "base\n" });
  repo.git(["checkout", "-q", "-b", "feature"]);
  await repo.write("feature.txt", "one\n");
  commitAll(repo, "feature one");
  await repo.write("feature.txt", "one\ntwo\n");
  commitAll(repo, "feature two");
  repo.git(["checkout", "-q", "main"]);
  await repo.write("main.txt", "one\n");
  commitAll(repo, "main one");

  const { subprocess } = realSubprocess();
  const ctx = new Context();
  ctx.provide("subprocess", subprocess);
  ctx.provide("sessions", { get: () => ({ header: { cwd: repo!.root } }) });
  return new GitExplorerService(ctx, {});
}

describe("the comparison endpoints through the service", () => {
  it("lists the refs of the session's repository", async () => {
    const service = await serviceOverRepo();
    const result = await service.refs({ sessionId: "s1" });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const names = result.listing.refs.filter(ref => ref.kind === "branch").map(ref => ref.name).sort();
    expect(names).toEqual(["feature", "main"]);
    expect(result.listing.root).toBe(repo!.root);
    expect(result.listing.head.ref).toBe("main");
  });

  it("pins one range so the commit list and the file list describe it", async () => {
    const service = await serviceOverRepo();
    const result = await service.compare({ sessionId: "s1", base: "main", head: "feature" });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const { reading } = result.compare;

    // Both ends are object ids, not the spellings the caller passed: that is
    // what makes re-resolving them idempotent for the readers downstream.
    expect(reading.base.hash).toMatch(/^[0-9a-f]{40}$/);
    expect(reading.head.hash).toMatch(/^[0-9a-f]{40}$/);
    expect(reading.head.hash).toBe(repo!.git(["rev-parse", "feature"]).trim());

    // The commit list is what the head has and the base does not, and the file
    // list is the same range against the merge base. Both are read here from
    // git directly rather than from the same code under test.
    const expectedCommits = repo!.git(["log", "--format=%s", "feature", "^main"]).split("\n").filter(Boolean);
    expect(result.compare.commits.commits.map(entry => entry.subject)).toEqual(expectedCommits);

    const expectedFiles = repo!
      .git(["diff", "--name-only", reading.mergeBase.hash, reading.head.hash])
      .split("\n")
      .filter(Boolean)
      .sort();
    expect(result.compare.files.files.map(file => file.path).sort()).toEqual(expectedFiles);
  });

  it("reads a file's diff against the same pinned pair the list came from", async () => {
    const service = await serviceOverRepo();
    const list = await service.compare({ sessionId: "s1", base: "main", head: "feature" });
    expect(list.ok).toBe(true);
    if (!list.ok) return;
    const { reading } = list.compare;
    const file = list.compare.files.files.find(entry => entry.path === "feature.txt");
    expect(file).toBeDefined();

    // The surface passes the pinned ids back, which is the contract that keeps
    // the detail on the range the row was listed under.
    const diff = await service.compareDiff({
      sessionId: "s1",
      base: reading.base.hash,
      head: reading.head.hash,
      path: "feature.txt",
    });

    expect(diff.ok).toBe(true);
    if (!diff.ok) return;
    // `feature.txt` is a plain modification, so the diff is the hunked shape;
    // the union also carries whole-file forms for deleted and untracked paths.
    if (diff.diff.kind !== "text") throw new Error(`expected a text diff, got ${diff.diff.kind}`);
    const added = diff.diff.hunks.flatMap(hunk => hunk.lines).filter(line => line.kind === "add");
    expect(added.map(line => line.text.trim())).toEqual(["one", "two"]);
  });

  it("refuses a path that would leave the worktree", async () => {
    const service = await serviceOverRepo();
    await expect(
      service.compareDiff({ sessionId: "s1", base: "main", head: "feature", path: "../../etc/passwd" }),
    ).resolves.toMatchObject({ ok: false, error: { code: "bad-request" } });
  });
});
