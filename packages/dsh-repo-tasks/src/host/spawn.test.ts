import { describe, expect, it } from "vitest";
import { pmRunArgs, spawnBin } from "./spawn.ts";

/**
 * The shell arm of the spawn contract, guarded without a real child process.
 *
 * Both functions take the platform as an injectable flag instead of reading
 * `process.platform` themselves, so the win32 branch is testable on a posix
 * host and no test has to patch a global. The real spawn path stays out of
 * unit tests by the same convention the registry suite follows: a detached
 * child would outlive vitest.
 */
describe("pmRunArgs", () => {
  it("keeps the package-manager argv unchanged", () => {
    expect(pmRunArgs("pnpm", "/ws", "dev", "vite", false)).toEqual(["-C", "/ws", "run", "dev"]);
    expect(pmRunArgs("npm", "/ws", "dev", "vite", false)).toEqual(["--prefix", "/ws", "run", "dev"]);
    expect(pmRunArgs("yarn", "/ws", "dev", "vite", false)).toEqual(["--cwd", "/ws", "run", "dev"]);
  });

  it("runs a local command through the posix shell", () => {
    expect(pmRunArgs("shell", "/ws", "dev", "docker compose up -d", false)).toEqual(["-c", "docker compose up -d"]);
  });

  it("runs a local command through cmd.exe on win32", () => {
    expect(pmRunArgs("shell", "/ws", "dev", "npm run build", true)).toEqual(["/d", "/s", "/c", "npm run build"]);
  });

  it("passes the command through verbatim, so quoting survives to the shell", () => {
    const command = `node -e "console.log('a b')" && echo done`;
    expect(pmRunArgs("shell", "/ws", "dev", command, false)).toEqual(["-c", command]);
  });
});

describe("spawnBin", () => {
  it("spawns the package manager by its own name", () => {
    expect(spawnBin("pnpm", false)).toBe("pnpm");
    expect(spawnBin("npm", true)).toBe("npm");
    expect(spawnBin("yarn", false)).toBe("yarn");
  });

  it("spawns the platform shell for local commands", () => {
    expect(spawnBin("shell", false)).toBe("/bin/sh");
    expect(spawnBin("shell", true)).toBe("cmd.exe");
  });
});
