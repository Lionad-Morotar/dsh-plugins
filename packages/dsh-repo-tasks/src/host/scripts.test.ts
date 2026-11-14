import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LOCAL_TASKS_RELATIVE_PATH } from "../shared.ts";
import { collectPackages, detectPm, enumerateScripts } from "./scripts.ts";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), "repo-tasks-scripts-"));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

async function writeJson(rel: string, value: unknown): Promise<void> {
  const abs = path.join(root, rel);
  await mkdir(path.dirname(abs), { recursive: true });
  await writeFile(abs, JSON.stringify(value, null, 2), "utf8");
}

async function writeText(rel: string, text: string): Promise<void> {
  const abs = path.join(root, rel);
  await mkdir(path.dirname(abs), { recursive: true });
  await writeFile(abs, text, "utf8");
}

describe("enumerateScripts", () => {
  it("lists the root package only, keeping package.json key order and probing pm from the lockfile", async () => {
    await writeJson("package.json", {
      scripts: { build: "tsc", test: "vitest run", dev: "vite" },
    });
    await writeText("pnpm-lock.yaml", "");

    const result = await enumerateScripts(root);

    expect(result).toEqual([
      {
        pkgPath: ".",
        kind: "root",
        pm: "pnpm",
        scripts: [
          { script: "build", command: "tsc" },
          { script: "test", command: "vitest run" },
          { script: "dev", command: "vite" },
        ],
      },
    ]);
  });

  it("marks root and workspace members with their package kind", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - packages/*\n");
    await writeJson("packages/a/package.json", { scripts: { build: "tsc" } });

    const result = await enumerateScripts(root);

    expect(result.map((p) => [p.pkgPath, p.kind])).toEqual([
      [".", "root"],
      ["packages/a", "workspace"],
    ]);
  });

  it("discovers workspace-claimed git submodules and marks them submodule", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - vendor/*\n");
    await writeText(".gitmodules", '[submodule "vendor/jump"]\n\tpath = vendor/jump\n\turl = https://example.com/jump\n');
    await writeJson("vendor/jump/package.json", { scripts: { build: "tsc" } });

    const result = await enumerateScripts(root);

    expect(result.map((p) => [p.pkgPath, p.kind])).toEqual([
      [".", "root"],
      ["vendor/jump", "submodule"],
    ]);
  });

  it("leaves unclaimed reference submodules out of the task surface", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - packages/*\n");
    await writeText(".gitmodules", '[submodule "refs/upstream"]\n\tpath = refs/upstream\n\tignore = all\n');
    await writeJson("refs/upstream/package.json", { scripts: { build: "tsc" } });

    const result = await enumerateScripts(root);

    expect(result.map((p) => p.pkgPath)).toEqual(["."]);
  });

  it("lists a submodule's own workspace members beneath it", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - vendor/*\n");
    await writeText(".gitmodules", '[submodule "vendor/jump"]\n\tpath = vendor/jump\n');
    await writeJson("vendor/jump/package.json", { scripts: { build: "tsc" } });
    await writeText("vendor/jump/pnpm-workspace.yaml", "packages:\n  - packages/*\n");
    await writeJson("vendor/jump/packages/x/package.json", { scripts: { test: "vitest" } });

    const result = await enumerateScripts(root);

    expect(result.map((p) => [p.pkgPath, p.kind])).toEqual([
      [".", "root"],
      ["vendor/jump", "submodule"],
      ["vendor/jump/packages/x", "workspace"],
    ]);
  });

  it("marks a workspace-matched submodule dir as submodule exactly once", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - packages/*\n");
    await writeText(".gitmodules", '[submodule "packages/jump"]\n\tpath = packages/jump\n');
    await writeJson("packages/jump/package.json", { scripts: { build: "tsc" } });

    const result = await enumerateScripts(root);

    expect(result.map((p) => [p.pkgPath, p.kind])).toEqual([
      [".", "root"],
      ["packages/jump", "submodule"],
    ]);
  });

  it("keeps a script-less submodule root as a branch when it has member packages", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - vendor/*\n");
    await writeText(".gitmodules", '[submodule "vendor/mono"]\n\tpath = vendor/mono\n');
    await writeJson("vendor/mono/package.json", { name: "mono" });
    await writeText("vendor/mono/pnpm-workspace.yaml", "packages:\n  - packages/*\n");
    await writeJson("vendor/mono/packages/x/package.json", { scripts: { test: "vitest" } });

    const result = await enumerateScripts(root);

    expect(result.map((p) => [p.pkgPath, p.kind, p.scripts.length])).toEqual([
      [".", "root", 1],
      ["vendor/mono", "submodule", 0],
      ["vendor/mono/packages/x", "workspace", 1],
    ]);
  });

  it("ignores submodule paths that escape the workspace", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeText(".gitmodules", '[submodule "rel"]\n\tpath = ../evil\n[submodule "abs"]\n\tpath = /etc\n');

    const result = await enumerateScripts(root);

    expect(result.map((p) => p.pkgPath)).toEqual(["."]);
  });

  it("stops descending nested submodules at the depth cap", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - vendor/*\n");
    await writeText(".gitmodules", '[submodule "a"]\n\tpath = vendor/a\n');
    await writeJson("vendor/a/package.json", { scripts: { build: "tsc" } });
    await writeText("vendor/a/pnpm-workspace.yaml", "packages:\n  - nested/*\n");
    await writeText("vendor/a/.gitmodules", '[submodule "b"]\n\tpath = nested/b\n');
    await writeJson("vendor/a/nested/b/package.json", { scripts: { build: "tsc" } });
    await writeText("vendor/a/nested/b/pnpm-workspace.yaml", "packages:\n  - nested/*\n");
    await writeText("vendor/a/nested/b/.gitmodules", '[submodule "c"]\n\tpath = nested/c\n');
    await writeJson("vendor/a/nested/b/nested/c/package.json", { scripts: { build: "tsc" } });
    await writeText("vendor/a/nested/b/nested/c/pnpm-workspace.yaml", "packages:\n  - nested/*\n");
    await writeText("vendor/a/nested/b/nested/c/.gitmodules", '[submodule "d"]\n\tpath = nested/d\n');
    await writeJson("vendor/a/nested/b/nested/c/nested/d/package.json", { scripts: { build: "tsc" } });
    await writeText("vendor/a/nested/b/nested/c/nested/d/pnpm-workspace.yaml", "packages:\n  - nested/*\n");
    await writeText("vendor/a/nested/b/nested/c/nested/d/.gitmodules", '[submodule "e"]\n\tpath = nested/e\n');
    await writeJson("vendor/a/nested/b/nested/c/nested/d/nested/e/package.json", { scripts: { build: "tsc" } });
    await writeText("vendor/a/nested/b/nested/c/nested/d/nested/e/pnpm-workspace.yaml", "packages:\n  - nested/*\n");
    await writeText("vendor/a/nested/b/nested/c/nested/d/nested/e/.gitmodules", '[submodule "f"]\n\tpath = nested/f\n');
    await writeJson("vendor/a/nested/b/nested/c/nested/d/nested/e/nested/f/package.json", { scripts: { build: "tsc" } });

    const result = await enumerateScripts(root);

    // e is d's own workspace member (still enumerated at the cap); f would
    // require reading e's .gitmodules one level past the cap, so it stays out.
    expect(result.map((p) => p.pkgPath)).toEqual([
      ".",
      "vendor/a",
      "vendor/a/nested/b",
      "vendor/a/nested/b/nested/c",
      "vendor/a/nested/b/nested/c/nested/d",
      "vendor/a/nested/b/nested/c/nested/d/nested/e",
    ]);
  });

  it("expands workspace members, omits members without scripts and keeps root first", async () => {
    await writeJson("package.json", { scripts: { dev: "pnpm -r dev" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - packages/*\n");
    await writeJson("packages/a/package.json", { scripts: { build: "tsc" } });
    await writeJson("packages/b/package.json", { scripts: { test: "vitest" } });
    await writeJson("packages/c/package.json", { name: "c" });

    const result = await enumerateScripts(root);

    expect(result.map((p) => p.pkgPath)).toEqual([".", "packages/a", "packages/b"]);
    expect(result[1]?.scripts).toEqual([{ script: "build", command: "tsc" }]);
    expect(result[2]?.scripts).toEqual([{ script: "test", command: "vitest" }]);
  });

  it("drops members matched by a `!` exclusion pattern", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - 'packages/*'\n  - '!packages/skip'\n");
    await writeJson("packages/keep/package.json", { scripts: { build: "tsc" } });
    await writeJson("packages/skip/package.json", { scripts: { build: "tsc" } });

    const result = await enumerateScripts(root);

    expect(result.map((p) => p.pkgPath)).toEqual([".", "packages/keep"]);
  });

  it("lets a trailing `**` match the base directory itself and every nested package", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - packages/app/**\n");
    await writeJson("packages/app/package.json", { scripts: { build: "tsc" } });
    await writeJson("packages/app/packages/sub/package.json", { scripts: { test: "vitest" } });

    const result = await enumerateScripts(root);

    expect(result.map((p) => p.pkgPath)).toEqual([".", "packages/app", "packages/app/packages/sub"]);
  });

  it("returns only the root package when pnpm-workspace.yaml is absent", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeJson("packages/a/package.json", { scripts: { build: "tsc" } });

    const result = await enumerateScripts(root);

    expect(result.map((p) => p.pkgPath)).toEqual(["."]);
  });

  it("returns an empty array when the root package.json is missing", async () => {
    await writeText("pnpm-workspace.yaml", "packages:\n  - packages/*\n");
    await writeJson("packages/a/package.json", { scripts: { build: "tsc" } });

    await expect(enumerateScripts(root)).resolves.toEqual([]);
  });

  it("silently skips member directories that have no package.json", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - packages/*\n");
    await mkdir(path.join(root, "packages/empty"), { recursive: true });
    await writeJson("packages/real/package.json", { scripts: { build: "tsc" } });

    const result = await enumerateScripts(root);

    expect(result.map((p) => p.pkgPath)).toEqual([".", "packages/real"]);
  });

  it("skips script entries whose value is not a string", async () => {
    await writeJson("package.json", {
      scripts: { build: "tsc", bogus: { nested: true }, dev: "vite" },
    });

    const result = await enumerateScripts(root);

    expect(result[0]?.scripts).toEqual([
      { script: "build", command: "tsc" },
      { script: "dev", command: "vite" },
    ]);
  });
});

describe("detectPm", () => {
  it("prefers pnpm when every lockfile is present", async () => {
    await writeText("pnpm-lock.yaml", "");
    await writeText("package-lock.json", "");
    await writeText("yarn.lock", "");

    await expect(detectPm(root)).resolves.toBe("pnpm");
  });

  it("falls back to pnpm when no lockfile exists", async () => {
    await expect(detectPm(root)).resolves.toBe("pnpm");
  });

  it("reads npm and yarn from their lockfiles", async () => {
    await writeText("package-lock.json", "");
    await expect(detectPm(root)).resolves.toBe("npm");
    await rm(path.join(root, "package-lock.json"));
    await writeText("yarn.lock", "");
    await expect(detectPm(root)).resolves.toBe("yarn");
  });
});

describe("collectPackages", () => {
  async function writeLocalTasks(value: unknown): Promise<void> {
    const abs = path.join(root, LOCAL_TASKS_RELATIVE_PATH);
    await mkdir(path.dirname(abs), { recursive: true });
    await writeFile(abs, JSON.stringify(value), "utf8");
  }

  it("returns the enumerated packages alone when no local task file exists", async () => {
    await writeJson("package.json", { scripts: { build: "tsc" } });

    const result = await collectPackages(root);

    expect(result.packages).toEqual([
      { pkgPath: ".", kind: "root", pm: "pnpm", scripts: [{ script: "build", command: "tsc" }] },
    ]);
    expect(result.localTasks).toEqual({ path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" });
  });

  it("appends the synthetic local package last, keeping declaration order", async () => {
    await writeJson("package.json", { scripts: { build: "tsc" } });
    await writeLocalTasks({
      tasks: [
        { name: "migrate", command: "docker compose run --rm app migrate" },
        { name: "seed", command: "node scripts/seed.mjs", description: "fill the dev db" },
      ],
    });

    const result = await collectPackages(root);

    expect(result.localTasks.state).toBe("loaded");
    expect(result.packages).toHaveLength(2);
    expect(result.packages[1]).toEqual({
      pkgPath: ".dsh",
      kind: "local",
      pm: "shell",
      scripts: [
        { script: "migrate", command: "docker compose run --rm app migrate" },
        { script: "seed", command: "node scripts/seed.mjs" },
      ],
    });
  });

  it("keeps the enumerated packages ahead of the local one", async () => {
    await writeJson("package.json", { scripts: { dev: "vite" } });
    await writeJson("packages/api/package.json", { scripts: { test: "vitest run" } });
    await writeText("pnpm-workspace.yaml", "packages:\n  - packages/*\n");
    await writeLocalTasks({ tasks: [{ name: "migrate", command: "docker compose up" }] });

    const result = await collectPackages(root);

    expect(result.packages.map((pkg) => pkg.pkgPath)).toEqual([".", "packages/api", ".dsh"]);
  });

  it("appends nothing when the task list is empty but still reports loaded", async () => {
    await writeJson("package.json", { scripts: { build: "tsc" } });
    await writeLocalTasks({ tasks: [] });

    const result = await collectPackages(root);

    expect(result.packages.map((pkg) => pkg.pkgPath)).toEqual(["."]);
    expect(result.localTasks.state).toBe("loaded");
  });

  it("appends nothing and reports invalid when the file is broken", async () => {
    await writeJson("package.json", { scripts: { build: "tsc" } });
    await writeLocalTasks({ tasks: [{ name: "migrate" }] });

    const result = await collectPackages(root);

    expect(result.packages.map((pkg) => pkg.pkgPath)).toEqual(["."]);
    expect(result.localTasks.state).toBe("invalid");
    expect(result.localTasks.message).toContain("command");
  });

  it("still reports the local file for a workspace with no package.json", async () => {
    await writeLocalTasks({ tasks: [{ name: "migrate", command: "docker compose up" }] });

    const result = await collectPackages(root);

    expect(result.packages.map((pkg) => pkg.pkgPath)).toEqual([".dsh"]);
    expect(result.localTasks.state).toBe("loaded");
  });
});
