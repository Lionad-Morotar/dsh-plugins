// src/pattern.ts
function wholeWordSource(source) {
  return `(?<![\\p{L}\\p{N}_\\p{M}])(?:${source})(?![\\p{L}\\p{N}_\\p{M}])`;
}
function escapeLiteral(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
}
function advancePastZeroWidth(text, lastIndex) {
  const codePoint = text.codePointAt(lastIndex);
  return lastIndex + (codePoint !== void 0 && codePoint > 65535 ? 2 : 1);
}
function compileSearchPattern(pattern, mode, caseSensitive, wholeWord) {
  const source = mode === "literal" ? escapeLiteral(pattern) : pattern;
  const wrapped = wholeWord && mode === "literal" ? wholeWordSource(source) : source;
  const flags = caseSensitive ? "gu" : "giu";
  try {
    return { regex: new RegExp(wrapped, flags) };
  } catch (error) {
    return {
      error: "invalid-pattern",
      message: error instanceof Error ? error.message : "pattern could not be compiled"
    };
  }
}

// src/host/budget.ts
var DEFAULT_SCAN_BUDGET_BYTES = 32 * 1024 * 1024;
var DEFAULT_SCAN_BUDGET_MS = 4e3;
var MAX_UNIT_CHARS = 128 * 1024;
function positiveFinite(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : fallback;
}
function resolveUnitCeiling(value) {
  return positiveFinite(value, MAX_UNIT_CHARS);
}
function resolveScanBudget(budget) {
  return {
    bytes: positiveFinite(budget?.bytes, DEFAULT_SCAN_BUDGET_BYTES),
    ms: positiveFinite(budget?.ms, DEFAULT_SCAN_BUDGET_MS)
  };
}

// src/host/extract.ts
function asRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
}
function asInteger(value) {
  return typeof value === "number" && Number.isFinite(value) ? Math.trunc(value) : void 0;
}
function nodeKey(kind, id) {
  return typeof id === "string" && id !== "" ? { nodeKey: `${kind.length}:${kind}${id}` } : {};
}
function assistantNodeKey(data) {
  const turn = data["turn"];
  const step = data["step"];
  return typeof turn === "number" && Number.isFinite(turn) && typeof step === "number" && Number.isFinite(step) ? nodeKey("assistant-step", `${turn}:${step}`) : {};
}
function blockTexts(content, wanted) {
  if (!Array.isArray(content)) return [];
  const texts = [];
  for (const block of content) {
    const record = asRecord(block);
    if (record === void 0) continue;
    const type = record["type"];
    if (typeof type !== "string" || !wanted.includes(type)) continue;
    const text = record["text"];
    if (typeof text === "string" && text !== "") texts.push(text);
  }
  return texts;
}
function collectStrings(value, out, depth = 0) {
  if (depth > 8) return;
  if (typeof value === "string") {
    if (value !== "") out.push(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out, depth + 1);
    return;
  }
  const record = asRecord(value);
  if (record === void 0) return;
  for (const key of Object.keys(record)) collectStrings(record[key], out, depth + 1);
}
function toolCallText(data) {
  const name2 = data["name"];
  if (typeof name2 !== "string" || name2 === "") return void 0;
  const raw = data["arguments"];
  const values = [];
  if (typeof raw === "string") {
    try {
      collectStrings(JSON.parse(raw), values);
    } catch {
      if (raw !== "") values.push(raw);
    }
  } else {
    collectStrings(raw, values);
  }
  return values.length === 0 ? name2 : `${name2}
${values.join("\n")}`;
}
function extractTexts(events) {
  const out = [];
  let currentTurn = null;
  for (const event of events) {
    const record = asRecord(event);
    if (record === void 0) continue;
    const seq = asInteger(record["seq"]);
    if (seq === void 0) continue;
    const type = record["type"];
    if (typeof type !== "string") continue;
    if (type === "turn/end") {
      currentTurn = null;
      continue;
    }
    const data = asRecord(record["data"]);
    if (data === void 0) continue;
    const ownTurn = asInteger(data["turn"]);
    if (type === "turn/start") {
      if (data["turn"] === null) currentTurn = null;
      else if (ownTurn !== void 0) currentTurn = ownTurn;
      continue;
    }
    const turn = data["turn"] === null ? null : ownTurn ?? currentTurn;
    if ((type === "user/message" || type === "assistant/message" || type === "tool/result") && "surfaceOp" in record && record["surfaceOp"] !== "append") continue;
    if (type === "user/message") {
      const text = blockTexts(data["content"], ["text"]).join("");
      if (text !== "") out.push({ seq, turn, kind: "user-text", text, ...nodeKey("input-message", data["id"]) });
      continue;
    }
    if (type === "assistant/message") {
      const message = asRecord(data["message"]);
      if (message === void 0) continue;
      const content = message["content"];
      const identity = assistantNodeKey(data);
      const text = blockTexts(content, ["text"]).join("\n");
      if (text !== "") out.push({ seq, turn, kind: "assistant-text", text, ...identity });
      const reasoning = blockTexts(content, ["reasoning"]).join("\n");
      if (reasoning !== "") out.push({ seq, turn, kind: "reasoning", text: reasoning, ...identity });
      continue;
    }
    if (type === "tool/call") {
      const text = toolCallText(data);
      if (text !== void 0) out.push({ seq, turn, kind: "tool-call", text, ...nodeKey("tool-call", data["callId"]) });
      continue;
    }
    if (type === "tool/result") {
      const message = asRecord(data["message"]);
      if (message === void 0) continue;
      const text = blockTexts(message["content"], ["text"]).join("\n");
      const source = asRecord(message["source"]);
      if (text !== "") out.push({ seq, turn, kind: "tool-result", text, ...nodeKey("tool-call", source?.["callId"]) });
      continue;
    }
    if (type === "command/run") {
      const commandName = data["name"];
      if (typeof commandName !== "string" || commandName === "") continue;
      const args = data["args"];
      const text = typeof args === "string" && args !== "" ? `${commandName} ${args}` : commandName;
      out.push({ seq, turn, kind: "command", text, ...nodeKey("command", data["commandId"]) });
    }
  }
  return out;
}

// src/host/search.ts
var MAX_HITS_PER_EVENT = 50;
var DEFAULT_MAX_HITS = 1e3;
var MAX_HITS_CEILING = 5e3;
var SNIPPET_CONTEXT = 40;
var SNIPPET_MAX_CHARS = 120;
function compilePattern(pattern, mode, caseSensitive, wholeWord) {
  return compileSearchPattern(pattern, mode, caseSensitive, wholeWord);
}
function snippetOf(text, start, end) {
  const from = Math.max(0, start - SNIPPET_CONTEXT);
  const to = Math.min(text.length, end + SNIPPET_CONTEXT);
  const collapsed = text.slice(from, to).replace(/\s+/gu, " ").trim();
  return collapsed.length <= SNIPPET_MAX_CHARS ? collapsed : collapsed.slice(0, SNIPPET_MAX_CHARS);
}
function scanUnit(state, unit) {
  const { regex } = state;
  const ceiling = state.maxUnitChars;
  const text = unit.text.length > ceiling ? unit.text.slice(0, ceiling) : unit.text;
  if (unit.text.length > ceiling) state.unitTruncated = true;
  let perEvent = 0;
  let lineStart = 0;
  for (; ; ) {
    const newline = text.indexOf("\n", lineStart);
    const lineEnd = newline === -1 ? text.length : newline;
    const line = text.slice(lineStart, lineEnd);
    regex.lastIndex = 0;
    let previousIndex = -1;
    for (; ; ) {
      const match = regex.exec(line);
      if (match === null) break;
      if (match.index === previousIndex) break;
      previousIndex = match.index;
      state.total += 1;
      if (perEvent < MAX_HITS_PER_EVENT && state.hits.length < state.maxHits) {
        const start = lineStart + match.index;
        const end = start + match[0].length;
        state.hits.push({
          seq: unit.seq,
          turn: unit.turn,
          kind: unit.kind,
          ...unit.nodeKey === void 0 ? {} : { nodeKey: unit.nodeKey },
          start,
          end,
          snippet: snippetOf(text, start, end),
          text: match[0]
        });
        perEvent += 1;
      } else if (perEvent >= MAX_HITS_PER_EVENT) {
        state.eventHitCapReached = true;
      } else {
        state.hitCapReached = true;
      }
      if (match[0].length === 0) regex.lastIndex = advancePastZeroWidth(line, regex.lastIndex);
      if (regex.lastIndex > line.length) break;
    }
    if (newline === -1) break;
    lineStart = newline + 1;
    if (lineStart > text.length) break;
  }
}
function scanTexts(units, query) {
  const budget = resolveScanBudget(query.budget);
  const now = query.now ?? Date.now;
  const startedAt = now();
  const state = {
    regex: query.regex,
    maxHits: query.maxHits,
    hits: [],
    total: 0,
    stopReason: null,
    hitCapReached: false,
    eventHitCapReached: false,
    unitTruncated: false,
    maxUnitChars: resolveUnitCeiling(query.maxUnitChars),
    scannedChars: 0,
    scannedEvents: 0
  };
  let totalChars = 0;
  for (const unit of units) totalChars += unit.text.length;
  for (const unit of units) {
    const searchableChars = Math.min(unit.text.length, Math.trunc(state.maxUnitChars));
    if (state.scannedChars + searchableChars > budget.bytes) {
      state.stopReason ??= "char-budget";
      break;
    }
    if (now() - startedAt >= budget.ms) {
      state.stopReason ??= "time-budget";
      break;
    }
    state.scannedChars += searchableChars;
    state.scannedEvents += 1;
    scanUnit(state, unit);
  }
  const stopReason = state.stopReason ?? (state.hitCapReached ? "max-hits" : state.eventHitCapReached ? "event-hit-cap" : null);
  return {
    total: state.total,
    truncated: stopReason !== null,
    hits: state.hits,
    scannedEvents: state.scannedEvents,
    scannedChars: state.scannedChars,
    totalChars,
    stopReason,
    unitTruncated: state.unitTruncated
  };
}
function searchEvents(events, query) {
  return scanTexts(extractTexts(events), query);
}

// src/host/routes.ts
var ROUTE_PREFIX = "/chat-search/api";
var SEARCH_SUFFIX = "/search";
function fail(error, status = 400, message) {
  const body = message === void 0 ? { error } : { error, message };
  return { status, body };
}
function stringField(record, key) {
  const value = record[key];
  return typeof value === "string" ? value : void 0;
}
function booleanField(record, key, fallback) {
  const value = record[key];
  return typeof value === "boolean" ? value : fallback;
}
function maxHitsOf(record) {
  const raw = record["maxHits"];
  if (typeof raw !== "number" || !Number.isFinite(raw) || raw <= 0) return DEFAULT_MAX_HITS;
  return Math.min(Math.trunc(raw), MAX_HITS_CEILING);
}
function modeOf(record) {
  const raw = record["mode"];
  if (raw === void 0) return "literal";
  if (raw === "literal" || raw === "regex") return raw;
  return void 0;
}
async function handleSearchRequest(deps, request) {
  const method = request.method.toUpperCase();
  if (method !== "POST") return fail("method-not-allowed", 405);
  const path = new URL(request.url, "http://chat-search.local").pathname;
  if (path !== `${ROUTE_PREFIX}${SEARCH_SUFFIX}`) return fail("not-found", 404);
  let parsed;
  try {
    parsed = JSON.parse(request.body ?? "");
  } catch {
    return fail("invalid-json", 400, "request body is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return fail("invalid-json", 400, "request body must be a JSON object");
  }
  const record = parsed;
  const sessionId = stringField(record, "sessionId");
  if (sessionId === void 0 || sessionId === "") return fail("missing-session-id");
  const pattern = stringField(record, "pattern");
  if (pattern === void 0 || pattern.trim() === "") return fail("empty-pattern");
  const mode = modeOf(record);
  if (mode === void 0) return fail("invalid-mode", 400, "mode must be literal or regex");
  const compiled = compilePattern(
    pattern,
    mode,
    booleanField(record, "caseSensitive", false),
    booleanField(record, "wholeWord", false)
  );
  if ("error" in compiled) return fail(compiled.error, 400, compiled.message);
  let events;
  try {
    events = await deps.readSessionEvents(sessionId);
  } catch (error) {
    return {
      status: 200,
      body: {
        total: 0,
        truncated: false,
        hits: [],
        scannedEvents: 0,
        scannedChars: 0,
        totalChars: 0,
        stopReason: null,
        unitTruncated: false,
        degraded: true
      }
    };
  }
  const result = searchEvents(events, {
    regex: compiled.regex,
    maxHits: maxHitsOf(record),
    ...deps.budget === void 0 ? {} : { budget: deps.budget },
    ...deps.now === void 0 ? {} : { now: deps.now },
    ...deps.maxUnitChars === void 0 ? {} : { maxUnitChars: deps.maxUnitChars }
  });
  return {
    status: 200,
    body: {
      total: result.total,
      truncated: result.truncated,
      hits: result.hits,
      scannedEvents: result.scannedEvents,
      scannedChars: result.scannedChars,
      totalChars: result.totalChars,
      stopReason: result.stopReason,
      unitTruncated: result.unitTruncated,
      degraded: false
    }
  };
}
async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}
function registerSearchRoutes(webServer, deps) {
  return webServer.register({
    kind: "prefix",
    path: ROUTE_PREFIX,
    handler: async (req, res) => {
      const response = await handleSearchRequest(deps, {
        method: req.method ?? "GET",
        url: req.url ?? "/",
        body: await readBody(req)
      });
      const text = JSON.stringify(response.body);
      res.writeHead(response.status, {
        "content-type": "application/json; charset=utf-8",
        "content-length": Buffer.byteLength(text),
        "cache-control": "no-store"
      });
      res.end(text);
    }
  });
}

// src/index.ts
var name = "dsh-chat-search";
var inject = [];
function usableBudget(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : void 0;
}
var Config = {
  "~standard": {
    version: 1,
    vendor: "dsh-chat-search",
    validate: (value) => {
      if (typeof value !== "object" || value === null || Array.isArray(value)) return { value: {} };
      const record = value;
      const config = {};
      const bytes = usableBudget(record["scanBudgetBytes"]);
      if (bytes !== void 0) config.scanBudgetBytes = bytes;
      const ms = usableBudget(record["scanBudgetMs"]);
      if (ms !== void 0) config.scanBudgetMs = ms;
      const unitChars = usableBudget(record["maxUnitChars"]);
      if (unitChars !== void 0) config.maxUnitChars = unitChars;
      const unitBytes = usableBudget(record["maxUnitBytes"]);
      if (unitBytes !== void 0) config.maxUnitBytes = unitBytes;
      return { value: config };
    }
  }
};
var WEB_SERVER_POLL_MS = 250;
var WEB_SERVER_WAIT_MS = 15e3;
function whenWebServer(read, mount) {
  const attempt = () => {
    try {
      const value = read();
      return value === null ? void 0 : value;
    } catch {
      return void 0;
    }
  };
  const present = attempt();
  if (present !== void 0) {
    mount(present);
    return () => void 0;
  }
  const startedAt = Date.now();
  const timer = setInterval(() => {
    const webServer = attempt();
    if (webServer === void 0) {
      if (Date.now() - startedAt >= WEB_SERVER_WAIT_MS) clearInterval(timer);
      return;
    }
    clearInterval(timer);
    mount(webServer);
  }, WEB_SERVER_POLL_MS);
  return () => clearInterval(timer);
}
function readService(ctx, service) {
  return ctx.get?.(service);
}
function apply(ctx, config) {
  const sessionQuery = readService(ctx, "sessionQuery");
  if (sessionQuery === void 0 || typeof sessionQuery.readSession !== "function") {
    ctx.logger?.warn?.(
      "dsh-chat-search: sessionQuery is unavailable; the search route stays unregistered and the client can only search the loaded window"
    );
    return;
  }
  const unitCeiling = config?.maxUnitChars ?? config?.maxUnitBytes;
  const deps = {
    readSessionEvents: async (sessionId) => {
      const snapshot = await sessionQuery.readSession(sessionId);
      return snapshot.events;
    },
    ...config?.scanBudgetBytes === void 0 && config?.scanBudgetMs === void 0 ? {} : {
      budget: {
        ...config.scanBudgetBytes === void 0 ? {} : { bytes: config.scanBudgetBytes },
        ...config.scanBudgetMs === void 0 ? {} : { ms: config.scanBudgetMs }
      }
    },
    ...unitCeiling === void 0 ? {} : { maxUnitChars: unitCeiling }
  };
  ctx.effect(
    () => whenWebServer(() => readService(ctx, "webServer"), (webServer) => {
      ctx.effect(() => registerSearchRoutes(webServer, deps), "dsh-chat-search: search route");
    }),
    "dsh-chat-search: webServer wait"
  );
}
apply.inject = inject;
var index_default = apply;
export {
  Config,
  WEB_SERVER_POLL_MS,
  WEB_SERVER_WAIT_MS,
  apply,
  index_default as default,
  inject,
  name,
  whenWebServer
};
