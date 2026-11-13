/**
 * Ref labels on the history row.
 *
 * Refs ride inside the subject cell as chips, so a branch name has no column
 * of its own to be truncated by; the label itself is cut instead. The cut is
 * middle-weighted, not tail-weighted: the names a reader scans for share long
 * prefixes (`worktree-fix-panel-…`), and the tail is what tells two of them
 * apart.
 */

/** The most characters one ref label renders before truncation steps in. */
export const REF_LABEL_MAX_CHARS = 40;

/**
 * Middle-truncate a ref name to at most `max` characters.
 * @param name - the full ref name.
 * @param max - the character budget; defaults to `REF_LABEL_MAX_CHARS`.
 * @returns the name itself when it fits, otherwise head + "…" + tail.
 */
export function truncateRefName(name: string, max: number = REF_LABEL_MAX_CHARS): string {
  if (name.length <= max) return name;
  const budget = max - "...".length;
  const head = Math.ceil(budget * 0.6);
  const tail = budget - head;
  return `${name.slice(0, head)}...${name.slice(name.length - tail)}`;
}
