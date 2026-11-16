/**
 * The client half's read of the host's five repo-tasks routes.
 *
 * Same contract as the term-dock scope client: same-origin relative paths (the
 * GUI port changes on every host boot), every answer validated against the
 * shared wire shape before it is believed, and every failure — transport,
 * non-2xx, unparseable JSON, shape mismatch, abort — collapsing to the same
 * `undefined` so the component can treat "the host cannot answer" as one
 * state. A header control must degrade to an explainable empty state, never
 * wedge on a malformed envelope.
 */
import {
  ROUTE_PREFIX,
  isPackageKind,
  isPmName,
  isTaskStatus,
  type OutputResponse,
  type RosterResponse,
  type ScriptsResponse,
  type StartRequest,
  type StartResponse,
  type StopRequest,
  type StopResponse,
} from "../shared.ts";

/** Narrow an untrusted value to the `RepoTask` wire record. */
function isRepoTask(value: unknown): boolean {
  if (value === null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  if (typeof record.id !== "string" || record.id === "") return false;
  if (typeof record.workspace !== "string") return false;
  if (typeof record.pkgPath !== "string") return false;
  if (typeof record.script !== "string") return false;
  if (typeof record.command !== "string") return false;
  if (!isTaskStatus(record.status)) return false;
  if (record.pid !== null && typeof record.pid !== "number") return false;
  if (typeof record.startedAt !== "number") return false;
  if (record.finishedAt !== null && typeof record.finishedAt !== "number") return false;
  if (record.exitCode !== null && typeof record.exitCode !== "number") return false;
  return typeof record.logBytes === "number";
}

/** The error member every response union in shared.ts carries. */
function isErrorMember(value: unknown): boolean {
  if (value === null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return record.ok === false && typeof record.code === "string" && typeof record.message === "string";
}

/** Whether a value is the local task file's reported status. */
function isLocalTasksStatus(value: unknown): boolean {
  if (value === null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  if (typeof record.path !== "string") return false;
  if (record.state !== "absent" && record.state !== "loaded" && record.state !== "invalid") return false;
  return record.message === undefined || typeof record.message === "string";
}

/** Whether a parsed body is a ScriptsResponse; the wire is not trusted. */
export function isScriptsResponse(value: unknown): value is ScriptsResponse {
  if (isErrorMember(value)) return true;
  if (value === null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  if (record.ok !== true) return false;
  if (typeof record.workspace !== "string") return false;
  if (!isLocalTasksStatus(record.localTasks)) return false;
  if (!Array.isArray(record.packages)) return false;
  return record.packages.every((pkg) => {
    if (pkg === null || typeof pkg !== "object") return false;
    const entry = pkg as Record<string, unknown>;
    if (typeof entry.pkgPath !== "string" || !isPackageKind(entry.kind) || !isPmName(entry.pm)) return false;
    if (!Array.isArray(entry.scripts)) return false;
    return entry.scripts.every((script) => {
      if (script === null || typeof script !== "object") return false;
      const item = script as Record<string, unknown>;
      return typeof item.script === "string" && typeof item.command === "string";
    });
  });
}

/** Whether a parsed body is a RosterResponse. */
export function isRosterResponse(value: unknown): value is RosterResponse {
  if (isErrorMember(value)) return true;
  if (value === null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  if (record.ok !== true) return false;
  if (typeof record.workspace !== "string") return false;
  return Array.isArray(record.tasks) && record.tasks.every(isRepoTask);
}

/** Whether a parsed body is a StartResponse. */
export function isStartResponse(value: unknown): value is StartResponse {
  if (isErrorMember(value)) return true;
  if (value === null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return record.ok === true && isRepoTask(record.task);
}

/** Whether a parsed body is a StopResponse. */
export function isStopResponse(value: unknown): value is StopResponse {
  return isStartResponse(value);
}

/** Whether a parsed body is an OutputResponse. */
export function isOutputResponse(value: unknown): value is OutputResponse {
  if (isErrorMember(value)) return true;
  if (value === null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    record.ok === true &&
    typeof record.taskId === "string" &&
    typeof record.after === "number" &&
    typeof record.chunk === "string" &&
    typeof record.logBytes === "number" &&
    isTaskStatus(record.status)
  );
}

/** The five repo-tasks routes as one injectable face. */
export interface RepoTasksApi {
  /** Enumerate the workspace's runnable package scripts. */
  scripts(sessionId: string, signal?: AbortSignal): Promise<ScriptsResponse | undefined>;
  /** Snapshot the workspace's tracked tasks. */
  roster(workspace: string, signal?: AbortSignal): Promise<RosterResponse | undefined>;
  /** Start one workspace script as a tracked task. */
  start(body: StartRequest, signal?: AbortSignal): Promise<StartResponse | undefined>;
  /** Request one tracked task stop. */
  stop(body: StopRequest, signal?: AbortSignal): Promise<StopResponse | undefined>;
  /** Read the log slice appended after a byte cursor. */
  output(workspace: string, taskId: string, after: number, signal?: AbortSignal): Promise<OutputResponse | undefined>;
}

/**
 * Fetch one relative path, validating the parsed body before handing it back.
 * Any deviation from a well-formed answer is the same outcome: undefined.
 */
async function request<T>(
  fetchImpl: typeof fetch,
  path: string,
  init: RequestInit | undefined,
  isT: (value: unknown) => value is T,
): Promise<T | undefined> {
  try {
    const response = await fetchImpl(path, init);
    if (!response.ok) return undefined;
    const body: unknown = await response.json();
    return isT(body) ? body : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Build the HTTP face over the host routes.
 * @param fetchImpl - the fetch to use; injectable for tests.
 */
export function createRepoTasksApi(fetchImpl: typeof fetch = fetch): RepoTasksApi {
  return {
    scripts(sessionId, signal) {
      if (sessionId.trim() === "") return Promise.resolve(undefined);
      const query = new URLSearchParams({ sessionId }).toString();
      return request(fetchImpl, `${ROUTE_PREFIX}/scripts?${query}`, { signal }, isScriptsResponse);
    },
    roster(workspace, signal) {
      if (workspace.trim() === "") return Promise.resolve(undefined);
      const query = new URLSearchParams({ workspace }).toString();
      return request(fetchImpl, `${ROUTE_PREFIX}/roster?${query}`, { signal }, isRosterResponse);
    },
    start(body, signal) {
      return request(
        fetchImpl,
        `${ROUTE_PREFIX}/start`,
        {
          method: "POST",
          signal,
          headers: { "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify(body),
        },
        isStartResponse,
      );
    },
    stop(body, signal) {
      return request(
        fetchImpl,
        `${ROUTE_PREFIX}/stop`,
        {
          method: "POST",
          signal,
          headers: { "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify(body),
        },
        isStopResponse,
      );
    },
    output(workspace, taskId, after, signal) {
      if (workspace.trim() === "") return Promise.resolve(undefined);
      const query = new URLSearchParams({ workspace, taskId, after: String(after) }).toString();
      return request(fetchImpl, `${ROUTE_PREFIX}/output?${query}`, { signal }, isOutputResponse);
    },
  };
}
