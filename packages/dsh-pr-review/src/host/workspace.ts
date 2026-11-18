/**
 * The workspace default repository: which Gitee repository the session's
 * working tree already points at.
 *
 * The reader should not have to type the repository they are working in. This
 * module resolves the session's directory (live header first, persisted one
 * for a session that is not live), reads its git remotes, and parses the first
 * gitee.com address into the two segments the panel prefills.
 *
 * The git read is a property of the code, not of the caller's discipline:
 * every command is an argv-only spawn under a fixed read-only environment,
 * and the whitelist admits exactly two shapes, `remote` and
 * `remote get-url <name>`. `git config` is absent on purpose because it writes
 * as easily as it reads; `remote add/set-url/remove` never pass the guard.
 * Nothing here writes git, and no answer carries a remote URL: a URL can
 * embed userinfo, so only the parsed owner/repo leaves this module.
 */
import { realpath } from "node:fs/promises";

import { repoSegment, type RepoDefaultResult } from "../shared.ts";

const DEFAULT_TIMEOUT_MS = 5_000;
const DEFAULT_MAX_BYTES = 64 * 1024;

/** Structural slice of the live sessions store. */
export interface SessionsFace {
  get(id: string): { readonly header?: { readonly cwd?: string } } | undefined;
}

/** Structural slice of the persisted session store, for sessions that are not live. */
export interface SessionPersistenceFace {
  stat(id: string): Promise<{ readonly header?: { readonly cwd?: string } } | undefined>;
}

/** One collected stream read. Mirrors `SubprocessOutputRead` structurally. */
interface CollectedRead {
  readonly text: string;
  readonly lossy: boolean;
}

interface CollectedReader {
  readFrom(fromByte: number): CollectedRead;
}

/** Structural slice of one spawn handle the runner consumes. */
export interface SpawnedProcess {
  readonly done: Promise<{ readonly exitCode: number | null; readonly signal?: string | null }>;
  readonly collected: {
    readonly stdout?: CollectedReader;
    readonly stderr?: CollectedReader;
  };
}

/** The slice of the host subprocess service this runner consumes. */
export interface SubprocessLike {
  spawn(spec: {
    readonly argv: readonly string[];
    readonly cwd: string;
    readonly stdio: {
      readonly stdin: "ignore";
      readonly stdout: { readonly collect: { readonly maxBytes: number } };
      readonly stderr: { readonly collect: { readonly maxBytes: number } };
    };
    readonly graceMs: number;
    readonly signal?: AbortSignal;
    readonly env?: Readonly<Record<string, string | undefined>>;
  }): SpawnedProcess;
}

/** One finished remote query. */
export interface RemoteGitResult {
  readonly argv: readonly string[];
  readonly exitCode: number | null;
  readonly stdout: string;
  readonly timedOut: boolean;
}

/** The runner the default read is injected with. */
export interface RemoteGitRunner {
  run(args: readonly string[], cwd: string): Promise<RemoteGitResult>;
}

/** Environment that keeps a read from ever waiting on a human or running the repo's programs. */
export const READ_ONLY_ENV: Readonly<Record<string, string>> = {
  GIT_TERMINAL_PROMPT: "0",
  GIT_PAGER: "cat",
  GIT_EXTERNAL_DIFF: "",
};

/**
 * Build a runner over the host subprocess service.
 *
 * A timed-out command resolves with `timedOut: true` instead of rejecting: a
 * slow or locked repository degrades to manual input, not to a broken panel.
 * A missing service answers as a failed read the caller maps to `unreadable`.
 * @param input - the subprocess service and the budgets.
 * @returns the runner; every call is one argv-only spawn.
 */
export function createRemoteGitRunner(input: {
  readonly subprocess: SubprocessLike | undefined;
  readonly timeoutMs?: number;
  readonly maxBytes?: number;
}): RemoteGitRunner {
  const timeoutMs = input.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxBytes = input.maxBytes ?? DEFAULT_MAX_BYTES;

  return {
    async run(args, cwd) {
      const subprocess = input.subprocess;
      if (subprocess === undefined) return { argv: args, exitCode: null, stdout: "", timedOut: false };
      for (const arg of args) {
        if (typeof arg !== "string" || arg.includes("\0")) {
          throw new TypeError("pr-review git runner: argv entries must be NUL-free strings");
        }
      }
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const handle = subprocess.spawn({
          argv: ["git", ...args],
          cwd,
          env: READ_ONLY_ENV,
          graceMs: 500,
          signal: controller.signal,
          stdio: {
            stdin: "ignore",
            stdout: { collect: { maxBytes } },
            stderr: { collect: { maxBytes } },
          },
        });
        const { exitCode } = await handle.done;
        const stdout = handle.collected.stdout?.readFrom(0).text ?? "";
        return {
          argv: args,
          exitCode: controller.signal.aborted ? null : exitCode,
          stdout,
          timedOut: controller.signal.aborted,
        };
      } catch {
        return { argv: args, exitCode: null, stdout: "", timedOut: false };
      } finally {
        clearTimeout(timer);
      }
    },
  };
}

/** A remote name the get-url query may address: no flag, no space, no escape. */
const REMOTE_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/u;

/**
 * Whether a command is one this module may run.
 *
 * A whitelist of two exact shapes, not a subcommand list: `git remote` also
 * adds, renames and rewrites URLs, so admitting the subcommand alone would
 * admit writes. The name in a get-url is checked too, because it rides argv
 * next to the flag parser.
 * @param args - the argv entries after `git`.
 * @returns the reason it is refused, or null when it is allowed.
 */
export function remoteQueryViolation(args: readonly string[]): string | null {
  for (const arg of args) {
    if (typeof arg !== "string" || arg.includes("\0")) return "argv entries must be NUL-free strings";
  }
  if (args[0] !== "remote") return "only git remote queries are whitelisted";
  if (args.length === 1) return null;
  if (args.length === 3 && args[1] === "get-url" && REMOTE_NAME.test(args[2] ?? "")) return null;
  return "only `remote` and `remote get-url <name>` are whitelisted";
}

/**
 * Parse one git remote address into a Gitee owner/repo, or refuse it.
 *
 * The spellings a real remote carries: https/http/ssh/git URLs and the scp
 * form `git@gitee.com:owner/repo.git`, with or without the `.git` suffix and
 * a trailing slash. The host must be exactly gitee.com and the path exactly
 * two segments: a deeper path is a web page, not a repository address, and
 * the segments go through the same whitelist the upstream URL builders use.
 * Userinfo is read past, never returned.
 * @param raw - the remote URL as git reported it.
 * @returns the two segments, or undefined when this is not a Gitee address.
 */
export function parseGiteeRemote(raw: string): { readonly owner: string; readonly repo: string } | undefined {
  const text = raw.trim();
  if (text === "") return undefined;
  // Dot segments are refused on the raw spelling: URL parsing would normalize
  // them away and silently address a different repository than the one spelled.
  if (/\/\.\.?(?:\/|$)/u.test(text)) return undefined;
  let host: string;
  let path: string;
  if (text.includes("://")) {
    let url: URL;
    try {
      url = new URL(text);
    } catch {
      return undefined;
    }
    if (url.protocol !== "https:" && url.protocol !== "http:" && url.protocol !== "ssh:" && url.protocol !== "git:") {
      return undefined;
    }
    host = url.hostname;
    path = url.pathname;
  } else {
    const scp = /^(?:[A-Za-z0-9._-]+@)?([A-Za-z0-9.-]+):(.+)$/u.exec(text);
    if (scp === null) return undefined;
    host = scp[1] ?? "";
    path = `/${scp[2] ?? ""}`;
  }
  if (host.toLowerCase() !== "gitee.com") return undefined;
  let trimmed = path.replace(/\/+$/u, "");
  if (trimmed.endsWith(".git")) trimmed = trimmed.slice(0, -4);
  const parts = trimmed.split("/");
  if (parts.length !== 3 || parts[0] !== "") return undefined;
  const owner = repoSegment(parts[1] ?? "");
  const repo = repoSegment(parts[2] ?? "");
  if (owner === undefined || repo === undefined) return undefined;
  return { owner, repo };
}

/** Canonicalize a directory so a symlinked cwd reads the same tree. */
async function canonicalPath(dir: string): Promise<string> {
  try {
    return await realpath(dir);
  } catch {
    return dir;
  }
}

/** What the default read needs from the host. */
export interface RepoDefaultInput {
  readonly git: RemoteGitRunner;
  readonly sessions: SessionsFace | undefined;
  readonly persistence: SessionPersistenceFace | undefined;
}

/**
 * Read the session workspace's default Gitee repository.
 *
 * Origin wins when it is a gitee remote; otherwise the first gitee remote in
 * listing order. Every failure is a domain state that keeps manual input
 * alive: an unknown session, a session without a directory, a plain directory,
 * a repository without a gitee address, or a git read that could not complete.
 * @param sessionId - the conversation whose workspace is wanted.
 * @param input - the git runner and the session stores.
 * @returns the default repository, or the domain failure.
 */
export async function readRepoDefault(sessionId: string, input: RepoDefaultInput): Promise<RepoDefaultResult> {
  const live = input.sessions?.get(sessionId);
  let cwd = live?.header?.cwd;
  let known = live !== undefined;
  if (typeof cwd !== "string" || cwd === "") {
    try {
      const persisted = await input.persistence?.stat(sessionId);
      if (persisted !== undefined) {
        known = true;
        const persistedCwd = persisted.header?.cwd;
        if (typeof persistedCwd === "string" && persistedCwd !== "") cwd = persistedCwd;
      }
    } catch {
      // A session being written or rotated reads the same as an absent one.
    }
  }
  if (!known) return { ok: false, error: "no-session" };
  if (typeof cwd !== "string" || cwd === "") return { ok: false, error: "no-cwd" };
  const workspace = await canonicalPath(cwd);

  const query = async (args: readonly string[]): Promise<RemoteGitResult | undefined> => {
    if (remoteQueryViolation(args) !== null) return undefined;
    try {
      return await input.git.run(args, workspace);
    } catch {
      return undefined;
    }
  };

  const listed = await query(["remote"]);
  if (listed === undefined || listed.timedOut || listed.exitCode === null) return { ok: false, error: "unreadable" };
  // A non-zero exit here is git saying "not a repository"; a bare directory
  // and a repository without remotes are different answers to the reader.
  if (listed.exitCode !== 0) return { ok: false, error: "no-repo" };
  const names = listed.stdout.split("\n").map(line => line.trim()).filter(line => line !== "");
  const ordered = names.includes("origin") ? ["origin", ...names.filter(name => name !== "origin")] : names;
  for (const name of ordered) {
    const answer = await query(["remote", "get-url", name]);
    if (answer === undefined || answer.timedOut || answer.exitCode !== 0) continue;
    const firstLine = answer.stdout.trim().split("\n")[0] ?? "";
    const parsed = parseGiteeRemote(firstLine);
    if (parsed !== undefined) return { ok: true, owner: parsed.owner, repo: parsed.repo };
  }
  return { ok: false, error: "no-remote" };
}
