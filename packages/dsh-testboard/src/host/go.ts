/**
 * The Go seam: `go test -json` in, the board's events and snapshot out.
 *
 * `test2json` streams one JSON object per line and names tests, not files: an
 * event carries the package's import path and the test's name, and the board
 * keys rows on workspace-relative test files. Two mappings bridge that gap, and
 * both are built from the workspace rather than from the stream:
 *
 * - a package's import path becomes the directory its `go.mod` module covers;
 * - a test's name becomes the `_test.go` file whose `func Test…` declares it.
 *
 * Subtest events (`TestSub/bad`) name no file either; they inherit their
 * parent's declaration, and their own `file:line:` output is the precise
 * position when there is one.
 *
 * Everything here is pure. The file reads the mapping needs arrive through the
 * context, so the whole parser can be pinned against recorded event streams.
 */
import { posix } from "node:path";

import {
  packageNameOf,
  type TestCase,
  type TestFile,
  type TestPackage,
  type TestSnapshot,
  type TestStatus,
} from "../client/model.ts";

/** Bumped when the emitted snapshot's shape changes. */
const SNAPSHOT_VERSION = 2;

/**
 * One module the run covers, as its `go.mod` declares it.
 *
 * A `go.work` workspace lists several; this round the caller resolves the
 * single module the run happens in. The parser already takes a list so the
 * multi-module case is a caller change, not a parser change.
 */
export interface GoModule {
  /** Module path from `go.mod`'s first directive, e.g. `example.com/app/backend`. */
  readonly path: string;
  /** Absolute directory holding that `go.mod`. */
  readonly root: string;
}

/**
 * Read the module path from a `go.mod`'s text.
 *
 * The module directive is the only line needed: every package import path in
 * the run starts with it, and stripping it leaves the directory under the
 * module root.
 * @param goModText - the file's full text.
 * @returns the module path, or undefined when the file has no directive.
 */
export function modulePathOf(goModText: string): string | undefined {
  const match = /^\s*module\s+("[^"]+"|\S+)/mu.exec(goModText);
  const token = match?.[1];
  if (token === undefined) return undefined;
  return token.startsWith('"') ? token.slice(1, -1) : token;
}

/** Where one declared test function lives. */
export interface GoDeclaredTest {
  /** Workspace-relative path of the `_test.go` file. */
  readonly file: string;
  /** 1-based line of the `func` declaration. */
  readonly line: number;
}

/** A package's declarations by test function name. */
export type GoDeclarations = ReadonlyMap<string, GoDeclaredTest>;

/**
 * Everything the parser may consult besides the event stream itself.
 *
 * `fileTextOf` and `testFilesOf` are the two file reads the name→file mapping
 * needs. They are injected rather than done here so a test can hand over a
 * package without a disk and a caller can decide where its reads come from.
 */
export interface GoParseContext {
  /** Workspace the run happened in; recorded on the snapshot and stripped from paths. */
  readonly workspace: string;
  /** Modules the run's packages may belong to. */
  readonly modules: readonly GoModule[];
  /** One workspace-relative file's text. */
  readonly fileTextOf?: (path: string) => string | undefined;
  /** Workspace-relative paths of one directory's `_test.go` files. */
  readonly testFilesOf?: (dir: string) => readonly string[];
  /**
   * Where declaration tables are kept between calls.
   *
   * A live run parses many chunks of the same packages, and scanning their
   * test files per chunk would put the same disk reads behind every poll.
   * Omitted means the tables are cached against this context object instead;
   * a caller that builds a fresh context per chunk must pass this map to keep
   * the scans shared.
   */
  readonly declarations?: Map<string, GoDeclarations>;
  /** ISO stamp to record; omitted means the snapshot carries none. */
  readonly generatedAt?: string;
  /** Measured elapsed time; omitted means the header derives its own estimate. */
  readonly wallClockMs?: number;
}

/** One location a test's output named, before it is matched to a declaration. */
interface CapturedLocation {
  readonly file: string;
  readonly line: number;
}

/** A test that has printed a failure location, and whether it was an error line. */
interface CapturedTrace extends CapturedLocation {
  readonly error: boolean;
}

/**
 * State a live parse carries between chunks.
 *
 * A parent's aggregate `fail` arrives after its subtests, but a chunk boundary
 * may fall between them. Without the names seen so far, the parent's event
 * would be emitted as a second case for the same file, which is the one
 * double-count this parser exists to avoid.
 */
export interface GoLiveState {
  /** Every test name seen per package. */
  readonly names: Map<string, Set<string>>;
  /** The best `file:line:` each running test has printed. */
  readonly traces: Map<string, CapturedTrace>;
  /** Failure text each running test has printed, in order. */
  readonly messages: Map<string, string[]>;
}

/**
 * Allocate the state one live run needs.
 * @returns empty maps, to be passed as {@link GoLiveContext.live}.
 */
export function createGoLiveState(): GoLiveState {
  return { names: new Map(), traces: new Map(), messages: new Map() };
}

/** A live parse's context: the shared parse context plus the run's state. */
export interface GoLiveContext extends GoParseContext {
  readonly live: GoLiveState;
}

/** One case the stream reported as finished. */
export interface GoCaseEvent {
  readonly kind: "case";
  readonly path: string;
  readonly name: string;
  readonly status: TestStatus;
  readonly durationMs: number;
  /** The runner's failure text, when this case failed. */
  readonly message?: string;
}

/** One failing case, so the live failure feed can mark it. */
export interface GoFailureEvent {
  readonly kind: "failure";
  readonly path: string;
  readonly name: string;
}

export type GoLiveEvent = GoCaseEvent | GoFailureEvent;

/** One package that did not compile. */
export interface GoBuildFailure {
  /** Import path of the package `go test` could not build. */
  readonly package: string;
  /** The compiler's output, header and tally lines dropped. */
  readonly message: string;
}

/**
 * The Go run's snapshot, plus the compile failures a snapshot cannot hold.
 *
 * `statusSource` is `"go"` rather than the vitest value; the client's union
 * gains it in the seam slice that ships this parser. `buildFailures` is the
 * attribution design B asks for: a package that did not build contributes no
 * cases, so the engine lists it on the run instead of inventing a test row for
 * it, and every other package's readings survive.
 */
export interface GoSnapshot extends Omit<TestSnapshot, "statusSource"> {
  readonly statusSource: "go";
  readonly buildFailures: readonly GoBuildFailure[];
}

/** One event of the stream, as much of it as this package reads. */
interface GoEvent {
  readonly action: string;
  readonly package: string;
  readonly test?: string;
  readonly elapsed?: number;
  readonly output?: string;
  readonly outputIsError?: boolean;
  readonly failedBuild?: string;
}

/**
 * Read a chunk of `test2json` output.
 *
 * Lines are complete: the caller holds back a trailing partial read, the way
 * the verbose reporter's own reader does, because a JSON object split across
 * two reads cannot be recovered from half of it. A line that is not an event is
 * skipped rather than thrown: the stream is a child process's stdout, and one
 * stray line must cost one event, not the board.
 * @param chunk - zero or more newline-terminated JSON lines.
 * @returns the events, in stream order.
 */
function readEvents(chunk: string): GoEvent[] {
  const events: GoEvent[] = [];
  for (const line of chunk.split("\n")) {
    const trimmed = line.trim();
    if (trimmed === "") continue;
    let parsed: unknown;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      continue;
    }
    if (typeof parsed !== "object" || parsed === null) continue;
    const record = parsed as Record<string, unknown>;
    const action = record["Action"];
    const packagePath = record["Package"];
    if (typeof action !== "string" || typeof packagePath !== "string") continue;
    const test = record["Test"];
    const elapsed = record["Elapsed"];
    const output = record["Output"];
    const outputType = record["OutputType"];
    const failedBuild = record["FailedBuild"];
    events.push({
      action,
      package: packagePath,
      ...(typeof test === "string" ? { test } : {}),
      ...(typeof elapsed === "number" && Number.isFinite(elapsed) ? { elapsed } : {}),
      ...(typeof output === "string" ? { output } : {}),
      ...(outputType === "error" ? { outputIsError: true } : {}),
      ...(typeof failedBuild === "string" ? { failedBuild } : {}),
    });
  }
  return events;
}

/**
 * Rewrite an absolute path as a workspace-relative one.
 *
 * Same contract as the vitest seam's: forward slashes on every platform, and a
 * path outside the workspace is kept whole rather than guessed at.
 * @param raw - the absolute path.
 * @param workspace - the run's workspace.
 * @returns the relative path.
 */
function toRelativePath(raw: string, workspace: string): string {
  const normalized = raw.split("\\").join("/");
  const root = workspace.split("\\").join("/").replace(/\/+$/u, "");
  if (normalized === root) return "";
  if (normalized.startsWith(`${root}/`)) return normalized.slice(root.length + 1);
  return normalized;
}

/**
 * The workspace-relative directory one package's files sit in.
 *
 * The import path carries the module path as its prefix, so the rest of it is
 * the directory under the module root. A package outside every declared module
 * (a module the caller failed to resolve) keeps its import path as the
 * directory: an unopenable row is better than a dropped reading, and the path
 * says exactly which package's numbers are unplaced.
 * @param packagePath - the package's import path.
 * @param modules - the modules the run covers, longest path first.
 * @param workspace - the run's workspace.
 * @returns the directory, `""` for a package at the workspace root.
 */
function directoryOfPackage(
  packagePath: string,
  modules: readonly GoModule[],
  workspace: string,
): string {
  for (const module of modules) {
    if (packagePath === module.path) return toRelativePath(module.root, workspace);
    if (packagePath.startsWith(`${module.path}/`)) {
      const root = toRelativePath(module.root, workspace);
      return posix.join(root, packagePath.slice(module.path.length + 1));
    }
  }
  return packagePath;
}

/** The modules, longest path first, so a nested module wins over its parent. */
function bySpecificity(modules: readonly GoModule[]): GoModule[] {
  return [...modules].sort((left, right) => right.path.length - left.path.length);
}

/**
 * A top-level test, fuzz or benchmark function declaration.
 *
 * Exported because a file-scoped `go test -run` filter (runners.ts) builds its
 * alternation from this same rule: a filter that disagreed with the table would
 * drop a case the parser had already placed.
 */
export const TEST_DECLARATION_PATTERN = /^func\s+(Test\w*|Fuzz\w*|Benchmark\w*)\s*\(/u;

/**
 * Declaration tables cached against a context that did not bring its own map.
 *
 * A WeakMap keeps the table with the context it describes: a caller that keeps
 * one context per run pays for one scan per package, and a caller that drops
 * the context drops its tables with it.
 */
const CONTEXT_DECLARATIONS = new WeakMap<GoParseContext, Map<string, GoDeclarations>>();

/**
 * Allocate or find the declaration cache a context uses.
 * @param ctx - the parse context.
 * @returns the map to read and fill.
 */
function declarationsCacheOf(ctx: GoParseContext): Map<string, GoDeclarations> {
  if (ctx.declarations !== undefined) return ctx.declarations;
  const existing = CONTEXT_DECLARATIONS.get(ctx);
  if (existing !== undefined) return existing;
  const created = new Map<string, GoDeclarations>();
  CONTEXT_DECLARATIONS.set(ctx, created);
  return created;
}

/**
 * One package's test declarations, scanning its files at most once.
 *
 * Go rejects two top-level functions of the same name in a package, so a name
 * identifies its file and line uniquely; that is what makes the reverse lookup
 * safe. The first declaration wins if a file is malformed.
 * @param dir - the package's workspace-relative directory.
 * @param ctx - the parse context.
 * @returns test function name → file and line.
 */
function declarationsOf(dir: string, ctx: GoParseContext): GoDeclarations {
  const cache = declarationsCacheOf(ctx);
  const cached = cache.get(dir);
  if (cached !== undefined) return cached;

  const table = new Map<string, GoDeclaredTest>();
  for (const file of ctx.testFilesOf?.(dir) ?? []) {
    const text = ctx.fileTextOf?.(file);
    if (text === undefined) continue;
    const lines = text.split("\n");
    for (let index = 0; index < lines.length; index += 1) {
      const match = TEST_DECLARATION_PATTERN.exec(lines[index] ?? "");
      const name = match?.[1];
      if (name === undefined || table.has(name)) continue;
      table.set(name, { file, line: index + 1 });
    }
  }
  cache.set(dir, table);
  return table;
}

/**
 * The `file:line:` a test's output printed, when it printed one.
 *
 * Failure detail is indented under the test name and starts with the source
 * position `go test` recorded. A line without that shape (the `=== RUN` frame,
 * a bare log) names no position and is not one.
 */
const LOCATION = /^\s*(\S+\.go):(\d+):/u;

/**
 * Read a source position out of one output line.
 * @param output - the line's text.
 * @returns the position, or undefined when the line names none.
 */
function capturedOf(output: string): CapturedLocation | undefined {
  const match = LOCATION.exec(output);
  const file = match?.[1];
  const line = match?.[2];
  if (file === undefined || line === undefined) return undefined;
  return { file, line: Number.parseInt(line, 10) };
}

/** The last path segment of a path, which is how Go's output names a file. */
function baseNameOf(file: string): string {
  const segments = file.split(/[\\/]/u);
  return segments[segments.length - 1] ?? file;
}

/** Where one case's row points in the source tree. */
interface CasePlacement {
  readonly path: string;
  readonly line: number;
}

/**
 * Place one case on its file and line.
 *
 * The declaration is authoritative for the file: a failure raised inside a
 * helper reports the helper's position, and highlighting that line under a row
 * whose file is the test file would point into different source. The trace's
 * own line is used only when it belongs to the declared file, where it is the
 * precise position (`TestSub/bad` reports the `t.Run` line, not the `func`).
 *
 * When the scan missed the declaration (a generated file, an unreadable one),
 * the trace is the only evidence left; without either, the path says the
 * declaration is unknown rather than dropping a reading the suite produced.
 * @param name - the test's full name, subtests included.
 * @param dir - the package's directory.
 * @param declarations - the package's table.
 * @param trace - what the output named, when anything did.
 * @returns the workspace-relative file and 1-based line.
 */
function placeCaseOf(
  name: string,
  dir: string,
  declarations: GoDeclarations,
  trace: CapturedLocation | undefined,
): CasePlacement {
  const declared = declarations.get(baseNameOfTest(name));
  if (declared === undefined) {
    return trace === undefined
      ? { path: posix.join(dir, "unknown_test.go"), line: 0 }
      : { path: posix.join(dir, trace.file), line: trace.line };
  }
  if (trace === undefined) return { path: declared.file, line: declared.line };
  const precise = baseNameOf(trace.file) === baseNameOf(declared.file) ? trace.line : declared.line;
  return { path: declared.file, line: precise };
}

/**
 * The runner's elapsed figure for one case, in milliseconds.
 *
 * `test2json` reports seconds as a float; the board stores milliseconds.
 * @param event - the terminal event.
 * @returns the rounded duration.
 */
function durationOf(event: GoEvent): number {
  return Math.round((event.elapsed ?? 0) * 1000);
}

/** The top-level function a test's name belongs to; a subtest keeps its parent's. */
function baseNameOfTest(name: string): string {
  const slash = name.indexOf("/");
  return slash === -1 ? name : name.slice(0, slash);
}

/**
 * Whether a name is a parent whose own event aggregates its subtests.
 *
 * Go reports `TestSub` again after `TestSub/bad` fails, and that second event
 * would draw a red row for a function the reader never runs alone. The test is
 * structural: if any other name extends this one with `/`, this one is the
 * aggregate.
 * @param name - the test's name.
 * @param names - every test name the package reported.
 * @returns true when the name is an aggregate.
 */
function isAggregate(name: string, names: ReadonlySet<string>): boolean {
  const prefix = `${name}/`;
  for (const other of names) {
    if (other.startsWith(prefix)) return true;
  }
  return false;
}

/** The map key for one package's test, which must not collide across packages. */
const KEY_SEPARATOR = "\u0000";

/**
 * Fold one event's output into the per-test traces.
 *
 * The first error line wins: it is where the test said the problem is. A frame
 * line is kept only until an error line replaces it, because `=== RUN` and
 * `--- FAIL` carry no position and a log line's position is the log's, not the
 * failure's.
 * @param key - the package and test key.
 * @param event - the output event.
 * @param traces - the trace map to update.
 * @param messages - the message map to update.
 */
function absorbOutput(
  key: string,
  event: GoEvent,
  traces: Map<string, CapturedTrace>,
  messages: Map<string, string[]>,
): void {
  const text = event.output;
  if (text === undefined) return;
  const captured = capturedOf(text);
  if (captured !== undefined) {
    const previous = traces.get(key);
    if (previous === undefined || (event.outputIsError === true && !previous.error)) {
      traces.set(key, { ...captured, error: event.outputIsError === true });
    }
  }
  if (event.outputIsError === true) {
    const trimmed = text.trim();
    if (trimmed !== "") {
      const lines = messages.get(key);
      if (lines === undefined) messages.set(key, [trimmed]);
      else lines.push(trimmed);
    }
  }
}

/**
 * Build one case's status from the terminal action.
 * @param action - the event's action.
 * @returns the board's status.
 */
function statusOf(action: string): TestStatus | undefined {
  if (action === "pass") return "passed";
  if (action === "fail") return "failed";
  if (action === "skip") return "skipped";
  return undefined;
}

/**
 * Read one chunk of a running `go test -json` as live events.
 *
 * The chunk must hold complete lines; the caller holds back a trailing partial
 * read and re-sends it once the newline arrives. The state in `ctx.live`
 * accumulates across chunks, which is what lets a parent's aggregate event be
 * recognised even when its subtests arrived in an earlier chunk.
 * @param chunk - zero or more newline-terminated JSON lines.
 * @param ctx - workspace mapping plus the run's live state.
 * @returns the cases that finished in this chunk, in stream order.
 */
export function parseGoLive(chunk: string, ctx: GoLiveContext): GoLiveEvent[] {
  const events = readEvents(chunk);
  const modules = bySpecificity(ctx.modules);
  const emitted: GoLiveEvent[] = [];

  for (const event of events) {
    const test = event.test;
    if (test === undefined) continue;
    const key = `${event.package}${KEY_SEPARATOR}${test}`;
    let names = ctx.live.names.get(event.package);
    if (names === undefined) {
      names = new Set();
      ctx.live.names.set(event.package, names);
    }
    names.add(test);

    if (event.action === "output") {
      absorbOutput(key, event, ctx.live.traces, ctx.live.messages);
      continue;
    }

    const status = statusOf(event.action);
    if (status === undefined) continue;
    if (isAggregate(test, names)) continue;

    const dir = directoryOfPackage(event.package, modules, ctx.workspace);
    const place = placeCaseOf(test, dir, declarationsOf(dir, ctx), ctx.live.traces.get(key));
    const messages = ctx.live.messages.get(key);
    const message = status === "failed" && messages !== undefined ? messages.join("\n") : undefined;
    emitted.push({
      kind: "case",
      path: place.path,
      name: test,
      status,
      durationMs: durationOf(event),
      ...(message === undefined || message === "" ? {} : { message }),
    });
    if (status === "failed") emitted.push({ kind: "failure", path: place.path, name: test });
  }

  return emitted;
}

/**
 * Read a finished `go test -json` stream as the board's snapshot.
 *
 * The whole stream is available, so the two things a live parse must remember
 * are recomputed here: every test name per package (to drop parent aggregates)
 * and every test's output (to place failures on the line they named).
 *
 * A package that failed to compile contributes no cases; its compiler output is
 * returned as a build failure instead, and every other package's readings stay.
 * @param raw - the child's collected stdout.
 * @param ctx - workspace mapping and the file reads the mapping needs.
 * @returns the snapshot, with files sorted by path and cases by line.
 */
export function parseGoFinal(raw: string, ctx: GoParseContext): GoSnapshot {
  const events = readEvents(raw);
  const modules = bySpecificity(ctx.modules);

  const namesByPackage = new Map<string, Set<string>>();
  const traces = new Map<string, CapturedTrace>();
  const messages = new Map<string, string[]>();
  const packageOutput = new Map<string, string[]>();
  for (const event of events) {
    if (event.test === undefined) {
      if (event.output !== undefined) {
        const lines = packageOutput.get(event.package);
        if (lines === undefined) packageOutput.set(event.package, [event.output]);
        else lines.push(event.output);
      }
      continue;
    }
    let names = namesByPackage.get(event.package);
    if (names === undefined) {
      names = new Set();
      namesByPackage.set(event.package, names);
    }
    names.add(event.test);
    if (event.action === "output") {
      absorbOutput(`${event.package}${KEY_SEPARATOR}${event.test}`, event, traces, messages);
    }
  }

  const byGroup = new Map<string, Map<string, TestCase[]>>();
  for (const event of events) {
    const test = event.test;
    if (test === undefined) continue;
    const status = statusOf(event.action);
    if (status === undefined) continue;
    const names = namesByPackage.get(event.package);
    if (names !== undefined && isAggregate(test, names)) continue;

    const dir = directoryOfPackage(event.package, modules, ctx.workspace);
    const key = `${event.package}${KEY_SEPARATOR}${test}`;
    const place = placeCaseOf(test, dir, declarationsOf(dir, ctx), traces.get(key));
    const failure = status === "failed" ? (messages.get(key) ?? []).join("\n") : "";
    const entry: TestCase = {
      path: place.path,
      name: test,
      line: place.line,
      status,
      durationMs: durationOf(event),
      ...(failure === "" ? {} : { message: failure }),
    };

    const groupName = packageNameOf(place.path);
    let files = byGroup.get(groupName);
    if (files === undefined) {
      files = new Map();
      byGroup.set(groupName, files);
    }
    const cases = files.get(place.path);
    if (cases === undefined) files.set(place.path, [entry]);
    else cases.push(entry);
  }

  const packages: TestPackage[] = [...byGroup.entries()]
    .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
    .map(([name, files]) => ({
      name,
      files: [...files.entries()]
        .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
        .map(([path, cases]): TestFile => ({
          path,
          cases: cases.sort((left, right) =>
            left.line !== right.line
              ? left.line - right.line
              : left.name < right.name
                ? -1
                : left.name > right.name
                  ? 1
                  : 0,
          ),
        })),
    }));

  const buildFailures: GoBuildFailure[] = [];
  const seenBuild = new Set<string>();
  for (const event of events) {
    const failed = event.failedBuild;
    if (failed === undefined || seenBuild.has(failed)) continue;
    seenBuild.add(failed);
    buildFailures.push({ package: failed, message: compilerMessageOf(packageOutput.get(failed) ?? []) });
  }

  return {
    version: SNAPSHOT_VERSION,
    statusSource: "go",
    packages,
    workspace: ctx.workspace,
    buildFailures,
    ...(ctx.generatedAt === undefined ? {} : { generatedAt: ctx.generatedAt }),
    ...(ctx.wallClockMs === undefined ? {} : { wallClockMs: ctx.wallClockMs }),
  };
}

/**
 * The readable part of a failed build's output.
 *
 * `go test` brackets the compiler's lines with a `# package` header and a
 * `FAIL … [build failed]` tally. Neither says why the build failed, and the
 * message is shown on the run, where the header would only repeat the package
 * the run already names.
 * @param lines - the package's output lines, in stream order.
 * @returns the compiler's lines, joined; empty when only brackets were printed.
 */
function compilerMessageOf(lines: readonly string[]): string {
  const kept: string[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === "" || trimmed.startsWith("# ") || trimmed.startsWith("FAIL")) continue;
    kept.push(trimmed);
  }
  return kept.join("\n");
}
