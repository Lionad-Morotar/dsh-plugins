import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const bundlePath = join(dirname(fileURLToPath(import.meta.url)), "..", "lib", "index.js");

describe("host bundle contract", () => {
  it("keeps both Remote descriptors readable and leaves platform packages external", async () => {
    const bundle = await readFile(bundlePath, "utf8");

    expect(bundle).toMatch(/async list\(request, signal\)/);
    expect(bundle).toMatch(/async add\(request, signal\)/);
    expect(bundle).toMatch(/async resolve\(request, signal\)/);
    expect(bundle).toContain('"@deepseek-ai/dsh-typert-protocol"');
    expect(bundle).not.toContain("var TypertRemoteService = class");
  });
});
