/**
 * The runner's read-only environment, and the fact that the comparison reads run
 * under it.
 *
 * `test/git.test.ts` already covers the runner's argv, stdin, deadline and spill
 * behaviour; this file exists for the one contract the comparison slice adds. A
 * comparison reads a repository it does not own, so the guards that stop a
 * repository's own configuration from running a program have to be on the spawn
 * call, not only in a comment above it.
 */
import { afterEach, describe, expect, it } from "vitest";

import { collectCompare } from "../src/host/compare/compare.ts";
import { createGitRunner, READ_ONLY_ENV, type SpawnedProcess, type SubprocessLike } from "../src/host/git.ts";
import { commitAll, createRepoWithCommit, realRunner, type RepoHandle } from "./fixtures/compare-repo.ts";

let repo: RepoHandle | undefined;

afterEach(async () => {
  await repo?.dispose();
  repo = undefined;
});

/** The subprocess service, answering every command with the same empty success. */
function fakeSubprocess(): { readonly subprocess: SubprocessLike; readonly envs: unknown[] } {
  const envs: unknown[] = [];
  const subprocess: SubprocessLike = {
    spawn(spec): SpawnedProcess {
      envs.push(spec.env);
      return {
        done: Promise.resolve({ exitCode: 0, signal: null }),
        collected: {
          stdout: { readFrom: () => ({ text: "", lossy: false }) },
          stderr: { readFrom: () => ({ text: "", lossy: false }) },
        },
      };
    },
  };
  return { subprocess, envs };
}

describe("the read-only environment", () => {
  it("closes the three doors a repository's configuration can open", () => {
    // GIT_EXTERNAL_DIFF is the gate behind `--no-ext-diff`: the flag covers the
    // commands this package builds, the environment covers every command it does
    // not, and `diff.external` in the repository config names an arbitrary
    // program. GIT_PAGER keeps a pager from swallowing the output; the terminal
    // prompt keeps a network command from waiting on a stdin it does not have.
    expect(READ_ONLY_ENV).toEqual({ GIT_TERMINAL_PROMPT: "0", GIT_PAGER: "cat", GIT_EXTERNAL_DIFF: "" });
  });

  it("passes the same object on every spawn, so a caller cannot weaken it per command", async () => {
    const { subprocess, envs } = fakeSubprocess();
    const runner = createGitRunner({ subprocess, cwd: "/tmp/repo" });

    await runner.run(["rev-parse", "HEAD"]);
    await runner.run(["diff", "HEAD"]);

    expect(envs).toHaveLength(2);
    expect(envs[0]).toBe(READ_ONLY_ENV);
    expect(envs[1]).toBe(READ_ONLY_ENV);
  });

  it("covers every command a comparison read issues", async () => {
    repo = await createRepoWithCommit({ "a.txt": "one\n" });
    repo.git(["checkout", "-q", "-b", "feature"]);
    await repo.write("a.txt", "two\n");
    commitAll(repo, "change it");
    const { runner, calls } = realRunner(repo.root);

    const result = await collectCompare(runner, repo.root, { base: "main", head: "feature" });

    expect(result.ok).toBe(true);
    expect(calls.length).toBeGreaterThan(0);
    for (const call of calls) expect(call.env).toBe(READ_ONLY_ENV);
  });
});
