/**
 * How a run becomes a process.
 *
 * The monorepo branch exists because a bare `vitest run` at a pnpm workspace
 * root walks into worktree copies and reference checkouts instead of running
 * the repository's own suite. The tests pin the three shapes: single-workspace,
 * monorepo-wide (one generated projects config) and one file inside a package.
 */
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { discoverProjects, planVitestRun, resolveVitestBinary } from "../src/host/run-plan.ts";

let workspace: string;

beforeEach(async () => {
  workspace = await mkdtemp(join(tmpdir(), "dsh-testboard-plan-"));
  await mkdir(join(workspace, "node_modules", ".bin"), { recursive: true });
  await writeFile(join(workspace, "node_modules", ".bin", "vitest"), "", "utf8");
});

afterEach(async () => {
  await rm(workspace, { recursive: true, force: true });
});

/**
 * Create one package directory with a manifest and, optionally, a vitest config.
 * @param name - package name under `packages/`.
 * @param options - whether to give it a config file and a vitest test script.
 */
async function packageDir(name: string, options: { config?: boolean; script?: string } = {}): Promise<string> {
  const directory = join(workspace, "packages", name);
  await mkdir(directory, { recursive: true });
  await writeFile(
    join(directory, "package.json"),
    JSON.stringify({ name, scripts: { test: options.script ?? "vitest run" } }),
    "utf8",
  );
  if (options.config !== false) await writeFile(join(directory, "vitest.config.ts"), "export default {}", "utf8");
  return directory;
}

const OUTPUT = "/tmp/dsh-testboard-report.json";

describe("discoverProjects", () => {
  it("takes packages with a config and packages whose test script names vitest", async () => {
    await packageDir("alpha");
    await packageDir("beta", { config: false, script: "vitest run" });
    await packageDir("gamma", { config: false, script: "node test/run.mjs" });
    await writeFile(join(workspace, "packages", "not-a-package"), "", "utf8");

    const projects = await discoverProjects(workspace);

    expect(projects.map(project => project.directory.split("/").at(-1))).toEqual(["alpha", "beta"]);
    // The config comes back with the directory: the generated projects config
    // extends it so the package keeps its own environment while taking the name
    // the live paths are rebuilt from.
    expect(projects[0]?.configFile).toBe(join(workspace, "packages", "alpha", "vitest.config.ts"));
    expect(projects[1]?.configFile).toBeUndefined();
  });

  it("answers nothing when the workspace has no packages directory", async () => {
    expect(await discoverProjects(workspace)).toEqual([]);
  });
});

describe("planVitestRun", () => {
  it("keeps a single-package workspace on one root invocation", async () => {
    await writeFile(join(workspace, "vitest.config.ts"), "export default {}", "utf8");

    const plan = await planVitestRun({ workspace, scope: { kind: "all" }, outputFile: OUTPUT });

    expect(plan.cwd).toBe(workspace);
    expect(plan.argv.join(" ")).toContain("--reporter=json");
    expect(plan.argv.join(" ")).not.toContain("--config");
    expect(plan.cleanup).toBeUndefined();
    // One config at the root: the reporter already prints workspace-relative
    // paths, so there is nothing to re-root.
    expect(plan.livePaths).toEqual({ root: "", projects: [] });
  });

  it("gives a monorepo one generated projects config instead of a bare root run", async () => {
    await packageDir("alpha");
    await packageDir("beta", { config: false, script: "vitest run" });

    const plan = await planVitestRun({ workspace, scope: { kind: "all" }, outputFile: OUTPUT });

    const configIndex = plan.argv.indexOf("--config");
    expect(configIndex).toBeGreaterThan(-1);
    const configPath = plan.argv[configIndex + 1] ?? "";
    const body = await readFile(configPath, "utf8");
    expect(body).toContain(JSON.stringify(join(workspace, "packages", "alpha")));
    expect(body).toContain(JSON.stringify(join(workspace, "packages", "beta")));
    expect(body).toContain(JSON.stringify(workspace));
    // Each project is named after its workspace-relative directory, and the one
    // with a config extends that config so its environment still applies.
    expect(body).toContain('"name":"packages/alpha"');
    expect(body).toContain('"name":"packages/beta"');
    expect(body).toContain('"extends":"' + join(workspace, "packages", "alpha", "vitest.config.ts") + '"');
    expect(body).not.toContain('"extends":"' + join(workspace, "packages", "beta"));
    expect(plan.cwd).toBe(workspace);
    // The reporter prints each case relative to its project and prefixes the
    // name, so the plan has to hand the engine the name-to-directory table the
    // live rows are rebuilt from.
    expect(plan.livePaths).toEqual({
      root: "",
      projects: [
        { name: "packages/alpha", directory: "packages/alpha" },
        { name: "packages/beta", directory: "packages/beta" },
      ],
    });
    // The generated file lives in the system temp dir, so the plan owns removing
    // it; a leaked config per run is the alternative.
    await plan.cleanup?.();
    await expect(readFile(configPath, "utf8")).rejects.toThrow();
  });

  it("runs one package's file under that package's own config", async () => {
    await packageDir("alpha");

    const plan = await planVitestRun({
      workspace,
      scope: { kind: "file", path: "packages/alpha/test/one.test.ts" },
      outputFile: OUTPUT,
    });

    expect(plan.cwd).toBe(join(workspace, "packages", "alpha"));
    // The filter is in the package's own vocabulary: vitest matches a positional
    // filter against the files the project collected, which are relative to the
    // config's root. A workspace-relative filter matches none of them, and the
    // run then reports an empty result instead of running the file.
    expect(plan.argv).toContain("test/one.test.ts");
    expect(plan.argv.join(" ")).not.toContain("--config");
    // The reporter prints from the package, so live paths need the root it
    // printed from.
    expect(plan.livePaths).toEqual({ root: "packages/alpha", projects: [] });
  });

  it("falls back to the root invocation for a file outside a package", async () => {
    await packageDir("alpha");

    const plan = await planVitestRun({ workspace, scope: { kind: "file", path: "test/root.test.ts" }, outputFile: OUTPUT });

    expect(plan.cwd).toBe(workspace);
    expect(plan.argv).toContain("test/root.test.ts");
    expect(plan.livePaths).toEqual({ root: "", projects: [] });
  });

  it("falls back to the root invocation when the workspace only has projects but the file owns no config", async () => {
    await packageDir("alpha", { config: false, script: "vitest run" });

    const plan = await planVitestRun({
      workspace,
      scope: { kind: "file", path: "packages/alpha/test/one.test.ts" },
      outputFile: OUTPUT,
    });

    expect(plan.cwd).toBe(workspace);
    // The root invocation also prints from the workspace.
    expect(plan.livePaths).toEqual({ root: "", projects: [] });
  });
});

/**
 * Workspaces whose members do not sit under `packages/`.
 *
 * The layout comes from pnpm-workspace.yaml, the same file pnpm itself reads,
 * because a hardcoded `packages/*` scan only ever knows this repository's own
 * shape. These workspaces also have no vitest binary at the root: pnpm puts a
 * member's binary in the member, so the runner has to be resolved from there.
 */
describe("pnpm workspace layouts", () => {
  let root: string;

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), "dsh-testboard-layout-"));
  });

  afterEach(async () => {
    await rm(root, { recursive: true, force: true });
  });

  /**
   * Create one member directory with a manifest, config and local binary.
   * @param rel - workspace-relative directory, e.g. `frontend/apps`.
   * @param options - which of config, vitest script and binary the member carries.
   */
  async function member(
    rel: string,
    options: { config?: boolean; script?: string; binary?: boolean } = {},
  ): Promise<string> {
    const directory = join(root, rel);
    await mkdir(directory, { recursive: true });
    await writeFile(
      join(directory, "package.json"),
      JSON.stringify({ name: rel, scripts: { test: options.script ?? "vitest run" } }),
      "utf8",
    );
    if (options.config !== false) await writeFile(join(directory, "vitest.config.ts"), "export default {}", "utf8");
    if (options.binary !== false) {
      await mkdir(join(directory, "node_modules", ".bin"), { recursive: true });
      await writeFile(join(directory, "node_modules", ".bin", "vitest"), "", "utf8");
    }
    return directory;
  }

  async function writeYaml(body: string): Promise<void> {
    await writeFile(join(root, "pnpm-workspace.yaml"), body, "utf8");
  }

  it("discovers members from the yaml globs, including literal entries and nested globs", async () => {
    await writeYaml(
      [
        "packages:",
        "  - 'frontend/*' # the apps live outside packages/",
        "  - 'frontend/sso/packages/*'",
        "  - packages/api-backend",
        "",
      ].join("\n"),
    );
    const apps = await member("frontend/apps");
    const qifu = await member("frontend/qifu", { config: false, script: "vitest run" });
    const sdk = await member("frontend/sso/packages/sdk");
    await member("packages/api-backend", { config: false, script: "tsc --noEmit" });
    // A directory without a manifest is not a package, even when a glob names it.
    await mkdir(join(root, "frontend", "sso"), { recursive: true });

    const projects = await discoverProjects(root);

    expect(projects.map(project => project.directory)).toEqual([apps, qifu, sdk].sort());
    expect(projects[0]?.configFile).toBe(join(apps, "vitest.config.ts"));
  });

  it("follows ** globs but never symlinks, dot dirs or node_modules", async () => {
    await writeYaml("packages:\n  - 'libs/**'\n  - 'packages/*'\n");
    const deep = await member("libs/a/b");
    const alpha = await member("packages/alpha");
    const outside = await mkdtemp(join(tmpdir(), "dsh-testboard-outside-"));
    try {
      await writeFile(join(outside, "package.json"), JSON.stringify({ name: "outside" }), "utf8");
      await writeFile(join(outside, "vitest.config.ts"), "export default {}", "utf8");
      await mkdir(join(root, "packages"), { recursive: true });
      await symlink(outside, join(root, "packages", "linked"));
      await member("packages/.hidden");
      await member("node_modules/stray");

      const projects = await discoverProjects(root);

      expect(projects.map(project => project.directory)).toEqual([deep, alpha].sort());
    } finally {
      await rm(outside, { recursive: true, force: true });
    }
  });

  it("resolves the runner from a member when the root has no binary", async () => {
    await writeYaml("packages:\n  - 'frontend/*'\n");
    const apps = await member("frontend/apps");

    expect(await resolveVitestBinary(root)).toBe(join(apps, "node_modules", ".bin", "vitest"));

    // The root binary wins when it exists: it is the workspace's own runner.
    await mkdir(join(root, "node_modules", ".bin"), { recursive: true });
    await writeFile(join(root, "node_modules", ".bin", "vitest"), "", "utf8");
    expect(await resolveVitestBinary(root)).toBe(join(root, "node_modules", ".bin", "vitest"));
  });

  it("answers undefined when neither root nor members carry a binary", async () => {
    await writeYaml("packages:\n  - 'frontend/*'\n");
    await member("frontend/apps", { binary: false });

    expect(await resolveVitestBinary(root)).toBeUndefined();
  });

  it("plans a monorepo run with a member binary and the generated projects config", async () => {
    await writeYaml("packages:\n  - 'frontend/*'\n");
    const apps = await member("frontend/apps");
    await member("frontend/qifu", { config: false, script: "vitest run" });

    const plan = await planVitestRun({ workspace: root, scope: { kind: "all" }, outputFile: OUTPUT });

    expect(plan.argv[0]).toBe(join(apps, "node_modules", ".bin", "vitest"));
    const configIndex = plan.argv.indexOf("--config");
    expect(configIndex).toBeGreaterThan(-1);
    const body = await readFile(plan.argv[configIndex + 1] ?? "", "utf8");
    expect(body).toContain('"name":"frontend/apps"');
    expect(body).toContain('"name":"frontend/qifu"');
    expect(plan.livePaths.projects).toEqual([
      { name: "frontend/apps", directory: "frontend/apps" },
      { name: "frontend/qifu", directory: "frontend/qifu" },
    ]);
    await plan.cleanup?.();
  });

  it("runs one member's file under that member's own config and binary", async () => {
    await writeYaml("packages:\n  - 'frontend/*'\n");
    const apps = await member("frontend/apps");

    const plan = await planVitestRun({
      workspace: root,
      scope: { kind: "file", path: "frontend/apps/test/one.test.ts" },
      outputFile: OUTPUT,
    });

    expect(plan.cwd).toBe(apps);
    expect(plan.argv[0]).toBe(join(apps, "node_modules", ".bin", "vitest"));
    expect(plan.argv).toContain("test/one.test.ts");
    expect(plan.argv.join(" ")).not.toContain("--config");
    expect(plan.livePaths).toEqual({ root: "frontend/apps", projects: [] });
  });
});
