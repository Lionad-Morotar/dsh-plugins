import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

/** The sources a consuming bundle can reach through the package exports. */
const SOURCE_DIR = fileURLToPath(new URL("../src", import.meta.url));

function sourceNames(): string[] {
  return readdirSync(SOURCE_DIR)
    .filter(name => name.endsWith(".ts"))
    .sort();
}

describe("module graph", () => {
  it("checks the modules the contract names", () => {
    expect(sourceNames()).toEqual(expect.arrayContaining(["actions.ts", "index.ts"]));
  });

  it("keeps every module free of node: imports", () => {
    // These modules are bundled into browser chunks, where Node builtins do not
    // exist. A `node:path` import here fails at load time, not at review time.
    for (const name of sourceNames()) {
      const source = readFileSync(`${SOURCE_DIR}/${name}`, "utf8");
      expect(source, name).not.toMatch(/from\s+["']node:/u);
    }
  });
});
