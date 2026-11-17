/**
 * The client api's wire contract: every method validates the answer shape
 * before trusting it, and every failure mode (transport, status, JSON, shape,
 * abort) collapses to the same `undefined` so the component can treat "the
 * host cannot answer" as one state.
 */
import { describe, expect, it, vi } from "vitest";

import { createRepoTasksApi, isOutputResponse, isRosterResponse, isScriptsResponse, isStartResponse } from "./api.ts";
import { LOCAL_TASKS_RELATIVE_PATH, ROUTE_PREFIX, type RepoTask } from "../shared.ts";

function task(overrides: Partial<RepoTask> = {}): RepoTask {
  return {
    id: "task-1",
    workspace: "/repo",
    pkgPath: "packages/app",
    script: "dev",
    command: "vite",
    status: "running",
    pid: 1234,
    startedAt: 1_700_000_000_000,
    finishedAt: null,
    exitCode: null,
    logBytes: 0,
    ...overrides,
  };
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

/** A fetch double recording its calls and scripted with queued responses. */
function fakeFetch(...queue: Array<Response | (() => Promise<Response>)>): {
  fetchImpl: typeof fetch;
  calls: Array<{ url: string; init?: RequestInit }>;
} {
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  const fetchImpl = vi.fn<typeof fetch>(async (url, init) => {
    calls.push({ url: String(url), init });
    const next = queue.shift();
    if (next === undefined) throw new Error("fake fetch queue exhausted");
    return typeof next === "function" ? next() : next;
  });
  return { fetchImpl, calls };
}

describe("createRepoTasksApi", () => {
  it("scripts: parses an ok snapshot and keeps the workspace echo", async () => {
    const { fetchImpl, calls } = fakeFetch(
      jsonResponse({
        ok: true,
        workspace: "/repo",
        packages: [{ pkgPath: ".", kind: "root", pm: "pnpm", scripts: [{ script: "build", command: "tsc" }] }],
        localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" },
      }),
    );
    const api = createRepoTasksApi(fetchImpl);
    const answer = await api.scripts("sess-1");
    expect(answer).toEqual({
      ok: true,
      workspace: "/repo",
      packages: [{ pkgPath: ".", kind: "root", pm: "pnpm", scripts: [{ script: "build", command: "tsc" }] }],
      localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" },
    });
    expect(calls[0]?.url).toBe(`${ROUTE_PREFIX}/scripts?sessionId=sess-1`);
  });

  it("scripts: carries an invalid local task status with its message", async () => {
    const localTasks = { path: LOCAL_TASKS_RELATIVE_PATH, state: "invalid", message: "第 1 条缺 name" };
    const { fetchImpl } = fakeFetch(jsonResponse({ ok: true, workspace: "/repo", packages: [], localTasks }));
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.scripts("sess-1")).toEqual({ ok: true, workspace: "/repo", packages: [], localTasks });
  });

  it("scripts: a missing localTasks field fails validation", async () => {
    const { fetchImpl } = fakeFetch(jsonResponse({ ok: true, workspace: "/repo", packages: [] }));
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.scripts("sess-1")).toBeUndefined();
  });

  it("scripts: an unknown localTasks state fails validation", async () => {
    const { fetchImpl } = fakeFetch(
      jsonResponse({
        ok: true,
        workspace: "/repo",
        packages: [],
        localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "broken" },
      }),
    );
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.scripts("sess-1")).toBeUndefined();
  });

  it("scripts: a non-string localTasks path fails validation", async () => {
    const { fetchImpl } = fakeFetch(
      jsonResponse({ ok: true, workspace: "/repo", packages: [], localTasks: { path: 7, state: "loaded" } }),
    );
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.scripts("sess-1")).toBeUndefined();
  });

  it("scripts: a non-string localTasks message fails validation", async () => {
    const { fetchImpl } = fakeFetch(
      jsonResponse({
        ok: true,
        workspace: "/repo",
        packages: [],
        localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "invalid", message: 1 },
      }),
    );
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.scripts("sess-1")).toBeUndefined();
  });

  it("scripts: a non-2xx status collapses to undefined", async () => {
    const { fetchImpl } = fakeFetch(jsonResponse({ ok: false, code: "no-cwd", message: "none" }, 404));
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.scripts("sess-1")).toBeUndefined();
  });

  it("scripts: an ok:false envelope is a valid answer and survives", async () => {
    const { fetchImpl } = fakeFetch(jsonResponse({ ok: false, code: "no-cwd", message: "no workspace" }));
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.scripts("sess-1")).toEqual({ ok: false, code: "no-cwd", message: "no workspace" });
  });

  it("scripts: a malformed packages array fails validation", async () => {
    const { fetchImpl } = fakeFetch(jsonResponse({ ok: true, workspace: "/repo", packages: "nope" }));
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.scripts("sess-1")).toBeUndefined();
  });

  it("scripts: an unknown package manager fails validation", async () => {
    const { fetchImpl } = fakeFetch(
      jsonResponse({ ok: true, workspace: "/repo", packages: [{ pkgPath: ".", pm: "bun", scripts: [] }] }),
    );
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.scripts("sess-1")).toBeUndefined();
  });

  it("scripts: unparseable JSON collapses to undefined", async () => {
    const { fetchImpl } = fakeFetch(new Response("not json", { status: 200 }));
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.scripts("sess-1")).toBeUndefined();
  });

  it("scripts: an empty session id never hits the wire", async () => {
    const { fetchImpl, calls } = fakeFetch(
      jsonResponse({
        ok: true,
        workspace: "/repo",
        packages: [],
        localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" },
      }),
    );
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.scripts("")).toBeUndefined();
    expect(calls).toHaveLength(0);
  });

  it("roster: parses tasks with the full wire shape", async () => {
    const { fetchImpl, calls } = fakeFetch(jsonResponse({ ok: true, workspace: "/repo", tasks: [task()] }));
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.roster("/repo")).toEqual({ ok: true, workspace: "/repo", tasks: [task()] });
    expect(calls[0]?.url).toBe(`${ROUTE_PREFIX}/roster?workspace=${encodeURIComponent("/repo")}`);
  });

  it("roster: a forged task status fails validation", async () => {
    const { fetchImpl } = fakeFetch(jsonResponse({ ok: true, workspace: "/repo", tasks: [task({ status: "zooming" as never })] }));
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.roster("/repo")).toBeUndefined();
  });

  it("start: posts JSON coordinates and echoes the started task", async () => {
    const { fetchImpl, calls } = fakeFetch(jsonResponse({ ok: true, task: task() }));
    const api = createRepoTasksApi(fetchImpl);
    const answer = await api.start({ workspace: "/repo", pkgPath: "packages/app", script: "dev" });
    expect(answer).toEqual({ ok: true, task: task() });
    expect(calls[0]?.url).toBe(`${ROUTE_PREFIX}/start`);
    expect(calls[0]?.init?.method).toBe("POST");
    expect(calls[0]?.init?.headers).toMatchObject({ "content-type": "application/json" });
    expect(JSON.parse(String(calls[0]?.init?.body))).toEqual({ workspace: "/repo", pkgPath: "packages/app", script: "dev" });
  });

  it("start: a 409 envelope collapses to undefined like every non-2xx", async () => {
    const { fetchImpl } = fakeFetch(jsonResponse({ ok: false, code: "already-running", message: "running" }, 409));
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.start({ workspace: "/repo", pkgPath: ".", script: "dev" })).toBeUndefined();
  });

  it("stop: posts the task coordinate and parses the stopped task", async () => {
    const { fetchImpl, calls } = fakeFetch(jsonResponse({ ok: true, task: task({ status: "stopping" }) }));
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.stop({ workspace: "/repo", taskId: "task-1" })).toEqual({ ok: true, task: task({ status: "stopping" }) });
    expect(calls[0]?.url).toBe(`${ROUTE_PREFIX}/stop`);
    expect(JSON.parse(String(calls[0]?.init?.body))).toEqual({ workspace: "/repo", taskId: "task-1" });
  });

  it("stop: a 500 collapses to undefined", async () => {
    const { fetchImpl } = fakeFetch(jsonResponse({ ok: false, code: "internal", message: "boom" }, 500));
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.stop({ workspace: "/repo", taskId: "task-1" })).toBeUndefined();
  });

  it("output: polls by byte cursor and carries the task status", async () => {
    const { fetchImpl, calls } = fakeFetch(
      jsonResponse({ ok: true, taskId: "task-1", after: 64, chunk: "line\n", logBytes: 70, status: "running" }),
    );
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.output("/repo", "task-1", 64)).toEqual({
      ok: true,
      taskId: "task-1",
      after: 64,
      chunk: "line\n",
      logBytes: 70,
      status: "running",
    });
    expect(calls[0]?.url).toBe(
      `${ROUTE_PREFIX}/output?workspace=${encodeURIComponent("/repo")}&taskId=task-1&after=64`,
    );
  });

  it("output: a forged status fails validation", async () => {
    const { fetchImpl } = fakeFetch(
      jsonResponse({ ok: true, taskId: "task-1", after: 0, chunk: "", logBytes: 0, status: "paused" }),
    );
    const api = createRepoTasksApi(fetchImpl);
    expect(await api.output("/repo", "task-1", 0)).toBeUndefined();
  });

  it("abort: a rejected fetch collapses to undefined and passes the signal through", async () => {
    const calls: Array<AbortSignal | undefined> = [];
    const fetchImpl = vi.fn<typeof fetch>(async (_url, init) => {
      calls.push(init?.signal ?? undefined);
      throw new DOMException("aborted", "AbortError");
    });
    const api = createRepoTasksApi(fetchImpl);
    const controller = new AbortController();
    expect(await api.scripts("sess-1", controller.signal)).toBeUndefined();
    expect(calls[0]).toBe(controller.signal);
  });
});

describe("response guards", () => {
  it("isScriptsResponse rejects non-object bodies", () => {
    expect(isScriptsResponse(null)).toBe(false);
    expect(isScriptsResponse("ok")).toBe(false);
    expect(
      isScriptsResponse({
        ok: true,
        workspace: "/r",
        packages: [],
        localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "loaded" },
      }),
    ).toBe(true);
  });

  it("isScriptsResponse requires a well-formed localTasks status", () => {
    const base = { ok: true, workspace: "/r", packages: [] };
    expect(isScriptsResponse(base)).toBe(false);
    expect(isScriptsResponse({ ...base, localTasks: null })).toBe(false);
    expect(isScriptsResponse({ ...base, localTasks: { path: LOCAL_TASKS_RELATIVE_PATH } })).toBe(false);
    expect(isScriptsResponse({ ...base, localTasks: { state: "absent" } })).toBe(false);
    expect(
      isScriptsResponse({ ...base, localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" } }),
    ).toBe(true);
    expect(
      isScriptsResponse({
        ...base,
        localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "invalid", message: "x" },
      }),
    ).toBe(true);
  });

  it("isRosterResponse validates the error member too", () => {
    expect(isRosterResponse({ ok: false, code: "x", message: "y" })).toBe(true);
    expect(isRosterResponse({ ok: true, workspace: "/r", tasks: [{ id: 1 }] })).toBe(false);
  });

  it("isStartResponse requires a full task on the ok branch", () => {
    expect(isStartResponse({ ok: true, task: { id: "t" } })).toBe(false);
    expect(isStartResponse({ ok: true, task: task() })).toBe(true);
  });

  it("isOutputResponse requires numeric byte cursors", () => {
    expect(isOutputResponse({ ok: true, taskId: "t", after: "0", chunk: "", logBytes: 0, status: "running" })).toBe(false);
    expect(isOutputResponse({ ok: true, taskId: "t", after: 0, chunk: "x", logBytes: 1, status: "failed" })).toBe(true);
  });
});
