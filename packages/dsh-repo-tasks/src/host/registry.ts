import { createHash } from "node:crypto";
import { close } from "node:fs";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import type { PmName, RepoTask, WorkspaceState } from "../shared.ts";
import type { SpawnFn, SpawnResult } from "./spawn.ts";

function closeFd(fd: number): Promise<void> {
  return new Promise((resolve) => {
    close(fd, () => resolve());
  });
}

/**
 * Injectable seams of the task registry. Every side effect a task lifecycle
 * needs crosses this boundary so tests can run the full state machine without
 * spawning processes or waiting on wall-clock timers:
 * - `spawnFn` stands in for process spawning (a fake returns monotonically
 *   increasing dead pids, which makes the reap probe deterministic).
 * - `killFn` reports whether the signal was delivered; the default wraps
 *   `process.kill` and maps ESRCH (pid already gone) to `false`.
 * - `now` stamps `startedAt`/`finishedAt`; tests drive it manually so id and
 *   timestamp assertions are exact.
 * - `stopGraceMs` bounds SIGTERM patience before SIGKILL (default 5s);
 *   `reapIntervalMs` bounds pid liveness polling (default 1500ms).
 */
export interface RegistryDeps {
  dataDir: string;
  spawnFn: SpawnFn;
  killFn?: (pid: number, sig: string) => boolean;
  now: () => number;
  stopGraceMs?: number;
  reapIntervalMs?: number;
}

export interface Registry {
  start(args: {
    workspace: string;
    pkgPath: string;
    script: string;
    command: string;
    pm: PmName;
  }): Promise<{ ok: true; task: RepoTask } | { ok: false; code: "already-running"; message: string }>;

  stop(args: {
    workspace: string;
    taskId: string;
  }): Promise<
    { ok: true; task: RepoTask } | { ok: false; code: "not-found" | "not-running"; message: string }
  >;

  list(workspace: string): Promise<RepoTask[]>;
  get(workspace: string, taskId: string): Promise<RepoTask | undefined>;
  dispose(): Promise<void>;
}

function defaultKillFn(pid: number, sig: string): boolean {
  try {
    process.kill(pid, sig);
    return true;
  } catch {
    return false;
  }
}

/**
 * The directory a task runs in.
 *
 * A package script runs inside its own package, because that is where its
 * manifest and its relative paths live. A local task has no package: its
 * `pkgPath` is the synthetic `.dsh` coordinate, which names the task file
 * rather than a directory, so joining it would hand the spawn seam a path that
 * may not exist. Local commands therefore run at the workspace root, which is
 * the directory the user was in when they wrote the command.
 */
function spawnDir(workspace: string, pkgPath: string, pm: PmName): string {
  if (pm === "shell") return path.resolve(workspace);
  return path.resolve(workspace, pkgPath);
}

/**
 * True while `pid` denotes a live process, probed with signal 0 (no signal
 * delivered). Only ESRCH means dead: EPERM means the process exists but is
 * owned by someone else, and must read as alive so a recycled or foreign pid
 * is never finalised on a hunch.
 */
function isAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return (err as NodeJS.ErrnoException).code === "EPERM";
  }
}

/**
 * Slug one task-id segment: lowercase, runs of non [a-z0-9] folded to single
 * hyphens, the workspace-root marker "." becomes "root". A segment that slugs
 * to nothing (pure punctuation script names) falls back to "root" so the id
 * never carries empty parts.
 */
function slugify(segment: string): string {
  if (segment === ".") return "root";
  const slug = segment
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug === "" ? "root" : slug;
}

/**
 * First 16 hex chars of the resolved workspace path's sha256, the same
 * algorithm that names the per-workspace state directory, so one resolved
 * directory always lands in one bucket no matter how it is spelled.
 */
function workspaceHashOf(workspace: string): string {
  return createHash("sha256").update(path.resolve(workspace)).digest("hex").slice(0, 16);
}

/**
 * Ledger key for the fd and grace-timer maps. Task ids are generated from
 * workspace-local slugs plus a per-workspace sequence, so two workspaces
 * starting the same package script collide on the bare id; prefixing the
 * workspace hash keeps each workspace's fd and timers addressable on its
 * own, so reaping or stopping one never closes or clears the other's.
 */
function ledgerKey(workspace: string, taskId: string): string {
  return `${workspaceHashOf(workspace)}:${taskId}`;
}

/**
 * Create the per-workspace task registry rooted at `deps.dataDir`.
 *
 * Persistence model: `<dataDir>/<sha256(workspace)[0:16]>/state.json` is the
 * authority, written atomically (tmp file + rename) on every state transition
 * so a host crash at any point leaves either the old or the new state, never
 * a torn one. The workspace is `path.resolve`d before hashing so the same
 * directory reached via different spellings lands in one bucket. Reads treat
 * a missing or unparseable file as an empty workspace: a corrupted state file
 * must degrade to "no tasks known", not to a host route that throws.
 *
 * Process reaping deliberately polls instead of listening for child 'exit'
 * events: the SpawnFn abstraction returns only a pid (no ChildProcess handle,
 * see spawn.ts for why), and detached tasks can equally be killed from
 * outside the host, which an exit event would miss anyway. The poll probes
 * `process.kill(pid, 0)` per live task and lands terminal statuses: a task
 * that was asked to stop becomes `finished`, a task that died on its own
 * becomes `failed`; the exit code is unknowable through signal 0, so it is
 * recorded as null either way (shared.ts documents pid as null once reaped,
 * for the same recycle-safety reason).
 *
 * Timers: the reap interval and every stop-grace timer are created `unref`ed
 * so they never keep the host process alive on their own, and `dispose`
 * clears them all plus every open log fd. The host plugin calls `dispose` on
 * unload; after it, no timer may touch task state again.
 */
export async function createRegistry(deps: RegistryDeps): Promise<Registry> {
  const kill = deps.killFn ?? defaultKillFn;
  const stopGraceMs = deps.stopGraceMs ?? 5000;
  const reapIntervalMs = deps.reapIntervalMs ?? 1500;

  const states = new Map<string, WorkspaceState>();
  const fds = new Map<string, number>();
  const graceTimers = new Map<string, NodeJS.Timeout>();

  async function loadState(hash: string): Promise<WorkspaceState> {
    // Fresh array per call: this object is pushed into and cached, so sharing
    // a module-level empty state would leak every task across workspaces.
    try {
      const raw = await readFile(path.join(deps.dataDir, hash, "state.json"), "utf8");
      const parsed = JSON.parse(raw) as WorkspaceState;
      if (!Array.isArray(parsed.tasks) || typeof parsed.seq !== "number") {
        return { tasks: [], seq: 0 };
      }
      return parsed;
    } catch {
      return { tasks: [], seq: 0 };
    }
  }

  async function getState(workspace: string): Promise<{ hash: string; state: WorkspaceState }> {
    const hash = workspaceHashOf(workspace);
    let state = states.get(hash);
    if (state === undefined) {
      state = await loadState(hash);
      states.set(hash, state);
    }
    return { hash, state };
  }

  async function persist(hash: string, state: WorkspaceState): Promise<void> {
    const dir = path.join(deps.dataDir, hash);
    await mkdir(dir, { recursive: true });
    const tmp = path.join(dir, `state.json.${process.pid}.tmp`);
    await writeFile(tmp, JSON.stringify(state), "utf8");
    await rename(tmp, path.join(dir, "state.json"));
  }

  async function closeLogFd(key: string): Promise<void> {
    const fd = fds.get(key);
    if (fd === undefined) return;
    fds.delete(key);
    await closeFd(fd).catch(() => undefined);
  }

  function clearGraceTimer(key: string): void {
    const timer = graceTimers.get(key);
    if (timer === undefined) return;
    graceTimers.delete(key);
    clearTimeout(timer);
  }

  /**
   * Land a dead task on its terminal status. `stopping` means the death was
   * requested, so it reads as `finished`; `running` means the process died
   * without being asked (crashed or killed externally), which is a `failed`.
   */
  function finalizeDeadTask(task: RepoTask): void {
    task.status = task.status === "stopping" ? "finished" : "failed";
    task.finishedAt = deps.now();
    task.exitCode = null;
    task.pid = null;
  }

  async function start(args: {
    workspace: string;
    pkgPath: string;
    script: string;
    command: string;
    pm: PmName;
  }): Promise<
    { ok: true; task: RepoTask } | { ok: false; code: "already-running"; message: string }
  > {
    const { hash, state } = await getState(args.workspace);
    const duplicate = state.tasks.find(
      (task) =>
        task.pkgPath === args.pkgPath &&
        task.script === args.script &&
        (task.status === "running" || task.status === "stopping"),
    );
    if (duplicate !== undefined) {
      return {
        ok: false,
        code: "already-running",
        message: `task ${duplicate.id} already runs ${args.pkgPath}/${args.script}`,
      };
    }

    const seq = state.seq + 1;
    const id = `${slugify(args.pkgPath)}-${slugify(args.script)}-${String(seq).padStart(4, "0")}`;
    const dir = path.join(deps.dataDir, hash);
    await mkdir(dir, { recursive: true });
    const logPath = path.join(dir, `${id}.log`);

    let spawned: SpawnResult;
    try {
      spawned = await deps.spawnFn({
        pm: args.pm,
        dir: spawnDir(args.workspace, args.pkgPath, args.pm),
        script: args.script,
        command: args.command,
        logPath,
      });
    } catch (err) {
      // The task never entered the roster, so its log placeholder must not
      // linger either; the error propagates and the route layer maps it to 500.
      await rm(logPath, { force: true });
      throw err;
    }

    fds.set(ledgerKey(args.workspace, id), spawned.logFd);
    const task: RepoTask = {
      id,
      workspace: args.workspace,
      pkgPath: args.pkgPath,
      script: args.script,
      command: args.command,
      status: "running",
      pid: spawned.pid,
      startedAt: deps.now(),
      finishedAt: null,
      exitCode: null,
      logBytes: 0,
    };
    state.tasks.push(task);
    state.seq = seq;
    await persist(hash, state);
    return { ok: true, task };
  }

  async function stop(args: {
    workspace: string;
    taskId: string;
  }): Promise<
    { ok: true; task: RepoTask } | { ok: false; code: "not-found" | "not-running"; message: string }
  > {
    const { hash, state } = await getState(args.workspace);
    const task = state.tasks.find((candidate) => candidate.id === args.taskId);
    if (task === undefined) {
      return { ok: false, code: "not-found", message: `no task ${args.taskId} in ${args.workspace}` };
    }
    if (task.status === "finished" || task.status === "failed") {
      return { ok: false, code: "not-running", message: `task ${task.id} already ${task.status}` };
    }
    if (task.status === "stopping") {
      // Idempotent re-stop: the SIGTERM and the grace timer are already in
      // flight, and re-arming either would only race the first attempt.
      return { ok: true, task };
    }

    task.status = "stopping";
    await persist(hash, state);
    if (task.pid !== null) kill(task.pid, "SIGTERM");

    const key = ledgerKey(args.workspace, args.taskId);
    const timer = setTimeout(() => {
      graceTimers.delete(key);
      const current = states.get(hash)?.tasks.find((candidate) => candidate.id === args.taskId);
      if (current === undefined || current.status !== "stopping" || current.pid === null) return;
      // Still stopping after the grace window: the polite signal failed, so
      // escalate. The terminal status itself is the reap poll's job, not this
      // timer's; a SIGKILL also gives no exit code through signal 0.
      kill(current.pid, "SIGKILL");
    }, stopGraceMs);
    timer.unref();
    graceTimers.set(key, timer);

    return { ok: true, task };
  }

  async function list(workspace: string): Promise<RepoTask[]> {
    const { state } = await getState(workspace);
    return [...state.tasks];
  }

  async function get(workspace: string, taskId: string): Promise<RepoTask | undefined> {
    const { state } = await getState(workspace);
    return state.tasks.find((task) => task.id === taskId);
  }

  /**
   * Poll every loaded workspace for dead pids and persist the terminal
   * transitions. Only workspaces this registry instance has touched are
   * cached, so reaping covers exactly what current routes care about; a
   * workspace last active before a host restart is reaped as soon as any
   * route loads it again (the client polls the roster, so that happens on
   * the first paint after restart).
   */
  async function reap(): Promise<void> {
    for (const [hash, state] of states) {
      let changed = false;
      for (const task of state.tasks) {
        if ((task.status !== "running" && task.status !== "stopping") || task.pid === null) continue;
        if (isAlive(task.pid)) continue;
        finalizeDeadTask(task);
        clearGraceTimer(ledgerKey(task.workspace, task.id));
        await closeLogFd(ledgerKey(task.workspace, task.id));
        changed = true;
      }
      if (changed) await persist(hash, state);
    }
  }

  const reapTimer = setInterval(() => {
    void reap().catch(() => undefined);
  }, reapIntervalMs);
  reapTimer.unref();

  async function dispose(): Promise<void> {
    clearInterval(reapTimer);
    for (const timer of graceTimers.values()) clearTimeout(timer);
    graceTimers.clear();
    await Promise.all([...fds.keys()].map((key) => closeLogFd(key)));
  }

  return { start, stop, list, get, dispose };
}
