var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __knownSymbol = (name2, symbol) => (symbol = Symbol[name2]) ? symbol : /* @__PURE__ */ Symbol.for("Symbol." + name2);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __decoratorStart = (base) => [, , , __create(base?.[__knownSymbol("metadata")] ?? null)];
var __decoratorStrings = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"];
var __expectFn = (fn) => fn !== void 0 && typeof fn !== "function" ? __typeError("Function expected") : fn;
var __decoratorContext = (kind, name2, done, metadata, fns) => ({ kind: __decoratorStrings[kind], name: name2, metadata, addInitializer: (fn) => done._ ? __typeError("Already initialized") : fns.push(__expectFn(fn || null)) });
var __decoratorMetadata = (array, target) => __defNormalProp(target, __knownSymbol("metadata"), array[3]);
var __runInitializers = (array, flags, self, value) => {
  for (var i = 0, fns = array[flags >> 1], n = fns && fns.length; i < n; i++) flags & 1 ? fns[i].call(self) : value = fns[i].call(self, value);
  return value;
};
var __decorateElement = (array, flags, name2, decorators, target, extra) => {
  var fn, it, done, ctx, access2, k = flags & 7, s = !!(flags & 8), p = !!(flags & 16);
  var j = k > 3 ? array.length + 1 : k ? s ? 1 : 2 : 0, key = __decoratorStrings[k + 5];
  var initializers = k > 3 && (array[j - 1] = []), extraInitializers = array[j] || (array[j] = []);
  var desc = k && (!p && !s && (target = target.prototype), k < 5 && (k > 3 || !p) && __getOwnPropDesc(k < 4 ? target : { get [name2]() {
    return __privateGet(this, extra);
  }, set [name2](x) {
    return __privateSet(this, extra, x);
  } }, name2));
  k ? p && k < 4 && __name(extra, (k > 2 ? "set " : k > 1 ? "get " : "") + name2) : __name(target, name2);
  for (var i = decorators.length - 1; i >= 0; i--) {
    ctx = __decoratorContext(k, name2, done = {}, array[3], extraInitializers);
    if (k) {
      ctx.static = s, ctx.private = p, access2 = ctx.access = { has: p ? (x) => __privateIn(target, x) : (x) => name2 in x };
      if (k ^ 3) access2.get = p ? (x) => (k ^ 1 ? __privateGet : __privateMethod)(x, target, k ^ 4 ? extra : desc.get) : (x) => x[name2];
      if (k > 2) access2.set = p ? (x, y) => __privateSet(x, target, y, k ^ 4 ? extra : desc.set) : (x, y) => x[name2] = y;
    }
    it = (0, decorators[i])(k ? k < 4 ? p ? extra : desc[key] : k > 4 ? void 0 : { get: desc.get, set: desc.set } : target, ctx), done._ = 1;
    if (k ^ 4 || it === void 0) __expectFn(it) && (k > 4 ? initializers.unshift(it) : k ? p ? extra = it : desc[key] = it : target = it);
    else if (typeof it !== "object" || it === null) __typeError("Object expected");
    else __expectFn(fn = it.get) && (desc.get = fn), __expectFn(fn = it.set) && (desc.set = fn), __expectFn(fn = it.init) && initializers.unshift(fn);
  }
  return k || __decoratorMetadata(array, target), desc && __defProp(target, name2, desc), p ? k ^ 4 ? extra : desc : target;
};
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateIn = (member, obj) => Object(obj) !== obj ? __typeError('Cannot use the "in" operator on this value') : member.has(obj);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

// src/index.ts
import { isAbsolute as isAbsolute2 } from "node:path";
import { Remote, TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";
import Schema from "@deepseek-ai/schemastery";

// src/host/failure.ts
var MAX_MESSAGE = 600;
function fail(code, message) {
  return { ok: false, error: { code, message: message.slice(0, MAX_MESSAGE) } };
}
function runFailure(result) {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "internal", message: "the command was cancelled" };
  if (result.exitCode !== 0) {
    const fallback = result.exitCode === null ? "the command was terminated by a signal" : `the command exited with code ${String(result.exitCode)}`;
    const detail = result.stderr.trim() === "" ? fallback : result.stderr.trim();
    return { code: "git-failed", message: detail };
  }
  return null;
}

// src/host/actions/names.ts
var REF_PREFIX = {
  branch: "refs/heads/",
  tag: "refs/tags/"
};
var MAX_NAME_LENGTH = 255;
function refNameShapeProblem(name2) {
  if (typeof name2 !== "string" || name2 === "") return "name must be a non-empty string";
  if (name2.length > MAX_NAME_LENGTH) return `name must be at most ${String(MAX_NAME_LENGTH)} characters`;
  if (name2 === "HEAD") return "name must not be HEAD";
  if (name2.startsWith("-")) return "name must not start with a dash";
  if (name2.startsWith("refs/")) return 'name must not carry a "refs/" prefix';
  if (/\s/u.test(name2)) return "name must not contain whitespace";
  if (name2.includes("..")) return 'name must not contain ".."';
  if (name2.includes("@{")) return 'name must not contain "@{"';
  return null;
}
function detailOf(stderr) {
  const first = stderr.split("\n").map((line) => line.trim()).find((line) => line !== "");
  return first ?? "";
}
function formatArgv(kind, name2) {
  return kind === "branch" ? ["check-ref-format", "--branch", name2] : ["check-ref-format", "--allow-onelevel", name2];
}
async function checkNewRefName(options, kind, name2, signal) {
  const shape = refNameShapeProblem(name2);
  if (shape !== null) return { code: "invalid-request", message: shape };
  const format = await options.runner.run([...formatArgv(kind, name2)], { cwd: options.cwd, signal });
  if (format.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (format.cancelled) return { code: "git-failed", message: "cancelled" };
  if (format.exitCode !== 0) {
    const detail2 = detailOf(format.stderr);
    return {
      code: "invalid-request",
      message: detail2 === "" ? `invalid ${kind} name: ${name2}` : `invalid ${kind} name: ${name2} (${detail2})`
    };
  }
  const exists = await options.runner.run(["show-ref", "--verify", "--quiet", `${REF_PREFIX[kind]}${name2}`], {
    cwd: options.cwd,
    signal
  });
  if (exists.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (exists.cancelled) return { code: "git-failed", message: "cancelled" };
  if (exists.exitCode === 0) return { code: "invalid-request", message: `${kind} already exists: ${name2}` };
  if (exists.exitCode === 1) return null;
  const detail = detailOf(exists.stderr);
  return {
    code: "git-failed",
    message: detail === "" ? `the ${kind} namespace could not be checked` : detail
  };
}

// src/host/actions/queue.ts
var tails = /* @__PURE__ */ new Map();
function enqueueGitAction(key, task) {
  const previous = tails.get(key) ?? Promise.resolve();
  const result = previous.then(task, task);
  const tail = result.then(
    () => void 0,
    () => void 0
  );
  tails.set(key, tail);
  void tail.then(() => {
    if (tails.get(key) === tail) tails.delete(key);
  });
  return result;
}
async function readWorktreeRoot(runner, cwd, signal) {
  const probe = await runner.run(["rev-parse", "--show-toplevel"], { cwd, signal });
  if (probe.timedOut) return { ok: false, failure: { code: "timeout", message: "the command exceeded its deadline" } };
  if (probe.cancelled) return { ok: false, failure: { code: "git-failed", message: "cancelled" } };
  if (probe.exitCode !== 0) {
    const detail = probe.stderr.trim();
    return {
      ok: false,
      failure: { code: "git-failed", message: detail === "" ? "the worktree root could not be resolved" : detail }
    };
  }
  const root = probe.stdout.trim();
  if (root === "") return { ok: false, failure: { code: "git-failed", message: "the worktree root could not be resolved" } };
  return { ok: true, root };
}

// src/host/branches.ts
var HEADS_PREFIX = "refs/heads/";
var REMOTES_PREFIX = "refs/remotes/";
var BRANCH_FORMAT = "--format=%(refname)%00%(objectname)%00%(HEAD)%00%(upstream)";
var WORKTREE_PREFIX = "worktree ";
var WORKTREE_STATUS_ARGS = ["status", "--porcelain=v2", "-z", "--untracked-files=normal"];
var WORKTREE_NUMSTAT_ARGS = ["diff", "HEAD", "--numstat"];
var DIVERGE_COUNT_ARGS = ["rev-list", "--left-right", "--count", "@{upstream}...HEAD"];
var DIVERGE_NUMSTAT_ARGS = [
  "diff",
  "--no-ext-diff",
  "--no-textconv",
  "--numstat",
  "@{upstream}",
  "HEAD"
];
var DIVERGE_TIMEOUT_MS = 5e3;
var ZERO_HEAD = /^0+$/u;
var UNSET_HEAD_STDERR = /unknown revision|ambiguous argument 'HEAD'/iu;
function cleanWorktree() {
  return { dirty: false, additions: 0, deletions: 0, trackedFiles: 0, untrackedFiles: 0 };
}
function shortRef(ref) {
  if (ref.startsWith(HEADS_PREFIX)) return ref.slice(HEADS_PREFIX.length);
  if (ref.startsWith(REMOTES_PREFIX)) return ref.slice(REMOTES_PREFIX.length);
  return ref;
}
function parseBranchRefs(text) {
  const branches = [];
  for (const raw of text.split("\n")) {
    const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    if (line === "") continue;
    const fields = line.split("\0");
    const ref = fields[0] ?? "";
    const hash = fields[1] ?? "";
    if (!ref.startsWith(HEADS_PREFIX) || hash === "") continue;
    const name2 = shortRef(ref);
    if (name2 === "") continue;
    const upstreamRef = fields[3] ?? "";
    const upstream = upstreamRef === "" ? "" : shortRef(upstreamRef);
    branches.push({
      name: name2,
      hash,
      current: (fields[2] ?? "") === "*",
      ...upstream === "" ? {} : { upstream }
    });
  }
  return branches;
}
function parseWorktreeList(text) {
  const worktrees = [];
  let draft = null;
  const flush = () => {
    if (draft !== null && draft.path !== "") {
      worktrees.push({
        path: draft.path,
        ...draft.head === void 0 ? {} : { head: draft.head },
        ...draft.branch === void 0 ? {} : { branch: draft.branch },
        detached: draft.detached,
        bare: draft.bare,
        locked: draft.locked,
        prunable: draft.prunable
      });
    }
    draft = null;
  };
  for (const raw of text.split("\n")) {
    const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    if (line === "") {
      flush();
      continue;
    }
    if (line.startsWith(WORKTREE_PREFIX)) {
      flush();
      draft = {
        path: line.slice(WORKTREE_PREFIX.length),
        detached: false,
        bare: false,
        locked: false,
        prunable: false
      };
      continue;
    }
    if (draft === null) continue;
    if (line.startsWith("HEAD ")) draft.head = line.slice("HEAD ".length);
    else if (line.startsWith("branch ")) draft.branch = line.slice("branch ".length).replace(/^refs\/heads\//u, "");
    else if (line === "detached") draft.detached = true;
    else if (line === "bare") draft.bare = true;
    else if (line === "locked" || line.startsWith("locked ")) draft.locked = true;
    else if (line === "prunable" || line.startsWith("prunable ")) draft.prunable = true;
  }
  flush();
  return worktrees;
}
function emptyList(root) {
  return { root, isRepository: false, detached: false, headHash: null, branches: [], worktree: cleanWorktree() };
}
function countStatusEntries(text) {
  const records = text.split("\0");
  let trackedFiles = 0;
  let untrackedFiles = 0;
  for (let index = 0; index < records.length; index += 1) {
    const record = records[index] ?? "";
    if (record === "") continue;
    const kind = record[0];
    if (kind === "?") {
      untrackedFiles += 1;
    } else if (kind === "1" || kind === "u") {
      trackedFiles += 1;
    } else if (kind === "2") {
      trackedFiles += 1;
      index += 1;
    }
  }
  return { dirty: text !== "", trackedFiles, untrackedFiles };
}
function sumNumStat(text) {
  let additions = 0;
  let deletions = 0;
  for (const raw of text.split("\n")) {
    const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    if (line === "") continue;
    const fields = line.split("	");
    const addRaw = fields[0] ?? "";
    const delRaw = fields[1] ?? "";
    if (addRaw === "-" || delRaw === "-") continue;
    const add = Number.parseInt(addRaw, 10);
    const del = Number.parseInt(delRaw, 10);
    if (!Number.isFinite(add) || !Number.isFinite(del)) continue;
    additions += add;
    deletions += del;
  }
  return { additions, deletions };
}
function parseDivergeCount(text) {
  const fields = text.trim().split(/\s+/u);
  if (fields.length !== 2) return void 0;
  const behind = Number(fields[0]);
  const ahead = Number(fields[1]);
  if (!Number.isInteger(behind) || !Number.isInteger(ahead) || behind < 0 || ahead < 0) return void 0;
  return { behind, ahead };
}
function readDiverge(upstream, count, numstat) {
  if (runFailure(count) !== null || count.stdoutLossy) return void 0;
  const counts = parseDivergeCount(count.stdout);
  if (counts === void 0) return void 0;
  const changes = runFailure(numstat) === null && !numstat.stdoutLossy ? sumNumStat(numstat.stdout) : void 0;
  return { upstream, ...counts, ...changes === void 0 ? {} : { changes } };
}
function summarizeWorktreeDirty(statusText, numstatText) {
  const counts = countStatusEntries(statusText);
  const lines = sumNumStat(numstatText);
  return {
    dirty: counts.dirty,
    additions: lines.additions,
    deletions: lines.deletions,
    trackedFiles: counts.trackedFiles,
    untrackedFiles: counts.untrackedFiles
  };
}
function unsetHead(worktrees, root, numstat) {
  const current = worktrees.find((worktree) => worktree.path === root);
  if (current?.head !== void 0 && ZERO_HEAD.test(current.head)) return true;
  return numstat.exitCode !== 0 && !numstat.timedOut && !numstat.cancelled && UNSET_HEAD_STDERR.test(numstat.stderr);
}
async function collectBranches(options, request = {}, signal) {
  const cwd = request.cwd ?? options.cwd;
  const probe = await options.runner.run(["rev-parse", "--show-toplevel"], { cwd, signal });
  const probeFailure = runFailure(probe);
  if (probeFailure !== null) {
    if (probeFailure.code === "git-failed") return { ok: true, list: emptyList(cwd) };
    return { ok: false, error: probeFailure };
  }
  const root = probe.stdout.trim();
  if (root === "") return { ok: true, list: emptyList(cwd) };
  const [refsRun, worktreesRun, statusRun, numstatRun, divergeCountRun, divergeNumstatRun] = await Promise.all([
    options.runner.run(["for-each-ref", BRANCH_FORMAT, "refs/heads"], { cwd: root, signal }),
    options.runner.run(["worktree", "list", "--porcelain"], { cwd: root, signal }),
    options.runner.run([...WORKTREE_STATUS_ARGS], { cwd: root, signal }),
    options.runner.run([...WORKTREE_NUMSTAT_ARGS], { cwd: root, signal }),
    options.runner.run([...DIVERGE_COUNT_ARGS], { cwd: root, signal, timeoutMs: DIVERGE_TIMEOUT_MS }),
    options.runner.run([...DIVERGE_NUMSTAT_ARGS], { cwd: root, signal, timeoutMs: DIVERGE_TIMEOUT_MS })
  ]);
  for (const result of [refsRun, worktreesRun, statusRun]) {
    const failure2 = runFailure(result);
    if (failure2 !== null) return { ok: false, error: failure2 };
    if (result.stdoutLossy) return fail("git-failed", "command output exceeded the collection budget");
  }
  const refs = parseBranchRefs(refsRun.stdout);
  const worktrees = parseWorktreeList(worktreesRun.stdout);
  const headUnset = unsetHead(worktrees, root, numstatRun);
  const numstatFailure = headUnset ? null : runFailure(numstatRun);
  if (numstatFailure !== null) return { ok: false, error: numstatFailure };
  if (!headUnset && numstatRun.stdoutLossy) {
    return fail("git-failed", "command output exceeded the collection budget");
  }
  const worktree = summarizeWorktreeDirty(statusRun.stdout, headUnset ? "" : numstatRun.stdout);
  const occupied = /* @__PURE__ */ new Map();
  for (const worktreeEntry of worktrees) {
    if (worktreeEntry.branch === void 0 || worktreeEntry.path === root) continue;
    if (!occupied.has(worktreeEntry.branch)) occupied.set(worktreeEntry.branch, worktreeEntry.path);
  }
  const branches = refs.map((branch) => {
    const worktreePath = occupied.get(branch.name);
    return worktreePath === void 0 ? branch : { ...branch, worktreePath };
  });
  const currentBranch = branches.find((branch) => branch.current);
  const diverge = currentBranch?.upstream === void 0 ? void 0 : readDiverge(currentBranch.upstream, divergeCountRun, divergeNumstatRun);
  const drift = diverge === void 0 ? {} : { diverge };
  if (currentBranch !== void 0) {
    return { ok: true, list: { root, isRepository: true, detached: false, headHash: null, branches, worktree, ...drift } };
  }
  const headRun = await options.runner.run(["rev-parse", "--short", "HEAD"], { cwd: root, signal });
  const headFailure = runFailure(headRun);
  if (headFailure !== null) {
    if (headFailure.code === "git-failed") {
      return { ok: true, list: { root, isRepository: true, detached: false, headHash: null, branches, worktree } };
    }
    return { ok: false, error: headFailure };
  }
  const headHash = headRun.stdout.trim();
  return {
    ok: true,
    list: {
      root,
      isRepository: true,
      detached: true,
      headHash: headHash === "" ? null : headHash,
      branches,
      worktree,
      ...drift
    }
  };
}

// src/host/parse.ts
var LOG_FIELDS = 5;
var MAX_REF_NAME = 512;
function splitBounded(line, fieldCount) {
  const fields = [];
  let start = 0;
  for (let index = 0; index < fieldCount - 1; index += 1) {
    const separator = line.indexOf("|", start);
    if (separator < 0) return null;
    fields.push(line.slice(start, separator));
    start = separator + 1;
  }
  fields.push(line.slice(start));
  return fields;
}
function parseLog(text) {
  const commits = [];
  for (const raw of text.split("\n")) {
    const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    if (line === "") continue;
    const fields = splitBounded(line, LOG_FIELDS);
    if (fields === null) continue;
    const hash = fields[0] ?? "";
    if (hash === "") continue;
    const parentsRaw = (fields[1] ?? "").trim();
    const seconds = Number.parseInt(fields[3] ?? "", 10);
    commits.push({
      hash,
      parents: parentsRaw === "" ? [] : parentsRaw.split(/\s+/u),
      author: fields[2] ?? "",
      time: Number.isFinite(seconds) ? seconds : 0,
      subject: fields[4] ?? ""
    });
  }
  return commits;
}
function refKind(name2) {
  return name2.startsWith("origin/") || name2.includes("/") ? "remote" : "branch";
}
function parseRefs(decoration) {
  const refs = [];
  for (const raw of decoration.split(",")) {
    let token = raw.trim();
    if (token === "" || token.length > MAX_REF_NAME) continue;
    let head = false;
    if (token.startsWith("HEAD -> ")) {
      head = true;
      token = token.slice("HEAD -> ".length).trim();
    } else if (token === "HEAD") {
      continue;
    }
    if (token.startsWith("tag: ")) {
      const name2 = token.slice("tag: ".length).trim().replace(/^refs\/tags\//u, "");
      refs.push({ kind: "tag", name: name2, head: false });
    } else if (token.startsWith("refs/tags/")) {
      refs.push({ kind: "tag", name: token.slice("refs/tags/".length), head: false });
    } else if (token.startsWith("refs/remotes/")) {
      refs.push({ kind: "remote", name: token.slice("refs/remotes/".length), head });
    } else if (token.startsWith("refs/heads/")) {
      refs.push({ kind: "branch", name: token.slice("refs/heads/".length), head });
    } else if (head) {
      refs.push({ kind: "branch", name: token, head });
    } else {
      refs.push({ kind: refKind(token), name: token, head });
    }
  }
  return refs;
}
function parseRefListing(text) {
  const entries = [];
  for (const line of text.split("\n")) {
    if (line === "") continue;
    const parts = line.split("\0");
    const refname = parts[0] ?? "";
    const objectName = parts[1] ?? "";
    const peeled = parts[3] ?? "";
    const hash = peeled === "" ? objectName : peeled;
    if (refname === "" || hash === "") continue;
    const head = (parts[2] ?? "") === "*";
    if (refname.startsWith("refs/heads/")) {
      entries.push({ kind: "branch", name: refname.slice("refs/heads/".length), hash, head });
    } else if (refname.startsWith("refs/remotes/")) {
      const name2 = refname.slice("refs/remotes/".length);
      if (name2.endsWith("/HEAD")) continue;
      entries.push({ kind: "remote", name: name2, hash, head });
    } else if (refname.startsWith("refs/tags/")) {
      entries.push({ kind: "tag", name: refname.slice("refs/tags/".length), hash, head });
    }
  }
  return entries;
}
function statusFromCode(code) {
  switch (code) {
    case "A":
      return "added";
    case "M":
      return "modified";
    case "D":
      return "deleted";
    case "R":
      return "renamed";
    case "C":
      return "copied";
    case "T":
      return "typechange";
    case "U":
      return "conflicted";
    default:
      return null;
  }
}
function takeFields(text, count) {
  const fields = [];
  let cursor = 0;
  for (let index = 0; index < count; index += 1) {
    const separator = text.indexOf(" ", cursor);
    if (separator < 0) return null;
    fields.push(text.slice(cursor, separator));
    cursor = separator + 1;
  }
  return { fields, rest: text.slice(cursor) };
}
function changePath(path) {
  if (path === "") return null;
  if (path.endsWith("/")) return { path: path.replace(/\/+$/u, ""), isDirectory: true };
  return { path, isDirectory: false };
}
function parseStatusZ(text) {
  const records = text.split("\0");
  const changes = [];
  for (let index = 0; index < records.length; index += 1) {
    const record = records[index];
    if (record === void 0 || record === "") continue;
    if (record.startsWith("# ")) continue;
    const kind = record[0];
    if (kind === "?") {
      if (record[1] !== " ") continue;
      const parsed = changePath(record.slice(2));
      if (parsed === null) continue;
      changes.push({ ...parsed, status: "untracked", staged: false, index: "?", worktree: "?" });
      continue;
    }
    if (kind === "!") continue;
    if (kind === "1" || kind === "2") {
      const fields = takeFields(record.slice(2), kind === "1" ? 7 : 8);
      if (fields === null) continue;
      const xy = fields.fields[0] ?? "";
      const parsed = changePath(fields.rest);
      if (parsed === null || xy.length < 2) continue;
      const x = xy[0] ?? ".";
      const y = xy[1] ?? ".";
      let origPath;
      if (kind === "2") {
        const next = records[index + 1];
        if (next === void 0 || next === "") continue;
        origPath = next;
        index += 1;
      }
      const stagedStatus = statusFromCode(x);
      const worktreeStatus = statusFromCode(y);
      if (stagedStatus !== null) {
        changes.push({
          ...parsed,
          status: stagedStatus,
          staged: true,
          index: x,
          worktree: y,
          ...origPath === void 0 ? {} : { origPath }
        });
      }
      if (worktreeStatus !== null) {
        changes.push({
          ...parsed,
          status: worktreeStatus,
          staged: false,
          index: x,
          worktree: y,
          ...origPath === void 0 ? {} : { origPath }
        });
      }
      continue;
    }
    if (kind === "u") {
      const fields = takeFields(record.slice(2), 9);
      if (fields === null) continue;
      const xy = fields.fields[0] ?? "";
      const parsed = changePath(fields.rest);
      if (parsed === null) continue;
      changes.push({
        ...parsed,
        status: "conflicted",
        staged: false,
        index: xy[0] ?? ".",
        worktree: xy[1] ?? "."
      });
    }
  }
  return changes;
}
function parseStatusBranch(text) {
  let hash = null;
  let branch = null;
  let detached = false;
  let upstream;
  let ahead;
  let behind;
  for (const record of text.split("\0")) {
    if (!record.startsWith("# ")) continue;
    if (record.startsWith("# branch.oid ")) {
      const value = record.slice("# branch.oid ".length);
      hash = value === "(initial)" ? null : value;
    } else if (record.startsWith("# branch.head ")) {
      const value = record.slice("# branch.head ".length);
      if (value === "(detached)") {
        detached = true;
        branch = null;
      } else {
        branch = value;
      }
    } else if (record.startsWith("# branch.upstream ")) {
      upstream = record.slice("# branch.upstream ".length);
    } else if (record.startsWith("# branch.ab ")) {
      const match = /^\+(\d+) -(\d+)$/u.exec(record.slice("# branch.ab ".length));
      if (match !== null) {
        ahead = Number(match[1]);
        behind = Number(match[2]);
      }
    }
  }
  return {
    hash,
    branch,
    detached,
    ...upstream === void 0 ? {} : { upstream },
    ...ahead === void 0 ? {} : { ahead },
    ...behind === void 0 ? {} : { behind }
  };
}
function parseNumStatZ(text) {
  const parts = text.split("\0");
  const stats = [];
  for (let index = 0; index < parts.length; index += 1) {
    const record = parts[index];
    if (record === void 0 || record === "") continue;
    const firstTab = record.indexOf("	");
    const secondTab = record.indexOf("	", firstTab + 1);
    if (firstTab < 0 || secondTab < 0) continue;
    const addRaw = record.slice(0, firstTab);
    const delRaw = record.slice(firstTab + 1, secondTab);
    const path = record.slice(secondTab + 1);
    const additions = addRaw === "-" ? null : Number.parseInt(addRaw, 10);
    const deletions = delRaw === "-" ? null : Number.parseInt(delRaw, 10);
    if (additions !== null && !Number.isFinite(additions)) continue;
    if (deletions !== null && !Number.isFinite(deletions)) continue;
    if (path === "") {
      const origPath = parts[index + 1];
      const nextPath = parts[index + 2];
      if (origPath === void 0 || nextPath === void 0 || nextPath === "") continue;
      index += 2;
      stats.push({ path: nextPath, origPath, additions, deletions });
    } else {
      stats.push({ path, additions, deletions });
    }
  }
  return stats;
}
function parseNameStatusZ(text) {
  const parts = text.split("\0");
  const files = [];
  for (let index = 0; index < parts.length; index += 1) {
    const code = parts[index];
    if (code === void 0 || code === "") continue;
    const letter = code.slice(0, 1);
    const status = statusFromCode(letter);
    if (status === null) continue;
    if (letter === "R" || letter === "C") {
      const origPath = parts[index + 1];
      const path = parts[index + 2];
      if (origPath === void 0 || path === void 0 || path === "") continue;
      index += 2;
      files.push({ path, origPath, status });
    } else {
      const path = parts[index + 1];
      if (path === void 0 || path === "") continue;
      index += 1;
      files.push({ path, status });
    }
  }
  return files;
}
function parseCommitMeta(text) {
  const fields = text.split("\0");
  if (fields.length < 5) return null;
  const hash = fields[0] ?? "";
  if (hash === "") return null;
  const parentsRaw = fields[1] ?? "";
  const author = fields[2] ?? "";
  const timeRaw = fields[3] ?? "";
  const subject = fields[4] ?? "";
  const body = fields.slice(5).join("\0").replace(/\n$/u, "");
  const time = Number.parseInt(timeRaw, 10);
  if (!Number.isFinite(time)) return null;
  return {
    hash,
    parents: parentsRaw === "" ? [] : parentsRaw.split(" ").filter(Boolean),
    author,
    time,
    subject,
    body
  };
}
function parseRemotes(text) {
  const chosen = /* @__PURE__ */ new Map();
  for (const raw of text.split("\n")) {
    const line = raw.replace(/\r$/u, "");
    if (line.trim() === "") continue;
    const tab = line.indexOf("	");
    if (tab <= 0) continue;
    const name2 = line.slice(0, tab);
    const rest = line.slice(tab + 1);
    const direction = /\s\((fetch|push)\)$/u.exec(rest);
    if (direction === null) continue;
    const url = rest.slice(0, direction.index).trim();
    if (url === "") continue;
    const fetch = direction[1] === "fetch";
    const previous = chosen.get(name2);
    if (previous === void 0 || fetch && !previous.fetch) chosen.set(name2, { url, fetch });
  }
  return [...chosen.entries()].map(([name2, entry]) => ({ name: name2, url: entry.url })).sort((left, right) => left.name.localeCompare(right.name));
}

// src/host/actions/stash.ts
var STASH_TOP_ARGS = ["stash", "list", "--format=%H", "-1"];
var STASH_POP_ARGS = ["stash", "pop", "stash@{0}"];
var MAX_DETAIL_LINES = 3;
function detailOf2(result) {
  const lines = result.stderr.split("\n").map((line) => line.trim()).filter((line) => line !== "").slice(0, MAX_DETAIL_LINES);
  if (lines.length > 0) return lines.join("; ");
  return result.exitCode === null ? "the command was terminated by a signal" : `the command exited with code ${String(result.exitCode)}`;
}
function readFailure(result) {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  if (result.exitCode !== 0) return { code: "git-failed", message: detailOf2(result) };
  if (result.stdoutLossy) return { code: "git-failed", message: "command output exceeded the collection budget" };
  return null;
}
async function readStashTop(runner, cwd, signal) {
  const listed = await runner.run([...STASH_TOP_ARGS], { cwd, signal });
  const failure2 = readFailure(listed);
  if (failure2 !== null) return { failure: failure2 };
  const [first = ""] = listed.stdout.split("\n");
  const top = first.trim();
  return { top: top === "" ? null : top };
}
async function parkWorktree(options, message, signal) {
  const before = await readStashTop(options.runner, options.cwd, signal);
  if (before.failure !== void 0) return { ok: false, error: before.failure, parked: false };
  const stash = await options.runner.run(["stash", "push", "--include-untracked", "-m", message], {
    cwd: options.cwd,
    signal
  });
  const stashError = readFailure(stash);
  if (stashError !== null) {
    const cutOff = stash.timedOut || stash.cancelled || stash.exitCode === null;
    return { ok: false, error: stashError, parked: cutOff ? "unknown" : false };
  }
  const after = await readStashTop(options.runner, options.cwd, signal);
  if (after.failure !== void 0) return { ok: false, error: after.failure, parked: true };
  if (after.top === null || after.top === before.top) return { ok: true, entry: null };
  return { ok: true, entry: after.top };
}
async function restoreWorktree(options) {
  const popped = await options.runner.run([...STASH_POP_ARGS], { cwd: options.cwd });
  const failure2 = readFailure(popped);
  if (failure2 === null) return { ok: true };
  const message = popped.timedOut ? "the command exceeded its deadline" : detailOf2(popped);
  return { ok: false, failure: failure2, message };
}
async function unmergedPaths(options) {
  const status = await options.runner.run([...WORKTREE_STATUS_ARGS], { cwd: options.cwd });
  if (readFailure(status) !== null) return [];
  const paths = /* @__PURE__ */ new Set();
  for (const change of parseStatusZ(status.stdout)) {
    if (change.status === "conflicted") paths.add(change.path);
  }
  return [...paths];
}

// src/host/switch.ts
var REF_FORMAT = "--format=%(refname)";
var HEADS_PREFIX2 = "refs/heads/";
var MAX_NAME_LENGTH2 = 255;
var NAME_RULES = [
  ["must not contain a NUL byte", (name2) => name2.includes("\0")],
  ["must not contain a space", (name2) => name2.includes(" ")],
  ['must not contain ".."', (name2) => name2.includes("..")],
  ['must not contain "~"', (name2) => name2.includes("~")],
  ['must not contain "^"', (name2) => name2.includes("^")],
  ['must not contain "@{"', (name2) => name2.includes("@{")],
  ["must not start with a dash", (name2) => name2.startsWith("-")],
  ["must not end with a slash", (name2) => name2.endsWith("/")]
];
function nameProblem(value) {
  if (typeof value !== "string" || value === "") return "name must be a non-empty string";
  if (value.length > MAX_NAME_LENGTH2) return `name must be at most ${String(MAX_NAME_LENGTH2)} characters`;
  for (const [reason, invalid] of NAME_RULES) {
    if (invalid(value)) return `name ${reason}`;
  }
  return null;
}
function localBranchNames(text) {
  const names = /* @__PURE__ */ new Set();
  for (const raw of text.split("\n")) {
    const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    if (line.startsWith(HEADS_PREFIX2)) names.add(line.slice(HEADS_PREFIX2.length));
  }
  return names;
}
function switchFailure(result) {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  if (result.stderr.includes("did not match any file(s) known to git") || result.stderr.includes("invalid reference")) {
    return { code: "invalid-request", message: `git rejected the branch name: ${detailOf2(result)}` };
  }
  return { code: "git-failed", message: detailOf2(result) };
}
function moveFailure(result, branch) {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  const detail = detailOf2(result);
  if (branch !== void 0 && /already exists/iu.test(detail)) {
    return { code: "invalid-request", message: `branch already exists: ${branch}` };
  }
  return { code: "git-failed", message: detail };
}
function switchStashMessage(name2) {
  return `git-explorer: \u5207\u6362 ${name2} \u524D\u81EA\u52A8\u6682\u5B58`;
}
function checkoutStashMessage(hash) {
  return `git-explorer: \u68C0\u51FA ${hash.slice(0, 7)} \u524D\u81EA\u52A8\u6682\u5B58`;
}
function createBranchStashMessage(name2) {
  return `git-explorer: \u65B0\u5EFA ${name2} \u5E76\u68C0\u51FA\u524D\u81EA\u52A8\u6682\u5B58`;
}
var PARKED_UNKNOWN_NOTE = "the auto-stash may already have parked the changes";
function parkedFailure(parked) {
  const uncertainty = parked.parked === "unknown" ? { message: `${parked.error.message}; ${PARKED_UNKNOWN_NOTE}` } : {};
  return {
    error: { ...parked.error, ...uncertainty },
    repository: parked.parked === false ? "unchanged" : "unknown"
  };
}
async function parkIfDirty(options, message, signal) {
  const status = await options.runner.run([...WORKTREE_STATUS_ARGS], { cwd: options.cwd, signal });
  const statusError = readFailure(status);
  if (statusError !== null) return { ok: false, error: statusError, parked: false };
  if (status.stdout === "") return { ok: true, entry: null };
  return parkWorktree({ runner: options.runner, cwd: options.cwd }, message, signal);
}
function moved(operation, headBefore, hash) {
  return {
    ok: true,
    outcome: "success",
    operation,
    headBefore,
    headAfter: hash,
    conflictedPaths: []
  };
}
async function headStillAt(runner, cwd, head) {
  if (head === null) return false;
  const probe = await runner.run(["rev-parse", "--verify", "--quiet", "HEAD"], { cwd });
  if (readFailure(probe) !== null) return false;
  return probe.stdout.trim() === head;
}
async function refuseHeadMove(options, stashed, failure2, mayHaveParked) {
  const stillThere = await headStillAt(options.runner, options.cwd, options.head);
  if (stashed === null) {
    return { ok: false, error: failure2, repository: stillThere && !mayHaveParked ? "unchanged" : "unknown" };
  }
  const rollback = await restoreWorktree({ runner: options.runner, cwd: options.cwd });
  const note = rollback.ok ? "auto-stash restored" : `auto-stash rollback failed: ${rollback.failure.message}`;
  return {
    ok: false,
    error: { code: failure2.code, message: `${failure2.message}; ${note}` },
    repository: rollback.ok && stillThere && !mayHaveParked ? "unchanged" : "unknown"
  };
}
async function finishMove(options, stashed, operation, hash) {
  if (stashed === null) return moved(operation, options.head, hash);
  const restored = await restoreWorktree({ runner: options.runner, cwd: options.cwd });
  if (restored.ok) return moved(operation, options.head, hash);
  const paths = await unmergedPaths({ runner: options.runner, cwd: options.cwd });
  return {
    ok: true,
    outcome: "partial",
    operation,
    headBefore: options.head,
    headAfter: hash,
    conflictedPaths: paths,
    message: restored.message
  };
}
async function switchBranch(options, request, signal) {
  const cwd = request.cwd ?? options.cwd;
  const resolved = await readWorktreeRoot(options.runner, cwd, signal);
  if (!resolved.ok) return { ok: false, error: resolved.failure };
  return enqueueGitAction(resolved.root, () => switchToBranch({ runner: options.runner, cwd }, request, signal));
}
async function switchToBranch(options, request, signal) {
  const cwd = request.cwd ?? options.cwd;
  const problem = nameProblem(request.name);
  if (problem !== null) return fail("invalid-request", problem);
  const inventory = await options.runner.run(["for-each-ref", REF_FORMAT, "refs/heads"], { cwd, signal });
  const inventoryError = readFailure(inventory);
  if (inventoryError !== null) return { ok: false, error: inventoryError };
  if (!localBranchNames(inventory.stdout).has(request.name)) {
    return fail("invalid-request", `branch not found: ${request.name}`);
  }
  const parked = await parkIfDirty({ runner: options.runner, cwd }, switchStashMessage(request.name), signal);
  if (!parked.ok) return { ok: false, error: parkedFailure(parked).error };
  const stashEntry = parked.entry;
  const switched = await options.runner.run(["switch", "--no-guess", request.name], { cwd, signal });
  if (switched.timedOut || switched.cancelled || switched.exitCode !== 0) {
    const failure2 = switchFailure(switched);
    if (stashEntry === null) return { ok: false, error: failure2 };
    const rollback = await restoreWorktree({ runner: options.runner, cwd });
    const note = rollback.ok ? "auto-stash restored" : `auto-stash rollback failed: ${rollback.failure.message}`;
    return fail(failure2.code, `${failure2.message}; ${note}`);
  }
  if (stashEntry === null) return { ok: true, branch: request.name, stash: { stashed: false, restored: false } };
  const restored = await restoreWorktree({ runner: options.runner, cwd });
  if (restored.ok) {
    return { ok: true, branch: request.name, stash: { stashed: true, restored: true } };
  }
  return {
    ok: true,
    branch: request.name,
    stash: { stashed: true, restored: false, conflict: true, message: restored.message }
  };
}
async function checkoutCommit(options, request, signal) {
  const parked = await parkIfDirty(options, checkoutStashMessage(request.hash), signal);
  if (!parked.ok) {
    return { ok: false, ...parkedFailure(parked) };
  }
  const switched = await options.runner.run(["switch", "--detach", request.hash], {
    cwd: options.cwd,
    signal
  });
  if (switched.timedOut || switched.cancelled || switched.exitCode !== 0) {
    return refuseHeadMove(options, parked.entry, moveFailure(switched), false);
  }
  return finishMove(options, parked.entry, "checkout", request.hash);
}
async function createBranchAndCheckout(options, request, signal) {
  const nameError = await checkNewRefName({ runner: options.runner, cwd: options.cwd }, "branch", request.name, signal);
  if (nameError !== null) return { ok: false, error: nameError, repository: "unchanged" };
  const parked = await parkIfDirty(options, createBranchStashMessage(request.name), signal);
  if (!parked.ok) {
    return { ok: false, ...parkedFailure(parked) };
  }
  const switched = await options.runner.run(["switch", "-c", request.name, request.hash], {
    cwd: options.cwd,
    signal
  });
  if (switched.timedOut || switched.cancelled || switched.exitCode !== 0) {
    return refuseHeadMove(options, parked.entry, moveFailure(switched, request.name), false);
  }
  return finishMove(options, parked.entry, "create-branch", request.hash);
}

// src/host/actions/state.ts
import { access } from "node:fs/promises";
import { isAbsolute, resolve } from "node:path";
var HEAD_ARGS = ["rev-parse", "--verify", "--quiet", "HEAD"];
var BRANCH_ARGS = ["symbolic-ref", "--quiet", "--short", "HEAD"];
var SEQUENCE_ARGS = [
  "rev-parse",
  "--git-path",
  "MERGE_HEAD",
  "--git-path",
  "rebase-merge",
  "--git-path",
  "rebase-apply",
  "--git-path",
  "CHERRY_PICK_HEAD",
  "--git-path",
  "REVERT_HEAD"
];
var SEQUENCE_FILES = ["merge", "rebase", "rebase", "cherry-pick", "revert"];
function failure(code, message) {
  return { ok: false, error: { code, message } };
}
function commandFailure(result) {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  return null;
}
async function readActionState(options, signal) {
  const { runner, cwd } = options;
  const headRun = await runner.run([...HEAD_ARGS], { cwd, signal });
  const headFailure = commandFailure(headRun);
  if (headFailure !== null) return { ok: false, error: headFailure };
  if (headRun.exitCode !== 0 && headRun.stderr.trim() !== "") {
    return failure("git-failed", headRun.stderr.trim());
  }
  const head = headRun.exitCode === 0 && headRun.stdout.trim() !== "" ? headRun.stdout.trim() : null;
  const branchRun = await runner.run([...BRANCH_ARGS], { cwd, signal });
  const branchFailure = commandFailure(branchRun);
  if (branchFailure !== null) return { ok: false, error: branchFailure };
  if (branchRun.exitCode !== 0 && branchRun.exitCode !== 1) {
    return failure("git-failed", branchRun.stderr.trim() === "" ? "the current branch could not be read" : branchRun.stderr.trim());
  }
  const branch = branchRun.exitCode === 0 && branchRun.stdout.trim() !== "" ? branchRun.stdout.trim() : null;
  const statusRun = await runner.run([...WORKTREE_STATUS_ARGS], { cwd, signal });
  const statusFailure = commandFailure(statusRun);
  if (statusFailure !== null) return { ok: false, error: statusFailure };
  if (statusRun.exitCode !== 0) {
    return failure("git-failed", statusRun.stderr.trim() === "" ? "the worktree state could not be read" : statusRun.stderr.trim());
  }
  const sequenceRun = await runner.run([...SEQUENCE_ARGS], { cwd, signal });
  const sequenceFailure = commandFailure(sequenceRun);
  if (sequenceFailure !== null) return { ok: false, error: sequenceFailure };
  if (sequenceRun.exitCode !== 0) {
    return failure("git-failed", sequenceRun.stderr.trim() === "" ? "the sequence state could not be read" : sequenceRun.stderr.trim());
  }
  const paths = sequenceRun.stdout.split("\n").map((line) => line.trim());
  const sequence = [];
  for (let index = 0; index < SEQUENCE_FILES.length; index += 1) {
    const name2 = SEQUENCE_FILES[index];
    const path = paths[index];
    if (name2 === void 0 || path === void 0 || path === "") continue;
    try {
      await access(isAbsolute(path) ? path : resolve(cwd, path));
    } catch {
      continue;
    }
    if (!sequence.includes(name2)) sequence.push(name2);
  }
  return {
    ok: true,
    state: {
      head,
      branch,
      detached: head !== null && branch === null,
      dirty: statusRun.stdout !== "",
      sequence
    }
  };
}

// src/host/actions/history.ts
function refusal(code, message, repository = "unchanged") {
  return { ...fail(code, message), repository };
}
async function currentHead(runner, cwd) {
  const result = await runner.run(["rev-parse", "--verify", "--quiet", "HEAD"], { cwd });
  if (result.timedOut || result.cancelled || result.exitCode !== 0) return null;
  const head = result.stdout.trim();
  return head === "" ? null : head;
}
async function parentCount(runner, cwd, hash) {
  const result = await runner.run(["rev-list", "--parents", "-n", "1", hash], { cwd });
  const failure2 = readFailure(result);
  if (failure2 !== null) return { failure: failure2 };
  const [line = ""] = result.stdout.trim().split("\n");
  const fields = line.split(/\s+/u).filter((field) => field !== "");
  return { count: Math.max(0, fields.length - 1) };
}
async function unmergedPaths2(runner, cwd) {
  const result = await runner.run(["diff", "--name-only", "--diff-filter=U", "-z"], { cwd });
  const failure2 = readFailure(result);
  if (failure2 !== null) return { failure: failure2 };
  return { paths: result.stdout.split("\0").filter((path) => path !== "") };
}
function argvFor(request) {
  const mainline = request.mainline === void 0 ? [] : ["-m", String(request.mainline)];
  return request.operation === "cherry-pick" ? ["cherry-pick", ...mainline, request.hash] : ["revert", "--no-edit", ...mainline, request.hash];
}
function emptyOutcome(operation, headBefore, headAfter, message) {
  return { ok: true, outcome: "empty", operation, headBefore, headAfter, conflictedPaths: [], message };
}
function conflictOutcome(operation, headBefore, headAfter, paths, message) {
  return { ok: true, outcome: "conflict", operation, headBefore, headAfter, conflictedPaths: paths, message };
}
async function abortAndRefuse(options, request, message) {
  const aborted = await options.runner.run([request.operation, "--abort"], { cwd: options.cwd });
  const note = !aborted.timedOut && !aborted.cancelled && aborted.exitCode === 0 ? "the sequence was aborted" : `the sequence could not be aborted: ${detailOf2(aborted)}`;
  return refusal("git-failed", `${message}; ${note}`, "unknown");
}
async function settleFailure(options, request, command) {
  const detail = command.timedOut ? "the command exceeded its deadline" : command.cancelled ? "cancelled" : detailOf2(command);
  if (command.timedOut || command.cancelled) return abortAndRefuse(options, request, detail);
  const state = await readActionState({ runner: options.runner, cwd: options.cwd });
  if (!state.ok) return abortAndRefuse(options, request, detail);
  const after = await currentHead(options.runner, options.cwd);
  if (!state.state.dirty && after === options.head && state.state.sequence.includes(request.operation)) {
    const skipped = await options.runner.run([request.operation, "--skip"], { cwd: options.cwd });
    if (skipped.timedOut || skipped.cancelled || skipped.exitCode !== 0) {
      return abortAndRefuse(options, request, `${detail}; skip failed: ${detailOf2(skipped)}`);
    }
    return emptyOutcome(
      request.operation,
      options.head,
      await currentHead(options.runner, options.cwd),
      "nothing to commit: this commit's change is already present, so the sequence was skipped"
    );
  }
  const unmerged = await unmergedPaths2(options.runner, options.cwd);
  if (unmerged.failure === void 0 && unmerged.paths.length > 0) {
    return conflictOutcome(request.operation, options.head, after, unmerged.paths, detail);
  }
  return abortAndRefuse(options, request, detail);
}
async function replayCommit(options, request, signal) {
  if (options.dirty) {
    return refusal("invalid-request", "the worktree has uncommitted changes; commit or stash them first");
  }
  if (options.sequence.length > 0) {
    const running = options.sequence[0] ?? "sequence";
    return refusal("invalid-request", `a ${running} is in progress; finish or abort it first`);
  }
  const parents = await parentCount(options.runner, options.cwd, request.hash);
  if (parents.failure !== void 0) return refusal(parents.failure.code, parents.failure.message);
  if (parents.count > 1) {
    if (request.mainline === void 0) {
      return refusal("invalid-request", `a merge commit needs a mainline parent (1..${String(parents.count)})`);
    }
    if (!Number.isInteger(request.mainline) || request.mainline < 1 || request.mainline > parents.count) {
      return refusal(
        "invalid-request",
        `mainline ${String(request.mainline)} is outside 1..${String(parents.count)} for this merge commit`
      );
    }
  } else if (request.mainline !== void 0) {
    return refusal("invalid-request", "mainline applies only to merge commits");
  }
  const command = await options.runner.run(argvFor(request), { cwd: options.cwd, signal });
  if (command.timedOut || command.cancelled || command.exitCode !== 0) {
    return settleFailure(options, request, command);
  }
  return {
    ok: true,
    outcome: "success",
    operation: request.operation,
    headBefore: options.head,
    headAfter: await currentHead(options.runner, options.cwd),
    conflictedPaths: []
  };
}

// src/host/actions/integrate.ts
function refusal2(code, message, repository = "unchanged") {
  return { ...fail(code, message), repository };
}
async function currentHead2(runner, cwd) {
  const result = await runner.run(["rev-parse", "--verify", "--quiet", "HEAD"], { cwd });
  if (result.timedOut || result.cancelled || result.exitCode !== 0) return null;
  const head = result.stdout.trim();
  return head === "" ? null : head;
}
function argvFor2(request) {
  if (request.operation === "rebase") {
    return ["rebase", request.hash];
  }
  return request.noFastForward ? ["merge", "--no-edit", "--no-ff", request.hash] : ["merge", "--no-edit", request.hash];
}
function detachedRefusal(operation) {
  return refusal2(
    "invalid-request",
    `${operation} needs a local branch checked out; HEAD is detached. Check out a branch first`
  );
}
async function settleFailure2(options, request, command) {
  const detail = command.timedOut ? "the command exceeded its deadline" : command.cancelled ? "cancelled" : detailOf2(command);
  if (command.timedOut || command.cancelled) return refusal2("git-failed", detail, "unknown");
  const state = await readActionState({ runner: options.runner, cwd: options.cwd });
  if (!state.ok) return refusal2("git-failed", detail, "unknown");
  const after = await currentHead2(options.runner, options.cwd);
  const paths = await unmergedPaths({ runner: options.runner, cwd: options.cwd });
  if (state.state.sequence.includes(request.operation) || paths.length > 0) {
    return {
      ok: true,
      outcome: "conflict",
      operation: request.operation,
      headBefore: options.head,
      headAfter: after,
      conflictedPaths: paths,
      message: detail
    };
  }
  return refusal2("git-failed", detail, after === options.head && !state.state.dirty ? "unchanged" : "unknown");
}
async function integrateBranch(options, request, signal) {
  if (options.branch === null) return detachedRefusal(request.operation);
  if (options.dirty) {
    return refusal2("invalid-request", "the worktree has uncommitted changes; commit or stash them first");
  }
  if (options.sequence.length > 0) {
    const running = options.sequence[0] ?? "sequence";
    return refusal2("invalid-request", `a ${running} is in progress; finish or abort it first`);
  }
  const command = await options.runner.run(argvFor2(request), { cwd: options.cwd, signal });
  if (command.timedOut || command.cancelled || command.exitCode !== 0) {
    return settleFailure2(options, request, command);
  }
  const after = await currentHead2(options.runner, options.cwd);
  if (after === options.head) {
    return {
      ok: true,
      outcome: "noop",
      operation: request.operation,
      headBefore: options.head,
      headAfter: after,
      conflictedPaths: [],
      message: "HEAD did not move: this branch already contains the commit"
    };
  }
  return {
    ok: true,
    outcome: "success",
    operation: request.operation,
    headBefore: options.head,
    headAfter: after,
    conflictedPaths: []
  };
}

// src/host/actions/refs.ts
var FULL_OBJECT_ID = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;
function success(operation, head) {
  return { ok: true, outcome: "success", operation, headBefore: head, headAfter: head, conflictedPaths: [] };
}
function refuse(code, message) {
  return { ok: false, error: { code, message }, repository: "unchanged" };
}
function commandFailure2(result, fallback) {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  if (result.exitCode === 0) return null;
  const detail = result.stderr.split("\n").map((line) => line.trim()).filter((line) => line !== "").slice(0, 3).join("; ");
  return { code: "git-failed", message: detail === "" ? fallback : detail };
}
function writeFailure(result, kind, name2) {
  const failure2 = commandFailure2(result, `git could not create the ${kind}`);
  if (failure2 === null || failure2.code !== "git-failed") return failure2;
  if (/already exists/iu.test(failure2.message)) return { code: "invalid-request", message: `${kind} already exists: ${name2}` };
  return failure2;
}
function lostWrite(result) {
  return result.timedOut || result.cancelled;
}
async function refExists(options, ref, signal) {
  const shown = await options.runner.run(["show-ref", "--verify", "--quiet", ref], { cwd: options.cwd, signal });
  if (shown.timedOut) return { failure: { code: "timeout", message: "the command exceeded its deadline" } };
  if (shown.cancelled) return { failure: { code: "git-failed", message: "cancelled" } };
  if (shown.exitCode === 0) return { exists: true };
  if (shown.exitCode === 1) return { exists: false };
  const detail = shown.stderr.split("\n").map((line) => line.trim()).find((line) => line !== "");
  return {
    failure: { code: "git-failed", message: detail === void 0 ? "the ref could not be checked" : detail }
  };
}
async function peelTag(options, request, signal) {
  const shape = refNameShapeProblem(request.name);
  if (shape !== null) return { ok: false, error: { code: "invalid-request", message: shape } };
  const probe = await refExists(options, `refs/tags/${request.name}`, signal);
  if ("failure" in probe) return { ok: false, error: probe.failure };
  if (!probe.exists) return { ok: false, error: { code: "invalid-request", message: `tag not found: ${request.name}` } };
  return tagCommit(options, request.name, signal);
}
async function tagCommit(options, name2, signal) {
  const peeled = await options.runner.run(["rev-parse", "--verify", `refs/tags/${name2}^{commit}`], {
    cwd: options.cwd,
    signal
  });
  if (peeled.timedOut) return { ok: false, error: { code: "timeout", message: "the command exceeded its deadline" } };
  if (peeled.cancelled) return { ok: false, error: { code: "git-failed", message: "cancelled" } };
  if (peeled.exitCode !== 0) {
    return { ok: false, error: { code: "invalid-request", message: `tag does not name a commit: ${name2}` } };
  }
  const hash = peeled.stdout.trim();
  if (!FULL_OBJECT_ID.test(hash)) {
    return { ok: false, error: { code: "git-failed", message: `git returned no commit id for the tag: ${name2}` } };
  }
  return { ok: true, hash: hash.toLowerCase() };
}
async function branchCommit(options, name2, signal) {
  const resolved = await options.runner.run(["rev-parse", "--verify", "--quiet", `refs/heads/${name2}`], {
    cwd: options.cwd,
    signal
  });
  if (resolved.timedOut) return { ok: false, error: { code: "timeout", message: "the command exceeded its deadline" } };
  if (resolved.cancelled) return { ok: false, error: { code: "git-failed", message: "cancelled" } };
  if (resolved.exitCode !== 0) {
    return { ok: false, error: { code: "invalid-request", message: `branch not found: ${name2}` } };
  }
  const hash = resolved.stdout.trim();
  if (!FULL_OBJECT_ID.test(hash)) {
    return { ok: false, error: { code: "git-failed", message: `git returned no commit id for the branch: ${name2}` } };
  }
  return { ok: true, hash: hash.toLowerCase() };
}
function targetProblem(kind, name2, expected, found) {
  if (found === expected.toLowerCase()) return null;
  return {
    code: "invalid-request",
    message: `${kind} ${name2} moved since the page loaded: expected ${expected}, found ${found}; refresh and try again`
  };
}
async function addTag(options, request, signal) {
  const nameProblem2 = await checkNewRefName(options, "tag", request.name, signal);
  if (nameProblem2 !== null) return { ok: false, error: nameProblem2, repository: "unchanged" };
  const argv = request.kind === "annotated" ? ["tag", "-a", request.name, "-m", request.message ?? "", request.hash] : ["tag", request.name, request.hash];
  const written = await options.runner.run(argv, { cwd: options.cwd, signal });
  const failure2 = writeFailure(written, "tag", request.name);
  if (failure2 !== null) return { ok: false, error: failure2, repository: "unchanged" };
  return success("add-tag", options.head);
}
async function createBranch(options, request, signal) {
  const nameProblem2 = await checkNewRefName(options, "branch", request.name, signal);
  if (nameProblem2 !== null) return { ok: false, error: nameProblem2, repository: "unchanged" };
  const written = await options.runner.run(["branch", request.name, request.hash], {
    cwd: options.cwd,
    signal
  });
  const failure2 = writeFailure(written, "branch", request.name);
  if (failure2 !== null) return { ok: false, error: failure2, repository: "unchanged" };
  return success("create-branch", options.head);
}
async function deleteTag(options, request, signal) {
  const shape = refNameShapeProblem(request.name);
  if (shape !== null) return refuse("invalid-request", shape);
  const probe = await refExists(options, `refs/tags/${request.name}`, signal);
  if ("failure" in probe) return refuse(probe.failure.code, probe.failure.message);
  if (!probe.exists) return refuse("invalid-request", `tag not found: ${request.name}`);
  const target = await tagCommit(options, request.name, signal);
  if (!target.ok) return refuse(target.error.code, target.error.message);
  const moved2 = targetProblem("tag", request.name, request.expectedHash, target.hash);
  if (moved2 !== null) return refuse(moved2.code, moved2.message);
  const written = await options.runner.run(["tag", "-d", "--", request.name], { cwd: options.cwd, signal });
  const failure2 = commandFailure2(written, `git could not delete the tag: ${request.name}`);
  if (failure2 !== null) {
    return { ok: false, error: failure2, repository: lostWrite(written) ? "unknown" : "unchanged" };
  }
  return success("delete-tag", options.head);
}
async function deleteBranch(options, request, signal) {
  const shape = refNameShapeProblem(request.name);
  if (shape !== null) return refuse("invalid-request", shape);
  if (options.branch !== null && options.branch === request.name) {
    return refuse("invalid-request", `cannot delete the branch that is checked out: ${request.name}`);
  }
  const probe = await refExists(options, `refs/heads/${request.name}`, signal);
  if ("failure" in probe) return refuse(probe.failure.code, probe.failure.message);
  if (!probe.exists) return refuse("invalid-request", `branch not found: ${request.name}`);
  const target = await branchCommit(options, request.name, signal);
  if (!target.ok) return refuse(target.error.code, target.error.message);
  const moved2 = targetProblem("branch", request.name, request.expectedHash, target.hash);
  if (moved2 !== null) return refuse(moved2.code, moved2.message);
  const written = await options.runner.run(["branch", "-d", "--", request.name], { cwd: options.cwd, signal });
  const failure2 = commandFailure2(written, `git could not delete the branch: ${request.name}`);
  if (failure2 !== null) {
    return { ok: false, error: failure2, repository: lostWrite(written) ? "unknown" : "unchanged" };
  }
  return success("delete-branch", options.head);
}
async function renameBranch(options, request, signal) {
  const fromShape = refNameShapeProblem(request.from);
  if (fromShape !== null) return refuse("invalid-request", fromShape);
  const source = await refExists(options, `refs/heads/${request.from}`, signal);
  if ("failure" in source) return refuse(source.failure.code, source.failure.message);
  if (!source.exists) return refuse("invalid-request", `branch not found: ${request.from}`);
  const target = await branchCommit(options, request.from, signal);
  if (!target.ok) return refuse(target.error.code, target.error.message);
  const moved2 = targetProblem("branch", request.from, request.expectedHash, target.hash);
  if (moved2 !== null) return refuse(moved2.code, moved2.message);
  const nameProblem2 = await checkNewRefName(options, "branch", request.name, signal);
  if (nameProblem2 !== null) return { ok: false, error: nameProblem2, repository: "unchanged" };
  const written = await options.runner.run(["branch", "-m", "--", request.from, request.name], {
    cwd: options.cwd,
    signal
  });
  const failure2 = commandFailure2(written, `git could not rename the branch: ${request.from}`);
  if (failure2 !== null) {
    return { ok: false, error: failure2, repository: lostWrite(written) ? "unknown" : "unchanged" };
  }
  return success("rename-branch", options.head);
}

// src/host/actions/reset.ts
function refusal3(code, message, repository = "unchanged") {
  return { ...fail(code, message), repository };
}
async function currentHead3(runner, cwd) {
  const result = await runner.run(["rev-parse", "--verify", "--quiet", "HEAD"], { cwd });
  if (result.timedOut || result.cancelled || result.exitCode !== 0) return null;
  const head = result.stdout.trim();
  return head === "" ? null : head;
}
function argvFor3(request) {
  return ["reset", `--${request.mode}`, request.hash];
}
async function resetBranch(options, request, signal) {
  if (options.head === null) {
    return refusal3("invalid-request", "reset needs a commit to move from; this branch has no history yet");
  }
  if (options.branch === null) {
    return refusal3(
      "invalid-request",
      "reset needs a local branch checked out; HEAD is detached. Check out a branch first"
    );
  }
  if (request.mode === "hard") {
    if (request.expectedBranch === void 0 || request.expectedBranch === "") {
      return refusal3("invalid-request", "a hard reset needs the current branch name typed in to confirm");
    }
    if (request.expectedBranch !== options.branch) {
      return refusal3(
        "invalid-request",
        `branch moved: expected ${request.expectedBranch}, found ${options.branch}`
      );
    }
  }
  const command = await options.runner.run(argvFor3(request), { cwd: options.cwd, signal });
  if (command.timedOut) return refusal3("timeout", "the command exceeded its deadline", "unknown");
  if (command.cancelled) return refusal3("git-failed", "cancelled", "unknown");
  if (command.exitCode !== 0) {
    const after = await currentHead3(options.runner, options.cwd);
    const detail = command.stderr.trim();
    const message = detail === "" ? "the reset command failed" : detail;
    return refusal3("git-failed", message, after === options.head ? "unchanged" : "unknown");
  }
  return {
    ok: true,
    outcome: "success",
    operation: "reset",
    headBefore: options.head,
    headAfter: await currentHead3(options.runner, options.cwd),
    conflictedPaths: []
  };
}

// src/host/actions/run.ts
var OPERATIONS = [
  "add-tag",
  "create-branch",
  "checkout",
  "checkout-tag",
  "cherry-pick",
  "revert",
  "merge",
  "rebase",
  "reset",
  "delete-tag",
  "rename-branch",
  "delete-branch"
];
var FULL_HASH = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;
function refusal4(code, message, repository = "unchanged") {
  return { ...fail(code, message), repository };
}
function recordOf(request) {
  return request !== null && typeof request === "object" ? request : null;
}
function baseProblem(record) {
  const { sessionId, hash, operation } = record;
  if (typeof sessionId !== "string" || sessionId === "") return "sessionId must be a non-empty string";
  if (typeof operation !== "string" || !OPERATIONS.includes(operation)) {
    return "unknown operation";
  }
  if (operation !== "checkout-tag" && (typeof hash !== "string" || !FULL_HASH.test(hash))) {
    return "hash must be a full hexadecimal commit id";
  }
  if (record.expectedHead !== void 0 && typeof record.expectedHead !== "string") {
    return "expectedHead must be a string";
  }
  if (record.expectedBranch !== void 0 && typeof record.expectedBranch !== "string") {
    return "expectedBranch must be a string";
  }
  return null;
}
function addTagProblem(record) {
  if (typeof record.name !== "string" || record.name === "") return "name must be a non-empty string";
  if (record.kind !== "lightweight" && record.kind !== "annotated") {
    return 'kind must be "lightweight" or "annotated"';
  }
  if (record.message !== void 0 && typeof record.message !== "string") return "message must be a string";
  if (record.kind === "annotated" && (typeof record.message !== "string" || record.message.trim() === "")) {
    return "an annotated tag needs a non-empty message";
  }
  return null;
}
function createBranchProblem(record) {
  if (typeof record.name !== "string" || record.name === "") return "name must be a non-empty string";
  if (typeof record.checkout !== "boolean") return "checkout must be a boolean";
  return null;
}
function refEditProblem(record) {
  if (typeof record.name !== "string" || record.name === "") return "name must be a non-empty string";
  return null;
}
function renameBranchProblem(record) {
  if (typeof record.from !== "string" || record.from === "") return "from must be a non-empty string";
  return refEditProblem(record);
}
function resetProblem(record) {
  if (record.mode !== "soft" && record.mode !== "mixed" && record.mode !== "hard") {
    return 'mode must be "soft", "mixed" or "hard"';
  }
  return null;
}
function replayProblem(record) {
  if (record.mainline === void 0) return null;
  if (typeof record.mainline !== "number" || !Number.isInteger(record.mainline) || record.mainline < 1) {
    return "mainline must be a positive integer";
  }
  return null;
}
function commandFailure3(result) {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "git-failed", message: "cancelled" };
  return null;
}
async function runGitAction(options, request, signal) {
  const record = recordOf(request);
  if (record === null) return refusal4("invalid-request", "request must be an object");
  const base = baseProblem(record);
  if (base !== null) return refusal4("invalid-request", base);
  const operation = record.operation;
  if (operation === "add-tag") {
    const problem = addTagProblem(record);
    if (problem !== null) return refusal4("invalid-request", problem);
  } else if (operation === "create-branch") {
    const problem = createBranchProblem(record);
    if (problem !== null) return refusal4("invalid-request", problem);
  } else if (operation === "delete-tag" || operation === "delete-branch" || operation === "checkout-tag") {
    const problem = refEditProblem(record);
    if (problem !== null) return refusal4("invalid-request", problem);
  } else if (operation === "rename-branch") {
    const problem = renameBranchProblem(record);
    if (problem !== null) return refusal4("invalid-request", problem);
  } else if (operation === "cherry-pick" || operation === "revert") {
    const problem = replayProblem(record);
    if (problem !== null) return refusal4("invalid-request", problem);
  } else if (operation === "merge") {
    if (typeof record.noFastForward !== "boolean") return refusal4("invalid-request", "noFastForward must be a boolean");
  } else if (operation === "reset") {
    const problem = resetProblem(record);
    if (problem !== null) return refusal4("invalid-request", problem);
  }
  const readRoot = await readWorktreeRoot(options.runner, options.cwd, signal);
  if (!readRoot.ok) return refusal4(readRoot.failure.code, readRoot.failure.message, "unknown");
  const root = readRoot.root;
  return enqueueGitAction(root, async () => {
    const read = await readActionState({ runner: options.runner, cwd: root }, signal);
    if (!read.ok) return refusal4(read.error.code, read.error.message, "unknown");
    const state = read.state;
    if (record.expectedHead !== void 0 && state.head !== record.expectedHead.toLowerCase()) {
      return refusal4(
        "invalid-request",
        `HEAD moved: expected ${String(record.expectedHead)}, found ${state.head ?? "none"}`
      );
    }
    if (record.expectedBranch !== void 0 && state.branch !== record.expectedBranch) {
      return refusal4(
        "invalid-request",
        `branch moved: expected ${String(record.expectedBranch)}, found ${state.branch ?? "none"}`
      );
    }
    if (operation === "checkout-tag") {
      const tag = await peelTag({ runner: options.runner, cwd: root }, { name: record.name }, signal);
      if (!tag.ok) return refusal4(tag.error.code, tag.error.message);
      return checkoutCommit(
        { runner: options.runner, cwd: root, head: state.head },
        { hash: tag.hash },
        signal
      );
    }
    const hash = record.hash.toLowerCase();
    const kind = await options.runner.run(["cat-file", "-t", hash], { cwd: root, signal });
    const kindFailure = commandFailure3(kind);
    if (kindFailure !== null) return refusal4(kindFailure.code, kindFailure.message, "unknown");
    if (kind.exitCode !== 0) return refusal4("invalid-request", `commit not found: ${hash}`);
    const objectType = kind.stdout.trim();
    if (objectType !== "commit") {
      return refusal4("invalid-request", `object is not a commit: ${objectType === "" ? "unknown" : objectType}`);
    }
    if (operation === "add-tag") {
      return addTag(
        { runner: options.runner, cwd: root, head: state.head },
        {
          hash,
          name: record.name,
          kind: record.kind,
          ...typeof record.message === "string" ? { message: record.message } : {}
        },
        signal
      );
    }
    if (operation === "create-branch") {
      if (record.checkout === true) {
        return createBranchAndCheckout(
          { runner: options.runner, cwd: root, head: state.head },
          { hash, name: record.name },
          signal
        );
      }
      return createBranch(
        { runner: options.runner, cwd: root, head: state.head },
        { hash, name: record.name },
        signal
      );
    }
    if (operation === "delete-tag") {
      return deleteTag(
        { runner: options.runner, cwd: root, head: state.head },
        { name: record.name, expectedHash: hash },
        signal
      );
    }
    if (operation === "delete-branch") {
      return deleteBranch(
        { runner: options.runner, cwd: root, head: state.head, branch: state.branch },
        { name: record.name, expectedHash: hash },
        signal
      );
    }
    if (operation === "rename-branch") {
      return renameBranch(
        { runner: options.runner, cwd: root, head: state.head },
        { from: record.from, name: record.name, expectedHash: hash },
        signal
      );
    }
    if (operation === "merge" || operation === "rebase") {
      const integrate = operation === "rebase" ? { operation, hash } : { operation, hash, noFastForward: record.noFastForward === true };
      return integrateBranch(
        {
          runner: options.runner,
          cwd: root,
          head: state.head,
          branch: state.branch,
          dirty: state.dirty,
          sequence: state.sequence
        },
        integrate,
        signal
      );
    }
    if (operation === "reset") {
      return resetBranch(
        { runner: options.runner, cwd: root, head: state.head, branch: state.branch },
        {
          mode: record.mode,
          hash,
          // Soft and mixed never read this field; hard treats its absence as a
          // refusal, so it is only forwarded when the client actually sent it.
          ...typeof record.expectedBranch === "string" ? { expectedBranch: record.expectedBranch } : {}
        },
        signal
      );
    }
    if (operation === "cherry-pick" || operation === "revert") {
      return replayCommit(
        {
          runner: options.runner,
          cwd: root,
          head: state.head,
          dirty: state.dirty,
          sequence: state.sequence
        },
        {
          operation,
          hash,
          ...typeof record.mainline === "number" ? { mainline: record.mainline } : {}
        },
        signal
      );
    }
    return checkoutCommit({ runner: options.runner, cwd: root, head: state.head }, { hash }, signal);
  });
}

// src/host/compare/contract.ts
import { basename, posix } from "node:path";
var READ_ONLY_SUBCOMMANDS = /* @__PURE__ */ new Set([
  "rev-parse",
  "symbolic-ref",
  "merge-base",
  "rev-list",
  "log",
  "diff",
  "for-each-ref",
  "cat-file"
]);
var FORBIDDEN_FLAGS = ["--output", "--ext-diff", "--textconv", "--no-index", "--stdin"];
function fail2(code, message) {
  return { ok: false, error: { code, message } };
}
function readOnlyViolation(args) {
  const subcommand = args[0];
  if (subcommand === void 0) return "empty command";
  if (!READ_ONLY_SUBCOMMANDS.has(subcommand)) return `subcommand ${subcommand} is not read-only here`;
  for (const arg of args) {
    for (const flag of FORBIDDEN_FLAGS) {
      if (arg === flag || arg.startsWith(`${flag}=`)) return `flag ${flag} is not allowed`;
    }
  }
  return null;
}
async function runReadOnly(runner, args, options = {}) {
  const violation = readOnlyViolation(args);
  if (violation !== null) return { refused: violation };
  return runner.run(args, options);
}
function isRefused(result) {
  return "refused" in result;
}
function safeRelativePath(raw) {
  if (raw === "" || raw.includes("\0")) return void 0;
  const normalized = posix.normalize(raw.split("\\").join("/"));
  if (normalized === "" || normalized === ".") return void 0;
  if (normalized.startsWith("/") || normalized.startsWith("../") || normalized === "..") return void 0;
  return normalized;
}
async function repoRoot(runner, cwd, signal) {
  const result = await runReadOnly(runner, ["rev-parse", "--show-toplevel"], { cwd, signal });
  if (isRefused(result)) return null;
  if (result.exitCode !== 0) return null;
  const root = result.stdout.trim();
  return root === "" ? null : root;
}
async function resolveRef(runner, cwd, ref, signal) {
  if (ref === "" || ref.includes("\0")) return fail2("invalid-ref", "a ref name is required");
  const result = await runReadOnly(runner, ["rev-parse", "--verify", "--quiet", `${ref}^{commit}`], { cwd, signal });
  if (isRefused(result)) return fail2("bad-request", "a read-only command was refused");
  const hash = result.stdout.trim();
  if (result.exitCode !== 0 || hash === "") return fail2("invalid-ref", `${ref} does not name a commit`);
  return { ok: true, hash };
}
async function readRef(runner, cwd, input, signal) {
  const resolved = await resolveRef(runner, cwd, input, signal);
  if (!resolved.ok) return resolved;
  return { ok: true, reading: { input, hash: resolved.hash, short: resolved.hash.slice(0, 7) } };
}
async function resolveCompare(runner, cwd, baseInput, headInput, signal) {
  const base = await readRef(runner, cwd, baseInput, signal);
  if (!base.ok) return base;
  const head = await readRef(runner, cwd, headInput, signal);
  if (!head.ok) return head;
  const mergeBaseResult = await runReadOnly(runner, ["merge-base", base.reading.hash, head.reading.hash], { cwd, signal });
  if (isRefused(mergeBaseResult)) return fail2("bad-request", "a read-only command was refused");
  const mergeBase = mergeBaseResult.stdout.trim();
  if (mergeBaseResult.exitCode !== 0 || mergeBase === "") {
    return fail2("no-merge-base", `${baseInput} and ${headInput} share no commit`);
  }
  const counts = await runReadOnly(
    runner,
    ["rev-list", "--left-right", "--count", `${base.reading.hash}...${head.reading.hash}`],
    { cwd, signal }
  );
  if (isRefused(counts)) return fail2("bad-request", "a read-only command was refused");
  if (counts.exitCode !== 0) return fail2("unreadable", counts.stderr.trim() || "git rev-list failed");
  const [behindRaw, aheadRaw] = counts.stdout.trim().split(/\s+/u);
  const behind = Number.parseInt(behindRaw ?? "", 10);
  const ahead = Number.parseInt(aheadRaw ?? "", 10);
  if (!Number.isFinite(behind) || !Number.isFinite(ahead)) {
    return fail2("unreadable", "git rev-list did not report both counts");
  }
  const reading = {
    base: base.reading,
    head: head.reading,
    mergeBase: { hash: mergeBase, short: mergeBase.slice(0, 7) },
    ahead,
    behind
  };
  return { ok: true, reading };
}
async function refExists2(runner, cwd, ref, signal) {
  const result = await runReadOnly(runner, ["rev-parse", "--verify", "--quiet", `${ref}^{commit}`], { cwd, signal });
  if (isRefused(result)) return false;
  return result.exitCode === 0 && result.stdout.trim() !== "";
}
async function remoteDefaultRef(runner, cwd, signal) {
  const result = await runReadOnly(runner, ["symbolic-ref", "--short", "refs/remotes/origin/HEAD"], { cwd, signal });
  if (isRefused(result)) return null;
  if (result.exitCode !== 0) return null;
  const ref = result.stdout.trim();
  return ref === "" ? null : ref;
}
async function resolveDefaultBase(runner, cwd, signal) {
  const candidates = [await remoteDefaultRef(runner, cwd, signal), "main", "master"];
  for (const candidate of candidates) {
    if (candidate === null) continue;
    if (await refExists2(runner, cwd, candidate, signal)) return candidate;
  }
  return null;
}
function kindOf(refname) {
  if (refname.startsWith("refs/heads/")) return "branch";
  if (refname.startsWith("refs/remotes/")) return "remote";
  if (refname.startsWith("refs/tags/")) return "tag";
  return null;
}
async function readHead(runner, cwd, signal) {
  const options = { cwd, signal };
  const [short, branch] = await Promise.all([
    runReadOnly(runner, ["rev-parse", "--short", "HEAD"], options),
    runReadOnly(runner, ["symbolic-ref", "--short", "HEAD"], options)
  ]);
  if (isRefused(short) || isRefused(branch)) return null;
  const shortHash = short.stdout.trim();
  if (short.exitCode !== 0 || shortHash === "") return null;
  const ref = branch.exitCode === 0 ? branch.stdout.trim() : "";
  return ref === "" ? { kind: "detached", ref: "HEAD", shortHash } : { kind: "branch", ref, shortHash };
}
function parseRefListing2(text) {
  const seen = /* @__PURE__ */ new Set();
  const entries = [];
  for (const raw of text.split("\n")) {
    const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    if (line === "") continue;
    const tab = line.indexOf("	");
    if (tab < 0) continue;
    const refname = line.slice(0, tab);
    const kind = kindOf(refname);
    if (kind === null) continue;
    const name2 = kind === "branch" ? refname.slice("refs/heads/".length) : kind === "remote" ? refname.slice("refs/remotes/".length) : refname.slice("refs/tags/".length);
    if (name2 === "" || name2.endsWith("/HEAD")) continue;
    if (seen.has(name2)) continue;
    seen.add(name2);
    entries.push({ name: name2, kind });
  }
  return entries;
}
var KIND_ORDER = { branch: 0, remote: 1, tag: 2 };
async function readRefs(runner, cwd, signal) {
  const root = await repoRoot(runner, cwd, signal);
  if (root === null) return fail2("not-a-repo", `${cwd} is not inside a git worktree`);
  const [listing, head, defaultBase] = await Promise.all([
    runReadOnly(runner, ["for-each-ref", "--format=%(refname)%09%(objecttype)", "refs/heads", "refs/remotes", "refs/tags"], {
      cwd: root,
      signal
    }),
    readHead(runner, root, signal),
    resolveDefaultBase(runner, root, signal)
  ]);
  if (isRefused(listing)) return fail2("bad-request", "a read-only command was refused");
  if (listing.exitCode !== 0) return fail2("unreadable", listing.stderr.trim() || "git for-each-ref failed");
  if (head === null) return fail2("invalid-ref", "HEAD does not name a commit");
  const refs = parseRefListing2(listing.stdout).map((entry) => ({ ...entry, isDefault: entry.name === defaultBase })).sort((left, right) => {
    const byKind = KIND_ORDER[left.kind] - KIND_ORDER[right.kind];
    if (byKind !== 0) return byKind;
    return left.name < right.name ? -1 : left.name > right.name ? 1 : 0;
  });
  const value = { repo: basename(root), root, head, refs, defaultBase };
  return { ok: true, listing: value };
}

// src/host/compare/compare.ts
var MAX_COMMITS = 400;
var RECORD = "";
var FIELD = "%x00";
var LOG_FORMAT = `--format=%H${FIELD}%h${FIELD}%an${FIELD}%ad${FIELD}%s${FIELD}%D${RECORD}`;
var DATE_FORMAT = "--date=short";
function parseLog2(text) {
  const entries = [];
  for (const raw of text.split(RECORD)) {
    const record = raw.replace(/^\n/u, "");
    if (record.trim() === "") continue;
    const fields = record.split("\0");
    const hash = fields[0] ?? "";
    if (hash === "") continue;
    const refs = fields[5] ?? "";
    entries.push({
      hash,
      short: fields[1] ?? hash.slice(0, 7),
      author: fields[2] ?? "",
      date: fields[3] ?? "",
      subject: fields[4] ?? "",
      ...refs === "" ? {} : { refs }
    });
  }
  return entries;
}
async function collectCommits(runner, cwd, range, signal) {
  const root = await repoRoot(runner, cwd, signal);
  if (root === null) return fail2("not-a-repo", `${cwd} is not inside a git worktree`);
  const pinned = await resolveCompare(runner, root, range.base, range.head, signal);
  if (!pinned.ok) return pinned;
  const result = await runReadOnly(
    runner,
    ["log", "--no-show-signature", `${pinned.reading.head.hash}`, `^${pinned.reading.base.hash}`, LOG_FORMAT, DATE_FORMAT, `-n`, String(MAX_COMMITS + 1)],
    { cwd: root, signal }
  );
  if (isRefused(result)) return fail2("bad-request", "a read-only command was refused");
  if (result.exitCode !== 0) return fail2("unreadable", result.stderr.trim() || "git log failed");
  if (result.stdoutLossy) return fail2("too-large", "the commit list exceeded the read budget");
  const all = parseLog2(result.stdout);
  const truncated = all.length > MAX_COMMITS;
  return { ok: true, list: { commits: truncated ? all.slice(0, MAX_COMMITS) : all, truncated } };
}
function parseNumStatZ2(text) {
  const parts = text.split("\0");
  const stats = [];
  for (let index = 0; index < parts.length; index += 1) {
    const record = parts[index];
    if (record === void 0 || record === "") continue;
    const firstTab = record.indexOf("	");
    const secondTab = record.indexOf("	", firstTab + 1);
    if (firstTab < 0 || secondTab < 0) continue;
    const addRaw = record.slice(0, firstTab);
    const delRaw = record.slice(firstTab + 1, secondTab);
    const path = record.slice(secondTab + 1);
    const additions = addRaw === "-" ? null : Number.parseInt(addRaw, 10);
    const deletions = delRaw === "-" ? null : Number.parseInt(delRaw, 10);
    if (additions !== null && !Number.isFinite(additions)) continue;
    if (deletions !== null && !Number.isFinite(deletions)) continue;
    if (path === "") {
      const newPath = parts[index + 2];
      if (newPath === void 0 || newPath === "") continue;
      index += 2;
      stats.push({ path: newPath, additions, deletions });
      continue;
    }
    stats.push({ path, additions, deletions });
  }
  return stats;
}
function parseNameStatusZ2(text) {
  const parts = text.split("\0");
  const records = [];
  for (let index = 0; index < parts.length; index += 1) {
    const code = parts[index];
    if (code === void 0 || code === "") continue;
    const letter = code.slice(0, 1);
    if (letter === "R" || letter === "C") {
      const oldPath = parts[index + 1];
      const newPath = parts[index + 2];
      if (oldPath === void 0 || newPath === void 0 || newPath === "") continue;
      index += 2;
      records.push({ path: newPath, oldPath, code: letter });
      continue;
    }
    const path = parts[index + 1];
    if (path === void 0 || path === "") continue;
    index += 1;
    records.push({ path, code: letter });
  }
  return records;
}
function statusFromLetter(letter) {
  switch (letter) {
    case "A":
      return "added";
    case "M":
      return "modified";
    case "D":
      return "deleted";
    case "R":
      return "renamed";
    case "C":
      return "copied";
    case "T":
      return "type-changed";
    default:
      return "unknown";
  }
}
function mergeRecords(records, stats) {
  const counts = new Map(stats.map((stat) => [stat.path, stat]));
  const files = records.map((record) => {
    const stat = counts.get(record.path);
    const binary = stat !== void 0 && stat.additions === null && stat.deletions === null;
    return {
      path: record.path,
      ...record.oldPath === void 0 ? {} : { oldPath: record.oldPath },
      status: statusFromLetter(record.code),
      additions: binary ? null : stat?.additions ?? null,
      deletions: binary ? null : stat?.deletions ?? null,
      binary
    };
  });
  return files.sort((left, right) => left.path < right.path ? -1 : left.path > right.path ? 1 : 0);
}
async function collectFiles(runner, cwd, range, signal) {
  const root = await repoRoot(runner, cwd, signal);
  if (root === null) return fail2("not-a-repo", `${cwd} is not inside a git worktree`);
  const pinned = await resolveCompare(runner, root, range.base, range.head, signal);
  if (!pinned.ok) return pinned;
  const [nameStatus, numstat] = await Promise.all([
    runReadOnly(
      runner,
      ["diff", "--name-status", "-M", "-z", "--no-ext-diff", "--no-textconv", pinned.reading.mergeBase.hash, pinned.reading.head.hash],
      { cwd: root, signal }
    ),
    runReadOnly(
      runner,
      ["diff", "-M", "--numstat", "-z", "--no-ext-diff", "--no-textconv", pinned.reading.mergeBase.hash, pinned.reading.head.hash],
      { cwd: root, signal }
    )
  ]);
  if (isRefused(nameStatus) || isRefused(numstat)) return fail2("bad-request", "a read-only command was refused");
  if (nameStatus.exitCode !== 0) return fail2("unreadable", nameStatus.stderr.trim() || "git diff failed");
  if (numstat.exitCode !== 0) return fail2("unreadable", numstat.stderr.trim() || "git diff failed");
  if (nameStatus.stdoutLossy || numstat.stdoutLossy) return fail2("too-large", "the file list exceeded the read budget");
  const files = mergeRecords(parseNameStatusZ2(nameStatus.stdout), parseNumStatZ2(numstat.stdout));
  const additions = files.reduce((sum, file) => sum + (file.additions ?? 0), 0);
  const deletions = files.reduce((sum, file) => sum + (file.deletions ?? 0), 0);
  return { ok: true, comparison: { files, summary: { files: files.length, additions, deletions } } };
}
async function pinRange(runner, cwd, range, signal) {
  return resolveCompare(runner, cwd, range.base, range.head, signal);
}
async function collectCompare(runner, cwd, range, signal) {
  const pinned = await pinRange(runner, cwd, range, signal);
  if (!pinned.ok) return pinned;
  const pinnedRange = { base: pinned.reading.base.hash, head: pinned.reading.head.hash };
  const [commits, files] = await Promise.all([
    collectCommits(runner, cwd, pinnedRange, signal),
    collectFiles(runner, cwd, pinnedRange, signal)
  ]);
  if (!commits.ok) return commits;
  if (!files.ok) return files;
  return { ok: true, compare: { reading: pinned.reading, commits: commits.list, files: files.comparison } };
}

// src/host/compare/diff.ts
var MAX_DIFF_BYTES = 1024 * 1024;
var MAX_DIFF_LINES = 5e3;
var CONTEXT_LINES = 3;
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
function splitLines(text) {
  if (text === "") return [];
  const trimmed = text.endsWith("\n") ? text.slice(0, -1) : text;
  return trimmed.split("\n");
}
function parseHunks(text) {
  const hunks = [];
  let current = null;
  const flush = () => {
    if (current === null) return;
    hunks.push({
      oldStart: current.header.oldStart,
      oldLines: current.header.oldLines,
      newStart: current.header.newStart,
      newLines: current.header.newLines,
      ...current.header.heading === void 0 ? {} : { heading: current.header.heading },
      lines: current.lines
    });
    current = null;
  };
  for (const raw of splitLines(text)) {
    if (raw.startsWith("@@")) {
      flush();
      const header = parseHunkHeader(raw);
      if (header === null) continue;
      current = { header, lines: [], oldLine: header.oldStart, newLine: header.newStart };
      continue;
    }
    if (current === null) continue;
    if (raw.startsWith("\\")) continue;
    const marker = raw.slice(0, 1);
    const body = raw.slice(1);
    if (marker === "+") {
      current.lines.push({ kind: "add", oldLine: null, newLine: current.newLine, text: body });
      current.newLine += 1;
      continue;
    }
    if (marker === "-") {
      current.lines.push({ kind: "del", oldLine: current.oldLine, newLine: null, text: body });
      current.oldLine += 1;
      continue;
    }
    current.lines.push({ kind: "context", oldLine: current.oldLine, newLine: current.newLine, text: body });
    current.oldLine += 1;
    current.newLine += 1;
  }
  flush();
  return hunks;
}
async function readFromRevision(runner, cwd, rev, path, signal) {
  const result = await runReadOnly(runner, ["cat-file", "-p", `${rev}:${path}`], { cwd, signal });
  if (isRefused(result) || result.exitCode !== 0) return null;
  return result.stdout;
}
async function sizeInRevision(runner, cwd, rev, path, signal) {
  const result = await runReadOnly(runner, ["cat-file", "-s", `${rev}:${path}`], { cwd, signal });
  if (isRefused(result) || result.exitCode !== 0) return null;
  const bytes = Number.parseInt(result.stdout.trim(), 10);
  return Number.isFinite(bytes) ? bytes : null;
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
    lines += room;
    break;
  }
  return kept;
}
async function collectFileDiff(runner, cwd, request, signal) {
  if (request.path === "" || request.path.includes("\0")) return fail2("bad-request", "a file path is required");
  const root = await repoRoot(runner, cwd, signal);
  if (root === null) return fail2("not-a-repo", `${cwd} is not inside a git worktree`);
  const pinned = await pinRange(runner, root, { base: request.base, head: request.head }, signal);
  if (!pinned.ok) return pinned;
  const files = await collectFiles(runner, root, { base: request.base, head: request.head }, signal);
  if (!files.ok) return files;
  const file = files.comparison.files.find((candidate) => candidate.path === request.path);
  if (file === void 0) return fail2("bad-request", `${request.path} is not changed in this range`);
  const mergeBase = pinned.reading.mergeBase.hash;
  const head = pinned.reading.head.hash;
  if (file.binary) {
    const side = file.status === "deleted" ? mergeBase : head;
    const bytes = await sizeInRevision(runner, root, side, file.path, signal);
    if (bytes !== null && bytes > MAX_DIFF_BYTES) return fail2("too-large", `${file.path} is ${String(bytes)} bytes`);
    return { ok: true, diff: { kind: "binary", path: file.path, bytes } };
  }
  if (file.status === "deleted") {
    const text = await readFromRevision(runner, root, mergeBase, file.path, signal);
    if (text === null) return fail2("unreadable", `${file.path} could not be read from the merge base`);
    if (Buffer.byteLength(text, "utf8") > MAX_DIFF_BYTES) {
      return fail2("too-large", `${file.path} is ${String(Buffer.byteLength(text, "utf8"))} bytes`);
    }
    const lines = splitLines(text);
    if (lines.length > MAX_DIFF_LINES) return fail2("too-large", `${file.path} has ${String(lines.length)} lines`);
    return { ok: true, diff: { kind: "deleted", path: file.path, lines } };
  }
  return collectTextDiff(runner, root, mergeBase, head, file.path, file.oldPath, signal);
}
async function collectTextDiff(runner, root, mergeBase, head, path, oldPath, signal) {
  const paths = oldPath === void 0 ? ["--", path] : ["--", oldPath, path];
  const result = await runReadOnly(
    runner,
    ["diff", "-M", `-U${String(CONTEXT_LINES)}`, "--no-ext-diff", "--no-textconv", mergeBase, head, ...paths],
    { cwd: root, signal }
  );
  if (isRefused(result)) return fail2("bad-request", "a read-only command was refused");
  if (result.exitCode !== 0) return fail2("unreadable", result.stderr.trim() || "git diff failed");
  if (result.stdoutLossy) return fail2("too-large", `${path} exceeded the read budget`);
  const text = result.stdout;
  const hunks = parseHunks(text);
  const lineCount = hunks.reduce((sum, hunk) => sum + hunk.lines.length, 0);
  const truncated = Buffer.byteLength(text, "utf8") > MAX_DIFF_BYTES || lineCount > MAX_DIFF_LINES;
  const diff = { kind: "text", path, hunks: truncated ? clampHunks(hunks) : hunks, truncated };
  return { ok: true, diff };
}

// src/host/detail.ts
var SAFE_HASH = /^[0-9a-fA-F]{4,64}$/u;
var META_FORMAT = "--format=%H%x00%P%x00%an%x00%at%x00%s%x00%b";
async function collectCommit(options, request, signal) {
  const hash = typeof request.hash === "string" ? request.hash.trim() : "";
  if (!SAFE_HASH.test(hash)) return fail("invalid-request", "hash must be a hexadecimal object id");
  const cwd = request.cwd ?? options.cwd;
  const metaRun = options.runner.run(["show", "-s", META_FORMAT, "--end-of-options", hash], { cwd, signal });
  const statusRun = options.runner.run(
    ["diff-tree", "--no-commit-id", "--name-status", "-r", "-z", "-M", "--root", "-m", "--first-parent", hash],
    { cwd, signal }
  );
  const statRun = options.runner.run(
    ["diff-tree", "--no-commit-id", "--numstat", "-r", "-z", "-M", "--root", "-m", "--first-parent", hash],
    { cwd, signal }
  );
  const [metaResult, statusResult, statResult] = await Promise.all([metaRun, statusRun, statRun]);
  for (const result of [metaResult, statusResult, statResult]) {
    const failure2 = runFailure(result);
    if (failure2 !== null) return { ok: false, error: failure2 };
    if (result.stdoutLossy) return fail("git-failed", "command output exceeded the collection budget");
  }
  const meta = parseCommitMeta(metaResult.stdout);
  if (meta === null) return fail("git-failed", "the commit record could not be parsed");
  const stats = new Map(parseNumStatZ(statResult.stdout).map((stat) => [stat.path, stat]));
  const files = parseNameStatusZ(statusResult.stdout).map((file) => {
    const stat = stats.get(file.path);
    return {
      path: file.path,
      status: file.status,
      additions: stat?.additions ?? null,
      deletions: stat?.deletions ?? null,
      ...file.origPath === void 0 ? {} : { origPath: file.origPath }
    };
  });
  const detail = { ...meta, files };
  return { ok: true, detail };
}

// src/host/git.ts
import { readFile } from "node:fs/promises";
var DEFAULT_TIMEOUT_MS = 2e4;
var DEFAULT_MAX_BYTES = 4 * 1024 * 1024;
var SPILL_FACTOR = 16;
var READ_ONLY_ENV = {
  GIT_TERMINAL_PROMPT: "0",
  GIT_PAGER: "cat",
  GIT_EXTERNAL_DIFF: ""
};
function assertArgv(args) {
  for (const arg of args) {
    if (typeof arg !== "string" || arg.includes("\0")) {
      throw new TypeError("git runner: every argv entry must be a NUL-free string");
    }
  }
}
async function readStream(reader) {
  if (reader === void 0) return { text: "", lossy: false };
  const read = reader.readFrom(0);
  if (!read.lossy || read.spillPath === void 0) return { text: read.text, lossy: read.lossy };
  try {
    return { text: await readFile(read.spillPath, "utf8"), lossy: false };
  } catch {
    return { text: read.text, lossy: true };
  }
}
function createGitRunner(options) {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxBytes = options.maxBytes ?? DEFAULT_MAX_BYTES;
  const spillMaxBytes = maxBytes * SPILL_FACTOR;
  return {
    async run(args, runOptions = {}) {
      assertArgv(args);
      const argv = ["git", ...args];
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), runOptions.timeoutMs ?? timeoutMs);
      const callerSignal = runOptions.signal;
      const signal = callerSignal === void 0 ? controller.signal : AbortSignal.any([controller.signal, callerSignal]);
      try {
        const handle = options.subprocess.spawn({
          argv,
          cwd: runOptions.cwd ?? options.cwd,
          env: READ_ONLY_ENV,
          stdio: {
            stdin: runOptions.stdinData === void 0 ? "ignore" : { data: runOptions.stdinData },
            stdout: { collect: { maxBytes, spill: { maxBytes: spillMaxBytes } } },
            stderr: { collect: { maxBytes, spill: { maxBytes: spillMaxBytes } } }
          },
          graceMs: 200,
          signal
        });
        let outcome;
        try {
          outcome = await handle.done;
        } catch (error) {
          if (controller.signal.aborted || callerSignal?.aborted === true) {
            return {
              argv,
              exitCode: null,
              stdout: "",
              stderr: "",
              timedOut: controller.signal.aborted,
              cancelled: callerSignal?.aborted === true && !controller.signal.aborted,
              stdoutLossy: false
            };
          }
          throw error;
        }
        const [stdout, stderr] = await Promise.all([
          readStream(handle.collected.stdout),
          readStream(handle.collected.stderr)
        ]);
        return {
          argv,
          exitCode: outcome.exitCode,
          stdout: stdout.text,
          stderr: stderr.text,
          timedOut: controller.signal.aborted,
          cancelled: callerSignal?.aborted === true && !controller.signal.aborted,
          stdoutLossy: stdout.lossy
        };
      } finally {
        clearTimeout(timer);
      }
    }
  };
}

// src/host/lanes.ts
var LaneHeap = class {
  items = [];
  push(value) {
    const items = this.items;
    items.push(value);
    let index = items.length - 1;
    while (index > 0) {
      const parent = index - 1 >> 1;
      const parentValue = items[parent];
      if (parentValue === void 0 || parentValue <= value) break;
      items[index] = parentValue;
      index = parent;
    }
    items[index] = value;
  }
  pop() {
    const items = this.items;
    const top = items[0];
    const last = items.pop();
    if (items.length === 0 || last === void 0) return top;
    let index = 0;
    for (; ; ) {
      const left = index * 2 + 1;
      const right = left + 1;
      let smallest = index;
      let smallestValue = last;
      const leftValue = items[left];
      if (leftValue !== void 0 && leftValue < smallestValue) {
        smallest = left;
        smallestValue = leftValue;
      }
      const rightValue = items[right];
      if (rightValue !== void 0 && rightValue < smallestValue) {
        smallest = right;
        smallestValue = rightValue;
      }
      if (smallest === index) break;
      items[index] = smallestValue;
      index = smallest;
    }
    items[index] = last;
    return top;
  }
};
function assignLanes(commits) {
  const present = /* @__PURE__ */ new Set();
  for (const commit of commits) present.add(commit.hash);
  const occupants = [];
  const waiting = /* @__PURE__ */ new Map();
  const free = new LaneHeap();
  const removeWaiter = (hash, lane) => {
    const lanes = waiting.get(hash);
    if (lanes === void 0) return;
    const at = lanes.indexOf(lane);
    if (at >= 0) lanes.splice(at, 1);
    if (lanes.length === 0) waiting.delete(hash);
  };
  const occupy = (lane, hash) => {
    occupants[lane] = hash;
    const lanes = waiting.get(hash);
    if (lanes === void 0) waiting.set(hash, [lane]);
    else lanes.push(lane);
  };
  const release = (lane) => {
    const hash = occupants[lane] ?? null;
    if (hash !== null) {
      occupants[lane] = null;
      removeWaiter(hash, lane);
    }
    free.push(lane);
  };
  const acquire = () => {
    const reused = free.pop();
    if (reused !== void 0) return reused;
    occupants.push(null);
    return occupants.length - 1;
  };
  const rows = [];
  for (let row = 0; row < commits.length; row += 1) {
    const commit = commits[row];
    if (commit === void 0) continue;
    const incoming = waiting.get(commit.hash);
    let lane;
    let held;
    if (incoming !== void 0 && incoming.length > 0) {
      lane = incoming[0] ?? 0;
      for (let index = 1; index < incoming.length; index += 1) {
        const candidate = incoming[index];
        if (candidate !== void 0 && candidate < lane) lane = candidate;
      }
      for (let index = incoming.length - 1; index >= 0; index -= 1) {
        const candidate = incoming[index];
        if (candidate !== void 0 && candidate !== lane) release(candidate);
      }
      occupants[lane] = null;
      removeWaiter(commit.hash, lane);
      held = lane;
    } else {
      lane = acquire();
      held = lane;
    }
    const edges = [];
    let releaseHeld = false;
    for (let index = 0; index < commit.parents.length; index += 1) {
      const parent = commit.parents[index];
      if (parent === void 0) continue;
      edges.push({ from: commit.hash, to: parent });
      if (!present.has(parent)) continue;
      const parentWaiters = waiting.get(parent);
      const parentHasLane = parentWaiters !== void 0 && parentWaiters.length > 0;
      if (held !== null && index === 0) {
        if (parentHasLane) releaseHeld = true;
        else occupy(held, parent);
        held = null;
        continue;
      }
      if (!parentHasLane) occupy(acquire(), parent);
    }
    if (held !== null) release(held);
    else if (releaseHeld) release(lane);
    rows.push({ hash: commit.hash, row, lane, edges });
  }
  return rows;
}

// src/shared.ts
var PACKAGE_NAME = "dsh-git-explorer";
var REVISION_NAME = /^[A-Za-z0-9][A-Za-z0-9._/-]*$/u;
function isRevisionName(value) {
  return REVISION_NAME.test(value) && !value.includes("..");
}
var GIT_SERVICE = "gitExplorer";

// src/host/query.ts
var MAX_LIMIT = 5e3;
var MAX_SKIP = 1e6;
var LOG_FORMAT2 = "--pretty=format:%H|%P|%an|%at|%s";
function clampInt(value, fallback, min, max) {
  if (value === void 0 || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(value)));
}
function cleanFilter(value) {
  if (value === void 0) return void 0;
  const trimmed = value.trim();
  if (trimmed === "" || trimmed.includes("\0")) return void 0;
  return trimmed;
}
async function readScopeTotal(options, cwd, ref, skip, signal) {
  if (ref === void 0 || skip !== 0) return void 0;
  const result = await options.runner.run(["rev-list", "--count", "--end-of-options", ref], { cwd, signal });
  if (result.exitCode !== 0 || result.timedOut || result.cancelled) return void 0;
  const total = Number.parseInt(result.stdout.trim(), 10);
  return Number.isFinite(total) ? total : void 0;
}
async function collectQuery(options, request = {}, signal) {
  const cwd = request.cwd ?? options.cwd;
  const ref = request.ref === void 0 ? void 0 : request.ref.trim();
  if (ref !== void 0 && (ref === "" || ref.length > 512 || !isRevisionName(ref))) {
    return { ok: false, error: { code: "invalid-request", message: "ref must be a branch, tag or commit name" } };
  }
  const limit = clampInt(request.limit, options.defaultLimit, 1, MAX_LIMIT);
  const skip = clampInt(request.skip, 0, 0, MAX_SKIP);
  const argv = ["log", "--no-show-signature", "--topo-order", "--parents", LOG_FORMAT2, `--max-count=${limit + 1}`];
  if (skip > 0) argv.push(`--skip=${skip}`);
  const search = cleanFilter(request.search);
  if (search !== void 0) argv.push("-F", `--grep=${search}`);
  const author = cleanFilter(request.author);
  if (author !== void 0) argv.push(`--author=${author}`);
  if (ref === void 0) argv.push("--all");
  else argv.push("--end-of-options", ref);
  const result = await options.runner.run(argv, { cwd, signal });
  const failure2 = runFailure(result);
  if (failure2 !== null) return { ok: false, error: failure2 };
  if (result.stdoutLossy) return fail("git-failed", "command output exceeded the collection budget");
  const parsed = parseLog(result.stdout);
  const hasMore = parsed.length > limit;
  const commits = parsed.slice(0, limit);
  const total = await readScopeTotal(options, cwd, ref, skip, signal);
  return {
    ok: true,
    page: {
      commits,
      lanes: assignLanes(commits),
      hasMore,
      ...total === void 0 ? {} : { total }
    }
  };
}

// src/host/show.ts
var SAFE_HASH2 = /^[0-9a-fA-F]{4,64}$/u;
var DEFAULT_LIMIT = 200;
var MAX_LIMIT2 = 5e3;
function clampInt2(value, fallback, min, max) {
  if (value === void 0 || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(value)));
}
function normalizeRepoPath(path) {
  if (typeof path !== "string") return { ok: false, message: "path must be a repository-relative string" };
  const trimmed = path.trim();
  if (trimmed === "" || trimmed.includes("\0")) return { ok: false, message: "path must be a non-empty repository-relative string" };
  const slashed = trimmed.replace(/\\/gu, "/");
  if (slashed.startsWith("/") || /^[A-Za-z]:\//u.test(slashed)) {
    return { ok: false, message: "path must be relative to the repository root" };
  }
  if (slashed.startsWith("./")) return { ok: false, message: "path must not start with ./" };
  const segments = slashed.split("/");
  if (segments.some((segment) => segment === "" || segment === "." || segment === "..")) {
    return { ok: false, message: "path must be a normalized repository-relative path" };
  }
  return { ok: true, path: slashed };
}
function transportFailure(result) {
  if (result.timedOut) return { code: "timeout", message: "the command exceeded its deadline" };
  if (result.cancelled) return { code: "internal", message: "the command was cancelled" };
  return null;
}
async function objectKind(options, cwd, spec, signal) {
  const result = await options.runner.run(["cat-file", "-t", "--end-of-options", spec], { cwd, signal });
  const failure2 = transportFailure(result);
  if (failure2 !== null) return { failure: failure2 };
  if (result.exitCode !== 0) return { kind: "other" };
  const type = result.stdout.trim();
  if (type === "blob") return { kind: "blob" };
  if (type === "commit") return { kind: "commit" };
  return { kind: "other" };
}
async function resolveRevision(options, cwd, spec, signal) {
  const result = await options.runner.run(["rev-parse", "--verify", "--end-of-options", spec], { cwd, signal });
  const failure2 = transportFailure(result);
  if (failure2 !== null) return { failure: failure2 };
  const revision = result.stdout.trim();
  if (result.exitCode !== 0 || revision === "") {
    return { failure: { code: "git-failed", message: result.stderr.trim() === "" ? "could not resolve the object id" : result.stderr.trim() } };
  }
  return { revision };
}
function splitLines2(text) {
  if (text === "") return [];
  const lines = text.split("\n");
  if (lines.at(-1) === "") lines.pop();
  return lines;
}
function pageOf(path, revision, source, bytes, binary, lines, offset, limit) {
  const total = lines.length;
  const start = offset > total ? total : offset - 1;
  const pageLines = lines.slice(start, start + limit);
  return {
    path,
    revision,
    source,
    offset,
    lines: pageLines.length,
    text: pageLines.join("\n"),
    eof: start + pageLines.length >= total,
    bytes,
    binary,
    kind: binary ? "binary" : "text"
  };
}
async function collectShow(options, request, signal) {
  const hashInput = typeof request.hash === "string" ? request.hash.trim() : "";
  if (!SAFE_HASH2.test(hashInput)) return fail("invalid-request", "hash must be a hexadecimal object id");
  const normalized = normalizeRepoPath(request.path);
  if (!normalized.ok) return fail("invalid-request", normalized.message);
  const hash = hashInput.toLowerCase();
  const path = normalized.path;
  const cwd = request.cwd ?? options.cwd;
  const offset = clampInt2(request.offset, 1, 1, Number.MAX_SAFE_INTEGER);
  const limit = clampInt2(request.limit, DEFAULT_LIMIT, 1, MAX_LIMIT2);
  let source = "commit";
  let spec = `${hash}:${path}`;
  let probe = await objectKind(options, cwd, spec, signal);
  if ("failure" in probe) return { ok: false, error: probe.failure };
  if (probe.kind === "other") {
    source = "first-parent";
    spec = `${hash}^1:${path}`;
    probe = await objectKind(options, cwd, spec, signal);
    if ("failure" in probe) return { ok: false, error: probe.failure };
    if (probe.kind === "other") {
      return fail("not-found", `the path does not exist in ${hash} or its first parent`);
    }
  }
  if (probe.kind === "commit") {
    const resolved = await resolveRevision(options, cwd, spec, signal);
    if ("failure" in resolved) return { ok: false, error: resolved.failure };
    return {
      ok: true,
      page: {
        path,
        revision: resolved.revision,
        source,
        offset: 1,
        lines: 0,
        text: "",
        eof: true,
        bytes: 0,
        binary: false,
        kind: "submodule"
      }
    };
  }
  const [sizeResult, revisionResult] = await Promise.all([
    options.runner.run(["cat-file", "-s", "--end-of-options", spec], { cwd, signal }),
    resolveRevision(options, cwd, spec, signal)
  ]);
  const sizeFailure = transportFailure(sizeResult);
  if (sizeFailure !== null) return { ok: false, error: sizeFailure };
  if ("failure" in revisionResult) return { ok: false, error: revisionResult.failure };
  const bytes = Number.parseInt(sizeResult.stdout.trim(), 10);
  if (sizeResult.exitCode !== 0 || !Number.isFinite(bytes) || bytes < 0) {
    return fail("git-failed", "git did not report the blob size");
  }
  if (bytes > options.maxBytes) {
    return fail("too-large", `the blob is ${String(bytes)} bytes, above the ${String(options.maxBytes)}-byte preview budget`);
  }
  const contentResult = await options.runner.run(["cat-file", "-p", "--end-of-options", spec], { cwd, signal });
  const contentFailure = transportFailure(contentResult);
  if (contentFailure !== null) return { ok: false, error: contentFailure };
  if (contentResult.exitCode !== 0) {
    return fail("git-failed", contentResult.stderr.trim() === "" ? "git could not read the blob" : contentResult.stderr.trim());
  }
  const text = contentResult.stdout;
  if (contentResult.stdoutLossy || text.includes("\0")) {
    return {
      ok: true,
      page: {
        path,
        revision: revisionResult.revision,
        source,
        offset: 1,
        lines: 0,
        text: "",
        eof: true,
        bytes,
        binary: true,
        kind: "binary"
      }
    };
  }
  return {
    ok: true,
    page: pageOf(path, revisionResult.revision, source, bytes, false, splitLines2(text), offset, limit)
  };
}

// src/host/snapshot.ts
var MAX_SNAPSHOT_COMMITS = 5e3;
var REF_FORMAT2 = "--format=%(refname)%00%(objectname)%00%(HEAD)%00%(*objectname)";
var LOG_FORMAT3 = "--pretty=format:%H|%P|%an|%at|%s";
function emptySnapshot(root) {
  return {
    root,
    isRepository: false,
    head: null,
    branches: [],
    changes: [],
    commits: [],
    lanes: [],
    counts: { commits: 0, branches: 0, changes: 0 },
    status: "",
    stats: [],
    remotes: []
  };
}
function mergeStats(staged, worktree) {
  const merged = /* @__PURE__ */ new Map();
  for (const stat of [...staged, ...worktree]) {
    const previous = merged.get(stat.path);
    if (previous === void 0) {
      merged.set(stat.path, { additions: stat.additions, deletions: stat.deletions });
      continue;
    }
    merged.set(stat.path, {
      additions: previous.additions === null || stat.additions === null ? null : previous.additions + stat.additions,
      deletions: previous.deletions === null || stat.deletions === null ? null : previous.deletions + stat.deletions
    });
  }
  return [...merged.entries()].map(([path, counts]) => ({ path, ...counts })).sort((left, right) => left.path.localeCompare(right.path));
}
function toHead(branch) {
  return {
    hash: branch.hash,
    branch: branch.branch,
    detached: branch.detached,
    ...branch.upstream === void 0 ? {} : { upstream: branch.upstream },
    ...branch.ahead === void 0 ? {} : { ahead: branch.ahead },
    ...branch.behind === void 0 ? {} : { behind: branch.behind }
  };
}
async function reattachNestedTags(options, entries, commitHashes, signal) {
  return Promise.all(
    entries.map(async (entry) => {
      if (entry.kind !== "tag" || commitHashes.has(entry.hash)) return entry;
      const peeled = await options.runner.run(["rev-parse", "--verify", `${entry.hash}^{commit}`], {
        cwd: options.cwd,
        signal
      });
      if (peeled.timedOut || peeled.cancelled || peeled.exitCode !== 0) return entry;
      const hash = peeled.stdout.trim();
      if (!/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu.test(hash)) return entry;
      return { ...entry, hash: hash.toLowerCase() };
    })
  );
}
function groupRefs(entries) {
  const grouped = /* @__PURE__ */ new Map();
  for (const entry of entries) {
    const ref = { kind: entry.kind, name: entry.name, head: entry.head };
    const list = grouped.get(entry.hash);
    if (list === void 0) grouped.set(entry.hash, [ref]);
    else list.push(ref);
  }
  return grouped;
}
function clampCommits(requested, fallback) {
  const value = requested === void 0 || !Number.isFinite(requested) ? fallback : Math.trunc(requested);
  return Math.min(MAX_SNAPSHOT_COMMITS, Math.max(1, value));
}
async function collectSnapshot(options, request = {}, signal) {
  const cwd = request.cwd ?? options.cwd;
  const probe = await options.runner.run(["rev-parse", "--show-toplevel"], { cwd, signal });
  const probeFailure = runFailure(probe);
  if (probeFailure !== null) {
    if (probeFailure.code === "git-failed") {
      return { ok: true, snapshot: emptySnapshot(cwd) };
    }
    return { ok: false, error: probeFailure };
  }
  const root = probe.stdout.trim();
  if (root === "") return { ok: true, snapshot: emptySnapshot(cwd) };
  const headProbe = await options.runner.run(["rev-parse", "--quiet", "--verify", "HEAD"], { cwd: root, signal });
  const headFailure = runFailure(headProbe);
  if (headFailure !== null && headFailure.code !== "git-failed") return { ok: false, error: headFailure };
  const unborn = headFailure !== null;
  const maxCommits = clampCommits(request.maxCommits, options.maxCommits);
  const commands = [
    options.runner.run(["status", "--porcelain=v2", "-z", "--branch"], { cwd: root, signal }),
    options.runner.run(["for-each-ref", REF_FORMAT2, "refs/heads", "refs/remotes", "refs/tags"], { cwd: root, signal }),
    options.runner.run(["diff", "--numstat", "-z"], { cwd: root, signal }),
    options.runner.run(["diff", "--cached", "--numstat", "-z"], { cwd: root, signal }),
    // The remote list rides the same first-paint read: a client that wants to
    // build a link to the code needs it, and a second round trip would make the
    // link appear a beat after the panel.
    options.runner.run(["remote", "-v"], { cwd: root, signal })
  ];
  const historyCommands = unborn ? null : [
    options.runner.run(["log", "--no-show-signature", "--all", "--topo-order", "--parents", LOG_FORMAT3, `--max-count=${maxCommits}`], {
      cwd: root,
      signal
    }),
    options.runner.run(["rev-list", "--count", "--all"], { cwd: root, signal })
  ];
  const [status, refs, worktreeStats, stagedStats, remotes] = await Promise.all(commands);
  const history = historyCommands === null ? null : await Promise.all(historyCommands);
  const log = history?.[0];
  const count = history?.[1];
  for (const result of [status, refs, worktreeStats, stagedStats, remotes, ...history ?? []]) {
    const failure2 = runFailure(result);
    if (failure2 !== null) return { ok: false, error: failure2 };
    if (result.stdoutLossy) return fail("git-failed", "command output exceeded the collection budget");
  }
  const branch = parseStatusBranch(status.stdout);
  const changes = parseStatusZ(status.stdout);
  const commits = log === void 0 ? [] : parseLog(log.stdout);
  const branches = await reattachNestedTags(
    { runner: options.runner, cwd: root },
    parseRefListing(refs.stdout),
    new Set(commits.map((commit) => commit.hash)),
    signal
  );
  const refsByHash = groupRefs(branches);
  const nodes = commits.map((commit) => ({
    ...commit,
    refs: refsByHash.get(commit.hash) ?? []
  }));
  const lanes = assignLanes(commits);
  const total = count === void 0 ? 0 : Number.parseInt(count.stdout.trim(), 10);
  return {
    ok: true,
    snapshot: {
      root,
      isRepository: true,
      head: toHead(branch),
      branches,
      changes,
      commits: nodes,
      lanes,
      counts: {
        commits: Number.isFinite(total) ? total : commits.length,
        branches: branches.length,
        changes: changes.length
      },
      status: status.stdout,
      stats: mergeStats(parseNumStatZ(stagedStats.stdout), parseNumStatZ(worktreeStats.stdout)),
      remotes: parseRemotes(remotes.stdout)
    }
  };
}

// src/index.ts
var name = PACKAGE_NAME;
var inject = ["subprocess", "sessions", "sessionPersistence"];
var DEFAULT_CONFIG = {
  timeoutMs: 2e4,
  maxBytes: 4 * 1024 * 1024,
  maxCommits: 400
};
function clampInt3(value, fallback, min, max) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(value)));
}
function normalizeConfig(config) {
  return {
    timeoutMs: clampInt3(config?.timeoutMs, DEFAULT_CONFIG.timeoutMs, 1e3, 12e4),
    maxBytes: clampInt3(config?.maxBytes, DEFAULT_CONFIG.maxBytes, 64 * 1024, 64 * 1024 * 1024),
    maxCommits: clampInt3(config?.maxCommits, DEFAULT_CONFIG.maxCommits, 1, 5e3)
  };
}
function messageOf(error) {
  return error instanceof Error ? error.message : String(error);
}
function requestSessionId(request) {
  const value = request?.sessionId;
  return typeof value === "string" && value !== "" ? value : null;
}
var _compareDiff_dec, _compare_dec, _refs_dec, _switchBranch_dec, _branches_dec, _run_dec, _show_dec, _commit_dec, _query_dec, _snapshot_dec, _a, _init;
var GitExplorerService = class extends (_a = TypertRemoteService, _snapshot_dec = [Remote("snapshot")], _query_dec = [Remote("query")], _commit_dec = [Remote("commit")], _show_dec = [Remote("show")], _run_dec = [Remote("run")], _branches_dec = [Remote("branches")], _switchBranch_dec = [Remote("switchBranch")], _refs_dec = [Remote("refs")], _compare_dec = [Remote("compare")], _compareDiff_dec = [Remote("compareDiff")], _a) {
  constructor(ctx, config) {
    super(ctx, GIT_SERVICE);
    __runInitializers(_init, 5, this);
    __publicField(this, "subprocess");
    __publicField(this, "sessions");
    __publicField(this, "sessionPersistence");
    __publicField(this, "config");
    this.config = normalizeConfig(config);
    const reader = ctx;
    const read = (name2) => {
      const value = reader.get?.call(ctx, name2);
      return value === null ? void 0 : value;
    };
    const subprocess = read("subprocess");
    const observed = {
      subprocess: subprocess !== void 0,
      sessions: read("sessions") !== void 0,
      sessionPersistence: read("sessionPersistence") !== void 0
    };
    console.info(`[dsh-git-explorer] activating; services=${JSON.stringify(observed)}`);
    if (subprocess === void 0) {
      throw new Error("dsh-git-explorer: subprocess service is unavailable");
    }
    this.subprocess = subprocess;
    this.sessions = read("sessions");
    this.sessionPersistence = read("sessionPersistence");
  }
  /**
   * Resolve the repository base directory for one call.
   *
   * Order: explicit absolute override, the live session header, the persisted
   * session header, then the process cwd. Every step tolerates absence, so a
   * closed session still renders a panel rooted at the deployment directory
   * instead of failing the request.
   */
  async baseDirectory(sessionId, override) {
    if (override !== void 0 && isAbsolute2(override)) return override;
    const live = this.sessions?.get(sessionId)?.header?.cwd;
    if (typeof live === "string" && live !== "") return live;
    try {
      const persisted = (await this.sessionPersistence?.stat(sessionId))?.header?.cwd;
      if (typeof persisted === "string" && persisted !== "") return persisted;
    } catch {
    }
    return process.cwd();
  }
  runnerFor(cwd) {
    return createGitRunner({
      subprocess: this.subprocess,
      cwd,
      timeoutMs: this.config.timeoutMs,
      maxBytes: this.config.maxBytes
    });
  }
  async snapshot(request, signal) {
    const cwd = await this.baseDirectory(request.sessionId, request.cwd);
    try {
      return await collectSnapshot({ runner: this.runnerFor(cwd), cwd, maxCommits: this.config.maxCommits }, request, signal);
    } catch (error) {
      return fail("internal", messageOf(error));
    }
  }
  async query(request, signal) {
    const cwd = await this.baseDirectory(request.sessionId, request.cwd);
    try {
      return await collectQuery({ runner: this.runnerFor(cwd), cwd, defaultLimit: this.config.maxCommits }, request, signal);
    } catch (error) {
      return fail("internal", messageOf(error));
    }
  }
  async commit(request, signal) {
    const cwd = await this.baseDirectory(request.sessionId, request.cwd);
    try {
      return await collectCommit({ runner: this.runnerFor(cwd), cwd }, request, signal);
    } catch (error) {
      return fail("internal", messageOf(error));
    }
  }
  async show(request, signal) {
    const cwd = await this.baseDirectory(request.sessionId, request.cwd);
    try {
      return await collectShow(
        { runner: this.runnerFor(cwd), cwd, maxBytes: this.config.maxBytes },
        request,
        signal
      );
    } catch (error) {
      return fail("internal", messageOf(error));
    }
  }
  async run(request, signal) {
    const sessionId = requestSessionId(request);
    if (sessionId === null) {
      return { ok: false, error: { code: "invalid-request", message: "sessionId must be a non-empty string" }, repository: "unchanged" };
    }
    const cwd = await this.baseDirectory(sessionId);
    try {
      return await runGitAction({ runner: this.runnerFor(cwd), cwd }, request, signal);
    } catch (error) {
      return { ok: false, error: { code: "internal", message: messageOf(error) }, repository: "unknown" };
    }
  }
  async branches(request, signal) {
    const cwd = await this.baseDirectory(request.sessionId, request.cwd);
    try {
      return await collectBranches({ runner: this.runnerFor(cwd), cwd }, request, signal);
    } catch (error) {
      return fail("internal", messageOf(error));
    }
  }
  async switchBranch(request, signal) {
    const cwd = await this.baseDirectory(request.sessionId, request.cwd);
    try {
      return await switchBranch({ runner: this.runnerFor(cwd), cwd }, request, signal);
    } catch (error) {
      return fail("internal", messageOf(error));
    }
  }
  async refs(request, signal) {
    const cwd = await this.baseDirectory(request.sessionId, request.cwd);
    try {
      return await readRefs(this.runnerFor(cwd), cwd, signal);
    } catch (error) {
      return fail2("internal", messageOf(error));
    }
  }
  async compare(request, signal) {
    const cwd = await this.baseDirectory(request.sessionId, request.cwd);
    try {
      return await collectCompare(this.runnerFor(cwd), cwd, { base: request.base, head: request.head }, signal);
    } catch (error) {
      return fail2("internal", messageOf(error));
    }
  }
  async compareDiff(request, signal) {
    const cwd = await this.baseDirectory(request.sessionId, request.cwd);
    const path = safeRelativePath(request.path);
    if (path === void 0) return fail2("bad-request", `${request.path} is not a repository-relative path`);
    try {
      return await collectFileDiff(this.runnerFor(cwd), cwd, { base: request.base, head: request.head, path }, signal);
    } catch (error) {
      return fail2("internal", messageOf(error));
    }
  }
};
_init = __decoratorStart(_a);
__decorateElement(_init, 1, "snapshot", _snapshot_dec, GitExplorerService);
__decorateElement(_init, 1, "query", _query_dec, GitExplorerService);
__decorateElement(_init, 1, "commit", _commit_dec, GitExplorerService);
__decorateElement(_init, 1, "show", _show_dec, GitExplorerService);
__decorateElement(_init, 1, "run", _run_dec, GitExplorerService);
__decorateElement(_init, 1, "branches", _branches_dec, GitExplorerService);
__decorateElement(_init, 1, "switchBranch", _switchBranch_dec, GitExplorerService);
__decorateElement(_init, 1, "refs", _refs_dec, GitExplorerService);
__decorateElement(_init, 1, "compare", _compare_dec, GitExplorerService);
__decorateElement(_init, 1, "compareDiff", _compareDiff_dec, GitExplorerService);
__decoratorMetadata(_init, GitExplorerService);
__publicField(GitExplorerService, "inject", inject);
__publicField(GitExplorerService, "Config", Schema.object({
  timeoutMs: Schema.number().default(DEFAULT_CONFIG.timeoutMs).description("\u5355\u6761 git \u547D\u4EE4\u7684\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09"),
  maxBytes: Schema.number().default(DEFAULT_CONFIG.maxBytes).description("\u5355\u6761 git \u547D\u4EE4\u7684\u8F93\u51FA\u4E0A\u9650\uFF08\u5B57\u8282\uFF09"),
  maxCommits: Schema.number().default(DEFAULT_CONFIG.maxCommits).description("\u5FEB\u7167\u4E0E\u67E5\u8BE2\u9ED8\u8BA4\u7684\u63D0\u4EA4\u6761\u6570\u4E0A\u9650")
}));
var __test = {
  parseLog,
  parseRefs,
  parseStatusZ,
  assignLanes,
  parseBranchRefs,
  parseWorktreeList
};
var index_default = GitExplorerService;
export {
  DEFAULT_CONFIG,
  GIT_SERVICE,
  GitExplorerService,
  PACKAGE_NAME,
  __test,
  index_default as default,
  inject,
  name,
  normalizeConfig
};
