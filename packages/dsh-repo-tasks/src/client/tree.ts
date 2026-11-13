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
