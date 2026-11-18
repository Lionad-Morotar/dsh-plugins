// src/shared.ts
var PACKAGE_NAME = "dsh-pr-review";
var ROUTE_PREFIX = "/pr-review/api";
var CREDENTIAL_KEY = "dsh-pr-review/gitee";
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
function isSha(raw) {
  return /^[0-9a-fA-F]{4,64}$/u.test(raw);
}
function safeRelativePath(raw) {
  if (raw === "" || raw.includes("\0")) return void 0;
  const unified = raw.split("\\").join("/");
  if (unified.startsWith("/")) return void 0;
  const kept = [];
  for (const part of unified.split("/")) {
    if (part === "" || part === ".") continue;
    if (part === "..") {
      if (kept.length === 0) return void 0;
      kept.pop();
      continue;
    }
    kept.push(part);
  }
  return kept.length === 0 ? void 0 : kept.join("/");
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
function commentsPath(owner, repo, number) {
  const ownerSegment = repoSegment(owner);
  const repoSegmentValue = repoSegment(repo);
  const pull = pullNumber(number);
  if (ownerSegment === void 0 || repoSegmentValue === void 0 || pull === void 0) return void 0;
  return `/repos/${ownerSegment}/${repoSegmentValue}/pulls/${String(pull)}/comments?page=1&per_page=${String(PER_PAGE)}`;
}
function comparePath(owner, repo, baseSha, headSha) {
  const ownerSegment = repoSegment(owner);
  const repoSegmentValue = repoSegment(repo);
  if (ownerSegment === void 0 || repoSegmentValue === void 0) return void 0;
  if (!isSha(baseSha) || !isSha(headSha)) return void 0;
  return `/repos/${ownerSegment}/${repoSegmentValue}/compare/${baseSha}...${headSha}`;
}
function contentsPath(owner, repo, path, ref) {
  const ownerSegment = repoSegment(owner);
  const repoSegmentValue = repoSegment(repo);
  const relative = safeRelativePath(path);
  if (ownerSegment === void 0 || repoSegmentValue === void 0 || relative === void 0) return void 0;
  if (!isSha(ref)) return void 0;
  const encoded = relative.split("/").map((segment) => encodeURIComponent(segment)).join("/");
  return `/repos/${ownerSegment}/${repoSegmentValue}/contents/${encoded}?ref=${ref}`;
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

// src/host/diff.ts
var MAX_DIFF_BYTES = 1024 * 1024;
var MAX_DIFF_LINES = 5e3;
function splitLines(text) {
  if (text === "") return [];
  const lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines;
}
function parseHunkHeader(line) {
  const match = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/u.exec(line);
  if (match === null) return null;
  const heading = match[5] ?? "";
  return {
    oldStart: Number.parseInt(match[1] ?? "0", 10),
    oldLines: Number.parseInt(match[2] ?? "1", 10),
    newStart: Number.parseInt(match[3] ?? "0", 10),
    newLines: Number.parseInt(match[4] ?? "1", 10),
    ...heading === "" ? {} : { heading }
  };
}
function parseHunks(text) {
  const hunks = [];
  let current = null;
  const flush = () => {
    if (current === null) return;
    hunks.push({ ...current.header, lines: current.lines });
    current = null;
  };
  for (const line of splitLines(text)) {
    const header = parseHunkHeader(line);
    if (header !== null) {
      flush();
      current = { header, lines: [], oldLine: header.oldStart, newLine: header.newStart };
      continue;
    }
    if (current === null) continue;
    if (line.startsWith("\\")) continue;
    const marker = line[0];
    const body = line.slice(1);
    if (marker === "+") {
      current.lines.push({ kind: "add", oldLine: null, newLine: current.newLine, text: body });
      current.newLine += 1;
    } else if (marker === "-") {
      current.lines.push({ kind: "del", oldLine: current.oldLine, newLine: null, text: body });
      current.oldLine += 1;
    } else {
      current.lines.push({ kind: "context", oldLine: current.oldLine, newLine: current.newLine, text: body });
      current.oldLine += 1;
      current.newLine += 1;
    }
  }
  flush();
  return hunks;
}
function byteLength(text) {
  return new TextEncoder().encode(text).length;
}
function overBudget(text) {
  if (byteLength(text) > MAX_DIFF_BYTES) return true;
  return splitLines(text).length > MAX_DIFF_LINES;
}
function wholeFileLines(text) {
  if (overBudget(text)) return void 0;
  return splitLines(text);
}
function clampHunks(hunks) {
  const kept = [];
  let lines = 0;
  for (const hunk of hunks) {
    const room = MAX_DIFF_LINES - lines;
    if (room <= 0) break;
    if (hunk.lines.length <= room) {
      kept.push(hunk);
      lines += hunk.lines.length;
      continue;
    }
    kept.push({ ...hunk, lines: hunk.lines.slice(0, room) });
    break;
  }
  return kept;
}
function covers(full, hunks) {
  for (const hunk of hunks) {
    if (hunk.newLines > 0 && hunk.newStart + hunk.newLines - 1 > full.length) return false;
  }
  return true;
}
function assembleTextDiff(path, file, patch, full) {
  const hunks = parseHunks(patch);
  const lineCount = hunks.reduce((total, hunk) => total + hunk.lines.length, 0);
  const truncated = file.truncated || byteLength(patch) > MAX_DIFF_BYTES || lineCount > MAX_DIFF_LINES;
  const kept = truncated ? clampHunks(hunks) : hunks;
  const attachable = !truncated && full !== void 0 && !overBudget(full.join("\n")) && covers(full, kept) ? full : void 0;
  return {
    kind: "text",
    path,
    hunks: kept,
    truncated,
    ...attachable === void 0 ? {} : { full: attachable }
  };
}

// src/host/gitee.ts
var TIMEOUT_MS = 15e3;
var MAX_BYTES = 4 * 1024 * 1024;
var RETRY_DELAY_MS = 1e3;
var MAX_RETRIES = 2;
var DEFAULT_CACHE_MAX_PRS = 8;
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
function credentialGeneration(token) {
  let hash = 2166136261;
  for (let index = 0; index < token.length; index += 1) {
    hash ^= token.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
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
function projectPullDetail(raw) {
  const summary = projectPull(raw);
  if (summary === void 0) return void 0;
  const record = asRecord(raw);
  const labels = [];
  if (Array.isArray(record?.labels)) {
    for (const entry of record.labels) {
      const name2 = stringOf(asRecord(entry)?.name);
      if (name2 !== "") labels.push(name2);
    }
  }
  return {
    ...summary,
    body: stringOf(record?.body),
    labels,
    testers: assigneesOf(record?.testers)
  };
}
var COMPARE_STATUSES = ["added", "modified", "removed", "renamed"];
function countOf(value) {
  const parsed = typeof value === "number" ? value : Number.parseInt(stringOf(value), 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}
function projectCompareFile(record) {
  if (record === void 0) return void 0;
  const filename = stringOf(record.filename);
  if (filename === "") return void 0;
  const status = stringOf(record.status);
  return {
    filename,
    status: COMPARE_STATUSES.includes(status) ? status : "unknown",
    additions: countOf(record.additions),
    deletions: countOf(record.deletions),
    truncated: record.truncated === true
  };
}
function projectCompare(raw) {
  const record = asRecord(raw);
  if (record === void 0 || !Array.isArray(record.files)) return void 0;
  const files = [];
  for (const entry of record.files) {
    const file = projectCompareFile(asRecord(entry));
    if (file !== void 0) files.push(file);
  }
  const commits = [];
  if (Array.isArray(record.commits)) {
    for (const entry of record.commits) {
      const commit = asRecord(entry);
      const sha = stringOf(commit?.sha);
      if (sha === "") continue;
      const message = stringOf(asRecord(commit?.commit)?.message) || stringOf(commit?.message);
      commits.push({ sha, message });
    }
  }
  return {
    files,
    mergeBaseSha: stringOf(asRecord(record.merge_base_commit)?.sha),
    truncated: record.truncated === true,
    ...Array.isArray(record.commits) ? { commits } : {}
  };
}
function contentsText(raw) {
  const record = asRecord(raw);
  if (record === void 0 || !("content" in record) && !("encoding" in record)) return void 0;
  const sizeValue = record.size;
  const size = typeof sizeValue === "number" && Number.isFinite(sizeValue) && sizeValue >= 0 ? sizeValue : null;
  if (record.encoding !== "base64" || typeof record.content !== "string") return { text: void 0, size };
  try {
    const binary = atob(record.content.replace(/\s/gu, ""));
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    return { text: new TextDecoder("utf-8", { fatal: true }).decode(bytes), size };
  } catch {
    return { text: void 0, size };
  }
}
function projectComment(raw) {
  const record = asRecord(raw);
  if (record === void 0) return void 0;
  const id = record.id;
  if (typeof id !== "number" || !Number.isInteger(id) || id <= 0) return void 0;
  const user = asRecord(record.user);
  const path = typeof record.path === "string" && record.path !== "" ? record.path : null;
  const newLineValue = record.new_line;
  const newLine = typeof newLineValue === "number" && Number.isInteger(newLineValue) && newLineValue > 0 ? newLineValue : null;
  const replyValue = record.in_reply_to_id;
  const inReplyToId = typeof replyValue === "number" && Number.isInteger(replyValue) && replyValue > 0 ? replyValue : null;
  return {
    id,
    path,
    newLine,
    body: stringOf(record.body),
    authorLogin: stringOf(user?.login),
    authorName: stringOf(user?.name),
    createdAt: stringOf(record.created_at),
    inReplyToId
  };
}
function raceAbort(promise, signal) {
  if (signal === void 0) return promise;
  if (signal.aborted) return Promise.reject(new DOMException("The read was aborted", "AbortError"));
  return new Promise((resolve, reject) => {
    const onAbort = () => reject(new DOMException("The read was aborted", "AbortError"));
    signal.addEventListener("abort", onAbort, { once: true });
    promise.then(
      (value) => {
        signal.removeEventListener("abort", onAbort);
        resolve(value);
      },
      (error) => {
        signal.removeEventListener("abort", onAbort);
        reject(error);
      }
    );
  });
}
async function readBounded(response, maxBytes, signal) {
  const declared = Number(response.headers.get("content-length") ?? "");
  if (Number.isFinite(declared) && declared > maxBytes) return void 0;
  const reader = response.body?.getReader();
  if (reader === void 0) return void 0;
  const chunks = [];
  let total = 0;
  try {
    for (; ; ) {
      const { done, value } = await raceAbort(reader.read(), signal);
      if (done) break;
      if (value === void 0) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        void reader.cancel().catch(() => void 0);
        return void 0;
      }
      chunks.push(value);
    }
  } catch (error) {
    void reader.cancel().catch(() => void 0);
    throw error;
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
  const cacheMaxPrs = options.cacheMaxPrs ?? DEFAULT_CACHE_MAX_PRS;
  const spines = /* @__PURE__ */ new Map();
  function spineKey(owner, repo, number, token) {
    return `${owner}/${repo}/${String(number)}/${credentialGeneration(token)}`;
  }
  async function loadSpine(owner, repo, number, token, signal, preRead) {
    const detail = preRead ?? await readPull(owner, repo, number, token, signal);
    if (!detail.ok) return detail;
    const path = comparePath(owner, repo, detail.pull.base.sha, detail.pull.head.sha);
    if (path === void 0) return { ok: false, error: "bad-request" };
    const outcome = await read(path, token, signal);
    if (!outcome.ok) return outcome;
    const compare = projectCompare(outcome.body);
    if (compare === void 0) return { ok: false, error: "upstream" };
    const rawFiles = /* @__PURE__ */ new Map();
    const record = asRecord(outcome.body);
    if (Array.isArray(record?.files)) {
      for (const entry of record.files) {
        const fileRecord = asRecord(entry);
        const filename = stringOf(fileRecord?.filename);
        if (fileRecord !== void 0 && filename !== "" && !rawFiles.has(filename)) rawFiles.set(filename, fileRecord);
      }
    }
    return { ok: true, spine: { pull: detail.pull, compare, rawFiles } };
  }
  async function readSpine(owner, repo, number, token, signal, refresh, validate = false) {
    const key = spineKey(owner, repo, number, token);
    if (refresh) spines.delete(key);
    const hit = spines.get(key);
    let preRead;
    if (hit !== void 0) {
      if (!validate) {
        spines.delete(key);
        spines.set(key, hit);
        return hit;
      }
      const cached = await hit;
      if (cached.ok && spines.get(key) === hit) {
        const fresh = await readPull(owner, repo, number, token, signal);
        if (fresh.ok && fresh.pull.head.sha === cached.spine.pull.head.sha && fresh.pull.updatedAt === cached.spine.pull.updatedAt) {
          if (spines.get(key) === hit) {
            spines.delete(key);
            spines.set(key, hit);
          }
          return hit;
        }
        if (spines.get(key) === hit) spines.delete(key);
        if (fresh.ok) preRead = fresh;
      }
    }
    const request = loadSpine(owner, repo, number, token, signal, preRead);
    spines.set(key, request);
    while (spines.size > cacheMaxPrs) {
      const oldest = spines.keys().next().value;
      if (oldest === void 0) break;
      spines.delete(oldest);
    }
    void request.then((outcome) => {
      if (!outcome.ok && spines.get(key) === request) spines.delete(key);
    });
    return request;
  }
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
        clearTimeout(timer);
        return { ok: false, error: controller.signal.aborted ? "timeout" : "upstream" };
      }
      if (response.status === 429) {
        clearTimeout(timer);
        if (attempt >= maxRetries) return { ok: false, error: "rate-limited" };
        const retryAfter = Number(response.headers.get("retry-after") ?? "");
        const delay = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1e3 : retryDelayMs * 2 ** attempt;
        await sleep(delay);
        continue;
      }
      if (response.status === 401 || response.status === 403) {
        clearTimeout(timer);
        return { ok: false, error: "unauthorized" };
      }
      if (response.status === 404) {
        clearTimeout(timer);
        return { ok: false, error: "not-found" };
      }
      if (!response.ok) {
        clearTimeout(timer);
        return { ok: false, error: "upstream" };
      }
      let text;
      try {
        text = await readBounded(response, maxBytes, combined);
      } catch {
        return { ok: false, error: controller.signal.aborted ? "timeout" : "upstream" };
      } finally {
        clearTimeout(timer);
      }
      if (text === void 0) return { ok: false, error: "too-large" };
      try {
        return { ok: true, body: JSON.parse(text) };
      } catch {
        return { ok: false, error: "upstream" };
      }
    }
  }
  async function readPull(owner, repo, number, token, signal) {
    const path = pullPath(owner, repo, number);
    if (path === void 0) return { ok: false, error: "bad-request" };
    const outcome = await read(path, token, signal);
    if (!outcome.ok) return outcome;
    const detail = projectPullDetail(outcome.body);
    if (detail === void 0) return { ok: false, error: "upstream" };
    return { ok: true, pull: detail };
  }
  async function readContents(owner, repo, path, ref, token, signal) {
    const built = contentsPath(owner, repo, path, ref);
    if (built === void 0) return { ok: false, error: "bad-request" };
    const outcome = await read(built, token, signal);
    if (!outcome.ok) return outcome;
    const decoded = contentsText(outcome.body);
    if (decoded === void 0) return { ok: false, error: "upstream" };
    return { ok: true, text: decoded.text, size: decoded.size };
  }
  async function readWholeFile(owner, repo, path, ref, token, signal) {
    const contents = await readContents(owner, repo, path, ref, token, signal);
    if (!contents.ok || contents.text === void 0) return void 0;
    return wholeFileLines(contents.text);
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
    getPull: readPull,
    contents: readContents,
    async listComments(owner, repo, number, token, signal) {
      const path = commentsPath(owner, repo, number);
      if (path === void 0) return { ok: false, error: "bad-request" };
      const outcome = await read(path, token, signal);
      if (!outcome.ok) return outcome;
      if (!Array.isArray(outcome.body)) return { ok: false, error: "upstream" };
      const comments = [];
      for (const raw of outcome.body) {
        const comment = projectComment(raw);
        if (comment !== void 0) comments.push(comment);
      }
      return { ok: true, comments };
    },
    async listFiles(owner, repo, number, token, signal, refresh) {
      const outcome = await readSpine(owner, repo, number, token, signal, refresh === true, true);
      if (!outcome.ok) return outcome;
      return { ok: true, ...outcome.spine.compare };
    },
    async fileDiff(owner, repo, number, path, token, signal, refresh) {
      const outcome = await readSpine(owner, repo, number, token, signal, refresh === true);
      if (!outcome.ok) return outcome;
      const { pull, rawFiles } = outcome.spine;
      const fileRecord = rawFiles.get(path);
      const file = projectCompareFile(fileRecord);
      if (file === void 0 || fileRecord === void 0) return { ok: false, error: "bad-request" };
      const patch = typeof fileRecord.patch === "string" ? fileRecord.patch : "";
      const ref = file.status === "removed" ? pull.base.sha : pull.head.sha;
      if (patch === "") {
        const contents = await readContents(owner, repo, path, ref, token, signal);
        return { ok: true, diff: { kind: "binary", path, bytes: contents.ok ? contents.size : null } };
      }
      if (file.status === "removed" || file.status === "added") {
        const contents = await readContents(owner, repo, path, ref, token, signal);
        if (!contents.ok) return contents;
        if (contents.text === void 0) return { ok: true, diff: { kind: "binary", path, bytes: contents.size } };
        const lines = wholeFileLines(contents.text);
        if (lines === void 0) return { ok: false, error: "too-large" };
        return { ok: true, diff: { kind: file.status === "removed" ? "deleted" : "added", path, lines } };
      }
      const full = file.truncated || overBudget(patch) ? void 0 : await readWholeFile(owner, repo, path, ref, token, signal);
      return { ok: true, diff: assembleTextDiff(path, file, patch, full) };
    }
  };
}

// src/host/routes.ts
function badRequest() {
  return { status: 400, body: { ok: false, error: "bad-request" } };
}
function refreshFlag(url) {
  return url.searchParams.get("refresh") === "1" ? { refresh: true } : {};
}
async function handlePrReviewRequest(deps, request) {
  const url = new URL(request.url, "http://dsh.local");
  if (!url.pathname.startsWith(`${ROUTE_PREFIX}/`)) return { status: 404, body: { ok: false, error: "bad-request" } };
  const suffix = url.pathname.slice(ROUTE_PREFIX.length + 1);
  try {
    if (suffix === "credential") {
      return { status: 200, body: await deps.describeCredential() };
    }
    if (suffix === "repo-default") {
      const sessionId = url.searchParams.get("sessionId");
      if (sessionId === null || sessionId.trim() === "" || sessionId.length > 256) return badRequest();
      return { status: 200, body: await deps.loadRepoDefault(sessionId) };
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
    if (suffix === "files") {
      const owner = repoSegment(url.searchParams.get("owner") ?? "");
      const repo = repoSegment(url.searchParams.get("repo") ?? "");
      const number = pullNumber(url.searchParams.get("number") ?? "");
      if (owner === void 0 || repo === void 0 || number === void 0) return badRequest();
      return { status: 200, body: await deps.loadFiles({ owner, repo, number, ...refreshFlag(url) }) };
    }
    if (suffix === "diff") {
      const owner = repoSegment(url.searchParams.get("owner") ?? "");
      const repo = repoSegment(url.searchParams.get("repo") ?? "");
      const number = pullNumber(url.searchParams.get("number") ?? "");
      const path = safeRelativePath(url.searchParams.get("path") ?? "");
      if (owner === void 0 || repo === void 0 || number === void 0 || path === void 0) return badRequest();
      return { status: 200, body: await deps.loadDiff({ owner, repo, number, path, ...refreshFlag(url) }) };
    }
    if (suffix === "comments") {
      const owner = repoSegment(url.searchParams.get("owner") ?? "");
      const repo = repoSegment(url.searchParams.get("repo") ?? "");
      const number = pullNumber(url.searchParams.get("number") ?? "");
      if (owner === void 0 || repo === void 0 || number === void 0) return badRequest();
      return { status: 200, body: await deps.loadComments({ owner, repo, number }) };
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

// src/host/workspace.ts
import { realpath } from "node:fs/promises";
var DEFAULT_TIMEOUT_MS = 5e3;
var DEFAULT_MAX_BYTES = 64 * 1024;
var READ_ONLY_ENV = {
  GIT_TERMINAL_PROMPT: "0",
  GIT_PAGER: "cat",
  GIT_EXTERNAL_DIFF: ""
};
function createRemoteGitRunner(input) {
  const timeoutMs = input.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxBytes = input.maxBytes ?? DEFAULT_MAX_BYTES;
  return {
    async run(args, cwd) {
      const subprocess = input.subprocess;
      if (subprocess === void 0) return { argv: args, exitCode: null, stdout: "", timedOut: false };
      for (const arg of args) {
        if (typeof arg !== "string" || arg.includes("\0")) {
          throw new TypeError("pr-review git runner: argv entries must be NUL-free strings");
        }
      }
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const handle = subprocess.spawn({
          argv: ["git", ...args],
          cwd,
          env: READ_ONLY_ENV,
          graceMs: 500,
          signal: controller.signal,
          stdio: {
            stdin: "ignore",
            stdout: { collect: { maxBytes } },
            stderr: { collect: { maxBytes } }
          }
        });
        const { exitCode } = await handle.done;
        const stdout = handle.collected.stdout?.readFrom(0).text ?? "";
        return {
          argv: args,
          exitCode: controller.signal.aborted ? null : exitCode,
          stdout,
          timedOut: controller.signal.aborted
        };
      } catch {
        return { argv: args, exitCode: null, stdout: "", timedOut: false };
      } finally {
        clearTimeout(timer);
      }
    }
  };
}
var REMOTE_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/u;
function remoteQueryViolation(args) {
  for (const arg of args) {
    if (typeof arg !== "string" || arg.includes("\0")) return "argv entries must be NUL-free strings";
  }
  if (args[0] !== "remote") return "only git remote queries are whitelisted";
  if (args.length === 1) return null;
  if (args.length === 3 && args[1] === "get-url" && REMOTE_NAME.test(args[2] ?? "")) return null;
  return "only `remote` and `remote get-url <name>` are whitelisted";
}
function parseGiteeRemote(raw) {
  const text = raw.trim();
  if (text === "") return void 0;
  if (/\/\.\.?(?:\/|$)/u.test(text)) return void 0;
  let host;
  let path;
  if (text.includes("://")) {
    let url;
    try {
      url = new URL(text);
    } catch {
      return void 0;
    }
    if (url.protocol !== "https:" && url.protocol !== "http:" && url.protocol !== "ssh:" && url.protocol !== "git:") {
      return void 0;
    }
    host = url.hostname;
    path = url.pathname;
  } else {
    const scp = /^(?:[A-Za-z0-9._-]+@)?([A-Za-z0-9.-]+):(.+)$/u.exec(text);
    if (scp === null) return void 0;
    host = scp[1] ?? "";
    path = `/${scp[2] ?? ""}`;
  }
  if (host.toLowerCase() !== "gitee.com") return void 0;
  let trimmed = path.replace(/\/+$/u, "");
  if (trimmed.endsWith(".git")) trimmed = trimmed.slice(0, -4);
  const parts = trimmed.split("/");
  if (parts.length !== 3 || parts[0] !== "") return void 0;
  const owner = repoSegment(parts[1] ?? "");
  const repo = repoSegment(parts[2] ?? "");
  if (owner === void 0 || repo === void 0) return void 0;
  return { owner, repo };
}
async function canonicalPath(dir) {
  try {
    return await realpath(dir);
  } catch {
    return dir;
  }
}
async function readRepoDefault(sessionId, input) {
  const live = input.sessions?.get(sessionId);
  let cwd = live?.header?.cwd;
  let known = live !== void 0;
  if (typeof cwd !== "string" || cwd === "") {
    try {
      const persisted = await input.persistence?.stat(sessionId);
      if (persisted !== void 0) {
        known = true;
        const persistedCwd = persisted.header?.cwd;
        if (typeof persistedCwd === "string" && persistedCwd !== "") cwd = persistedCwd;
      }
    } catch {
    }
  }
  if (!known) return { ok: false, error: "no-session" };
  if (typeof cwd !== "string" || cwd === "") return { ok: false, error: "no-cwd" };
  const workspace = await canonicalPath(cwd);
  const query = async (args) => {
    if (remoteQueryViolation(args) !== null) return void 0;
    try {
      return await input.git.run(args, workspace);
    } catch {
      return void 0;
    }
  };
  const listed = await query(["remote"]);
  if (listed === void 0 || listed.timedOut || listed.exitCode === null) return { ok: false, error: "unreadable" };
  if (listed.exitCode !== 0) return { ok: false, error: "no-repo" };
  const names = listed.stdout.split("\n").map((line) => line.trim()).filter((line) => line !== "");
  const ordered = names.includes("origin") ? ["origin", ...names.filter((name2) => name2 !== "origin")] : names;
  for (const name2 of ordered) {
    const answer = await query(["remote", "get-url", name2]);
    if (answer === void 0 || answer.timedOut || answer.exitCode !== 0) continue;
    const firstLine = answer.stdout.trim().split("\n")[0] ?? "";
    const parsed = parseGiteeRemote(firstLine);
    if (parsed !== void 0) return { ok: true, owner: parsed.owner, repo: parsed.repo };
  }
  return { ok: false, error: "no-remote" };
}

// src/index.ts
var name = PACKAGE_NAME;
var inject = ["credentials", "subprocess", "sessions", "sessionPersistence"];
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
  const sessions = readService(host, "sessions");
  const persistence = readService(host, "sessionPersistence");
  const subprocess = readService(host, "subprocess");
  const client = createGiteeClient();
  const git = createRemoteGitRunner({ subprocess });
  const deps = {
    async describeCredential() {
      if (credentials === void 0) return { configured: false, writable: false };
      return describeGiteeCredential(credentials);
    },
    async loadRepoDefault(sessionId) {
      return readRepoDefault(sessionId, { git, sessions, persistence });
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
    },
    async loadFiles(query, signal) {
      const token = credentials === void 0 ? void 0 : await readGiteeToken(credentials);
      if (token === void 0) return { ok: false, error: "no-credential" };
      return client.listFiles(query.owner, query.repo, query.number, token, signal, query.refresh);
    },
    async loadDiff(query, signal) {
      const token = credentials === void 0 ? void 0 : await readGiteeToken(credentials);
      if (token === void 0) return { ok: false, error: "no-credential" };
      return client.fileDiff(query.owner, query.repo, query.number, query.path, token, signal, query.refresh);
    },
    async loadComments(query, signal) {
      const token = credentials === void 0 ? void 0 : await readGiteeToken(credentials);
      if (token === void 0) return { ok: false, error: "no-credential" };
      return client.listComments(query.owner, query.repo, query.number, token, signal);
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
