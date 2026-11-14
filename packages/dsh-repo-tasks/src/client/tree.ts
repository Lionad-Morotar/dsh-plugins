/**
 * The runnable section's package tree, pure so the nesting and the collapse
 * memory are testable without a DOM. The host reports a flat package list
 * with kinds; the tree is a client view over pkgPath ancestry, because the
 * directory layout already is the hierarchy the user asked to see.
 */
import type { PackageKind, PmName } from "../shared.ts";

/** One package node: its own scripts plus the packages nested beneath it. */
export interface PackageNode {
  pkgPath: string;
  kind: PackageKind;
  pm: PmName;
  scripts: Array<{ script: string; command: string }>;
  children: PackageNode[];
}

/** The flat wire shape the tree is built from (ScriptsResponse["packages"]). */
export type FlatPackage = Omit<PackageNode, "children">;

/**
 * Build the collapsible tree from the flat enumeration. Every package hangs
 * under its nearest ancestor package ("." is the implicit root, synthesized
 * when the root package.json has no scripts of its own). Branches that end up
 * with neither scripts nor children are pruned: a script-less submodule root
 * survives only while it actually nests something. Children sort
 * lexicographically so two renders over unchanged data agree on order.
 */
export function buildPackageTree(packages: readonly FlatPackage[]): PackageNode | undefined {
  const nodes = new Map<string, PackageNode>();
  for (const pkg of packages) {
    nodes.set(pkg.pkgPath, { ...pkg, scripts: [...pkg.scripts], children: [] });
  }
  let root = nodes.get(".");
  if (root === undefined) {
    root = { pkgPath: ".", kind: "root", pm: "pnpm", scripts: [], children: [] };
    nodes.set(".", root);
  }
  for (const node of nodes.values()) {
    if (node.pkgPath === ".") continue;
    let parent = root;
    let parentLength = -1;
    for (const candidate of nodes.values()) {
      if (candidate.pkgPath === node.pkgPath) continue;
      const isAncestor = candidate.pkgPath === "." || node.pkgPath.startsWith(`${candidate.pkgPath}/`);
      if (isAncestor && candidate.pkgPath.length > parentLength) {
        parent = candidate;
        parentLength = candidate.pkgPath.length;
      }
    }
    parent.children.push(node);
  }
  const prune = (node: PackageNode): PackageNode | undefined => {
    node.children = node.children
      .map(prune)
      .filter((child): child is PackageNode => child !== undefined)
      .sort((left, right) => (left.pkgPath < right.pkgPath ? -1 : left.pkgPath > right.pkgPath ? 1 : 0));
    if (node.scripts.length === 0 && node.children.length === 0) return undefined;
    return node;
  };
  return prune(root);
}

/** Display name: the workspace directory for the root, the package directory otherwise. */
export function nodeLabel(node: PackageNode, workspace: string): string {
  const source = node.pkgPath === "." ? workspace.replace(/\/+$/u, "") : node.pkgPath;
  return source.split("/").pop() ?? source;
}

/** localStorage key prefix; the workspace path suffix keeps memories per repo. */
const COLLAPSED_KEY_PREFIX = "dsh-repo-tasks.collapsed:";

function storageOrUndefined(): Storage | undefined {
  return typeof localStorage === "undefined" ? undefined : localStorage;
}

/**
 * Read one workspace's collapsed node set. Missing, corrupt, or unavailable
 * storage all read as "nothing collapsed": a broken memory must never hide
 * the user's scripts, it may only forget a preference.
 */
export function readCollapsed(workspace: string): ReadonlySet<string> {
  const storage = storageOrUndefined();
  if (storage === undefined) return new Set();
  try {
    const raw = storage.getItem(COLLAPSED_KEY_PREFIX + workspace);
    if (raw === null) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((item): item is string => typeof item === "string"));
  } catch {
    return new Set();
  }
}

/** Persist one workspace's collapsed node set; quota or private mode degrades silently. */
export function writeCollapsed(workspace: string, collapsed: ReadonlySet<string>): void {
  const storage = storageOrUndefined();
  if (storage === undefined) return;
  try {
    storage.setItem(COLLAPSED_KEY_PREFIX + workspace, JSON.stringify([...collapsed]));
  } catch {
    // Preference-only state: losing it is acceptable, throwing is not.
  }
}

/**
 * Separate the synthetic local package from the enumerated ones.
 *
 * The host appends local tasks as one package with `kind: "local"` so the start
 * route can reuse the `{pkgPath, script}` coordinate. The client does not show
 * it as a tree branch, though: it belongs to no directory, and its `.dsh` path
 * would render as a package the user never created. So it is lifted out and
 * rendered as its own section above the pinned rows.
 *
 * At most one local package is expected. If a host ever sends more, the first
 * wins and the rest stay in the list rather than being silently dropped: a
 * visible oddity beats a task that cannot be started.
 * @param packages - the flat package list as served.
 * @returns the local package, if any, and a new list without it.
 */
export function splitLocalPackage(packages: readonly FlatPackage[]): {
  local: FlatPackage | undefined;
  packages: FlatPackage[];
} {
  const local = packages.find((pkg) => pkg.kind === "local");
  if (local === undefined) return { local: undefined, packages: [...packages] };
  const rest = packages.filter((pkg) => pkg !== local);
  return { local, packages: rest };
}

/**
 * Filter the local package's scripts by the live query.
 *
 * Name and command only: the local section renders no path badge, so matching
 * the synthetic `.dsh` path would surface rows whose match the user cannot see.
 * An empty query keeps every entry, which is what makes the section render
 * unfiltered.
 * @param local - the local package, when the workspace has one.
 * @param rawQuery - the raw search box contents.
 * @returns the entries to render, in declaration order.
 */
export function filterLocalScripts(
  local: FlatPackage | undefined,
  rawQuery: string,
): Array<{ script: string; command: string }> {
  if (local === undefined) return [];
  // Normalized inline rather than imported from search.ts: that module already
  // depends on this one for its node type, and a value import back would close
  // the cycle.
  const query = rawQuery.trim().toLowerCase();
  if (query === "") return local.scripts;
  return local.scripts.filter(
    (entry) => entry.script.toLowerCase().includes(query) || entry.command.toLowerCase().includes(query),
  );
}
