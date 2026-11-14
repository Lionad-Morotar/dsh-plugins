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
 *
 * `command` is the raw command line a local task declares. It is only read for
 * `pm: "shell"`; package scripts run by name through their package manager.
 */
export type SpawnFn = (args: {
  pm: PmName;
  dir: string;
  script: string;
  command: string;
  logPath: string;
}) => Promise<SpawnResult>;

/**
 * Whether this host is Windows. A module constant because the answer cannot
 * change while the process lives, and the argv/bin helpers take it as a
 * parameter so both branches stay testable on either platform.
 */
const IS_WINDOWS = process.platform === "win32";

/**
 * The executable to spawn for one task. Package managers are spawned by their
 * own name (resolved on PATH); a local task is handed to the platform shell,
 * which is the only way a raw command line with pipes, `&&` or quoting works.
 * @param pm - the runner kind.
 * @param isWindows - platform flag, injected so tests cover both branches.
 */
export function spawnBin(pm: PmName, isWindows: boolean): string {
  if (pm !== "shell") return pm;
  return isWindows ? "cmd.exe" : "/bin/sh";
}

/**
 * Run argv per package manager; the directory-prefix flag differs per pm and
 * a wrong one silently runs the script in the wrong directory. Yarn is routed
 * to classic syntax (`--cwd` + `run`) because that is the dialect the
 * lockfile probe in scripts.ts recognises; yarn berry is out of scope by
 * README boundary.
 *
 * Boundary between the two input kinds, which is why they share one function:
 * package scripts stay argv-only (`-C dir run script`, no shell), so nothing a
 * client sends can ever be interpreted by a shell. The `shell` arm is the one
 * exception, and it is not reachable from a request: it exists for commands
 * read out of the workspace's own local task file, which is a git-ignored file
 * the user writes by hand. `command` is passed as a single argv element, never
 * interpolated into a larger string, so the shell sees exactly what the file
 * declared and nothing else.
 * @param pm - the runner kind.
 * @param dir - package directory, unused by the shell arm.
 * @param script - npm script name, unused by the shell arm.
 * @param command - raw command line, read only by the shell arm.
 * @param isWindows - platform flag, injected so tests cover both branches.
 */
export function pmRunArgs(pm: PmName, dir: string, script: string, command: string, isWindows: boolean): string[] {
  switch (pm) {
    case "pnpm":
      return ["-C", dir, "run", script];
    case "npm":
      return ["--prefix", dir, "run", script];
    case "yarn":
      return ["--cwd", dir, "run", script];
    case "shell":
      // `/d` skips cmd's AutoRun commands and `/s` keeps the quoted command
      // intact as one argument; without both, a command containing quotes is
      // re-parsed by cmd and can lose its tail.
      return isWindows ? ["/d", "/s", "/c", command] : ["-c", command];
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
 * Spawn one task as a tracked background task: argv-only for package scripts
 * (no shell), cwd inside the target package, stdout/stderr appended into
 * `logPath`, stdin wired to /dev/null so the child never holds the host's
 * stdin open (background-stdin-devnull-eof).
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
export const spawnTask: SpawnFn = async ({ pm, dir, script, command, logPath }) => {
  const logFd = await openAppend(logPath);
  try {
    const bin = spawnBin(pm, IS_WINDOWS);
    const child = spawn(bin, pmRunArgs(pm, dir, script, command, IS_WINDOWS), {
      cwd: dir,
      env: process.env,
      detached: true,
      stdio: ["ignore", logFd, logFd],
    });
    child.on("error", () => undefined);
    child.unref();
    if (child.pid === undefined) throw new Error(`spawned ${bin} without a pid`);
    return { pid: child.pid, logFd };
  } catch (err) {
    await closeQuietly(logFd);
    throw err;
  }
};
