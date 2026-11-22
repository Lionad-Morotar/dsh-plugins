/**
 * The workspace's package layout, read from pnpm-workspace.yaml.
 *
 * pnpm is the authority on which directories are members: the yaml's `packages`
 * globs are what it installs against, so reading the same file keeps the board's
 * idea of "the repository's packages" identical to the toolchain's. A hardcoded
 * `packages/*` scan only knows one repository's shape and silently answers
 * nothing on every other layout.
 *
 * The walk never enters symlinks, dot directories or node_modules: a workspace
 * holds reference checkouts and worktree copies behind links, and those are not
 * the repository's suite.
 */
import { access, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

import { parse } from "yaml";

/** One package directory the plan can run, with the config it owns. */
export interface ProjectDirectory {
  /** Absolute package directory. */
  readonly directory: string;
  /** Absolute path of the vitest config inside it, when it has one. */
  readonly configFile?: string;
}

/** Config file names vitest reads from a directory, in the order it checks them. */
const CONFIG_NAMES = ["vitest.config.ts", "vitest.config.mts", "vitest.config.js", "vitest.config.mjs", "vitest.config.cts", "vitest.config.cjs"] as const;

/**
 * The vitest config one directory carries, if any.
 *
 * The first name vitest itself would check wins: a directory with both a `.ts`
 * and a `.js` config is a directory where the two tools could disagree, and this
 * planner follows the runner rather than picking its own favourite.
 * @param directory - absolute directory.
 * @returns the absolute config path, or undefined when there is none.
 */
export async function configOf(directory: string): Promise<string | undefined> {
  for (const name of CONFIG_NAMES) {
    const candidate = join(directory, name);
    try {
      await access(candidate);
      return candidate;
    } catch {
      continue;
    }
  }
  return undefined;
}

/** The scan a workspace without pnpm-workspace.yaml falls back to. */
const FALLBACK_GLOBS = ["packages/*"];

/**
 * The member globs pnpm installs against, from pnpm-workspace.yaml.
 *
 * A missing or unreadable file falls back to `packages/*` rather than failing:
 * a plain single-package checkout has no yaml and its own root config drives
 * runs anyway. Entries that are not strings are ignored; an empty list falls
 * back too, because an empty member list would make the board claim the
 * workspace has no packages at all.
 * @param workspace - the canonical workspace root.
 * @returns the glob strings, negations (`!…`) included.
 */
export async function readPackageGlobs(workspace: string): Promise<string[]> {
  let raw: string;
  try {
    raw = await readFile(join(workspace, "pnpm-workspace.yaml"), "utf8");
  } catch {
    return [...FALLBACK_GLOBS];
  }
  let document: unknown;
  try {
    document = parse(raw);
  } catch {
    return [...FALLBACK_GLOBS];
  }
  const packages = (document as { readonly packages?: unknown } | null)?.packages;
  if (!Array.isArray(packages)) return [...FALLBACK_GLOBS];
  const globs = packages.filter((entry): entry is string => typeof entry === "string" && entry !== "");
  return globs.length > 0 ? globs : [...FALLBACK_GLOBS];
}

/** Escape the regex specials a literal glob segment may carry; `*` is split out first. */
function escapeSegment(segment: string): string {
  return segment.replace(/[.+^${}()|[\]\\]/gu, "\\$&");
}

/** One glob segment against one directory name: `*` spans within the segment only. */
function segmentMatch(pattern: string, name: string): boolean {
  return new RegExp(`^${pattern.split("*").map(escapeSegment).join("[^/]*")}$`, "u").test(name);
}

/** Whether a path is exactly one the pattern names; `**` spans any depth. */
function fullMatch(pattern: readonly string[], parts: readonly string[]): boolean {
  const head = pattern[0];
  if (head === undefined) return parts.length === 0;
  if (head === "**") {
    return fullMatch(pattern.slice(1), parts) || (parts.length > 0 && fullMatch(pattern, parts.slice(1)));
  }
  const first = parts[0];
  if (first === undefined) return false;
  return segmentMatch(head, first) && fullMatch(pattern.slice(1), parts.slice(1));
}

/** Whether a deeper path could still match, so the walk knows to descend. */
function couldExtend(pattern: readonly string[], parts: readonly string[]): boolean {
  const head = pattern[0];
  if (head === undefined) return false;
  if (head === "**") return true;
  const first = parts[0];
  if (first === undefined) return true;
  return segmentMatch(head, first) && couldExtend(pattern.slice(1), parts.slice(1));
}

/**
 * The member directories the globs name, sorted.
 *
 * The walk is pruned by the patterns themselves: a directory no pattern could
 * match deeper is never read, so a literal entry costs one readdir per segment
 * instead of a tour of the whole checkout.
 * @param workspace - the canonical workspace root.
 * @param globs - the yaml's member globs, negations included.
 * @returns absolute directories, sorted.
 */
export async function expandPackageGlobs(workspace: string, globs: readonly string[]): Promise<string[]> {
  const split = (glob: string): string[] => glob.split("/").filter(segment => segment !== "" && segment !== ".");
  const positives = globs.filter(glob => !glob.startsWith("!")).map(split);
  const negatives = globs.filter(glob => glob.startsWith("!")).map(glob => split(glob.slice(1)));
  const found: string[] = [];

  async function visit(directory: string, parts: readonly string[]): Promise<void> {
    if (
      parts.length > 0 &&
      positives.some(pattern => fullMatch(pattern, parts)) &&
      !negatives.some(pattern => fullMatch(pattern, parts))
    ) {
      found.push(directory);
    }
    if (!positives.some(pattern => couldExtend(pattern, parts))) return;
    let entries;
    try {
      entries = await readdir(directory, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      // isDirectory() is false for symlinks: a linked checkout is not a member.
      if (!entry.isDirectory() || entry.name.startsWith(".") || entry.name === "node_modules") continue;
      await visit(join(directory, entry.name), [...parts, entry.name]);
    }
  }

  await visit(workspace, []);
  return found.sort();
}

/**
 * The package directories that declare vitest.
 *
 * A package counts when it ships a vitest config or when its own `test` script
 * names vitest; the second case covers packages that rely on vitest's default
 * config. Directories without a `package.json` are ignored even when a glob
 * names them: a glob's `*` also matches plain folder groups.
 *
 * The config file is returned with the directory because the generated projects
 * config has to name it: a project entry that loads the package's own config is
 * the only way to give the project a name of our choosing, and the name is what
 * the live rows are rebuilt from.
 * @param workspace - the canonical workspace root.
 * @returns absolute package directories, sorted, with the config each one owns.
 */
export async function discoverProjects(workspace: string): Promise<ProjectDirectory[]> {
  const directories = await expandPackageGlobs(workspace, await readPackageGlobs(workspace));
  const projects: ProjectDirectory[] = [];
  for (const directory of directories) {
    try {
      await access(join(directory, "package.json"));
    } catch {
      continue;
    }
    const configFile = await configOf(directory);
    if (configFile !== undefined) {
      projects.push({ directory, configFile });
      continue;
    }
    try {
      const manifest = JSON.parse(await readFile(join(directory, "package.json"), "utf8")) as {
        readonly scripts?: { readonly test?: unknown };
      };
      const script = manifest.scripts?.test;
      if (typeof script === "string" && script.includes("vitest")) projects.push({ directory });
    } catch {
      continue;
    }
  }
  return projects;
}

/**
 * The vitest binary one directory carries, if any.
 *
 * pnpm puts a member's binary in the member, not at the workspace root, so a
 * root-only probe reads "no runner" on every workspace whose root manifest does
 * not declare vitest itself.
 * @param directory - absolute directory.
 * @returns the absolute binary path, or undefined when there is none.
 */
export async function vitestBinaryOf(directory: string): Promise<string | undefined> {
  const binary = join(directory, "node_modules", ".bin", "vitest");
  try {
    await access(binary);
    return binary;
  } catch {
    return undefined;
  }
}

/**
 * The binary a run should spawn: the workspace's own, else a member's.
 *
 * The root binary wins when it exists because it is the workspace's declared
 * runner; otherwise the first member (sorted) that installed vitest lends its
 * binary, and the generated projects config still gives every member its own
 * config and environment.
 * @param workspace - the canonical workspace root.
 * @param projects - already-discovered members, to avoid discovering twice.
 * @returns the absolute binary path, or undefined when nothing installed vitest.
 */
export async function resolveVitestBinary(
  workspace: string,
  projects?: readonly ProjectDirectory[],
): Promise<string | undefined> {
  const root = await vitestBinaryOf(workspace);
  if (root !== undefined) return root;
  for (const project of projects ?? await discoverProjects(workspace)) {
    const binary = await vitestBinaryOf(project.directory);
    if (binary !== undefined) return binary;
  }
  return undefined;
}