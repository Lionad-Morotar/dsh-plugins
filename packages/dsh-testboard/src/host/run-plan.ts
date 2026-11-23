/**
 * How one run is turned into a process.
 *
 * A single-package workspace has one vitest config at its root, so running the
 * binary there is the honest thing. A pnpm monorepo does not: its root has no
 * vitest config, and a bare `vitest run` at the root walks into every directory
 * it can see, including `.claude/worktrees` copies and reference checkouts, each
 * with its own environment. That is not the repository's suite, and on a big
 * monorepo it does not finish.
 *
 * The monorepo case therefore runs a vitest binary with a generated root config
 * whose `projects` are the packages that actually declare vitest. The members
 * come from pnpm-workspace.yaml (see workspace-packages.ts), and the binary is
 * the workspace's own when it has one, else a member's: pnpm installs a member's
 * binary in the member, so a root-only probe reads "no runner" on most layouts.
 * Vitest then runs each package under its own config and writes one combined
 * JSON report, which is exactly the shape the rest of the host already parses.
 *
 * Every project in that config is named after its workspace-relative directory
 * (`packages/dsh-arch`). The name is not decoration: the verbose reporter prints
 * each case's file relative to its own project's root and prefixes the line with
 * the project's name, so a name that also describes where the project sits is
 * what lets the live board rebuild the workspace-relative path the report will
 * use later. See {@link PlannedLivePaths}.
 */
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";

import type { RunScope } from "../shared.ts";
import {
  goRunnerPlan,
  resolveRunners,
  selectRunners,
  vitestRunner,
  type ResolvedRunners,
  type RunnerPlan,
} from "./runners.ts";
import { buildVitestArgv } from "./vitest.ts";
import {
  configOf,
  discoverProjects,
  resolveVitestBinary,
  vitestBinaryOf,
  type ProjectDirectory,
} from "./workspace-packages.ts";

export { discoverProjects, resolveVitestBinary, type ProjectDirectory };

/**
 * How to read a run's live output, path-wise.
 *
 * The verbose reporter reports a file relative to the root of the project it ran
 * in, and names the project on the line when that project has a name. The plan is
 * what generated those names, so it is also the only place that knows how to turn
 * `|name| test/x.test.ts` back into `packages/<name>/test/x.test.ts`.
 */
export interface PlannedLivePaths {
  /** Workspace-relative directory a printed path is relative to, for an unnamed project. */
  readonly root: string;
  /** The generated project names and the workspace-relative directory each prints from. */
  readonly projects: readonly { readonly name: string; readonly directory: string }[];
}

/** One process plan: what to spawn, where, and what to clean up afterwards. */
export interface PlannedRun {
  readonly argv: readonly string[];
  readonly cwd: string;
  /** Files this plan created outside the workspace; removed when the run ends. */
  readonly cleanup?: () => Promise<void>;
  /** Where the live reporter's paths sit in the workspace. */
  readonly livePaths: PlannedLivePaths;
}

/** What the planner is told about one run. */
export interface PlanInput {
  /** The canonical workspace root. */
  readonly workspace: string;
  readonly scope: RunScope;
  /** The temp report path the child must write. */
  readonly outputFile: string;
}

/**
 * The package that owns one test file, when the workspace is a monorepo.
 *
 * The longest member directory the path sits under wins, so nested members
 * (`frontend/sso/packages/sdk` inside `frontend/sso`) run under their own
 * config rather than the outer one's.
 * @param scope - the run scope.
 * @param projects - the discovered members.
 * @returns the package directory, or undefined for the root group.
 */
function packageOf(workspace: string, scope: RunScope, projects: readonly ProjectDirectory[]): string | undefined {
  if (scope.kind !== "file") return undefined;
  let best: string | undefined;
  let bestLength = -1;
  for (const project of projects) {
    const rel = reporterPathOf(workspace, project.directory);
    if (scope.path.startsWith(`${rel}/`) && rel.length > bestLength) {
      best = project.directory;
      bestLength = rel.length;
    }
  }
  return best;
}

/**
 * The path of something below one root, spelled the way a reporter would.
 *
 * Forward slashes on every platform, because that is the vocabulary the board,
 * its routes, its snapshot and vitest's own filters all speak. `from` is the
 * root the path is relative to: the workspace for the board, the package (or the
 * config's root) for a filter handed to a single project.
 * @param from - the absolute directory the path is relative to.
 * @param target - the absolute path being described.
 * @returns the relative path, e.g. `packages/dsh-arch` or `test/x.test.ts`.
 */
function reporterPathOf(from: string, target: string): string {
  return relative(from, target).split("\\").join("/");
}

/**
 * Write the temporary root config that turns the packages into one run.
 *
 * A plain object rather than `defineConfig`: the file lives in the system temp
 * directory, where the workspace's `vitest/config` is not resolvable, and a
 * config object needs no import to be valid.
 *
 * Each entry is an inline project rather than a directory string, for one
 * reason: a directory entry takes its name from whatever the package's own
 * config or manifest says, and the board needs to know the name to rebuild the
 * live paths. An inline project that extends the package's config keeps that
 * config (environment, setup files, aliases) while letting the planner name the
 * project after its directory.
 * @param workspace - the canonical workspace root.
 * @param projects - the packages to run.
 * @returns the config path and its directory, for cleanup.
 */
async function writeProjectsConfig(
  workspace: string,
  projects: readonly ProjectDirectory[],
): Promise<{ file: string; directory: string }> {
  const directory = await mkdtemp(join(tmpdir(), "dsh-testboard-plan-"));
  const file = join(directory, "vitest.config.mjs");
  const entries = projects.map(project => ({
    ...(project.configFile === undefined ? {} : { extends: project.configFile }),
    root: project.directory,
    test: { name: reporterPathOf(workspace, project.directory) },
  }));
  const body = [
    "export default {",
    `  root: ${JSON.stringify(workspace)},`,
    "  test: {",
    "    projects: [",
    ...entries.map(entry => `      ${JSON.stringify(entry)},`),
    "    ],",
    "  },",
    "};",
    "",
  ].join("\n");
  await writeFile(file, body, "utf8");
  return { file, directory };
}

/**
 * Plan one run.
 *
 * Order matters: a file scope inside a monorepo package runs that package's own
 * config, because the file's imports and environment belong to the package. A
 * monorepo-wide scope runs every declaring package through the generated config.
 * Anything else falls back to the single-workspace command.
 * @param input - the workspace, scope and report path.
 * @returns the process to spawn.
 */
export async function planVitestRun(input: PlanInput): Promise<PlannedRun> {
  const { workspace, scope, outputFile } = input;
  const rootBinary = join(workspace, "node_modules", ".bin", "vitest");
  const rootConfig = await configOf(workspace);
  const projects = rootConfig === undefined ? await discoverProjects(workspace) : [];

  if (scope.kind === "file" && rootConfig === undefined) {
    const directory = packageOf(workspace, scope, projects);
    if (directory !== undefined && (await configOf(directory)) !== undefined) {
      // The member's own binary first: it is the version the member installed.
      const binary = (await vitestBinaryOf(directory)) ?? (await resolveVitestBinary(workspace, projects)) ?? rootBinary;
      // cwd is the package so vitest picks its config up itself, and the filter
      // has to be spelled the way that project names its own files: a positional
      // filter is matched against the files the project collected, which are
      // relative to the config's root. A workspace-relative filter matches none
      // of them, and vitest then runs nothing and reports an empty result, which
      // is how a one-file rerun used to wipe four hundred rows.
      //
      // The reporter prints from the same root, so the live paths say where that
      // root sits in the workspace.
      return {
        argv: [
          binary,
          "run",
          reporterPathOf(directory, join(workspace, scope.path)),
          "--reporter=verbose",
          "--reporter=json",
          "--outputFile",
          outputFile,
        ],
        cwd: directory,
        livePaths: { root: reporterPathOf(workspace, directory), projects: [] },
      };
    }
  }

  if (scope.kind === "all" && rootConfig === undefined && projects.length > 0) {
    const binary = (await resolveVitestBinary(workspace, projects)) ?? rootBinary;
    const generated = await writeProjectsConfig(workspace, projects);
    return {
      argv: [
        binary,
        "run",
        "--config",
        generated.file,
        "--reporter=verbose",
        "--reporter=json",
        "--outputFile",
        outputFile,
      ],
      cwd: workspace,
      cleanup: async () => {
        await rm(generated.directory, { recursive: true, force: true });
      },
      livePaths: {
        root: "",
        projects: projects.map(project => {
          const directory = reporterPathOf(workspace, project.directory);
          return { name: directory, directory };
        }),
      },
    };
  }

  // One config at the workspace root: the reporter already prints paths relative
  // to the workspace, which is the board's own vocabulary.
  return { argv: buildVitestArgv({ workspace, scope, outputFile }), cwd: workspace, livePaths: { root: "", projects: [] } };
}

/**
 * Plan one round across every runner the workspace has.
 *
 * A full run returns one plan per runner and, for a multi-module Go workspace,
 * one per module: the run layer spawns them all and merges, which is why this
 * answers a list rather than THE process. A file run dispatches to exactly one
 * runner, because a rerun is a patch to one row and owes nothing to the other
 * side of the repository; an empty list means no runner owns the request.
 *
 * `planVitestRun` is still the single source of the vitest layout decision; this
 * function only decides whether vitest runs at all and wraps its answer in the
 * seam.
 * @param input - the workspace, scope and report path.
 * @param options - an environment override for the runner probe.
 * @returns the plans to execute, in runner order.
 */
export async function planRuns(
  input: PlanInput,
  options: { readonly env?: NodeJS.ProcessEnv } = {},
): Promise<RunnerPlan[]> {
  return planRunsWith(input, await resolveRunners(input.workspace, options));
}

/**
 * Plan a round against runners that were already resolved.
 *
 * The gate resolves them once to answer "is there anything to run"; passing that
 * answer here keeps a start request from probing the workspace twice.
 * @param input - the workspace, scope and report path.
 * @param runners - the workspace's resolved runners.
 * @returns the plans to execute, in runner order.
 */
export async function planRunsWith(input: PlanInput, runners: ResolvedRunners): Promise<RunnerPlan[]> {
  const plans: RunnerPlan[] = [];
  for (const selection of selectRunners(runners, input.scope, input.workspace)) {
    if (selection.runner === "vitest") {
      plans.push(vitestRunner(await planVitestRun(input)));
      continue;
    }
    for (const module of selection.modules) {
      plans.push(await goRunnerPlan({ workspace: input.workspace, scope: input.scope, module, config: selection.config }));
    }
  }
  return plans;
}
