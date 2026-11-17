// src/shared.ts
var PACKAGE_NAME = "dsh-pr-review";
var ROUTE_PREFIX = "/pr-review/api";
var CREDENTIAL_KEY = "dsh-pr-review/gitee.com";
var GITEE_API_BASE = "https://gitee.com/api/v5";
var PULL_STATES = ["open", "closed", "merged", "all"];
function repoSegment(raw) {
  if (raw === "." || raw === "..") return void 0;
  return /^[A-Za-z0-9_.-]+$/u.test(raw) ? raw : void 0;
}
function pullNumber(raw) {
  const value = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isInteger(value) || value <= 0 || value > Number.MAX_SAFE_INTEGER) return void 0;
  return value;
}
function pullStateOf(raw) {
  if (raw === null || raw === "") return "open";
  return PULL_STATES.includes(raw) ? raw : void 0;
}

// src/host/contract.ts
var PER_PAGE = 100;
function pullsPath(owner, repo, state) {
  const ownerSegment = repoSegment(owner);
  const repoSegmentValue = repoSegment(repo);
  if (ownerSegment === void 0 || repoSegmentValue === void 0) return void 0;
  return `/repos/${ownerSegment}/${repoSegmentValue}/pulls?state=${state}&page=1&per_page=${String(PER_PAGE)}`;
}
function pullPath(owner, repo, number) {
  const ownerSegment = repoSegment(owner);
  const repoSegmentValue = repoSegment(repo);
  const pull = pullNumber(number);
  if (ownerSegment === void 0 || repoSegmentValue === void 0 || pull === void 0) return void 0;
  return `/repos/${ownerSegment}/${repoSegmentValue}/pulls/${String(pull)}`;
}
async function readGiteeToken(credentials) {
  const record = await credentials.readRecord(CREDENTIAL_KEY);
  if (record === void 0 || record.kind !== "api-key") return void 0;
  return typeof record.key === "string" && record.key !== "" ? record.key : void 0;
}
async function describeGiteeCredential(credentials) {
  const info = await credentials.describeRecord(CREDENTIAL_KEY);
  return { configured: info.configured, writable: info.writable };
}
function giteeUrl(path, token) {
  const separator = path.includes("?") ? "&" : "?";
  return `${GITEE_API_BASE}${path}${separator}access_token=${encodeURIComponent(token)}`;
}

// src/host/gitee.ts
var TIMEOUT_MS = 15e3;
var MAX_BYTES = 4 * 1024 * 1024;
var RETRY_DELAY_MS = 1e3;
var MAX_RETRIES = 2;
var defaultSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function asRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
}
function stringOf(value) {
  return typeof value === "string" ? value : "";
}
function refOf(value) {
  const record = asRecord(value);
  return { ref: stringOf(record?.ref), sha: stringOf(record?.sha), label: stringOf(record?.label) };
}
function assigneesOf(value) {
  if (!Array.isArray(value)) return [];
  const assignees = [];
  for (const entry of value) {
    const record = asRecord(entry);
    const login = stringOf(record?.login);
    if (record === void 0 || login === "") continue;
    assignees.push({ login, accept: record.accept === true });
  }
  return assignees;
}
function projectPull(raw) {
  const record = asRecord(raw);
  if (record === void 0) return void 0;
  const number = record.number;
  if (typeof number !== "number" || !Number.isInteger(number) || number <= 0) return void 0;
  const user = asRecord(record.user);
  const mergeable = record.mergeable;
  return {
    number,
    title: stringOf(record.title),
    authorLogin: stringOf(user?.login),
    authorName: stringOf(user?.name),
    state: stringOf(record.state),
    draft: record.draft === true,
    mergeable: typeof mergeable === "boolean" ? mergeable : null,
    head: refOf(record.head),
    base: refOf(record.base),
    createdAt: stringOf(record.created_at),
    updatedAt: stringOf(record.updated_at),
    assignees: assigneesOf(record.assignees)
  };
}
async function readBounded(response, maxBytes) {
  const declared = Number(response.headers.get("content-length") ?? "");
  if (Number.isFinite(declared) && declared > maxBytes) return void 0;
  const reader = response.body?.getReader();
  if (reader === void 0) return void 0;
  const chunks = [];
  let total = 0;
  for (; ; ) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value === void 0) continue;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => void 0);
      return void 0;
    }
    chunks.push(value);
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(merged);
}
function createGiteeClient(options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const timeoutMs = options.timeoutMs ?? TIMEOUT_MS;
  const maxBytes = options.maxBytes ?? MAX_BYTES;
  const retryDelayMs = options.retryDelayMs ?? RETRY_DELAY_MS;
  const maxRetries = options.maxRetries ?? MAX_RETRIES;
  const sleep = options.sleep ?? defaultSleep;
  async function read(path, token, signal) {
    const url = giteeUrl(path, token);
    for (let attempt = 0; ; attempt += 1) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      const combined = signal === void 0 ? controller.signal : AbortSignal.any([controller.signal, signal]);
      let response;
      try {
        response = await fetchImpl(url, { method: "GET", signal: combined, headers: { accept: "application/json" } });
      } catch {
        return { ok: false, error: controller.signal.aborted ? "timeout" : "upstream" };
      } finally {
        clearTimeout(timer);
      }
      if (response.status === 429) {
        if (attempt >= maxRetries) return { ok: false, error: "rate-limited" };
        const retryAfter = Number(response.headers.get("retry-after") ?? "");
        const delay = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1e3 : retryDelayMs * 2 ** attempt;
        await sleep(delay);
        continue;
      }
      if (response.status === 401 || response.status === 403) return { ok: false, error: "unauthorized" };
      if (response.status === 404) return { ok: false, error: "not-found" };
      if (!response.ok) return { ok: false, error: "upstream" };
      let text;
      try {
        text = await readBounded(response, maxBytes);
      } catch {
        return { ok: false, error: controller.signal.aborted ? "timeout" : "upstream" };
      }
      if (text === void 0) return { ok: false, error: "too-large" };
      try {
        return { ok: true, body: JSON.parse(text) };
      } catch {
        return { ok: false, error: "upstream" };
      }
    }
  }
  return {
    async listPulls(owner, repo, state, token, signal) {
      const path = pullsPath(owner, repo, state);
      if (path === void 0) return { ok: false, error: "bad-request" };
      const outcome = await read(path, token, signal);
      if (!outcome.ok) return outcome;
      if (!Array.isArray(outcome.body)) return { ok: false, error: "upstream" };
      const pulls = [];
      for (const raw of outcome.body) {
        const pull = projectPull(raw);
        if (pull !== void 0) pulls.push(pull);
      }
      return { ok: true, pulls, truncated: outcome.body.length >= PER_PAGE };
    },
    async getPull(owner, repo, number, token, signal) {
      const path = pullPath(owner, repo, number);
      if (path === void 0) return { ok: false, error: "bad-request" };
      const outcome = await read(path, token, signal);
      if (!outcome.ok) return outcome;
      const summary = projectPull(outcome.body);
      if (summary === void 0) return { ok: false, error: "upstream" };
      const record = asRecord(outcome.body);
      const detail = { ...summary, body: stringOf(record?.body) };
      return { ok: true, pull: detail };
    }
  };
}

// src/host/routes.ts
function badRequest() {
  return { status: 400, body: { ok: false, error: "bad-request" } };
}
async function handlePrReviewRequest(deps, request) {
  const url = new URL(request.url, "http://dsh.local");
  if (!url.pathname.startsWith(`${ROUTE_PREFIX}/`)) return { status: 404, body: { ok: false, error: "bad-request" } };
  if (request.method !== "GET") return { status: 405, body: { ok: false, error: "bad-request" } };
  const suffix = url.pathname.slice(ROUTE_PREFIX.length + 1);
  try {
    if (suffix === "credential") {
      return { status: 200, body: await deps.describeCredential() };
    }
    if (suffix === "pulls") {
      const owner = repoSegment(url.searchParams.get("owner") ?? "");
      const repo = repoSegment(url.searchParams.get("repo") ?? "");
      const state = pullStateOf(url.searchParams.get("state"));
      if (owner === void 0 || repo === void 0 || state === void 0) return badRequest();
      return { status: 200, body: await deps.loadPulls({ owner, repo, state }) };
    }
    if (suffix === "pull") {
      const owner = repoSegment(url.searchParams.get("owner") ?? "");
      const repo = repoSegment(url.searchParams.get("repo") ?? "");
      const number = pullNumber(url.searchParams.get("number") ?? "");
      if (owner === void 0 || repo === void 0 || number === void 0) return badRequest();
      return { status: 200, body: await deps.loadPull({ owner, repo, number }) };
    }
    return { status: 404, body: { ok: false, error: "bad-request" } };
  } catch {
    return { status: 500, body: { ok: false, error: "unreadable" } };
  }
}
function registerPrReviewRoutes(webServer, deps) {
  return webServer.register({
    kind: "prefix",
    path: ROUTE_PREFIX,
    handler: async (req, res) => {
      const response = await handlePrReviewRequest(deps, {
        method: req.method ?? "GET",
        url: req.url ?? "/"
      });
      sendJson(res, response.status, response.body);
    }
  });
}
function sendJson(res, status, body) {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(text),
    "cache-control": "no-store"
  });
  res.end(text);
}

// src/index.ts
var name = PACKAGE_NAME;
var inject = ["credentials"];
var WEB_SERVER_POLL_MS = 250;
var WEB_SERVER_WAIT_MS = 15e3;
function readService(ctx, serviceName) {
  const value = ctx.get?.(serviceName);
  return value === null ? void 0 : value;
}
function whenWebServer(ctx, onReady) {
  const immediate = readService(ctx, "webServer");
  if (immediate !== void 0) {
    onReady(immediate);
    return;
  }
  const startedAt = Date.now();
  const timer = setInterval(() => {
    const webServer = readService(ctx, "webServer");
    if (webServer !== void 0) {
      clearInterval(timer);
      onReady(webServer);
      return;
    }
    if (Date.now() - startedAt >= WEB_SERVER_WAIT_MS) clearInterval(timer);
  }, WEB_SERVER_POLL_MS);
  timer.unref?.();
}
function apply(ctx) {
  const host = ctx;
  const credentials = readService(host, "credentials");
  const client = createGiteeClient();
  const deps = {
    async describeCredential() {
      if (credentials === void 0) return { configured: false, writable: false };
      return describeGiteeCredential(credentials);
    },
    async loadPulls(query, signal) {
      const token = credentials === void 0 ? void 0 : await readGiteeToken(credentials);
      if (token === void 0) return { ok: false, error: "no-credential" };
      return client.listPulls(query.owner, query.repo, query.state, token, signal);
    },
    async loadPull(query, signal) {
      const token = credentials === void 0 ? void 0 : await readGiteeToken(credentials);
      if (token === void 0) return { ok: false, error: "no-credential" };
      return client.getPull(query.owner, query.repo, query.number, token, signal);
    }
  };
  whenWebServer(host, (webServer) => {
    const unregister = registerPrReviewRoutes(webServer, deps);
    host.effect?.(() => () => {
      unregister();
    });
  });
}
var index_default = { name, inject, apply };
export {
  PACKAGE_NAME,
  apply,
  index_default as default,
  inject,
  name
};
