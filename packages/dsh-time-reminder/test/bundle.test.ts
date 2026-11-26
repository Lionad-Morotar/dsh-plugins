/**
 * The built artifact is the installed one.
 *
 * A profile mounts `lib/index.js`, never `src/`, and the profile does not run a
 * build. So the row the host reads has to survive bundling: a missing `name`
 * would mount nothing, and an `inject` that lost a service would leave the
 * plugin waiting on a fiber forever. This test builds first and imports the
 * bundle itself, which is the only path that proves the shipped file.
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { beforeAll, describe, expect, it } from "vitest";

const packageRoot = fileURLToPath(new URL("..", import.meta.url));
const bundlePath = fileURLToPath(new URL("../lib/index.js", import.meta.url));

/** The exports the Loader row contract reads. */
interface BuiltEntry {
  readonly name?: unknown;
  readonly inject?: unknown;
  readonly apply?: unknown;
}

beforeAll(() => {
  execFileSync(process.execPath, ["scripts/build.mjs"], { cwd: packageRoot, stdio: "pipe" });
}, 120_000);

describe("built bundle", () => {
  it("writes lib/index.js", () => {
    expect(existsSync(bundlePath)).toBe(true);
  });

  it("exports the Loader row the host mounts", async () => {
    const built = (await import(pathToFileURL(bundlePath).href)) as BuiltEntry;
    expect(built.name).toBe("time-reminder");
    expect(built.inject).toEqual(["sessionProjections", "tools"]);
    expect(typeof built.apply).toBe("function");
  });
});
