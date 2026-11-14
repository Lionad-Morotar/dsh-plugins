/**
 * Shared contract between the host half and the client half of dsh-repo-tasks.
 *
 * This file is the only code both halves import: the host half serves it over
 * HTTP, the client half fetches it, and neither can see the other's module
 * graph. Every shape here is a wire shape first, so fields exist because a
 * fetch, a poll or a UI state needs them, not because the domain has them.
 */

/**
 * The loader keys the client factory by this id and the host row re-exports it;
 * one constant so the two halves can never disagree about who they are.
 */
export const PACKAGE_NAME = "dsh-repo-tasks";

/**
 * Every host route hangs under this prefix. Shared because the client builds
 * fetch URLs from it and has no other channel to discover where the host
 * mounted its routes.
 */
export const ROUTE_PREFIX = "/repo-tasks/api";

/**
 * Task lifecycle, in the order a task can visit them.
 *
 * `stopping` is its own state (not just `running` with a flag) because SIGTERM
 * gives no exit code until the process actually dies: the UI must show "stop
 * requested" as distinct from "stopped" or the user reads a still-running task
 * as unresponsive to the stop click.
 */
export type TaskStatus = "running" | "stopping" | "finished" | "failed";

/**
 * Runtime table of every TaskStatus literal. The guard below derives from this
 * array so the union type and the runtime check cannot drift apart.
 */
export const TASK_STATUSES = ["running", "stopping", "finished", "failed"] as const;

/**
 * Narrow an untrusted value (route input, stored state) to TaskStatus. Exists
 * because task status crosses a process boundary on every poll; the host
 * validates what it returns and the client validates what it renders.
 */
export function isTaskStatus(value: unknown): value is TaskStatus {
  return typeof value === "string" && (TASK_STATUSES as readonly string[]).includes(value);
}

/**
 * One tracked task, flat because it is a wire record polled whole by the
 * client. `pid` is null once the process is reaped: keeping the last pid would
 * invite the client to signal a pid the OS may have recycled. `logBytes` is the
 * truncation-safe cursor the client polls output with: bytes, not lines,
 * because a task may emit partial lines or non-UTF-8 runs.
 */
export interface RepoTask {
  id: string;
  workspace: string;
  pkgPath: string;
  script: string;
  command: string;
  status: TaskStatus;
  pid: number | null;
  startedAt: number;
  finishedAt: number | null;
  exitCode: number | null;
  logBytes: number;
}

/**
 * Per-workspace roster snapshot. `seq` is a monotonic version: the client
 * keeps a copy between polls and needs to tell "roster changed" apart from
 * "same roster re-sent", and comparing deep task arrays on every poll is
 * wasted work the host can settle with one counter.
 */
export interface WorkspaceState {
  tasks: RepoTask[];
  seq: number;
}

/**
 * Package managers the script probe recognises, plus `shell` for tasks that
 * declare a raw command line instead of an npm script. The value decides the
 * run prefix (`pnpm run` / `npm run` / `yarn` / no prefix at all), so it is
 * part of the contract rather than a display string: the host runs what the
 * client showed.
 */
export type PmName = "pnpm" | "npm" | "yarn" | "shell";

/** Runtime table of every PmName literal, same drift-proof pattern as TASK_STATUSES. */
export const PM_NAMES = ["pnpm", "npm", "yarn", "shell"] as const;

/** Narrow an untrusted value (route output) to PmName. */
export function isPmName(value: unknown): value is PmName {
  return typeof value === "string" && (PM_NAMES as readonly string[]).includes(value);
}

/**
 * How a package sits in the workspace tree. `root` is the workspace's own
 * package.json, `workspace` a pnpm-workspace.yaml member, `submodule` a git
 * submodule root (its own repo, possibly with its own workspace members),
 * `local` a task declared in the workspace's own local task file rather than
 * in any package.json. The client builds the collapsible tree from pkgPath
 * ancestry and uses the kind only for the submodule badge, so the host must
 * report what the filesystem said, not what the directory name suggests.
 */
export type PackageKind = "root" | "workspace" | "submodule" | "local";

/** Runtime table of every PackageKind literal, same drift-proof pattern as TASK_STATUSES. */
export const PACKAGE_KINDS = ["root", "workspace", "submodule", "local"] as const;

/** Narrow an untrusted value (route output) to PackageKind. */
export function isPackageKind(value: unknown): value is PackageKind {
  return typeof value === "string" && (PACKAGE_KINDS as readonly string[]).includes(value);
}

/**
 * One runnable script from one workspace package. `pkgPath` is relative to the
 * workspace root with "." for the root so the same value renders in the UI and
 * resolves on the host without a second mapping. `command` is the raw
 * `scripts[script]` text: the UI shows exactly what will execute, and the
 * StartResponse echoes it so a clicked row can be verified against the roster.
 * `pm` is per package, not per workspace, because a monorepo can mix package
 * managers across its packages.
 */
export interface ScriptEntry {
  pkgPath: string;
  script: string;
  command: string;
  pm: PmName;
}

/**
 * Where a workspace keeps its hand-written tasks. Fixed and relative on
 * purpose: the file travels with the repo, so a teammate who clones it gets
 * the same task list, and the host never has to ask the client where to look.
 */
export const LOCAL_TASKS_RELATIVE_PATH = ".dsh/repo-tasks/repo-tasks.local.json";

/**
 * One task declared in the local task file. `command` is a raw command line
 * run by the shell, not an npm script name: these entries exist precisely for
 * the things a package.json cannot express (a one-off migration, a docker
 * compose up, a script in a package that has no manifest).
 */
export interface LocalTaskEntry {
  name: string;
  command: string;
  description?: string;
}

/**
 * Whether the workspace's local task file could be used. `path` is always the
 * fixed relative path so the client can render it without a second source of
 * truth. `invalid` carries one readable reason and no tasks: the file is read
 * as an atomic unit, so a single bad entry means the user gets an explanation
 * instead of a silently shortened list they would have to diff by hand.
 */
export interface LocalTasksStatus {
  path: string;
  state: "absent" | "loaded" | "invalid";
  message?: string;
}

/**
 * Answer to "what can I run here". The union keeps failure modes explicit: a
 * workspace that is not a repo, or whose package.json cannot be read, answers
 * `ok: false` with a stable `code` the client can branch on, instead of a
 * status the client has to guess. `workspace` is echoed back so one route can
 * serve a client that wants to confirm the snapshot is about the workspace it
 * thinks it asked about.
 *
 * `localTasks` rides the ok branch rather than the package list because the
 * file's state is reported, not its contents: a broken local task file must
 * not take the whole script list down with it, and the client needs to say
 * "your file is wrong, here is why" next to scripts that still work.
 */
export type ScriptsResponse =
  | {
      ok: true;
      workspace: string;
      packages: Array<{
        pkgPath: string;
        kind: PackageKind;
        pm: PmName;
        scripts: Array<{ script: string; command: string }>;
      }>;
      localTasks: LocalTasksStatus;
    }
  | { ok: false; code: string; message: string };

/**
 * Answer to "what is running now". Same union shape and same echo rationale as
 * ScriptsResponse; the two share the error half so client error handling is
 * one code path.
 */
export type RosterResponse =
  | { ok: true; workspace: string; tasks: RepoTask[] }
  | { ok: false; code: string; message: string };

/**
 * Start a script as a tracked task. Only the workspace-relative coordinates
 * are sent: the client never invents a command line, the host re-reads
 * `scripts[script]` from disk at start time, so a client holding a stale
 * ScriptsResponse cannot run something the package no longer declares.
 */
export interface StartRequest {
  workspace: string;
  pkgPath: string;
  script: string;
}

/**
 * Answer to a start request. `already-running` and `unknown-script` are
 * first-class codes because the header UI's main job is to explain why a click
 * did nothing; folding them into a generic failure would push that explanation
 * into prose the client cannot branch on.
 */
export type StartResponse =
  | { ok: true; task: RepoTask }
  | {
      ok: false;
      code: "already-running" | "unknown-script" | "bad-request" | string;
      message: string;
    };

/**
 * Stop one tracked task. The id is the only coordinate because a task already
 * knows its workspace: taking workspace again would let a client send a pair
 * that disagrees and force the host to arbitrate.
 */
export interface StopRequest {
  workspace: string;
  taskId: string;
}

/** Answer to a stop request. */
export type StopResponse =
  | { ok: true; task: RepoTask }
  | { ok: false; code: string; message: string };

/**
 * Incremental output slice for log tailing. `after` is a byte cursor and
 * `chunk` is everything written after it, so a poller that only tracks
 * `logBytes` never loses a partial line and never re-downloads the log.
 * `status` rides along because the poller's other question, "may I stop
 * polling now", is answered by the task state, not by an empty chunk: a
 * finished task can still have unread output buffered.
 */
export type OutputResponse =
  | {
      ok: true;
      taskId: string;
      after: number;
      chunk: string;
      logBytes: number;
      status: TaskStatus;
    }
  | { ok: false; code: string; message: string };
