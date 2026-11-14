// src/host/index.ts
import { createHash as createHash3 } from "node:crypto";
import { homedir } from "node:os";
import path7 from "node:path";

// src/host/log-reader.ts
import { close, open, read, stat } from "node:fs";
import path from "node:path";
var MAX_CHUNK_BYTES = 64 * 1024;
var TASK_ID_PATTERN = /^[A-Za-z0-9_-]+$/u;
function closeFd(fd) {
  return new Promise((resolve) => {
    close(fd, () => resolve());
  });
}
function openFile(file) {
  return new Promise((resolve, reject) => {
    open(file, "r", (err, fd) => err ? reject(err) : resolve(fd));
  });
}
function readAt(fd, buffer, offset) {
  return new Promise((resolve, reject) => {
    read(fd, buffer, 0, buffer.length, offset, (err, bytesRead) => err ? reject(err) : resolve(bytesRead));
  });
}
function fileSize(file) {
  return new Promise((resolve, reject) => {
    stat(file, (err, stats) => {
      if (err !== null && err.code === "ENOENT") {
        resolve(void 0);
        return;
      }
      if (err !== null) {
        reject(err);
        return;
      }
      resolve(stats.size);
    });
  });
}
function decodeCapped(bytes) {
  let end = Math.min(MAX_CHUNK_BYTES, bytes.length);
  while (end > 0 && bytes.toString("utf8", 0, end).endsWith("\uFFFD")) {
    end -= 1;
  }
  return bytes.toString("utf8", 0, end);
}
async function readLogTail(dataDir, workspaceHash, taskId, after) {
  if (!TASK_ID_PATTERN.test(taskId)) {
    throw new Error(`taskId must match ${TASK_ID_PATTERN.source}`);
  }
  const file = path.join(dataDir, workspaceHash, `${taskId}.log`);
  const size = await fileSize(file);
  if (size === void 0) return void 0;
  if (after >= size) return { chunk: "", logBytes: size };
  const fd = await openFile(file);
  try {
    const buffer = Buffer.alloc(Math.min(size - after, MAX_CHUNK_BYTES));
    const bytesRead = await readAt(fd, buffer, after);
    const chunk = decodeCapped(buffer.subarray(0, bytesRead));
    const logBytes = after + bytesRead >= size ? size : after + Buffer.byteLength(chunk);
    return { chunk, logBytes };
  } finally {
    await closeFd(fd);
  }
}

// src/host/registry.ts
import { createHash } from "node:crypto";
import { close as close2 } from "node:fs";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path2 from "node:path";
function closeFd2(fd) {
  return new Promise((resolve) => {
    close2(fd, () => resolve());
  });
}
function defaultKillFn(pid, sig) {
  try {
    process.kill(pid, sig);
    return true;
  } catch {
    return false;
  }
}
function spawnDir(workspace, pkgPath, pm) {
  if (pm === "shell") return path2.resolve(workspace);
  return path2.resolve(workspace, pkgPath);
}
function isAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err.code === "EPERM";
  }
}
function slugify(segment) {
  if (segment === ".") return "root";
  const slug = segment.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return slug === "" ? "root" : slug;
}
function workspaceHashOf(workspace) {
  return createHash("sha256").update(path2.resolve(workspace)).digest("hex").slice(0, 16);
}
function ledgerKey(workspace, taskId) {
  return `${workspaceHashOf(workspace)}:${taskId}`;
}
async function createRegistry(deps) {
  const kill = deps.killFn ?? defaultKillFn;
  const stopGraceMs = deps.stopGraceMs ?? 5e3;
  const reapIntervalMs = deps.reapIntervalMs ?? 1500;
  const states = /* @__PURE__ */ new Map();
  const fds = /* @__PURE__ */ new Map();
  const graceTimers = /* @__PURE__ */ new Map();
  async function loadState(hash) {
    try {
      const raw = await readFile(path2.join(deps.dataDir, hash, "state.json"), "utf8");
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.tasks) || typeof parsed.seq !== "number") {
        return { tasks: [], seq: 0 };
      }
      return parsed;
    } catch {
      return { tasks: [], seq: 0 };
    }
  }
  async function getState(workspace) {
    const hash = workspaceHashOf(workspace);
    let state = states.get(hash);
    if (state === void 0) {
      state = await loadState(hash);
      states.set(hash, state);
    }
    return { hash, state };
  }
  async function persist(hash, state) {
    const dir = path2.join(deps.dataDir, hash);
    await mkdir(dir, { recursive: true });
    const tmp = path2.join(dir, `state.json.${process.pid}.tmp`);
    await writeFile(tmp, JSON.stringify(state), "utf8");
    await rename(tmp, path2.join(dir, "state.json"));
  }
  async function closeLogFd(key) {
    const fd = fds.get(key);
    if (fd === void 0) return;
    fds.delete(key);
    await closeFd2(fd).catch(() => void 0);
  }
  function clearGraceTimer(key) {
    const timer = graceTimers.get(key);
    if (timer === void 0) return;
    graceTimers.delete(key);
    clearTimeout(timer);
  }
  function finalizeDeadTask(task) {
    task.status = task.status === "stopping" ? "finished" : "failed";
    task.finishedAt = deps.now();
    task.exitCode = null;
    task.pid = null;
  }
  async function start(args) {
    const { hash, state } = await getState(args.workspace);
    const duplicate = state.tasks.find(
      (task2) => task2.pkgPath === args.pkgPath && task2.script === args.script && (task2.status === "running" || task2.status === "stopping")
    );
    if (duplicate !== void 0) {
      return {
        ok: false,
        code: "already-running",
        message: `task ${duplicate.id} already runs ${args.pkgPath}/${args.script}`
      };
    }
    const seq = state.seq + 1;
    const id = `${slugify(args.pkgPath)}-${slugify(args.script)}-${String(seq).padStart(4, "0")}`;
    const dir = path2.join(deps.dataDir, hash);
    await mkdir(dir, { recursive: true });
    const logPath = path2.join(dir, `${id}.log`);
    let spawned;
    try {
      spawned = await deps.spawnFn({
        pm: args.pm,
        dir: spawnDir(args.workspace, args.pkgPath, args.pm),
        script: args.script,
        command: args.command,
        logPath
      });
    } catch (err) {
      await rm(logPath, { force: true });
      throw err;
    }
    fds.set(ledgerKey(args.workspace, id), spawned.logFd);
    const task = {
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
      logBytes: 0
    };
    state.tasks.push(task);
    state.seq = seq;
    await persist(hash, state);
    return { ok: true, task };
  }
  async function stop(args) {
    const { hash, state } = await getState(args.workspace);
    const task = state.tasks.find((candidate) => candidate.id === args.taskId);
    if (task === void 0) {
      return { ok: false, code: "not-found", message: `no task ${args.taskId} in ${args.workspace}` };
    }
    if (task.status === "finished" || task.status === "failed") {
      return { ok: false, code: "not-running", message: `task ${task.id} already ${task.status}` };
    }
    if (task.status === "stopping") {
      return { ok: true, task };
    }
    task.status = "stopping";
    await persist(hash, state);
    if (task.pid !== null) kill(task.pid, "SIGTERM");
    const key = ledgerKey(args.workspace, args.taskId);
    const timer = setTimeout(() => {
      graceTimers.delete(key);
      const current = states.get(hash)?.tasks.find((candidate) => candidate.id === args.taskId);
      if (current === void 0 || current.status !== "stopping" || current.pid === null) return;
      kill(current.pid, "SIGKILL");
    }, stopGraceMs);
    timer.unref();
    graceTimers.set(key, timer);
    return { ok: true, task };
  }
  async function list(workspace) {
    const { state } = await getState(workspace);
    return [...state.tasks];
  }
  async function get(workspace, taskId) {
    const { state } = await getState(workspace);
    return state.tasks.find((task) => task.id === taskId);
  }
  async function reap() {
    for (const [hash, state] of states) {
      let changed = false;
      for (const task of state.tasks) {
        if (task.status !== "running" && task.status !== "stopping" || task.pid === null) continue;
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
    void reap().catch(() => void 0);
  }, reapIntervalMs);
  reapTimer.unref();
  async function dispose() {
    clearInterval(reapTimer);
    for (const timer of graceTimers.values()) clearTimeout(timer);
    graceTimers.clear();
    await Promise.all([...fds.keys()].map((key) => closeLogFd(key)));
  }
  return { start, stop, list, get, dispose };
}

// src/host/reaper.ts
import { mkdir as mkdir2, readFile as readFile2, rename as rename2, writeFile as writeFile2 } from "node:fs/promises";
import path3 from "node:path";
function defaultIsAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}
function reconcileState(state, deps) {
  let adopted = 0;
  let finalized = 0;
  const hasLiveTask = state.tasks.some(
    (task) => task.status === "running" || task.status === "stopping"
  );
  const tasks = state.tasks.map((task) => {
    if (task.status !== "running" && task.status !== "stopping" || task.pid === null) {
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
      pid: null
    };
  });
  return {
    state: { tasks, seq: state.seq },
    result: { adopted, finalized, note: hasLiveTask ? null : "no-live-tasks" }
  };
}
async function reconcileWorkspace(dataDir, workspaceHash, deps) {
  const dir = path3.join(dataDir, workspaceHash);
  const file = path3.join(dir, "state.json");
  let state;
  try {
    const parsed = JSON.parse(await readFile2(file, "utf8"));
    if (typeof parsed !== "object" || parsed === null) return emptyResult("corrupt-state");
    const candidate = parsed;
    if (!Array.isArray(candidate.tasks) || typeof candidate.seq !== "number") {
      return emptyResult("corrupt-state");
    }
    state = candidate;
  } catch (err) {
    if (err.code === "ENOENT") return emptyResult("no-state-file");
    return emptyResult("corrupt-state");
  }
  const reconciled = reconcileState(state, deps);
  await mkdir2(dir, { recursive: true });
  const tmp = path3.join(dir, `state.json.${process.pid}.tmp`);
  await writeFile2(tmp, JSON.stringify(reconciled.state), "utf8");
  await rename2(tmp, file);
  return reconciled;
}
function emptyResult(note) {
  return {
    state: { tasks: [], seq: 0 },
    result: { adopted: 0, finalized: 0, note }
  };
}

// src/host/routes.ts
import { createHash as createHash2 } from "node:crypto";
import path4 from "node:path";

// src/shared.ts
var PACKAGE_NAME = "dsh-repo-tasks";
var ROUTE_PREFIX = "/repo-tasks/api";
var LOCAL_TASKS_RELATIVE_PATH = ".dsh/repo-tasks/repo-tasks.local.json";

// src/host/routes.ts
function fail(status, code, message) {
  return { status, body: { ok: false, code, message } };
}
async function guard(run) {
  try {
    return await run();
  } catch (err) {
    return fail(500, "internal", String(err));
  }
}
function suffixOf(pathname) {
  if (pathname !== ROUTE_PREFIX && !pathname.startsWith(`${ROUTE_PREFIX}/`)) return void 0;
  return pathname.slice(ROUTE_PREFIX.length).replace(/^\/+/u, "").replace(/\/+$/u, "");
}
function workspaceHashOf2(workspace) {
  return createHash2("sha256").update(path4.resolve(workspace)).digest("hex").slice(0, 16);
}
function parseUrl(request) {
  return new URL(request.url, "http://repo-tasks.local");
}
function readStringField(record, field, maxLength) {
  const raw = record[field];
  if (typeof raw !== "string" || raw.trim() === "") {
    return { error: `body field ${field} must be a non-empty string` };
  }
  if (raw.length > maxLength) {
    return { error: `body field ${field} is too long` };
  }
  return { value: raw.trim() };
}
function readBodyObject(body) {
  let parsed;
  try {
    parsed = JSON.parse(body ?? "");
  } catch {
    return { error: "body is not valid JSON" };
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return { error: "body must be a JSON object" };
  }
  return { record: parsed };
}
async function handleScriptsRequest(deps, request) {
  return guard(async () => {
    if (request.method.toUpperCase() !== "GET") {
      return fail(405, "bad-request", `method ${request.method} is not allowed on scripts`);
    }
    const url = parseUrl(request);
    const sessionId = url.searchParams.get("sessionId");
    if (sessionId === null || sessionId.trim() === "") {
      return fail(400, "bad-request", "sessionId query parameter is required");
    }
    if (sessionId.length > 256) {
      return fail(400, "bad-request", "sessionId is too long");
    }
    const resolved = await deps.resolveWorkspace(sessionId);
    if (resolved === void 0) {
      return fail(404, "no-cwd", `session ${sessionId} has no working directory`);
    }
    const collected = await deps.collectPackages(resolved.workspace);
    return {
      status: 200,
      body: {
        ok: true,
        workspace: resolved.workspace,
        packages: collected.packages,
        localTasks: collected.localTasks
      }
    };
  });
}
async function handleRosterRequest(deps, request) {
  return guard(async () => {
    if (request.method.toUpperCase() !== "GET") {
      return fail(405, "bad-request", `method ${request.method} is not allowed on roster`);
    }
    const url = parseUrl(request);
    const workspaceParam = url.searchParams.get("workspace");
    if (workspaceParam === null || workspaceParam.trim() === "") {
      return fail(400, "bad-request", "workspace query parameter is required");
    }
    if (workspaceParam.length > 512) {
      return fail(400, "bad-request", "workspace is too long");
    }
    const workspace = path4.resolve(workspaceParam.trim());
    await deps.reconcile(workspaceHashOf2(workspace));
    return { status: 200, body: { ok: true, workspace, tasks: await deps.registry.list(workspace) } };
  });
}
async function handleStartRequest(deps, request) {
  return guard(async () => {
    if (request.method.toUpperCase() !== "POST") {
      return fail(405, "bad-request", `method ${request.method} is not allowed on start`);
    }
    const body = readBodyObject(request.body);
    if ("error" in body) return fail(400, "bad-request", body.error);
    const workspace = readStringField(body.record, "workspace", 512);
    if ("error" in workspace) return fail(400, "bad-request", workspace.error);
    const pkgPath = readStringField(body.record, "pkgPath", 512);
    if ("error" in pkgPath) return fail(400, "bad-request", pkgPath.error);
    const script = readStringField(body.record, "script", 128);
    if ("error" in script) return fail(400, "bad-request", script.error);
    if (pkgPath.value.split("/").includes("..")) {
      return fail(400, "bad-request", "pkgPath must not contain .. segments");
    }
    const resolvedWorkspace = path4.resolve(workspace.value);
    const { packages } = await deps.collectPackages(resolvedWorkspace);
    const pkg = packages.find((candidate) => candidate.pkgPath === pkgPath.value);
    const entry = pkg?.scripts.find((candidate) => candidate.script === script.value);
    if (pkg === void 0 || entry === void 0) {
      return fail(
        400,
        "unknown-script",
        `${pkgPath.value}/${script.value} is not a runnable workspace script`
      );
    }
    const started = await deps.registry.start({
      workspace: resolvedWorkspace,
      pkgPath: pkgPath.value,
      script: script.value,
      command: entry.command,
      pm: pkg.pm
    });
    if (!started.ok) {
      if (started.code === "already-running") {
        return fail(409, "already-running", started.message);
      }
      return fail(500, started.code, started.message);
    }
    return { status: 200, body: started };
  });
}
async function handleStopRequest(deps, request) {
  return guard(async () => {
    if (request.method.toUpperCase() !== "POST") {
      return fail(405, "bad-request", `method ${request.method} is not allowed on stop`);
    }
    const body = readBodyObject(request.body);
    if ("error" in body) return fail(400, "bad-request", body.error);
    const workspace = readStringField(body.record, "workspace", 512);
    if ("error" in workspace) return fail(400, "bad-request", workspace.error);
    const taskId = readStringField(body.record, "taskId", 256);
    if ("error" in taskId) return fail(400, "bad-request", taskId.error);
    const stopped = await deps.registry.stop({
      workspace: path4.resolve(workspace.value),
      taskId: taskId.value
    });
    if (!stopped.ok) {
      if (stopped.code === "not-found") return fail(404, "not-found", stopped.message);
      if (stopped.code === "not-running") return fail(409, "not-running", stopped.message);
      return fail(500, stopped.code, stopped.message);
    }
    return { status: 200, body: stopped };
  });
}
async function handleOutputRequest(deps, request) {
  return guard(async () => {
    if (request.method.toUpperCase() !== "GET") {
      return fail(405, "bad-request", `method ${request.method} is not allowed on output`);
    }
    const url = parseUrl(request);
    const taskId = url.searchParams.get("taskId");
    if (taskId === null || taskId.trim() === "") {
      return fail(400, "bad-request", "taskId query parameter is required");
    }
    if (taskId.length > 256) {
      return fail(400, "bad-request", "taskId is too long");
    }
    const workspaceParam = url.searchParams.get("workspace");
    if (workspaceParam === null || workspaceParam.trim() === "") {
      return fail(400, "bad-request", "workspace query parameter is required");
    }
    if (workspaceParam.length > 512) {
      return fail(400, "bad-request", "workspace is too long");
    }
    const afterParam = url.searchParams.get("after");
    let after = 0;
    if (afterParam !== null) {
      if (!/^\d+$/u.test(afterParam)) {
        return fail(400, "bad-request", "after must be a non-negative integer");
      }
      after = Number(afterParam);
      if (!Number.isSafeInteger(after)) {
        return fail(400, "bad-request", "after is out of range");
      }
    }
    const workspace = path4.resolve(workspaceParam.trim());
    const task = await deps.registry.get(workspace, taskId);
    if (task === void 0) {
      return fail(404, "not-found", `no task ${taskId} in ${workspace}`);
    }
    const log = await deps.readLog(workspaceHashOf2(workspace), taskId, after);
    if (log === void 0) {
      return { status: 200, body: { ok: true, taskId, after, chunk: "", logBytes: 0, status: task.status } };
    }
    return { status: 200, body: { ok: true, taskId, after, chunk: log.chunk, logBytes: log.logBytes, status: task.status } };
  });
}
var ROUTES = {
  scripts: { method: "GET", handler: handleScriptsRequest },
  roster: { method: "GET", handler: handleRosterRequest },
  start: { method: "POST", handler: handleStartRequest },
  stop: { method: "POST", handler: handleStopRequest },
  output: { method: "GET", handler: handleOutputRequest }
};
async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}
function registerRepoTasksRoutes(webServer, deps) {
  return webServer.register({
    kind: "prefix",
    path: ROUTE_PREFIX,
    handler: async (req, res) => {
      const method = (req.method ?? "GET").toUpperCase();
      const url = new URL(req.url ?? "/", "http://repo-tasks.local");
      const suffix = suffixOf(url.pathname);
      const route = suffix === void 0 ? void 0 : ROUTES[suffix];
      let status;
      let body;
      if (route === void 0) {
        status = 404;
        body = { ok: false, code: "bad-request", message: `no repo-tasks route for ${url.pathname}` };
      } else if (method !== route.method) {
        status = 405;
        body = { ok: false, code: "bad-request", message: `method ${method} is not allowed on ${suffix}` };
      } else {
        const request = { method, url: req.url ?? "/", body: await readBody(req) };
        const result = await route.handler(deps, request);
        status = result.status;
        body = result.body;
      }
      const text = JSON.stringify(body);
      res.writeHead(status, {
        "content-type": "application/json; charset=utf-8",
        "content-length": Buffer.byteLength(text),
        "cache-control": "no-store"
      });
      res.end(text);
    }
  });
}

// src/host/scripts.ts
import { access, readFile as readFile4, readdir } from "node:fs/promises";
import path6 from "node:path";

// src/host/local-tasks.ts
import { readFile as readFile3 } from "node:fs/promises";
import path5 from "node:path";
var MAX_NAME_LENGTH = 80;
var MAX_COMMAND_LENGTH = 4e3;
var MAX_DESCRIPTION_LENGTH = 200;
var ENTRY_KEYS = ["name", "command", "description"];
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function validateEntry(value, index) {
  const where = `\u7B2C ${index} \u6761`;
  if (!isRecord(value)) return { ok: false, message: `${where}\u5FC5\u987B\u662F\u4E00\u4E2A\u5BF9\u8C61` };
  for (const key of Object.keys(value)) {
    if (!ENTRY_KEYS.includes(key)) {
      return { ok: false, message: `${where}\u542B\u672A\u77E5\u5B57\u6BB5 ${key}\uFF0C\u53EA\u5141\u8BB8 name / command / description` };
    }
  }
  const name2 = value.name;
  if (typeof name2 !== "string") return { ok: false, message: `${where}\u7684 name \u5FC5\u987B\u662F\u5B57\u7B26\u4E32` };
  const trimmedName = name2.trim();
  if (trimmedName === "") return { ok: false, message: `${where}\u7684 name \u4E0D\u80FD\u4E3A\u7A7A` };
  if (trimmedName.length > MAX_NAME_LENGTH) {
    return { ok: false, message: `${where}\u7684 name \u8D85\u8FC7 ${MAX_NAME_LENGTH} \u4E2A\u5B57\u7B26` };
  }
  const command = value.command;
  if (typeof command !== "string") return { ok: false, message: `${where}\u7684 command \u5FC5\u987B\u662F\u5B57\u7B26\u4E32` };
  const trimmedCommand = command.trim();
  if (trimmedCommand === "") return { ok: false, message: `${where}\u7684 command \u4E0D\u80FD\u4E3A\u7A7A` };
  if (trimmedCommand.length > MAX_COMMAND_LENGTH) {
    return { ok: false, message: `${where}\u7684 command \u8D85\u8FC7 ${MAX_COMMAND_LENGTH} \u4E2A\u5B57\u7B26` };
  }
  const description = value.description;
  if (description !== void 0) {
    if (typeof description !== "string") return { ok: false, message: `${where}\u7684 description \u5FC5\u987B\u662F\u5B57\u7B26\u4E32` };
    if (description.trim().length > MAX_DESCRIPTION_LENGTH) {
      return { ok: false, message: `${where}\u7684 description \u8D85\u8FC7 ${MAX_DESCRIPTION_LENGTH} \u4E2A\u5B57\u7B26` };
    }
  }
  const task = { name: trimmedName, command: trimmedCommand };
  if (description !== void 0 && description.trim() !== "") task.description = description.trim();
  return { ok: true, task };
}
function validateDocument(parsed) {
  if (!isRecord(parsed)) return { ok: false, message: "\u9876\u5C42\u5FC5\u987B\u662F\u4E00\u4E2A\u5BF9\u8C61" };
  const tasks = parsed.tasks;
  if (!Array.isArray(tasks)) return { ok: false, message: "\u9876\u5C42 tasks \u5FC5\u987B\u662F\u6570\u7EC4" };
  const entries = [];
  const seen = /* @__PURE__ */ new Map();
  for (const [offset, raw] of tasks.entries()) {
    const index = offset + 1;
    const result = validateEntry(raw, index);
    if (!result.ok) return result;
    const firstIndex = seen.get(result.task.name);
    if (firstIndex !== void 0) {
      return {
        ok: false,
        message: `\u7B2C ${index} \u6761\u7684 name ${result.task.name} \u4E0E\u7B2C ${firstIndex} \u6761\u91CD\u540D`
      };
    }
    seen.set(result.task.name, index);
    entries.push(result.task);
  }
  return { ok: true, tasks: entries };
}
async function readLocalTasks(root) {
  const absent = { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" };
  const invalid = (message) => ({
    status: { path: LOCAL_TASKS_RELATIVE_PATH, state: "invalid", message },
    tasks: []
  });
  let text;
  try {
    text = await readFile3(path5.join(root, LOCAL_TASKS_RELATIVE_PATH), "utf8");
  } catch (err) {
    if (err.code === "ENOENT") return { status: absent, tasks: [] };
    return invalid(`\u65E0\u6CD5\u8BFB\u53D6 ${LOCAL_TASKS_RELATIVE_PATH}\uFF1A${String(err)}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (err) {
    return invalid(`${LOCAL_TASKS_RELATIVE_PATH} \u4E0D\u662F\u5408\u6CD5\u7684 JSON\uFF1A${String(err)}`);
  }
  const result = validateDocument(parsed);
  if (!result.ok) return invalid(result.message);
  return { status: { path: LOCAL_TASKS_RELATIVE_PATH, state: "loaded" }, tasks: result.tasks };
}

// src/host/scripts.ts
var MAX_SUBMODULE_DEPTH = 3;
async function enumerateScripts(root) {
  const rootPkg = await readPackageJson(path6.join(root, "package.json"));
  if (rootPkg === null) return [];
  const byPath = /* @__PURE__ */ new Map();
  const rootScripts = extractScripts(rootPkg);
  if (rootScripts !== null) {
    byPath.set(".", { pkgPath: ".", kind: "root", pm: await detectPm(root), scripts: rootScripts });
  }
  const { include, exclude } = await readWorkspaceGlobs(path6.join(root, "pnpm-workspace.yaml"));
  const excluded = /* @__PURE__ */ new Set();
  for (const pattern of exclude) {
    for (const dir of await expandGlob(root, pattern)) excluded.add(dir);
  }
  const memberDirs = /* @__PURE__ */ new Set();
  for (const pattern of include) {
    for (const dir of await expandGlob(root, pattern)) memberDirs.add(dir);
  }
  const sorted = [...memberDirs].filter((dir) => dir !== "" && !excluded.has(dir)).sort();
  for (const dir of sorted) {
    const abs = path6.join(root, dir);
    const pkg = await readPackageJson(path6.join(abs, "package.json"));
    if (pkg === null) continue;
    const scripts = extractScripts(pkg);
    if (scripts === null) continue;
    byPath.set(dir, { pkgPath: dir, kind: "workspace", pm: await detectPm(abs), scripts });
  }
  await collectSubmodules(root, "", byPath, /* @__PURE__ */ new Set([path6.resolve(root)]), 0, new Set(sorted));
  const rootEntry = byPath.get(".");
  const rest = [...byPath.values()].filter((pkg) => pkg.pkgPath !== ".").sort((left, right) => left.pkgPath < right.pkgPath ? -1 : left.pkgPath > right.pkgPath ? 1 : 0);
  return rootEntry !== void 0 ? [rootEntry, ...rest] : rest;
}
var LOCAL_PACKAGE_PATH = ".dsh";
async function collectPackages(root) {
  const packages = await enumerateScripts(root);
  const { status, tasks } = await readLocalTasks(root);
  if (tasks.length === 0) return { packages, localTasks: status };
  const local = {
    pkgPath: LOCAL_PACKAGE_PATH,
    kind: "local",
    pm: "shell",
    // Declaration order is the user's own ordering; re-sorting would make the
    // panel disagree with the file they are editing.
    scripts: tasks.map((task) => ({ script: task.name, command: task.command }))
  };
  return { packages: [...packages, local], localTasks: status };
}
async function collectSubmodules(root, prefix, byPath, visited, depth, claimed) {
  if (depth > MAX_SUBMODULE_DEPTH) return;
  const dirAbs = prefix === "" ? root : path6.join(root, prefix);
  for (const rel of await readSubmodulePaths(path6.join(dirAbs, ".gitmodules"))) {
    if (!claimed.has(rel)) continue;
    const subRel = prefix === "" ? rel : `${prefix}/${rel}`;
    const abs = path6.join(root, subRel);
    const resolved = path6.resolve(abs);
    if (visited.has(resolved)) continue;
    visited.add(resolved);
    const globs = await readWorkspaceGlobs(path6.join(abs, "pnpm-workspace.yaml"));
    const existing = byPath.get(subRel);
    if (existing !== void 0) {
      existing.kind = "submodule";
    } else {
      const pkg = await readPackageJson(path6.join(abs, "package.json"));
      if (pkg !== null || globs.include.length > 0) {
        byPath.set(subRel, {
          pkgPath: subRel,
          kind: "submodule",
          pm: await detectPm(abs),
          scripts: pkg !== null ? extractScripts(pkg) ?? [] : []
        });
      }
    }
    const excluded = /* @__PURE__ */ new Set();
    for (const pattern of globs.exclude) {
      for (const dir of await expandGlob(abs, pattern)) excluded.add(dir);
    }
    const members = /* @__PURE__ */ new Set();
    for (const pattern of globs.include) {
      for (const dir of await expandGlob(abs, pattern)) members.add(dir);
    }
    const memberSorted = [...members].filter((dir) => dir !== "" && !excluded.has(dir)).sort();
    for (const member of memberSorted) {
      const memberRel = `${subRel}/${member}`;
      if (byPath.has(memberRel)) continue;
      const memberAbs = path6.join(abs, member);
      const pkg = await readPackageJson(path6.join(memberAbs, "package.json"));
      if (pkg === null) continue;
      const scripts = extractScripts(pkg);
      if (scripts === null) continue;
      byPath.set(memberRel, { pkgPath: memberRel, kind: "workspace", pm: await detectPm(memberAbs), scripts });
    }
    await collectSubmodules(root, subRel, byPath, visited, depth + 1, new Set(memberSorted));
  }
}
async function readSubmodulePaths(file) {
  let text;
  try {
    text = await readFile4(file, "utf8");
  } catch {
    return [];
  }
  const paths = [];
  let inSubmodule = false;
  for (const line of text.split("\n")) {
    const section = /^\s*\[([^\]]*)\]/.exec(line);
    if (section !== null) {
      inSubmodule = /^submodule\b/.test((section[1] ?? "").trim());
      continue;
    }
    if (!inSubmodule) continue;
    const match = /^\s*path\s*=\s*(.*)$/.exec(line);
    if (match === null) continue;
    const value = stripQuotes((match[1] ?? "").trim());
    if (value === "" || value === "." || value.startsWith("/") || value.split("/").includes("..")) continue;
    paths.push(value);
  }
  return paths;
}
async function detectPm(dir) {
  if (await fileExists(path6.join(dir, "pnpm-lock.yaml"))) return "pnpm";
  if (await fileExists(path6.join(dir, "package-lock.json"))) return "npm";
  if (await fileExists(path6.join(dir, "yarn.lock"))) return "yarn";
  return "pnpm";
}
async function readPackageJson(file) {
  try {
    return JSON.parse(await readFile4(file, "utf8"));
  } catch {
    return null;
  }
}
function extractScripts(pkg) {
  if (typeof pkg !== "object" || pkg === null) return null;
  const scripts = pkg.scripts;
  if (typeof scripts !== "object" || scripts === null || Array.isArray(scripts)) return null;
  const entries = [];
  for (const [script, command] of Object.entries(scripts)) {
    if (typeof command !== "string") continue;
    entries.push({ script, command });
  }
  return entries.length > 0 ? entries : null;
}
async function readWorkspaceGlobs(file) {
  let text;
  try {
    text = await readFile4(file, "utf8");
  } catch {
    return { include: [], exclude: [] };
  }
  const include = [];
  const exclude = [];
  let inPackages = false;
  for (const line of text.split("\n")) {
    if (!inPackages) {
      if (/^packages\s*:\s*$/.test(line)) inPackages = true;
      continue;
    }
    const trimmed = line.trim();
    if (trimmed === "" || trimmed.startsWith("#")) continue;
    if (!trimmed.startsWith("- ")) break;
    const item = stripQuotes(trimmed.slice(2).trim());
    if (item === "") continue;
    if (item.startsWith("!")) exclude.push(item.slice(1));
    else include.push(item);
  }
  return { include, exclude };
}
function stripQuotes(value) {
  const first = value[0];
  const last = value[value.length - 1];
  if (value.length >= 2 && (first === "'" && last === "'" || first === '"' && last === '"')) {
    return value.slice(1, -1);
  }
  return value;
}
async function expandGlob(root, pattern) {
  const segments = pattern.split("/").filter((segment) => segment !== "");
  let candidates = [""];
  for (const [index, segment] of segments.entries()) {
    if (segment === "**") {
      const next2 = new Set(candidates);
      for (const candidate of candidates) {
        for (const dir of await listDescendantDirs(root, candidate)) next2.add(dir);
      }
      candidates = [...next2];
      continue;
    }
    const re = segmentToRegExp(segment);
    const isLast = index === segments.length - 1;
    const next = /* @__PURE__ */ new Set();
    for (const candidate of candidates) {
      const names = isLast ? await listEntryNames(root, candidate) : await listSubdirNames(root, candidate);
      for (const name2 of names) {
        if (re.test(name2)) next.add(candidate === "" ? name2 : `${candidate}/${name2}`);
      }
    }
    candidates = [...next];
  }
  return candidates;
}
function segmentToRegExp(segment) {
  let source = "";
  for (const ch of segment) {
    if (ch === "*") source += "[^/]*";
    else if (ch === "?") source += "[^/]";
    else source += ch.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
  }
  return new RegExp(`^${source}$`);
}
async function listDescendantDirs(root, rel) {
  const out = [];
  const queue = [rel];
  for (const current of queue) {
    for (const name2 of await listSubdirNames(root, current)) {
      const child = current === "" ? name2 : `${current}/${name2}`;
      out.push(child);
      queue.push(child);
    }
  }
  return out;
}
async function listEntryNames(root, rel) {
  try {
    return await readdir(path6.join(root, rel));
  } catch {
    return [];
  }
}
async function listSubdirNames(root, rel) {
  try {
    const entries = await readdir(path6.join(root, rel), { withFileTypes: true });
    return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  } catch {
    return [];
  }
}
async function fileExists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

// src/host/spawn.ts
import { spawn } from "node:child_process";
import { close as close3, open as open2 } from "node:fs";
var IS_WINDOWS = process.platform === "win32";
function spawnBin(pm, isWindows) {
  if (pm !== "shell") return pm;
  return isWindows ? "cmd.exe" : "/bin/sh";
}
function pmRunArgs(pm, dir, script, command, isWindows) {
  switch (pm) {
    case "pnpm":
      return ["-C", dir, "run", script];
    case "npm":
      return ["--prefix", dir, "run", script];
    case "yarn":
      return ["--cwd", dir, "run", script];
    case "shell":
      return isWindows ? ["/d", "/s", "/c", command] : ["-c", command];
  }
}
function openAppend(file) {
  return new Promise((resolve, reject) => {
    open2(file, "a", (err, fd) => err ? reject(err) : resolve(fd));
  });
}
function closeQuietly(fd) {
  return new Promise((resolve) => {
    close3(fd, () => resolve());
  });
}
var spawnTask = async ({ pm, dir, script, command, logPath }) => {
  const logFd = await openAppend(logPath);
  try {
    const bin = spawnBin(pm, IS_WINDOWS);
    const child = spawn(bin, pmRunArgs(pm, dir, script, command, IS_WINDOWS), {
      cwd: dir,
      env: process.env,
      detached: true,
      stdio: ["ignore", logFd, logFd]
    });
    child.on("error", () => void 0);
    child.unref();
    if (child.pid === void 0) throw new Error(`spawned ${bin} without a pid`);
    return { pid: child.pid, logFd };
  } catch (err) {
    await closeQuietly(logFd);
    throw err;
  }
};

// src/host/index.ts
var name = PACKAGE_NAME;
var inject = ["sessions", "sessionPersistence"];
var WEB_SERVER_POLL_MS = 250;
var WEB_SERVER_WAIT_MS = 15e3;
function readService(ctx, serviceName) {
  const value = ctx.get?.(serviceName);
  return value === null ? void 0 : value;
}
function asHomePaths(value) {
  if (value === null || typeof value !== "object") return void 0;
  const candidate = value;
  return typeof candidate.dshHomePath === "function" ? candidate : void 0;
}
function resolveDataDir(ctx) {
  const fromService = asHomePaths(readService(ctx, "homePaths"))?.dshHomePath();
  const dshHome = typeof fromService === "string" && fromService !== "" ? fromService : process.env.DSH_HOME ?? path7.join(homedir(), ".dsh");
  return path7.join(dshHome, "repo-tasks");
}
function whenWebServer(ctx, register) {
  const found = () => {
    const service = readService(ctx, "webServer");
    if (service === null || typeof service !== "object") return void 0;
    return typeof service.register === "function" ? service : void 0;
  };
  const immediate = found();
  if (immediate !== void 0) {
    register(immediate);
    return () => {
    };
  }
  let stopped = false;
  const started = Date.now();
  const timer = setInterval(() => {
    if (stopped) return;
    const webServer = found();
    if (webServer !== void 0) {
      stopped = true;
      clearInterval(timer);
      register(webServer);
      return;
    }
    if (Date.now() - started > WEB_SERVER_WAIT_MS) {
      stopped = true;
      clearInterval(timer);
    }
  }, WEB_SERVER_POLL_MS);
  timer.unref?.();
  return () => {
    stopped = true;
    clearInterval(timer);
  };
}
function apply(ctx) {
  const dataDir = resolveDataDir(ctx);
  const sessions = readService(ctx, "sessions");
  const persistence = readService(ctx, "sessionPersistence");
  const registryReady = createRegistry({ dataDir, spawnFn: spawnTask, now: Date.now });
  const registry = {
    start: async (args) => (await registryReady).start(args),
    stop: async (args) => (await registryReady).stop(args),
    list: async (workspace) => (await registryReady).list(workspace),
    get: async (workspace, taskId) => (await registryReady).get(workspace, taskId)
  };
  const resolveWorkspace = async (sessionId) => {
    const live = sessions?.get(sessionId)?.header?.cwd;
    let cwd;
    if (typeof live === "string" && live !== "") {
      cwd = live;
    } else {
      try {
        const persisted = (await persistence?.stat(sessionId))?.header?.cwd;
        if (typeof persisted === "string" && persisted !== "") cwd = persisted;
      } catch {
      }
    }
    if (cwd === void 0) return void 0;
    const workspace = path7.resolve(cwd);
    const workspaceHash = createHash3("sha256").update(workspace).digest("hex").slice(0, 16);
    return { workspace, workspaceHash };
  };
  const deps = {
    registry,
    collectPackages,
    resolveWorkspace,
    reconcile: (workspaceHash) => reconcileWorkspace(dataDir, workspaceHash, { isAlive: defaultIsAlive, now: Date.now }),
    readLog: (workspaceHash, taskId, after) => readLogTail(dataDir, workspaceHash, taskId, after)
  };
  const cancelWait = whenWebServer(ctx, (webServer) => {
    const unregister = registerRepoTasksRoutes(webServer, deps);
    ctx.effect?.(() => unregister);
  });
  ctx.effect?.(() => () => cancelWait());
  ctx.effect?.(() => () => registryReady.then((registry2) => registry2.dispose()));
}
function describe() {
  return { name, slot: "conversation.session.header.actions", id: "repo-tasks" };
}
export {
  apply,
  describe,
  inject,
  name
};
