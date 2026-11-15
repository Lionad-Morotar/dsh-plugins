/**
 * The router: which block draws which language, and how one chunk is fetched.
 *
 * The chunk set comes from the language catalogue, so most of these assertions
 * are about the agreement between three things that cannot import each other at
 * build time: the catalogue's block table, the files this package ships, and the
 * marker each chunk carries. The loader is faked so the test can prove the
 * caching and retry rules without a browser.
 */
import { existsSync } from "node:fs";

import { describe, expect, it } from "vitest";
import { LANGUAGE_CHUNKS, LANGUAGE_CHUNK_LANGUAGES } from "dsh-text-languages/index.ts";

import type { LanguageChunkModule, LoaderRequire } from "../src/contract.ts";
import { createLanguageRouter } from "../src/router.ts";

/** A loader require whose async half records specifiers and answers from a table. */
function fakeLoader(answer: (specifier: string) => unknown): { require: LoaderRequire; calls: string[] } {
  const calls: string[] = [];
  const require = Object.assign(
    (specifier: string) => {
      throw new Error(`unexpected sync require(${specifier})`);
    },
    {
      async: async (specifier: string) => {
        calls.push(specifier);
        return answer(specifier);
      },
    },
  );
  return { require: require as LoaderRequire, calls };
}

/** A chunk module with the shape a real chunk must have. */
function chunkModule(block: string, overrides: Partial<LanguageChunkModule> = {}): LanguageChunkModule {
  return {
    renderer: block,
    mount: () => ({ update() {}, revealRange() {}, clearSelection() {}, destroy() {} }),
    tokenize: () => [],
    ...overrides,
  };
}

describe("the language router", () => {
  it("names the chunk after the consumer's package", () => {
    const router = createLanguageRouter("dsh-review-map");
    expect(router.route("typescript")).toEqual({
      chunk: "client.lang-typescript.js",
      id: "dsh-review-map/client.lang-typescript.js",
    });
  });

  it("has no route for a language the catalogue leaves monochrome", () => {
    const router = createLanguageRouter("dsh-review-map");
    expect(router.route("plaintext")).toBeNull();
    expect(router.has("plaintext")).toBe(false);
    expect(router.route("not-a-language")).toBeNull();
  });

  it("ships one entry file per block the catalogue assigns", () => {
    const router = createLanguageRouter("dsh-review-map");
    expect([...router.chunkIds]).toEqual(Object.keys(LANGUAGE_CHUNK_LANGUAGES));
    for (const chunk of new Set(Object.values(LANGUAGE_CHUNKS))) {
      const block = chunk.replace(/^client\.lang-/u, "").replace(/\.js$/u, "");
      expect(existsSync(new URL(`../src/chunks/${block}.tsx`, import.meta.url)), block).toBe(true);
    }
  });

  it("refuses to fetch before the loader hands its require over", async () => {
    const router = createLanguageRouter("dsh-review-map");
    await expect(router.load("typescript")).rejects.toThrow(/loader require was not handed over/u);
  });

  it("fetches each block once, even for languages that share it", async () => {
    const router = createLanguageRouter("dsh-review-map");
    const { require, calls } = fakeLoader(specifier => chunkModule(specifier.replace(/^\.\/client\.lang-|\.js$/gu, "")));
    router.boot(require);
    const [typescript, again, vue, svelte] = await Promise.all([
      router.load("typescript"),
      router.load("typescript"),
      router.load("vue"),
      router.load("svelte"),
    ]);
    expect(typescript).toBe(again);
    expect(vue).toBe(svelte);
    expect(calls.sort()).toEqual(["./client.lang-html.js", "./client.lang-typescript.js"]);
  });

  it("rejects a chunk that names another block, and retries the fetch next time", async () => {
    const router = createLanguageRouter("dsh-review-map");
    let attempt = 0;
    const { require, calls } = fakeLoader(() => {
      attempt += 1;
      return attempt === 1 ? chunkModule("json") : chunkModule("typescript");
    });
    router.boot(require);
    await expect(router.load("typescript")).rejects.toThrow(/is not the typescript renderer/u);
    await expect(router.load("typescript")).resolves.toMatchObject({ renderer: "typescript" });
    expect(calls).toEqual(["./client.lang-typescript.js", "./client.lang-typescript.js"]);
  });

  it("accepts an editor-only chunk, so an older bundle still draws files", async () => {
    const router = createLanguageRouter("dsh-review-map");
    const { require } = fakeLoader(() => ({
      renderer: "typescript",
      mount: () => ({ update() {}, revealRange() {}, clearSelection() {}, destroy() {} }),
    }));
    router.boot(require);
    await expect(router.load("typescript")).resolves.toMatchObject({ renderer: "typescript" });
  });
});
