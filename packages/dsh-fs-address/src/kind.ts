/** What lstat reports for the address as it is stored on disk. */
export type EntryKind = "file" | "directory" | "symlink" | "other" | "missing";

/** What stat reports after following a symlink, or null when it could not be obtained. */
export type FollowedKind = "file" | "directory" | "other";

/**
 * What the address ultimately addresses for a reader.
 *
 * `missing` covers both "nothing at this path" and "a symlink whose target is
 * gone": neither has bytes to read, both need the same recovery actions, and
 * splitting them would force every surface to invent a second empty state.
 */
export type TargetKind = "file" | "directory" | "missing" | "other";

export interface AddressFacts {
  /** lstat of the path itself. */
  readonly entry: EntryKind;
  /** stat following links, or null when the call failed. */
  readonly followed: FollowedKind | null;
}

export function targetKindOf(facts: AddressFacts): TargetKind {
  // Only a symlink has a second hop. A failed stat on a regular file must not
  // turn an entry that lstat just saw into `missing`.
  if (facts.entry !== "symlink") return facts.entry;
  return facts.followed ?? "missing";
}
