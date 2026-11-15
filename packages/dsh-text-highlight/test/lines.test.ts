/**
 * The line tokenizer: one text in, one span list per line out.
 *
 * The parser here is deliberately trivial. What is under test is the arithmetic
 * between a tree that speaks document offsets and consumers that speak line
 * offsets — the part a real grammar would hide behind its own correctness.
 */
import { StreamLanguage, type StreamParser } from "@codemirror/language";
import { describe, expect, it } from "vitest";

import { highlightLines } from "../src/lines.ts";

/** A ten-line toy grammar: `let` is a keyword, digits are numbers, `//` is a comment. */
const parser: StreamParser<Record<string, never>> = {
  name: "toy",
  startState: () => ({}),
  token(stream) {
    if (stream.match("//")) {
      stream.skipToEnd();
      return "comment";
    }
    if (stream.match(/^\d+/u)) return "number";
    if (stream.match(/^(let|const)\b/u)) return "keyword";
    if (stream.match(/^[A-Za-z_$][\w$]*/u)) return "variableName";
    stream.next();
    return null;
  },
};

const grammar = StreamLanguage.define(parser);

/** Slice one line by its spans, so a test reads tokens rather than offsets. */
function tokensOf(line: string, spans: readonly { from: number; to: number; className: string }[]) {
  return spans.map(span => ({ text: line.slice(span.from, span.to), className: span.className }));
}

describe("highlightLines", () => {
  it("returns one entry per line, including a trailing empty one", () => {
    expect(highlightLines("a\nb\n", grammar)).toHaveLength(3);
    expect(highlightLines("", grammar)).toHaveLength(1);
  });

  it("reports offsets relative to the line, not the document", () => {
    const text = "let first = 1;\nlet second = 22;";
    const lines = highlightLines(text, grammar);
    const second = text.split("\n")[1] ?? "";
    const tokens = tokensOf(second, lines[1] ?? []);
    expect(tokens).toEqual([
      { text: "let", className: "hl-syn-keyword" },
      { text: "22", className: "hl-syn-number" },
    ]);
    for (const span of lines[1] ?? []) {
      expect(span.from).toBeGreaterThanOrEqual(0);
      expect(span.to).toBeLessThanOrEqual(second.length);
      expect(span.to).toBeGreaterThan(span.from);
    }
  });

  it("splits a highlight that crosses a line break without inventing a span", () => {
    const text = "let a = 1;\n// one\n// two\nlet b = 2;";
    const lines = highlightLines(text, grammar);
    const second = "// one";
    expect(tokensOf(second, lines[1] ?? [])).toEqual([{ text: "// one", className: "hl-syn-comment" }]);
    expect(tokensOf("// two", lines[2] ?? [])).toEqual([{ text: "// two", className: "hl-syn-comment" }]);
    expect(tokensOf("let b = 2;", lines[3] ?? [])[0]).toEqual({ text: "let", className: "hl-syn-keyword" });
  });

  it("leaves plain text unstyled rather than throwing", () => {
    expect(highlightLines("plain words only", grammar)[0]).toEqual([]);
  });
});
