/**
 * Paged history queries.
 *
 * The page is fetched with one extra commit so `hasMore` comes from the data
 * instead of from guessing; the extra row is dropped before the lane layout, so
 * the visible page is exactly what the caller asked for.
 */
import { fail, runFailure } from "./failure.ts";
import type { GitRunner } from "./git.ts";
import { assignLanes } from "./lanes.ts";
import { parseLog } from "./parse.ts";
import { isRevisionName } from "../shared.ts";
import type { GitQueryRequest, GitQueryResult } from "./types.ts";

export interface QueryOptions {
  readonly runner: GitRunner;
  readonly cwd: string;
  readonly defaultLimit: number;
}

const MAX_LIMIT = 5000;
const MAX_SKIP = 1_000_000;
const LOG_FORMAT = "--pretty=format:%H|%P|%an|%at|%s";

function clampInt(value: number | undefined, fallback: number, min: number, max: number): number {
  if (value === undefined || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(value)));
}

function cleanFilter(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  const trimmed = value.trim();
  if (trimmed === "" || trimmed.includes("\0")) return undefined;
  return trimmed;
}

/**
 * How many commits the scope holds, for the header's `loaded / total` reading.
 *
 * Only the first page asks: a later page is extending a list whose total the
 * caller already has, and a second process per page would buy nothing. The
 * count is best effort — a failed probe leaves the field absent and the caller
 * falls back to what it has loaded, which is a smaller lie than a failed page.
 */
async function readScopeTotal(
  options: QueryOptions,
  cwd: string,
  ref: string | undefined,
  skip: number,
  signal?: AbortSignal,
): Promise<number | undefined> {
  if (ref === undefined || skip !== 0) return undefined;
  const result = await options.runner.run(["rev-list", "--count", "--end-of-options", ref], { cwd, signal });
  if (result.exitCode !== 0 || result.timedOut || result.cancelled) return undefined;
  const total = Number.parseInt(result.stdout.trim(), 10);
  return Number.isFinite(total) ? total : undefined;
}

/** Run one paged history query against a repository root. */
export async function collectQuery(
  options: QueryOptions,
  request: Omit<GitQueryRequest, "sessionId"> = {},
  signal?: AbortSignal,
): Promise<GitQueryResult> {
  const cwd = request.cwd ?? options.cwd;
  const ref = request.ref === undefined ? undefined : request.ref.trim();
  if (ref !== undefined && (ref === "" || ref.length > 512 || !isRevisionName(ref))) {
    return { ok: false, error: { code: "invalid-request", message: "ref must be a branch, tag or commit name" } };
  }
  const limit = clampInt(request.limit, options.defaultLimit, 1, MAX_LIMIT);
  const skip = clampInt(request.skip, 0, 0, MAX_SKIP);
  const argv = ["log", "--no-show-signature", "--topo-order", "--parents", LOG_FORMAT, `--max-count=${limit + 1}`];
  if (skip > 0) argv.push(`--skip=${skip}`);
  const search = cleanFilter(request.search);
  // `-F` because the box is a search field, not a regex editor: a reader who
  // types `[` or `(.` means those characters, and as a pattern they are either a
  // different query or a fatal "brackets not balanced". `-i` is left off on
  // purpose; git's own default keeps case significant for commit subjects, and
  // the changes filter's case-insensitivity is a separate product decision.
  if (search !== undefined) argv.push("-F", `--grep=${search}`);
  const author = cleanFilter(request.author);
  if (author !== undefined) argv.push(`--author=${author}`);
  if (ref === undefined) argv.push("--all");
  else argv.push("--end-of-options", ref);
  const result = await options.runner.run(argv, { cwd, signal });
  const failure = runFailure(result);
  if (failure !== null) return { ok: false, error: failure };
  if (result.stdoutLossy) return fail("git-failed", "command output exceeded the collection budget");
  const parsed = parseLog(result.stdout);
  const hasMore = parsed.length > limit;
  const commits = parsed.slice(0, limit);
  const total = await readScopeTotal(options, cwd, ref, skip, signal);
  return {
    ok: true,
    page: {
      commits,
      lanes: assignLanes(commits),
      hasMore,
      ...(total === undefined ? {} : { total }),
    },
  };
}
