/**
 * The comparison surface's wiring contract.
 *
 * Three things have to agree across files that cannot import each other: the
 * dictionary keys the entry resolves, the chunk file the loader fetches, and the
 * hand-over the build wrapper performs. A second locale namespace, a key spelled
 * in one language only, or an entry that no longer names its chunk is a surface
 * that renders blanks or never loads, and none of it is caught by a type check.
 */
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { compareChunkRoute } from "../src/client/compare/chunk-loader.ts";
import { COMPARE_EN, COMPARE_ZH } from "../src/client/compare/copy.ts";
import { EN, ZH } from "../src/client/copy.ts";
import { createCompareStrings } from "../src/client/entry.ts";
import { LOCALE_NAMESPACE } from "../src/shared.ts";

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Read one source file, so a wiring assertion can see the text the build reads. */
async function source(path: string): Promise<string> {
  return readFile(join(packageRoot, path), "utf8");
}

describe("the comparison surface's dictionary", () => {
  it("lives in the panel's own namespace, not a second one", () => {
    // The shell binds one dictionary per plugin. A second namespace would need a
    // second registration and a second `t`, and the entry has neither.
    expect(LOCALE_NAMESPACE).toBe("git-explorer");
    expect(Object.keys(ZH).every(key => !key.startsWith("pr-explorer."))).toBe(true);
  });

  it("carries the same keys in both languages", () => {
    // A key present in one dictionary and missing from the other renders as a
    // blank label on that language, which no type check catches.
    expect(Object.keys(ZH).sort()).toEqual(Object.keys(EN).sort());
  });

  it("prefixes every key it contributes with compare.", () => {
    expect(Object.keys(COMPARE_ZH).every(key => key.startsWith("compare."))).toBe(true);
    expect(Object.keys(COMPARE_EN).sort()).toEqual(Object.keys(COMPARE_ZH).sort());
  });

  it("merges those keys into the panel's dictionaries", () => {
    for (const key of Object.keys(COMPARE_ZH)) {
      expect(ZH[key]).toBe(COMPARE_ZH[key]);
      expect(EN[key]).toBe(COMPARE_EN[key]);
    }
  });

  it("resolves every sentence the surface renders", () => {
    const strings = createCompareStrings(key => (key in ZH ? (ZH[key] as string) : `missing:${key}`));

    for (const [field, value] of Object.entries(strings)) {
      expect(value, `${field} did not resolve`).not.toContain("missing:");
      expect(value, `${field} is empty`).not.toBe("");
    }
  });

  it("translates the surface's own labels in both languages", () => {
    expect(ZH["compare.tabTitle"]).toBe("分支对比");
    expect(EN["compare.tabTitle"]).toBe("Branch Compare");
    expect(ZH["compare.empty"]).toBeTruthy();
    expect(EN["compare.empty"]).toBeTruthy();
  });
});

describe("the chunk route", () => {
  it("names the file the build emits, under the package id", () => {
    // The loader keys the module table as `<id>/<chunk>`; a chunk that registers
    // under the package id alone would be rejected as a duplicate factory.
    expect(compareChunkRoute()).toEqual({ chunk: "client.compare.js", id: "dsh-git-explorer/client.compare.js" });
  });

  it("is fetched by name from the source the build bundles", async () => {
    // The route record is data, but the specifier handed to `require.async` is
    // built from it at runtime; the literal has to exist in the loader for the
    // chunk to be reachable at all.
    expect(await source("src/client/compare/chunk-loader.ts")).toContain("client.compare.js");
  });

  it("is handed the loader require by the entry", async () => {
    // Two consumers now share the one hand-over the wrapper performs: the
    // platform modules the header action borrows, and this chunk route.
    const entry = await source("src/client/entry.ts");
    expect(entry).toContain("bootCompareChunk");
    expect(entry).toContain("loadCompareChunk");
  });

  it("starts the surface from the entry's resolved copy", async () => {
    // The chunk cannot bind a locale seat of its own, so the entry resolves the
    // copy and passes the loader through the view's wiring.
    const entry = await source("src/client/entry.ts");
    expect(entry).toContain("createCompareStrings");
    expect(entry).toContain("compare: { strings: createCompareStrings(t), load: loadCompareChunk }");
  });
});
