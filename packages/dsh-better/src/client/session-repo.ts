/**
 * Which checkout a session runs in, said in one word.
 *
 * The header's breadcrumb answers "which session is this" and the sidebar answers
 * "which Workspace does it belong to", but the two never meet: the sidebar group
 * header scrolls out of view, and the window title carries no address at all. So
 * the word that says which repository is open is drawn here and rendered by
 * `session-repo-title.ts` in front of the shell's own title.
 *
 * The word comes from the session's own working directory, not from the
 * Workspace it is filed under, because the directory is what the Agent actually
 * runs in: a Workspace is a registration, and the sessions of one registered
 * Workspace can sit anywhere below it. The registered path is the fallback for
 * the moment before a session row carries a cwd, and nothing is claimed at all
 * when both are unknown — a wrong address on the header is worse than none.
 *
 * Nothing here touches the DOM or a store shape: callers hand over the strings
 * they read, this module answers the label, and the decision stays testable
 * without a page.
 *
 * @module dsh-better/session-repo
 */

/** What the home directory itself is called, matching the host's `~` abbreviation. */
export const HOME_LABEL = "~";

/** The three paths a caller may know about one session, any of which may be missing. */
export interface SessionRepoInputs {
  /** The session's working directory, exactly as the host reports it. */
  readonly cwd?: string | undefined;
  /** The registered Workspace path, used only while no cwd is known. */
  readonly workspacePath?: string | undefined;
  /** The host home directory; the home directory itself is labelled `~`. */
  readonly home?: string | undefined;
}

/**
 * Drop trailing separators, keeping the root itself intact.
 *
 * The host reports paths both with and without a trailing separator depending on
 * where they came from (`cwd` from a session header, `path` from a Workspace
 * row), and a trailing separator would make the basename of `/a/b/` empty.
 * @param path - a directory path as written.
 * @returns the same path without trailing separators.
 */
export function trimTrailingSeparators(path: string): string {
  let end = path.length;
  while (end > 1 && (path[end - 1] === "/" || path[end - 1] === "\\")) {
    // Windows keeps the separator after a drive letter (`C:\`), and posix keeps
    // the single leading `/`; both stop here so the root never becomes empty.
    if (end === 3 && path[1] === ":") break;
    end -= 1;
  }
  return path.slice(0, end);
}

/**
 * The last segment of a directory path.
 *
 * Separators from both families are honoured, because a cwd that arrives from a
 * Windows host is still a cwd this label has to name.
 * @param path - directory path, or undefined when nothing is known.
 * @returns the final segment, or undefined for a missing path or a bare root.
 */
export function pathBase(path: string | undefined): string | undefined {
  if (path === undefined) return undefined;
  const trimmed = trimTrailingSeparators(path.trim());
  if (trimmed === "" || trimmed === "/" || /^[A-Za-z]:$/u.test(trimmed)) return undefined;
  const cut = Math.max(trimmed.lastIndexOf("/"), trimmed.lastIndexOf("\\"));
  const base = trimmed.slice(cut + 1);
  return base === "" ? undefined : base;
}

/**
 * Whether two spellings name the same directory.
 *
 * Only the separator difference and a trailing separator are normalized. Two
 * different spellings of one tree through a symlink still compare unequal, which
 * is the honest answer: this module has no filesystem to resolve them with.
 * @param left - one path.
 * @param right - the other.
 * @returns whether they name the same directory.
 */
export function samePath(left: string, right: string): boolean {
  const a = trimTrailingSeparators(left.trim());
  const b = trimTrailingSeparators(right.trim());
  if (a === b) return true;
  // Windows paths arrive in both cases from different host calls; posix paths are
  // case sensitive and must not be folded.
  const windowsish = /^[A-Za-z]:|\\/u.test(a) || /^[A-Za-z]:|\\/u.test(b);
  return windowsish && a.toLowerCase() === b.toLowerCase();
}

/**
 * Name the checkout one session runs in.
 *
 * The cwd wins whenever it is known. The Workspace path answers only as a
 * fallback, and only for a session the caller has already tied to that
 * Workspace: falling back to "the only card on screen" would label an unrelated
 * session with somebody else's repository.
 * @param inputs - the paths known about one session.
 * @returns the one-word label, or undefined when no path is known.
 */
export function repoLabelOf(inputs: SessionRepoInputs): string | undefined {
  const cwd = inputs.cwd;
  const chosen = pathBase(cwd) === undefined ? inputs.workspacePath : cwd;
  const base = pathBase(chosen);
  if (base === undefined || chosen === undefined) return undefined;
  if (inputs.home !== undefined && inputs.home.trim() !== "" && samePath(chosen, inputs.home)) {
    return HOME_LABEL;
  }
  return base;
}
