// @vitest-environment jsdom
/**
 * Merge and rebase: the two ways one commit joins the current branch.
 *
 * The host cases run against a real repository, because the states that matter
 * belong to git: a diverged merge really produces a second parent, `--no-ff`
 * only shows its effect on a history that could have fast-forwarded, "already
 * up to date" really exits 0, and a rebase conflict really leaves
 * `rebase-merge` behind with HEAD parked on the target. A reply table cannot
 * prove any of those.
 *
 * A rebase stops in a directory, not in a sentence: the tests read
 * `.git/rebase-merge` / `.git/rebase-apply` and `REBASE_HEAD` instead of
 * matching git's localized wording. The last block pins the client half: the
 * menu rows, the fast-forward default and the checked `--no-ff`, the
 * history-rewrite warning, and the request the form sends.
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
import type { GitRunner, GitRunResult as GitCommandResult } from "../src/host/git.ts";
import type {
  GitCommitNode,
  GitQueryResult,
  GitRunRequest,
  GitRunResult,
  GitSnapshot,
  GitSnapshotResult,
} from "../src/host/types.ts";
import { createCommitAction, editCommitAction, validateCommitAction } from "../src/client/commit-action.ts";
import {
  COMMIT_MENU_ACTION,
  COMMIT_MENU_WRITE_ACTION,
  buildCommitMenu,
  commitMenuActionKind,
} from "../src/client/commit-menu.ts";
import { EN, ZH } from "../src/client/copy.ts";
import { setBranchKitForTest } from "../src/client/platform.ts";
import { createGitExplorerView } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";

/** Local runner mirroring the host subprocess contract. */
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

function statusOf(repo: string): string {
  return git(repo, "status", "--porcelain");
}

function count(repo: string, range: string): number {
  return Number(git(repo, "rev-list", "--count", range).trim());
}

async function commitFile(repo: string, name: string, content: string, message: string): Promise<void> {
  await writeFile(join(repo, name), content);
  git(repo, "add", "--", name);
  git(repo, "commit", "-q", "-m", message);
}

async function withRepository<Fixture>(
  build: (repo: string) => Promise<Fixture>,
  run: (repo: string, fixture: Fixture) => Promise<void>,
): Promise<void> {
  const root = await mkdtemp(join(tmpdir(), "dsh-integrate-"));
  try {
    git(root, "init", "-q", "-b", "main", "repo");
    const repo = join(root, "repo");
    // An identity of its own: the user's global one must not shape a fixture.
    git(repo, "config", "user.name", "Integrate Test");
    git(repo, "config", "user.email", "integrate@example.com");
    const fixture = await build(repo);
    await run(repo, fixture);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

interface DivergedFixture {
  readonly base: string;
  readonly topic: string;
  readonly mainTip: string;
}

/** Two branches that each added a different file on top of one base. */
async function buildDiverged(repo: string): Promise<DivergedFixture> {
  await commitFile(repo, "base.txt", "base\n", "base");
  const base = headOf(repo);
  git(repo, "switch", "-q", "-c", "topic");
  await commitFile(repo, "topic.txt", "topic\n", "topic commit");
  const topic = headOf(repo);
  git(repo, "switch", "-q", "main");
  await commitFile(repo, "main.txt", "main\n", "main commit");
  return { base, topic, mainTip: headOf(repo) };
}

interface AheadFixture {
  readonly base: string;
  readonly topic: string;
}

/** A topic branch one commit ahead of main: the shape git would fast-forward. */
async function buildAhead(repo: string): Promise<AheadFixture> {
  await commitFile(repo, "f.txt", "base\n", "base");
  const base = headOf(repo);
  git(repo, "switch", "-q", "-c", "topic");
  await commitFile(repo, "topic.txt", "topic\n", "topic commit");
  const topic = headOf(repo);
  git(repo, "switch", "-q", "main");
  return { base, topic };
}

interface ConflictFixture {
  readonly topic: string;
  readonly mainTip: string;
}

/** Two branches that changed the same line of the same file. */
async function buildConflict(repo: string): Promise<ConflictFixture> {
  await commitFile(repo, "shared.txt", "base\n", "base");
  git(repo, "switch", "-q", "-c", "topic");
  await commitFile(repo, "shared.txt", "topic\n", "topic side");
  const topic = headOf(repo);
  git(repo, "switch", "-q", "main");
  await commitFile(repo, "shared.txt", "main\n", "main side");
  return { topic, mainTip: headOf(repo) };
}

type IntegrateRequest =
  | {
      readonly operation: "merge";
      readonly hash: string;
      readonly noFastForward: boolean;
      readonly expectedHead?: string;
    }
  | { readonly operation: "rebase"; readonly hash: string; readonly expectedHead?: string };

function integrate(repo: string, request: IntegrateRequest): Promise<GitRunResult> {
  return runGitAction({ runner: localRunner, cwd: repo }, { sessionId: "s1", ...request });
}

function hasMergeInProgress(repo: string): boolean {
  return existsSync(join(repo, ".git", "MERGE_HEAD"));
}

function hasRebaseInProgress(repo: string): boolean {
  return existsSync(join(repo, ".git", "rebase-merge")) || existsSync(join(repo, ".git", "rebase-apply"));
}

describe("merge", () => {
  it("creates a real merge commit for a diverged history", async () => {
    await withRepository(buildDiverged, async (repo, fixture) => {
      const result = await integrate(repo, {
        operation: "merge",
        hash: fixture.topic,
        noFastForward: true,
      });

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result).toMatchObject({
        ok: true,
        outcome: "success",
        operation: "merge",
        headBefore: fixture.mainTip,
        conflictedPaths: [],
      });
      expect(result.headAfter).toBe(headOf(repo));
      expect(headOf(repo)).not.toBe(fixture.mainTip);
      expect(git(repo, "rev-parse", "HEAD^1").trim()).toBe(fixture.mainTip);
      expect(git(repo, "rev-parse", "HEAD^2").trim()).toBe(fixture.topic);
      expect(count(repo, "HEAD")).toBe(4);
      expect(statusOf(repo)).toBe("");
      expect(hasMergeInProgress(repo)).toBe(false);
    });
  });

  it("turns a fast-forwardable merge into a merge commit when --no-ff is on", async () => {
    await withRepository(buildAhead, async (repo, fixture) => {
      git(repo, "switch", "-q", "main");

      const result = await integrate(repo, { operation: "merge", hash: fixture.topic, noFastForward: true });

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("success");
      expect(headOf(repo)).not.toBe(fixture.topic);
      expect(git(repo, "rev-parse", "HEAD^2").trim()).toBe(fixture.topic);
    });
  });

  it("fast-forwards when --no-ff is off, leaving no merge commit behind", async () => {
    await withRepository(buildAhead, async (repo, fixture) => {
      const result = await integrate(repo, { operation: "merge", hash: fixture.topic, noFastForward: false });

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("success");
      expect(headOf(repo)).toBe(fixture.topic);
      expect(() => git(repo, "rev-parse", "HEAD^2")).toThrow();
    });
  });

  it("reports noop when the target is already contained", async () => {
    await withRepository(buildDiverged, async (repo, fixture) => {
      const result = await integrate(repo, { operation: "merge", hash: fixture.base, noFastForward: true });

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("noop");
      expect(result.headBefore).toBe(fixture.mainTip);
      expect(result.headAfter).toBe(fixture.mainTip);
      expect(headOf(repo)).toBe(fixture.mainTip);
      expect(statusOf(repo)).toBe("");
      expect(hasMergeInProgress(repo)).toBe(false);
    });
  });

  it("keeps MERGE_HEAD and the unmerged paths on a conflict", async () => {
    await withRepository(buildConflict, async (repo, fixture) => {
      const result = await integrate(repo, { operation: "merge", hash: fixture.topic, noFastForward: true });

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("conflict");
      expect(result.conflictedPaths).toEqual(["shared.txt"]);
      expect(headOf(repo)).toBe(fixture.mainTip);
      // The conflict is the reader's to resolve: no abort, no continue.
      expect(hasMergeInProgress(repo)).toBe(true);
      expect(statusOf(repo)).toContain("UU shared.txt");
    });
  });

  it("refuses a detached HEAD and leaves the worktree alone", async () => {
    await withRepository(buildDiverged, async (repo, fixture) => {
      git(repo, "switch", "-q", "--detach", fixture.topic);
      const detached = headOf(repo);

      const result = await integrate(repo, { operation: "merge", hash: fixture.mainTip, noFastForward: true });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(detached);
      expect(hasMergeInProgress(repo)).toBe(false);
    });
  });

  it("refuses a dirty worktree without touching it", async () => {
    await withRepository(buildDiverged, async (repo, fixture) => {
      await writeFile(join(repo, "main.txt"), "local edit\n");

      const result = await integrate(repo, { operation: "merge", hash: fixture.topic, noFastForward: true });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(fixture.mainTip);
      expect(await readFile(join(repo, "main.txt"), "utf8")).toBe("local edit\n");
      expect(hasMergeInProgress(repo)).toBe(false);
    });
  });

  it("refuses a stale expectedHead before running git", async () => {
    await withRepository(buildDiverged, async (repo, fixture) => {
      const result = await integrate(repo, {
        operation: "merge",
        hash: fixture.topic,
        noFastForward: true,
        expectedHead: fixture.base,
      });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(fixture.mainTip);
      expect(hasMergeInProgress(repo)).toBe(false);
    });
  });
});

describe("rebase", () => {
  it("replays only this branch's commits on top of the target", async () => {
    await withRepository(buildDiverged, async (repo, fixture) => {
      git(repo, "switch", "-q", "topic");

      const result = await integrate(repo, { operation: "rebase", hash: fixture.mainTip });

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result).toMatchObject({
        ok: true,
        outcome: "success",
        operation: "rebase",
        headBefore: fixture.topic,
        conflictedPaths: [],
      });
      expect(headOf(repo)).not.toBe(fixture.topic);
      expect(result.headAfter).toBe(headOf(repo));
      expect(git(repo, "symbolic-ref", "--short", "HEAD").trim()).toBe("topic");
      // The target is now the baseline: only the topic commit sits above it.
      expect(git(repo, "log", "--oneline", `${fixture.mainTip}..HEAD`).trim().split("\n")).toEqual([
        expect.stringContaining("topic commit"),
      ]);
      expect(() => git(repo, "merge-base", "--is-ancestor", fixture.mainTip, "HEAD")).not.toThrow();
      expect(result.headAfter).not.toBe(fixture.mainTip);
      expect(statusOf(repo)).toBe("");
      expect(hasRebaseInProgress(repo)).toBe(false);
    });
  });

  it("reports noop when the branch is already based on the target", async () => {
    await withRepository(buildDiverged, async (repo, fixture) => {
      const result = await integrate(repo, { operation: "rebase", hash: fixture.mainTip });

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("noop");
      expect(result.headBefore).toBe(fixture.mainTip);
      expect(result.headAfter).toBe(fixture.mainTip);
      expect(headOf(repo)).toBe(fixture.mainTip);
      expect(hasRebaseInProgress(repo)).toBe(false);
    });
  });

  it("keeps the rebase in progress on a conflict", async () => {
    await withRepository(buildConflict, async (repo, fixture) => {
      git(repo, "switch", "-q", "topic");

      const result = await integrate(repo, { operation: "rebase", hash: fixture.mainTip });

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("conflict");
      expect(result.conflictedPaths).toEqual(["shared.txt"]);
      // Read the state from git's directory, never from a status sentence.
      expect(hasRebaseInProgress(repo)).toBe(true);
      // HEAD is parked on the target, not on a half-applied commit; the commit
      // git stopped on is named by REBASE_HEAD and is still unapplied.
      expect(headOf(repo)).toBe(fixture.mainTip);
      expect(git(repo, "rev-parse", "--verify", "REBASE_HEAD").trim()).toBe(fixture.topic);
      expect(git(repo, "log", "-1", "--format=%s").trim()).toBe("main side");
      expect(statusOf(repo)).toContain("UU shared.txt");
      // Nothing aborted behind the reader's back.
      expect(hasRebaseInProgress(repo)).toBe(true);
    });
  });

  it("never asks git for an interactive rebase", async () => {
    await withRepository(buildDiverged, async (repo, fixture) => {
      git(repo, "switch", "-q", "topic");
      const argv: string[] = [];
      const recording: GitRunner = {
        async run(args, options): Promise<GitCommandResult> {
          argv.push(args.join(" "));
          return localRunner.run(args, options);
        },
      };

      const result = await runGitAction(
        { runner: recording, cwd: repo },
        { sessionId: "s1", operation: "rebase", hash: fixture.mainTip },
      );

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("success");
      expect(argv).toContain(`rebase ${fixture.mainTip}`);
      for (const command of argv) {
        expect(command).not.toMatch(/(?:^|\s)(?:-i|--interactive)(?:\s|$)/u);
        expect(command).not.toContain("--edit-todo");
      }
    });
  });

  it("refuses a detached HEAD", async () => {
    await withRepository(buildDiverged, async (repo, fixture) => {
      git(repo, "switch", "-q", "--detach", fixture.topic);
      const detached = headOf(repo);

      const result = await integrate(repo, { operation: "rebase", hash: fixture.mainTip });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(detached);
      expect(hasRebaseInProgress(repo)).toBe(false);
    });
  });

  it("refuses a dirty worktree", async () => {
    await withRepository(buildDiverged, async (repo, fixture) => {
      git(repo, "switch", "-q", "topic");
      await writeFile(join(repo, "topic.txt"), "local edit\n");

      const result = await integrate(repo, { operation: "rebase", hash: fixture.mainTip });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(await readFile(join(repo, "topic.txt"), "utf8")).toBe("local edit\n");
      expect(hasRebaseInProgress(repo)).toBe(false);
    });
  });

  it("refuses while another sequence is unfinished", async () => {
    await withRepository(buildConflict, async (repo, fixture) => {
      expect(() => git(repo, "merge", "topic")).toThrow();
      expect(hasMergeInProgress(repo)).toBe(true);

      const result = await integrate(repo, { operation: "rebase", hash: fixture.topic });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(hasMergeInProgress(repo)).toBe(true);
      expect(headOf(repo)).toBe(fixture.mainTip);
    });
  });
});

/* ------------------------------------------------------------------ */
/* The client half: menu rows, form defaults, request shape            */
/* ------------------------------------------------------------------ */

const t = (key: string): string => key;
const HASH = "0123456789abcdef0123456789abcdef01234567";
const OLDER = "89abcdef0123456789abcdef0123456789abcdef";
const TARGET = { hash: OLDER, subject: "feat: merge me" };

describe("the commit menu's integration rows", () => {
  it("offers merge and rebase only when the host implements them", () => {
    expect(buildCommitMenu(TARGET, t, { canRun: true, canReplay: true }).map(entry => entry.id)).not.toContain(
      COMMIT_MENU_WRITE_ACTION.merge,
    );
    const entries = buildCommitMenu(TARGET, t, { canRun: true, canIntegrate: true });
    expect(entries.map(entry => entry.id)).toEqual([
      COMMIT_MENU_WRITE_ACTION.addTag,
      COMMIT_MENU_WRITE_ACTION.createBranch,
      COMMIT_MENU_WRITE_ACTION.merge,
      COMMIT_MENU_WRITE_ACTION.rebase,
      COMMIT_MENU_ACTION.copyHash,
      COMMIT_MENU_ACTION.copySubject,
    ]);
    expect(entries.filter(entry => entry.group === "integrate").map(entry => entry.id)).toEqual([
      COMMIT_MENU_WRITE_ACTION.merge,
      COMMIT_MENU_WRITE_ACTION.rebase,
    ]);
  });

  it("maps each integration row onto its action kind", () => {
    expect(commitMenuActionKind(COMMIT_MENU_WRITE_ACTION.merge)).toBe("merge");
    expect(commitMenuActionKind(COMMIT_MENU_WRITE_ACTION.rebase)).toBe("rebase");
  });
});

describe("the integration form", () => {
  it("defaults merge to fast-forward and builds both requests", () => {
    const merge = createCommitAction("merge", TARGET);
    expect(merge.noFastForward).toBe(false);
    expect(validateCommitAction(merge, "s1")).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "merge", hash: OLDER, noFastForward: false },
    });

    const mergeCommit = editCommitAction(merge, { noFastForward: true });
    expect(validateCommitAction(mergeCommit, "s1")).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "merge", hash: OLDER, noFastForward: true },
    });

    expect(validateCommitAction(createCommitAction("rebase", TARGET), "s1")).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "rebase", hash: OLDER },
    });
  });

  it("carries the HEAD the form was opened on as a precondition", () => {
    expect(validateCommitAction(createCommitAction("merge", TARGET), "s1", HASH)).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "merge", hash: OLDER, noFastForward: false, expectedHead: HASH },
    });
    expect(validateCommitAction(createCommitAction("rebase", TARGET), "s1", HASH)).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "rebase", hash: OLDER, expectedHead: HASH },
    });
  });

  it("warns that a rebase rewrites the current branch's history", () => {
    expect(ZH["commit.action.rebase.hint"] ?? "").toContain("改写当前分支历史");
    expect((EN["commit.action.rebase.hint"] ?? "").toLowerCase()).toContain("rewrite");
  });
});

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

/** A host that implements the integrations and answers the given business result. */
function harness(answer: (request: GitRunRequest) => GitRunResult): Harness {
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
    commit: vi.fn(),
    branches: vi.fn(),
    switchBranch: vi.fn(),
    show: vi.fn(),
    run: vi.fn(async (request: GitRunRequest): Promise<RemoteResult<GitRunResult>> => {
      runs.push(request);
      // The probe names an object id that cannot exist; a business refusal is
      // the answer that proves the operation is implemented.
      if (request.hash === "0".repeat(40)) {
        return {
          ok: true,
          value: { ok: false, error: { code: "invalid-request", message: "commit not found" }, repository: "unchanged" },
        };
      }
      return { ok: true, value: answer(request) };
    }),
  };
  return { face: face as unknown as GitRemoteFace, snapshotCalls: () => snapshots, runCalls: () => runs };
}

describe("integrating from the commit menu", () => {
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

  async function mount(face: GitRemoteFace): Promise<void> {
    const View = createGitExplorerView({
      workbench: { version: 1, currentSessionId: () => "s1" },
      version: 1,
      t,
      remote: () => face,
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
      await flush();
    });
  }

  function rows(): HTMLElement[] {
    return Array.from(host.querySelectorAll<HTMLElement>('[data-testid="git-history-row"]'));
  }

  async function openRow(action: string): Promise<void> {
    const row = rows()[1];
    if (row === undefined) throw new Error("row 1 missing");
    await act(async () => {
      row.dispatchEvent(
        new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 40, clientY: 30, button: 2 }),
      );
      await flush();
    });
    const entry = host.querySelector<HTMLElement>(`[data-testid="gx-commit-menu-item"][data-action="${action}"]`);
    if (entry === null) throw new Error(`${action} row is missing`);
    await act(async () => {
      entry.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
  }

  async function submit(): Promise<void> {
    const button = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (button === null) throw new Error("the submit button is missing");
    await act(async () => {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
  }

  it("sends a fast-forward merge by default, then selects the new head", async () => {
    const probe = harness(request => ({
      ok: true,
      outcome: "success",
      operation: request.operation,
      headBefore: HASH,
      headAfter: OLDER,
      conflictedPaths: [],
    }));
    await mount(probe.face);
    const before = probe.snapshotCalls();
    await openRow(COMMIT_MENU_WRITE_ACTION.merge);

    const form = host.querySelector('[data-testid="gx-commit-action"]');
    expect(form).not.toBeNull();
    expect(host.querySelector('[data-testid="gx-commit-action-name"]')).toBeNull();
    const checkbox = host.querySelector<HTMLInputElement>('[data-testid="gx-commit-action-no-ff"]');
    if (checkbox === null) throw new Error("the no-ff checkbox is missing");
    expect(checkbox.checked).toBe(false);

    await submit();

    expect(probe.runCalls().filter(call => call.hash === OLDER)).toEqual([
      { sessionId: "s1", operation: "merge", hash: OLDER, noFastForward: false, expectedHead: HASH },
    ]);
    expect(host.querySelector('[data-testid="gx-commit-action"]')).toBeNull();
    expect(probe.snapshotCalls()).toBeGreaterThan(before);
    const selected = rows().find(node => node.dataset.selected === "true");
    expect(selected?.textContent).toContain("older commit");
  });

  it("sends --no-ff once the checkbox is checked", async () => {
    const probe = harness(request => ({
      ok: true,
      outcome: "success",
      operation: request.operation,
      headBefore: HASH,
      headAfter: OLDER,
      conflictedPaths: [],
    }));
    await mount(probe.face);
    await openRow(COMMIT_MENU_WRITE_ACTION.merge);

    const checkbox = host.querySelector<HTMLInputElement>('[data-testid="gx-commit-action-no-ff"]');
    if (checkbox === null) throw new Error("the no-ff checkbox is missing");
    await act(async () => {
      checkbox.click();
      await flush();
    });
    expect(checkbox.checked).toBe(true);

    await submit();

    expect(probe.runCalls().filter(call => call.hash === OLDER)).toEqual([
      { sessionId: "s1", operation: "merge", hash: OLDER, noFastForward: true, expectedHead: HASH },
    ]);
  });

  it("keeps a rebasing form open with the rewrite warning and can send it", async () => {
    const probe = harness(request => ({
      ok: true,
      outcome: "noop",
      operation: request.operation,
      headBefore: HASH,
      headAfter: HASH,
      conflictedPaths: [],
      message: "Current branch main is up to date",
    }));
    await mount(probe.face);
    await openRow(COMMIT_MENU_WRITE_ACTION.rebase);

    const form = host.querySelector('[data-testid="gx-commit-action"]');
    expect(form?.textContent ?? "").toContain("commit.action.rebase.hint");
    expect(host.querySelector('[data-testid="gx-commit-action-no-ff"]')).toBeNull();

    await submit();

    expect(probe.runCalls().filter(call => call.hash === OLDER)).toEqual([
      { sessionId: "s1", operation: "rebase", hash: OLDER, expectedHead: HASH },
    ]);
    const notice = host.querySelector('[data-testid="gx-commit-action-notice"]');
    expect(notice?.textContent).toBe("commit.action.noop");
    expect(host.querySelector('[data-testid="gx-commit-action"]')).not.toBeNull();
  });
});
