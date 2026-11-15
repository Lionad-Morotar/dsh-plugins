/**
 * The two ref actions against a real repository.
 *
 * The rules that matter here are the ones a fake runner cannot prove: a tag
 * lands as the object git itself decides it is, a branch creation leaves HEAD
 * where it was, and a refused request writes nothing at all. Every case reads
 * the repository back with `git` instead of trusting the endpoint's own reply.
 */
import { execFileSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { runGitAction } from "../src/host/actions/run.ts";
import { readActionState } from "../src/host/actions/state.ts";
import type { GitRunner } from "../src/host/git.ts";
import type { GitRunRequest } from "../src/host/types.ts";

/**
 * Local runner for the integration cases: it mirrors the host subprocess
 * contract with `execFileSync`, the same way the switch suite does, so the
 * endpoint under test is the real one rather than a hand-fed reply table.
 */
const localRunner: GitRunner = {
  async run(args, options = {}) {
    const argv = ["git", ...args];
    try {
      const stdout = execFileSync("git", args, {
        cwd: options.cwd,
        encoding: "utf8",
        maxBuffer: 64 * 1024 * 1024,
        stdio: ["ignore", "pipe", "pipe"],
        env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
      });
      return { argv, exitCode: 0, stdout, stderr: "", timedOut: false, cancelled: false, stdoutLossy: false };
    } catch (error) {
      const failure = error as { status?: number; stderr?: string };
      return {
        argv,
        exitCode: failure.status ?? 1,
        stdout: "",
        stderr: failure.stderr ?? String(error),
        timedOut: false,
        cancelled: false,
        stdoutLossy: false,
      };
    }
  },
};

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}

function headOf(repo: string): string {
  return git(repo, "rev-parse", "HEAD").trim();
}

function tagNames(repo: string): string[] {
  return git(repo, "tag", "-l").split("\n").filter(Boolean);
}

function branchNames(repo: string): string[] {
  return git(repo, "branch", "--list", "--format=%(refname:short)")
    .split("\n")
    .filter(Boolean);
}

async function withRepository(run: (repo: string) => Promise<void>): Promise<void> {
  const root = await mkdtemp(join(tmpdir(), "dsh-refs-"));
  try {
    git(root, "init", "-q", "-b", "main", "repo");
    const repo = join(root, "repo");
    // Annotated tags need an identity; a global one must not be part of the test.
    git(repo, "config", "user.name", "Refs Test");
    git(repo, "config", "user.email", "refs@example.com");
    await writeFile(join(repo, "file.txt"), "base\n");
    git(repo, "add", "file.txt");
    git(repo, "commit", "-q", "-m", "init");
    await run(repo);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

function run(repo: string, request: GitRunRequest) {
  return runGitAction({ runner: localRunner, cwd: repo }, request);
}

describe("runGitAction add-tag", () => {
  it("creates an annotated tag object that points at the target commit", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);

      const result = await run(repo, {
        sessionId: "s1",
        operation: "add-tag",
        hash: target,
        name: "v1.0.0",
        kind: "annotated",
        message: "release 1.0.0",
      });

      expect(result).toMatchObject({
        ok: true,
        operation: "add-tag",
        outcome: "success",
        headBefore: target,
        headAfter: target,
        conflictedPaths: [],
      });
      expect(git(repo, "cat-file", "-t", "refs/tags/v1.0.0").trim()).toBe("tag");
      expect(git(repo, "rev-parse", "refs/tags/v1.0.0^{}").trim()).toBe(target);
      expect(git(repo, "for-each-ref", "--format=%(contents)", "refs/tags/v1.0.0")).toContain("release 1.0.0");
    });
  });

  it("creates a lightweight tag as a commit object on the named commit, not on HEAD", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      // A second commit makes "the hash was used" distinguishable from "git
      // simply tagged HEAD", which is the bug this case exists to catch.
      await writeFile(join(repo, "next.txt"), "next\n");
      git(repo, "add", "next.txt");
      git(repo, "commit", "-q", "-m", "next");
      expect(headOf(repo)).not.toBe(target);

      const result = await run(repo, {
        sessionId: "s1",
        operation: "add-tag",
        hash: target,
        name: "v2.0.0",
        kind: "lightweight",
      });

      expect(result.ok).toBe(true);
      expect(git(repo, "cat-file", "-t", "refs/tags/v2.0.0").trim()).toBe("commit");
      expect(git(repo, "rev-parse", "refs/tags/v2.0.0").trim()).toBe(target);
    });
  });

  it("refuses an annotated tag with no message and writes nothing", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      for (const message of [undefined, "", "   "]) {
        const result = await run(repo, {
          sessionId: "s1",
          operation: "add-tag",
          hash: target,
          name: "v3",
          kind: "annotated",
          ...(message === undefined ? {} : { message }),
        });
        expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" } });
      }
      expect(tagNames(repo)).toEqual([]);
    });
  });

  it("refuses a tag name that already exists", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      const request: GitRunRequest = {
        sessionId: "s1",
        operation: "add-tag",
        hash: target,
        name: "taken",
        kind: "lightweight",
      };
      expect((await run(repo, request)).ok).toBe(true);

      const again = await run(repo, request);

      expect(again).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
      if (again.ok) return;
      expect(again.error.message).toContain("already exists");
      expect(tagNames(repo)).toEqual(["taken"]);
    });
  });

  it("refuses names git would read as an option or as a refs path", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      for (const name of ["--all", "-D", "refs/heads/x", "with space"]) {
        const result = await run(repo, {
          sessionId: "s1",
          operation: "add-tag",
          hash: target,
          name,
          kind: "lightweight",
        });
        expect(result, `tag name ${name}`).toMatchObject({ ok: false, error: { code: "invalid-request" } });
      }
      expect(tagNames(repo)).toEqual([]);
    });
  });

  it("refuses a hash that does not resolve to a commit", async () => {
    await withRepository(async repo => {
      const tree = git(repo, "rev-parse", "HEAD^{tree}").trim();
      const blob = git(repo, "rev-parse", "HEAD:file.txt").trim();
      for (const hash of [tree, blob, "f".repeat(40)]) {
        const result = await run(repo, {
          sessionId: "s1",
          operation: "add-tag",
          hash,
          name: "nope",
          kind: "lightweight",
        });
        expect(result, `hash ${hash}`).toMatchObject({ ok: false, error: { code: "invalid-request" } });
      }
      expect(tagNames(repo)).toEqual([]);
    });
  });

  it("refuses a stale expectedHead without writing", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      const result = await run(repo, {
        sessionId: "s1",
        operation: "add-tag",
        hash: target,
        name: "stale",
        kind: "lightweight",
        expectedHead: "0".repeat(40),
      });
      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
      expect(tagNames(repo)).toEqual([]);
    });
  });
});

describe("runGitAction create-branch", () => {
  it("creates the branch at the named commit without moving HEAD", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      await writeFile(join(repo, "next.txt"), "next\n");
      git(repo, "add", "next.txt");
      git(repo, "commit", "-q", "-m", "next");
      const tip = headOf(repo);
      expect(tip).not.toBe(target);

      const result = await run(repo, {
        sessionId: "s1",
        operation: "create-branch",
        hash: target,
        name: "feat/one",
        checkout: false,
      });

      expect(result).toMatchObject({
        ok: true,
        operation: "create-branch",
        outcome: "success",
        headBefore: tip,
        headAfter: tip,
      });
      expect(git(repo, "rev-parse", "feat/one").trim()).toBe(target);
      // "Only create" is the whole point of this row: the worktree stays put.
      expect(git(repo, "rev-parse", "HEAD").trim()).toBe(tip);
      expect(git(repo, "symbolic-ref", "--short", "HEAD").trim()).toBe("main");
    });
  });

  it("refuses a branch name that already exists", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      const request: GitRunRequest = {
        sessionId: "s1",
        operation: "create-branch",
        hash: target,
        name: "main",
        checkout: false,
      };
      const result = await run(repo, request);
      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error.message).toContain("already exists");
      expect(branchNames(repo)).toEqual(["main"]);
    });
  });

  it("refuses names git would read as an option or as a refs path", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      for (const name of ["--all", "-D", "refs/heads/x", "with space"]) {
        const result = await run(repo, {
          sessionId: "s1",
          operation: "create-branch",
          hash: target,
          name,
          checkout: false,
        });
        expect(result, `branch name ${name}`).toMatchObject({ ok: false, error: { code: "invalid-request" } });
      }
      expect(branchNames(repo)).toEqual(["main"]);
    });
  });

  it("serializes two creations of the same name so the second one sees the first", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      const request: GitRunRequest = {
        sessionId: "s1",
        operation: "create-branch",
        hash: target,
        name: "race",
        checkout: false,
      };

      const [first, second] = await Promise.all([run(repo, request), run(repo, request)]);

      // Without the per-worktree queue both requests would pass the existence
      // check and git would fail the loser with its own "already exists" text,
      // which is the `git-failed` shape rather than a refusal we authored.
      expect([first.ok, second.ok].sort()).toEqual([false, true]);
      const refused = first.ok ? second : first;
      expect(refused).toMatchObject({ ok: false, error: { code: "invalid-request" } });
      expect(branchNames(repo)).toEqual(["main", "race"]);
    });
  });
});

describe("readActionState", () => {
  it("reads the head, the branch and the worktree state", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      const clean = await readActionState({ runner: localRunner, cwd: repo });
      expect(clean).toEqual({
        ok: true,
        state: { head: target, branch: "main", detached: false, dirty: false, sequence: [] },
      });

      await writeFile(join(repo, "untracked.txt"), "new\n");
      const dirty = await readActionState({ runner: localRunner, cwd: repo });
      expect(dirty.ok && dirty.state.dirty).toBe(true);
    });
  });

  it("reports a detached HEAD without a branch", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      git(repo, "checkout", "-q", "--detach");
      const result = await readActionState({ runner: localRunner, cwd: repo });
      expect(result).toEqual({
        ok: true,
        state: { head: target, branch: null, detached: true, dirty: false, sequence: [] },
      });
    });
  });
});

describe("runGitAction dispatch", () => {
  it("rejects an operation name outside the closed union and changes nothing", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      // Every declared operation is implemented now, so the dispatch boundary
      // no longer has a not-implemented arm. What it still has to refuse is a
      // name the wire can carry but the union never declared.
      const request = { sessionId: "s1", operation: "explode", hash: target } as unknown as GitRunRequest;
      const result = await run(repo, request);

      expect(result).toEqual({
        ok: false,
        error: { code: "invalid-request", message: "unknown operation" },
        repository: "unchanged",
      });
      expect(git(repo, "rev-parse", "HEAD").trim()).toBe(target);
      expect(git(repo, "symbolic-ref", "--short", "HEAD").trim()).toBe("main");
    });
  });

  it("rejects a revision expression before any command touches the repository", async () => {
    await withRepository(async repo => {
      const result = await run(repo, {
        sessionId: "s1",
        operation: "add-tag",
        hash: "HEAD~1",
        name: "sneaky",
        kind: "lightweight",
      });
      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" } });
      expect(tagNames(repo)).toEqual([]);
    });
  });
});
