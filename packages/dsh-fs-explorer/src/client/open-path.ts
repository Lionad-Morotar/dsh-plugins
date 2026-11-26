/**
 * The second spelling an open request may mean in a worktree session.
 *
 * A session keeps its workspace root where it started, and may move its working
 * directory somewhere inside it. The chat link path composes a relative link
 * against that working directory and then spells the result from the workspace
 * root, which is the same directory twice:
 *
 * ```
 * working directory  /repo/.agents/worktrees/feature
 * link as written    .agents/worktrees/feature/docs/report.md
 * address path       .agents/worktrees/feature/.agents/worktrees/feature/docs/report.md
 * ```
 *
 * That doubled spelling is the honest workspace-relative spelling of a path that
 * does not exist, so no probe of it can succeed. The link's own spelling is what
 * is left once the working-directory prefix comes off, and it is a candidate
 * rather than an answer: a link the author wrote *from* the working directory
 * composes to a spelling that really does exist, and that one has to win.
 *
 * Everything here is pure, and every entry point answers nothing when the
 * session never left its root, so a workspace-rooted session pays nothing.
 */

/** Slash-normalised path without trailing separators, for comparisons only. */
function fold(path: string): string {
  return path.replace(/\\/gu, "/").replace(/\/+$/u, "");
}

/**
 * Spell one session's working directory from its workspace root.
 *
 * The relation has to be a real containment: an equal directory means the
 * session never moved, and a sibling whose name merely starts with the root's
 * text (`/repo-other` beside `/repo`) is not inside it.
 * @param workingDirectory - the session's effective directory, absolute.
 * @param workspaceRoot - the session's workspace root, absolute.
 * @returns the `/`-joined prefix, or undefined when there is nothing to strip.
 */
export function workingDirectoryPrefix(
  workingDirectory: string | undefined,
  workspaceRoot: string | undefined,
): string | undefined {
  if (typeof workingDirectory !== "string" || typeof workspaceRoot !== "string") return undefined;
  const root = fold(workspaceRoot);
  const directory = fold(workingDirectory);
  if (root === "" || directory === "" || directory === root) return undefined;
  if (!directory.startsWith(`${root}/`)) return undefined;
  const prefix = directory.slice(root.length + 1);
  return prefix === "" ? undefined : prefix;
}

/**
 * The spellings worth probing for one workspace-relative open request.
 *
 * The written spelling comes first because it is the only one that can be right
 * when the link was authored from the working directory; the root's own spelling
 * is offered only for a path the composition actually prefixed, and only when
 * something is left once the prefix comes off.
 * @param path - the request's workspace-relative path.
 * @param prefix - the working-directory prefix, when the session has one.
 * @returns the candidates in the order worth asking about, one entry for the common case.
 */
export function openPathCandidates(path: string, prefix: string | undefined): readonly string[] {
  if (typeof prefix !== "string" || prefix === "") return [path];
  const head = `${prefix}/`;
  if (!path.startsWith(head) || path.length <= head.length) return [path];
  return [path, path.slice(head.length)];
}

/**
 * Ask about each candidate in turn and take the first answer.
 *
 * A probe answers the spelling of the file it found — the workspace channel
 * normalises what it resolves, so `./docs/a.md` and `docs/a.md` become one tab —
 * or undefined when nothing is there. A probe that fails ends the walk without an
 * answer, because the next candidate names a *different* path and a transport
 * error is not evidence that the written one is gone.
 * @param candidates - spellings to ask about, best first.
 * @param probe - existence check per spelling.
 * @returns the found spelling, or undefined when no candidate could be confirmed.
 */
export async function probeOpenPath(
  candidates: readonly string[],
  probe: (path: string) => Promise<string | undefined>,
): Promise<string | undefined> {
  for (const candidate of candidates) {
    let found: string | undefined;
    try {
      found = await probe(candidate);
    } catch {
      return undefined;
    }
    if (found !== undefined) return found;
  }
  return undefined;
}
