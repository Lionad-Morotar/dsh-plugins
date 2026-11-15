// @vitest-environment jsdom
/**
 * Cherry-pick and revert: the two history replays.
 *
 * The host cases run against a real repository, because every rule that matters
 * belongs to git: a pick really advances HEAD, a merge really needs a mainline
 * parent, a conflict really leaves an unfinished sequence behind, and an empty
 * patch really stops in the "nothing to commit, skip it" state. A reply table
 * cannot prove any of those. The last block pins the client half: the menu rows,
 * the mainline selector a merge commit opens, and the outcome branches a
 * successful, conflicted or empty replay takes.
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
import type { GitRunner } from "../src/host/git.ts";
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
import { setBranchKitForTest } from "../src/client/platform.ts";
import { createGitExplorerView } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";

/**
 * Local runner mirroring the host subprocess contract, so the endpoint under
 * test is the real one rather than a fake that agrees with itself.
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

function statusOf(repo: string): string {
  return git(repo, "status", "--porcelain").trim();
}

async function commitFile(repo: string, name: string, content: string, message: string): Promise<void> {
  await writeFile(join(repo, name), content);
  if (name.includes("/")) git(repo, "add", name);
  git(repo, "add", "--", name);
  git(repo, "commit", "-q", "-m", message);
}

async function withRepository<Fixture>(
  build: (repo: string) => Promise<Fixture>,
  run: (repo: string, fixture: Fixture) => Promise<void>,
): Promise<void> {
  const root = await mkdtemp(join(tmpdir(), "dsh-history-"));
  try {
    git(root, "init", "-q", "-b", "main", "repo");
    const repo = join(root, "repo");
    // An identity of its own: the user's global one must not shape a fixture.
    git(repo, "config", "user.name", "History Test");
    git(repo, "config", "user.email", "history@example.com");
    const fixture = await build(repo);
    await run(repo, fixture);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

interface TopicFixture {
  readonly base: string;
  readonly topic: string;
  readonly mainTip: string;
}

/** A branch that added one file, and a main branch that added another. */
async function buildTopic(repo: string): Promise<TopicFixture> {
  await commitFile(repo, "f.txt", "base\n", "base");
  const base = headOf(repo);
  git(repo, "switch", "-q", "-c", "topic");
  await commitFile(repo, "topic.txt", "topic\n", "topic commit");
  const topic = headOf(repo);
  git(repo, "switch", "-q", "main");
  await commitFile(repo, "main.txt", "main\n", "main commit");
  return { base, topic, mainTip: headOf(repo) };
}

interface MergeFixture {
  readonly base: string;
  readonly merge: string;
  readonly mainTip: string;
  readonly featureTip: string;
}

/** A real merge commit whose two parents changed different files. */
async function buildMerge(repo: string): Promise<MergeFixture> {
  await commitFile(repo, "a.txt", "base-a\n", "base");
  await commitFile(repo, "b.txt", "base-b\n", "base b");
  const base = headOf(repo);
  git(repo, "switch", "-q", "-c", "feature");
  await commitFile(repo, "a.txt", "feature-a\n", "feature change");
  const featureTip = headOf(repo);
  git(repo, "switch", "-q", "main");
  await commitFile(repo, "b.txt", "main-b\n", "main change");
  const mainTip = headOf(repo);
  git(repo, "merge", "-q", "--no-ff", "feature", "-m", "merge feature");
  return { base, merge: headOf(repo), mainTip, featureTip };
}

interface ConflictFixture {
  readonly topic: string;
  readonly mainTip: string;
}

/** Two branches that changed the same line of the same file. */
async function buildConflict(repo: string, name = "shared.txt"): Promise<ConflictFixture> {
  await commitFile(repo, name, "base\n", "base");
  git(repo, "switch", "-q", "-c", "topic");
  await commitFile(repo, name, "topic\n", "topic side");
  const topic = headOf(repo);
  git(repo, "switch", "-q", "main");
  await commitFile(repo, name, "main\n", "main side");
  return { topic, mainTip: headOf(repo) };
}

function replay(
  repo: string,
  request: { readonly operation: "cherry-pick" | "revert"; readonly hash: string; readonly mainline?: number },
): Promise<GitRunResult> {
  return runGitAction({ runner: localRunner, cwd: repo }, { sessionId: "s1", ...request });
}

describe("cherry-pick", () => {
  it("puts a normal commit from another branch on top of the current one", async () => {
    await withRepository(buildTopic, async (repo, fixture) => {
      const result = await replay(repo, { operation: "cherry-pick", hash: fixture.topic });

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result).toMatchObject({
        ok: true,
        outcome: "success",
        operation: "cherry-pick",
        headBefore: fixture.mainTip,
        conflictedPaths: [],
      });
      expect(result.headAfter).toBe(headOf(repo));
      expect(headOf(repo)).not.toBe(fixture.mainTip);
      expect(git(repo, "rev-list", "--count", "HEAD").trim()).toBe("3");
      expect(await readFile(join(repo, "topic.txt"), "utf8")).toBe("topic\n");
      expect(statusOf(repo)).toBe("");
    });
  });

  it("refuses a merge commit without a mainline and leaves HEAD alone", async () => {
    await withRepository(buildMerge, async (repo, fixture) => {
      const result = await replay(repo, { operation: "cherry-pick", hash: fixture.merge });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(fixture.merge);
    });
  });

  it("refuses a mainline outside 1..parentCount", async () => {
    await withRepository(buildMerge, async (repo, fixture) => {
      for (const mainline of [0, 3]) {
        const result = await replay(repo, { operation: "cherry-pick", hash: fixture.merge, mainline });
        expect(result, `mainline ${String(mainline)}`).toMatchObject({ ok: false, repository: "unchanged" });
        if (!result.ok) expect(result.error.code).toBe("invalid-request");
        expect(headOf(repo)).toBe(fixture.merge);
      }
    });
  });

  it("applies a different parent for mainline 1 and mainline 2", async () => {
    await withRepository(buildMerge, async (repo, fixture) => {
      git(repo, "switch", "-q", "-c", "pick-first", fixture.base);
      const first = await replay(repo, { operation: "cherry-pick", hash: fixture.merge, mainline: 1 });
      expect(first.ok).toBe(true);
      expect(await readFile(join(repo, "a.txt"), "utf8")).toBe("feature-a\n");
      expect(await readFile(join(repo, "b.txt"), "utf8")).toBe("base-b\n");

      git(repo, "switch", "-q", "-c", "pick-second", fixture.base);
      const second = await replay(repo, { operation: "cherry-pick", hash: fixture.merge, mainline: 2 });
      expect(second.ok).toBe(true);
      expect(await readFile(join(repo, "a.txt"), "utf8")).toBe("base-a\n");
      expect(await readFile(join(repo, "b.txt"), "utf8")).toBe("main-b\n");

      expect(await readFile(join(repo, "a.txt"), "utf8")).not.toBe("feature-a\n");
    });
  });

  it("reports a conflict with the unmerged paths and keeps the sequence alive", async () => {
    await withRepository(buildConflict, async (repo, fixture) => {
      const result = await replay(repo, { operation: "cherry-pick", hash: fixture.topic });

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("conflict");
      expect(result.conflictedPaths).toEqual(["shared.txt"]);
      expect(result.headAfter).toBe(fixture.mainTip);
      expect(headOf(repo)).toBe(fixture.mainTip);
      // The conflict is the reader's to resolve: no continue, no abort.
      expect(statusOf(repo)).toContain("UU shared.txt");
      expect(existsSync(join(repo, ".git", "CHERRY_PICK_HEAD"))).toBe(true);
    });
  });

  it("keeps a conflicted path containing a space in one piece", async () => {
    await withRepository(
      repo => buildConflict(repo, "shared notes.txt"),
      async (repo, fixture) => {
        const result = await replay(repo, { operation: "cherry-pick", hash: fixture.topic });

        expect(result.ok).toBe(true);
        if (!result.ok) return;
        expect(result.outcome).toBe("conflict");
        expect(result.conflictedPaths).toEqual(["shared notes.txt"]);
      },
    );
  });

  it("skips a commit that is already contained and leaves no sequence behind", async () => {
    await withRepository(buildTopic, async (repo, fixture) => {
      const applied = await replay(repo, { operation: "cherry-pick", hash: fixture.topic });
      expect(applied.ok).toBe(true);
      const picked = headOf(repo);

      const result = await replay(repo, { operation: "cherry-pick", hash: fixture.topic });

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("empty");
      expect(result.message ?? "").not.toBe("");
      expect(result.headAfter).toBe(picked);
      expect(headOf(repo)).toBe(picked);
      expect(statusOf(repo)).toBe("");
      expect(existsSync(join(repo, ".git", "CHERRY_PICK_HEAD"))).toBe(false);
      expect(existsSync(join(repo, ".git", "sequencer"))).toBe(false);
    });
  });
});

describe("the write preconditions", () => {
  it("refuses a dirty worktree without touching it", async () => {
    await withRepository(buildTopic, async (repo, fixture) => {
      await writeFile(join(repo, "main.txt"), "local edit\n");

      const result = await replay(repo, { operation: "cherry-pick", hash: fixture.topic });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(fixture.mainTip);
      expect(await readFile(join(repo, "main.txt"), "utf8")).toBe("local edit\n");
      expect(statusOf(repo)).toContain("main.txt");
    });
  });

  it("refuses while a merge is unfinished", async () => {
    await withRepository(buildConflict, async (repo, fixture) => {
      // Leave a real merge sequence behind: MERGE_HEAD plus an unmerged path.
      expect(() => git(repo, "merge", "topic")).toThrow();

      const result = await replay(repo, { operation: "cherry-pick", hash: fixture.topic });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(fixture.mainTip);
      expect(existsSync(join(repo, ".git", "MERGE_HEAD"))).toBe(true);
    });
  });

  it("refuses a stale expectedHead before running git", async () => {
    await withRepository(buildTopic, async (repo, fixture) => {
      const result = await runGitAction(
        { runner: localRunner, cwd: repo },
        {
          sessionId: "s1",
          operation: "cherry-pick",
          hash: fixture.topic,
          expectedHead: fixture.base,
        },
      );

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(fixture.mainTip);
    });
  });
});

describe("revert", () => {
  it("brings a normal commit's file back to the parent version", async () => {
    await withRepository(
      async repo => {
        await commitFile(repo, "f.txt", "base\n", "base");
        await commitFile(repo, "f.txt", "changed\n", "change it");
        return { target: headOf(repo), parent: git(repo, "rev-parse", "HEAD~1").trim() };
      },
      async (repo, fixture) => {
        const result = await replay(repo, { operation: "revert", hash: fixture.target });

        expect(result.ok).toBe(true);
        if (!result.ok) return;
        expect(result.outcome).toBe("success");
        expect(result.operation).toBe("revert");
        expect(result.headBefore).toBe(fixture.target);
        expect(result.headAfter).toBe(headOf(repo));
        expect(headOf(repo)).not.toBe(fixture.target);
        expect(git(repo, "rev-parse", "HEAD~1").trim()).toBe(fixture.target);
        expect(await readFile(join(repo, "f.txt"), "utf8")).toBe("base\n");
        expect(statusOf(repo)).toBe("");
        expect(fixture.parent).not.toBe(fixture.target);
      },
    );
  });

  it("needs a mainline for a merge commit", async () => {
    await withRepository(buildMerge, async (repo, fixture) => {
      const refused = await replay(repo, { operation: "revert", hash: fixture.merge });
      expect(refused).toMatchObject({ ok: false, repository: "unchanged" });
      if (!refused.ok) expect(refused.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(fixture.merge);

      const result = await replay(repo, { operation: "revert", hash: fixture.merge, mainline: 1 });
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("success");
      // Reverting against the first parent undoes the merged-in side only.
      expect(await readFile(join(repo, "a.txt"), "utf8")).toBe("base-a\n");
      expect(await readFile(join(repo, "b.txt"), "utf8")).toBe("main-b\n");
    });
  });

  it("reports a conflict with the unmerged paths and keeps REVERT_HEAD", async () => {
    await withRepository(
      async repo => {
        await commitFile(repo, "shared.txt", "base\n", "base");
        await commitFile(repo, "shared.txt", "a\n", "a side");
        const target = headOf(repo);
        await commitFile(repo, "shared.txt", "b\n", "b side");
        return { target };
      },
      async (repo, fixture) => {
        const result = await replay(repo, { operation: "revert", hash: fixture.target });

        expect(result.ok).toBe(true);
        if (!result.ok) return;
        expect(result.outcome).toBe("conflict");
        expect(result.conflictedPaths).toEqual(["shared.txt"]);
        expect(statusOf(repo)).toContain("UU shared.txt");
        expect(existsSync(join(repo, ".git", "REVERT_HEAD"))).toBe(true);
      },
    );
  });
});

/* ------------------------------------------------------------------ */
/* The client half: menu rows, mainline selector, outcome branches     */
/* ------------------------------------------------------------------ */

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;
const HASH = "0123456789abcdef0123456789abcdef01234567";
const OLDER = "89abcdef0123456789abcdef0123456789abcdef";
const MERGE_TARGET = { hash: OLDER, subject: "merge feature", parents: ["p1", "p2"] };

describe("the commit menu's replay rows", () => {
  it("offers cherry-pick and revert only when the host implements them", () => {
    expect(buildCommitMenu(MERGE_TARGET, t, { canRun: true }).map(entry => entry.id)).not.toContain(
      COMMIT_MENU_WRITE_ACTION.cherryPick,
    );
    const entries = buildCommitMenu(MERGE_TARGET, t, { canRun: true, canReplay: true });
    expect(entries.map(entry => entry.id)).toEqual([
      COMMIT_MENU_WRITE_ACTION.addTag,
      COMMIT_MENU_WRITE_ACTION.createBranch,
      COMMIT_MENU_WRITE_ACTION.cherryPick,
      COMMIT_MENU_WRITE_ACTION.revert,
      COMMIT_MENU_ACTION.copyHash,
      COMMIT_MENU_ACTION.copySubject,
    ]);
    expect(entries.filter(entry => entry.group === "replay").map(entry => entry.id)).toEqual([
      COMMIT_MENU_WRITE_ACTION.cherryPick,
      COMMIT_MENU_WRITE_ACTION.revert,
    ]);
  });

  it("maps each replay row onto its action kind", () => {
    expect(commitMenuActionKind(COMMIT_MENU_WRITE_ACTION.cherryPick)).toBe("cherry-pick");
    expect(commitMenuActionKind(COMMIT_MENU_WRITE_ACTION.revert)).toBe("revert");
  });
});

describe("the replay form", () => {
  it("opens a merge commit with no mainline chosen", () => {
    // Choosing a parent is the reader's decision: a form that opened on 1
    // would let an untouched submit speak for them.
    expect(createCommitAction("cherry-pick", MERGE_TARGET)).toEqual({
      kind: "cherry-pick",
      target: MERGE_TARGET,
      name: "",
      tagKind: "lightweight",
      message: "",
      phase: "editing",
    });
  });

  it("refuses to build a merge replay before a mainline is chosen", () => {
    expect(validateCommitAction(createCommitAction("cherry-pick", MERGE_TARGET), "s1")).toEqual({
      ok: false,
      issue: "mainlineRequired",
    });
    expect(validateCommitAction(createCommitAction("revert", MERGE_TARGET), "s1")).toEqual({
      ok: false,
      issue: "mainlineRequired",
    });
  });

  it("builds the request with the chosen mainline, and without one for a normal commit", () => {
    const merged = editCommitAction(createCommitAction("cherry-pick", MERGE_TARGET), { mainline: 2 });
    expect(validateCommitAction(merged, "s1")).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "cherry-pick", hash: OLDER, mainline: 2 },
    });

    const normal = validateCommitAction(createCommitAction("revert", { hash: HASH, subject: "normal" }), "s1");
    expect(normal).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "revert", hash: HASH },
    });
  });
});

function commit(hash: string, subject: string, parents: readonly string[] = []): GitCommitNode {
  return { hash, parents, author: "Alice", time: 1_700_000_000, subject, refs: [] };
}

function snapshot(): GitSnapshot {
  const commits = [commit(HASH, "newest"), commit(OLDER, "merge commit", ["p1", "p2"])];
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
  readonly runCalls: () => readonly GitRunRequest[];
}

/** A host that implements the replays and answers the given business result. */
function harness(answer: (request: GitRunRequest) => GitRunResult): Harness {
  const runs: GitRunRequest[] = [];
  const face: Record<string, unknown> = {
    snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => ({
      ok: true,
      value: { ok: true, snapshot: snapshot() },
    })),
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
        return { ok: true, value: { ok: false, error: { code: "invalid-request", message: "commit not found" }, repository: "unchanged" } };
      }
      return { ok: true, value: answer(request) };
    }),
  };
  return { face: face as unknown as GitRemoteFace, runCalls: () => runs };
}

describe("replaying from the commit menu", () => {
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

  async function openMenu(index: number): Promise<void> {
    const row = rows()[index];
    if (row === undefined) throw new Error(`row ${String(index)} missing`);
    await act(async () => {
      row.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 40, clientY: 30, button: 2 }));
      await flush();
    });
  }

  it("shows the mainline selector for a merge commit and selects the new HEAD afterwards", async () => {
    const probe = harness(request => ({
      ok: true,
      outcome: "success",
      operation: request.operation,
      headBefore: OLDER,
      headAfter: HASH,
      conflictedPaths: [],
    }));
    await mount(probe.face);
    await openMenu(1);

    const row = host.querySelector<HTMLElement>('[data-testid="gx-commit-menu-item"][data-action="commit.action.cherryPick"]');
    if (row === null) throw new Error("the cherry-pick row is missing");
    await act(async () => {
      row.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    const select = host.querySelector<HTMLSelectElement>('[data-testid="gx-commit-action-mainline"]');
    if (select === null) throw new Error("the mainline selector is missing");
    expect(Array.from(select.options).map(option => option.value)).toEqual(["", "1", "2"]);
    expect(select.value).toBe("");

    const submit = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (submit === null) throw new Error("the submit button is missing");
    expect(submit.disabled).toBe(true);

    const setValue = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, "value")?.set;
    await act(async () => {
      setValue?.call(select, "2");
      select.dispatchEvent(new Event("change", { bubbles: true }));
      await flush();
    });
    expect(submit.disabled).toBe(false);
    await act(async () => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    expect(probe.runCalls().filter(call => call.hash === OLDER)).toEqual([
      { sessionId: "s1", operation: "cherry-pick", hash: OLDER, mainline: 2 },
    ]);
    expect(host.querySelector('[data-testid="gx-commit-action"]')).toBeNull();
    const selected = rows().find(node => node.dataset.selected === "true");
    expect(selected?.textContent).toContain("newest");
  });

  it("keeps a conflicted replay on screen with its unmerged paths", async () => {
    const probe = harness(() => ({
      ok: true,
      outcome: "conflict",
      operation: "cherry-pick",
      headBefore: HASH,
      headAfter: HASH,
      conflictedPaths: ["shared.txt"],
    }));
    await mount(probe.face);
    await openMenu(0);

    const row = host.querySelector<HTMLElement>('[data-testid="gx-commit-menu-item"][data-action="commit.action.cherryPick"]');
    if (row === null) throw new Error("the cherry-pick row is missing");
    await act(async () => {
      row.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
    const submit = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (submit === null) throw new Error("the submit button is missing");
    await act(async () => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    expect(host.querySelector('[data-testid="gx-commit-action"]')).not.toBeNull();
    const notice = host.querySelector('[data-testid="gx-commit-action-notice"]');
    expect(notice?.textContent ?? "").toContain("shared.txt");
  });

  it("reports an empty replay instead of pretending it committed", async () => {
    const probe = harness(() => ({
      ok: true,
      outcome: "empty",
      operation: "revert",
      headBefore: HASH,
      headAfter: HASH,
      conflictedPaths: [],
      message: "nothing to commit",
    }));
    await mount(probe.face);
    await openMenu(0);

    const row = host.querySelector<HTMLElement>('[data-testid="gx-commit-menu-item"][data-action="commit.action.revert"]');
    if (row === null) throw new Error("the revert row is missing");
    await act(async () => {
      row.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
    const submit = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (submit === null) throw new Error("the submit button is missing");
    await act(async () => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    const notice = host.querySelector('[data-testid="gx-commit-action-notice"]');
    expect(notice?.textContent).toBe("commit.action.empty");
  });
});
