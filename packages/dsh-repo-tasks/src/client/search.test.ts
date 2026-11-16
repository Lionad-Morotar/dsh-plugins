import { describe, expect, it } from "vitest";

import { countScripts, filterTree, highlightSegments, normalizeQuery } from "./search.ts";
import { buildPackageTree } from "./tree.ts";

function pkg(pkgPath: string, scripts: Array<[string, string]>) {
  return {
    pkgPath,
    kind: "workspace" as const,
    pm: "pnpm" as const,
    scripts: scripts.map(([script, command]) => ({ script, command })),
  };
}

const tree = buildPackageTree([
  { ...pkg(".", [["dev", "vite"], ["build", "tsc"]]), kind: "root" as const },
  pkg("packages/alpha", [["dev:page", "vite page"], ["test", "vitest"]]),
  pkg("packages/beta", [["dev:other", "vite other"]]),
]);

describe("normalizeQuery", () => {
  it("trims and lowercases", () => {
    expect(normalizeQuery("  Dev:PAGE ")).toBe("dev:page");
  });
});

describe("filterTree", () => {
  it("returns the same tree for an empty query", () => {
    expect(filterTree(tree, "  ")).toBe(tree);
  });

  it("keeps matching scripts and the ancestors that lead to them", () => {
    const filtered = filterTree(tree, "dev:page");
    expect(filtered?.pkgPath).toBe(".");
    expect(filtered?.scripts).toEqual([]);
    expect(filtered?.children.map((c) => c.pkgPath)).toEqual(["packages/alpha"]);
    expect(filtered?.children[0]?.scripts.map((s) => s.script)).toEqual(["dev:page"]);
  });

  it("matches case-insensitively on the command too", () => {
    const filtered = filterTree(tree, "VITEST");
    expect(filtered?.children[0]?.scripts.map((s) => s.script)).toEqual(["test"]);
  });

  it("keeps all scripts of a package whose path matches", () => {
    const filtered = filterTree(tree, "beta");
    expect(filtered?.children.map((c) => c.pkgPath)).toEqual(["packages/beta"]);
    expect(filtered?.children[0]?.scripts.map((s) => s.script)).toEqual(["dev:other"]);
  });

  it("returns undefined when nothing matches", () => {
    expect(filterTree(tree, "zzz")).toBeUndefined();
  });

  it("does not mutate the source tree", () => {
    filterTree(tree, "dev");
    expect(countScripts(tree)).toBe(5);
  });
});

describe("countScripts", () => {
  it("sums scripts across the tree", () => {
    expect(countScripts(tree)).toBe(5);
    expect(countScripts(undefined)).toBe(0);
  });
});

describe("highlightSegments", () => {
  it("splits every case-insensitive occurrence", () => {
    expect(highlightSegments("dev:page-dev", "DEV")).toEqual([
      { text: "dev", hit: true },
      { text: ":page-", hit: false },
      { text: "dev", hit: true },
    ]);
  });

  it("returns one non-hit segment without a query or match", () => {
    expect(highlightSegments("build", "")).toEqual([{ text: "build", hit: false }]);
    expect(highlightSegments("build", "zzz")).toEqual([{ text: "build", hit: false }]);
  });
});
