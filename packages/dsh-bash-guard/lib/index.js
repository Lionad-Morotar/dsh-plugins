// src/index.ts
import { readFileSync as readFileSync2, statSync as statSync2 } from "node:fs";
import { homedir as homedir2 } from "node:os";
import { join as join2 } from "node:path";

// src/ancestry.ts
import { readFileSync, readdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { zstdDecompressSync } from "node:zlib";
var MAX_DEPTH = 12;
var headers = /* @__PURE__ */ new Map();
function firstLine(text) {
  const index = text.indexOf("\n");
  return index === -1 ? text : text.slice(0, index);
}
function parentOfHeader(line) {
  const trimmed = line.trim();
  if (trimmed.length === 0) return null;
  try {
    const parsed = JSON.parse(trimmed);
    if (typeof parsed !== "object" || parsed === null) return null;
    const value = parsed.parentSession;
    return typeof value === "string" && value.length > 0 ? value : null;
  } catch {
    return null;
  }
}
function ancestryOf(sessionId, readParent, maxDepth = MAX_DEPTH) {
  const chain = [sessionId];
  const seen = new Set(chain);
  let current = sessionId;
  for (let depth = 0; depth < maxDepth; depth += 1) {
    let parent;
    try {
      parent = readParent(current);
    } catch {
      break;
    }
    if (typeof parent !== "string" || parent.length === 0 || seen.has(parent)) break;
    chain.push(parent);
    seen.add(parent);
    current = parent;
  }
  return chain;
}
var resolved = /* @__PURE__ */ new Map();
function sessionFile(sessionId, root) {
  const cached = resolved.get(`${root}|${sessionId}`);
  if (cached !== void 0) return cached;
  let entries;
  try {
    entries = readdirSync(root);
  } catch {
    return null;
  }
  for (const slug of entries) {
    const candidate = join(root, slug, sessionId, "session.v4.jsonl.zstd");
    try {
      statSync(candidate);
    } catch {
      continue;
    }
    resolved.set(`${root}|${sessionId}`, candidate);
    return candidate;
  }
  return null;
}
function makeParentReader(options = {}) {
  const root = options.root ?? join(homedir(), ".dsh", "sessions");
  return (sessionId) => {
    const file = sessionFile(sessionId, root);
    if (file === null) return null;
    let stat;
    try {
      const info = statSync(file);
      stat = { mtimeMs: info.mtimeMs, size: info.size };
    } catch {
      return null;
    }
    const cached = headers.get(file);
    if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
      return cached.parentSession;
    }
    let parent = null;
    try {
      parent = parentOfHeader(firstLine(zstdDecompressSync(readFileSync(file)).toString("utf8")));
    } catch {
      parent = null;
    }
    headers.set(file, { ...stat, parentSession: parent });
    return parent;
  };
}

// src/rules.ts
var SEGMENT_SPLIT = /\s*(?:&&|\|\||[;|\n])\s*/;
function globToRegExp(pattern) {
  let out = "^";
  for (const ch of pattern) {
    if (ch === "*") out += "[\\s\\S]*";
    else if (ch === "?") out += "[\\s\\S]";
    else out += ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(`${out}$`);
}
function normalizeCommand(command) {
  return command.split("\n").map((line) => line.trim().replace(/[ \t]+/g, " ")).join("\n").trim();
}
function segmentsOf(command) {
  return normalizeCommand(command).split(SEGMENT_SPLIT).map((part) => part.trim()).filter((part) => part.length > 0);
}
function parseRules(entries) {
  const allow = [];
  const deny = [];
  for (const raw of entries) {
    const text = String(raw ?? "").trim();
    if (text.length === 0 || text.startsWith("#")) continue;
    if (text.startsWith("!")) {
      const pattern = text.slice(1).trim();
      if (pattern.length > 0) deny.push(pattern);
      continue;
    }
    allow.push(text);
  }
  return { allow, deny };
}
function compileRules(raw) {
  return {
    defaultAllow: raw.defaultAllow,
    allow: raw.allow.map(globToRegExp),
    allowSource: [...raw.allow],
    deny: raw.deny.map(globToRegExp),
    denySource: [...raw.deny]
  };
}
var denyReason = (rule, matched) => `bash \u88AB\u62D2\u7EDD\uFF1A\u547D\u4E2D\u62D2\u7EDD\u89C4\u5219 "${rule}"\uFF08\u88AB\u6321\u4E0B\u7684\u7247\u6BB5\uFF1A${matched}\uFF09\u3002\u8FD9\u7C7B\u52A8\u4F5C\u4E0D\u5728\u672C\u4F1A\u8BDD\u7684\u804C\u8D23\u8303\u56F4\u5185\uFF0C\u9700\u8981\u505A\u5C31\u901A\u77E5\u7F16\u6392\u8005\uFF0C\u7531\u5B83\u6D3E\u53D1\u7ED9\u5BF9\u5E94\u7684 worker\u3002`;
var notAllowedReason = (command) => `bash \u88AB\u62D2\u7EDD\uFF1A\u8FD9\u6761\u547D\u4EE4\u4E0D\u5728\u5141\u8BB8\u6E05\u5355\u91CC\uFF08${command.length > 80 ? `${command.slice(0, 80)}\u2026` : command}\uFF09\u3002\u672C\u4F1A\u8BDD\u53EA\u5141\u8BB8\u6267\u884C\u6E05\u5355\u5185\u7684\u6838\u5FC3\u52A8\u4F5C\uFF0C\u5176\u4F59\u5DE5\u4F5C\u8BF7\u901A\u77E5\u7F16\u6392\u8005\uFF0C\u7531\u5B83\u6D3E\u53D1\u7ED9\u5BF9\u5E94\u7684 worker\u3002`;
function decide(command, rules) {
  const normalized = normalizeCommand(command);
  if (normalized.length === 0) return { denied: false };
  const segments = segmentsOf(normalized);
  for (let index = 0; index < rules.deny.length; index += 1) {
    const re = rules.deny[index];
    const rule = rules.denySource[index];
    const hit = segments.find((segment) => re.test(segment));
    if (hit !== void 0) return { denied: true, reason: denyReason(rule, hit), matched: hit };
  }
  for (let index = 0; index < rules.allow.length; index += 1) {
    if (rules.allow[index].test(normalized)) {
      return { denied: false, matched: rules.allowSource[index] };
    }
  }
  if (rules.defaultAllow) return { denied: false };
  return { denied: true, reason: notAllowedReason(normalized) };
}
function expandHome(input, home) {
  if (!input.startsWith("~")) return input;
  if (input === "~") return home;
  if (input.startsWith("~/")) return `${home}/${input.slice(2)}`;
  return input;
}

// src/index.ts
var name = "bash-guard";
var inject = ["tools"];
var TARGET_TOOL = "bash";
var cache = /* @__PURE__ */ new Map();
function readJsonCached(path) {
  let mtimeMs;
  try {
    mtimeMs = statSync2(path).mtimeMs;
  } catch {
    return void 0;
  }
  const cached = cache.get(path);
  if (cached !== void 0 && cached.mtimeMs === mtimeMs) return cached.value;
  let value;
  try {
    value = JSON.parse(readFileSync2(path, "utf8"));
  } catch {
    value = void 0;
  }
  cache.set(path, { mtimeMs, value });
  return value;
}
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var asStringArray = (value) => Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
function loadPolicy(file, home = homedir2()) {
  const raw = readJsonCached(expandHome(file, home));
  if (!isRecord(raw)) return { scopes: [] };
  const fileDefault = typeof raw.defaultAllow === "boolean" ? raw.defaultAllow : true;
  const entries = Array.isArray(raw.scopes) ? raw.scopes : [];
  const scopes = [];
  for (const entry of entries) {
    if (!isRecord(entry)) continue;
    const id = typeof entry.id === "string" ? entry.id : "";
    const sessionFile2 = typeof entry.sessionFile === "string" ? entry.sessionFile : "";
    if (id === "" || sessionFile2 === "") continue;
    const resolved2 = (readSessionIdPointer(expandHome(sessionFile2, home)) ?? "").trim();
    if (resolved2 === "") continue;
    const parsed = parseRules(asStringArray(entry.rules));
    scopes.push({
      id,
      sessionId: resolved2,
      includeDescendants: entry.includeDescendants !== false,
      rules: compileRules({
        defaultAllow: typeof entry.defaultAllow === "boolean" ? entry.defaultAllow : fileDefault,
        allow: parsed.allow,
        deny: parsed.deny
      })
    });
  }
  return { scopes };
}
function readSessionIdPointer(path) {
  let mtimeMs;
  try {
    mtimeMs = statSync2(path).mtimeMs;
  } catch {
    return void 0;
  }
  const key = `${path}#text`;
  const cached = cache.get(key);
  if (cached !== void 0 && cached.mtimeMs === mtimeMs) return cached.value;
  let text;
  try {
    text = readFileSync2(path, "utf8").trim();
  } catch {
    text = void 0;
  }
  cache.set(key, { mtimeMs, value: text });
  return text;
}
function commandOf(args) {
  if (typeof args === "string") return args;
  if (!isRecord(args)) return "";
  const command = args.command;
  if (typeof command === "string") return command;
  return "";
}
function identityOf(sessionId, readParent) {
  if (readParent === void 0) return [sessionId];
  return ancestryOf(sessionId, readParent).filter((id) => typeof id === "string" && id.length > 0);
}
function decideCall(policy, args, identities) {
  const command = commandOf(args);
  if (normalizeCommand(command).length === 0) return void 0;
  for (const scope of policy.scopes) {
    const hit = scope.includeDescendants ? identities.includes(scope.sessionId) : identities[0] === scope.sessionId;
    if (!hit) continue;
    const decision = decide(command, scope.rules);
    if (decision.denied) return { scope: scope.id, decision };
  }
  return void 0;
}
function apply(ctx, config = {}) {
  const rulesFile = typeof config.rulesFile === "string" && config.rulesFile.length > 0 ? config.rulesFile : join2(homedir2(), ".dsh", "bash-guard", "rules.json");
  const tools = ctx.tools;
  if (tools === void 0 || typeof tools.guard !== "function") return;
  const readParent = makeParentReader();
  tools.guard((execution) => {
    if (execution.name !== TARGET_TOOL) return void 0;
    const sessionId = execution.agent?.id;
    if (typeof sessionId !== "string" || sessionId.length === 0) return void 0;
    const policy = loadPolicy(rulesFile);
    if (policy.scopes.length === 0) return void 0;
    const identities = identityOf(sessionId, readParent);
    return decideCall(policy, execution.arguments, identities)?.decision.reason;
  });
}
export {
  ancestryOf,
  apply,
  commandOf,
  compileRules,
  decide,
  decideCall,
  expandHome,
  firstLine,
  globToRegExp,
  identityOf,
  inject,
  loadPolicy,
  makeParentReader,
  name,
  normalizeCommand,
  parentOfHeader,
  parseRules
};
