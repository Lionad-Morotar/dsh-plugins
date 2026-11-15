// @vitest-environment jsdom
/**
 * Checking out a tag, and checking out a branch, from the ref chip menus.
 *
 * The two gestures reach different channels on purpose: a tag has to be peeled
 * by the host before anything can move (a client-sent hash would be stale the
 * moment the tag is rewritten), while a branch is the switch the header already
 * performs, so the chip reuses that endpoint rather than a second writable path.
 *
 * The host cases run against a real repository, because what matters is what git
 * did afterwards: HEAD really detached at the tag's commit, a parked worktree
 * really came back, an annotated tag really peeled through its tag object, and a
 * branch checked out elsewhere really stayed where it was. The client blocks pin
 * the half a repository cannot prove: the chip menu only turns the rows on when
 * the host can run them, the tag request carries a name instead of an object id,
 * and a branch chip really reaches the switch the header owns.
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { runGitAction, type TagCheckoutRequest } from "../src/host/actions/run.ts";
import type { GitRunner } from "../src/host/git.ts";
import { switchBranch } from "../src/host/switch.ts";
import { REF_MENU_ACTION, buildRefMenu, refMenuCommand } from "../src/client/commit-menu.ts";
import { beginCommitAction, createRefCheckout } from "../src/client/commit-action.ts";
import { initBranchStore } from "../src/client/branch-store.ts";
import { setBranchKitForTest } from "../src/client/platform.ts";
import { createGitExplorerView } from "../src/client/view.tsx";
import type { GitRemoteFace, RemoteResult } from "../src/client/wire.ts";
import type {
  GitCommitNode,
  GitQueryResult,
  GitRunRequest,
  GitRunResult as ActionResult,
  GitSnapshot,
  GitSnapshotResult,
  GitSwitchResult,
} from "../src/host/types.ts";

/** Local runner for the integration cases: the endpoint under test is the real one. */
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

function currentBranch(repo: string): string {
  return git(repo, "branch", "--show-current").trim();
}

function branchNames(repo: string): string[] {
  return git(repo, "for-each-ref", "--format=%(refname:short)", "refs/heads")
    .split("\n")
    .filter(Boolean);
}

function stashMessages(repo: string): string[] {
  return git(repo, "stash", "list", "--format=%s").split("\n").filter(Boolean);
}

/** The request the client builds: a tag name, never an object id. */
function checkoutTag(repo: string, name: string): Promise<ActionResult> {
  const request: TagCheckoutRequest = { sessionId: "s1", operation: "checkout-tag", name };
  return runGitAction({ runner: localRunner, cwd: repo }, request);
}

function checkoutBranch(repo: string, name: string): Promise<GitSwitchResult> {
  return switchBranch({ runner: localRunner, cwd: repo }, { name });
}

interface Fixture {
  /** The repository the panel acts on. */
  readonly repo: string;
  /** The older commit both tags point at. */
  readonly base: string;
  /** The commit `main` points at when a case starts. */
  readonly tip: string;
}

async function withRepository(run: (fixture: Fixture) => Promise<void>): Promise<void> {
  const root = await mkdtemp(join(tmpdir(), "dsh-ref-checkout-"));
  try {
    git(root, "init", "-q", "-b", "main", "repo");
    const repo = join(root, "repo");
    git(repo, "config", "user.name", "Ref Checkout Test");
    git(repo, "config", "user.email", "ref-checkout@example.com");
    await writeFile(join(repo, "tracked.txt"), "base\n");
    git(repo, "add", "tracked.txt");
    git(repo, "commit", "-q", "-m", "base");
    const base = headOf(repo);
    // A second commit that touches another file: a dirty tracked.txt applies
    // back onto either commit, so the stash case measures the restore and not a
    // conflict the fixture created by accident.
    await writeFile(join(repo, "later.txt"), "tip\n");
    git(repo, "add", "later.txt");
    git(repo, "commit", "-q", "-m", "tip");
    await run({ repo, base, tip: headOf(repo) });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

describe("checkout-tag", () => {
  it("detaches HEAD at the commit a lightweight tag names", async () => {
    await withRepository(async ({ repo, base, tip }) => {
      git(repo, "tag", "v1", base);

      const result = await checkoutTag(repo, "v1");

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
      expect(currentBranch(repo)).toBe("");
      // The checkout creates no local branch: a tag is a name, not a branch.
      expect(branchNames(repo)).toEqual(["main"]);
    });
  });

  it("peels an annotated tag on the host and lands on its commit", async () => {
    await withRepository(async ({ repo, base, tip }) => {
      git(repo, "tag", "-a", "v2", "-m", "release", base);
      // The tag object is a different object id from the commit it points at;
      // resolving it is the host's job, and this case only stays green if the
      // host really peels instead of trusting a client-sent id.
      const tagObject = git(repo, "rev-parse", "v2").trim();
      expect(tagObject).not.toBe(base);
      expect(git(repo, "rev-parse", "v2^{commit}").trim()).toBe(base);

      const result = await checkoutTag(repo, "v2");

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.headAfter).toBe(base);
      expect(headOf(repo)).toBe(base);
      expect(isDetached(repo)).toBe(true);
      expect(currentBranch(repo)).toBe("");
      expect(tip).not.toBe(base);
    });
  });

  it("refuses a tag that does not exist and leaves HEAD alone", async () => {
    await withRepository(async ({ repo, tip }) => {
      const result = await checkoutTag(repo, "v-missing");

      expect(result).toMatchObject({ ok: false, repository: "unchanged" });
      if (result.ok) return;
      expect(result.error).toEqual({ code: "invalid-request", message: "tag not found: v-missing" });
      expect(headOf(repo)).toBe(tip);
      expect(isDetached(repo)).toBe(false);
      expect(currentBranch(repo)).toBe("main");
    });
  });

  it("parks a dirty worktree, detaches, and puts the changes back", async () => {
    await withRepository(async ({ repo, base }) => {
      git(repo, "tag", "v1", base);
      await writeFile(join(repo, "tracked.txt"), "base\nlocal\n");
      await writeFile(join(repo, "untracked.txt"), "new\n");

      const result = await checkoutTag(repo, "v1");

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
      git(repo, "tag", "v-shared", headOf(repo));
      git(repo, "branch", "other");
      await writeFile(shared, "main\n");
      git(repo, "commit", "-qam", "main side");
      git(repo, "switch", "-q", "other");
      await writeFile(shared, "other\n");
      git(repo, "commit", "-qam", "other side");
      git(repo, "switch", "-q", "main");
      await writeFile(shared, "local\n");
      expect(base).not.toBe(headOf(repo));

      const result = await checkoutTag(repo, "v-shared");

      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.outcome).toBe("partial");
      expect(result.conflictedPaths).toEqual(["shared.txt"]);
      expect(stashMessages(repo).length).toBe(1);
      expect(isDetached(repo)).toBe(true);
    });
  });
});

describe("checkout branch through the switch channel", () => {
  it("switches to the branch the chip names", async () => {
    await withRepository(async ({ repo, base }) => {
      git(repo, "branch", "feat/from-base", base);

      const result = await checkoutBranch(repo, "feat/from-base");

      expect(result).toEqual({ ok: true, branch: "feat/from-base", stash: { stashed: false, restored: false } });
      expect(currentBranch(repo)).toBe("feat/from-base");
      expect(headOf(repo)).toBe(base);
      expect(isDetached(repo)).toBe(false);
    });
  });

  it("refuses a branch another worktree holds, exactly as the header switch does", async () => {
    await withRepository(async ({ repo, base, tip }) => {
      git(repo, "branch", "feat/taken", base);
      git(repo, "worktree", "add", "-q", join(repo, "..", "wt"), "feat/taken");

      const result = await checkoutBranch(repo, "feat/taken");

      expect(result).toMatchObject({ ok: false });
      if (result.ok) return;
      expect(result.error.code).toBe("git-failed");
      // git's own sentence: the branch is held by the other worktree, and the
      // message names it (the exact wording differs between git versions).
      expect(result.error.message).toContain("feat/taken");
      // The refusal left the repository where it was.
      expect(currentBranch(repo)).toBe("main");
      expect(headOf(repo)).toBe(tip);
    });
  });
});

describe("ref menu rows for checkout", () => {
  const t = (key: string): string => key;

  it("turns the tag checkout on once the host can run actions", () => {
    const entries = buildRefMenu({ kind: "tag", name: "v1.0.0" }, t, { canRun: true });

    expect(entries.map(entry => entry.id)).toEqual([
      REF_MENU_ACTION.checkoutTag,
      REF_MENU_ACTION.deleteTag,
      REF_MENU_ACTION.copyTag,
    ]);
    expect(entries[0]?.disabled).toBeUndefined();
  });

  it("turns the branch checkout on for a branch that is not current", () => {
    const entries = buildRefMenu({ kind: "branch", name: "feat/login" }, t, { canRun: true });
    expect(entries[0]?.disabled).toBeUndefined();

    const current = buildRefMenu({ kind: "branch", name: "main", current: true }, t, { canRun: true });
    expect(current[0]?.disabled).toBe(true);
    expect(current[0]?.reason).toBe("ref.menu.disabled.currentBranch");
  });

  it("pairs a checkout row with the name the chip showed", () => {
    expect(refMenuCommand(REF_MENU_ACTION.checkoutTag, { kind: "tag", name: "v1.0.0" })).toEqual({
      kind: "checkout-tag",
      ref: { kind: "tag", name: "v1.0.0" },
    });
    expect(refMenuCommand(REF_MENU_ACTION.checkoutBranch, { kind: "branch", name: "feat/login" })).toEqual({
      kind: "checkout-branch",
      ref: { kind: "branch", name: "feat/login" },
    });
    // A stale menu, or a row from another chip's rows, is a no-op.
    expect(refMenuCommand(REF_MENU_ACTION.checkoutTag, { kind: "branch", name: "main" })).toBeUndefined();
    expect(refMenuCommand(REF_MENU_ACTION.checkoutBranch, { kind: "branch", name: "main", current: true })).toBeUndefined();
    expect(refMenuCommand(REF_MENU_ACTION.checkoutBranch, { kind: "remote", name: "origin/main" })).toBeUndefined();
  });
});

describe("tag checkout request", () => {
  it("names the tag and carries no object id", () => {
    const state = createRefCheckout(
      { kind: "tag", name: "v1.0.0" },
      { hash: "a".repeat(40), subject: "release" },
    );

    const begun = beginCommitAction(state, "s1");

    expect(begun.request).toEqual({ sessionId: "s1", operation: "checkout-tag", name: "v1.0.0" });
    expect(begun.state.phase).toBe("submitting");
  });
});

/* ------------------------------------------------------------------ */
/* The view wiring: chip menu, request, reload, selection              */
/* ------------------------------------------------------------------ */

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const HASH = "0123456789abcdef0123456789abcdef01234567";
const OLDER = "89abcdef0123456789abcdef0123456789abcdef";
const TAG = "v1.0.0";
const BRANCH = "feat/login";

function commitOf(hash: string, subject: string, refs: GitCommitNode["refs"]): GitCommitNode {
  return { hash, parents: [], author: "Alice", time: 1_700_000_000, subject, refs };
}

/** One repository page whose older row carries the tag and the branch chips. */
function chipSnapshot(): GitSnapshot {
  const commits = [
    commitOf(HASH, "newest", [{ kind: "branch", name: "main", head: true }]),
    commitOf(OLDER, "older commit", [
      { kind: "tag", name: TAG, head: false },
      { kind: "branch", name: BRANCH, head: false },
    ]),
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
    counts: { commits: commits.length, branches: 2, changes: 0 },
  };
}

interface ChipHarness {
  readonly face: GitRemoteFace;
  readonly snapshotCalls: () => number;
  readonly runCalls: () => readonly (GitRunRequest | TagCheckoutRequest)[];
  readonly switchCalls: () => readonly string[];
}

function chipHarness(): ChipHarness {
  const runs: (GitRunRequest | TagCheckoutRequest)[] = [];
  const switches: string[] = [];
  let snapshots = 0;
  const invalid: Extract<ActionResult, { readonly ok: false }> = {
    ok: false,
    error: { code: "invalid-request", message: "commit not found" },
    repository: "unchanged",
  };
  const face: Record<string, unknown> = {
    snapshot: vi.fn(async (): Promise<RemoteResult<GitSnapshotResult>> => {
      snapshots += 1;
      return { ok: true, value: { ok: true, snapshot: chipSnapshot() } };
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
    branches: vi.fn(async () => ({
      ok: true as const,
      value: {
        ok: true as const,
        list: {
          root: "/repo",
          isRepository: true,
          detached: false,
          headHash: OLDER,
          branches: [{ name: BRANCH, hash: OLDER, current: true }],
          worktree: { dirty: false, additions: 0, deletions: 0, trackedFiles: 0, untrackedFiles: 0 },
        },
      },
    })),
    switchBranch: vi.fn(async (request: { readonly name: string }): Promise<RemoteResult<GitSwitchResult>> => {
      switches.push(request.name);
      return { ok: true, value: { ok: true, branch: request.name, stash: { stashed: false, restored: false } } };
    }),
    show: vi.fn(),
    // A host that implements the actions refuses the probe's impossible id and
    // answers the tag checkout with the commit the tag peels to.
    run: vi.fn(async (request: GitRunRequest | TagCheckoutRequest): Promise<RemoteResult<ActionResult>> => {
      runs.push(request);
      if (request.operation === "checkout-tag") {
        return {
          ok: true,
          value: {
            ok: true,
            outcome: "success",
            operation: "checkout",
            headBefore: HASH,
            headAfter: OLDER,
            conflictedPaths: [],
          },
        };
      }
      if (!/^[0-9a-f]{40}$/u.test(request.hash) || request.hash === "0".repeat(40)) {
        return { ok: true, value: invalid };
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
  return {
    face: face as unknown as GitRemoteFace,
    snapshotCalls: () => snapshots,
    runCalls: () => runs,
    switchCalls: () => switches,
  };
}

describe("checkout from a ref chip", () => {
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

  async function openChip(kind: string, name: string): Promise<void> {
    const chip = host.querySelector<HTMLElement>(`[data-ref-kind="${kind}"][data-ref-name="${name}"]`);
    if (chip === null) throw new Error(`the ${kind} chip is missing`);
    await act(async () => {
      chip.dispatchEvent(
        new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 40, clientY: 30, button: 2 }),
      );
      await flush();
    });
  }

  async function clickRow(action: string): Promise<void> {
    const row = host.querySelector<HTMLElement>(`[data-testid="gx-commit-menu-item"][data-action="${action}"]`);
    if (row === null) throw new Error(`the ${action} row is missing`);
    await act(async () => {
      row.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });
  }

  it("sends a tag checkout by name and lands on the tag's commit", async () => {
    const probe = chipHarness();
    const View = createGitExplorerView({
      workbench: { version: 1, currentSessionId: () => "s1" },
      version: 1,
      t: key => key,
      remote: () => probe.face,
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
      await flush();
    });
    const before = probe.snapshotCalls();

    await openChip("tag", TAG);
    await clickRow(REF_MENU_ACTION.checkoutTag);

    // The form is the commit row's checkout form: no name field, and the tag
    // (not a commit id) is what the reader is confirming.
    expect(host.querySelector('[data-testid="gx-commit-action-name"]')).toBeNull();
    expect(host.querySelector('[data-testid="gx-commit-action"]')?.textContent ?? "").toContain(TAG);
    const submit = host.querySelector<HTMLButtonElement>('[data-testid="gx-commit-action-submit"]');
    if (submit === null) throw new Error("the submit button is missing");
    await act(async () => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await flush();
    });

    const sent = probe.runCalls().filter(call => call.operation === "checkout-tag");
    expect(sent).toEqual([{ sessionId: "s1", operation: "checkout-tag", name: TAG }]);
    // The one thing this request must never carry: an object id it resolved.
    expect(sent.every(call => !("hash" in call))).toBe(true);
    expect(probe.snapshotCalls()).toBeGreaterThan(before);
    const selected = rows().find(node => node.dataset.selected === "true");
    expect(selected?.textContent).toContain("older commit");
  });

  it("checks a branch out through the switch channel, with no action form", async () => {
    const probe = chipHarness();
    // The store is installed the way the browser entry installs it. It has never
    // loaded this session's inventory, which is the case where only the view's
    // own reload can refresh the panel.
    initBranchStore(() => probe.face);
    const View = createGitExplorerView({
      workbench: { version: 1, currentSessionId: () => "s1" },
      version: 1,
      t: key => key,
      remote: () => probe.face,
    });
    await act(async () => {
      root.render(createElement(View, { sessionId: "s1" }));
      await flush();
    });
    const before = probe.snapshotCalls();

    await openChip("branch", BRANCH);
    await clickRow(REF_MENU_ACTION.checkoutBranch);

    expect(host.querySelector('[data-testid="gx-commit-action"]')).toBeNull();
    expect(probe.switchCalls()).toEqual([BRANCH]);
    expect(probe.runCalls().every(call => call.operation !== "checkout-tag")).toBe(true);
    expect(probe.snapshotCalls()).toBeGreaterThan(before);
  });
});
