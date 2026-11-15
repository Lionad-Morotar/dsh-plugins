// @vitest-environment jsdom
/**
 * Checkout, and "create a branch and check it out": the two HEAD moves this
 * slice adds on top of the ref writes.
 *
 * The host cases run against a real repository, because the rules that matter
 * are the ones a reply table cannot prove: HEAD really detaches, a parked
 * worktree really comes back, a conflicting restore really keeps the stash
 * entry, and a refused target really leaves the files alone. The one rollback
 * case a real repository cannot be pushed into (a `switch` that fails after the
 * stash was taken) uses the fake runner, the same way the switch suite pins its
 * ordering.
 *
 * The last block pins the client half: the menu only offers checkout when the
 * host answered it implements it, and the form builds the two requests.
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { runGitAction } from "../src/host/actions/run.ts";
import type { GitRunner, GitRunResult } from "../src/host/git.ts";
import { checkoutCommit } from "../src/host/switch.ts";
import type { GitRunRequest, GitRunResult as ActionResult } from "../src/host/types.ts";
import {
  beginCommitAction,
  commitActionConflict,
  createCommitAction,
  editCommitAction,
  validateCommitAction,
} from "../src/client/commit-action.ts";
import {
  COMMIT_MENU_ACTION,
  COMMIT_MENU_WRITE_ACTION,
  buildCommitMenu,
  commitMenuActionKind,
} from "../src/client/commit-menu.ts";
import { setBranchKitForTest } from "../src/client/platform.ts";
import { createGitExplorerView } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";
import type { GitCommitNode, GitQueryResult, GitSnapshot, GitSnapshotResult } from "../src/host/types.ts";

/**
 * Local runner for the integration cases: it mirrors the host subprocess
 * contract with `execFileSync` and honours the per-call cwd, so the endpoint
 * under test is the real one.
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

/** `symbolic-ref -q HEAD` exits 1 exactly when HEAD is detached. */
function isDetached(repo: string): boolean {
  try {
    git(repo, "symbolic-ref", "-q", "HEAD");
    return false;
  } catch {
    return true;
  }
}

function stashMessages(repo: string): string[] {
  return git(repo, "stash", "list", "--format=%s").split("\n").filter(Boolean);
}

function branchNames(repo: string): string[] {
  // `git branch --list` also prints the detached-HEAD pseudo entry; the ref
  // inventory is the one place that only names real branches.
  return git(repo, "for-each-ref", "--format=%(refname:short)", "refs/heads")
    .split("\n")
    .filter(Boolean);
}

function checkout(repo: string, hash: string): Promise<ActionResult> {
  return runGitAction({ runner: localRunner, cwd: repo }, { sessionId: "s1", operation: "checkout", hash });
}

interface Fixture {
  readonly repo: string;
  /** The first commit: the target every checkout case names. */
  readonly base: string;
  /** The second commit, where main points when the case starts. */
  readonly tip: string;
}

async function withRepository(run: (fixture: Fixture) => Promise<void>): Promise<void> {
  const root = await mkdtemp(join(tmpdir(), "dsh-checkout-"));
  try {
    git(root, "init", "-q", "-b", "main", "repo");
    const repo = join(root, "repo");
    // An identity of its own: the user's global one must not be part of a fixture.
    git(repo, "config", "user.name", "Checkout Test");
    git(repo, "config", "user.email", "checkout@example.com");
    await writeFile(join(repo, "tracked.txt"), "base\n");
    git(repo, "add", "tracked.txt");
    git(repo, "commit", "-q", "-m", "base");
    const base = headOf(repo);
    // The second commit touches another file on purpose: a dirty tracked.txt
    // then applies back onto either commit without a spurious conflict.
    await writeFile(join(repo, "later.txt"), "tip\n");
    git(repo, "add", "later.txt");
    git(repo, "commit", "-q", "-m", "tip");
    await run({ repo, base, tip: headOf(repo) });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

describe("checkout", () => {
  it("detaches HEAD at the target commit and creates no branch", async () => {
    await withRepository(async ({ repo, base, tip }) => {
      const result = await checkout(repo, base);

      expect(result).toEqual({
        ok: true,
        outcome: "success",
        operation: "checkout",
        headBefore: tip,
        headAfter: base,
        conflictedPaths: [],
      });
      expect(headOf(repo)).toBe(base);
      expect(isDetached(repo)).toBe(true);
      expect(git(repo, "branch", "--show-current").trim()).toBe("");
      expect(branchNames(repo)).toEqual(["main"]);
    });
  });

  it("parks a dirty worktree, checks out, and puts the changes back", async () => {
    await withRepository(async ({ repo, base }) => {
      await writeFile(join(repo, "tracked.txt"), "base\nlocal\n");
      await writeFile(join(repo, "untracked.txt"), "new\n");

      const result = await checkout(repo, base);

      expect(result.ok).toBe(true);
      expect(headOf(repo)).toBe(base);
      expect(isDetached(repo)).toBe(true);
      expect(await readFile(join(repo, "tracked.txt"), "utf8")).toBe("base\nlocal\n");
      expect(existsSync(join(repo, "untracked.txt"))).toBe(true);
      // The automatic entry was popped; the stack carries nothing of ours.
      expect(stashMessages(repo)).toEqual([]);
    });
  });

  it("keeps the stash entry and reports partial when the restore conflicts", async () => {
    await withRepository(async ({ repo, base }) => {
      const shared = join(repo, "shared.txt");
      await writeFile(shared, "base\n");
      git(repo, "add", "shared.txt");
      git(repo, "commit", "-q", "-m", "shared base");
      git(repo, "branch", "other");
      await writeFile(shared, "main\n");
      git(repo, "commit", "-qam", "main side");
      git(repo, "switch", "-q", "other");
      await writeFile(shared, "other\n");
      git(repo, "commit", "-qam", "other side");
      const other = headOf(repo);
      git(repo, "switch", "-q", "main");
      await writeFile(shared, "local\n");

      const result = await checkout(repo, other);

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("partial");
      expect(result.headAfter).toBe(other);
      expect(result.conflictedPaths).toEqual(["shared.txt"]);
      expect(result.message ?? "").not.toBe("");
      // A conflicting pop keeps the entry; nothing is dropped behind the user's back.
      expect(stashMessages(repo).length).toBe(1);
      expect(headOf(repo)).toBe(other);
      expect(isDetached(repo)).toBe(true);
      expect(base).not.toBe(other);
    });
  });

  it("refuses a target that is not a commit and leaves the worktree alone", async () => {
    await withRepository(async ({ repo, tip }) => {
      const tree = git(repo, "rev-parse", "HEAD^{tree}").trim();
      await writeFile(join(repo, "tracked.txt"), "base\nlocal\n");
      await writeFile(join(repo, "untracked.txt"), "new\n");

      const notCommit = await checkout(repo, tree);
      expect(notCommit).toMatchObject({ ok: false, repository: "unchanged" });
      if (notCommit.ok) return;
      expect(notCommit.error.code).toBe("invalid-request");
      expect(notCommit.error.message).toContain("tree");

      const missing = await checkout(repo, "0".repeat(40));
      expect(missing).toMatchObject({ ok: false, repository: "unchanged" });
      if (missing.ok) return;
      expect(missing.error.message).toContain("commit not found");

      expect(headOf(repo)).toBe(tip);
      expect(await readFile(join(repo, "tracked.txt"), "utf8")).toBe("base\nlocal\n");
      expect(existsSync(join(repo, "untracked.txt"))).toBe(true);
      expect(stashMessages(repo)).toEqual([]);
    });
  });
});

describe("create-branch with checkout", () => {
  function createBranch(repo: string, hash: string, name: string): Promise<ActionResult> {
    const request: GitRunRequest = { sessionId: "s1", operation: "create-branch", hash, name, checkout: true };
    return runGitAction({ runner: localRunner, cwd: repo }, request);
  }

  it("creates the branch at the target commit and checks it out", async () => {
    await withRepository(async ({ repo, base }) => {
      const result = await createBranch(repo, base, "feat/from-base");

      expect(result).toEqual({
        ok: true,
        outcome: "success",
        operation: "create-branch",
        headBefore: expect.any(String),
        headAfter: base,
        conflictedPaths: [],
      });
      expect(git(repo, "branch", "--show-current").trim()).toBe("feat/from-base");
      expect(headOf(repo)).toBe(base);
      expect(isDetached(repo)).toBe(false);
      expect(branchNames(repo)).toContain("feat/from-base");
    });
  });

  it("restores a dirty worktree after checking out the new branch", async () => {
    await withRepository(async ({ repo, base }) => {
      await writeFile(join(repo, "tracked.txt"), "base\nlocal\n");
      await writeFile(join(repo, "untracked.txt"), "new\n");

      const result = await createBranch(repo, base, "feat/dirty");

      expect(result.ok).toBe(true);
      expect(git(repo, "branch", "--show-current").trim()).toBe("feat/dirty");
      expect(await readFile(join(repo, "tracked.txt"), "utf8")).toBe("base\nlocal\n");
      expect(existsSync(join(repo, "untracked.txt"))).toBe(true);
      expect(stashMessages(repo)).toEqual([]);
    });
  });

  it("refuses a name that already exists and leaves HEAD where it was", async () => {
    await withRepository(async ({ repo, base, tip }) => {
      git(repo, "branch", "taken", base);

      const result = await createBranch(repo, base, "taken");

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error).toEqual({ code: "invalid-request", message: "branch already exists: taken" });
      expect(git(repo, "branch", "--show-current").trim()).toBe("main");
      expect(headOf(repo)).toBe(tip);
      expect(isDetached(repo)).toBe(false);
      expect(branchNames(repo).filter(name => name === "taken")).toHaveLength(1);
      expect(stashMessages(repo)).toEqual([]);
    });
  });
});

describe("checkout rollback", () => {
  it("reports an unverified stash push as a repository that may have changed", async () => {
    const head = "a".repeat(40);
    const results: GitRunResult[] = [
      // status: dirty
      { argv: [], exitCode: 0, stdout: "? notes.txt\0", stderr: "", timedOut: false, cancelled: false, stdoutLossy: false },
      // stash list before
      { argv: [], exitCode: 0, stdout: "", stderr: "", timedOut: false, cancelled: false, stdoutLossy: false },
      // stash push timed out: it may already have parked the changes
      { argv: [], exitCode: null, stdout: "", stderr: "", timedOut: true, cancelled: false, stdoutLossy: false },
    ];
    let index = 0;
    const runner: GitRunner = {
      async run(args) {
        const next = results[index];
        index += 1;
        if (next === undefined) throw new Error(`unexpected command ${args.join(" ")}`);
        return next;
      },
    };

    const result = await checkoutCommit({ runner, cwd: "/repo", head }, { hash: "c".repeat(40) });

    expect(result).toEqual({
      ok: false,
      error: {
        code: "timeout",
        message: "the command exceeded its deadline; the auto-stash may already have parked the changes",
      },
      repository: "unknown",
    });
    expect(index).toBe(3);
  });

  it("pops the parked entry back when the switch is refused", async () => {
    const calls: string[][] = [];
    const head = "a".repeat(40);
    const auto = "b".repeat(40);
    const results: GitRunResult[] = [
      // status: dirty
      { argv: [], exitCode: 0, stdout: "? notes.txt\0", stderr: "", timedOut: false, cancelled: false, stdoutLossy: false },
      // stash list before
      { argv: [], exitCode: 0, stdout: "", stderr: "", timedOut: false, cancelled: false, stdoutLossy: false },
      // stash push
      { argv: [], exitCode: 0, stdout: "Saved working directory\n", stderr: "", timedOut: false, cancelled: false, stdoutLossy: false },
      // stash list after
      { argv: [], exitCode: 0, stdout: `${auto}\n`, stderr: "", timedOut: false, cancelled: false, stdoutLossy: false },
      // switch --detach refused
      { argv: [], exitCode: 1, stdout: "", stderr: "fatal: cannot switch\n", timedOut: false, cancelled: false, stdoutLossy: false },
      // head probe: HEAD did not move
      { argv: [], exitCode: 0, stdout: `${head}\n`, stderr: "", timedOut: false, cancelled: false, stdoutLossy: false },
      // rollback pop
      { argv: [], exitCode: 0, stdout: "", stderr: "", timedOut: false, cancelled: false, stdoutLossy: false },
    ];
    let index = 0;
    const runner: GitRunner = {
      async run(args) {
        calls.push([...args]);
        const next = results[index];
        index += 1;
        if (next === undefined) throw new Error(`unexpected command ${args.join(" ")}`);
        return next;
      },
    };

    const result = await checkoutCommit({ runner, cwd: "/repo", head }, { hash: "c".repeat(40) });

    expect(result).toEqual({
      ok: false,
      error: { code: "git-failed", message: "fatal: cannot switch; auto-stash restored" },
      repository: "unchanged",
    });
    expect(calls.map(argv => argv.slice(0, 2).join(" "))).toEqual([
      "status --porcelain=v2",
      "stash list",
      "stash push",
      "stash list",
      "switch --detach",
      "rev-parse --verify",
      "stash pop",
    ]);
  });
});

/* ------------------------------------------------------------------ */
/* The client half: what the menu offers and what the form builds      */
/* ------------------------------------------------------------------ */

const t = (key: string): string => key;
const HASH = "0123456789abcdef0123456789abcdef01234567";
const OLDER = "89abcdef0123456789abcdef0123456789abcdef";
const TARGET = { hash: HASH, subject: "feat: check it out" };

describe("the commit menu's checkout row", () => {
  it("offers checkout only when the host answered it implements the action", () => {
    expect(buildCommitMenu(TARGET, t, { canRun: true }).map(entry => entry.id)).toEqual([
      COMMIT_MENU_WRITE_ACTION.addTag,
      COMMIT_MENU_WRITE_ACTION.createBranch,
      COMMIT_MENU_ACTION.copyHash,
      COMMIT_MENU_ACTION.copySubject,
    ]);
    const entries = buildCommitMenu(TARGET, t, { canRun: true, canCheckout: true });
    expect(entries.map(entry => entry.id)).toEqual([
      COMMIT_MENU_WRITE_ACTION.addTag,
      COMMIT_MENU_WRITE_ACTION.createBranch,
      COMMIT_MENU_WRITE_ACTION.checkout,
      COMMIT_MENU_ACTION.copyHash,
      COMMIT_MENU_ACTION.copySubject,
    ]);
    expect(entries.filter(entry => entry.group === "checkout").map(entry => entry.id)).toEqual([
      COMMIT_MENU_WRITE_ACTION.checkout,
    ]);
  });

  it("maps the checkout row onto the checkout action", () => {
    expect(commitMenuActionKind(COMMIT_MENU_WRITE_ACTION.checkout)).toBe("checkout");
  });
});

describe("the checkout form", () => {
  it("builds a checkout request that names only the commit", () => {
    expect(validateCommitAction(createCommitAction("checkout", TARGET), "s1")).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "checkout", hash: HASH },
    });
  });

  it("carries the also-checkout flag on a branch request", () => {
    const state = editCommitAction({ ...createCommitAction("create-branch", TARGET), name: "feat/one" }, { checkout: true });
    expect(validateCommitAction(state, "s1")).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "create-branch", hash: HASH, name: "feat/one", checkout: true },
    });
  });

  it("refuses a second submit while one is in flight", () => {
    const first = beginCommitAction(createCommitAction("checkout", TARGET), "s1");
    expect(first.request).toBeDefined();
    expect(beginCommitAction(first.state, "s1").request).toBeUndefined();
  });

  it("reads the unmerged paths of a partial result, and nothing else", () => {
    const partial: ActionResult = {
      ok: true,
      outcome: "partial",
      operation: "checkout",
      headBefore: HASH,
      headAfter: OLDER,
      conflictedPaths: ["shared.txt", "notes.txt"],
      message: "CONFLICT (content): Merge conflict in shared.txt",
    };
    expect(commitActionConflict(partial)).toBe("shared.txt, notes.txt");
    expect(commitActionConflict({ ...partial, conflictedPaths: [], message: "the stash entry is kept" })).toBe(
      "the stash entry is kept",
    );
    expect(commitActionConflict({ ...partial, outcome: "success" })).toBeUndefined();
    expect(
      commitActionConflict({ ok: false, error: { code: "git-failed", message: "no" }, repository: "unchanged" }),
    ).toBeUndefined();
  });
});


/* ------------------------------------------------------------------ */
/* The view wiring: menu row, request, reload, selection               */
/* ------------------------------------------------------------------ */

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function commit(hash: string, subject: string): GitCommitNode {
  return { hash, parents: [], author: "Alice", time: 1_700_000_000, subject, refs: [] };
}

function snapshot(): GitSnapshot {
  const commits = [commit(HASH, "newest"), commit(OLDER, "older commit")];
  return {
    root: "/repo",
    isRepository: true,
    head: { hash: HASH, branch: "main", detached: false, ahead: 0, behind: 0 },
    branches: [],
    changes: [],
    stats: [],
    status: "",
    commits,
    lanes: [],
    remotes: [],
    counts: { commits: commits.length, branches: 0, changes: 0 },
  };
}

interface Harness {
  readonly face: GitRemoteFace;
  readonly snapshotCalls: () => number;
  readonly runCalls: () => readonly GitRunRequest[];
}

function harness(): Harness {
  const runs: GitRunRequest[] = [];
  let snapshots = 0;
  const face: Record<string, unknown> = {
    snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => {
      snapshots += 1;
      return { ok: true, value: { ok: true, snapshot: snapshot() } };
    }),
    query: vi.fn(
      async (): Promise<RemoteResult<GitQueryResult>> => ({
        ok: true,
        value: { ok: true, page: { commits: [], lanes: [], hasMore: false } },
      }),
    ),
    commit: vi.fn(async () => ({
      ok: true as const,
      value: { ok: false as const, error: { code: "not-implemented", message: "not-implemented" } },
    })),
    branches: vi.fn(),
    switchBranch: vi.fn(),
    show: vi.fn(),
    // A host that implements checkout refuses the probe's impossible object id
    // and accepts a real commit; the refusal code is what the menu reads.
    run: vi.fn(async (request: GitRunRequest): Promise<RemoteResult<ActionResult>> => {
      runs.push(request);
      // This harness never builds a tag checkout; the branch narrows the union
      // so the hash checks below speak about the operations that carry one.
      if (request.operation === "checkout-tag") {
        return {
          ok: true,
          value: { ok: false, error: { code: "not-implemented", message: "checkout-tag" }, repository: "unchanged" },
        };
      }
      if (!isFullCommitHash(request.hash) || request.hash === "0".repeat(40)) {
        return { ok: true, value: { ok: false, error: { code: "invalid-request", message: "commit not found" }, repository: "unchanged" } };
      }
      return {
        ok: true,
        value: {
          ok: true,
          outcome: "success",
          operation: request.operation,
          headBefore: HASH,
          headAfter: request.hash,
          conflictedPaths: [],
        },
      };
    }),
  };
  return { face: face as unknown as GitRemoteFace, snapshotCalls: () => snapshots, runCalls: () => runs };
}

function isFullCommitHash(value: string): boolean {
  return /^[0-9a-f]{40}$/u.test(value);
}

describe("checkout from the commit menu", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    setBranchKitForTest(null);
  });

  async function flush(times = 8): Promise<void> {
    for (let index = 0; index < times; index += 1) await Promise.resolve();
  }

  function rows(): HTMLElement[] {
    return Array.from(host.querySelectorAll<HTMLElement>('[data-testid="git-history-row"]'));
  }

  it("sends the checkout, reloads the panel, and leaves the target commit selected", async () => {
    const probe = harness();
    const View = createGitExplorerView({
      workbench: { version: 1, currentSessionId: () => "s1" },
      version: 1,
      t,
      remote: () => probe.face,
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
      await flush();
    });
    const before = probe.snapshotCalls();

    const target = rows()[1];
    if (target === undefined) throw new Error("the older row is missing");
    await act(async () => {
      target.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 40, clientY: 30, button: 2 }));
      await flush();
    });
    const row = host.querySelector<HTMLElement>('[data-testid="gx-commit-menu-item"][data-action="commit.action.checkout"]');
    if (row === null) throw new Error("the checkout row is missing");
    await act(async () => {
      row.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    // Checkout names nothing new, so the form has no name field at all.
    expect(host.querySelector('[data-testid="gx-commit-action-name"]')).toBeNull();
    const submit = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (submit === null) throw new Error("the submit button is missing");
    await act(async () => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    expect(probe.runCalls().filter(call => call.hash === OLDER)).toEqual([
      { sessionId: "s1", operation: "checkout", hash: OLDER },
    ]);
    expect(host.querySelector('[data-testid="gx-commit-action"]')).toBeNull();
    expect(probe.snapshotCalls()).toBeGreaterThan(before);
    const selected = rows().find(node => node.dataset.selected === "true");
    expect(selected?.textContent).toContain("older commit");
  });
});
