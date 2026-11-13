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
  var fn, it, done, ctx, access, k = flags & 7, s = !!(flags & 8), p = !!(flags & 16);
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
      ctx.static = s, ctx.private = p, access = ctx.access = { has: p ? (x) => __privateIn(target, x) : (x) => name2 in x };
      if (k ^ 3) access.get = p ? (x) => (k ^ 1 ? __privateGet : __privateMethod)(x, target, k ^ 4 ? extra : desc.get) : (x) => x[name2];
      if (k > 2) access.set = p ? (x, y) => __privateSet(x, target, y, k ^ 4 ? extra : desc.set) : (x, y) => x[name2] = y;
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

// src/host/service.ts
import { Remote, TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";
import { homedir as homedir2 } from "node:os";

// src/shared.ts
var FAV_STORAGE_SERVICE = "favStorage";
var FavoritesFormatError = class extends Error {
  name = "FavoritesFormatError";
};
var FavoriteInputError = class extends Error {
  name = "FavoriteInputError";
};
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function hasOwn(node, key) {
  return Object.prototype.hasOwnProperty.call(node, key);
}
function validateNode(value, path) {
  if (!isRecord(value)) {
    throw new FavoritesFormatError(`dsh-fav-explorer: \u6536\u85CF\u914D\u7F6E ${path} \u5FC5\u987B\u662F\u7EC4\u6216\u6536\u85CF\u9879\u5BF9\u8C61`);
  }
  if (typeof value.label !== "string" || value.label.trim() === "") {
    throw new FavoritesFormatError(`dsh-fav-explorer: \u6536\u85CF\u914D\u7F6E ${path} \u7F3A\u5C11\u975E\u7A7A label`);
  }
  if (hasOwn(value, "children")) {
    if (!Array.isArray(value.children)) {
      throw new FavoritesFormatError(`dsh-fav-explorer: \u6536\u85CF\u914D\u7F6E ${path}.children \u5FC5\u987B\u662F\u6570\u7EC4`);
    }
    value.children.forEach((child, index) => validateNode(child, `${path}.children[${String(index)}]`));
    return;
  }
  if (typeof value.resourcePath !== "string" || value.resourcePath.trim() === "") {
    throw new FavoritesFormatError(`dsh-fav-explorer: \u6536\u85CF\u914D\u7F6E ${path} \u7F3A\u5C11\u975E\u7A7A resourcePath`);
  }
}
function parseFavoritesDocument(value) {
  if (!Array.isArray(value)) {
    throw new FavoritesFormatError("dsh-fav-explorer: \u6536\u85CF\u914D\u7F6E\u6839\u8282\u70B9\u5FC5\u987B\u662F\u6570\u7EC4");
  }
  value.forEach((node, index) => validateNode(node, `$[${String(index)}]`));
  return value;
}
function isFavoritesGroup(node) {
  return hasOwn(node, "children");
}
function flattenFavorites(document) {
  const rows = [];
  const visit = (nodes, groups, parents) => {
    nodes.forEach((node, index) => {
      const indexes = [...parents, index];
      if (isFavoritesGroup(node)) {
        visit(node.children, [...groups, node.label], indexes);
        return;
      }
      rows.push({
        key: indexes.join("/"),
        indexes,
        index: rows.length,
        label: node.label,
        resourcePath: node.resourcePath,
        groups,
        node
      });
    });
  };
  visit(document, [], []);
  return rows;
}
function appendFavorite(document, input) {
  const segments = input.group.split("/").map((segment) => segment.trim());
  if (segments.some((segment) => segment === "")) {
    throw new FavoriteInputError("dsh-fav-explorer: \u7EC4\u8DEF\u5F84\u4E0D\u80FD\u4E3A\u7A7A\uFF0C\u4E14 / \u4E24\u4FA7\u5FC5\u987B\u90FD\u6709\u7EC4\u540D");
  }
  if (input.label.trim() === "") throw new FavoriteInputError("dsh-fav-explorer: \u6536\u85CF\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A");
  if (input.resourcePath.trim() === "") throw new FavoriteInputError("dsh-fav-explorer: \u8D44\u6E90\u8DEF\u5F84\u4E0D\u80FD\u4E3A\u7A7A");
  const item = { label: input.label, resourcePath: input.resourcePath };
  let located = item;
  let added = true;
  const insert = (nodes, depth) => {
    if (depth === segments.length) {
      const existing = nodes.find(
        (node) => !isFavoritesGroup(node) && node.label === input.label && node.resourcePath === input.resourcePath
      );
      if (existing !== void 0 && !isFavoritesGroup(existing)) {
        located = existing;
        added = false;
        return nodes;
      }
      return [...nodes, item];
    }
    const label = segments[depth];
    const groupIndex = nodes.findIndex((node) => isFavoritesGroup(node) && node.label === label);
    if (groupIndex < 0) {
      if (nodes.some((node) => !isFavoritesGroup(node) && node.label === label)) {
        throw new FavoriteInputError(`dsh-fav-explorer: \u7EC4\u8DEF\u5F84 ${segments.slice(0, depth + 1).join("/")} \u5DF2\u88AB\u540C\u540D\u6536\u85CF\u9879\u5360\u7528`);
      }
      return [...nodes, { label: label ?? "", children: insert([], depth + 1) }];
    }
    const group = nodes[groupIndex];
    if (group === void 0 || !isFavoritesGroup(group)) throw new FavoriteInputError("dsh-fav-explorer: \u76EE\u6807\u7EC4\u4E0D\u53EF\u8BFB");
    const children = insert(group.children, depth + 1);
    if (!added) return nodes;
    return nodes.map((node, index) => index === groupIndex ? { ...node, children } : node);
  };
  return { document: insert(document, 0), item: located, added };
}

// src/paths.ts
var WINDOWS_ABSOLUTE = /^[A-Za-z]:[\\/]/;
var UNC_ABSOLUTE = /^(?:\\\\|\/\/)/;
function isAbsoluteFavoritePath(target) {
  return target.startsWith("/") || WINDOWS_ABSOLUTE.test(target) || UNC_ABSOLUTE.test(target);
}
function isTildeFavoritePath(target) {
  return target === "~" || target.startsWith("~/") || target.startsWith("~\\");
}
function separatorOf(target) {
  return target.includes("\\") && !target.includes("/") ? "\\" : "/";
}
function splitAbsolute(target) {
  const drive = /^([A-Za-z]:)([\\/])([\s\S]*)$/.exec(target);
  if (drive !== null) {
    const prefix = drive[1];
    const separator = drive[2] === "\\" ? "\\" : "/";
    if (prefix === void 0 || separator === void 0) return void 0;
    return { prefix: `${prefix}${separator}`, rest: drive[3] ?? "", separator };
  }
  if (UNC_ABSOLUTE.test(target)) {
    const match = /^(\\\\|\/\/)([^\\/]+)[\\/]+([^\\/]+)(?:[\\/]([\s\S]*))?$/.exec(target);
    if (match === null) return { prefix: target.slice(0, 2), rest: target.slice(2), separator: separatorOf(target) };
    const root = match[1];
    const server = match[2];
    const share = match[3];
    if (root === void 0 || server === void 0 || share === void 0) return void 0;
    const separator = separatorOf(target);
    return { prefix: `${root}${server}${separator}${share}`, rest: match[4] ?? "", separator };
  }
  if (target.startsWith("/")) return { prefix: "/", rest: target.replace(/^\/+/, ""), separator: "/" };
  return void 0;
}
function normalizeSegments(rest) {
  const segments = [];
  for (const segment of rest.split(/[\\/]/)) {
    if (segment === "" || segment === ".") continue;
    if (segment === "..") {
      segments.pop();
      continue;
    }
    segments.push(segment);
  }
  return segments;
}
function normalizeFavoriteAbsolutePath(target) {
  const parts = splitAbsolute(target);
  if (parts === void 0) throw new FavoriteInputError(`dsh-fav-explorer: \u6536\u85CF\u8DEF\u5F84\u4E0D\u662F\u7EDD\u5BF9\u8DEF\u5F84: ${target}`);
  const segments = normalizeSegments(parts.rest);
  const root = parts.prefix.endsWith(parts.separator) ? parts.prefix : `${parts.prefix}${parts.separator}`;
  const body = segments.join(parts.separator);
  const trailing = /[\\/]$/.test(target) && body !== "" ? parts.separator : "";
  return `${root}${body}${trailing}`;
}
function joinLiteral(base, target) {
  const separator = separatorOf(base);
  return `${base.replace(/[\\/]+$/, "")}${separator}${target}`;
}
function resolveFavoritePath(request, home) {
  const raw = request.resourcePath;
  if (raw.trim() === "") throw new FavoriteInputError("dsh-fav-explorer: \u6536\u85CF\u8D44\u6E90\u8DEF\u5F84\u4E0D\u80FD\u4E3A\u7A7A");
  if (isTildeFavoritePath(raw)) {
    if (home === "") throw new FavoriteInputError("dsh-fav-explorer: \u5BBF\u4E3B\u7528\u6237\u76EE\u5F55\u4E0D\u53EF\u7528\uFF0C\u65E0\u6CD5\u89E3\u6790 ~ \u6536\u85CF\u8DEF\u5F84");
    return normalizeFavoriteAbsolutePath(raw === "~" ? home : joinLiteral(home, raw.slice(2)));
  }
  if (isAbsoluteFavoritePath(raw)) return normalizeFavoriteAbsolutePath(raw);
  if (request.cwd === "" || !isAbsoluteFavoritePath(request.cwd)) {
    throw new FavoriteInputError("dsh-fav-explorer: \u5F53\u524D\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u4E0D\u53EF\u7528\uFF0C\u65E0\u6CD5\u89E3\u6790\u76F8\u5BF9\u6536\u85CF\u8DEF\u5F84");
  }
  return normalizeFavoriteAbsolutePath(joinLiteral(request.cwd, raw));
}

// src/host/store.ts
import { mkdir as mkdir2, readFile as readFile2, rename, rm as rm2, writeFile as writeFile2 } from "node:fs/promises";
import { randomUUID as randomUUID2 } from "node:crypto";
import { homedir } from "node:os";
import { basename as basename2, dirname as dirname2, join as join2 } from "node:path";

// src/host/migrate.ts
import { link, lstat, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { basename, dirname, join, posix, win32 } from "node:path";
function errorCode(error) {
  return typeof error === "object" && error !== null && "code" in error ? error.code : void 0;
}
function vscodeInsidersFavoritesPath(home, platform = process.platform, env = process.env) {
  const suffix = ["Code - Insiders", "User", "globalStorage", "fredjeck.fav", "favorites.json"];
  if (platform === "darwin") return posix.join(home, "Library", "Application Support", ...suffix);
  if (platform === "win32") {
    return win32.join(env.APPDATA ?? win32.join(home, "AppData", "Roaming"), ...suffix);
  }
  return posix.join(env.XDG_CONFIG_HOME ?? posix.join(home, ".config"), ...suffix);
}
async function exists(path) {
  try {
    await lstat(path);
    return true;
  } catch (error) {
    if (errorCode(error) === "ENOENT") return false;
    throw error;
  }
}
async function migrateFavorites(options, signal) {
  const { source, target } = options;
  signal?.throwIfAborted();
  if (await exists(target)) return { status: "exists", source, target };
  let body;
  try {
    body = await readFile(source, "utf8");
  } catch (error) {
    if (errorCode(error) === "ENOENT") return void 0;
    throw new Error(`dsh-fav-explorer: \u65E0\u6CD5\u8BFB\u53D6\u8FC1\u79FB\u6E90 ${source}`, { cause: error });
  }
  try {
    const value = JSON.parse(body);
    parseFavoritesDocument(value);
  } catch (error) {
    throw new Error(`dsh-fav-explorer: \u8FC1\u79FB\u6E90 ${source} \u683C\u5F0F\u65E0\u6548: ${error instanceof Error ? error.message : String(error)}`, { cause: error });
  }
  signal?.throwIfAborted();
  const directory = dirname(target);
  const temporary = join(directory, `.${basename(target)}.tmp-${String(process.pid)}-${randomUUID()}`);
  try {
    await mkdir(directory, { recursive: true });
    await writeFile(temporary, body, { encoding: "utf8", mode: 384, flag: "wx" });
    signal?.throwIfAborted();
    try {
      await link(temporary, target);
    } catch (error) {
      if (errorCode(error) === "EEXIST") return { status: "exists", source, target };
      throw error;
    }
    return { status: "migrated", source, target };
  } catch (error) {
    throw new Error(`dsh-fav-explorer: \u65E0\u6CD5\u5199\u5165\u8FC1\u79FB\u76EE\u6807 ${target}`, { cause: error });
  } finally {
    await rm(temporary, { force: true }).catch(() => void 0);
  }
}

// src/host/store.ts
function favoritesConfigPath(options = {}) {
  if (options.path !== void 0) return options.path;
  return join2(options.home ?? homedir(), ".data", "dsh-fav-explorer", "favorites.json");
}
function errorCode2(error) {
  return typeof error === "object" && error !== null && "code" in error ? error.code : void 0;
}
var FavoritesStore = class {
  configPath;
  queue = Promise.resolve();
  ready;
  constructor(options = {}) {
    this.configPath = favoritesConfigPath(options);
    const migrationSource = options.migrationSource ?? vscodeInsidersFavoritesPath(options.home ?? homedir());
    this.ready = this.enqueue(async () => {
      if (migrationSource === false) return;
      await migrateFavorites({ source: migrationSource, target: this.configPath });
    });
    void this.ready.catch(() => void 0);
  }
  prepare() {
    return this.ready;
  }
  async list(signal) {
    return await this.enqueue(async () => await this.read(signal));
  }
  async add(input, signal) {
    return await this.enqueue(async () => {
      signal?.throwIfAborted();
      const result = appendFavorite(await this.read(signal), input);
      if (!result.added) return result;
      signal?.throwIfAborted();
      await this.write(result.document);
      return result;
    });
  }
  enqueue(operation) {
    const result = this.queue.then(operation);
    this.queue = result.then(() => void 0, () => void 0);
    return result;
  }
  async read(signal) {
    signal?.throwIfAborted();
    let source;
    try {
      source = await readFile2(this.configPath, "utf8");
    } catch (error) {
      if (errorCode2(error) === "ENOENT") return [];
      throw new Error(`dsh-fav-explorer: \u65E0\u6CD5\u8BFB\u53D6\u6536\u85CF\u914D\u7F6E ${this.configPath}`, { cause: error });
    }
    try {
      const value = JSON.parse(source);
      return parseFavoritesDocument(value);
    } catch (error) {
      throw new Error(`dsh-fav-explorer: \u6536\u85CF\u914D\u7F6E ${this.configPath} \u683C\u5F0F\u65E0\u6548: ${error instanceof Error ? error.message : String(error)}`, {
        cause: error
      });
    }
  }
  async write(document) {
    const directory = dirname2(this.configPath);
    const temporary = join2(directory, `.${basename2(this.configPath)}.tmp-${String(process.pid)}-${randomUUID2()}`);
    try {
      await mkdir2(directory, { recursive: true });
      await writeFile2(temporary, `${JSON.stringify(document, null, 2)}
`, {
        encoding: "utf8",
        mode: 384,
        flag: "wx"
      });
      await rename(temporary, this.configPath);
    } catch (error) {
      throw new Error(`dsh-fav-explorer: \u65E0\u6CD5\u5199\u5165\u6536\u85CF\u914D\u7F6E ${this.configPath}`, { cause: error });
    } finally {
      await rm2(temporary, { force: true }).catch(() => void 0);
    }
  }
};

// src/host/service.ts
var _resolve_dec, _add_dec, _list_dec, _a, _init;
var FavStorageService = class extends (_a = TypertRemoteService, _list_dec = [Remote], _add_dec = [Remote], _resolve_dec = [Remote], _a) {
  constructor(ctx, options = {}) {
    super(ctx, FAV_STORAGE_SERVICE);
    __runInitializers(_init, 5, this);
    __publicField(this, "store");
    __publicField(this, "home");
    this.store = new FavoritesStore(options);
    this.home = options.home ?? homedir2();
    void this.store.prepare().catch((error) => {
      ctx.logger.warn("\u6536\u85CF\u81EA\u52A8\u5BFC\u5165\u5931\u8D25\uFF1A%s", error);
    });
  }
  async list(request, signal) {
    void request;
    return { configPath: this.store.configPath, document: await this.store.list(signal) };
  }
  async add(request, signal) {
    const result = await this.store.add(request, signal);
    return { configPath: this.store.configPath, ...result };
  }
  async resolve(request, signal) {
    signal?.throwIfAborted();
    return resolveFavoritePath(request, this.home);
  }
};
_init = __decoratorStart(_a);
__decorateElement(_init, 1, "list", _list_dec, FavStorageService);
__decorateElement(_init, 1, "add", _add_dec, FavStorageService);
__decorateElement(_init, 1, "resolve", _resolve_dec, FavStorageService);
__decoratorMetadata(_init, FavStorageService);
__publicField(FavStorageService, "inject", []);

// src/index.ts
var name = "dsh-fav-explorer";
var inject = [];
function apply(ctx, options = {}) {
  new FavStorageService(ctx, options);
}
apply.inject = inject;
var index_default = apply;
export {
  FAV_STORAGE_SERVICE,
  FavStorageService,
  FavoriteInputError,
  FavoritesFormatError,
  FavoritesStore,
  appendFavorite,
  apply,
  index_default as default,
  favoritesConfigPath,
  flattenFavorites,
  inject,
  isFavoritesGroup,
  migrateFavorites,
  name,
  parseFavoritesDocument
};
