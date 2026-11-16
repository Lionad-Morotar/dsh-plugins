import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { RepoTask, WorkspaceState } from "../shared.ts";
import { reconcileState, reconcileWorkspace, type ReaperDeps } from "./reaper.ts";

const NOW = 7777;

function makeTask(overrides: Partial<RepoTask> = {}): RepoTask {
  return {
    id: "root-dev-0001",
    workspace: "/ws",
    pkgPath: ".",
    script: "dev",
    command: "vite",
    status: "running",
    pid: 4321,
    startedAt: 1000,
    finishedAt: null,
    exitCode: null,
    logBytes: 0,
    ...overrides,
  };
}

function deps(overrides: Partial<ReaperDeps> = {}): ReaperDeps {
  return { isAlive: () => true, now: () => NOW, ...overrides };
}

/**
 * 运行时冻结、类型上仍是 WorkspaceState：让「写入入参即抛」成为强断言，
 * 又不把函数签名层面的入参类型改成只读变体（生产调用方传的就是可变状态）。
 */
function freezeState(state: WorkspaceState): WorkspaceState {
  const frozen = {
    tasks: state.tasks.map((task) => Object.freeze(task)),
    seq: state.seq,
  };
  return Object.freeze(frozen) as WorkspaceState;
}

describe("reconcileState", () => {
  it("keeps a running task with a live pid untouched and adopts it", () => {
    const task = makeTask({ status: "running", pid: 4321 });

    const { state, result } = reconcileState({ tasks: [task], seq: 1 }, deps());

    expect(state.tasks[0]).toEqual(task);
    expect(result).toEqual({ adopted: 1, finalized: 0, note: null });
  });

  it("lands a dead running task on finished, stamping finishedAt from the injected now", () => {
    const { state, result } = reconcileState(
      { tasks: [makeTask({ status: "running", pid: 4321 })], seq: 1 },
      deps({ isAlive: () => false, now: () => 4242 }),
    );

    expect(state.tasks[0]).toEqual(
      expect.objectContaining({ status: "finished", finishedAt: 4242, exitCode: null, pid: null }),
    );
    expect(result).toEqual({ adopted: 0, finalized: 1, note: null });
  });

  it("keeps a stopping task with a live pid as stopping, without adopting it", () => {
    const task = makeTask({ status: "stopping", pid: 4321 });

    const { state, result } = reconcileState({ tasks: [task], seq: 1 }, deps());

    expect(state.tasks[0]).toEqual(task);
    expect(result).toEqual({ adopted: 0, finalized: 0, note: null });
  });

  it("lands a dead stopping task on finished, not failed", () => {
    const { state, result } = reconcileState(
      { tasks: [makeTask({ status: "stopping", pid: 4321 })], seq: 1 },
      deps({ isAlive: () => false, now: () => 5555 }),
    );

    expect(state.tasks[0]).toEqual(
      expect.objectContaining({ status: "finished", finishedAt: 5555, exitCode: null, pid: null }),
    );
    expect(result).toEqual({ adopted: 0, finalized: 1, note: null });
  });

  it("leaves finished and failed tasks untouched, probing nothing, and reports no-live-tasks", () => {
    const finished = makeTask({ id: "a", status: "finished", pid: null, finishedAt: 11, exitCode: 0 });
    const failed = makeTask({ id: "b", status: "failed", pid: null, finishedAt: 22, exitCode: 1 });
    const isAlive = vi.fn(() => true);

    const { state, result } = reconcileState({ tasks: [finished, failed], seq: 2 }, deps({ isAlive }));

    expect(state.tasks[0]).toEqual(finished);
    expect(state.tasks[1]).toEqual(failed);
    expect(isAlive).not.toHaveBeenCalled();
    expect(result).toEqual({ adopted: 0, finalized: 0, note: "no-live-tasks" });
  });

  it("never mutates frozen input and returns a fresh state object", () => {
    const frozen = freezeState({ tasks: [makeTask({ status: "running", pid: 4321 })], seq: 7 });

    const { state } = reconcileState(frozen, deps({ isAlive: () => false }));

    expect(state).not.toBe(frozen);
    expect(state.tasks).not.toBe(frozen.tasks);
    expect(state.seq).toBe(7);
    // 入参对象原封不动：freeze 下任何写入都会抛，走到这里即证明只读。
    expect(frozen.tasks[0]).toEqual(makeTask({ status: "running", pid: 4321 }));
  });

  it("reconciles a mixed roster: one adopted running, two finalized on finished", () => {
    const tasks = [
      makeTask({ id: "a", status: "running", pid: 101 }),
      makeTask({ id: "b", status: "running", pid: 202 }),
      makeTask({ id: "c", status: "stopping", pid: 303 }),
      makeTask({ id: "d", status: "finished", pid: null, finishedAt: 9 }),
    ];

    const { state, result } = reconcileState(
      { tasks, seq: 4 },
      deps({ isAlive: (pid) => pid === 202, now: () => 8888 }),
    );

    expect(result).toEqual({ adopted: 1, finalized: 2, note: null });
    expect(state.tasks.map((task) => task.status)).toEqual(["finished", "running", "finished", "finished"]);
    expect(state.tasks[0]).toEqual(expect.objectContaining({ finishedAt: 8888, pid: null }));
    expect(state.tasks[1]).toEqual(expect.objectContaining({ status: "running", pid: 202, finishedAt: null }));
    expect(state.tasks[2]).toEqual(expect.objectContaining({ finishedAt: 8888, pid: null }));
    expect(state.tasks[3]).toEqual(tasks[3]!);
  });
});

describe("reconcileWorkspace", () => {
  let dataDir: string;
  const hash = "ws-hash-0001";

  beforeEach(async () => {
    dataDir = await mkdtemp(path.join(tmpdir(), "repo-tasks-reaper-"));
  });

  afterEach(async () => {
    await rm(dataDir, { recursive: true, force: true });
  });

  it("returns the empty state with no-state-file when state.json is missing", async () => {
    const { state, result } = await reconcileWorkspace(dataDir, hash, deps());

    expect(state).toEqual({ tasks: [], seq: 0 });
    expect(result).toEqual({ adopted: 0, finalized: 0, note: "no-state-file" });
    // 空态不写盘：磁盘上继续没有 state.json，而不是被覆盖成空台账。
    await expect(readFile(path.join(dataDir, hash, "state.json"), "utf8")).rejects.toThrow();
  });

  it("returns the empty state with corrupt-state when state.json is unparseable", async () => {
    const dir = path.join(dataDir, hash);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "state.json"), "not json{", "utf8");

    const { state, result } = await reconcileWorkspace(dataDir, hash, deps());

    expect(state).toEqual({ tasks: [], seq: 0 });
    expect(result).toEqual({ adopted: 0, finalized: 0, note: "corrupt-state" });
    // 损坏文件原样保留，交人工排障，不被空态覆盖写冲掉证据。
    await expect(readFile(path.join(dir, "state.json"), "utf8")).resolves.toBe("not json{");
  });

  it("persists a dead running task as finished back to state.json", async () => {
    const dir = path.join(dataDir, hash);
    await mkdir(dir, { recursive: true });
    const disk = { tasks: [makeTask({ status: "running", pid: 999_999 })], seq: 3 };
    await writeFile(path.join(dir, "state.json"), JSON.stringify(disk), "utf8");

    const { result } = await reconcileWorkspace(
      dataDir,
      hash,
      deps({ isAlive: () => false, now: () => 4242 }),
    );

    expect(result).toEqual({ adopted: 0, finalized: 1, note: null });
    const reread = JSON.parse(await readFile(path.join(dir, "state.json"), "utf8")) as WorkspaceState;
    expect(reread.seq).toBe(3);
    expect(reread.tasks[0]).toEqual(
      expect.objectContaining({ status: "finished", finishedAt: 4242, exitCode: null, pid: null }),
    );
  });
});
