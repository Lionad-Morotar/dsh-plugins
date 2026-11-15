/**
 * Which commit a ref is painted on, against a real repository.
 *
 * The rule a fake runner cannot prove is the one git's object model decides: an
 * annotated tag's own id is the tag object, never the commit, so a listing that
 * only reads `%(objectname)` loses the tag. Every case reads the repository back
 * with `git` rather than trusting the snapshot's own answer.
 */
import { execFileSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import type { GitRunner } from "../src/host/git.ts";
import { collectSnapshot } from "../src/host/snapshot.ts";
import type { GitSnapshot } from "../src/host/types.ts";

/** Mirrors the host subprocess contract so the snapshot meets real git output. */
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

async function withRepository(run: (repo: string) => Promise<void>): Promise<void> {
  const root = await mkdtemp(join(tmpdir(), "dsh-snapshot-refs-"));
  try {
    git(root, "init", "-q", "-b", "main", "repo");
    const repo = join(root, "repo");
    // Tags need an identity; a global one must not decide what this test sees.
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

async function snapshotOf(repo: string): Promise<GitSnapshot> {
  const result = await collectSnapshot({ runner: localRunner, cwd: repo, maxCommits: 50 });
  expect(result.ok).toBe(true);
  if (!result.ok) throw new Error(`snapshot failed: ${result.error.code}`);
  return result.snapshot;
}

function refsOf(snapshot: GitSnapshot, hash: string): readonly { kind: string; name: string }[] {
  const row = snapshot.commits.find(commit => commit.hash === hash);
  if (row === undefined) throw new Error(`commit ${hash} missing from the snapshot`);
  return row.refs;
}

describe("snapshot ref attachment", () => {
  it("paints a lightweight tag on the commit it names", async () => {
    await withRepository(async repo => {
      const head = git(repo, "rev-parse", "HEAD").trim();
      git(repo, "tag", "light");

      const refs = refsOf(await snapshotOf(repo), head);

      expect(refs).toContainEqual({ kind: "tag", name: "light", head: false });
    });
  });

  it("paints an annotated tag on the commit it peels to, not on its tag object", async () => {
    await withRepository(async repo => {
      const head = git(repo, "rev-parse", "HEAD").trim();
      git(repo, "tag", "-a", "v1.0.0", "-m", "release 1.0.0");
      // The tag object is what `%(objectname)` reports; a listing that stops
      // there can never match the commit row this test reads back.
      expect(git(repo, "cat-file", "-t", "refs/tags/v1.0.0").trim()).toBe("tag");
      expect(git(repo, "rev-parse", "refs/tags/v1.0.0").trim()).not.toBe(head);
      expect(git(repo, "rev-parse", "refs/tags/v1.0.0^{}").trim()).toBe(head);

      const refs = refsOf(await snapshotOf(repo), head);

      expect(refs).toContainEqual({ kind: "tag", name: "v1.0.0", head: false });
    });
  });

  it("keeps a branch and a tag that point at the same commit", async () => {
    await withRepository(async repo => {
      const head = git(repo, "rev-parse", "HEAD").trim();
      git(repo, "branch", "feat/tagged");
      git(repo, "tag", "both");

      const refs = refsOf(await snapshotOf(repo), head);

      expect(refs).toContainEqual({ kind: "branch", name: "feat/tagged", head: false });
      expect(refs).toContainEqual({ kind: "tag", name: "both", head: false });
      // The listing still marks the checked-out branch, which is what lets the
      // chip menu refuse to check out the branch HEAD is already on.
      expect(refs).toContainEqual({ kind: "branch", name: "main", head: true });
    });
  });
});
