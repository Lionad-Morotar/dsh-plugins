/**
 * The highlighter's loader contract: one chunk fetch, tokens keyed by row,
 * and silence for every failure.
 *
 * The real highlighter's whole job is fetching chunks through the loader's
 * require, so the tests hand it a fake require and a fake chunk. Each case
 * re-imports the module because the boot hand-over and the pending request
 * live at module scope, which is exactly the state a page boot owns.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { LoaderRequire } from "dsh-text-highlight/contract.ts";
import type { DiffHighlightLayout } from "../src/client/model.ts";

type HighlightModule = typeof import("../src/client/highlight.ts");
type ChunkModule = typeof import("../src/client/highlight-chunk.ts");

async function freshHighlight(): Promise<HighlightModule> {
  vi.resetModules();
  return import("../src/client/highlight.ts");
}

async function freshChunk(): Promise<ChunkModule> {
  vi.resetModules();
  return import("../src/client/highlight-chunk.ts");
}

/** A require that only answers async chunk requests, recording each one. */
function fakeRequire(answer: (specifier: string) => Promise<unknown>) {
  const requests: string[] = [];
  const require = Object.assign(
    (_specifier: string): unknown => {
      throw new Error("the highlighter never uses sync require");
    },
    {
      async: async (specifier: string): Promise<unknown> => {
        requests.push(specifier);
        return answer(specifier);
      },
    },
  ) as LoaderRequire;
  return { require, requests };
}

/** A chunk that colours `const b` differently so sides are distinguishable. */
function fakeChunk() {
  return {
    renderer: "highlight" as const,
    boot: vi.fn(),
    languageOf: (path: string) => (path.endsWith(".ts") ? "typescript" : null),
    tokenize: async (text: string, _id: string) =>
      text.split("\n").map(line => [
        { from: 0, to: line.length, className: line.includes("b = 2") ? "hl-syn-del" : "hl-syn-add" },
      ]),
  };
}

const LAYOUT: DiffHighlightLayout = {
  firstLine: "const a = 1;",
  blocks: [{ old: "const a = 1;\nconst b = 2;", new: "const a = 1;\nconst c = 3;" }],
  lines: [
    { key: "1:1", block: 0, side: "new", line: 0 },
    { key: "2:x", block: 0, side: "old", line: 1 },
    { key: "x:2", block: 0, side: "new", line: 1 },
  ],
};

describe("the lazy chunk loader", () => {
  let highlight: HighlightModule;

  beforeEach(async () => {
    highlight = await freshHighlight();
  });

  it("fetches the catalogue chunk once, hands it the require, and keys tokens by row", async () => {
    const chunk = fakeChunk();
    const { require, requests } = fakeRequire(async () => chunk);
    highlight.boot(require);
    const highlighter = highlight.createDiffHighlighter();

    const first = await highlighter.highlight("src/a.ts", LAYOUT);
    const second = await highlighter.highlight("src/b.ts", LAYOUT);

    expect(requests).toEqual(["./client.highlight.js"]);
    expect(chunk.boot).toHaveBeenCalledWith(require);
    expect(first.get("2:x")?.[0]?.className).toBe("hl-syn-del");
    expect(first.get("x:2")?.[0]?.className).toBe("hl-syn-add");
    expect(second.size).toBe(3);
  });

  it("stays silent when the loader require was never handed over", async () => {
    const highlighter = highlight.createDiffHighlighter();
    const tokens = await highlighter.highlight("src/a.ts", LAYOUT);
    expect(tokens).toBe(highlight.NO_HIGHLIGHT);
  });

  it("stays silent when the language has no chunk, without tokenizing", async () => {
    const chunk = fakeChunk();
    const { require } = fakeRequire(async () => chunk);
    highlight.boot(require);

    const tokens = await highlight.createDiffHighlighter().highlight("assets/logo.png", LAYOUT);

    expect(tokens).toBe(highlight.NO_HIGHLIGHT);
  });

  it("retries a failed chunk fetch instead of staying monochrome for the page's life", async () => {
    let available = false;
    const chunk = fakeChunk();
    const { require, requests } = fakeRequire(async () => {
      if (!available) throw new Error("404");
      return chunk;
    });
    highlight.boot(require);
    const highlighter = highlight.createDiffHighlighter();

    expect(await highlighter.highlight("src/a.ts", LAYOUT)).toBe(highlight.NO_HIGHLIGHT);
    available = true;
    const tokens = await highlighter.highlight("src/a.ts", LAYOUT);

    expect(requests).toHaveLength(2);
    expect(tokens.size).toBe(3);
  });

  it("refuses a chunk without the marker, silently and retryably", async () => {
    const { require, requests } = fakeRequire(async () => ({ languageOf: () => "typescript" }));
    highlight.boot(require);
    const highlighter = highlight.createDiffHighlighter();

    expect(await highlighter.highlight("src/a.ts", LAYOUT)).toBe(highlight.NO_HIGHLIGHT);
    expect(await highlighter.highlight("src/a.ts", LAYOUT)).toBe(highlight.NO_HIGHLIGHT);
    expect(requests).toHaveLength(2);
  });

  it("stays silent when the tokenizer throws on a half-written file", async () => {
    const chunk = { ...fakeChunk(), tokenize: async () => { throw new Error("parse"); } };
    const { require } = fakeRequire(async () => chunk);
    highlight.boot(require);

    const tokens = await highlight.createDiffHighlighter().highlight("src/a.ts", LAYOUT);

    expect(tokens).toBe(highlight.NO_HIGHLIGHT);
  });
});

describe("the chunk's language decision", () => {
  it("names the catalogue language for a known suffix and null for a surface that stays plain", async () => {
    const chunk = await freshChunk();

    expect(chunk.languageOf("src/a.ts", undefined)).toBe("typescript");
    expect(chunk.languageOf("README.md", undefined)).toBe("markdown");
    expect(chunk.languageOf("assets/logo.png", undefined)).toBeNull();
    expect(chunk.languageOf("data.unknownext", undefined)).toBeNull();
  });

  it("fetches the grammar under this package's own chunk name", async () => {
    const chunk = await freshChunk();
    const grammar = {
      renderer: "typescript",
      mount: () => {
        throw new Error("mount is not used by the diff");
      },
      tokenize: async (text: string) => text.split("\n").map(line => [{ from: 0, to: line.length, className: "hl-syn-plain" }]),
    };
    const { require, requests } = fakeRequire(async specifier => {
      if (specifier === "./client.lang-typescript.js") return grammar;
      throw new Error(`unexpected chunk ${specifier}`);
    });
    chunk.boot(require);

    const lines = await chunk.tokenize("const a = 1;\nconst b = 2;", "typescript");

    expect(requests).toEqual(["./client.lang-typescript.js"]);
    expect(lines).toHaveLength(2);
    expect(lines[0]?.[0]?.className).toBe("hl-syn-plain");
  });
});
