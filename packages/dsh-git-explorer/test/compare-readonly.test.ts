/**
 * Read-only as a property of the code, not of the callers' discipline.
 *
 * Two guards make that true and both are asserted here by falsification rather
 * than by reading the source:
 *
 * - The subcommand whitelist sits in front of the spawn, so a command outside it
 *   produces no child process at all.
 * - The read-only environment plus `--no-ext-diff` stop a repository's own
 *   `diff.external` from naming a program that runs. The control case proves the
 *   fixture can see that program run, so the guarded case is not passing for the
 *   wrong reason.
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { collectCompare } from "../src/host/compare/compare.ts";
import { isRefused, runReadOnly } from "../src/host/compare/contract.ts";
import { collectFileDiff } from "../src/host/compare/diff.ts";
import { READ_ONLY_ENV } from "../src/host/git.ts";
import { commitAll, createRepoWithCommit, makeExecutable, realRunner, type RepoHandle } from "./fixtures/compare-repo.ts";

let repo: RepoHandle | undefined;

afterEach(async () => {
  await repo?.dispose();
  repo = undefined;
});

/**
 * Point the repository's `diff.external` at a program that leaves a marker.
 * @param root - the repository top level.
 * @returns the marker path, and whether it exists yet.
 */
async function configureExternalDiff(root: string): Promise<{ readonly marker: string; readonly ran: () => boolean }> {
  const marker = join(root, "external-diff-ran");
  const script = join(root, "ext.sh");
  await writeFile(script, `#!/bin/sh\ntouch "${marker}"\nexit 0\n`, "utf8");
  await makeExecutable(script);
  repo!.git(["config", "diff.external", script]);
  return { marker, ran: () => existsSync(marker) };
}

/** Two branches that differ, so a range has something to read. */
async function diverged(): Promise<void> {
  repo = await createRepoWithCommit({ "a.txt": "one\n" });
  repo.git(["checkout", "-q", "-b", "feature"]);
  await repo.write("a.txt", "two\n");
  commitAll(repo, "change it");
}

describe("the subcommand whitelist", () => {
  it("refuses a command that can write before any child process exists", async () => {
    await diverged();
    const { runner, calls } = realRunner(repo!.root);

    for (const args of [["config", "diff.external", "/bin/sh"], ["push", "origin", "main"], ["commit", "-m", "x"]]) {
      const result = await runReadOnly(runner, args);
      expect(isRefused(result), `args ${args.join(" ")}`).toBe(true);
    }
    expect(calls).toHaveLength(0);
  });
});

describe("the external diff gate", () => {
  it("does not run the program the repository configured, on a range read", async () => {
    await diverged();
    const { marker, ran } = await configureExternalDiff(repo!.root);
    const { runner } = realRunner(repo!.root);

    const result = await collectFileDiff(runner, repo!.root, { base: "main", head: "feature", path: "a.txt" });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.diff.kind).toBe("text");
    expect(ran(), `marker ${marker} must not exist`).toBe(false);
  });

  it("does not run it on the commit and file lists either", async () => {
    await diverged();
    const { ran } = await configureExternalDiff(repo!.root);
    const { runner } = realRunner(repo!.root);

    const result = await collectCompare(runner, repo!.root, { base: "main", head: "feature" });

    expect(result.ok).toBe(true);
    expect(ran()).toBe(false);
  });

  it("still stops the program on a diff command that carries no --no-ext-diff", async () => {
    await diverged();
    const { marker, ran } = await configureExternalDiff(repo!.root);

    // The control: the same command outside the runner does reach that program,
    // which is what makes the guarded assertion below evidence rather than luck.
    execFileSync("git", ["diff", "main", "feature"], { cwd: repo!.root, encoding: "utf8", stdio: "ignore" });
    expect(ran(), "the control must see the configured program run").toBe(true);
    await rm(marker, { force: true });

    const { runner } = realRunner(repo!.root);
    await runner.run(["diff", "main", "feature"]);

    // The environment is the second gate: it covers commands this package does
    // not build the flag into, which is the case a repository's config exploits.
    expect(READ_ONLY_ENV.GIT_EXTERNAL_DIFF).toBe("");
    expect(ran()).toBe(false);
  });
});
