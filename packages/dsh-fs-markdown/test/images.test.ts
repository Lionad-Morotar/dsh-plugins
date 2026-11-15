/**
 * The block-image scanner.
 *
 * The rules that matter are the boundaries: an image alone on a line is a
 * picture, an image inside a sentence or a fence is not, and a destination with
 * parentheses in it is still one destination. Asserting them here keeps the
 * decoration planner and the widget from disagreeing about what a line is.
 */
import { describe, expect, it } from "vitest";

import { imageIntersects, parseImageLine, planImages } from "../src/client/images.ts";

const PNG = "docs/debug/a.png";

describe("parseImageLine", () => {
  it("reads alt text and destination", () => {
    expect(parseImageLine(`![shot](${PNG})`)).toEqual({ alt: "shot", destination: PNG, destinationAt: 8 });
  });

  it("accepts an empty alt", () => {
    expect(parseImageLine(`![](${PNG})`)?.alt).toBe("");
  });

  it("drops a title", () => {
    expect(parseImageLine(`![shot](${PNG} "the shot")`)?.destination).toBe(PNG);
  });

  it("keeps the contents of an angle destination", () => {
    expect(parseImageLine("![shot](<docs/a b.png>)")).toEqual({
      alt: "shot",
      destination: "docs/a b.png",
      destinationAt: 9,
    });
  });

  it("keeps balanced parentheses in the destination", () => {
    expect(parseImageLine("![shot](docs/a(1).png)")?.destination).toBe("docs/a(1).png");
  });

  it("refuses a line with text after the image", () => {
    expect(parseImageLine(`![shot](${PNG}) and more`)).toBeUndefined();
  });

  it("refuses an inline image inside a sentence", () => {
    expect(parseImageLine(`see ![shot](${PNG})`)).toBeUndefined();
  });

  it("refuses a reference-style image", () => {
    expect(parseImageLine("![shot][ref]")).toBeUndefined();
  });

  it("refuses an empty destination", () => {
    expect(parseImageLine("![shot]()")).toBeUndefined();
    expect(parseImageLine("![shot](<>)")).toBeUndefined();
  });
});

describe("planImages", () => {
  it("finds an image line and its exact range", () => {
    const text = `# t\n\n![shot](${PNG})\n\nplain\n`;
    const blocks = planImages(text);
    expect(blocks).toHaveLength(1);
    expect(blocks[0]?.from).toBe(text.indexOf("![shot]"));
    expect(blocks[0]?.to).toBe(text.indexOf("\n", text.indexOf("![shot]")));
    expect(blocks[0]?.alt).toBe("shot");
    expect(blocks[0]?.destination).toBe(PNG);
  });

  it("points destinationFrom at the destination, wherever the indentation is", () => {
    const text = `  ![shot](${PNG})\n`;
    const block = planImages(text)[0];
    expect(block).toBeDefined();
    expect(text.slice(block!.destinationFrom, block!.destinationFrom + PNG.length)).toBe(PNG);
  });

  it("keeps document order across several images", () => {
    const text = "![a](a.png)\n\ntext\n\n![b](b.png)\n";
    expect(planImages(text).map(block => block.destination)).toEqual(["a.png", "b.png"]);
  });

  it("never scans a fenced block", () => {
    expect(planImages("```md\n![a](a.png)\n```\n")).toEqual([]);
  });

  it("never scans the frontmatter", () => {
    expect(planImages("---\ncover: ![a](a.png)\n---\n")).toEqual([]);
  });

  it("leaves an inline image to the source", () => {
    expect(planImages(`see ![shot](${PNG}) here\n`)).toEqual([]);
  });

  it("answers nothing for a document with no images", () => {
    expect(planImages("# t\n\nplain\n")).toEqual([]);
  });
});

describe("imageIntersects", () => {
  const block = { from: 10, to: 40 } as Parameters<typeof imageIntersects>[0];

  it("is false when nothing is selected", () => {
    expect(imageIntersects(block, null)).toBe(false);
  });

  it("is true for a caret inside the line", () => {
    expect(imageIntersects(block, { from: 20, to: 20 })).toBe(true);
  });

  it("is true for a selection that covers it", () => {
    expect(imageIntersects(block, { from: 0, to: 100 })).toBe(true);
  });

  it("is false for a caret outside it", () => {
    expect(imageIntersects(block, { from: 41, to: 41 })).toBe(false);
  });
});
