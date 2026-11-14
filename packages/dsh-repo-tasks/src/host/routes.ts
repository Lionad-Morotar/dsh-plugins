/**
 * The five repo-tasks routes: scripts / roster / start / stop / output.
 *
 * Dispatch is split from transport, same as the workbench's other host halves
 * (term-dock routes): each handler is a pure function from a request
 * descriptor to a status plus a shared.ts wire body, so the whitelist, the
 * re-adopt ordering and every error branch are testable without a live
 * server. The prefix registration below is a thin adapter that only reads a
 * request body, calls one handler and serialises the result.
 *
 * Nothing here throws: the one guard around each handler maps any dep failure
 * to the shared error envelope, because a route that 500s by accident would
 * make the client poll a dead URL instead of degrading to an explainable
 * state.
 */
import { createHash } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";

import {
  ROUTE_PREFIX,
  type LocalTasksStatus,
  type OutputResponse,
  type RosterResponse,
  type ScriptsResponse,
  type StartResponse,
  type StopResponse,
} from "../shared.ts";
import type { Registry } from "./registry.ts";
import type { EnumeratedPackage } from "./scripts.ts";

/** Structural slice of the webServer service. */
export interface WebServerFace {
  register(route: {
    readonly kind: "exact" | "prefix";
    readonly path: string;
    readonly handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void>;
  }): () => void;
}

/**
 * Everything the routes need from the host-half assembly. All seams are
 * injected because every one of them crosses a process or disk boundary:
 * registry (spawn/pid state), script enumeration (package.json reads),
 * session resolution (host session store), re-adoption (pid liveness probes)
 * and log reads (open file descriptors). The slice-6 assembly wires the real
 * ones; tests inject fakes and assert call order through them.
 */
export interface RouteDeps {
  registry: Pick<Registry, "start" | "stop" | "list" | "get">;
  /**
   * Everything runnable in one workspace: package scripts plus the synthetic
   * local package. Injected rather than imported for the same reason as the
   * other seams, and because both `/scripts` and `/start` must read the same
   * source: start re-reads it so a click cannot run a task the file no longer
   * declares.
   */
  collectPackages: (root: string) => Promise<{ packages: EnumeratedPackage[]; localTasks: LocalTasksStatus }>;
  resolveWorkspace: (
    sessionId: string,
  ) => Promise<{ workspace: string; workspaceHash: string } | undefined>;
  reconcile: (workspaceHash: string) => Promise<unknown>;
  readLog: (
    workspaceHash: string,
    taskId: string,
    after: number,
  ) => Promise<{ chunk: string; logBytes: number } | undefined>;
  /** Reserved for cache-control decisions on the output route; optional. */
  now?: () => number;
}

/** One request, as the pure handlers see it. `body` carries raw JSON for POST routes. */
export interface RouteRequest {
  readonly method: string;
  readonly url: string;
  readonly body?: string;
}

type RouteResult =
  | { status: number; body: ScriptsResponse }
  | { status: number; body: RosterResponse }
  | { status: number; body: StartResponse }
  | { status: number; body: StopResponse }
  | { status: number; body: OutputResponse };

/**
 * Build one failure result. The cast is sound because every response union in
 * shared.ts carries an `{ ok: false; code: string; message: string }` member;
 * keeping that invariant is what lets one helper serve all five routes.
 */
function fail<T>(status: number, code: string, message: string): { status: number; body: T } {
  return { status, body: { ok: false, code, message } as T };
}

/**
 * Run one handler body, mapping any dep throw to the 500 envelope. Route code
 * must never propagate an exception: the adapter has no try/catch of its own,
 * and an unhandled rejection in a prefix handler would take the whole web
 * server down with the route.
 */
async function guard<T>(run: () => Promise<{ status: number; body: T }>): Promise<{ status: number; body: T }> {
  try {
    return await run();
  } catch (err) {
    return fail<T>(500, "internal", String(err));
  }
}

/** The route suffix under the prefix, with slashes trimmed. */
function suffixOf(pathname: string): string | undefined {
  if (pathname !== ROUTE_PREFIX && !pathname.startsWith(`${ROUTE_PREFIX}/`)) return undefined;
  return pathname.slice(ROUTE_PREFIX.length).replace(/^\/+/u, "").replace(/\/+$/u, "");
}

/**
 * Hash scheme mirrored from the registry: sha256 of the resolved workspace
 * path, first 16 hex chars, keying both `state.json` and `<taskId>.log` under
 * `<dataDir>/<hash>/`. The route layer recomputes it because `reconcile` and
 * `readLog` key off the hash, not the workspace path; drifting from the
 * registry's scheme would read a neighbour workspace's state.
 */
function workspaceHashOf(workspace: string): string {
  return createHash("sha256").update(path.resolve(workspace)).digest("hex").slice(0, 16);
}

function parseUrl(request: RouteRequest): URL {
  return new URL(request.url, "http://repo-tasks.local");
}

/** Require one non-empty, length-bounded string field out of a JSON body. */
function readStringField(
  record: Record<string, unknown>,
  field: string,
  maxLength: number,
): { value: string } | { error: string } {
  const raw = record[field];
  if (typeof raw !== "string" || raw.trim() === "") {
    return { error: `body field ${field} must be a non-empty string` };
  }
  if (raw.length > maxLength) {
    return { error: `body field ${field} is too long` };
  }
  return { value: raw.trim() };
}

function readBodyObject(body: string | undefined): { record: Record<string, unknown> } | { error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(body ?? "");
  } catch {
    return { error: "body is not valid JSON" };
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return { error: "body must be a JSON object" };
  }
  return { record: parsed as Record<string, unknown> };
}

/**
 * Answer "what can I run here" for one session's workspace. The session id
 * never reaches the filesystem: it only selects a workspace through the
 * injected resolver, and an unresolvable session is a normal 404, not an
 * error, because a session without a cwd is an everyday state (fresh chat,
 * unsaved workspace).
 *
 * The local task file is reported alongside the packages, not merged into
 * them: the synthetic local package carries the runnable rows, while this
 * status lets the client explain a file it had to reject.
 */
export async function handleScriptsRequest(
  deps: RouteDeps,
  request: RouteRequest,
): Promise<{ status: number; body: ScriptsResponse }> {
  return guard(async () => {
    if (request.method.toUpperCase() !== "GET") {
      return fail<ScriptsResponse>(405, "bad-request", `method ${request.method} is not allowed on scripts`);
    }
    const url = parseUrl(request);
    const sessionId = url.searchParams.get("sessionId");
    if (sessionId === null || sessionId.trim() === "") {
      return fail<ScriptsResponse>(400, "bad-request", "sessionId query parameter is required");
    }
    if (sessionId.length > 256) {
      return fail<ScriptsResponse>(400, "bad-request", "sessionId is too long");
    }
    const resolved = await deps.resolveWorkspace(sessionId);
    if (resolved === undefined) {
      return fail<ScriptsResponse>(404, "no-cwd", `session ${sessionId} has no working directory`);
    }
    const collected = await deps.collectPackages(resolved.workspace);
    return {
      status: 200,
      body: {
        ok: true,
        workspace: resolved.workspace,
        packages: collected.packages,
        localTasks: collected.localTasks,
      },
    };
  });
}

/**
 * Answer "what is running now" for one workspace. The re-adopt pass runs
 * before the listing on every roster poll: a host restart orphans on-disk
 * state, and folding dead pids forward here means the first poll after
 * restart self-heals the roster without a dedicated sweep route. The response
 * does not consume the reconcile result on purpose: re-adoption is a
 * side-effect the next roster read observes, not data this answer reports.
 */
export async function handleRosterRequest(
  deps: RouteDeps,
  request: RouteRequest,
): Promise<{ status: number; body: RosterResponse }> {
  return guard(async () => {
    if (request.method.toUpperCase() !== "GET") {
      return fail<RosterResponse>(405, "bad-request", `method ${request.method} is not allowed on roster`);
    }
    const url = parseUrl(request);
    const workspaceParam = url.searchParams.get("workspace");
    if (workspaceParam === null || workspaceParam.trim() === "") {
      return fail<RosterResponse>(400, "bad-request", "workspace query parameter is required");
    }
    if (workspaceParam.length > 512) {
      return fail<RosterResponse>(400, "bad-request", "workspace is too long");
    }
    const workspace = path.resolve(workspaceParam.trim());
    await deps.reconcile(workspaceHashOf(workspace));
    return { status: 200, body: { ok: true, workspace, tasks: await deps.registry.list(workspace) } };
  });
}

/**
 * Start one workspace script as a tracked task. The client sends only
 * coordinates, never a command line: the whitelist re-reads the package's
 * scripts from disk at start time, so a client holding a stale scripts
 * snapshot cannot run something the package no longer declares. `pkgPath`
 * rejects `..` segments because it resolves under the workspace into the
 * spawn directory; an escaping segment would hand the spawn seam a path
 * outside the workspace.
 */
export async function handleStartRequest(
  deps: RouteDeps,
  request: RouteRequest,
): Promise<{ status: number; body: StartResponse }> {
  return guard(async () => {
    if (request.method.toUpperCase() !== "POST") {
      return fail<StartResponse>(405, "bad-request", `method ${request.method} is not allowed on start`);
    }
    const body = readBodyObject(request.body);
    if ("error" in body) return fail<StartResponse>(400, "bad-request", body.error);

    const workspace = readStringField(body.record, "workspace", 512);
    if ("error" in workspace) return fail<StartResponse>(400, "bad-request", workspace.error);
    const pkgPath = readStringField(body.record, "pkgPath", 512);
    if ("error" in pkgPath) return fail<StartResponse>(400, "bad-request", pkgPath.error);
    const script = readStringField(body.record, "script", 128);
    if ("error" in script) return fail<StartResponse>(400, "bad-request", script.error);
    if (pkgPath.value.split("/").includes("..")) {
      return fail<StartResponse>(400, "bad-request", "pkgPath must not contain .. segments");
    }

    const resolvedWorkspace = path.resolve(workspace.value);
    const { packages } = await deps.collectPackages(resolvedWorkspace);
    const pkg = packages.find((candidate) => candidate.pkgPath === pkgPath.value);
    const entry = pkg?.scripts.find((candidate) => candidate.script === script.value);
    if (pkg === undefined || entry === undefined) {
      return fail<StartResponse>(
        400,
        "unknown-script",
        `${pkgPath.value}/${script.value} is not a runnable workspace script`,
      );
    }

    const started = await deps.registry.start({
      workspace: resolvedWorkspace,
      pkgPath: pkgPath.value,
      script: script.value,
      command: entry.command,
      pm: pkg.pm,
    });
    if (!started.ok) {
      if (started.code === "already-running") {
        return fail<StartResponse>(409, "already-running", started.message);
      }
      return fail<StartResponse>(500, started.code, started.message);
    }
    return { status: 200, body: started };
  });
}

/**
 * Stop one tracked task. Only the registry knows whether the id names a live
 * task, so its not-found/not-running codes map straight onto 404/409: a
 * missing task is a wrong coordinate, an already-terminal task is a conflict
 * with the task's own history.
 */
export async function handleStopRequest(
  deps: RouteDeps,
  request: RouteRequest,
): Promise<{ status: number; body: StopResponse }> {
  return guard(async () => {
    if (request.method.toUpperCase() !== "POST") {
      return fail<StopResponse>(405, "bad-request", `method ${request.method} is not allowed on stop`);
    }
    const body = readBodyObject(request.body);
    if ("error" in body) return fail<StopResponse>(400, "bad-request", body.error);

    const workspace = readStringField(body.record, "workspace", 512);
    if ("error" in workspace) return fail<StopResponse>(400, "bad-request", workspace.error);
    const taskId = readStringField(body.record, "taskId", 256);
    if ("error" in taskId) return fail<StopResponse>(400, "bad-request", taskId.error);

    const stopped = await deps.registry.stop({
      workspace: path.resolve(workspace.value),
      taskId: taskId.value,
    });
    if (!stopped.ok) {
      if (stopped.code === "not-found") return fail<StopResponse>(404, "not-found", stopped.message);
      if (stopped.code === "not-running") return fail<StopResponse>(409, "not-running", stopped.message);
      return fail<StopResponse>(500, stopped.code, stopped.message);
    }
    return { status: 200, body: stopped };
  });
}

/**
 * Answer one incremental log slice. `after` is a byte cursor; the digits-only
 * guard exists because `Number("")` and `Number(" 1")` coerce to numbers in
 * JavaScript, and a byte cursor that silently re-based would make the client
 * re-read or skip log content without noticing.
 *
 * The chunk may end mid multi-byte character when the production read slices
 * raw bytes from `after` to EOF. Clients render per line, so the half
 * character repairs itself on the next poll once a full sequence is available;
 * the production reader may truncate at a line boundary instead, the route
 * layer does not enforce either.
 */
export async function handleOutputRequest(
  deps: RouteDeps,
  request: RouteRequest,
): Promise<{ status: number; body: OutputResponse }> {
  return guard(async () => {
    if (request.method.toUpperCase() !== "GET") {
      return fail<OutputResponse>(405, "bad-request", `method ${request.method} is not allowed on output`);
    }
    const url = parseUrl(request);
    const taskId = url.searchParams.get("taskId");
    if (taskId === null || taskId.trim() === "") {
      return fail<OutputResponse>(400, "bad-request", "taskId query parameter is required");
    }
    if (taskId.length > 256) {
      return fail<OutputResponse>(400, "bad-request", "taskId is too long");
    }
    const workspaceParam = url.searchParams.get("workspace");
    if (workspaceParam === null || workspaceParam.trim() === "") {
      return fail<OutputResponse>(400, "bad-request", "workspace query parameter is required");
    }
    if (workspaceParam.length > 512) {
      return fail<OutputResponse>(400, "bad-request", "workspace is too long");
    }

    const afterParam = url.searchParams.get("after");
    let after = 0;
    if (afterParam !== null) {
      // Digits only: see the byte-cursor rationale in this handler's doc comment.
      if (!/^\d+$/u.test(afterParam)) {
        return fail<OutputResponse>(400, "bad-request", "after must be a non-negative integer");
      }
      after = Number(afterParam);
      if (!Number.isSafeInteger(after)) {
        return fail<OutputResponse>(400, "bad-request", "after is out of range");
      }
    }

    const workspace = path.resolve(workspaceParam.trim());
    const task = await deps.registry.get(workspace, taskId);
    if (task === undefined) {
      return fail<OutputResponse>(404, "not-found", `no task ${taskId} in ${workspace}`);
    }
    const log = await deps.readLog(workspaceHashOf(workspace), taskId, after);
    if (log === undefined) {
      // The log file may not exist yet (fresh task, no output): an empty slice
      // is the normal shape of "nothing appended since `after`", not an error.
      return { status: 200, body: { ok: true, taskId, after, chunk: "", logBytes: 0, status: task.status } };
    }
    return { status: 200, body: { ok: true, taskId, after, chunk: log.chunk, logBytes: log.logBytes, status: task.status } };
  });
}

interface RouteTableEntry {
  readonly method: "GET" | "POST";
  readonly handler: (deps: RouteDeps, request: RouteRequest) => Promise<RouteResult>;
}

const ROUTES: Readonly<Record<string, RouteTableEntry>> = {
  scripts: { method: "GET", handler: handleScriptsRequest },
  roster: { method: "GET", handler: handleRosterRequest },
  start: { method: "POST", handler: handleStartRequest },
  stop: { method: "POST", handler: handleStopRequest },
  output: { method: "GET", handler: handleOutputRequest },
};

async function readBody(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : (chunk as Buffer));
  }
  return Buffer.concat(chunks).toString("utf8");
}

/**
 * Register the prefix route on one web server. The adapter owns suffix
 * dispatch, method gating and serialisation; every response is `no-store`
 * because all five answers reflect live host state (roster and output are
 * polls, a cached roster would show dead tasks after a host restart).
 */
export function registerRepoTasksRoutes(webServer: WebServerFace, deps: RouteDeps): () => void {
  return webServer.register({
    kind: "prefix",
    path: ROUTE_PREFIX,
    handler: async (req, res) => {
      const method = (req.method ?? "GET").toUpperCase();
      const url = new URL(req.url ?? "/", "http://repo-tasks.local");
      const suffix = suffixOf(url.pathname);
      const route = suffix === undefined ? undefined : ROUTES[suffix];

      let status: number;
      let body: unknown;
      if (route === undefined) {
        status = 404;
        body = { ok: false, code: "bad-request", message: `no repo-tasks route for ${url.pathname}` };
      } else if (method !== route.method) {
        status = 405;
        body = { ok: false, code: "bad-request", message: `method ${method} is not allowed on ${suffix}` };
      } else {
        const request: RouteRequest = { method, url: req.url ?? "/", body: await readBody(req) };
        const result = await route.handler(deps, request);
        status = result.status;
        body = result.body;
      }

      const text = JSON.stringify(body);
      res.writeHead(status, {
        "content-type": "application/json; charset=utf-8",
        "content-length": Buffer.byteLength(text),
        "cache-control": "no-store",
      });
      res.end(text);
    },
  });
}
