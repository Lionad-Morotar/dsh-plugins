/**
 * The workspace default repository: session directory resolution, the git
 * remote whitelist, and the gitee.com address parsing.
 *
 * The reader should not have to type the repository they are already working
 * in: the session's workspace knows its Gitee remote, and this layer reads it
 * without ever writing git. The cases assert the user-visible answer (the
 * owner/repo the panel prefills, or the domain failure that keeps manual
 * input) and the read-only discipline of the spawn that produced it.
 */
import { describe, expect, it } from "vitest";

import {
  READ_ONLY_ENV,
  createRemoteGitRunner,
  parseGiteeRemote,
  readRepoDefault,
  remoteQueryViolation,
  type RemoteGitRunner,
  type SessionsFace,
  type SessionPersistenceFace,
  type SubprocessLike,
} from "../src/host/workspace.ts";

/** A git runner that answers from a table and records every call. */
function fakeGit(answers: {
  /** stdout of `git remote`; exit 128 simulates a non-repository. */
  list?: { stdout: string; exitCode?: number; timedOut?: boolean };
  /** stdout of `git remote get-url <name>`, per remote name. */
  urls?: Record<string, string>;
}) {
  const calls: { args: readonly string[]; cwd: string }[] = [];
  const runner: RemoteGitRunner = {
    async run(args, cwd) {
      calls.push({ args, cwd });
      if (args.length === 1) {
        const list = answers.list ?? { stdout: "" };
        return {
          argv: args,
          exitCode: list.exitCode ?? 0,
          stdout: list.stdout,
          timedOut: list.timedOut ?? false,
        };
      }
      const name = args[2] ?? "";
      const url = answers.urls?.[name];
      return { argv: args, exitCode: url === undefined ? 2 : 0, stdout: url ?? "", timedOut: false };
    },
  };
  return { runner, calls };
}

function liveSessions(cwdBySession: Record<string, string | undefined>): SessionsFace {
  return {
    get(id) {
      const cwd = cwdBySession[id];
      if (cwd === undefined && !(id in cwdBySession)) return undefined;
      return { header: cwd === undefined ? {} : { cwd } };
    },
  };
}

describe("parseGiteeRemote", () => {
  it("reads owner/repo from the https, ssh and scp spellings, with or without .git", () => {
    const spellings = [
      "https://gitee.com/acme/widget.git",
      "https://gitee.com/acme/widget",
      "http://gitee.com/acme/widget.git",
      "git@gitee.com:acme/widget.git",
      "git@gitee.com:acme/widget",
      "gitee.com:acme/widget.git",
      "ssh://git@gitee.com/acme/widget.git",
      "ssh://git@gitee.com:22/acme/widget.git",
      "git://gitee.com/acme/widget.git",
      "https://gitee.com/acme/widget/",
      "https://gitee.com/acme/widget.git/",
      "https://GITEE.COM/acme/widget.git",
    ];
    for (const spelling of spellings) {
      expect(parseGiteeRemote(spelling), spelling).toEqual({ owner: "acme", repo: "widget" });
    }
  });

  it("keeps the dot, dash and underscore a repository name may carry", () => {
    expect(parseGiteeRemote("git@gitee.com:my-org_2/repo.js.git")).toEqual({ owner: "my-org_2", repo: "repo.js" });
  });

  it("refuses anything that is not a gitee.com owner/repo address", () => {
    const refused = [
      "",
      "   ",
      "https://github.com/acme/widget.git",
      "git@github.com:acme/widget.git",
      "https://gitee.com.evil.example/acme/widget.git",
      "https://notgitee.com/acme/widget.git",
      "https://gitee.com/acme",
      "https://gitee.com/acme/widget/tree/main",
      "https://gitee.com/../etc/passwd",
      "https://gitee.com/acme/wid get",
      "https://gitee.com/acme/../widget",
      "/local/path/acme/widget",
      "file:///srv/git/acme/widget.git",
    ];
    for (const spelling of refused) {
      expect(parseGiteeRemote(spelling), spelling).toBeUndefined();
    }
  });

  it("never returns the userinfo a remote URL may carry", () => {
    const parsed = parseGiteeRemote("https://user:pat-secret@gitee.com/acme/widget.git");
    expect(parsed).toEqual({ owner: "acme", repo: "widget" });
    expect(JSON.stringify(parsed)).not.toContain("pat-secret");
  });
});

describe("the remote query whitelist", () => {
  it("allows the list and one get-url, nothing else", () => {
    expect(remoteQueryViolation(["remote"])).toBeNull();
    expect(remoteQueryViolation(["remote", "get-url", "origin"])).toBeNull();
  });

  it("refuses every shape that could write git or run a program", () => {
    const refused = [
      [],
      ["config", "--get", "remote.origin.url"],
      ["remote", "add", "origin", "https://gitee.com/acme/widget.git"],
      ["remote", "set-url", "origin", "https://gitee.com/acme/widget.git"],
      ["remote", "remove", "origin"],
      ["remote", "get-url", "--push", "origin"],
      ["remote", "get-url", "-origin"],
      ["remote", "get-url", "ori gin"],
      ["remote", "get-url", "origin\0"],
      ["push", "origin", "main"],
    ];
    for (const args of refused) {
      expect(remoteQueryViolation(args), JSON.stringify(args)).not.toBeNull();
    }
  });
});

describe("the runner's spawn", () => {
  it("spawns git argv-only under the read-only environment, stdin ignored", async () => {
    const specs: Parameters<SubprocessLike["spawn"]>[0][] = [];
    const subprocess: SubprocessLike = {
      spawn(spec) {
        specs.push(spec);
        return {
          done: Promise.resolve({ exitCode: 0 }),
          collected: { stdout: { readFrom: () => ({ text: "origin\n", lossy: false }) } },
        };
      },
    };
    const runner = createRemoteGitRunner({ subprocess });

    const result = await runner.run(["remote"], "/work/acme");

    expect(result.exitCode).toBe(0);
    expect(result.stdout).toBe("origin\n");
    expect(specs).toHaveLength(1);
    expect(specs[0]?.argv).toEqual(["git", "remote"]);
    expect(specs[0]?.cwd).toBe("/work/acme");
    expect(specs[0]?.env).toMatchObject(READ_ONLY_ENV);
    expect(specs[0]?.env?.GIT_TERMINAL_PROMPT).toBe("0");
    expect(specs[0]?.stdio.stdin).toBe("ignore");
  });

  it("answers a missing subprocess service as a failed read, not a throw", async () => {
    const runner = createRemoteGitRunner({ subprocess: undefined });

    const result = await runner.run(["remote"], "/work/acme");

    expect(result.exitCode).toBeNull();
  });
});

describe("readRepoDefault", () => {
  it("answers the origin's gitee repository and spends only whitelisted reads", async () => {
    const { runner, calls } = fakeGit({
      list: { stdout: "origin\n" },
      urls: { origin: "git@gitee.com:acme/widget.git" },
    });

    const result = await readRepoDefault("s1", {
      git: runner,
      sessions: liveSessions({ s1: "/work/acme" }),
      persistence: undefined,
    });

    expect(result).toEqual({ ok: true, owner: "acme", repo: "widget" });
    expect(calls.map(call => call.args)).toEqual([["remote"], ["remote", "get-url", "origin"]]);
    expect(calls.every(call => call.cwd === "/work/acme")).toBe(true);
  });

  it("prefers origin over another gitee remote", async () => {
    const { runner, calls } = fakeGit({
      list: { stdout: "upstream\norigin\n" },
      urls: { origin: "https://gitee.com/acme/widget.git", upstream: "https://gitee.com/other/widget.git" },
    });

    const result = await readRepoDefault("s1", {
      git: runner,
      sessions: liveSessions({ s1: "/work/acme" }),
      persistence: undefined,
    });

    expect(result).toEqual({ ok: true, owner: "acme", repo: "widget" });
    // origin is asked first even though the listing names upstream first.
    expect(calls[1]?.args).toEqual(["remote", "get-url", "origin"]);
  });

  it("falls back to any gitee remote when origin is not one", async () => {
    const { runner } = fakeGit({
      list: { stdout: "origin\nupstream\n" },
      urls: { origin: "git@github.com:acme/widget.git", upstream: "git@gitee.com:acme/widget.git" },
    });

    const result = await readRepoDefault("s1", {
      git: runner,
      sessions: liveSessions({ s1: "/work/acme" }),
      persistence: undefined,
    });

    expect(result).toEqual({ ok: true, owner: "acme", repo: "widget" });
  });

  it("answers no-remote when the repository has no gitee address", async () => {
    const cases = [
      { list: { stdout: "" } },
      { list: { stdout: "origin\n" }, urls: { origin: "git@github.com:acme/widget.git" } },
    ];
    for (const answers of cases) {
      const { runner } = fakeGit(answers);
      const result = await readRepoDefault("s1", {
        git: runner,
        sessions: liveSessions({ s1: "/work/acme" }),
        persistence: undefined,
      });
      expect(result).toEqual({ ok: false, error: "no-remote" });
    }
  });

  it("answers no-repo outside a git worktree", async () => {
    const { runner } = fakeGit({ list: { stdout: "", exitCode: 128 } });

    const result = await readRepoDefault("s1", {
      git: runner,
      sessions: liveSessions({ s1: "/work/plain" }),
      persistence: undefined,
    });

    expect(result).toEqual({ ok: false, error: "no-repo" });
  });

  it("answers no-session for a session neither store knows", async () => {
    const { runner, calls } = fakeGit({});

    const result = await readRepoDefault("ghost", {
      git: runner,
      sessions: liveSessions({ s1: "/work/acme" }),
      persistence: undefined,
    });

    expect(result).toEqual({ ok: false, error: "no-session" });
    expect(calls).toEqual([]);
  });

  it("answers no-cwd for a session without a working directory", async () => {
    const { runner, calls } = fakeGit({});

    const result = await readRepoDefault("s1", {
      git: runner,
      sessions: liveSessions({ s1: undefined }),
      persistence: undefined,
    });

    expect(result).toEqual({ ok: false, error: "no-cwd" });
    expect(calls).toEqual([]);
  });

  it("reads a persisted session's workspace when it is not live", async () => {
    const { runner, calls } = fakeGit({
      list: { stdout: "origin\n" },
      urls: { origin: "https://gitee.com/acme/widget.git" },
    });
    const persistence: SessionPersistenceFace = {
      async stat(id) {
        return id === "s-old" ? { header: { cwd: "/work/acme" } } : undefined;
      },
    };

    const result = await readRepoDefault("s-old", { git: runner, sessions: undefined, persistence });

    expect(result).toEqual({ ok: true, owner: "acme", repo: "widget" });
    expect(calls.every(call => call.cwd === "/work/acme")).toBe(true);
  });

  it("answers unreadable when the git read times out, not a wrong repository", async () => {
    const { runner } = fakeGit({ list: { stdout: "", timedOut: true } });

    const result = await readRepoDefault("s1", {
      git: runner,
      sessions: liveSessions({ s1: "/work/acme" }),
      persistence: undefined,
    });

    expect(result).toEqual({ ok: false, error: "unreadable" });
  });

  it("answers unreadable when the runner throws", async () => {
    const runner: RemoteGitRunner = {
      async run() {
        throw new Error("spawn exploded");
      },
    };

    const result = await readRepoDefault("s1", {
      git: runner,
      sessions: liveSessions({ s1: "/work/acme" }),
      persistence: undefined,
    });

    expect(result).toEqual({ ok: false, error: "unreadable" });
  });
});
