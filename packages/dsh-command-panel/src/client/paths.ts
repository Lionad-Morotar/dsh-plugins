/**
 * Path and caret arithmetic for the navigation mode's one job: put an absolute
 * path into the composer where the caret already is, without smearing into the
 * words on either side.
 *
 * The host's file candidates are workspace-relative, while the requirement is an
 * absolute path, so the join is real logic worth testing rather than string
 * interpolation at the call site. Both separators are handled because the
 * plugin runs on macOS and Windows.
 */

const WINDOWS_ABSOLUTE = /^[A-Za-z]:[\\/]/;
const UNICODE_ABSOLUTE = /^\\\\/;

/** Whether the text already names an absolute location on either platform. */
export function isAbsolutePath(target: string): boolean {
  return target.startsWith("/") || WINDOWS_ABSOLUTE.test(target) || UNICODE_ABSOLUTE.test(target);
}

/**
 * Whether the text is absolute the way a reader types it.
 *
 * Adds the expandable tilde spellings to {@link isAbsolutePath}: `~` alone and
 * `~/…` name the home directory, while `~user/…` stays a relative word because
 * the expansion is explicitly out of scope. `isAbsolutePath` itself keeps its
 * "already absolute" meaning for joining payloads.
 */
export function isTypedAbsolutePath(target: string): boolean {
  if (target === "~" || target.startsWith("~/") || target.startsWith("~\\")) return true;
  if (target.startsWith("~")) return false;
  return isAbsolutePath(target);
}

/**
 * Whether the query's first segment steps out of the session workspace.
 *
 * A leading `..` is something the workspace index can never answer: the host
 * folds any escape to an empty listing. Mid-path dot segments stay where they
 * are — `a/../b` resolves inside the workspace and the existing plane handles
 * it.
 */
export function escapesWorkspace(target: string): boolean {
  return (target.split(/[\\/]/, 1)[0] ?? "") === "..";
}

/**
 * The commit a hex query names, or undefined when it does not name one.
 *
 * Four digits is where a hex prefix becomes unambiguous enough to be worth a
 * git round trip; forty is the full SHA-1 spelling. The answer is lowercased
 * because that is the form git answers with, so the returned ref matches the
 * hash the results carry.
 */
export function hexRefQuery(query: string): string | undefined {
  const trimmed = query.trim();
  return /^[0-9a-f]{4,40}$/i.test(trimmed) ? trimmed.toLowerCase() : undefined;
}

/**
 * The tilde spelling of a path under home, or undefined outside it.
 *
 * Filesystem rows carry the expanded path as their label; the tilde form rides
 * along as the alias so a query typed `~/…` still matches after the load, and
 * keeps matching while the next keystroke waits for its round trip.
 */
export function tildeForm(path: string, home: string): string | undefined {
  if (home === "") return undefined;
  if (path === home) return "~";
  const slashy = path.startsWith(`${home}/`);
  const backslashed = !slashy && path.startsWith(`${home}\\`);
  if (!slashy && !backslashed) return undefined;
  return `~${path.slice(home.length)}`;
}

/** The separator a directory path is written with, inferred from its own spelling. */
export function separatorOf(directory: string): string {
  return directory.includes("\\") && !directory.includes("/") ? "\\" : "/";
}

/**
 * Resolve a candidate path against the session's working directory.
 *
 * @param cwd - absolute working directory of the session, or an empty string.
 * @param target - candidate path, possibly already absolute.
 * @returns an absolute path; the candidate is returned untouched when it is.
 */
export function toAbsolutePath(cwd: string, target: string): string {
  const relative = target.startsWith("./") ? target.slice(2) : target;
  if (isAbsolutePath(relative)) return relative;
  if (cwd === "") return relative;

  const separator = separatorOf(cwd);
  const root = cwd.endsWith(separator) ? cwd.slice(0, -separator.length) : cwd;
  // The candidate may arrive with the other platform's separators; the joined
  // path must speak the base's, or a Windows path comes out half-mixed.
  const trailing = /[\\/]$/.test(relative);
  const segments = relative.split(/[\\/]/).filter(segment => segment !== "");
  const joined = segments.join(separator) + (trailing && segments.length > 0 ? separator : "");
  if (root === "") return `${separator}${joined}`;
  return joined === "" ? `${root}${separator}` : `${root}${separator}${joined}`;
}

/**
 * Spell an absolute path from the session's working directory when it sits
 * underneath it.
 *
 * Two spellings of one file must not become two tabs: the palette lists a
 * filesystem hit with its full path, while the tree and the file view address
 * the same file from the workspace root. This is the inverse of
 * {@link toAbsolutePath} and uses the same separator folding.
 *
 * @param cwd - absolute working directory of the session, or an empty string.
 * @param target - an absolute path, as the filesystem listing wrote it.
 * @returns the workspace-relative spelling, or undefined when the target is the
 *   cwd itself or lies outside it.
 */
export function fromAbsolutePath(cwd: string, target: string): string | undefined {
  if (cwd === "") return undefined;
  const slash = (value: string): string => value.replace(/\\/gu, "/").replace(/\/+$/u, "");
  const root = slash(cwd);
  const path = slash(target);
  if (root === "" || path === root) return undefined;
  // Case-insensitive only where the platform is: a POSIX root that differs in
  // case is a different directory, so folding it here would invent a match.
  const compared = separatorOf(cwd) === "\\" ? path.toLowerCase() : path;
  const prefix = separatorOf(cwd) === "\\" ? root.toLowerCase() : root;
  if (!compared.startsWith(`${prefix}/`)) return undefined;
  return path.slice(root.length + 1);
}

/** Characters that already separate a path from prose, so no padding is needed. */
const OPENERS = "(（[{【「『\"'`";
const CLOSERS = ")]}）】」』\"'`";

function isSpace(character: string | undefined): boolean {
  return character === undefined || /\s/.test(character);
}

/**
 * Build the exact text to insert at the caret.
 *
 * Padding is decided from the two neighbours: a space is added only where the
 * insertion would otherwise fuse with surrounding prose. A caret at the end of
 * the draft therefore gets no trailing space, and a caret inside a word gets one
 * on both sides.
 *
 * @param draft - current composer text.
 * @param caret - collapsed caret offset, clamped into the draft.
 * @param text - the payload, usually an absolute path.
 * @returns the payload plus at most one padding space on each side.
 */
export function composeInsertion(draft: string, caret: number, text: string): string {
  const at = Math.max(0, Math.min(caret, draft.length));
  const previous = at > 0 ? draft[at - 1] : undefined;
  const next = at < draft.length ? draft[at] : undefined;

  const needsLeading =
    previous !== undefined && !isSpace(previous) && !OPENERS.includes(previous);
  const needsTrailing =
    next !== undefined && !isSpace(next) && !CLOSERS.includes(next) && !text.endsWith("/") && !text.endsWith("\\");

  return `${needsLeading ? " " : ""}${text}${needsTrailing ? " " : ""}`;
}

/**
 * The clipboard-shaped label for a candidate: directories keep their trailing
 * separator so a reader can tell them apart from same-named files.
 */
export function displayPath(candidate: { readonly path: string; readonly kind: "file" | "directory" }): string {
  const path = candidate.path.replace(/^\.\//, "");
  if (candidate.kind !== "directory") return path;
  return path === "" || path.endsWith("/") ? path : `${path}/`;
}
