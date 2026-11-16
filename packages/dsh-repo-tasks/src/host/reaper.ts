import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { RepoTask, WorkspaceState } from "../shared.ts";

/**
 * Injectable seams of the reaper. Pure probes only: `isAlive` answers pid
 * liveness, `now` stamps `finishedAt`. Tests drive both so re-adopt outcomes
 * stay deterministic without real processes or wall-clock waits.
 */
export interface ReaperDeps {
  isAlive: (pid: number) => boolean;
  now: () => number;
}

export interface ReconcileResult {
  /**
   * Live tasks that stay `running`: re-adopt counted them back into the
   * roster the registry keeps managing. A live `stopping` task is
   * deliberately not adopted, it is already on its way out and the reap
   * poll owns its terminal transition.
   */
  adopted: number;
  /** Dead tasks landed on their terminal status this pass. */
  finalized: number;
  /**
   * `'no-live-tasks'` when the state file holds no running/stopping task
   * at all, so the caller can tell "nothing to do" apart from "everything
   * was finalized this pass". `null` otherwise.
   */
  note: string | null;
}

/**
 * Default liveness probe for route code assembling `ReaperDeps`. Unlike the
 * registry's private probe, this one does not special-case EPERM (slice
 * contract): any throw from signal 0 reads as dead.
 */
export function defaultIsAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

/**
 * Pure half of re-adoption: fold a workspace snapshot forward without
 * touching the input. A task still `running` or `stopping` with a pid is
 * probed once; alive means keep (a detached dev server that survived the
 * host stays the registry's business), dead means land on `finished` and
 * never pretend it is still alive. Both branches take the same terminal
 * status on purpose: the signal-0 probe cannot tell a natural exit from a
 * crash (exitCode stays null either way), and the acceptance contract
 * prefers the truthful `finished` over a guessed `failed`. `pid` is always
 * nulled on finalize: the recycle-safety contract from shared.ts forbids
 * holding a dead pid.
 */
export function reconcileState(
  state: WorkspaceState,
  deps: ReaperDeps,
): { state: WorkspaceState; result: ReconcileResult } {
  let adopted = 0;
  let finalized = 0;
  const hasLiveTask = state.tasks.some(
    (task) => task.status === "running" || task.status === "stopping",
  );

  const tasks = state.tasks.map((task): RepoTask => {
    if ((task.status !== "running" && task.status !== "stopping") || task.pid === null) {
      return task;
    }
    if (deps.isAlive(task.pid)) {
      if (task.status === "running") adopted += 1;
      return task;
    }
    finalized += 1;
    return {
      ...task,
      status: "finished",
      finishedAt: deps.now(),
      exitCode: null,
      pid: null,
    };
  });

  return {
    state: { tasks, seq: state.seq },
    result: { adopted, finalized, note: hasLiveTask ? null : "no-live-tasks" },
  };
}

/**
 * Re-adopt one workspace's on-disk state after a host restart.
 *
 * Disk truth after a crash: a task still marked `running` splits into two
 * camps. Its detached process survived the host (the dev server started
 * before the crash): keep it `running`, pid and all, and let the registry's
 * reap poll keep managing it. Or the process is gone: land it on `finished`
 * and never pretend it is still alive. A live `stopping`
 * task also stays as-is, its SIGKILL grace timer died with the old host and
 * the reap poll covers the fallback.
 *
 * Read failures degrade to an empty state instead of throwing, matching
 * the registry's load discipline: a missing file reads as `'no-state-file'`,
 * any other read, parse or shape failure as `'corrupt-state'`. The empty
 * result is returned without writing, so a corrupt file keeps its evidence
 * for human triage instead of being overwritten by an empty roster.
 */
export async function reconcileWorkspace(
  dataDir: string,
  workspaceHash: string,
  deps: ReaperDeps,
): Promise<{ state: WorkspaceState; result: ReconcileResult }> {
  const dir = path.join(dataDir, workspaceHash);
  const file = path.join(dir, "state.json");

  let state: WorkspaceState;
  try {
    const parsed: unknown = JSON.parse(await readFile(file, "utf8"));
    if (typeof parsed !== "object" || parsed === null) return emptyResult("corrupt-state");
    const candidate = parsed as Partial<WorkspaceState>;
    if (!Array.isArray(candidate.tasks) || typeof candidate.seq !== "number") {
      return emptyResult("corrupt-state");
    }
    state = candidate as WorkspaceState;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return emptyResult("no-state-file");
    return emptyResult("corrupt-state");
  }

  const reconciled = reconcileState(state, deps);
  await mkdir(dir, { recursive: true });
  const tmp = path.join(dir, `state.json.${process.pid}.tmp`);
  await writeFile(tmp, JSON.stringify(reconciled.state), "utf8");
  await rename(tmp, file);
  return reconciled;
}

function emptyResult(note: string): { state: WorkspaceState; result: ReconcileResult } {
  return {
    state: { tasks: [], seq: 0 },
    result: { adopted: 0, finalized: 0, note },
  };
}
