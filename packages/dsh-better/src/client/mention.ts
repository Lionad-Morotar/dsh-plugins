/**
 * The composer's `@` mention grammar, in the one spelling both the clipboard
 * round-trip and the image reference use.
 *
 * The host's file-reference rule reads `@path` up to whitespace and its quoted
 * form `@"path"` otherwise, so a path with a space must take the quoted arm or
 * the model would receive only its first word as the reference.
 */

/** Whitespace is the only character that forces the quoted arm. */
const MENTION_NEEDS_QUOTE = /\s/u;

/**
 * Format one path as a mention.
 * @param path - absolute or workspace-relative path.
 * @returns the mention, quoted when the path contains whitespace.
 */
export function mentionOf(path: string): string {
  return MENTION_NEEDS_QUOTE.test(path) ? `@"${path}"` : `@${path}`;
}
