import { open } from "node:fs";
import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { SpawnFn } from "./spawn.ts";
import { createRegistry, type Registry } from "./registry.ts";

/**
 * argv 映射由 spawn.test.ts 守护（那里能同时覆盖 posix 与 win32 两个分支）；
 * 本文件只断言注册表交给 spawn 的入参，真实 spawn 路径按 process-port 约定
 * 留给真机验收，所以不 import spawnTask 本身。
 */

let root: string;
let dataDir = "";
let registry: Registry;
let calls: Array<{ pm: string; dir: string; script: string; command: string; logPath: string }>;
let kills: Array<{ pid: number; sig: string }>;
let spawnPid: number;
let nowMs: number;
let workspace: string;

function openAppendFd(file: string): Promise<number> {
  return new Promise((resolve, reject) => {
    open(file, "a", (err, fd) => (err ? reject(err) : resolve(fd)));
  });
}

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

async function waitFor(predicate: () => Promise<boolean>, timeoutMs = 3000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    if (await predicate()) return;
    if (Date.now() > deadline) throw new Error("waitFor timed out");
    await sleep(15);
  }
}

/**
 * Boot a registry against a fake spawnFn: monotonically increasing pids from
 * 990001 (no such processes exist, so the reap probe's process.kill(pid, 0)
 * deterministically throws ESRCH), every call recorded, a fake log line
 * written through a real append fd so fd lifecycle is exercised for real.
 */
async function boot(options: { reapIntervalMs?: number; stopGraceMs?: number } = {}): Promise<void> {
  dataDir = await mkdtemp(path.join(tmpdir(), "repo-tasks-registry-"));
  calls = [];
  kills = [];
  spawnPid = 990_000;
  nowMs = 1_000;
  workspace = path.join(root, "repo");
  const spawnFn: SpawnFn = async (args) => {
    calls.push(args);
    const logFd = await openAppendFd(args.logPath);
    await writeFile(args.logPath, `fake ${args.pm} run ${args.script}\n`, { flag: "a" });
    spawnPid += 1;
    return { pid: spawnPid, logFd };
  };
  registry = await createRegistry({
    dataDir,
    spawnFn,
    killFn: (pid, sig) => {
      kills.push({ pid, sig });
      return true;
    },
    now: () => (nowMs += 1000),
    reapIntervalMs: options.reapIntervalMs ?? 60_000,
    stopGraceMs: options.stopGraceMs ?? 60_000,
  });
}

async function stateDir(): Promise<string> {
  const entries = await readdir(dataDir);
  expect(entries).toHaveLength(1);
  return path.join(dataDir, entries[0]!);
}

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), "repo-tasks-fixture-"));
});

afterEach(async () => {
  await registry?.dispose().catch(() => undefined);
  await rm(root, { recursive: true, force: true });
  if (dataDir !== "") await rm(dataDir, { recursive: true, force: true });
  dataDir = "";
});

describe("registry.start", () => {
  it("persists a running task with a slugged id and a parseable state.json", async () => {
    await boot();

    const result = await registry.start({
      workspace,
      pkgPath: ".",
      script: "dev",
      command: "vite",
      pm: "pnpm",
    });

    if (!result.ok) throw new Error("expected start to succeed");
    const { task } = result;
    expect(task.id).toMatch(/^root-dev-\d{4}$/);
    expect(task.workspace).toBe(workspace);
    expect(task.pkgPath).toBe(".");
    expect(task.script).toBe("dev");
    expect(task.command).toBe("vite");
    expect(task.status).toBe("running");
    expect(task.pid).toBe(990_001);
    expect(task.startedAt).toBe(2_000);
    expect(task.finishedAt).toBeNull();
    expect(task.exitCode).toBeNull();
    expect(task.logBytes).toBe(0);

    const dir = await stateDir();
    const state = JSON.parse(await readFile(path.join(dir, "state.json"), "utf8")) as {
      tasks: Array<Record<string, unknown>>;
      seq: number;
    };
    expect(state.seq).toBe(1);
    expect(state.tasks).toHaveLength(1);
    expect(state.tasks[0]?.id).toBe(task.id);
    expect(state.tasks[0]?.status).toBe("running");

    expect(calls).toHaveLength(1);
    expect(calls[0]).toEqual({
      pm: "pnpm",
      dir: workspace,
      script: "dev",
      command: "vite",
      logPath: path.join(dir, `${task.id}.log`),
    });
  });

  it("hands the local command text to the spawn seam unchanged", async () => {
    await boot();

    const result = await registry.start({
      workspace,
      pkgPath: ".",
      script: "migrate",
      command: "docker compose run --rm app migrate",
      pm: "shell",
    });

    expect(result.ok).toBe(true);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.pm).toBe("shell");
    expect(calls[0]?.command).toBe("docker compose run --rm app migrate");
  });

  it("runs a local task in the workspace root, not in its synthetic package path", async () => {
    await boot();

    const result = await registry.start({
      workspace,
      pkgPath: ".dsh",
      script: "migrate",
      command: "docker compose up -d",
      pm: "shell",
    });

    expect(result.ok).toBe(true);
    // `.dsh` is a coordinate for the local task file, not a directory: joining
    // it would spawn the command in a path that may not exist.
    expect(calls[0]?.dir).toBe(workspace);
  });

  it("still runs a package script inside its own package directory", async () => {
    await boot();

    await registry.start({
      workspace,
      pkgPath: "packages/app",
      script: "dev",
      command: "vite",
      pm: "pnpm",
    });

    expect(calls[0]?.dir).toBe(path.join(workspace, "packages/app"));
  });

  it("refuses a duplicate {workspace, pkgPath, script} while one is running, without respawning", async () => {
    await boot();
    const args = { workspace, pkgPath: "packages/app", script: "dev", command: "vite", pm: "pnpm" as const };

    const first = await registry.start(args);
    const second = await registry.start(args);

    expect(first.ok).toBe(true);
    expect(second).toEqual({ ok: false, code: "already-running", message: expect.any(String) });
    expect(calls).toHaveLength(1);
  });

  it("starts two tasks for different scripts of one package, encoding seq in the id", async () => {
    await boot();
    const base = { workspace, pkgPath: "packages/app", pm: "pnpm" as const };

    const a = await registry.start({ ...base, script: "dev", command: "vite" });
    const b = await registry.start({ ...base, script: "build", command: "tsc" });

    if (!a.ok || !b.ok) throw new Error("expected both starts to succeed");
    expect(a.task.id).toBe("packages-app-dev-0001");
    expect(b.task.id).toBe("packages-app-build-0002");
    expect((await registry.list(workspace)).map((t) => t.id)).toEqual([
      "packages-app-dev-0001",
      "packages-app-build-0002",
    ]);
  });
});

describe("registry.stop", () => {
  it("moves a running task to stopping and sends SIGTERM", async () => {
    await boot();
    const started = await registry.start({
      workspace,
      pkgPath: ".",
      script: "dev",
      command: "vite",
      pm: "pnpm",
    });
    if (!started.ok) throw new Error("expected start to succeed");

    const stopped = await registry.stop({ workspace, taskId: started.task.id });

    if (!stopped.ok) throw new Error("expected stop to succeed");
    expect(stopped.task.status).toBe("stopping");
    expect(kills).toEqual([{ pid: 990_001, sig: "SIGTERM" }]);
    expect((await registry.get(workspace, started.task.id))?.status).toBe("stopping");
  });

  it("answers not-found for an unknown task id", async () => {
    await boot();

    const result = await registry.stop({ workspace, taskId: "nope" });

    expect(result).toEqual({ ok: false, code: "not-found", message: expect.any(String) });
  });

  it("answers not-running once the task has reached a terminal status", async () => {
    await boot({ reapIntervalMs: 20 });
    const started = await registry.start({
      workspace,
      pkgPath: ".",
      script: "dev",
      command: "vite",
      pm: "pnpm",
    });
    if (!started.ok) throw new Error("expected start to succeed");
    await waitFor(async () => (await registry.get(workspace, started.task.id))?.status === "failed");

    const result = await registry.stop({ workspace, taskId: started.task.id });

    expect(result).toEqual({ ok: false, code: "not-running", message: expect.any(String) });
  });
});

describe("registry reap poll", () => {
  it("lands a stopping task on finished when the pid is gone, closes the log fd", async () => {
    await boot({ reapIntervalMs: 20 });
    const started = await registry.start({
      workspace,
      pkgPath: ".",
      script: "dev",
      command: "vite",
      pm: "pnpm",
    });
    if (!started.ok) throw new Error("expected start to succeed");
    await registry.stop({ workspace, taskId: started.task.id });

    await waitFor(async () => (await registry.get(workspace, started.task.id))?.status === "finished");

    const task = await registry.get(workspace, started.task.id);
    expect(task?.status).toBe("finished");
    expect(task?.finishedAt).not.toBeNull();
    expect(task?.exitCode).toBeNull();
    expect(task?.pid).toBeNull();

    // The fd ledger is empty after reap, so disposing twice must not throw,
    // and the log written through the fake spawn fd must still be readable.
    await expect(registry.dispose()).resolves.toBeUndefined();
    await expect(registry.dispose()).resolves.toBeUndefined();
    const log = await readFile(calls[0]!.logPath, "utf8");
    expect(log).toContain("fake pnpm run dev");
  });

  it("lands a running task on failed when the pid dies without a stop request", async () => {
    await boot({ reapIntervalMs: 20 });
    const started = await registry.start({
      workspace,
      pkgPath: ".",
      script: "dev",
      command: "vite",
      pm: "pnpm",
    });
    if (!started.ok) throw new Error("expected start to succeed");

    await waitFor(async () => (await registry.get(workspace, started.task.id))?.status === "failed");

    const task = await registry.get(workspace, started.task.id);
    expect(task?.status).toBe("failed");
    expect(task?.finishedAt).not.toBeNull();
  });
});

describe("registry ledger keys", () => {
  it("同名 taskId 跨 workspace 不互相干扰：停止一个只发信号给它的 pid", async () => {
    await boot({ reapIntervalMs: 60_000, stopGraceMs: 40 });
    const otherWorkspace = path.join(root, "other-repo");
    const args = { pkgPath: ".", script: "dev", command: "vite", pm: "pnpm" as const };

    const first = await registry.start({ workspace, ...args });
    const second = await registry.start({ workspace: otherWorkspace, ...args });
    if (!first.ok || !second.ok) throw new Error("expected both starts to succeed");
    // 两个 workspace 各自 seq 从 1 起：同 pkgPath+script 必然撞出同一个 taskId，
    // 这正是台账键必须带 workspaceHash 的前提。
    expect(first.task.id).toBe(second.task.id);
    expect(first.task.pid).not.toBe(second.task.pid);

    const stopped = await registry.stop({ workspace, taskId: first.task.id });
    expect(stopped.ok).toBe(true);

    // grace 40ms 已过：SIGKILL 由停止那个 workspace 的计时器发出，
    // 且只能落在它自己的 pid 上；另一个 workspace 的计时器与 fd 不受影响。
    await sleep(150);
    expect(kills).toEqual([
      { pid: first.task.pid, sig: "SIGTERM" },
      { pid: first.task.pid, sig: "SIGKILL" },
    ]);
    expect((await registry.get(otherWorkspace, second.task.id))?.status).toBe("running");

    // 另一个 workspace 的 log fd 没被误关：dispose 幂等且它的日志仍完整可读。
    await expect(registry.dispose()).resolves.toBeUndefined();
    await expect(registry.dispose()).resolves.toBeUndefined();
    const log = await readFile(calls[1]!.logPath, "utf8");
    expect(log).toContain("fake pnpm run dev");
  });

  it("同名 taskId 双 stop 后 dispose 清掉双方计时器，不再有信号落地", async () => {
    await boot({ reapIntervalMs: 60_000, stopGraceMs: 80 });
    const otherWorkspace = path.join(root, "other-repo");
    const args = { pkgPath: ".", script: "dev", command: "vite", pm: "pnpm" as const };

    const first = await registry.start({ workspace, ...args });
    const second = await registry.start({ workspace: otherWorkspace, ...args });
    if (!first.ok || !second.ok) throw new Error("expected both starts to succeed");
    expect(first.task.id).toBe(second.task.id);

    await registry.stop({ workspace, taskId: first.task.id });
    await registry.stop({ workspace: otherWorkspace, taskId: second.task.id });
    // dispose 在 grace 窗口内清计时器：台账键若不带 workspaceHash，
    // 先停一方的计时器在 Map 里被同 id 覆盖、清不掉，grace 到点后误发 SIGKILL。
    await registry.dispose();
    await sleep(200);

    expect(kills).toEqual([
      { pid: first.task.pid, sig: "SIGTERM" },
      { pid: second.task.pid, sig: "SIGTERM" },
    ]);
  });
});

describe("registry state recovery", () => {
  it("treats a corrupt state.json as an empty workspace instead of throwing", async () => {
    await boot();
    const started = await registry.start({
      workspace,
      pkgPath: ".",
      script: "dev",
      command: "vite",
      pm: "pnpm",
    });
    if (!started.ok) throw new Error("expected start to succeed");
    await registry.dispose();

    const dir = await stateDir();
    await writeFile(path.join(dir, "state.json"), "not json{", "utf8");

    await boot();
    await expect(registry.list(workspace)).resolves.toEqual([]);
  });
});

describe("registry.dispose", () => {
  it("halts the reap poll and the grace timer: no SIGKILL, no status migration after dispose", async () => {
    await boot({ reapIntervalMs: 25, stopGraceMs: 40 });
    const started = await registry.start({
      workspace,
      pkgPath: ".",
      script: "dev",
      command: "vite",
      pm: "pnpm",
    });
    if (!started.ok) throw new Error("expected start to succeed");
    // process.pid is alive, so neither the grace timer nor the reap poll has a
    // legitimate path to a transition; anything that fires after dispose is a leak.
    await registry.stop({ workspace, taskId: started.task.id });
    await registry.dispose();
    await sleep(120);

    expect(kills).toEqual([{ pid: started.task.pid, sig: "SIGTERM" }]);
    expect((await registry.get(workspace, started.task.id))?.status).toBe("stopping");
  });
});

describe("registry start failure", () => {
  it("removes the log placeholder and persists nothing when spawnFn throws", async () => {
    dataDir = await mkdtemp(path.join(tmpdir(), "repo-tasks-registry-"));
    calls = [];
    const failing: SpawnFn = async (args) => {
      calls.push(args);
      throw new Error("spawn boom");
    };
    registry = await createRegistry({
      dataDir,
      spawnFn: failing,
      now: () => 1,
    });
    workspace = path.join(root, "repo");

    await expect(
      registry.start({ workspace, pkgPath: ".", script: "dev", command: "vite", pm: "pnpm" }),
    ).rejects.toThrow("spawn boom");

    expect(await registry.list(workspace)).toEqual([]);
    const dir = await stateDir();
    await expect(readFile(path.join(dir, "root-dev-0001.log"), "utf8")).rejects.toThrow();
  });
});
