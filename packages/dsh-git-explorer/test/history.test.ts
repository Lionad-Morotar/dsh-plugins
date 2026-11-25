import { describe, expect, it } from "vitest";

import type { GitRunner, GitRunResult } from "../src/host/git.ts";
import { collectQuery } from "../src/host/query.ts";
import { collectSnapshot } from "../src/host/snapshot.ts";

function ok(argv: readonly string[], stdout: string): GitRunResult {
  return { argv, exitCode: 0, stdout, stderr: "", timedOut: false, cancelled: false, stdoutLossy: false };
}

const STATUS = [
  "# branch.oid aaa",
  "# branch.head main",
  "# branch.ab +4 -2",
  "1 .M N... 100644 100644 100644 hh ii keep.txt",
].join("\0") + "\0";

const LOG = ["aaa|bbb|Alice|1700000002|third", "bbb|ccc|Bob|1700000001|second", "ccc||Carol|1700000000|first"].join("\n");

function fakeRunner(options: { log?: string; remotes?: string } = {}): GitRunner {
  return {
    async run(args) {
      const argv = ["git", ...args];
      switch (args[0]) {
        case "rev-parse":
          return args[1] === "--quiet" ? ok(argv, "aaa\n") : ok(argv, "/repo\n");
        case "status":
          return ok(argv, STATUS);
        case "diff":
          return ok(argv, args.includes("--cached") ? "" : "2\t1\tkeep.txt\0");
        case "for-each-ref":
          return ok(argv, ["refs/heads/main\0aaa\0*\0", "refs/remotes/origin/main\0aaa\0\0"].join("\n"));
        case "log":
          return ok(argv, options.log ?? LOG);
        case "rev-list":
          return ok(argv, "3\n");
        case "remote":
          return ok(argv, options.remotes ?? "");
        default:
          throw new Error(`unexpected command ${args[0]}`);
      }
    },
  };
}

describe("collectSnapshot", () => {
  it("merges refs, changes and lanes into one first-paint value", async () => {
    const result = await collectSnapshot({ runner: fakeRunner(), cwd: "/repo", maxCommits: 100 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot).toMatchObject({
      root: "/repo",
      isRepository: true,
      head: { hash: "aaa", branch: "main", detached: false, ahead: 4, behind: 2 },
      counts: { commits: 3, branches: 2, changes: 1 },
    });
    expect(result.snapshot.commits[0]?.refs).toEqual([
      { kind: "branch", name: "main", head: true },
      { kind: "remote", name: "origin/main", head: false },
    ]);
    expect(result.snapshot.lanes.map(row => row.hash)).toEqual(["aaa", "bbb", "ccc"]);
    expect(result.snapshot.status).toContain("# branch.oid aaa");
    expect(result.snapshot.stats).toEqual([{ path: "keep.txt", additions: 2, deletions: 1 }]);
  });

  it("treats an unborn HEAD as an empty repository", async () => {
    const runner: GitRunner = {
      async run(args) {
        const argv = ["git", ...args];
        if (args[0] === "rev-parse") {
          return args[1] === "--quiet"
            ? { argv, exitCode: 1, stdout: "", stderr: "fatal: Needed a single revision", timedOut: false, cancelled: false, stdoutLossy: false }
            : ok(argv, "/repo\n");
        }
        if (args[0] === "status") return ok(argv, "# branch.oid (initial)\0# branch.head main\0? a.txt\0");
        if (args[0] === "for-each-ref" || args[0] === "diff" || args[0] === "remote") return ok(argv, "");
        throw new Error(`unexpected command ${args[0]}`);
      },
    };
    const result = await collectSnapshot({ runner, cwd: "/repo", maxCommits: 10 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.isRepository).toBe(true);
    expect(result.snapshot.commits).toEqual([]);
    expect(result.snapshot.counts).toEqual({ commits: 0, branches: 0, changes: 1 });
    expect(result.snapshot.head?.branch).toBe("main");
    expect(result.snapshot.status).toContain("? a.txt");
    // An empty repository is still a repository: it just has no remotes yet.
    expect(result.snapshot.remotes).toEqual([]);
  });

  it("treats a non-repository directory as an empty snapshot", async () => {
    const runner: GitRunner = {
      async run(args) {
        return { argv: ["git", ...args], exitCode: 128, stdout: "", stderr: "fatal: not a git repository", timedOut: false, cancelled: false, stdoutLossy: false };
      },
    };
    const result = await collectSnapshot({ runner, cwd: "/tmp", maxCommits: 10 });
    expect(result).toEqual({
      ok: true,
      snapshot: {
        root: "/tmp",
        isRepository: false,
        head: null,
        branches: [],
        changes: [],
        commits: [],
        lanes: [],
        counts: { commits: 0, branches: 0, changes: 0 },
        status: "",
        stats: [],
        remotes: [],
      },
    });
  });

  it("collects one entry per remote, preferring the fetch URL", async () => {
    // `git remote -v` prints one line per URL per direction, so a remote with a
    // distinct push URL appears twice. The snapshot wants one row per remote:
    // the fetch URL is the one a browser link should point at.
    const remotes = [
      "origin\thttps://github.com/acme/app.git (fetch)",
      "origin\thttps://github.com/acme/app.git (push)",
      "upstream\tgit@github.com:acme/upstream.git (fetch)",
      "upstream\tgit@github.com:acme/upstream.git (push)",
      "zeta\thttps://example.com/zeta.git (fetch)",
    ].join("\n");
    const result = await collectSnapshot({ runner: fakeRunner({ remotes }), cwd: "/repo", maxCommits: 100 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.remotes).toEqual([
      { name: "origin", url: "https://github.com/acme/app.git" },
      { name: "upstream", url: "git@github.com:acme/upstream.git" },
      { name: "zeta", url: "https://example.com/zeta.git" },
    ]);
  });

  it("keeps the fetch URL when a remote pushes somewhere else", async () => {
    const remotes = [
      "fork\thttps://github.com/me/app.git (fetch)",
      "fork\tgit@github.com:acme/app.git (push)",
    ].join("\n");
    const result = await collectSnapshot({ runner: fakeRunner({ remotes }), cwd: "/repo", maxCommits: 100 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.remotes).toEqual([{ name: "fork", url: "https://github.com/me/app.git" }]);
  });

  it("falls back to the push URL for a push-only remote", async () => {
    const remotes = "mirror\thttps://gitlab.com/acme/mirror.git (push)";
    const result = await collectSnapshot({ runner: fakeRunner({ remotes }), cwd: "/repo", maxCommits: 100 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.remotes).toEqual([{ name: "mirror", url: "https://gitlab.com/acme/mirror.git" }]);
  });

  it("keeps the URL exactly as git printed it", async () => {
    // Normalization is the client's job: the host reports what the repository
    // says, so an scp-style and an https URL stay distinguishable here.
    const remotes = [
      "scp\tgit@github.com:acme/app.git (fetch)",
      "https\thttps://github.com/acme/app (fetch)",
    ].join("\n");
    const result = await collectSnapshot({ runner: fakeRunner({ remotes }), cwd: "/repo", maxCommits: 100 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.remotes.map(remote => remote.url)).toEqual([
      "https://github.com/acme/app",
      "git@github.com:acme/app.git",
    ]);
  });

  it("ignores lines that are not a remote listing", async () => {
    const remotes = ["", "garbage without a tab", "origin\thttps://example.com/a.git (fetch)", "  "].join("\n");
    const result = await collectSnapshot({ runner: fakeRunner({ remotes }), cwd: "/repo", maxCommits: 100 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.remotes).toEqual([{ name: "origin", url: "https://example.com/a.git" }]);
  });

  it("answers no remotes when the repository has none", async () => {
    const result = await collectSnapshot({ runner: fakeRunner({ remotes: "" }), cwd: "/repo", maxCommits: 100 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.remotes).toEqual([]);
  });

  it("fails the snapshot when the remote listing fails", async () => {
    // A repository whose remote listing cannot be read is a broken snapshot, not
    // a repository without remotes: the panel would otherwise offer a link that
    // silently does not exist.
    const base = fakeRunner();
    const runner: GitRunner = {
      async run(args) {
        if (args[0] === "remote") {
          return {
            argv: ["git", ...args],
            exitCode: 1,
            stdout: "",
            stderr: "fatal: bad config",
            timedOut: false,
            cancelled: false,
            stdoutLossy: false,
          };
        }
        return base.run(args);
      },
    };
    const result = await collectSnapshot({ runner, cwd: "/repo", maxCommits: 100 });
    expect(result).toMatchObject({ ok: false, error: { code: "git-failed" } });
  });
});

describe("collectQuery", () => {
  it("asks for one extra commit and trims it before laying out lanes", async () => {
    const result = await collectQuery({ runner: fakeRunner(), cwd: "/repo", defaultLimit: 200 }, { limit: 2 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.page.hasMore).toBe(true);
    expect(result.page.commits.map(commit => commit.hash)).toEqual(["aaa", "bbb"]);
    expect(result.page.lanes).toHaveLength(2);
  });

  it("greps the whole history literally rather than as a pattern", async () => {
    // A search box is not a regex editor: `(` or `[` is what the reader typed,
    // and as a pattern it is either a different query or a fatal
    // "brackets ([ ]) not balanced". The page keeps its shape either way, so the
    // flag is the only observable difference.
    const seen: string[][] = [];
    const runner: GitRunner = {
      async run(args) {
        seen.push([...args]);
        return ok(["git", ...args], LOG);
      },
    };
    const result = await collectQuery({ runner, cwd: "/repo", defaultLimit: 200 }, { search: "fix (ui" });
    expect(result.ok).toBe(true);
    expect(seen[0]).toContain("-F");
    expect(seen[0]).toContain("--grep=fix (ui");
  });

  it("leaves the grep flag out entirely when the search is blank", async () => {
    const seen: string[][] = [];
    const runner: GitRunner = {
      async run(args) {
        seen.push([...args]);
        return ok(["git", ...args], LOG);
      },
    };
    await collectQuery({ runner, cwd: "/repo", defaultLimit: 200 }, { search: "   " });
    expect(seen[0]?.some(argument => argument.startsWith("--grep"))).toBe(false);
  });

  it("rejects a ref that could be read as a revision or an option", async () => {
    const result = await collectQuery({ runner: fakeRunner(), cwd: "/repo", defaultLimit: 200 }, { ref: "--upload-pack=x" });
    expect(result).toEqual({
      ok: false,
      error: { code: "invalid-request", message: "ref must be a branch, tag or commit name" },
    });
  });

  it("walks one ref instead of every ref when the caller scoped the list", async () => {
    const seen: string[][] = [];
    const runner: GitRunner = {
      async run(args) {
        seen.push([...args]);
        return ok(["git", ...args], args[0] === "rev-list" ? "7\n" : LOG);
      },
    };
    const result = await collectQuery(
      { runner, cwd: "/repo", defaultLimit: 200 },
      { ref: "origin/feature/resource-share" },
    );
    expect(result.ok).toBe(true);
    const log = seen.find(args => args[0] === "log") ?? [];
    expect(log).not.toContain("--all");
    expect(log).toContain("--end-of-options");
    expect(log).toContain("origin/feature/resource-share");
    // `--end-of-options` and the ref are one pair: a name that starts with a
    // dash can never be read as an option of its own.
    expect(log.indexOf("--end-of-options")).toBe(log.indexOf("origin/feature/resource-share") - 1);
  });

  it("reports how many commits the scope holds on its first page", async () => {
    const result = await collectQuery(
      { runner: fakeRunner(), cwd: "/repo", defaultLimit: 200 },
      { ref: "develop" },
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.page.total).toBe(3);
  });

  it("leaves the total off later pages, which already have it", async () => {
    // A second `rev-list` per page would be a process for a number the reader
    // is already looking at.
    const seen: string[][] = [];
    const runner: GitRunner = {
      async run(args) {
        seen.push([...args]);
        return ok(["git", ...args], LOG);
      },
    };
    const result = await collectQuery(
      { runner, cwd: "/repo", defaultLimit: 200 },
      { ref: "develop", skip: 100 },
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect("total" in result.page).toBe(false);
    expect(seen.some(args => args[0] === "rev-list")).toBe(false);
  });

  it("leaves the total off the all-refs walk, which the snapshot already counted", async () => {
    const seen: string[][] = [];
    const runner: GitRunner = {
      async run(args) {
        seen.push([...args]);
        return ok(["git", ...args], LOG);
      },
    };
    const result = await collectQuery({ runner, cwd: "/repo", defaultLimit: 200 }, { search: "fix" });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect("total" in result.page).toBe(false);
    expect(seen.some(args => args[0] === "rev-list")).toBe(false);
  });

  it("keeps the page when the count probe fails", async () => {
    // The total is a reading, not the page: a repository that refuses the count
    // still has history to show.
    const runner: GitRunner = {
      async run(args) {
        if (args[0] === "rev-list") {
          return { argv: ["git", ...args], exitCode: 128, stdout: "", stderr: "bad", timedOut: false, cancelled: false, stdoutLossy: false };
        }
        return ok(["git", ...args], LOG);
      },
    };
    const result = await collectQuery({ runner, cwd: "/repo", defaultLimit: 200 }, { ref: "develop" });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.page.commits).toHaveLength(3);
    expect("total" in result.page).toBe(false);
  });
});
