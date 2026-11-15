/**
 * The reference recogniser, against documents rather than a browser.
 *
 * Every assertion here is about a string and an offset: which construct a
 * reader pointing at a character is pointing at, and whether the text around it
 * reads as a name. The gesture that supplies the offset is a separate concern
 * and is asserted in `editor.test.ts`.
 */
import { describe, expect, it } from "vitest";

import { referenceAt } from "../src/client/decorations.ts";
import { followTargetAt, hasFollowModifier, pathTokenAt } from "../src/client/references.ts";

/** The offset of one occurrence of `needle`, for readable assertions. */
function at(text: string, needle: string, occurrence = 0): number {
  let from = 0;
  for (let index = 0; index <= occurrence; index += 1) {
    const found = text.indexOf(needle, from);
    if (found === -1) throw new Error(`missing ${needle}`);
    from = found;
    if (index < occurrence) from += needle.length;
  }
  return from;
}

describe("referenceAt", () => {
  it("answers a link's destination from a position inside its label", () => {
    const text = "see [the doc](docs/a.md) for more";
    expect(referenceAt(text, at(text, "the doc"))).toEqual({ target: "docs/a.md", kind: "link" });
  });

  it("answers the same destination from the hidden part of the link", () => {
    // Source mode shows `](docs/a.md)`; the construct is the same one.
    const text = "see [the doc](docs/a.md) for more";
    expect(referenceAt(text, at(text, "docs/a.md"))).toEqual({ target: "docs/a.md", kind: "link" });
  });

  it("answers a code span's own text", () => {
    const text = "open `docs/a.md` now";
    expect(referenceAt(text, at(text, "docs/a.md"))).toEqual({ target: "docs/a.md", kind: "code" });
  });

  it("answers a code span inside a table row", () => {
    // The row is scanned as one line; the pipes are ordinary characters to it.
    const text = "| S01 | `docs/debug/03.png` | ok |\n| --- | --- | --- |";
    expect(referenceAt(text, at(text, "03.png"))).toEqual({ target: "docs/debug/03.png", kind: "code" });
  });

  it("answers a link inside a heading", () => {
    const text = "## [Notes](notes.md)";
    expect(referenceAt(text, at(text, "Notes"))).toEqual({ target: "notes.md", kind: "link" });
  });

  it("leaves ordinary prose alone", () => {
    const text = "the quick brown fox";
    expect(referenceAt(text, at(text, "brown"))).toBeUndefined();
  });

  it("does not answer an image, which this renderer leaves literal", () => {
    const text = "![shot](docs/a.png)";
    expect(referenceAt(text, at(text, "shot"))).toBeUndefined();
  });

  it("does not answer past the end of a construct", () => {
    const text = "see [the doc](docs/a.md) for more";
    const end = at(text, ")") + 1;
    expect(referenceAt(text, end)).toBeUndefined();
  });
});

describe("pathTokenAt", () => {
  it("grows a bare path in both directions", () => {
    const text = "screenshots live in docs/debug/a.png for now";
    expect(pathTokenAt(text, at(text, "debug"))).toBe("docs/debug/a.png");
  });

  it("drops the punctuation the sentence put around it", () => {
    const text = "see docs/debug/a.png.";
    expect(pathTokenAt(text, at(text, "a.png"))).toBe("docs/debug/a.png");
    const wrapped = "(see docs/debug/a.png)";
    expect(pathTokenAt(wrapped, at(wrapped, "a.png"))).toBe("docs/debug/a.png");
  });

  it("keeps a single segment that reads as a file name", () => {
    const text = "open README.md next";
    expect(pathTokenAt(text, at(text, "README"))).toBe("README.md");
  });

  it("refuses a version and a decimal", () => {
    expect(pathTokenAt("shipped in v1.2 today", 13)).toBeUndefined();
    expect(pathTokenAt("scored 1.0 overall", 8)).toBeUndefined();
  });

  it("refuses a command-line flag", () => {
    expect(pathTokenAt("pass --force now", 7)).toBeUndefined();
  });

  it("refuses a word with no suffix and no separator", () => {
    expect(pathTokenAt("just a word here", 7)).toBeUndefined();
  });
});

describe("followTargetAt", () => {
  it("prefers a construct over the bare text around it", () => {
    const text = "see [docs/b.md](docs/a.md) now";
    expect(followTargetAt(text, at(text, "docs/b.md"))).toBe("docs/a.md");
  });

  it("holds a code span to the path rules", () => {
    // A document is full of commands in backticks; none of them is a file.
    const text = "run `npm run build` first";
    expect(followTargetAt(text, at(text, "npm"))).toBeUndefined();
  });

  it("takes a link's destination as written", () => {
    const text = "[read](https://example.com/a)";
    expect(followTargetAt(text, at(text, "read"))).toBe("https://example.com/a");
  });

  it("falls back to a bare path in running text", () => {
    const text = "see docs/debug/a.png for the shot";
    expect(followTargetAt(text, at(text, "debug"))).toBe("docs/debug/a.png");
  });
});

describe("hasFollowModifier", () => {
  it("accepts command and control", () => {
    expect(hasFollowModifier({ metaKey: true })).toBe(true);
    expect(hasFollowModifier({ ctrlKey: true })).toBe(true);
    expect(hasFollowModifier({ metaKey: false, ctrlKey: false })).toBe(false);
    expect(hasFollowModifier({})).toBe(false);
  });
});
