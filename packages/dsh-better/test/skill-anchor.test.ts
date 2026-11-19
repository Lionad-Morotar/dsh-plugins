/**
 * Where the parameter list hangs from.
 *
 * The composer is a Lexical editor: `[data-composer-input]` is the whole
 * editable root, while `[data-composer-text-ref]` marks the *tokens* inside it
 * (a skill name, a file reference). Keying the anchor on the token attribute
 * meant a caret in ordinary words matched nothing and the list fell back to the
 * last token in the DOM — the `/skill` at the start of the draft — so it opened
 * at the first line no matter where the user was typing. These cases pin the
 * caret as the anchor and keep the token as a last resort.
 *
 * The stub document stands in for layout: jsdom reports every rect as zero, so
 * the geometry is supplied per node instead of measured.
 */
import { describe, expect, it } from "vitest";

import { paramAnchorBox } from "../src/client/skill-enhancer.tsx";

/** One measured rect, in viewport coordinates. */
interface Rect {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
  readonly height: number;
}

/** Build a rect from its left/top and size. */
function rect(left: number, top: number, width: number, height: number): Rect {
  return { left, right: left + width, top, bottom: top + height, height };
}

/** A text node whose characters each carry their own rect. */
interface StubText {
  readonly nodeType: 3;
  readonly parentElement: StubElement;
  readonly length: number;
  readonly chars: readonly Rect[];
  readonly collapsedRect?: Rect;
  /** The union of one character range, or the whole-line caret rect when collapsed. */
  rectOf(from: number, to: number): Rect;
}

/** An element that knows its parent chain and its measured box. */
interface StubElement {
  readonly nodeType: 1;
  readonly parent: StubElement | undefined;
  readonly box: Rect;
  readonly lineBoxes?: readonly Rect[];
  readonly lastElementChild?: StubElement;
  readonly marker?: "editor" | "token";
  closest(selector: string): StubElement | null;
  getBoundingClientRect(): Rect;
  getClientRects(): readonly Rect[];
}

/** The character rects of one run: every glyph ten pixels wide on one line. */
function run(left: number, top: number, text: string): readonly Rect[] {
  return [...text].map((_char, index) => rect(left + index * 10, top, 10, 18));
}

/** Build an element stub; children/parents are wired by the caller. */
function element(options: {
  readonly box: Rect;
  readonly parent?: StubElement;
  readonly lastElementChild?: StubElement;
  readonly lineBoxes?: readonly Rect[];
  readonly marker?: "editor" | "token";
}): StubElement {
  const node: StubElement = {
    nodeType: 1,
    parent: options.parent,
    box: options.box,
    lineBoxes: options.lineBoxes,
    lastElementChild: options.lastElementChild,
    marker: options.marker,
    getBoundingClientRect: () => node.box,
    getClientRects: () => node.lineBoxes ?? [node.box],
    closest(selector: string) {
      const wanted = selector === "[data-composer-input]" ? "editor" : selector === "[data-composer-text-ref]" ? "token" : undefined;
      if (wanted === undefined) return null;
      let cursor: StubElement | undefined = node;
      while (cursor !== undefined) {
        if (cursor.marker === wanted) return cursor;
        cursor = cursor.parent;
      }
      return null;
    },
  };
  return node;
}

/** Build a text node inside an element. */
function text(content: string, parent: StubElement, collapsedRect?: Rect): StubText {
  const chars = run(0, 0, content);
  const node: StubText = {
    nodeType: 3,
    parentElement: parent,
    length: content.length,
    chars,
    collapsedRect,
    rectOf(from: number, to: number): Rect {
      if (from === to) {
        if (node.collapsedRect !== undefined) return node.collapsedRect;
        const index = Math.max(0, Math.min(chars.length - 1, from - 1));
        const char = chars[index] ?? rect(0, 0, 0, 0);
        return { left: char.right, right: char.right, top: char.top, bottom: char.bottom, height: char.height };
      }
      const slice = chars.slice(from, to);
      if (slice.length === 0) return rect(0, 0, 0, 0);
      const left = Math.min(...slice.map(entry => entry.left));
      const right = Math.max(...slice.map(entry => entry.right));
      const top = Math.min(...slice.map(entry => entry.top));
      const bottom = Math.max(...slice.map(entry => entry.bottom));
      return { left, right, top, bottom, height: bottom - top };
    },
  };
  return node;
}

/** A range stub over one text node. */
function caretRange(node: StubText, offset: number) {
  return {
    collapsed: true,
    startContainer: node,
    startOffset: offset,
    endContainer: node,
    endOffset: offset,
    getBoundingClientRect: () => node.rectOf(offset, offset),
  };
}

/** Build the document stub around one editor and an optional selection. */
function stubDoc(options: {
  readonly editor?: StubElement | null;
  readonly tokens?: readonly StubElement[];
  readonly range?: ReturnType<typeof caretRange> | null;
}): Document {
  const tokens = options.tokens ?? [];
  return {
    getSelection: () => (options.range === undefined || options.range === null ? null : { rangeCount: 1, getRangeAt: () => options.range }),
    querySelector: (selector: string) => (selector === "[data-composer-input]" ? (options.editor ?? null) : null),
    querySelectorAll: (selector: string) => (selector === "[data-composer-text-ref]" ? tokens : []),
    createRange: () => {
      let startNode: StubText | undefined;
      let start = 0;
      let end = 0;
      return {
        setStart: (node: StubText, offset: number) => {
          startNode = node;
          start = offset;
        },
        setEnd: (_node: StubText, offset: number) => {
          end = offset;
        },
        getBoundingClientRect: () => (startNode === undefined ? rect(0, 0, 0, 0) : startNode.rectOf(start, end)),
      };
    },
  } as unknown as Document;
}

/** One long draft line, as the composer lays it out: the skill token first, then plain words. */
function longDraft(): {
  editor: StubElement;
  tokens: StubElement[];
  caret: StubText;
} {
  const editor = element({ box: rect(24, 560, 900, 108), marker: "editor", lineBoxes: [rect(24, 560, 900, 36), rect(24, 596, 900, 36), rect(24, 632, 900, 36)] });
  const token = element({ box: rect(40, 566, 130, 18), parent: editor, marker: "token" });
  const plain = element({ box: rect(24, 632, 900, 36), parent: editor });
  const caret = text("--scope 阿塞佛", plain, rect(812, 632, 0, 18));
  return { editor, tokens: [token], caret };
}

describe("paramAnchorBox", () => {
  it("anchors on the caret when it sits in ordinary words on a later line", () => {
    const { editor, tokens, caret } = longDraft();
    const doc = stubDoc({ editor, tokens, range: caretRange(caret, caret.length) });

    expect(paramAnchorBox(doc)).toEqual({ left: 812, right: 812, top: 632, bottom: 650 });
  });

  it("anchors on the caret inside the skill token itself, not on the token's left edge", () => {
    const editor = element({ box: rect(24, 560, 900, 36), marker: "editor" });
    const token = element({ box: rect(40, 566, 130, 18), parent: editor, marker: "token" });
    const word = text("flow-workflow", token, rect(150, 566, 0, 18));
    const doc = stubDoc({ editor, tokens: [token], range: caretRange(word, word.length) });

    expect(paramAnchorBox(doc)).toEqual({ left: 150, right: 150, top: 566, bottom: 584 });
  });

  it("measures the character behind the caret when the collapsed range reports no height", () => {
    const editor = element({ box: rect(24, 560, 900, 36), marker: "editor" });
    const line = element({ box: rect(24, 560, 900, 36), parent: editor });
    const chars = run(70, 566, "--sc");
    const zero = rect(110, 566, 0, 0);
    const node: StubText = {
      nodeType: 3,
      parentElement: line,
      length: 4,
      chars,
      collapsedRect: zero,
      rectOf: (from: number, to: number) => {
        if (from === to) return zero;
        const slice = chars.slice(from, to);
        const left = Math.min(...slice.map(entry => entry.left));
        const right = Math.max(...slice.map(entry => entry.right));
        return { left, right, top: 566, bottom: 584, height: 18 };
      },
    };
    const doc = stubDoc({ editor, range: caretRange(node, 4) });

    // The character behind the caret ends at 110, which is where the caret is.
    expect(paramAnchorBox(doc)?.left).toBe(110);
  });

  it("falls back to the editor's last line when the host dropped the selection", () => {
    const { editor, tokens } = longDraft();
    const doc = stubDoc({ editor, tokens, range: null });

    expect(paramAnchorBox(doc)).toEqual({ left: 24, right: 24, top: 632, bottom: 668 });
  });

  it("uses the last visual line of a wrapped block, not the block's first", () => {
    const editor = element({ box: rect(24, 560, 900, 108), marker: "editor" });
    const paragraph = element({
      box: rect(24, 596, 900, 72),
      parent: editor,
      lineBoxes: [rect(24, 596, 900, 36), rect(24, 632, 900, 36)],
    });
    (editor as { lastElementChild?: StubElement }).lastElementChild = paragraph;
    const doc = stubDoc({ editor, tokens: [], range: null });

    expect(paramAnchorBox(doc)?.top).toBe(632);
  });

  it("ignores a selection that is not in the composer", () => {
    const { editor, tokens, caret } = longDraft();
    const transcript = element({ box: rect(200, 40, 600, 500) });
    const prose = text("前面这段是对话正文", transcript, rect(210, 60, 0, 18));
    const doc = stubDoc({ editor, tokens, range: caretRange(prose, prose.length) });

    // Falls back to the composer; anchoring on the transcript would put the list
    // over the conversation and read as a stray popup.
    expect(paramAnchorBox(doc)?.top).toBe(632);
  });

  it("answers nothing when the page has no composer", () => {
    const doc = stubDoc({ editor: null, tokens: [], range: null });
    expect(paramAnchorBox(doc)).toBeUndefined();
  });
});
