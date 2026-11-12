import { spawn } from "node:child_process";
import { close, open } from "node:fs";
import type { PmName } from "../shared.ts";

/**
 * Handle to a spawned task: the OS pid plus the raw fd of the append-only log
 * file. Ownership of the fd moves to the caller (the registry keeps an fd
 * ledger and closes it when the task reaches a terminal status); spawnTask
 * never closes it on the success path.
 */
export interface SpawnResult {
  pid: number;
  logFd: number;
}

/**
 * Indirection over process spawning so the registry can run against a fake in
 * tests: detached children survive vitest teardown, so no test may spawn a
 * real process and every test injects a fake here instead.
 */
export type SpawnFn = (args: {
  pm: PmName;
  dir: string;
  script: string;
  logPath: string;
}) => Promise<SpawnResult>;

/**
 * Run argv per package manager; the directory-prefix flag differs per pm and
 * a wrong one silently runs the script in the wrong directory. Yarn is routed
 * to classic syntax (`--cwd` + `run`) because that is the dialect the
 * lockfile probe in scripts.ts recognises; yarn berry is out of scope by
 * README boundary.
 */
export function pmRunArgs(pm: PmName, dir: string, script: string): string[] {
  switch (pm) {
    case "pnpm":
      return ["-C", dir, "run", script];
    case "npm":
      return ["--prefix", dir, "run", script];
    case "yarn":
      return ["--cwd", dir, "run", script];
  }
}

function openAppend(file: string): Promise<number> {
  return new Promise((resolve, reject) => {
    open(file, "a", (err, fd) => (err ? reject(err) : resolve(fd)));
  });
}

function closeQuietly(fd: number): Promise<void> {
  return new Promise((resolve) => {
    close(fd, () => resolve());
  });
}

/**
 * Spawn one npm script as a tracked background task: argv-only (no shell), cwd
 * inside the target package, stdout/stderr appended into `logPath`, stdin
 * wired to /dev/null so the child never holds the host's stdin open
 * (background-stdin-devnull-eof).
 *
 * `detached: true` plus `unref()` decouples the child from the host's
 * lifecycle: the child is re-parented out of the host process group and the
 * host drops its last reference, so a host crash or plugin reload never takes
 * running tasks down with it. That decoupling is the mechanism that lets repo
 * tasks survive host restarts; the registry re-attaches to them later purely
 * by pid, which is why only the pid (no ChildProcess handle) crosses the
 * SpawnFn boundary.
 *
 * Spawn failures split in two: synchronous throws (e.g. bad fd) close the log
 * fd and rethrow; asynchronous 'error' events (e.g. the pm binary missing)
 * are swallowed here because an unlistened 'error' event would surface as an
 * uncaughtException in the host. The dead pid is not lost: the registry's
 * liveness probe observes the pid vanish and lands the task in 'failed' on
 * its own, within one reap interval.
 */
export const spawnTask: SpawnFn = async ({ pm, dir, script, logPath }) => {
  const logFd = await openAppend(logPath);
  try {
    const child = spawn(pm, pmRunArgs(pm, dir, script), {
      cwd: dir,
      env: process.env,
      detached: true,
      stdio: ["ignore", logFd, logFd],
    });
    child.on("error", () => undefined);
    child.unref();
    if (child.pid === undefined) throw new Error(`spawned ${pm} without a pid`);
    return { pid: child.pid, logFd };
  } catch (err) {
    await closeQuietly(logFd);
    throw err;
  }
};
