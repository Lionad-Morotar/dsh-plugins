import { execFileSync } from "node:child_process";
import { mkdtemp, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { resolveScope } from "../src/host/contract.ts";
import { collectFileDiff } from "../src/host/diff.ts";
import { collectSnapshot } from "../src/host/snapshot.ts";
import { collectIndex } from "../src/host/structure.ts";
import { createRepoWithCommit, realRunner, type RepoHandle } from "./fixtures/repo.ts";

let repo: RepoHandle | undefined;
let shallowClone: string | undefined;

afterEach(async () => {
  await repo?.dispose();
  repo = undefined;
  if (shallowClone !== undefined) await rm(shallowClone, { recursive: true, force: true });
  shallowClone = undefined;
});

describe("a single-commit review", () => {
  it("pins every read to the selected commit instead of HEAD or the worktree", async () => {
    repo = await createRepoWithCommit({ "a.txt": "one\n", "keep.txt": "keep\n" });
    const parent = repo.git(["rev-parse", "HEAD"]).trim();
    await repo.write("a.txt", "two\n");
    await repo.write("target.txt", "target\n");
    repo.git(["add", "-A"]);
    repo.git(["commit", "-qm", "target"]);
    const target = repo.git(["rev-parse", "HEAD"]).trim();

    await repo.write("a.txt", "three\n");
    await repo.write("target.txt", "target\nlater\n");
    await repo.write("later.txt", "later\n");
    repo.git(["add", "-A"]);
    repo.git(["commit", "-qm", "later HEAD"]);
    await repo.write("a.txt", "dirty\n");
    await repo.write("dirty.txt", "dirty\n");
    const { runner } = realRunner(repo.root);
    const scope = { kind: "commit", hash: target } as const;

    const resolved = await resolveScope(runner, repo.root, scope);
    expect(resolved.ok).toBe(true);
    if (!resolved.ok) return;
    expect(resolved.resolved).toEqual({ kind: "commit", baseRef: parent, headRef: target });

    const snapshot = await collectSnapshot({ runner, cwd: repo.root }, scope);
    expect(snapshot.ok).toBe(true);
    if (!snapshot.ok) return;
    expect(snapshot.snapshot.files.map(file => file.path)).toEqual(["a.txt", "target.txt"]);
    expect(snapshot.snapshot.scope).toBe("commit");
    expect(snapshot.snapshot.baseRef).toBe(parent);
    expect(snapshot.snapshot.head.shortHash).toBe(repo.git(["rev-parse", "--short", "HEAD"]).trim());
    expect(snapshot.snapshot.files.map(file => file.path)).not.toContain("later.txt");
    expect(snapshot.snapshot.files.map(file => file.path)).not.toContain("dirty.txt");

    const diff = await collectFileDiff({ runner, cwd: repo.root }, { scope, path: "a.txt" });
    expect(diff.ok).toBe(true);
    if (!diff.ok || diff.diff.kind !== "text") return;
    const text = diff.diff.hunks.flatMap(hunk => hunk.lines).map(line => line.text).join("\n");
    expect(text).toContain("one");
    expect(text).toContain("two");
    expect(text).not.toContain("three");
    expect(text).not.toContain("dirty");

    const index = await collectIndex({ runner, cwd: repo.root }, scope);
    expect(index.ok).toBe(true);
    if (!index.ok) return;
    expect(index.index.files.map(file => file.path)).toEqual(["a.txt", "keep.txt", "target.txt"]);
    expect(index.index.files.find(file => file.path === "target.txt")?.lines).toBe(1);
    expect(index.index.changed.map(file => file.path)).toEqual(["a.txt", "target.txt"]);
    expect(index.index.snapshotId).toBe(`commit:${parent}..${target}`);
  });

  it("reviews a root commit against the empty tree", async () => {
    repo = await createRepoWithCommit({ "root.txt": "root\n" });
    const root = repo.git(["rev-parse", "HEAD"]).trim();
    const emptyTree = repo.git(["hash-object", "-t", "tree", "--stdin"]).trim();
    await repo.write("later.txt", "later\n");
    repo.git(["add", "-A"]);
    repo.git(["commit", "-qm", "later HEAD"]);
    const { runner } = realRunner(repo.root);

    const resolved = await resolveScope(runner, repo.root, { kind: "commit", hash: root });
    expect(resolved.ok).toBe(true);
    if (!resolved.ok) return;
    expect(resolved.resolved).toEqual({ kind: "commit", baseRef: emptyTree, headRef: root });

    const snapshot = await collectSnapshot({ runner, cwd: repo.root }, { kind: "commit", hash: root });
    expect(snapshot.ok).toBe(true);
    if (!snapshot.ok) return;
    expect(snapshot.snapshot.files).toHaveLength(1);
    expect(snapshot.snapshot.files[0]).toMatchObject({ path: "root.txt", status: "added", additions: 1 });

    const diff = await collectFileDiff({ runner, cwd: repo.root }, { scope: { kind: "commit", hash: root }, path: "root.txt" });
    expect(diff.ok).toBe(true);
    if (!diff.ok || diff.diff.kind !== "text") return;
    expect(diff.diff.hunks.flatMap(hunk => hunk.lines).filter(line => line.kind === "add").map(line => line.text)).toEqual(["root"]);

    const index = await collectIndex({ runner, cwd: repo.root }, { kind: "commit", hash: root });
    expect(index.ok).toBe(true);
    if (!index.ok) return;
    expect(index.index.files).toEqual([{ path: "root.txt", lines: 1, binary: false, deleted: false }]);
    expect(index.index.snapshotId).toBe(`commit:${emptyTree}..${root}`);
  });

  it("reports no-base when the selected commit's parent is truncated by a shallow clone", async () => {
    repo = await createRepoWithCommit({ "root.txt": "root\n" }, "review-map-shallow-source");
    await repo.write("tip.txt", "tip\n");
    repo.git(["add", "-A"]);
    repo.git(["commit", "-qm", "tip with a real parent"]);
    const selected = repo.git(["rev-parse", "HEAD"]).trim();
    expect(repo.git(["rev-parse", "HEAD^1"]).trim()).not.toBe("");

    shallowClone = await realpath(await mkdtemp(join(tmpdir(), "review-map-shallow-clone-")));
    execFileSync("git", ["clone", "--depth", "1", "--no-local", repo.root, shallowClone], {
      stdio: ["ignore", "pipe", "pipe"],
    });
    const { runner } = realRunner(shallowClone);
    const scope = { kind: "commit", hash: selected } as const;

    const [resolved, snapshot] = await Promise.all([
      resolveScope(runner, shallowClone, scope),
      collectSnapshot({ runner, cwd: shallowClone }, scope),
    ]);

    expect([resolved.ok, snapshot.ok]).toEqual([false, false]);
    if (resolved.ok || snapshot.ok) return;
    expect(resolved.error.code).toBe("no-base");
    expect(snapshot.error.code).toBe("no-base");
    expect(resolved.error.message).toMatch(/shallow[\s\S]*deepen/iu);
  });

  it("rejects malformed hashes and revisions that do not resolve to commits", async () => {
    repo = await createRepoWithCommit({ "root.txt": "root\n" });
    const tree = repo.git(["rev-parse", "HEAD^{tree}"]).trim();
    const { runner, calls } = realRunner(repo.root);

    for (const hash of ["--output=/tmp/x", "a", "ab", "abc"]) {
      const malformed = await resolveScope(runner, repo.root, { kind: "commit", hash });
      expect(malformed.ok).toBe(false);
      if (malformed.ok) return;
      expect(malformed.error.code).toBe("bad-request");
    }
    expect(calls).toHaveLength(0);

    for (const hash of ["f".repeat(40), tree]) {
      const missing = await resolveScope(runner, repo.root, { kind: "commit", hash });
      expect(missing.ok).toBe(false);
      if (missing.ok) return;
      expect(missing.error.code).toBe("no-base");
    }
  });

  it("reviews a merge against its first parent", async () => {
    repo = await createRepoWithCommit({ "base.txt": "base\n" });
    repo.git(["checkout", "-q", "-b", "side"]);
    await repo.write("side.txt", "side\n");
    repo.git(["add", "-A"]);
    repo.git(["commit", "-qm", "side"]);
    repo.git(["checkout", "-q", "main"]);
    await repo.write("main.txt", "main\n");
    repo.git(["add", "-A"]);
    repo.git(["commit", "-qm", "main"]);
    repo.git(["merge", "-q", "--no-ff", "side", "-m", "merge side"]);
    const merge = repo.git(["rev-parse", "HEAD"]).trim();
    const firstParent = repo.git(["rev-parse", "HEAD^1"]).trim();
    const { runner } = realRunner(repo.root);

    const resolved = await resolveScope(runner, repo.root, { kind: "commit", hash: merge });
    expect(resolved.ok).toBe(true);
    if (!resolved.ok) return;
    expect(resolved.resolved.baseRef).toBe(firstParent);

    const snapshot = await collectSnapshot({ runner, cwd: repo.root }, { kind: "commit", hash: merge });
    expect(snapshot.ok).toBe(true);
    if (!snapshot.ok) return;
    expect(snapshot.snapshot.files.map(file => file.path)).toEqual(["side.txt"]);
  });
});
