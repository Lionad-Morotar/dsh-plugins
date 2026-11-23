/**
 * The run engine: one round of tests per workspace, one round at a time.
 *
 * The engine owns the state machine and the report temp file; the runner seam
 * says what to spawn and how to read it, and the subprocess service is injected
 * so the whole thing is testable without spawning a real runner. Four rules
 * shape it:
 *
 * - One active round per workspace. A second `start` answers `busy` instead of
 *   queueing, because a queue would let a reader pile up runs they cannot see.
 * - A round is a list of runner plans, run at once. A mixed workspace is two
 *   children in the same round, and the board sees one stream: the live cases
 *   merged by completion time, one snapshot holding both sides.
 * - Two sources of truth per runner, in order. The live stream drives the rows
 *   while the child runs; the settled result (`final`) replaces the snapshot,
 *   because it carries the statuses and failure messages the live lines do not.
 *   Where that result lives is the plan's business: vitest writes a json file,
 *   `go test -json` streams it on stdout. A run that produced no result is an
 *   error rather than an empty board, unless another side did report, in which
 *   case the round settles partial and names the side that failed.
 * - A file-scoped run merges. Rerunning one file must not blank the other rows,
 *   so its result replaces that file's entry in the existing snapshot instead of
 *   replacing the snapshot.
 */
import { readdirSync } from "node:fs";
import { readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import type { TestFile, TestPackage, TestSnapshot } from "../client/model.ts";
import type {
  RunCaseEvent,
  RunCounts,
  RunFailure,
  RunPhase,
  RunProgress,
  RunScope,
  RunSeriesPoint,
  TestboardError,
  TestboardState,
} from "../shared.ts";
import {
  createRunnerRunState,
  vitestRunner,
  type RunnerContext,
  type RunnerLiveEvent,
  type RunnerLivePaths,
  type RunnerPlan,
  type RunnerResult,
  type RunnerRunState,
} from "./runners.ts";
import { buildVitestArgv, runFailed } from "./vitest.ts";

/** One collected stream read. Mirrors `SubprocessOutputRead` structurally. */
export interface CollectedRead {
  readonly text: string;
  readonly lossy: boolean;
  readonly spillPath?: string;
}

export interface CollectedReader {
  readFrom(fromByte: number): CollectedRead;
}

export interface SpawnedProcess {
  readonly done: Promise<{ readonly exitCode: number | null }>;
  readonly collected: {
    readonly stdout?: CollectedReader;
    readonly stderr?: CollectedReader;
  };
}

/** The slice of the subprocess service this engine consumes. */
export interface SubprocessLike {
  spawn(spec: {
    readonly argv: readonly string[];
    readonly cwd: string;
    readonly stdio: {
      readonly stdin: "ignore" | { readonly data: string };
      readonly stdout: { readonly collect: { readonly maxBytes: number; readonly spill?: { readonly maxBytes: number } } };
      readonly stderr: { readonly collect: { readonly maxBytes: number; readonly spill?: { readonly maxBytes: number } } };
    };
    readonly graceMs: number;
    readonly signal?: AbortSignal;
  }): SpawnedProcess;
}

/** A run that was accepted; `done` settles when the child's state is recorded. */
export interface StartedRun {
  readonly ok: true;
  readonly runId: string;
  readonly done: Promise<void>;
}

/** A run that was refused, with the reason the board should show. */
export interface RefusedRun {
  readonly ok: false;
  readonly error: TestboardError;
}

export type StartResult = StartedRun | RefusedRun;

export interface RunEngine {
  /** The workspace's board state: last snapshot, current or last run. */
  getState(workspace: string): TestboardState;
  /** Begin a run, or refuse when one is already active here. */
  start(workspace: string, scope: RunScope): StartResult;
  /** Abort the workspace's active run; false when nothing was running. */
  cancel(workspace: string): boolean;
}

/**
 * What one round has reported so far, across every side.
 *
 * `files` is a set rather than a count because a mixed round has two streams:
 * the completed-file count is their union, and a file both sides named (a
 * shared fixture, a mis-rooted path) is still one file.
 */
export interface LiveProgress {
  readonly cases: readonly RunCaseEvent[];
  readonly failures: readonly RunFailure[];
  readonly files: ReadonlySet<string>;
}

/** One settled side, as the merge needs to label it. */
export interface RunnerSnapshotPart {
  readonly runner: RunnerPlan["runner"];
  readonly snapshot: TestSnapshot;
}

/**
 * Merge the live halves of a round.
 *
 * Cases are ordered by their own completion time, not by the side that printed
 * them: a reader watching two children wants one timeline, and the chart's
 * cumulative buckets assume ascending time. The sort is stable, so cases that
 * finished in the same millisecond keep their arrival order. Failures are
 * concatenated in side order: they are a feed of red rows, not a timeline, and
 * each entry already carries its own moment.
 *
 * @param parts - one live half per side, in plan order.
 * @returns the merged half; a single side is returned as it is.
 */
export function mergeLiveProgress(parts: readonly LiveProgress[]): LiveProgress {
  if (parts.length === 1) return parts[0] as LiveProgress;
  const cases: RunCaseEvent[] = [];
  const failures: RunFailure[] = [];
  const files = new Set<string>();
  for (const part of parts) {
    cases.push(...part.cases);
    failures.push(...part.failures);
    for (const file of part.files) files.add(file);
  }
  cases.sort((left, right) => left.atMs - right.atMs);
  return { cases, failures, files };
}

/**
 * Merge the settled snapshots of a round.
 *
 * Each side owns a disjoint subtree (vitest projects under one root, Go modules
 * under another), so the package lists are concatenated in plan order rather
 * than sorted: the order is the runner order, which is also the order the board
 * has always shown a monorepo in. A package name both sides used is folded into
 * one entry so the board's grouping cannot show the same name twice. A board
 * fed by two runner kinds is marked `mixed`; two modules of one runner keep
 * that runner as the source.
 *
 * @param parts - the settled side snapshots, in plan order.
 * @returns the merged snapshot, or undefined when no side settled.
 */
export function mergeSnapshots(parts: readonly RunnerSnapshotPart[]): TestSnapshot | undefined {
  if (parts.length === 0) return undefined;
  if (parts.length === 1) return parts[0]?.snapshot;

  const byPackage = new Map<string, TestFile[]>();
  for (const part of parts) {
    for (const pkg of part.snapshot.packages) {
      const bucket = byPackage.get(pkg.name);
      if (bucket === undefined) byPackage.set(pkg.name, [...pkg.files]);
      else bucket.push(...pkg.files);
    }
  }
  const runners = new Set(parts.map(part => part.runner));
  const first = parts[0]?.snapshot as TestSnapshot;
  return {
    ...first,
    statusSource: runners.size > 1 ? "mixed" : first.statusSource,
    packages: [...byPackage.entries()].map(([name, files]) => ({ name, files })),
  };
}

/** A process-only plan: the shape this engine accepted before the runner seam. */
export interface LegacyPlannedProcess {
  readonly argv: readonly string[];
  readonly cwd: string;
  readonly cleanup?: () => Promise<void>;
  /** Where the live reporter's paths sit in the workspace; omitted means the root. */
  readonly livePaths?: RunnerLivePaths;
}

/** What a planner may answer: one process, or every process the round needs. */
export type PlannerResult = RunnerPlan | LegacyPlannedProcess | (RunnerPlan | LegacyPlannedProcess)[];

export interface RunEngineOptions {
  readonly subprocess: SubprocessLike;
  /**
   * File text by workspace and workspace-relative path, for placing cases on
   * lines. The workspace is part of the call because the engine serves many of
   * them and a reader that only knew the path would have to guess which one.
   */
  readonly fileTextOf?: (workspace: string, path: string) => string | undefined;
  /**
   * The `_test.go` files in one workspace-relative directory.
   *
   * Go maps a test's name to its file by scanning the package's declarations,
   * so the parse needs a directory listing rather than one file's text. The
   * default reads the workspace directly; a host that sandboxes reads can
   * replace it. Omitted by the host half today, which is why it defaults.
   */
  readonly testFilesOf?: (workspace: string, directory: string) => readonly string[];
  /** Clock, injectable so a test can pin the wall clock. */
  readonly now?: () => number;
  /**
   * Turn one run into the process or processes that execute it.
   *
   * The default is a single vitest invocation at the workspace root. The host
   * half replaces it when the workspace is a monorepo or has a second runner:
   * a mixed workspace answers one plan per side, and the engine spawns them
   * together. The pre-seam shape (one process, no live/final) is still accepted
   * and wrapped as the vitest round it always meant, so a host that has not
   * moved to `planRuns` keeps working unchanged.
   */
  readonly plan?: (input: {
    readonly workspace: string;
    readonly scope: RunScope;
    readonly outputFile: string;
  }) => Promise<PlannerResult>;
  /**
   * The board this process does not have, for a run that needs one to patch.
   *
   * A file-scoped run is a patch: it replaces one file's rows and keeps every
   * other row. That only works against a board, and this process may have booted
   * after the board was written (a restart, or a session opened on a workspace
   * nothing has run in yet). Without this the patch would replace the whole board
   * with the one file it ran, which is the difference between "rerun this file"
   * and "throw away four hundred rows".
   *
   * Read once, lazily, and only when the engine has nothing of its own. A cache
   * that cannot be read is not a reason to refuse the run: the engine then
   * patches what it has, which is what it did before this hook existed.
   * @param workspace - the canonical workspace root.
   * @returns the newest board and its run log, when the cache has one.
   */
  readonly restore?: (
    workspace: string,
  ) => Promise<{ readonly snapshot?: TestSnapshot; readonly log?: RunProgress } | undefined>;
  /**
   * Called once a run has settled with a snapshot to show.
   *
   * Separate from the engine's own state because persistence is a side effect
   * the caller owns: the engine answers "what does the board know", the host
   * half decides where that answer is worth keeping. Only a `finished` run with
   * a snapshot qualifies; a cancelled or errored run has no new reading.
   * @param workspace - the canonical workspace root.
   * @param result - the settled run and the snapshot it produced.
   */
  readonly onSettled?: (
    workspace: string,
    result: {
      readonly run: RunProgress;
      readonly snapshot: NonNullable<TestboardState["snapshot"]>;
      readonly log?: RunProgress;
    },
  ) => void;
}

/**
 * Output budget for one stream.
 *
 * A full suite prints a line per case plus a summary; four megabytes is far past
 * any real run and exists so a runaway reporter cannot grow the host's memory.
 */
const MAX_STREAM_BYTES = 4 * 1024 * 1024;

/** How long a killed child may take to die before the host stops waiting. */
const GRACE_MS = 500;

/** A shared empty buffer, so a clean read does not allocate one per poll. */
const EMPTY_BUFFER = Buffer.alloc(0);

/**
 * How many bytes at the end of a buffer belong to an incomplete UTF-8 character.
 *
 * A UTF-8 character is one to four bytes, and its length is encoded in the lead
 * byte: `0xxxxxxx` is one, `110xxxxx` starts a two-byte sequence, and so on. If
 * the buffer ends inside a sequence, those bytes have to wait for the rest.
 *
 * @param buffer - the bytes read so far.
 * @returns the count of trailing bytes that do not yet form a character, or 0.
 */
function incompleteTailBytes(buffer: Buffer): number {
  // Four is the longest sequence, so no tail can be longer than three bytes.
  const limit = Math.min(4, buffer.length);
  for (let back = 1; back <= limit; back += 1) {
    const byte = buffer[buffer.length - back];
    if (byte === undefined) return 0;
    // A continuation byte: keep walking back to the lead byte.
    if ((byte & 0b1100_0000) === 0b1000_0000) continue;
    const needed = byte >= 0b1111_0000 ? 4 : byte >= 0b1110_0000 ? 3 : byte >= 0b1100_0000 ? 2 : 1;
    return needed > back ? back : 0;
  }
  // Nothing but continuation bytes in the whole buffer: it is a fragment.
  return buffer.length;
}

/**
 * How often the engine re-reads the children's collected stdout while they run.
 *
 * The host's subprocess service collects a pipe and exposes `readFrom(offset)`,
 * so the text is available incrementally even though nothing pushes it. Polling
 * is what turns that into live rows: without it the board would only learn about
 * a case once the whole suite had finished.
 *
 * 200ms is fast enough that a row lights up while the reader is still looking at
 * it, and slow enough that a thousand-case suite costs five parses a second
 * rather than a thousand.
 */
const STREAM_POLL_MS = 200;

/** The width of one point on the throughput chart. */
const SERIES_BUCKET_MS = 1000;

/** One workspace's mutable board state. */
interface WorkspaceEntry {
  snapshot?: TestSnapshot;
  run?: RunProgress;
  /**
   * The last all-scope run, which the chart and the "last run" line speak for.
   *
   * A scoped rerun updates `run` and the snapshot but leaves this untouched, so
   * a reader who fixes failures one file at a time keeps the full run's shape
   * on screen while the rows turn green.
   */
  log?: RunProgress;
  controller?: AbortController;
  /** Runs started in this workspace, so the board can label a rerun. */
  runCount: number;
}

/** What one child has reported, in the mutable shape its poll fills in. */
interface LegLive {
  readonly cases: RunCaseEvent[];
  readonly failures: RunFailure[];
  readonly files: Set<string>;
}

/** One child of the round, with the per-stream state its reads need. */
interface Leg {
  readonly plan: RunnerPlan;
  readonly handle: SpawnedProcess;
  readonly state: RunnerRunState;
  /** Generated project names and the workspace-relative directory each prints from. */
  readonly projectRoots: ReadonlyMap<string, string>;
  readonly live: LegLive;
  /** A line can arrive in two reads; the tail is held until it is complete. */
  pending: string;
  /** Byte offset already consumed from the collected stdout. */
  cursor: number;
  /** Bytes left over from a read that ended mid-character. */
  carry: Buffer;
}

/** One side that did settle, with what it reported. */
interface SettledLeg {
  readonly plan: RunnerPlan;
  readonly result: RunnerResult;
  readonly exitCode: number | null;
}

/** One side that did not settle, and the reason the run names it. */
interface FailedLeg {
  readonly plan: RunnerPlan;
  readonly message: string;
}

/**
 * Whether a report actually covers the run's scope.
 *
 * The json reporter writes a file even when it collected nothing to run, and an
 * empty report is not an empty suite: it means the scope was not reached (a
 * filter that matched no file, a file deleted between the click and the run, a
 * config that now excludes it). A full run is covered as soon as the runner
 * reported any file; a scoped run is only covered by its own file, because
 * "some results" is not the file the reader asked to run.
 *
 * @param snapshot - the report as parsed, or the merged board of a mixed round.
 * @param scope - what the run was asked to cover.
 * @returns whether the report describes the scope.
 */
export function coversScope(snapshot: TestSnapshot, scope: RunScope): boolean {
  if (scope.kind === "all") return snapshot.packages.length > 0;
  return snapshot.packages.some(pkg => pkg.files.some(file => file.path === scope.path));
}

/**
 * The `_test.go` files in one workspace-relative directory, read directly.
 *
 * Go's settled report names tests, not files, so the parser scans a package's
 * declarations to place a case. That scan is a directory listing plus a few file
 * reads; the engine already reads the report it parses, and this default keeps
 * the Go half working for a host that only wired `fileTextOf`.
 *
 * @param workspace - canonical workspace root.
 * @param directory - workspace-relative package directory.
 * @returns the files' workspace-relative paths, or an empty list when unreadable.
 */
function defaultTestFilesOf(workspace: string, directory: string): readonly string[] {
  try {
    const entries = readdirSync(join(workspace, directory), { withFileTypes: true });
    const prefix = directory === "" || directory === "." ? "" : `${directory}/`;
    return entries
      // A symlinked test file is still a declaration source; the text reader
      // decides whether it is readable inside the workspace.
      .filter(entry => (entry.isFile() || entry.isSymbolicLink()) && entry.name.endsWith("_test.go"))
      .map(entry => `${prefix}${entry.name}`);
  } catch {
    return [];
  }
}

/**
 * Whether a planner answered with a process-only plan.
 * @param value - one entry of a planner's answer.
 * @returns true when the entry carries the seam's parse half.
 */
function isRunnerPlan(value: RunnerPlan | LegacyPlannedProcess): value is RunnerPlan {
  return "live" in value && typeof (value as RunnerPlan).live === "function";
}

/**
 * Normalize a planner's answer into the seam's plans.
 *
 * A process-only plan is what this engine accepted before the seam; it could
 * only have described vitest, so that is how it is wrapped. The wrap goes
 * through the same vitest runner the seam ships, so a legacy planner's parse and
 * path mapping are exactly the ones the old engine hardcoded.
 * @param value - the planner's answer.
 * @returns the plans to spawn, in the planner's order.
 */
function normalizePlans(value: PlannerResult): RunnerPlan[] {
  const entries: (RunnerPlan | LegacyPlannedProcess)[] = Array.isArray(value) ? value : [value];
  return entries.map(entry =>
    isRunnerPlan(entry)
      ? entry
      : vitestRunner({ ...entry, livePaths: entry.livePaths ?? { root: "", projects: [] } }),
  );
}

/**
 * Create the engine over one subprocess service.
 *
 * @param options - the subprocess seam, optional file readers, a planner and a clock.
 * @returns the engine.
 */
export function createRunEngine(options: RunEngineOptions): RunEngine {
  const now = options.now ?? Date.now;
  const testFilesOf = options.testFilesOf ?? defaultTestFilesOf;
  const entries = new Map<string, WorkspaceEntry>();

  function entryOf(workspace: string): WorkspaceEntry {
    const existing = entries.get(workspace);
    if (existing !== undefined) return existing;
    const created: WorkspaceEntry = { runCount: 0 };
    entries.set(workspace, created);
    return created;
  }

  function readStream(reader: CollectedReader | undefined): string {
    if (reader === undefined) return "";
    return reader.readFrom(0).text;
  }

  /**
   * Read whatever the child has printed since the last read.
   *
   * The host's reader is offset-based, so the engine keeps its own cursor and
   * only parses the new tail. Re-parsing the whole buffer every poll would make
   * the cost grow with the suite instead of with the new lines.
   *
   * The cursor is a byte offset, because that is what `readFrom` takes. Advancing
   * it by the decoded string's length would agree only while the output is ASCII:
   * a Chinese case title or an emoji in a failure message makes the two units
   * diverge, and every later poll then re-reads a slice it already parsed.
   *
   * A read can also end mid-character, since the host slices the collected bytes
   * rather than the decoded text. The incomplete tail is held back and prepended
   * to the next read; decoding it now would produce a replacement character and
   * make the line unparseable.
   *
   * @param reader - the collected stdout, when the host provided one.
   * @param cursor - the byte offset already consumed.
   * @param carry - bytes left over from a read that ended mid-character.
   * @returns the decoded text and the state to use next time.
   */
  function readNew(
    reader: CollectedReader | undefined,
    cursor: number,
    carry: Buffer,
  ): { text: string; next: number; carry: Buffer } {
    if (reader === undefined) return { text: "", next: cursor, carry };
    const read = reader.readFrom(cursor);
    if (read.text === "") return { text: "", next: cursor, carry };

    // The reader hands back decoded text, so its byte length is the length of
    // the bytes it consumed. A tail that decoded to a replacement character is
    // not recoverable from the string, which is why the carry is tracked in
    // bytes on our side rather than re-derived here.
    const fresh = Buffer.from(read.text, "utf8");
    const chunk = carry.length === 0 ? fresh : Buffer.concat([carry, fresh]);
    const incomplete = incompleteTailBytes(chunk);
    const complete = incomplete === 0 ? chunk : chunk.subarray(0, chunk.length - incomplete);

    return {
      text: complete.toString("utf8"),
      // The cursor moves by what the reader consumed, not by what we managed to
      // decode: the bytes held back have already been read.
      next: cursor + fresh.length,
      carry: incomplete === 0 ? EMPTY_BUFFER : Buffer.from(chunk.subarray(chunk.length - incomplete)),
    };
  }

  /**
   * Fold the finished cases into the run's tallies.
   * @param cases - every case that has finished.
   * @returns the counts.
   */
  function countsOf(cases: readonly RunCaseEvent[]): RunCounts {
    let passed = 0;
    let failed = 0;
    let skipped = 0;
    for (const entry of cases) {
      if (entry.status === "failed") failed += 1;
      else if (entry.status === "skipped") skipped += 1;
      else passed += 1;
    }
    return { passed, failed, skipped, total: cases.length };
  }

  /**
   * Bucket the finished cases into one point per elapsed second.
   *
   * The points are cumulative because the chart draws a running total: a reader
   * asking "how fast is this going" wants the slope, and a per-second delta
   * would have to be re-accumulated by every consumer.
   *
   * @param cases - every case that has finished, in completion order.
   * @param elapsedMs - how long the run has been going.
   * @returns one point per second, including the seconds nothing finished in.
   */
  function seriesOf(cases: readonly RunCaseEvent[], elapsedMs: number): RunSeriesPoint[] {
    // Nothing has finished, so there is no curve to draw. A single zero point
    // would render as a flat line at the baseline, which reads as "the run is
    // producing nothing" rather than "the run has not produced anything yet".
    if (cases.length === 0) return [];
    const spanMs = Math.max(elapsedMs, cases[cases.length - 1]?.atMs ?? 0);
    const buckets = Math.floor(spanMs / SERIES_BUCKET_MS) + 1;
    const points: RunSeriesPoint[] = [];
    let cursor = 0;
    let passed = 0;
    let failed = 0;
    for (let index = 0; index < buckets; index += 1) {
      const until = (index + 1) * SERIES_BUCKET_MS;
      while (cursor < cases.length && (cases[cursor]?.atMs ?? 0) < until) {
        const entry = cases[cursor];
        if (entry !== undefined) {
          if (entry.status === "failed") failed += 1;
          else if (entry.status === "passed") passed += 1;
        }
        cursor += 1;
      }
      points.push({ tMs: index * SERIES_BUCKET_MS, finished: cursor, passed, failed });
    }
    return points;
  }

  /**
   * Build the run's public state from the live half and the clock.
   *
   * @param base - the immutable facts about this run.
   * @param live - what the streams have reported, already merged.
   * @param elapsedMs - wall clock since the run started.
   * @returns the progress object the board reads.
   */
  function progressOf(
    base: { runId: string; scope: RunScope; runNumber: number; startedAt: string; totalFiles: number | null },
    live: LiveProgress,
    elapsedMs: number,
  ): RunProgress {
    return {
      runId: base.runId,
      scope: base.scope,
      status: "running",
      phase: "running",
      runNumber: base.runNumber,
      startedAt: base.startedAt,
      elapsedMs,
      completedFiles: live.files.size,
      totalFiles: base.totalFiles,
      counts: countsOf(live.cases),
      series: seriesOf(live.cases, elapsedMs),
      failures: [...live.failures],
      cases: [...live.cases],
    };
  }

  /**
   * The source a patched board should carry.
   *
   * A scoped rerun replaces rows, not the board, so the board keeps whatever it
   * already held. A vitest board patched by a Go rerun is `mixed`; a board that
   * was still synthetic takes the rerun's real source.
   * @param previous - the board before the patch.
   * @param incoming - the rerun's snapshot.
   * @returns the source the patched board describes.
   */
  function sourceOf(previous: TestSnapshot, incoming: TestSnapshot): TestSnapshot["statusSource"] {
    if (previous.statusSource === incoming.statusSource) return incoming.statusSource;
    if (previous.statusSource === "synthetic") return incoming.statusSource;
    return "mixed";
  }

  /**
   * Merge one file's result into an existing snapshot.
   *
   * A file-scoped run reports only the file it ran, so replacing the whole
   * snapshot would blank every other row. The file's entry is swapped in place
   * and the package list is rebuilt from the same grouping rule the full parse
   * uses, so a merge and a full run produce the same shape.
   *
   * @param previous - the snapshot to merge into, when there is one.
   * @param incoming - the snapshot the scoped run produced.
   * @param scopePath - the file the run covered.
   * @returns the merged snapshot.
   */
  function mergeScoped(previous: TestSnapshot | undefined, incoming: TestSnapshot, scopePath: string): TestSnapshot {
    if (previous === undefined) return incoming;
    const replacement = incoming.packages.flatMap(pkg => pkg.files).find(file => file.path === scopePath);
    // The run reported nothing for the file it was asked to run: keep the old
    // rows rather than deleting a file the reader can still see on disk.
    if (replacement === undefined) return previous;

    const byPackage = new Map<string, TestFile[]>();
    for (const pkg of previous.packages) {
      for (const file of pkg.files) {
        if (file.path === scopePath) continue;
        const bucket = byPackage.get(pkg.name);
        if (bucket === undefined) byPackage.set(pkg.name, [file]);
        else bucket.push(file);
      }
    }
    // The replacement goes back under the package its path names, which is the
    // same rule the full parse applies.
    const packageName = incoming.packages.find(pkg => pkg.files.some(file => file.path === scopePath))?.name ?? ".";
    const bucket = byPackage.get(packageName);
    if (bucket === undefined) byPackage.set(packageName, [replacement]);
    else bucket.push(replacement);

    const packages: TestPackage[] = [...byPackage.entries()]
      .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
      .map(([name, files]) => ({
        name,
        files: [...files].sort((left, right) => (left.path < right.path ? -1 : left.path > right.path ? 1 : 0)),
      }));

    return { ...incoming, statusSource: sourceOf(previous, incoming), packages };
  }

  /**
   * Patch the canonical run log with one file's new verdicts.
   *
   * The log is history: it keeps the full run's timing, but a failure that has
   * since been fixed should stop painting the chart red. Each case the rerun
   * reported is updated where it originally landed, and cases the run added are
   * appended at the log's end. Totals and the failure list are then recomputed
   * from the patched cases so the chart and the last-run line agree with the
   * board's patched snapshot.
   *
   * @param log - the full run the board narrates.
   * @param incoming - the snapshot the scoped run produced.
   * @param scopePath - the file the rerun covered.
   * @returns the patched log.
   */
  function patchLog(log: RunProgress, incoming: TestSnapshot, scopePath: string): RunProgress {
    const replacement = incoming.packages.flatMap(pkg => pkg.files).find(file => file.path === scopePath);
    if (replacement === undefined) return log;

    // Case names are not unique inside a file: two `it("works")` under
    // different describes are two cases. Pair them by name in report order,
    // one verdict per old completion, instead of collapsing the name to its
    // last verdict.
    const verdictQueues = new Map<string, { status: RunCaseEvent["status"]; durationMs: number }[]>();
    for (const verdict of replacement.cases) {
      const queue = verdictQueues.get(verdict.name);
      const entry = { status: verdict.status, durationMs: verdict.durationMs };
      if (queue === undefined) verdictQueues.set(verdict.name, [entry]);
      else queue.push(entry);
    }
    const used = new Map<string, number>();
    const cases: RunCaseEvent[] = [];
    for (const event of log.cases) {
      if (event.path !== scopePath) {
        cases.push(event);
        continue;
      }
      const verdict = verdictQueues.get(event.name)?.shift();
      // A case the rerun no longer reports was removed from the file: its old
      // completion should not stay in a log that describes the current board.
      if (verdict === undefined) continue;
      used.set(event.name, (used.get(event.name) ?? 0) + 1);
      cases.push({ ...event, status: verdict.status, durationMs: verdict.durationMs });
    }
    for (const verdict of replacement.cases) {
      const matched = used.get(verdict.name) ?? 0;
      if (matched > 0) {
        used.set(verdict.name, matched - 1);
        continue;
      }
      cases.push({
        path: scopePath,
        name: verdict.name,
        status: verdict.status,
        durationMs: verdict.durationMs,
        atMs: log.elapsedMs,
      });
    }

    const counts = countsOf(cases);
    const failures = cases
      .filter(event => event.status === "failed")
      .map(event => ({ tMs: event.atMs, path: event.path, name: event.name }));
    return {
      ...log,
      status: failures.length === 0 ? "passed" : "failed",
      counts,
      failures,
      cases,
      series: seriesOf(cases, log.elapsedMs),
    };
  }

  async function execute(workspace: string, scope: RunScope, runId: string, entry: WorkspaceEntry): Promise<void> {
    const controller = new AbortController();
    entry.controller = controller;
    const startedAtMs = now();
    const outputFile = join(tmpdir(), `dsh-testboard-${runId}.json`);
    const startedAt = new Date(startedAtMs).toISOString();
    entry.runCount += 1;
    const base = {
      runId,
      scope,
      runNumber: entry.runCount,
      startedAt,
      totalFiles: scope.kind === "file" ? 1 : null,
    };
    const elapsed = (): number => Math.max(0, now() - startedAtMs);

    const legs: Leg[] = [];
    const legFailures: FailedLeg[] = [];
    let plans: RunnerPlan[] = [];
    // Marked running synchronously so a second `start` in the same tick is busy.
    entry.run = progressOf(base, mergeLiveProgress([]), 0);

    const live = (): LiveProgress => mergeLiveProgress(legs.map(leg => leg.live));

    const contextOf = (leg: Leg): RunnerContext => ({
      workspace,
      state: leg.state,
      ...(options.fileTextOf === undefined ? {} : { fileTextOf: (path: string) => options.fileTextOf?.(workspace, path) }),
      testFilesOf: (directory: string) => testFilesOf(workspace, directory),
      generatedAt: new Date(now()).toISOString(),
      wallClockMs: elapsed(),
    });

    /**
     * The workspace-relative path one live event's file is at.
     *
     * A vitest reporter prints a case's file relative to the project it ran in,
     * and prefixes the line with that project's name when it has one. The plan
     * wrote those names, so it also says where each project prints from; a
     * project the plan does not know, and a line with no name at all, print from
     * the run's own root. A Go plan prints workspace-relative paths already, so
     * its mapping is the identity.
     *
     * @param leg - the child the event came from.
     * @param event - one parsed reporter event.
     * @returns the path a row and the source route both key on.
     */
    const livePathOf = (leg: Leg, event: RunnerLiveEvent): string => {
      const paths = leg.plan.livePaths;
      const directory =
        event.project === undefined ? paths.root : (leg.projectRoots.get(event.project) ?? paths.root);
      return directory === "" || directory === "." ? event.path : `${directory}/${event.path}`;
    };

    /**
     * Fold one chunk of one child's stream into its live half.
     *
     * A chunk can end mid-line, so the trailing partial line is held back until
     * the next read completes it. Without that, a case printed across two reads
     * would be parsed twice as two broken lines and lost.
     *
     * @param leg - the child the chunk came from.
     * @param chunk - the text read since the last call.
     * @returns whether anything was reported.
     */
    const absorb = (leg: Leg, chunk: string): boolean => {
      const combined = leg.pending + chunk;
      const lastBreak = combined.lastIndexOf("\n");
      if (lastBreak === -1) {
        leg.pending = combined;
        return false;
      }
      leg.pending = combined.slice(lastBreak + 1);
      const complete = combined.slice(0, lastBreak);
      const events = leg.plan.live(complete, contextOf(leg));
      for (const event of events) {
        const atMs = elapsed();
        const path = livePathOf(leg, event);
        if (event.kind === "case") {
          leg.live.cases.push({
            path,
            name: event.name,
            status: event.status,
            durationMs: event.durationMs,
            atMs,
            ...(event.message === undefined ? {} : { message: event.message }),
          });
          leg.live.files.add(path);
        } else {
          leg.live.failures.push({ tMs: atMs, path, name: event.name });
        }
      }
      return events.length > 0;
    };

    /**
     * Read whatever one child has printed since the last read.
     * @param leg - the child to drain.
     * @returns whether anything was reported.
     */
    const drain = (leg: Leg): boolean => {
      const read = readNew(leg.handle.collected.stdout, leg.cursor, leg.carry);
      leg.cursor = read.next;
      leg.carry = read.carry;
      if (read.text === "") return false;
      return absorb(leg, read.text);
    };

    /**
     * Fold in whatever one child left after exiting.
     *
     * `absorb` holds back a trailing partial line, and a reporter's last line
     * has no newline after it, so without this the final case of a run would be
     * silently dropped.
     * @param leg - the child to flush.
     * @returns whether anything was reported.
     */
    const flush = (leg: Leg): boolean => {
      if (leg.pending === "") return false;
      const tail = leg.pending;
      leg.pending = "";
      return absorb(leg, `${tail}\n`);
    };

    const refresh = (): void => {
      entry.run = progressOf(base, live(), elapsed());
    };

    const settle = (phase: RunPhase, status: RunProgress["status"], message?: string): void => {
      const elapsedMs = elapsed();
      const merged = live();
      entry.run = {
        ...progressOf(base, merged, elapsedMs),
        status,
        phase,
        elapsedMs,
        series: seriesOf(merged.cases, elapsedMs),
        ...(phase === "running" ? {} : { finishedAt: new Date(now()).toISOString() }),
        ...(message === undefined ? {} : { message }),
      };
      entry.controller = undefined;
    };

    /**
     * The runner's name as a message spells it.
     * @param plan - the side being named.
     * @returns the runner's label.
     */
    const labelOf = (plan: RunnerPlan): string => (plan.runner === "go" ? "go test" : "vitest");

    /**
     * A failed side's message, labelled when the round had more than one side.
     *
     * A single-runner round keeps the message unlabelled: the reader is looking
     * at that runner's panel, and the old copy named it only when it had to.
     * @param failure - the side and its reason.
     * @param sideCount - how many plans the round had.
     * @returns the message line the run carries.
     */
    const failureMessage = (failure: FailedLeg, sideCount: number): string =>
      sideCount > 1 ? `${labelOf(failure.plan)}: ${failure.message}` : failure.message;

    /**
     * The explanation a child that produced no result leaves.
     *
     * The stderr tail is the only thing the reader can act on (a config error, a
     * missing binary, a crash); without one, the run says which runner stayed
     * silent.
     * @param leg - the child that reported nothing.
     * @returns the message.
     */
    const missingReportMessage = (leg: Leg): string => {
      const stderr = readStream(leg.handle.collected.stderr).trim();
      if (stderr !== "") return stderr.split("\n").slice(-8).join("\n");
      return `${labelOf(leg.plan)} produced no report`;
    };

    /**
     * The settled text one child left, or undefined when it left none.
     *
     * Where the text lives is the plan's contract: a file reporter writes it to
     * the temp path when it exits, while `go test -json` streams it on stdout,
     * where the live half has already read it.
     * @param leg - the child that exited.
     * @param exitCode - its exit code.
     * @returns the text, or undefined when the child produced no report.
     */
    const settledTextOf = async (leg: Leg, exitCode: number | null): Promise<string | undefined> => {
      if (leg.plan.report === "file") {
        try {
          return await readFile(outputFile, "utf8");
        } catch {
          return undefined;
        }
      }
      const raw = readStream(leg.handle.collected.stdout);
      // A stream reporter that printed nothing and exited non-zero never
      // reported either; treating its empty stream as a suite with no tests
      // would turn a crash into a reading.
      if (raw.trim() === "" && exitCode !== null && exitCode !== 0) return undefined;
      return raw;
    };

    try {
      // A scoped run needs a board to patch. This process may have none of its
      // own (a restart, a new session on a workspace nobody ran here), and in
      // that case the board on disk is the only one there is.
      if (scope.kind === "file" && entry.snapshot === undefined && options.restore !== undefined) {
        try {
          const restored = await options.restore(workspace);
          if (restored?.snapshot !== undefined) entry.snapshot = restored.snapshot;
          if (entry.log === undefined && restored?.log !== undefined) entry.log = restored.log;
        } catch {
          // A cache read that fails is a run without a base, not a failed run.
        }
      }

      plans =
        options.plan === undefined
          ? [
              vitestRunner({
                argv: buildVitestArgv({ workspace, scope, outputFile }),
                cwd: workspace,
                livePaths: { root: "", projects: [] },
              }),
            ]
          : normalizePlans(await options.plan({ workspace, scope, outputFile }));

      if (controller.signal.aborted) {
        settle("cancelled", "cancelled");
        return;
      }
      if (plans.length === 0) {
        settle(
          "error",
          "error",
          scope.kind === "file" ? `no runner covers ${scope.path}` : "no runner for this workspace",
        );
        return;
      }

      for (const plan of plans) {
        try {
          const handle = options.subprocess.spawn({
            argv: plan.argv,
            cwd: plan.cwd,
            stdio: {
              // A test run must never wait on input: a prompt with no stdin is a
              // hang, and a hang is indistinguishable from a slow suite.
              stdin: "ignore",
              stdout: { collect: { maxBytes: MAX_STREAM_BYTES } },
              stderr: { collect: { maxBytes: MAX_STREAM_BYTES } },
            },
            graceMs: GRACE_MS,
            signal: controller.signal,
          });
          legs.push({
            plan,
            handle,
            state: createRunnerRunState(),
            projectRoots: new Map(plan.livePaths.projects.map(project => [project.name, project.directory])),
            live: { cases: [], failures: [], files: new Set() },
            pending: "",
            cursor: 0,
            carry: EMPTY_BUFFER,
          });
        } catch (error) {
          legFailures.push({ plan, message: error instanceof Error ? error.message : String(error) });
        }
      }
      if (legs.length === 0) {
        settle(
          "error",
          "error",
          legFailures.map(failure => failureMessage(failure, plans.length)).join("\n"),
        );
        return;
      }

      // The streams are read while the children run, not after they exit: the
      // host collects a pipe and exposes an offset read, so polling it is what
      // makes a case visible to a polling client before the suite is over. One
      // timer drains every side; the last read after `done` picks up whatever
      // landed between the final poll and the exit.
      const poll = setInterval(() => {
        let changed = false;
        for (const leg of legs) {
          if (drain(leg)) changed = true;
        }
        if (changed) refresh();
      }, STREAM_POLL_MS);

      let outcomes: ({ ok: true; exitCode: number | null } | { ok: false; error: unknown })[];
      try {
        outcomes = await Promise.all(
          legs.map(leg =>
            leg.handle.done.then(
              value => ({ ok: true as const, exitCode: value.exitCode }),
              error => ({ ok: false as const, error }),
            ),
          ),
        );
      } finally {
        clearInterval(poll);
      }

      for (const leg of legs) {
        drain(leg);
        flush(leg);
      }
      refresh();

      if (controller.signal.aborted) {
        settle("cancelled", "cancelled");
        return;
      }

      const settled: SettledLeg[] = [];
      for (let index = 0; index < legs.length; index += 1) {
        const leg = legs[index];
        const outcome = outcomes[index];
        if (leg === undefined || outcome === undefined) continue;
        if (!outcome.ok) {
          legFailures.push({
            plan: leg.plan,
            message: outcome.error instanceof Error ? outcome.error.message : String(outcome.error),
          });
          continue;
        }
        const raw = await settledTextOf(leg, outcome.exitCode);
        if (raw === undefined) {
          legFailures.push({ plan: leg.plan, message: missingReportMessage(leg) });
          continue;
        }
        try {
          settled.push({ plan: leg.plan, result: leg.plan.final(raw, contextOf(leg)), exitCode: outcome.exitCode });
        } catch (error) {
          legFailures.push({
            plan: leg.plan,
            message: error instanceof Error ? error.message : String(error),
          });
        }
      }

      // Nothing reported at all: this is the run that broke, not a board with
      // no rows. A single runner keeps its own wording; a mixed round names
      // every side that failed.
      if (settled.length === 0) {
        settle("error", "error", legFailures.map(failure => failureMessage(failure, plans.length)).join("\n"));
        return;
      }

      const merged = mergeSnapshots(
        settled.map(leg => ({ runner: leg.plan.runner, snapshot: leg.result.snapshot })),
      );
      if (merged === undefined) {
        settle("error", "error", "no runner reported test results");
        return;
      }
      // A package that did not compile has no rows to paint, so its attribution
      // is the message: the packages that did build keep their readings (the
      // `go` reporter does not stop the rest of the run for one broken package).
      // It also counts as a reading of its own: when every package failed to
      // build the board is empty by fact, and "no test results" would hide the
      // compiler's explanation.
      const buildFailures = settled.flatMap(leg => leg.result.buildFailures ?? []);
      // A report with no results for the scope is not a reading. It means the
      // runner collected nothing to run: a filter that matched no file, a file
      // deleted between the click and the run, a config that now excludes it.
      // Taking it as an empty result would wipe the board and cache a "0 用例"
      // run the reader can only mistake for a broken panel, so the run is
      // reported as an error and the board keeps the reading it had.
      if (!coversScope(merged, scope) && buildFailures.length === 0) {
        const labels = [...new Set(settled.map(leg => labelOf(leg.plan)))];
        const label = labels.length === 1 ? (labels[0] as string) : "the runners";
        const message =
          scope.kind === "file"
            ? `${label} reported no test results for ${scope.path}`
            : `${label} reported no test results`;
        settle(
          "error",
          "error",
          [message, ...legFailures.map(failure => failureMessage(failure, plans.length))].join("\n"),
        );
        return;
      }
      if (controller.signal.aborted) {
        settle("cancelled", "cancelled");
        return;
      }

      entry.snapshot = scope.kind === "file" ? mergeScoped(entry.snapshot, merged, scope.path) : merged;

      const exitFailed = settled.some(leg => leg.exitCode !== null && leg.exitCode !== 0);
      const failed =
        runFailed(merged, exitFailed ? 1 : 0) || buildFailures.length > 0 || legFailures.length > 0;
      const messageParts = [
        ...buildFailures.map(failure => `go test could not build ${failure.package}`),
        ...legFailures.map(failure => failureMessage(failure, plans.length)),
      ];
      settle(
        "finished",
        failed ? "failed" : "passed",
        messageParts.length === 0 ? undefined : messageParts.join("\n"),
      );
      // A full run is the new story. A scoped rerun is a patch to the current
      // one: the board's rows come from the merged snapshot, and the chart's
      // story is the full run with the rerun's verdicts folded in, so a fixed
      // file stops painting the chart red. The first run of either scope becomes
      // the log because there is nothing older to preserve.
      if (scope.kind === "all" || entry.log === undefined) entry.log = entry.run;
      else entry.log = patchLog(entry.log, merged, scope.path);
      // Both halves are defined here: the snapshot was just assigned and
      // `settle` just wrote the run. The callback is invoked synchronously so a
      // caller that reads the board in the same tick sees the same result the
      // cache is about to hold.
      if (entry.snapshot !== undefined && entry.run !== undefined) {
        options.onSettled?.(workspace, {
          snapshot: entry.snapshot,
          run: entry.run,
          ...(entry.log === undefined ? {} : { log: entry.log }),
        });
      }
    } catch (error) {
      settle("error", "error", error instanceof Error ? error.message : String(error));
    } finally {
      // The report is megabytes of JSON nobody reads twice, and a leaked file per
      // run would accumulate in the system temp directory forever.
      await rm(outputFile, { force: true });
      for (const plan of plans) await plan.cleanup?.();
    }
  }

  return {
    getState(workspace) {
      const entry = entries.get(workspace);
      if (entry === undefined) return {};
      return {
        ...(entry.snapshot === undefined ? {} : { snapshot: entry.snapshot }),
        ...(entry.run === undefined ? {} : { run: entry.run }),
        ...(entry.log === undefined ? {} : { log: entry.log }),
      };
    },

    start(workspace, scope) {
      const entry = entryOf(workspace);
      if (entry.run?.phase === "running") return { ok: false, error: "busy" };
      const runId = `run-${now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      const done = execute(workspace, scope, runId, entry);
      return { ok: true, runId, done };
    },

    cancel(workspace) {
      const entry = entries.get(workspace);
      const controller = entry?.controller;
      if (controller === undefined) return false;
      controller.abort();
      return true;
    },
  };
}
