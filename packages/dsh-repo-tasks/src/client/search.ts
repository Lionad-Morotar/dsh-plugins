/**
 * Live search over the package tree, pure so filtering and highlight are
 * testable without a DOM. The query is a case-insensitive substring matched
 * against script name, command and package path; a package-path match keeps
 * that package's whole script list (the user named the package, not a script).
 */
import type { PackageNode } from "./tree.ts";

/** Trim + lowercase; the empty string means "no filter". */
export function normalizeQuery(query: string): string {
  return query.trim().toLowerCase();
}

function matches(text: string, query: string): boolean {
  return query === "" || text.toLowerCase().includes(query);
}

/**
 * Return a filtered copy of the tree keeping only matching scripts and the
 * ancestors that lead to them. Never mutates the source: the unfiltered tree
 * stays intact so clearing the query restores it by reference. An empty query
 * returns the source unchanged; no match returns undefined.
 */
export function filterTree(tree: PackageNode | undefined, rawQuery: string): PackageNode | undefined {
  const query = normalizeQuery(rawQuery);
  if (tree === undefined || query === "") return tree;
  const walk = (node: PackageNode): PackageNode | undefined => {
    const pkgMatch = matches(node.pkgPath, query);
    const scripts = pkgMatch
      ? node.scripts
      : node.scripts.filter((entry) => matches(entry.script, query) || matches(entry.command, query));
    const children = node.children
      .map(walk)
      .filter((child): child is PackageNode => child !== undefined);
    if (scripts.length === 0 && children.length === 0) return undefined;
    return { ...node, scripts, children };
  };
  return walk(tree);
}

/** Total runnable scripts in a (possibly filtered) tree. */
export function countScripts(tree: PackageNode | undefined): number {
  if (tree === undefined) return 0;
  return tree.scripts.length + tree.children.reduce((sum, child) => sum + countScripts(child), 0);
}

/** One run of text, flagged when it is a query match (for <mark> rendering). */
export interface HighlightSegment {
  text: string;
  hit: boolean;
}

/**
 * Split text into alternating non-hit / hit runs at every case-insensitive
 * occurrence of the query. Empty query or no match yields a single non-hit
 * segment so callers can map unconditionally.
 */
export function highlightSegments(text: string, rawQuery: string): HighlightSegment[] {
  const query = normalizeQuery(rawQuery);
  if (query === "") return [{ text, hit: false }];
  const lower = text.toLowerCase();
  const segments: HighlightSegment[] = [];
  let cursor = 0;
  for (;;) {
    const at = lower.indexOf(query, cursor);
    if (at === -1) break;
    if (at > cursor) segments.push({ text: text.slice(cursor, at), hit: false });
    segments.push({ text: text.slice(at, at + query.length), hit: true });
    cursor = at + query.length;
  }
  if (cursor === 0) return [{ text, hit: false }];
  if (cursor < text.length) segments.push({ text: text.slice(cursor), hit: false });
  return segments;
}
