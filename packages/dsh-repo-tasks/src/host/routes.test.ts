import type { IncomingMessage, ServerResponse } from "node:http";
import { describe, expect, it } from "vitest";
import { LOCAL_TASKS_RELATIVE_PATH, ROUTE_PREFIX, type RepoTask } from "../shared.ts";
import type { EnumeratedPackage } from "./scripts.ts";
import {
  handleOutputRequest,
  handleRosterRequest,
  handleScriptsRequest,
  handleStartRequest,
  handleStopRequest,
  registerRepoTasksRoutes,
  type RouteDeps,
  type WebServerFace,
} from "./routes.ts";

const WORKSPACE = "/ws/demo";
const HASH = "abcd1234abcd1234";

const PACKAGES: EnumeratedPackage[] = [
  {
    pkgPath: ".",
    kind: "root",
    pm: "pnpm",
    scripts: [
      { script: "dev", command: "vite" },
      { script: "build", command: "tsc && vite build" },
    ],
  },
  {
    pkgPath: "packages/api",
    kind: "workspace",
    pm: "npm",
    scripts: [{ script: "test", command: "vitest run" }],
  },
];

/** The synthetic package a non-empty local task file contributes. */
const LOCAL_PACKAGE: EnumeratedPackage = {
  pkgPath: ".dsh",
  kind: "local",
  pm: "shell",
  scripts: [{ script: "migrate", command: "docker compose run --rm app migrate" }],
};

function makeTask(overrides: Partial<RepoTask> = {}): RepoTask {
  return {
    id: "root-dev-0001",
    workspace: WORKSPACE,
    pkgPath: ".",
    script: "dev",
    command: "vite",
    status: "running",
    pid: 4242,
    startedAt: 1000,
    finishedAt: null,
    exitCode: null,
    logBytes: 0,
    ...overrides,
  };
}

interface Harness {
  deps: RouteDeps;
  tasks: Map<string, RepoTask>;
  calls: string[];
  startCalls: Array<{ workspace: string; pkgPath: string; script: string; command: string; pm: string }>;
}

/**
 * All fakes in memory: registry state lives in one Map keyed by
 * `${workspace}::${taskId}`, `calls` records cross-dep ordering (reconcile vs
 * list) and `startCalls` captures exactly what the whitelist resolved to.
 */
function makeHarness(overrides: Partial<RouteDeps> = {}): Harness {
  const tasks = new Map<string, RepoTask>();
  const calls: string[] = [];
  const startCalls: Harness["startCalls"] = [];
  const registry: RouteDeps["registry"] = {
    start: async (args) => {
      startCalls.push(args);
      // RepoTask on the wire has no pm field: pm rides the start call only.
      const task = makeTask({
        workspace: args.workspace,
        pkgPath: args.pkgPath,
        script: args.script,
        command: args.command,
      });
      tasks.set(`${args.workspace}::${task.id}`, task);
      return { ok: true, task };
    },
    stop: async ({ workspace, taskId }) => {
      const task = tasks.get(`${workspace}::${taskId}`);
      if (task === undefined) {
        return { ok: false, code: "not-found", message: `no task ${taskId}` };
      }
      if (task.status === "finished" || task.status === "failed") {
        return { ok: false, code: "not-running", message: `task ${taskId} already ${task.status}` };
      }
      task.status = "stopping";
      return { ok: true, task };
    },
    list: async (workspace) => {
      calls.push("list");
      return [...tasks.values()].filter((task) => task.workspace === workspace);
    },
    get: async (workspace, taskId) => tasks.get(`${workspace}::${taskId}`),
  };
  const deps: RouteDeps = {
    registry,
    collectPackages: async () => ({
      packages: PACKAGES,
      localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" },
    }),
    resolveWorkspace: async (sessionId) =>
      sessionId === "s1" ? { workspace: WORKSPACE, workspaceHash: HASH } : undefined,
    reconcile: async () => {
      calls.push("reconcile");
    },
    readLog: async () => ({ chunk: "line1\n", logBytes: 6 }),
    ...overrides,
  };
  return { deps, tasks, calls, startCalls };
}

/** Minimal IncomingMessage/ServerResponse stand-ins for adapter dispatch. */
function fakeReqRes(method: string, url: string, body?: string) {
  const req = {
    method,
    url,
    async *[Symbol.asyncIterator]() {
      if (body !== undefined) yield Buffer.from(body);
    },
  } as unknown as IncomingMessage;
  let status = 0;
  const headers: Record<string, unknown> = {};
  let payload = "";
  const res = {
    writeHead: (s: number, h: Record<string, unknown>) => {
      status = s;
      Object.assign(headers, h);
    },
    end: (text: string) => {
      payload = text;
    },
  } as unknown as ServerResponse;
  return {
    req,
    res,
    status: () => status,
    headers: () => headers,
    payload: () => payload,
  };
}

describe("handleScriptsRequest", () => {
  it("返回 200 与该会话工作区的脚本清单", async () => {
    const { deps } = makeHarness();
    const result = await handleScriptsRequest(deps, {
      method: "GET",
      url: "/repo-tasks/api/scripts?sessionId=s1",
    });
    expect(result.status).toBe(200);
    expect(result.body).toEqual({
      ok: true,
      workspace: WORKSPACE,
      packages: PACKAGES,
      localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" },
    });
  });

  it("缺 sessionId 时 400", async () => {
    const { deps } = makeHarness();
    const result = await handleScriptsRequest(deps, { method: "GET", url: "/repo-tasks/api/scripts" });
    expect(result.status).toBe(400);
    expect(result.body).toMatchObject({ ok: false, code: "bad-request" });
  });

  it("sessionId 为空白串时 400", async () => {
    const { deps } = makeHarness();
    const result = await handleScriptsRequest(deps, {
      method: "GET",
      url: "/repo-tasks/api/scripts?sessionId=%20%20",
    });
    expect(result.status).toBe(400);
    expect(result.body).toMatchObject({ ok: false, code: "bad-request" });
  });

  it("会话没有工作区时 404 no-cwd", async () => {
    const { deps } = makeHarness();
    const result = await handleScriptsRequest(deps, {
      method: "GET",
      url: "/repo-tasks/api/scripts?sessionId=ghost",
    });
    expect(result.status).toBe(404);
    expect(result.body).toMatchObject({ ok: false, code: "no-cwd" });
  });

  it("非 GET 方法时 405", async () => {
    const { deps } = makeHarness();
    const result = await handleScriptsRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/scripts?sessionId=s1",
    });
    expect(result.status).toBe(405);
  });
});

describe("handleScriptsRequest localTasks", () => {
  it("forwards the injected local status and the packages it came with", async () => {
    const { deps } = makeHarness({
      collectPackages: async () => ({
        packages: [...PACKAGES, LOCAL_PACKAGE],
        localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "loaded" },
      }),
    });
    const result = await handleScriptsRequest(deps, {
      method: "GET",
      url: "/repo-tasks/api/scripts?sessionId=s1",
    });
    expect(result.status).toBe(200);
    expect(result.body).toMatchObject({ ok: true, packages: [...PACKAGES, LOCAL_PACKAGE] });
    expect(result.body).toMatchObject({ localTasks: { state: "loaded" } });
  });

  it("forwards an invalid status with its reason, keeping the script list", async () => {
    const { deps } = makeHarness({
      collectPackages: async () => ({
        packages: PACKAGES,
        localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "invalid", message: "第 1 条的 name 不能为空" },
      }),
    });
    const result = await handleScriptsRequest(deps, {
      method: "GET",
      url: "/repo-tasks/api/scripts?sessionId=s1",
    });
    expect(result.status).toBe(200);
    expect(result.body).toMatchObject({ ok: true, packages: PACKAGES });
    const body = result.body as { localTasks: { state: string; message?: string } };
    expect(body.localTasks.state).toBe("invalid");
    expect(body.localTasks.message).toContain("name");
  });

  it("asks the seam about the resolved workspace, not the session id", async () => {
    const seen: string[] = [];
    const { deps } = makeHarness({
      collectPackages: async (root) => {
        seen.push(root);
        return { packages: PACKAGES, localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" } };
      },
    });
    await handleScriptsRequest(deps, { method: "GET", url: "/repo-tasks/api/scripts?sessionId=s1" });
    expect(seen).toEqual([WORKSPACE]);
  });
});

describe("handleRosterRequest", () => {
  it("reconcile 先于 list 执行，随后 200 返回名册", async () => {
    const { deps, calls } = makeHarness();
    const result = await handleRosterRequest(deps, {
      method: "GET",
      url: "/repo-tasks/api/roster?workspace=/ws/demo",
    });
    expect(calls).toEqual(["reconcile", "list"]);
    expect(result.status).toBe(200);
    expect(result.body).toMatchObject({ ok: true, workspace: "/ws/demo", tasks: [] });
  });

  it("缺 workspace 时 400", async () => {
    const { deps } = makeHarness();
    const result = await handleRosterRequest(deps, { method: "GET", url: "/repo-tasks/api/roster" });
    expect(result.status).toBe(400);
    expect(result.body).toMatchObject({ ok: false, code: "bad-request" });
  });
});

describe("handleStartRequest", () => {
  const startBody = {
    workspace: "/ws/demo",
    pkgPath: ".",
    script: "dev",
  };

  it("白名单命中后把 command 与 pm 交给 registry.start 并 200", async () => {
    const { deps, startCalls } = makeHarness();
    const result = await handleStartRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/start",
      body: JSON.stringify(startBody),
    });
    expect(startCalls).toEqual([{ workspace: "/ws/demo", pkgPath: ".", script: "dev", command: "vite", pm: "pnpm" }]);
    expect(result.status).toBe(200);
    expect(result.body).toMatchObject({ ok: true, task: { script: "dev", command: "vite" } });
  });

  it("白名单未命中时 400 unknown-script", async () => {
    const { deps, startCalls } = makeHarness();
    const result = await handleStartRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/start",
      body: JSON.stringify({ ...startBody, script: "hack" }),
    });
    expect(result.status).toBe(400);
    expect(result.body).toMatchObject({ ok: false, code: "unknown-script" });
    expect(startCalls).toEqual([]);
  });

  it("body 缺字段时 400", async () => {
    const { deps } = makeHarness();
    const result = await handleStartRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/start",
      body: JSON.stringify({ workspace: "/ws/demo", pkgPath: "." }),
    });
    expect(result.status).toBe(400);
    expect(result.body).toMatchObject({ ok: false, code: "bad-request" });
  });

  it("pkgPath 含 .. 段时 400", async () => {
    const { deps, startCalls } = makeHarness();
    const result = await handleStartRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/start",
      body: JSON.stringify({ ...startBody, pkgPath: "../escape" }),
    });
    expect(result.status).toBe(400);
    expect(startCalls).toEqual([]);
  });

  it("registry 报 already-running 时 409", async () => {
    const base = makeHarness();
    const { deps } = makeHarness({
      registry: {
        ...base.deps.registry,
        start: async () => ({ ok: false, code: "already-running", message: "dup" }),
      },
    });
    const result = await handleStartRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/start",
      body: JSON.stringify(startBody),
    });
    expect(result.status).toBe(409);
    expect(result.body).toMatchObject({ ok: false, code: "already-running" });
  });

  it("script 超过 128 字符时 400", async () => {
    const { deps } = makeHarness();
    const result = await handleStartRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/start",
      body: JSON.stringify({ ...startBody, script: "x".repeat(129) }),
    });
    expect(result.status).toBe(400);
    expect(result.body).toMatchObject({ ok: false, code: "bad-request" });
  });

  it("starts a local task by its .dsh coordinate, taking the command from the file", async () => {
    const { deps, startCalls } = makeHarness({
      collectPackages: async () => ({
        packages: [...PACKAGES, LOCAL_PACKAGE],
        localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "loaded" },
      }),
    });
    const result = await handleStartRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/start",
      body: JSON.stringify({ workspace: "/ws/demo", pkgPath: ".dsh", script: "migrate" }),
    });
    expect(result.status).toBe(200);
    expect(startCalls).toEqual([
      {
        workspace: "/ws/demo",
        pkgPath: ".dsh",
        script: "migrate",
        command: "docker compose run --rm app migrate",
        pm: "shell",
      },
    ]);
    expect(result.body).toMatchObject({ ok: true, task: { pkgPath: ".dsh", script: "migrate" } });
  });

  it("answers unknown-script for a .dsh coordinate once the file stops declaring it", async () => {
    // The seam is re-read on every start, so a deleted or edited file is
    // observed at click time rather than from a stale scripts snapshot.
    const { deps, startCalls } = makeHarness({
      collectPackages: async () => ({
        packages: PACKAGES,
        localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" },
      }),
    });
    const result = await handleStartRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/start",
      body: JSON.stringify({ workspace: "/ws/demo", pkgPath: ".dsh", script: "migrate" }),
    });
    expect(result.status).toBe(400);
    expect(result.body).toMatchObject({ ok: false, code: "unknown-script" });
    expect(startCalls).toEqual([]);
  });

  it("answers unknown-script when the local file is invalid, so a broken file cannot start anything", async () => {
    const { deps, startCalls } = makeHarness({
      collectPackages: async () => ({
        packages: PACKAGES,
        localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "invalid", message: "第 1 条的 name 不能为空" },
      }),
    });
    const result = await handleStartRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/start",
      body: JSON.stringify({ workspace: "/ws/demo", pkgPath: ".dsh", script: "migrate" }),
    });
    expect(result.status).toBe(400);
    expect(result.body).toMatchObject({ ok: false, code: "unknown-script" });
    expect(startCalls).toEqual([]);
  });
});

describe("handleStopRequest", () => {
  it("停掉运行中任务时 200", async () => {
    const { deps, tasks } = makeHarness();
    tasks.set(`${WORKSPACE}::root-dev-0001`, makeTask());
    const result = await handleStopRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/stop",
      body: JSON.stringify({ workspace: "/ws/demo", taskId: "root-dev-0001" }),
    });
    expect(result.status).toBe(200);
    expect(result.body).toMatchObject({ ok: true, task: { id: "root-dev-0001", status: "stopping" } });
  });

  it("任务不存在时 404", async () => {
    const { deps } = makeHarness();
    const result = await handleStopRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/stop",
      body: JSON.stringify({ workspace: "/ws/demo", taskId: "nope" }),
    });
    expect(result.status).toBe(404);
    expect(result.body).toMatchObject({ ok: false, code: "not-found" });
  });

  it("任务已结束时 409", async () => {
    const { deps, tasks } = makeHarness();
    tasks.set(`${WORKSPACE}::root-dev-0001`, makeTask({ status: "finished", pid: null }));
    const result = await handleStopRequest(deps, {
      method: "POST",
      url: "/repo-tasks/api/stop",
      body: JSON.stringify({ workspace: "/ws/demo", taskId: "root-dev-0001" }),
    });
    expect(result.status).toBe(409);
    expect(result.body).toMatchObject({ ok: false, code: "not-running" });
  });
});

describe("handleOutputRequest", () => {
  it("返回 readLog 的 chunk 与 logBytes 并附任务状态", async () => {
    const { deps, tasks } = makeHarness();
    tasks.set(`${WORKSPACE}::root-dev-0001`, makeTask());
    const result = await handleOutputRequest(deps, {
      method: "GET",
      url: "/repo-tasks/api/output?workspace=/ws/demo&taskId=root-dev-0001&after=2",
    });
    expect(result.status).toBe(200);
    expect(result.body).toEqual({
      ok: true,
      taskId: "root-dev-0001",
      after: 2,
      chunk: "line1\n",
      logBytes: 6,
      status: "running",
    });
  });

  it("任务不存在时 404", async () => {
    const { deps } = makeHarness();
    const result = await handleOutputRequest(deps, {
      method: "GET",
      url: "/repo-tasks/api/output?workspace=/ws/demo&taskId=ghost",
    });
    expect(result.status).toBe(404);
    expect(result.body).toMatchObject({ ok: false, code: "not-found" });
  });

  it.each(["abc", "-1"])("after=%s 时 400", async (after) => {
    const { deps, tasks } = makeHarness();
    tasks.set(`${WORKSPACE}::root-dev-0001`, makeTask());
    const result = await handleOutputRequest(deps, {
      method: "GET",
      url: `/repo-tasks/api/output?workspace=/ws/demo&taskId=root-dev-0001&after=${after}`,
    });
    expect(result.status).toBe(400);
    expect(result.body).toMatchObject({ ok: false, code: "bad-request" });
  });

  it("日志尚未创建时 200 空 chunk", async () => {
    const { deps, tasks } = makeHarness({ readLog: async () => undefined });
    tasks.set(`${WORKSPACE}::root-dev-0001`, makeTask());
    const result = await handleOutputRequest(deps, {
      method: "GET",
      url: "/repo-tasks/api/output?workspace=/ws/demo&taskId=root-dev-0001",
    });
    expect(result.status).toBe(200);
    expect(result.body).toEqual({
      ok: true,
      taskId: "root-dev-0001",
      after: 0,
      chunk: "",
      logBytes: 0,
      status: "running",
    });
  });
});

describe("registerRepoTasksRoutes", () => {
  it("以 prefix 注册 shared 的 ROUTE_PREFIX，并能分发写回响应", async () => {
    const { deps } = makeHarness();
    let registered: { kind: string; path: string; handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void> } | undefined;
    const webServer: WebServerFace = {
      register: (route) => {
        registered = { kind: route.kind, path: route.path, handler: route.handler };
        return () => undefined;
      },
    };
    const dispose = registerRepoTasksRoutes(webServer, deps);
    expect(dispose).toBeTypeOf("function");
    expect(registered?.kind).toBe("prefix");
    expect(registered?.path).toBe(ROUTE_PREFIX);
    expect(registered?.path).toBe("/repo-tasks/api");

    const spy = fakeReqRes("GET", `${ROUTE_PREFIX}/scripts?sessionId=s1`);
    await registered!.handler(spy.req, spy.res);
    expect(spy.status()).toBe(200);
    expect(spy.headers()).toMatchObject({
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    });
    expect(JSON.parse(spy.payload())).toEqual({
      ok: true,
      workspace: WORKSPACE,
      packages: PACKAGES,
      localTasks: { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" },
    });
  });

  it("未知 suffix 时 404，method 不配对时 405", async () => {
    const { deps } = makeHarness();
    let registered: { handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void> } | undefined;
    const webServer: WebServerFace = {
      register: (route) => {
        registered = { handler: route.handler };
        return () => undefined;
      },
    };
    registerRepoTasksRoutes(webServer, deps);

    const unknown = fakeReqRes("GET", `${ROUTE_PREFIX}/nope`);
    await registered!.handler(unknown.req, unknown.res);
    expect(unknown.status()).toBe(404);
    expect(JSON.parse(unknown.payload())).toMatchObject({ ok: false, code: "bad-request" });

    const wrongMethod = fakeReqRes("POST", `${ROUTE_PREFIX}/scripts?sessionId=s1`, "{}");
    await registered!.handler(wrongMethod.req, wrongMethod.res);
    expect(wrongMethod.status()).toBe(405);
  });
});

describe("deps 抛错", () => {
  it("registry.list 抛错时 500 internal，handler 自身不抛", async () => {
    const base = makeHarness();
    const { deps } = makeHarness({
      registry: {
        ...base.deps.registry,
        list: async () => {
          throw new Error("disk gone");
        },
      },
    });
    const result = await handleRosterRequest(deps, {
      method: "GET",
      url: "/repo-tasks/api/roster?workspace=/ws/demo",
    });
    expect(result.status).toBe(500);
    expect(result.body).toEqual({ ok: false, code: "internal", message: "Error: disk gone" });
  });
});
