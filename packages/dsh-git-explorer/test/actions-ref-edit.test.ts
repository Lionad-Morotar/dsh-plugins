/**
 * The three ref edits: delete a tag, rename a branch, delete a branch.
 *
 * The first half runs against a real repository and reads it back with `git`
 * instead of trusting the endpoint's own reply: what matters is whether the ref
 * is still there, which commit it points at, and that a refusal wrote nothing
 * at all. The deletion cases exist mostly for the `-d` half: a branch with
 * commits that no other ref holds must survive the command, and git's own
 * reason has to reach the reader instead of being folded into a generic
 * failure.
 *
 * The second half pins the form and the chip menu that open those requests,
 * including the reload and the selection a successful delete leaves behind.
 */
// @vitest-environment jsdom
import { execFileSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  beginCommitAction,
  createRefAction,
  validateCommitAction,
  type CommitActionRef,
} from "../src/client/commit-action.ts";
import { initBranchStore } from "../src/client/branch-store.ts";
import { REF_MENU_ACTION, buildRefMenu } from "../src/client/commit-menu.ts";
import { setBranchKitForTest } from "../src/client/platform.ts";
import { createGitExplorerView } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";
import { runGitAction } from "../src/host/actions/run.ts";
import type { GitRunner } from "../src/host/git.ts";
import type {
  GitCommitNode,
  GitRunRequest,
  GitRunResult,
  GitSnapshot,
  GitSnapshotResult,
} from "../src/host/types.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** Local runner mirroring the host subprocess contract, as the ref suite does. */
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

function branchTip(repo: string, name: string): string {
  return git(repo, "rev-parse", `refs/heads/${name}`).trim();
}

function commitFile(repo: string, name: string, message: string): void {
  git(repo, "add", name);
  git(repo, "commit", "-q", "-m", message);
}

async function withRepository(run: (repo: string) => Promise<void>): Promise<void> {
  const root = await mkdtemp(join(tmpdir(), "dsh-ref-edit-"));
  try {
    git(root, "init", "-q", "-b", "main", "repo");
    const repo = join(root, "repo");
    git(repo, "config", "user.name", "Ref Edit Test");
    git(repo, "config", "user.email", "ref-edit@example.com");
    await writeFile(join(repo, "file.txt"), "base\n");
    commitFile(repo, "file.txt", "init");
    await run(repo);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

function run(repo: string, request: GitRunRequest) {
  return runGitAction({ runner: localRunner, cwd: repo }, request);
}

describe("runGitAction delete-tag", () => {
  it("removes an existing tag and reports success", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      git(repo, "tag", "-a", "-m", "release", "v1.0.0");
      expect(tagNames(repo)).toEqual(["v1.0.0"]);

      const result = await run(repo, {
        sessionId: "s1",
        operation: "delete-tag",
        hash: target,
        name: "v1.0.0",
      });

      expect(result).toMatchObject({
        ok: true,
        operation: "delete-tag",
        outcome: "success",
        headBefore: target,
        headAfter: target,
        conflictedPaths: [],
      });
      expect(tagNames(repo)).toEqual([]);
    });
  });

  it("refuses a tag that does not exist and leaves the repository unchanged", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      const result = await run(repo, {
        sessionId: "s1",
        operation: "delete-tag",
        hash: target,
        name: "v9.9.9",
      });

      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error.message).toContain("v9.9.9");
      expect(tagNames(repo)).toEqual([]);
    });
  });

  it("refuses the request before any command when the name is not a shape it accepts", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      for (const name of ["", "--all", "refs/tags/x", "with space"]) {
        const result = await run(repo, {
          sessionId: "s1",
          operation: "delete-tag",
          hash: target,
          name,
        });
        expect(result, `tag name ${name}`).toMatchObject({ ok: false, error: { code: "invalid-request" } });
      }
    });
  });
});

describe("runGitAction rename-branch", () => {
  it("renames a branch and keeps it on the same commit", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      git(repo, "branch", "old-name");

      const result = await run(repo, {
        sessionId: "s1",
        operation: "rename-branch",
        hash: target,
        from: "old-name",
        name: "new-name",
      });

      expect(result).toMatchObject({ ok: true, operation: "rename-branch", outcome: "success" });
      expect(branchNames(repo).sort()).toEqual(["main", "new-name"]);
      expect(branchTip(repo, "new-name")).toBe(target);
    });
  });

  it("renames the branch that is checked out", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);

      const result = await run(repo, {
        sessionId: "s1",
        operation: "rename-branch",
        hash: target,
        from: "main",
        name: "trunk",
      });

      expect(result).toMatchObject({ ok: true, outcome: "success", headAfter: target });
      expect(branchNames(repo)).toEqual(["trunk"]);
      expect(git(repo, "symbolic-ref", "--short", "HEAD").trim()).toBe("trunk");
    });
  });

  it("refuses a name that already exists and moves neither branch", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      git(repo, "branch", "taken");

      const result = await run(repo, {
        sessionId: "s1",
        operation: "rename-branch",
        hash: target,
        from: "main",
        name: "taken",
      });

      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error.message).toContain("already exists");
      expect(branchNames(repo).sort()).toEqual(["main", "taken"]);
      expect(git(repo, "symbolic-ref", "--short", "HEAD").trim()).toBe("main");
    });
  });

  it("refuses an old name that is not a real branch", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      const result = await run(repo, {
        sessionId: "s1",
        operation: "rename-branch",
        hash: target,
        from: "ghost",
        name: "landing",
      });

      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error.message).toContain("ghost");
      expect(branchNames(repo)).toEqual(["main"]);
    });
  });

  it("refuses names git would read as an option, a path or a revision", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      for (const name of ["--foo", "with space", "refs/heads/x", "HEAD", "a..b"]) {
        const result = await run(repo, {
          sessionId: "s1",
          operation: "rename-branch",
          hash: target,
          from: "main",
          name,
        });
        expect(result, `new name ${name}`).toMatchObject({ ok: false, error: { code: "invalid-request" } });
      }
      expect(branchNames(repo)).toEqual(["main"]);
    });
  });
});

describe("runGitAction delete-branch", () => {
  it("refuses to delete the branch that is checked out", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      const result = await run(repo, {
        sessionId: "s1",
        operation: "delete-branch",
        hash: target,
        name: "main",
      });

      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error.message).toMatch(/checked out/iu);
      expect(branchNames(repo)).toEqual(["main"]);
      expect(git(repo, "symbolic-ref", "--short", "HEAD").trim()).toBe("main");
    });
  });

  it("keeps an unmerged branch and surfaces git's own reason", async () => {
    await withRepository(async repo => {
      git(repo, "checkout", "-q", "-b", "side");
      await writeFile(join(repo, "side.txt"), "side\n");
      commitFile(repo, "side.txt", "side work");
      git(repo, "checkout", "-q", "main");
      // The chip sat on the side branch's own tip, which is not main's.
      const target = branchTip(repo, "side");

      const result = await run(repo, {
        sessionId: "s1",
        operation: "delete-branch",
        hash: target,
        name: "side",
      });

      // `-d` refused, and that refusal is a git failure the reader can act on,
      // not an internal error: the original sentence is what tells them to
      // merge (or delete deliberately) first. Nothing moved, so the refusal must
      // not claim the repository is in an unknown state.
      expect(result).toMatchObject({ ok: false, error: { code: "git-failed" }, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error.message).toContain("not fully merged");
      expect(branchNames(repo).sort()).toEqual(["main", "side"]);
    });
  });

  it("deletes a merged branch", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      git(repo, "branch", "merged");

      const result = await run(repo, {
        sessionId: "s1",
        operation: "delete-branch",
        hash: target,
        name: "merged",
      });

      expect(result).toMatchObject({ ok: true, operation: "delete-branch", outcome: "success", headAfter: target });
      expect(branchNames(repo)).toEqual(["main"]);
    });
  });

  it("refuses a branch that does not exist", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      const result = await run(repo, {
        sessionId: "s1",
        operation: "delete-branch",
        hash: target,
        name: "ghost",
      });

      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
      expect(branchNames(repo)).toEqual(["main"]);
    });
  });
});

describe("ref target drift", () => {
  /**
   * A second commit makes "the ref moved, HEAD did not" expressible: the tag or
   * branch is force-moved onto it while the request still names the commit the
   * chip sat on.
   */
  async function commitAgain(repo: string): Promise<string> {
    await writeFile(join(repo, "later.txt"), "later\n");
    commitFile(repo, "later.txt", "later");
    return headOf(repo);
  }

  it("refuses to delete a tag that moved after the menu opened and leaves it in place", async () => {
    await withRepository(async repo => {
      const openedOn = headOf(repo);
      git(repo, "tag", "-a", "-m", "release", "v1.0.0");
      const movedTo = await commitAgain(repo);
      git(repo, "tag", "-f", "v1.0.0", movedTo);

      const result = await run(repo, {
        sessionId: "s1",
        operation: "delete-tag",
        hash: openedOn,
        name: "v1.0.0",
      });

      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error.message).toMatch(/moved/u);
      expect(result.error.message).toMatch(/refresh/u);
      expect(git(repo, "rev-parse", "refs/tags/v1.0.0^{commit}").trim()).toBe(movedTo);
      expect(tagNames(repo)).toEqual(["v1.0.0"]);
    });
  });

  it("refuses to rename a branch that moved after the menu opened and leaves both names alone", async () => {
    await withRepository(async repo => {
      const openedOn = headOf(repo);
      git(repo, "branch", "old-name", openedOn);
      const movedTo = await commitAgain(repo);
      git(repo, "branch", "-f", "old-name", movedTo);

      const result = await run(repo, {
        sessionId: "s1",
        operation: "rename-branch",
        hash: openedOn,
        from: "old-name",
        name: "new-name",
      });

      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error.message).toMatch(/moved/u);
      expect(result.error.message).toMatch(/refresh/u);
      expect(branchNames(repo).sort()).toEqual(["main", "old-name"]);
      expect(branchTip(repo, "old-name")).toBe(movedTo);
    });
  });

  it("refuses to delete a branch that moved after the menu opened and leaves it in place", async () => {
    await withRepository(async repo => {
      const openedOn = headOf(repo);
      git(repo, "branch", "side", openedOn);
      const movedTo = await commitAgain(repo);
      git(repo, "branch", "-f", "side", movedTo);

      const result = await run(repo, {
        sessionId: "s1",
        operation: "delete-branch",
        hash: openedOn,
        name: "side",
      });

      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error.message).toMatch(/moved/u);
      expect(result.error.message).toMatch(/refresh/u);
      expect(branchNames(repo).sort()).toEqual(["main", "side"]);
      expect(branchTip(repo, "side")).toBe(movedTo);
    });
  });

  it("refuses a ref that disappeared after the menu opened", async () => {
    await withRepository(async repo => {
      const openedOn = headOf(repo);
      git(repo, "tag", "gone");
      git(repo, "tag", "-d", "gone");

      const result = await run(repo, {
        sessionId: "s1",
        operation: "delete-tag",
        hash: openedOn,
        name: "gone",
      });

      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
    });
  });
});

describe("the ref edits share the action preconditions", () => {
  it("refuses a stale expectedHead for all three operations", async () => {
    await withRepository(async repo => {
      const target = headOf(repo);
      git(repo, "tag", "keep");
      git(repo, "branch", "keep-branch");
      const requests: readonly GitRunRequest[] = [
        { sessionId: "s1", operation: "delete-tag", hash: target, name: "keep", expectedHead: "0".repeat(40) },
        {
          sessionId: "s1",
          operation: "rename-branch",
          hash: target,
          from: "keep-branch",
          name: "other",
          expectedHead: "0".repeat(40),
        },
        { sessionId: "s1", operation: "delete-branch", hash: target, name: "keep-branch", expectedHead: "0".repeat(40) },
      ];

      for (const request of requests) {
        const result = await run(repo, request);
        expect(result, request.operation).toMatchObject({
          ok: false,
          error: { code: "invalid-request" },
          repository: "unchanged",
        });
      }
      expect(tagNames(repo)).toEqual(["keep"]);
      expect(branchNames(repo).sort()).toEqual(["keep-branch", "main"]);
    });
  });

  it("rejects a hash that is not a commit before touching any ref", async () => {
    await withRepository(async repo => {
      git(repo, "tag", "keep");
      const blob = git(repo, "rev-parse", "HEAD:file.txt").trim();
      const result = await run(repo, {
        sessionId: "s1",
        operation: "delete-tag",
        hash: blob,
        name: "keep",
      });

      expect(result).toMatchObject({ ok: false, error: { code: "invalid-request" } });
      expect(tagNames(repo)).toEqual(["keep"]);
    });
  });
});

/* The form's half: what it sends, and what it refuses to send. */

const HASH = "0123456789abcdef0123456789abcdef01234567";
const TARGET = { hash: HASH, subject: "feat: ref edits" };
const TAG: CommitActionRef = { kind: "tag", name: "v1.0.0" };
const BRANCH: CommitActionRef = { kind: "branch", name: "feat/login" };

describe("the ref edit form", () => {
  it("sends the tag name it was opened on", () => {
    const state = createRefAction("delete-tag", TAG, TARGET);
    expect(validateCommitAction(state, "s1", HASH)).toEqual({
      ok: true,
      request: { sessionId: "s1", operation: "delete-tag", hash: HASH, name: "v1.0.0", expectedHead: HASH },
    });
  });

  it("sends the old name and the typed new one for a rename", () => {
    const state = createRefAction("rename-branch", BRANCH, TARGET);
    expect(beginCommitAction({ ...state, name: "feat/signup" }, "s1").request).toEqual({
      sessionId: "s1",
      operation: "rename-branch",
      hash: HASH,
      from: "feat/login",
      name: "feat/signup",
    });
  });

  it("refuses a rename with no name instead of sending one", () => {
    const state = createRefAction("rename-branch", BRANCH, TARGET);
    expect(validateCommitAction(state, "s1")).toEqual({ ok: false, issue: "nameRequired" });
  });

  it("refuses to delete the branch the view last saw checked out", () => {
    const state = createRefAction("delete-branch", BRANCH, TARGET);
    expect(validateCommitAction(state, "s1", HASH, "feat/login")).toEqual({ ok: false, issue: "branchCurrent" });
    expect(validateCommitAction(state, "s1", HASH, "main").ok).toBe(true);
  });
});

describe("the ref chip's menu rows", () => {
  it("enables the two edits on a branch and keeps the delete off the checked-out one", () => {
    const entries = buildRefMenu({ kind: "branch", name: "main", current: true }, (key: string): string => key, {
      canRun: true,
    });
    const byId = new Map(entries.map(entry => [entry.id, entry]));

    expect(byId.get(REF_MENU_ACTION.renameBranch)?.disabled).toBeUndefined();
    expect(byId.get(REF_MENU_ACTION.deleteBranch)?.disabled).toBe(true);
    expect(byId.get(REF_MENU_ACTION.deleteBranch)?.reason).toBe("ref.menu.disabled.deleteCurrent");
    // The checkout row is still parked for the next slice, and its own reason
    // has to survive beside the new write rows.
    expect(byId.get(REF_MENU_ACTION.checkoutBranch)?.reason).toBe("ref.menu.disabled.currentBranch");
  });

  it("keeps every edit parked until the host answers it has the endpoint", () => {
    const entries = buildRefMenu({ kind: "tag", name: "v1.0.0" }, (key: string): string => key, { canRun: false });
    const byId = new Map(entries.map(entry => [entry.id, entry]));

    expect(byId.get(REF_MENU_ACTION.deleteTag)?.disabled).toBe(true);
    expect(byId.get(REF_MENU_ACTION.deleteTag)?.reason).toBe("ref.menu.disabled.noHost");
  });
});

/* ------------------------------------------------------------------ */
/* The chip's menu and the confirm form, mounted for real              */
/* ------------------------------------------------------------------ */

function commitRow(hash: string, subject: string, refs: GitCommitNode["refs"]): GitCommitNode {
  return { hash, parents: [], author: "Alice", time: 1_700_000_000, subject, refs };
}

function snapshot(): GitSnapshot {
  const commits = [
    commitRow(HASH, "subject one", [
      { kind: "tag", name: "v1.0.0", head: false },
      { kind: "branch", name: "main", head: true },
    ]),
    commitRow("89abcdef0123456789abcdef0123456789abcdef", "subject two", []),
  ];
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
    counts: { commits: commits.length, branches: 1, changes: 0 },
  };
}

describe("the ref chip's write rows", () => {
  let host: HTMLDivElement;
  let root: Root;
  let snapshots: number;
  let runs: GitRunRequest[];
  let face: GitRemoteFace;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    snapshots = 0;
    runs = [];
    face = {
      snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => {
        snapshots += 1;
        return { ok: true, value: { ok: true, snapshot: snapshot() } };
      }),
      run: vi.fn(async (request: GitRunRequest): Promise<RemoteResult<GitRunResult>> => {
        runs.push(request);
        if (request.operation !== "delete-tag") {
          return { ok: true, value: { ok: false, error: { code: "not-implemented", message: "later" }, repository: "unchanged" } };
        }
        return {
          ok: true,
          value: {
            ok: true,
            outcome: "success",
            operation: "delete-tag",
            headBefore: HASH,
            headAfter: HASH,
            conflictedPaths: [],
          },
        };
      }),
    } as unknown as GitRemoteFace;
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    setBranchKitForTest(null);
  });

  async function flush(times = 6): Promise<void> {
    for (let index = 0; index < times; index += 1) await Promise.resolve();
  }

  async function mount(): Promise<void> {
    const View = createGitExplorerView({
      workbench: { version: 1, currentSessionId: () => "s1" },
      version: 1,
      t: (key: string): string => key,
      remote: () => face,
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
      await flush();
    });
  }

  function item(action: string): HTMLButtonElement {
    const found = host.querySelector<HTMLButtonElement>(`[data-testid="gx-commit-menu-item"][data-action="${action}"]`);
    if (found === null) throw new Error(`menu item ${action} missing`);
    return found;
  }

  it("opens a delete form from the tag chip and keeps the reader on the commit", async () => {
    await mount();
    const before = snapshots;
    const chip = host.querySelector<HTMLElement>('[data-ref-kind="tag"]');
    if (chip === null) throw new Error("tag chip missing");
    await act(async () => {
      chip.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 30, clientY: 20, button: 2 }));
      await flush();
    });

    expect(host.querySelectorAll<HTMLElement>('[data-testid="gx-commit-menu-item"]')).toHaveLength(3);
    const remove = item("ref.deleteTag");
    expect(remove.disabled).toBe(false);

    await act(async () => {
      remove.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
    const dialog = host.querySelector<HTMLElement>('[data-testid="gx-commit-action"]');
    if (dialog === null) throw new Error("form missing");
    expect(dialog.textContent).toContain("v1.0.0");
    expect(host.querySelector('[data-testid="gx-commit-action-danger"]')).not.toBeNull();

    const submit = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (submit === null) throw new Error("submit missing");
    await act(async () => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    // The capability probe asks the same route first; only the real click may
    // become a delete.
    expect(runs.filter(call => call.operation === "delete-tag")).toEqual([
      { sessionId: "s1", operation: "delete-tag", hash: HASH, name: "v1.0.0", expectedHead: HASH },
    ]);
    expect(host.querySelector('[data-testid="gx-commit-action"]')).toBeNull();
    expect(snapshots).toBeGreaterThan(before);
    const selected = Array.from(host.querySelectorAll<HTMLElement>('[data-testid="git-history-row"]')).find(
      row => row.dataset.selected === "true",
    );
    expect(selected?.textContent).toContain("subject one");
  });

  it("reloads the snapshot and the branch inventory when a failed write leaves the repository unknown", async () => {
    let branchReads = 0;
    face = {
      snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => {
        snapshots += 1;
        return { ok: true, value: { ok: true, snapshot: snapshot() } };
      }),
      branches: vi.fn(async () => {
        branchReads += 1;
        return {
          ok: true as const,
          value: {
            ok: true as const,
            list: {
              root: "/repo",
              isRepository: true,
              detached: false,
              headHash: null,
              branches: [],
              worktree: { dirty: false, additions: 0, deletions: 0, trackedFiles: 0, untrackedFiles: 0 },
            },
          },
        };
      }),
      run: vi.fn(
        async (): Promise<RemoteResult<GitRunResult>> => ({
          ok: true,
          value: {
            ok: false,
            error: { code: "timeout", message: "the command exceeded its deadline" },
            repository: "unknown",
          },
        }),
      ),
    } as unknown as GitRemoteFace;
    // The store has already read this session once, which is the state in which
    // a stale inventory would otherwise be served from cache.
    const store = initBranchStore(() => face);
    await store.load("s1");
    const branchReadsBefore = branchReads;

    await mount();
    const snapshotsBefore = snapshots;
    const chip = host.querySelector<HTMLElement>('[data-ref-kind="tag"]');
    if (chip === null) throw new Error("tag chip missing");
    await act(async () => {
      chip.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 30, clientY: 20, button: 2 }));
      await flush();
    });
    await act(async () => {
      item("ref.deleteTag").dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
    const submit = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (submit === null) throw new Error("submit missing");
    await act(async () => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush(10);
    });

    // The write may have landed even though the answer was lost, so both reads
    // have to happen again; the refusal itself stays on the open form.
    expect(snapshots).toBeGreaterThan(snapshotsBefore);
    expect(branchReads).toBeGreaterThan(branchReadsBefore);
    expect(host.querySelector('[data-testid="gx-commit-action"]')?.textContent ?? "").toContain(
      "the command exceeded its deadline",
    );
  });

  it("keeps the reader's context when the refusal left the repository unchanged", async () => {
    let branchReads = 0;
    face = {
      snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => {
        snapshots += 1;
        return { ok: true, value: { ok: true, snapshot: snapshot() } };
      }),
      branches: vi.fn(async () => {
        branchReads += 1;
        return {
          ok: true as const,
          value: {
            ok: true as const,
            list: {
              root: "/repo",
              isRepository: true,
              detached: false,
              headHash: null,
              branches: [],
              worktree: { dirty: false, additions: 0, deletions: 0, trackedFiles: 0, untrackedFiles: 0 },
            },
          },
        };
      }),
      run: vi.fn(
        async (): Promise<RemoteResult<GitRunResult>> => ({
          ok: true,
          value: {
            ok: false,
            error: { code: "invalid-request", message: "commit not found" },
            repository: "unchanged",
          },
        }),
      ),
    } as unknown as GitRemoteFace;
    const store = initBranchStore(() => face);
    await store.load("s1");

    await mount();
    const snapshotsBefore = snapshots;
    const branchReadsBefore = branchReads;
    const chip = host.querySelector<HTMLElement>('[data-ref-kind="tag"]');
    if (chip === null) throw new Error("tag chip missing");
    await act(async () => {
      chip.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 30, clientY: 20, button: 2 }));
      await flush();
    });
    await act(async () => {
      item("ref.deleteTag").dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
    const submit = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (submit === null) throw new Error("submit missing");
    await act(async () => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush(10);
    });

    // Nothing ran, so the panel must not replace the list under the reader.
    expect(snapshots).toBe(snapshotsBefore);
    expect(branchReads).toBe(branchReadsBefore);
    expect(host.querySelector('[data-testid="gx-commit-action"]')?.textContent ?? "").toContain("commit not found");
  });
});
