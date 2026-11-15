// @vitest-environment jsdom
/**
 * Reset current branch to this commit: the three modes and their boundaries.
 *
 * The host cases run against a real repository, because the difference between
 * the modes *is* the repository: soft keeps the index, mixed rebuilds it from
 * the target tree, hard replaces the index and the worktree. A reply table could
 * make all three look alike. The untracked-file case is here because git really
 * does delete an untracked file that sits in the way of a tracked path in the
 * target tree, and that is the one surprise the README has to spell out.
 *
 * The client block pins the two halves of the confirmation: the form starts on
 * soft, and a hard reset cannot even be sent until the current branch name is
 * typed in. The host re-checks the same name, so a crafted request cannot skip
 * the typing.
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
import {
  beginCommitAction,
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

async function commitFile(repo: string, name: string, content: string, message: string): Promise<void> {
  await writeFile(join(repo, name), content);
  git(repo, "add", "--", name);
  git(repo, "commit", "-q", "-m", message);
}

async function withRepository<Fixture>(
  build: (repo: string) => Promise<Fixture>,
  run: (repo: string, fixture: Fixture) => Promise<void>,
): Promise<void> {
  const root = await mkdtemp(join(tmpdir(), "dsh-reset-"));
  try {
    git(root, "init", "-q", "-b", "main", "repo");
    const repo = join(root, "repo");
    // An identity of its own: the user's global one must not shape a fixture.
    git(repo, "config", "user.name", "Reset Test");
    git(repo, "config", "user.email", "reset@example.com");
    const fixture = await build(repo);
    await run(repo, fixture);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

interface DirtyFixture {
  /** The commit the reset moves back to. */
  readonly first: string;
  /** The commit HEAD starts on, one file ahead of `first`. */
  readonly second: string;
}

/**
 * Two commits, then one staged edit and one unstaged edit.
 *
 * `b.txt` exists only in the second commit, so a reset that moves HEAD back to
 * the first commit must decide what happens to it: soft keeps it staged, mixed
 * turns it into an untracked file, hard deletes it.
 */
async function buildDirty(repo: string): Promise<DirtyFixture> {
  await commitFile(repo, "a.txt", "one\n", "one");
  const first = headOf(repo);
  await commitFile(repo, "b.txt", "two\n", "two");
  const second = headOf(repo);
  await writeFile(join(repo, "b.txt"), "staged edit\n");
  git(repo, "add", "--", "b.txt");
  await writeFile(join(repo, "a.txt"), "worktree edit\n");
  return { first, second };
}

type ResetMode = "soft" | "mixed" | "hard";

interface ResetRequest {
  readonly operation: "reset";
  readonly hash: string;
  readonly mode: ResetMode;
  readonly expectedHead?: string;
  readonly expectedBranch?: string;
}

function reset(repo: string, request: ResetRequest): Promise<GitRunResult> {
  return runGitAction({ runner: localRunner, cwd: repo }, { sessionId: "s1", ...request });
}

describe("reset --soft", () => {
  it("moves HEAD and leaves the index and the worktree exactly as they were", async () => {
    await withRepository(buildDirty, async (repo, fixture) => {
      const result = await reset(repo, { operation: "reset", mode: "soft", hash: fixture.first });

      expect(result).toMatchObject({
        ok: true,
        outcome: "success",
        operation: "reset",
        headBefore: fixture.second,
        headAfter: fixture.first,
        conflictedPaths: [],
      });
      expect(headOf(repo)).toBe(fixture.first);
      // The staged edit is now measured against the older HEAD, so it is the
      // whole difference: the promise of --soft is "nothing in the index moved".
      expect(git(repo, "diff", "--cached", "--name-only").trim()).toBe("b.txt");
      expect(await readFile(join(repo, "b.txt"), "utf8")).toBe("staged edit\n");
      expect(await readFile(join(repo, "a.txt"), "utf8")).toBe("worktree edit\n");
      expect(git(repo, "symbolic-ref", "--short", "HEAD").trim()).toBe("main");
    });
  });
});

describe("reset --mixed", () => {
  it("moves HEAD, clears the index and keeps the worktree edits", async () => {
    await withRepository(buildDirty, async (repo, fixture) => {
      const result = await reset(repo, { operation: "reset", mode: "mixed", hash: fixture.first });

      expect(result).toMatchObject({ ok: true, outcome: "success", headBefore: fixture.second, headAfter: fixture.first });
      expect(headOf(repo)).toBe(fixture.first);
      expect(git(repo, "diff", "--cached", "--name-only").trim()).toBe("");
      // The file from the dropped commit survives as an untracked path; the
      // tracked edit is now unstaged.
      expect(await readFile(join(repo, "b.txt"), "utf8")).toBe("staged edit\n");
      expect(await readFile(join(repo, "a.txt"), "utf8")).toBe("worktree edit\n");
      const status = git(repo, "status", "--porcelain");
      expect(status).toContain(" M a.txt");
      expect(status).toContain("?? b.txt");
    });
  });
});

describe("reset --hard", () => {
  it("makes the index and the worktree equal to the target tree", async () => {
    await withRepository(buildDirty, async (repo, fixture) => {
      const result = await reset(repo, {
        operation: "reset",
        mode: "hard",
        hash: fixture.first,
        expectedBranch: "main",
      });

      expect(result).toMatchObject({ ok: true, outcome: "success", headBefore: fixture.second, headAfter: fixture.first });
      expect(headOf(repo)).toBe(fixture.first);
      expect(git(repo, "status", "--porcelain")).toBe("");
      expect(await readFile(join(repo, "a.txt"), "utf8")).toBe("one\n");
      expect(existsSync(join(repo, "b.txt"))).toBe(false);
      // The endpoint never parks the work it is about to discard.
      expect(git(repo, "stash", "list").trim()).toBe("");
    });
  });

  it("overwrites an untracked file that the target tree tracks", async () => {
    await withRepository(
      async repo => {
        await commitFile(repo, "notes.txt", "tracked\n", "track notes");
        const target = headOf(repo);
        git(repo, "rm", "-q", "notes.txt");
        git(repo, "commit", "-q", "-m", "drop notes");
        await writeFile(join(repo, "notes.txt"), "scratch\n");
        return target;
      },
      async (repo, target) => {
        expect(git(repo, "status", "--porcelain").trim()).toBe("?? notes.txt");

        const result = await reset(repo, { operation: "reset", mode: "hard", hash: target, expectedBranch: "main" });

        expect(result.ok).toBe(true);
        expect(headOf(repo)).toBe(target);
        expect(await readFile(join(repo, "notes.txt"), "utf8")).toBe("tracked\n");
        expect(git(repo, "status", "--porcelain")).toBe("");
      },
    );
  });

  it("leaves an untracked file that the target tree does not track alone", async () => {
    await withRepository(buildDirty, async (repo, fixture) => {
      await writeFile(join(repo, "keep.txt"), "keep me\n");

      const result = await reset(repo, {
        operation: "reset",
        mode: "hard",
        hash: fixture.first,
        expectedBranch: "main",
      });

      expect(result.ok).toBe(true);
      // No `git clean` behind the reader's back: only paths the target tree
      // owns are replaced.
      expect(await readFile(join(repo, "keep.txt"), "utf8")).toBe("keep me\n");
      expect(git(repo, "status", "--porcelain").trim()).toBe("?? keep.txt");
    });
  });

  it("refuses to run without the current branch name typed in", async () => {
    await withRepository(buildDirty, async (repo, fixture) => {
      const result = await reset(repo, { operation: "reset", mode: "hard", hash: fixture.first });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(fixture.second);
      expect(await readFile(join(repo, "b.txt"), "utf8")).toBe("staged edit\n");
    });
  });

  it("refuses when the typed branch name is not the current one", async () => {
    await withRepository(buildDirty, async (repo, fixture) => {
      git(repo, "branch", "topic");

      const result = await reset(repo, {
        operation: "reset",
        mode: "hard",
        hash: fixture.first,
        expectedBranch: "topic",
      });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(fixture.second);
      expect(await readFile(join(repo, "a.txt"), "utf8")).toBe("worktree edit\n");
    });
  });
});

describe("reset preconditions", () => {
  it("refuses all three modes on a detached HEAD and moves nothing", async () => {
    await withRepository(buildDirty, async (repo, fixture) => {
      git(repo, "switch", "-q", "--detach", fixture.second);

      for (const mode of ["soft", "mixed", "hard"] as const) {
        const result = await reset(repo, {
          operation: "reset",
          mode,
          hash: fixture.first,
          ...(mode === "hard" ? { expectedBranch: "main" } : {}),
        });

        expect(result).toMatchObject({ ok: false, repository: "unchanged" });
        if (!result.ok) expect(result.error.code).toBe("invalid-request");
        expect(headOf(repo)).toBe(fixture.second);
      }
      expect(git(repo, "rev-parse", "--abbrev-ref", "HEAD").trim()).toBe("HEAD");
      expect(await readFile(join(repo, "a.txt"), "utf8")).toBe("worktree edit\n");
    });
  });

  it("refuses a stale expectedHead and leaves HEAD and the index alone", async () => {
    await withRepository(buildDirty, async (repo, fixture) => {
      const result = await reset(repo, {
        operation: "reset",
        mode: "soft",
        hash: fixture.first,
        expectedHead: fixture.first,
      });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(fixture.second);
      expect(git(repo, "diff", "--cached", "--name-only").trim()).toBe("b.txt");
    });
  });

  it("refuses an object that is not a commit", async () => {
    await withRepository(buildDirty, async (repo, fixture) => {
      const blob = execFileSync("git", ["hash-object", "-w", "--stdin"], {
        cwd: repo,
        input: "not a commit\n",
        encoding: "utf8",
      }).trim();
      expect(blob).toMatch(/^[0-9a-f]{40}(?:[0-9a-f]{24})?$/u);

      const result = await reset(repo, { operation: "reset", mode: "soft", hash: blob });

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (!result.ok) expect(result.error.code).toBe("invalid-request");
      expect(headOf(repo)).toBe(fixture.second);
    });
  });
});

/* ------------------------------------------------------------------ */
/* The client half: menu row, form defaults, hard confirmation         */
/* ------------------------------------------------------------------ */

const t = (key: string): string => key;
const HASH = "0123456789abcdef0123456789abcdef01234567";
const OLDER = "89abcdef0123456789abcdef0123456789abcdef";
const TARGET = { hash: OLDER, subject: "feat: reset me" };

describe("the commit menu's reset row", () => {
  it("offers reset only when the host implements it", () => {
    expect(buildCommitMenu(TARGET, t, { canRun: true, canIntegrate: true }).map(entry => entry.id)).not.toContain(
      COMMIT_MENU_WRITE_ACTION.reset,
    );
    const entries = buildCommitMenu(TARGET, t, { canRun: true, canReset: true });
    expect(entries.map(entry => entry.id)).toEqual([
      COMMIT_MENU_ACTION.copyHash,
      COMMIT_MENU_ACTION.copySubject,
      COMMIT_MENU_WRITE_ACTION.addTag,
      COMMIT_MENU_WRITE_ACTION.createBranch,
      COMMIT_MENU_WRITE_ACTION.reset,
    ]);
    expect(entries.filter(entry => entry.group === "reset").map(entry => entry.id)).toEqual([
      COMMIT_MENU_WRITE_ACTION.reset,
    ]);
  });

  it("maps the reset row onto its action kind", () => {
    expect(commitMenuActionKind(COMMIT_MENU_WRITE_ACTION.reset)).toBe("reset");
  });
});

describe("the reset form", () => {
  it("starts on soft and states what each mode does to HEAD, index and worktree", () => {
    const state = createCommitAction("reset", TARGET);
    expect(state.resetMode).toBe("soft");
    expect(validateCommitAction(state, "s1")).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "reset", hash: OLDER, mode: "soft" },
    });

    for (const mode of ["soft", "mixed", "hard"] as const) {
      expect(ZH[`commit.action.reset.${mode}Hint`] ?? "").not.toBe("");
      expect(EN[`commit.action.reset.${mode}Hint`] ?? "").not.toBe("");
    }
    expect(ZH["commit.action.reset.softHint"]).toContain("索引");
    expect(ZH["commit.action.reset.mixedHint"]).toContain("工作区");
    expect(ZH["commit.action.reset.hardHint"]).toContain("工作区");
  });

  it("builds mixed and hard requests with the HEAD and the branch they were opened on", () => {
    const mixed = editCommitAction(createCommitAction("reset", TARGET), { resetMode: "mixed" });
    expect(validateCommitAction(mixed, "s1", HASH)).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "reset", hash: OLDER, mode: "mixed", expectedHead: HASH },
    });

    const hard = editCommitAction(createCommitAction("reset", TARGET), { resetMode: "hard", name: "main" });
    expect(validateCommitAction(hard, "s1", HASH, "main")).toEqual({
      ok: true,
      request: {
        sessionId: "s1",
        operation: "reset",
        hash: OLDER,
        mode: "hard",
        expectedBranch: "main",
        expectedHead: HASH,
      },
    });
  });

  it("will not build a hard request until the current branch name is typed in", () => {
    const hard = editCommitAction(createCommitAction("reset", TARGET), { resetMode: "hard" });
    expect(validateCommitAction(hard, "s1", HASH, "main")).toEqual({ ok: false, issue: "branchConfirm" });

    const wrong = editCommitAction(hard, { name: "topic" });
    expect(validateCommitAction(wrong, "s1", HASH, "main")).toEqual({ ok: false, issue: "branchMismatch" });
    expect(beginCommitAction(wrong, "s1", HASH, "main")).toEqual({
      state: expect.objectContaining({ issue: "branchMismatch", phase: "editing" }),
    });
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
  readonly runCalls: () => readonly GitRunRequest[];
}

/** A host that implements reset and answers one successful reset. */
function harness(): Harness {
  const runs: GitRunRequest[] = [];
  const face: Record<string, unknown> = {
    snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => {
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
      // The capability probe names an object id that cannot exist; a business
      // refusal is the answer that proves this host implements the operation.
      if (request.hash === "0".repeat(40)) {
        return {
          ok: true,
          value: { ok: false, error: { code: "invalid-request", message: "commit not found" }, repository: "unchanged" },
        };
      }
      return {
        ok: true,
        value: {
          ok: true,
          outcome: "success",
          operation: request.operation,
          headBefore: HASH,
          headAfter: OLDER,
          conflictedPaths: [],
        },
      };
    }),
  };
  return { face: face as unknown as GitRemoteFace, runCalls: () => runs };
}

describe("resetting from the commit menu", () => {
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

  async function openReset(): Promise<void> {
    const row = rows()[1];
    if (row === undefined) throw new Error("row 1 missing");
    await act(async () => {
      row.dispatchEvent(
        new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 40, clientY: 30, button: 2 }),
      );
      await flush();
    });
    const entry = host.querySelector<HTMLElement>(
      `[data-testid="gx-commit-menu-item"][data-action="${COMMIT_MENU_WRITE_ACTION.reset}"]`,
    );
    if (entry === null) throw new Error("reset row is missing");
    await act(async () => {
      entry.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
  }

  function submitButton(): HTMLButtonElement {
    const button = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (button === null) throw new Error("the submit button is missing");
    return button;
  }

  async function typeName(value: string): Promise<void> {
    const input = host.querySelector<HTMLInputElement>('[data-testid="gx-commit-action-name"]');
    if (input === null) throw new Error("the name field is missing");
    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
    await act(async () => {
      setValue?.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await flush();
    });
  }

  it("opens on soft and keeps the hard submit disabled until the branch name matches", async () => {
    const probe = harness();
    await mount(probe.face);
    await openReset();

    const soft = host.querySelector<HTMLInputElement>('[data-testid="gx-commit-action-reset-soft"]');
    const hard = host.querySelector<HTMLInputElement>('[data-testid="gx-commit-action-reset-hard"]');
    if (soft === null || hard === null) throw new Error("mode radios are missing");
    expect(soft.checked).toBe(true);
    expect(hard.checked).toBe(false);
    expect(submitButton().disabled).toBe(false);

    await act(async () => {
      hard.click();
      await flush();
    });
    expect(submitButton().disabled).toBe(true);

    await typeName("topic");
    expect(submitButton().disabled).toBe(true);

    await typeName("main");
    expect(submitButton().disabled).toBe(false);

    await act(async () => {
      submitButton().dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    expect(probe.runCalls().filter(call => call.hash === OLDER)).toEqual([
      {
        sessionId: "s1",
        operation: "reset",
        hash: OLDER,
        mode: "hard",
        expectedBranch: "main",
        expectedHead: HASH,
      },
    ]);
    expect(host.querySelector('[data-testid="gx-commit-action"]')).toBeNull();
    const selected = rows().find(node => node.dataset.selected === "true");
    expect(selected?.textContent).toContain("older commit");
  });
});
