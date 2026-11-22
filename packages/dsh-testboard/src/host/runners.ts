/**
 * The runner seam: one round of tests, whoever runs them.
 *
 * The board does not care whether a suite is vitest or `go test`; it cares what
 * the run prints while it goes and what it leaves behind. This module turns each
 * runner into that same two-sided contract:
 *
 * - a {@link RunnerPlan} says what to spawn (argv, cwd, cleanup), where the
 *   authoritative result comes from (`report`), how a live chunk maps to rows
 *   (`live`), and how the settled raw result becomes a snapshot (`final`);
 * - {@link resolveRunners} probes a workspace, and {@link selectRunners}
 *   dispatches a scope to the runner that owns it.
 *
 * Vitest is wrapped, not rewritten: its live and settled parsers are the same
 * functions the engine already trusted, so the seam adds a shape rather than a
 * second implementation. Go delegates to `go.ts`'s test2json parser, and the
 * per-run state (`go`, `goDeclarations`) lives here because a plan must be able
 * to parse many chunks of the same run without rescanning every package.
 */
import { accessSync, constants, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { delimiter, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";

import type { TestSnapshot, TestStatus } from "../client/model.ts";
import type { RunScope } from "../shared.ts";
import {
  createGoLiveState,
  modulePathOf,
  parseGoFinal,
  parseGoLive,
  type GoBuildFailure,
  type GoDeclarations,
  type GoLiveState,
  type GoModule,
  type GoParseContext,
} from "./go.ts";
import { parseVerboseOutput, parseVitestJson } from "./vitest.ts";
import { discoverProjects, resolveVitestBinary, type ProjectDirectory } from "./workspace-packages.ts";

/** What one live chunk says: a case that finished, or a failure mark. */
export interface RunnerCaseEvent {
  readonly kind: "case";
  readonly path: string;
  readonly name: string;
  readonly status: TestStatus;
  readonly durationMs: number;
  /** The runner's failure text, when this case failed. */
  readonly message?: string;
  /**
   * The reporter project the line was printed under, when it named one.
   *
   * Vitest's verbose reporter prints `|name| path > title` and the path is
   * relative to that project's root. The plan knows the names it generated, so
   * the run layer is the only place that can re-root the pair.
   */
  readonly project?: string;
}

/** A failing case as the live failure feed reports it. */
export interface RunnerFailureEvent {
  readonly kind: "failure";
  readonly path: string;
  readonly name: string;
  /** See {@link RunnerCaseEvent.project}. */
  readonly project?: string;
}

export type RunnerLiveEvent = RunnerCaseEvent | RunnerFailureEvent;

/**
 * One run's mutable parse state.
 *
 * Go needs memory across chunks: the names seen so far let its parser drop a
 * parent's aggregate event even when its subtests arrived in an earlier read,
 * and the declaration tables must survive the whole run so each package is
 * scanned once. Vitest needs neither, so the fields simply go unused there.
 */
export interface RunnerRunState {
  readonly go: GoLiveState;
  readonly goDeclarations: Map<string, GoDeclarations>;
}

/**
 * Allocate the state one run's live parses share.
 * @returns empty maps, passed through {@link RunnerContext.state}.
 */
export function createRunnerRunState(): RunnerRunState {
  return { go: createGoLiveState(), goDeclarations: new Map() };
}

/** Everything a runner may consult besides the raw result itself. */
export interface RunnerContext {
  /** Workspace the run is happening in. */
  readonly workspace: string;
  /** The state this run's chunks accumulate into. */
  readonly state: RunnerRunState;
  /** File text by workspace-relative path, for placing cases on lines. */
  readonly fileTextOf?: (path: string) => string | undefined;
  /** Workspace-relative paths of one directory's `_test.go` files. */
  readonly testFilesOf?: (dir: string) => readonly string[];
  /** ISO stamp to record on the snapshot. */
  readonly generatedAt?: string;
  /** Measured elapsed time, replacing the header's own estimate. */
  readonly wallClockMs?: number;
}

/** A settled run: the board, plus what a snapshot cannot hold. */
export interface RunnerResult {
  readonly snapshot: TestSnapshot;
  /** Packages that did not compile; the run layer names them on the run. */
  readonly buildFailures?: readonly GoBuildFailure[];
}

/** Where a live reporter's printed paths sit in the workspace. */
export interface RunnerLivePaths {
  /** Workspace-relative directory an unnamed project prints from. */
  readonly root: string;
  /** Generated project names and the workspace-relative directory each prints from. */
  readonly projects: readonly { readonly name: string; readonly directory: string }[];
}

/**
 * One run's process contract.
 *
 * `report` is the one difference the run layer must honour: vitest writes its
 * authoritative JSON to a file when the child exits, while `go test -json`
 * streams it on stdout. The live stream is stdout either way.
 */
export interface RunnerPlan {
  readonly runner: "vitest" | "go";
  readonly argv: readonly string[];
  readonly cwd: string;
  /** Files this plan created outside the workspace; removed when the run ends. */
  readonly cleanup?: () => Promise<void>;
  /** Where the settled result comes from: the child's stdout, or the report file it wrote. */
  readonly report: "stdout" | "file";
  readonly livePaths: RunnerLivePaths;
  /** Read one chunk of the child's stdout. */
  live(chunk: string, ctx: RunnerContext): readonly RunnerLiveEvent[];
  /** Read the settled result. `raw` is stdout for `stdout`, the report text for `file`. */
  final(raw: string, ctx: RunnerContext): RunnerResult;
}

/** What a vitest plan needs once the process itself is planned. */
export interface VitestPlannedRun {
  readonly argv: readonly string[];
  readonly cwd: string;
  readonly cleanup?: () => Promise<void>;
  readonly livePaths: RunnerLivePaths;
}

/**
 * Wrap an already-planned vitest process in the seam.
 *
 * The planning itself stays in run-plan.ts: it owns the monorepo layouts, and a
 * second copy of that logic here would be a second answer to "which config runs
 * this". This function only attaches the two parsers.
 * @param planned - the process the vitest planner produced.
 * @returns the seam's view of one vitest round.
 */
export function vitestRunner(planned: VitestPlannedRun): RunnerPlan {
  return {
    runner: "vitest",
    argv: planned.argv,
    cwd: planned.cwd,
    cleanup: planned.cleanup,
    report: "file",
    livePaths: planned.livePaths,
    live: chunk => parseVerboseOutput(chunk),
    final: (raw, ctx) => ({
      snapshot: parseVitestJson(raw, {
        workspace: ctx.workspace,
        fileTextOf: ctx.fileTextOf,
        generatedAt: ctx.generatedAt,
        wallClockMs: ctx.wallClockMs,
      }),
    }),
  };
}

/** The binary and modules a Go runner is configured with. */
export interface GoRunnerConfig {
  readonly binary: string;
  /** Every module the run may cover, for package-path → directory mapping. */
  readonly modules: readonly GoModule[];
}

/** What the seam is told about one run, before a runner is picked. */
export interface RunnerPlanInput {
  readonly workspace: string;
  readonly scope: RunScope;
}

/** One Go plan: the run, plus the module it executes in. */
export interface GoRunnerPlanInput extends RunnerPlanInput {
  readonly module: GoModule;
  readonly config: GoRunnerConfig;
}

/**
 * A file's top-level test declarations, as the filter `go test -run` accepts.
 *
 * `go test` has no file filter, so a one-file rerun is a package run narrowed to
 * the functions that file declares. The scan mirrors the declaration table in
 * go.ts: the two must agree, or a rerun drops a case the parser would have
 * placed.
 * @param file - absolute path of the `_test.go` file.
 * @returns an anchored alternation of its function names, or `^$` for none.
 */
async function testFilterOf(file: string): Promise<string> {
  const text = await readFile(file, "utf8").catch(() => "");
  const names: string[] = [];
  for (const line of text.split("\n")) {
    const name = /^func\s+(Test\w*|Fuzz\w*|Benchmark\w*)\s*\(/u.exec(line)?.[1];
    if (name !== undefined) names.push(name);
  }
  return names.length === 0 ? "^$" : `^(${names.join("|")})$`;
}

/**
 * Wrap one Go module's process in the seam.
 *
 * A full run executes `./...` from the module root, exactly as the repository's
 * own gate does. A file-scoped run executes the package the file sits in (`.`
 * from that directory) with a `-run` filter built from the file's declarations.
 * @param input - the run, the module and the runner configuration.
 * @returns the seam's view of one Go round.
 */
export async function goRunnerPlan(input: GoRunnerPlanInput): Promise<RunnerPlan> {
  const { workspace, scope, module, config } = input;
  const file = scope.kind === "file" ? resolve(workspace, scope.path) : undefined;
  const cwd = file === undefined ? module.root : dirname(file);
  const argv =
    file === undefined
      ? [config.binary, "test", "-json", "./..."]
      : [config.binary, "test", "-json", "-run", await testFilterOf(file), "."];
  const modules = config.modules;
  const parseContext = (ctx: RunnerContext): GoParseContext => ({
    workspace: ctx.workspace,
    modules,
    declarations: ctx.state.goDeclarations,
    fileTextOf: ctx.fileTextOf,
    testFilesOf: ctx.testFilesOf,
    generatedAt: ctx.generatedAt,
    wallClockMs: ctx.wallClockMs,
  });

  return {
    runner: "go",
    argv,
    cwd,
    // `go test -json` prints workspace-relative paths once the parser maps the
    // package's import path through the modules, so nothing needs re-rooting.
    report: "stdout",
    livePaths: { root: "", projects: [] },
    live: (chunk, ctx) => parseGoLive(chunk, { ...parseContext(ctx), live: ctx.state.go }),
    final: (raw, ctx) => {
      const snapshot = parseGoFinal(raw, parseContext(ctx));
      return { snapshot, buildFailures: snapshot.buildFailures };
    },
  };
}

/** The vitest half of a workspace, as the gate and the dispatcher need it. */
export interface VitestRunnerConfig {
  readonly binary: string;
  /** Members that declare vitest, for file-scope ownership. */
  readonly projects: readonly ProjectDirectory[];
}

/** What a workspace can run. */
export interface ResolvedRunners {
  readonly vitest: VitestRunnerConfig | undefined;
  readonly go: GoRunnerConfig | undefined;
}

/**
 * The `go` binary a PATH would execute.
 *
 * Probed rather than assumed because the gate must not accept a run the host
 * cannot spawn: a `go.mod` without a binary is a reading, not a runner.
 * @param env - the environment to read; defaults to this process's.
 * @returns the absolute binary path, or undefined when PATH has none.
 */
export function goBinaryOnPath(env: NodeJS.ProcessEnv = process.env): string | undefined {
  const names = process.platform === "win32" ? ["go.exe", "go.cmd", "go"] : ["go"];
  const pathValue = env.PATH ?? env.Path ?? "";
  for (const directory of pathValue.split(delimiter)) {
    if (directory === "") continue;
    for (const name of names) {
      const candidate = join(directory, name);
      try {
        if (!statSync(candidate).isFile()) continue;
        accessSync(candidate, constants.X_OK);
        return candidate;
      } catch {
        continue;
      }
    }
  }
  return undefined;
}

/** One `use` directive's directory, quotes stripped. */
function unquote(token: string): string {
  return token.startsWith('"') && token.endsWith('"') ? token.slice(1, -1) : token;
}

/**
 * The module directories a `go.work` file lists.
 *
 * Both the single-line form (`use ./backend`) and the block form
 * (`use (\n ./a\n ./b\n)`) are legal, and comments may follow either. Go resolves
 * these relative to the `go.work` itself, so the caller joins them there.
 * @param text - the `go.work` file's full text.
 * @returns the directories as written, e.g. `./backend`.
 */
export function parseGoWorkUses(text: string): string[] {
  const uses: string[] = [];
  let block = false;
  for (const raw of text.split("\n")) {
    const line = raw.replace(/\/\/.*$/u, "").trim();
    if (line === "") continue;
    if (block) {
      if (line === ")") {
        block = false;
        continue;
      }
      uses.push(unquote(line.split(/\s+/u)[0] ?? ""));
      continue;
    }
    if (/^use\s*\($/u.test(line)) {
      block = true;
      continue;
    }
    const single = /^use\s+(.+)$/u.exec(line);
    if (single !== null) uses.push(unquote(single[1] ?? ""));
  }
  return uses.filter(entry => entry !== "");
}

/**
 * Read one text file, or nothing when it is absent.
 * @param path - absolute path.
 * @returns the text, or undefined.
 */
async function readText(path: string): Promise<string | undefined> {
  try {
    return await readFile(path, "utf8");
  } catch {
    return undefined;
  }
}

/**
 * The Go modules a workspace declares.
 *
 * `go.work` wins when present because it is the multi-module answer: each `use`
 * names a module root and that root's own `go.mod` names the import prefix. A
 * workspace without one is a single module at its root. A module without a
 * readable `go.mod`, and a root with no `go.mod`, contribute nothing.
 * @param workspace - canonical workspace root.
 * @returns the modules the board can map package paths through.
 */
export async function resolveGoModules(workspace: string): Promise<GoModule[]> {
  const work = await readText(join(workspace, "go.work"));
  if (work !== undefined) {
    const modules: GoModule[] = [];
    for (const use of parseGoWorkUses(work)) {
      const root = resolve(workspace, use);
      const text = await readText(join(root, "go.mod"));
      const path = text === undefined ? undefined : modulePathOf(text);
      if (path !== undefined) modules.push({ path, root });
    }
    if (modules.length > 0) return modules;
  }
  const text = await readText(join(workspace, "go.mod"));
  const path = text === undefined ? undefined : modulePathOf(text);
  return path === undefined ? [] : [{ path, root: workspace }];
}

/**
 * Probe a workspace for every runner it could start.
 *
 * Both halves are required for a runner to count: vitest needs its binary
 * (root or member) and Go needs a module plus a `go` on PATH. The gate reads an
 * empty answer as `no-runner` rather than guessing from a config file.
 * @param workspace - canonical workspace root.
 * @param options - an environment override for the PATH probe.
 * @returns the runners, each absent when the workspace cannot run it.
 */
export async function resolveRunners(
  workspace: string,
  options: { readonly env?: NodeJS.ProcessEnv } = {},
): Promise<ResolvedRunners> {
  const projects = await discoverProjects(workspace);
  const binary = await resolveVitestBinary(workspace, projects);
  const goBinary = goBinaryOnPath(options.env);
  const modules = goBinary === undefined ? [] : await resolveGoModules(workspace);
  return {
    vitest: binary === undefined ? undefined : { binary, projects },
    go: goBinary === undefined || modules.length === 0 ? undefined : { binary: goBinary, modules },
  };
}

/** One runner a scope dispatches to. */
export type RunnerSelection =
  | { readonly runner: "vitest"; readonly config: VitestRunnerConfig }
  | { readonly runner: "go"; readonly config: GoRunnerConfig; readonly modules: readonly GoModule[] };

/**
 * Whether a target path sits inside a member that owns a vitest config.
 * @param projects - the discovered members.
 * @param workspace - canonical workspace root.
 * @param path - workspace-relative path.
 * @returns true when a member contains it.
 */
function ownedByVitestMember(
  projects: readonly ProjectDirectory[],
  workspace: string,
  path: string,
): boolean {
  const target = resolve(workspace, path);
  return projects.some(project => {
    const rel = relative(project.directory, target);
    return rel !== "" && rel !== ".." && !rel.startsWith(`..${sep}`) && !isAbsolute(rel);
  });
}

/**
 * The module that owns a target path, when one does.
 *
 * The longest root wins so a module nested inside another is not swallowed by
 * its parent.
 * @param modules - the resolved modules.
 * @param workspace - canonical workspace root.
 * @param path - workspace-relative path.
 * @returns the owning module, or undefined.
 */
function moduleContaining(
  modules: readonly GoModule[],
  workspace: string,
  path: string,
): GoModule | undefined {
  const target = resolve(workspace, path);
  let best: GoModule | undefined;
  for (const module of modules) {
    const rel = relative(module.root, target);
    if (rel === "" || rel === ".." || rel.startsWith(`..${sep}`) || isAbsolute(rel)) continue;
    if (best === undefined || module.root.length > best.root.length) best = module;
  }
  return best;
}

/**
 * Pick the runners one scope dispatches to.
 *
 * A full run covers every runner the workspace has. A file run belongs to one:
 * an explicit vitest member owns its files (that config is the strongest signal,
 * even when a root Go module contains the whole tree), then a Go module owns its
 * files, and anything else falls back to vitest's single-config invocation. A
 * Go-only workspace refuses a file no module owns instead of running it through
 * a runner that is not there.
 * @param runners - the workspace's resolved runners.
 * @param scope - what the run covers.
 * @param workspace - canonical workspace root, for path ownership.
 * @returns the runners to plan, in execution order.
 */
export function selectRunners(
  runners: ResolvedRunners,
  scope: RunScope,
  workspace: string,
): RunnerSelection[] {
  if (scope.kind === "all") {
    const selection: RunnerSelection[] = [];
    if (runners.vitest !== undefined) selection.push({ runner: "vitest", config: runners.vitest });
    if (runners.go !== undefined) selection.push({ runner: "go", config: runners.go, modules: runners.go.modules });
    return selection;
  }

  const vitest: RunnerSelection | undefined =
    runners.vitest === undefined ? undefined : { runner: "vitest", config: runners.vitest };
  if (vitest !== undefined && ownedByVitestMember(runners.vitest?.projects ?? [], workspace, scope.path)) {
    return [vitest];
  }
  if (runners.go !== undefined) {
    const module = moduleContaining(runners.go.modules, workspace, scope.path);
    if (module !== undefined) return [{ runner: "go", config: runners.go, modules: [module] }];
  }
  if (vitest !== undefined) return [vitest];
  return [];
}
