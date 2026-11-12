import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import type { PmName } from "../shared.ts";

/**
 * One workspace package's runnable scripts, as enumerated from disk.
 *
 * `pkgPath` is the workspace-root-relative posix path ("." for the root): the
 * header UI renders it verbatim and the host later resolves it back to a
 * directory, so one value serves both halves without a second mapping. The
 * shape mirrors `ScriptsResponse["packages"]` in shared.ts on purpose: the
 * route slice can forward these objects without re-mapping fields.
 */
export interface EnumeratedPackage {
  pkgPath: string;
  pm: PmName;
  scripts: Array<{ script: string; command: string }>;
}

/**
 * Enumerate the npm scripts of every package in the workspace rooted at `root`.
 *
 * Answers "what can I run here" for a workspace. Boundary decisions:
 * - A missing or unparseable root package.json yields `[]`, not an error: a
 *   directory that is not a repo is a normal state for the header action
 *   (any folder can be opened as a workspace), and throwing would force the
 *   route slice to distinguish "not a repo" from real I/O failures for no
 *   user-visible gain.
 * - pnpm-workspace.yaml is parsed with a deliberately minimal hand-rolled
 *   reader (top-level `packages:` list only, `!` items are exclusions): the
 *   host half ships with zero runtime dependencies, and the full YAML grammar
 *   buys nothing here because the file's only consumer-relevant key is that
 *   list. Quoted items are unquoted because real pnpm workspace files quote
 *   their globs.
 * - Glob expansion (`*`, `?`, segment-level `**`) is hand-rolled for the same
 *   zero-dependency reason; `**` matches zero or more levels so `app/**`
 *   includes `app` itself. Only real directories are descended into, so a
 *   symlinked member is matched when named directly but not walked through:
 *   the alternative (following symlinks) risks cycles for no realistic
 *   workspace layout.
 * - Members without a package.json or without a `scripts` object are skipped
 *   silently: half-initialised member directories are common while someone
 *   scaffolds a monorepo, and a package with nothing runnable must not render
 *   as a row.
 * - Members are deduplicated (overlapping globs), sorted lexicographically and
 *   appended after the root package, so two runs over unchanged files produce
 *   byte-identical output the client can diff cheaply between polls.
 */
export async function enumerateScripts(root: string): Promise<EnumeratedPackage[]> {
  const rootPkg = await readPackageJson(path.join(root, "package.json"));
  if (rootPkg === null) return [];

  const packages: EnumeratedPackage[] = [];
  const rootScripts = extractScripts(rootPkg);
  if (rootScripts !== null) {
    packages.push({ pkgPath: ".", pm: await detectPm(root), scripts: rootScripts });
  }

  const { include, exclude } = await readWorkspaceGlobs(path.join(root, "pnpm-workspace.yaml"));
  const excluded = new Set<string>();
  for (const pattern of exclude) {
    for (const dir of await expandGlob(root, pattern)) excluded.add(dir);
  }
  const memberDirs = new Set<string>();
  for (const pattern of include) {
    for (const dir of await expandGlob(root, pattern)) memberDirs.add(dir);
  }
  // The empty relative path is the root itself, already covered above; an
  // overlapping glob (e.g. `packages` plus `packages/*`) must not list it twice.
  const sorted = [...memberDirs].filter((dir) => dir !== "" && !excluded.has(dir)).sort();
  for (const dir of sorted) {
    const abs = path.join(root, dir);
    const pkg = await readPackageJson(path.join(abs, "package.json"));
    if (pkg === null) continue;
    const scripts = extractScripts(pkg);
    if (scripts === null) continue;
    packages.push({ pkgPath: dir, pm: await detectPm(abs), scripts });
  }
  return packages;
}

/**
 * Detect which package manager a directory's package uses.
 *
 * The probe order pnpm → npm → yarn is a precedence, not a preference poll:
 * a repo mid-migration can carry several lockfiles at once, and the run
 * prefix shown in the UI must match the lockfile the team actually installs
 * with. The pnpm fallback (no lockfile at all) picks the workspace tool this
 * plugin is built around rather than pretending to detect the undetectable.
 */
export async function detectPm(dir: string): Promise<PmName> {
  if (await fileExists(path.join(dir, "pnpm-lock.yaml"))) return "pnpm";
  if (await fileExists(path.join(dir, "package-lock.json"))) return "npm";
  if (await fileExists(path.join(dir, "yarn.lock"))) return "yarn";
  return "pnpm";
}

/**
 * Read a package.json, returning null when it is missing or unparseable.
 * Callers treat null as "nothing to list here" rather than as a failure, so
 * a half-written member never aborts the whole enumeration.
 */
async function readPackageJson(file: string): Promise<unknown> {
  try {
    return JSON.parse(await readFile(file, "utf8")) as unknown;
  } catch {
    return null;
  }
}

/**
 * Pick the string-valued `scripts` entries out of a parsed package.json,
 * preserving key order (Object.entries keeps insertion order for the
 * non-numeric keys script names are made of). Returns null when there is
 * nothing runnable so callers omit the package instead of emitting an empty
 * row the UI would have to special-case. Non-string values are skipped, not
 * fatal: a dirty package.json should degrade to fewer rows, not to an error.
 */
function extractScripts(pkg: unknown): Array<{ script: string; command: string }> | null {
  if (typeof pkg !== "object" || pkg === null) return null;
  const scripts = (pkg as Record<string, unknown>).scripts;
  if (typeof scripts !== "object" || scripts === null || Array.isArray(scripts)) return null;
  const entries: Array<{ script: string; command: string }> = [];
  for (const [script, command] of Object.entries(scripts)) {
    if (typeof command !== "string") continue;
    entries.push({ script, command });
  }
  return entries.length > 0 ? entries : null;
}

interface WorkspaceGlobs {
  include: string[];
  exclude: string[];
}

/**
 * Extract the `packages:` glob list from pnpm-workspace.yaml with a minimal
 * line scanner. Only a column-0 `packages:` key opens the list; items are the
 * following `- ` lines; the list ends at the first non-comment line that is
 * not an item. Everything else in the file (catalog, hooks, overrides) is
 * ignored on purpose: this reader exists to avoid a YAML dependency, so it
 * implements exactly the subset the workspace protocol needs and nothing more.
 */
async function readWorkspaceGlobs(file: string): Promise<WorkspaceGlobs> {
  let text: string;
  try {
    text = await readFile(file, "utf8");
  } catch {
    return { include: [], exclude: [] };
  }
  const include: string[] = [];
  const exclude: string[] = [];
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

/**
 * Drop one pair of matching surrounding quotes: pnpm's own docs and most
 * real workspace files write `- 'packages/*'`, and the glob engine wants the
 * bare pattern.
 */
function stripQuotes(value: string): string {
  const first = value[0];
  const last = value[value.length - 1];
  if (value.length >= 2 && ((first === "'" && last === "'") || (first === '"' && last === '"'))) {
    return value.slice(1, -1);
  }
  return value;
}

/**
 * Expand one workspace glob into sorted candidate directories, as
 * root-relative posix paths. Supports `*` (any run within a segment), `?`
 * (one character) and a full `**` segment (zero or more directory levels).
 * Only real directories are descended into; symlinked directories are not
 * followed, trading the rare symlinked member layout for immunity to cycles.
 */
async function expandGlob(root: string, pattern: string): Promise<string[]> {
  const segments = pattern.split("/").filter((segment) => segment !== "");
  let candidates: string[] = [""];
  for (const [index, segment] of segments.entries()) {
    if (segment === "**") {
      const next = new Set(candidates);
      for (const candidate of candidates) {
        for (const dir of await listDescendantDirs(root, candidate)) next.add(dir);
      }
      candidates = [...next];
      continue;
    }
    const re = segmentToRegExp(segment);
    const isLast = index === segments.length - 1;
    const next = new Set<string>();
    for (const candidate of candidates) {
      const names = isLast
        ? await listEntryNames(root, candidate)
        : await listSubdirNames(root, candidate);
      for (const name of names) {
        if (re.test(name)) next.add(candidate === "" ? name : `${candidate}/${name}`);
      }
    }
    candidates = [...next];
  }
  return candidates;
}

function segmentToRegExp(segment: string): RegExp {
  let source = "";
  for (const ch of segment) {
    if (ch === "*") source += "[^/]*";
    else if (ch === "?") source += "[^/]";
    else source += ch.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
  }
  return new RegExp(`^${source}$`);
}

/** Every directory nested under `rel` at any depth, as relative posix paths. */
async function listDescendantDirs(root: string, rel: string): Promise<string[]> {
  const out: string[] = [];
  const queue: string[] = [rel];
  for (const current of queue) {
    for (const name of await listSubdirNames(root, current)) {
      const child = current === "" ? name : `${current}/${name}`;
      out.push(child);
      queue.push(child);
    }
  }
  return out;
}

/** Entry names of any kind in `rel`; unreadable directories read as empty. */
async function listEntryNames(root: string, rel: string): Promise<string[]> {
  try {
    return await readdir(path.join(root, rel));
  } catch {
    return [];
  }
}

/** Real (non-symlink) subdirectory names of `rel`; unreadable reads as empty. */
async function listSubdirNames(root: string, rel: string): Promise<string[]> {
  try {
    const entries = await readdir(path.join(root, rel), { withFileTypes: true });
    return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  } catch {
    return [];
  }
}

async function fileExists(file: string): Promise<boolean> {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}
