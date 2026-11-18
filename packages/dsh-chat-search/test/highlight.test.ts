/**
 * The highlight engine, driven through a real (jsdom) document.
 *
 * Every case asserts what a reader would see: which spans of text end up
 * highlighted, and which text the engine refuses to look at. Nothing here
 * asserts how the haystack is built, because the mapping is the implementation
 * detail most likely to change while the visible result must not.
 *
 * jsdom is constructed by hand rather than through vitest's `jsdom` environment:
 * the repo keeps a single global window so a client bundle under test cannot
 * resolve a different `document` than the one the test built.
 */
import { createRequire } from "node:module";

import { describe, expect, it } from "vitest";

import {
  HIGHLIGHT_ACTIVE,
  HIGHLIGHT_ALL,
  HIGHLIGHT_STYLE_VARS,
  createHighlighter,
} from "../src/client/highlight.ts";
import { extractTexts } from "../src/host/extract.ts";
import { compilePattern, scanTexts } from "../src/host/search.ts";

/**
 * jsdom, loaded through `require` because the package ships no declarations.
 *
 * `@types/jsdom` is not installed in this repo (the sibling packages that use
 * jsdom carry the same TS7016), and adding a dependency to satisfy one test file
 * is not worth it. The narrow structural types below are all this suite needs.
 */
interface JsdomWindow {
  readonly document: Document;
}

interface JsdomInstance {
  readonly window: JsdomWindow;
}

type JsdomConstructor = new (html: string) => JsdomInstance;

const { JSDOM } = createRequire(import.meta.url)("jsdom") as { JSDOM: JsdomConstructor };

/** One jsdom surface plus the highlighter bound to its body. */
function surface(html: string): {
  dom: JsdomInstance;
  doc: Document;
  root: HTMLElement;
  highlighter: ReturnType<typeof createHighlighter>;
} {
  const dom = new JSDOM(`<!doctype html><body><div id="root">${html}</div></body>`);
  const doc = dom.window.document;
  const root = doc.getElementById("root") as HTMLElement;
  return { dom, doc, root, highlighter: createHighlighter(root) };
}

/** The text each range covers, in document order. */
function texts(ranges: readonly Range[]): string[] {
  return ranges.map(range => range.toString());
}

/**
 * Install a fake highlight surface on a jsdom window.
 *
 * jsdom ships neither `CSS.highlights` nor `Highlight`, so the native path has
 * to be simulated. The fake records exactly what was set and deleted, which is
 * what the assertions need.
 * @param dom - the surface to install onto.
 * @returns the recorded registry operations.
 */
function installHighlightApi(dom: JsdomInstance): {
  set: Array<{ name: string; ranges: Range[] }>;
  deleted: string[];
} {
  const set: Array<{ name: string; ranges: Range[] }> = [];
  const deleted: string[] = [];
  const registry = {
    set(name: string, highlight: unknown): void {
      set.push({ name, ranges: (highlight as { ranges: Range[] }).ranges });
    },
    delete(name: string): boolean {
      deleted.push(name);
      return true;
    },
  };
  class FakeHighlight {
    readonly ranges: Range[];
    constructor(...ranges: Range[]) {
      this.ranges = ranges;
    }
  }
  const scope = dom.window as unknown as Record<string, unknown>;
  scope["CSS"] = { highlights: registry };
  scope["Highlight"] = FakeHighlight;
  return { set, deleted };
}

/**
 * Point the module's `globalThis` reads at one jsdom window.
 *
 * The engine reads `CSS.highlights` and `Highlight` off `globalThis` at call
 * time, so the test has to make that global look like the page. The previous
 * values are restored by the caller to keep suites independent.
 * @param dom - the window to expose.
 * @returns a function that restores what was there before.
 */
function useGlobals(dom: JsdomInstance): () => void {
  const target = globalThis as unknown as Record<string, unknown>;
  const previous = { CSS: target["CSS"], Highlight: target["Highlight"] };
  target["CSS"] = (dom.window as unknown as Record<string, unknown>)["CSS"];
  target["Highlight"] = (dom.window as unknown as Record<string, unknown>)["Highlight"];
  return () => {
    target["CSS"] = previous.CSS;
    target["Highlight"] = previous.Highlight;
  };
}

describe("matching inside one text node", () => {
  it("returns one range per match with the right boundaries", () => {
    const { highlighter } = surface("<p>alpha beta alpha</p>");
    const result = highlighter.apply(/alpha/g, 0);
    expect(result.total).toBe(2);
    expect(texts(result.ranges)).toEqual(["alpha", "alpha"]);
  });

  it("reports the match the caller asked to make current", () => {
    const { highlighter } = surface("<p>alpha beta alpha</p>");
    const result = highlighter.apply(/alpha/g, 1);
    expect(result.ranges[1]?.toString()).toBe("alpha");
    // The second occurrence, not the first: the offset proves which one.
    expect(result.ranges[1]?.startOffset).toBe(11);
  });

  it("accepts a pattern without the global flag", () => {
    // A caller passing a plain RegExp must not make the walk loop on match one.
    const { highlighter } = surface("<p>alpha alpha</p>");
    expect(highlighter.apply(/alpha/, 0).total).toBe(2);
  });
});

describe("matching across text nodes", () => {
  it("returns one range spanning the paragraph and the inline element", () => {
    // The whole point of the haystack: Markdown splits this sentence across
    // three nodes, and a per-node scan would find nothing at all.
    const { highlighter } = surface("<p>foo <strong>bar</strong> baz</p>");
    const result = highlighter.apply(/foo bar/g, 0);
    expect(result.total).toBe(1);
    const range = result.ranges[0];
    expect(range).toBeDefined();
    if (range === undefined) return;
    expect(range.toString()).toBe("foo bar");
    expect(range.startContainer).not.toBe(range.endContainer);
    expect(range.startContainer.nodeType).toBe(3);
    expect(range.endContainer.nodeType).toBe(3);
  });

  it("keeps a match crossing a code element in one piece", () => {
    // Splitting a cross-node match into one range per node would leave the
    // highlight visibly broken at the element boundary.
    const { highlighter } = surface("<p>run <code>npm test</code> now</p>");
    const result = highlighter.apply(/run npm/g, 0);
    expect(result.total).toBe(1);
    expect(result.ranges).toHaveLength(1);
    expect(result.ranges[0]?.toString()).toBe("run npm");
  });

  it("crosses nested inline elements in one range", () => {
    const { highlighter } = surface("<p>a <strong>b <em>c</em></strong> d</p>");
    const result = highlighter.apply(/a b c d/g, 0);
    expect(result.total).toBe(1);
    expect(result.ranges[0]?.toString()).toBe("a b c d");
  });

  it("does not join the end of one row to the start of the next", () => {
    // Two rows reading abc and def must not produce a hit for abcdef: the
    // reader could never find that on screen.
    const { highlighter } = surface("<p>abc</p><p>def</p>");
    expect(highlighter.apply(/abcdef/g, 0).total).toBe(0);
  });

  it("does not join across a hard line break", () => {
    const { highlighter } = surface("<p>abc<br>def</p>");
    expect(highlighter.apply(/abcdef/g, 0).total).toBe(0);
  });

  it("does not join across two host rows", () => {
    // The host marks rows with attributes, and a row may not be a block tag.
    const { highlighter } = surface(
      '<span data-chat-anchor-key="a">abc</span><span data-chat-anchor-key="b">def</span>',
    );
    expect(highlighter.apply(/abcdef/g, 0).total).toBe(0);
  });

  it("still matches inside one row that carries a host attribute", () => {
    const { highlighter } = surface('<span data-chat-anchor-key="a">abc abc</span>');
    expect(highlighter.apply(/abc/g, 0).total).toBe(2);
  });
});

describe("repeated applies", () => {
  it("replaces the previous result instead of accumulating", () => {
    // The panel re-applies on every keystroke; a stale range left behind would
    // keep painting a pattern the user has already changed.
    const { highlighter } = surface("<p>alpha beta</p>");
    highlighter.apply(/alpha/g, 0);
    const result = highlighter.apply(/beta/g, 0);
    expect(result.total).toBe(1);
    expect(result.ranges[0]?.toString()).toBe("beta");
  });

  it("reports no ranges for a pattern that matches nothing", () => {
    const { highlighter } = surface("<p>abc</p>");
    const result = highlighter.apply(/zzz/g, 0);
    expect(result.total).toBe(0);
    expect(result.ranges).toHaveLength(0);
  });
});

describe("line-anchored matching", () => {
  it("treats ^ as line start, matching the host's per-line scan", () => {
    // The host scans each event line by line, so `^foo` matches at the start of
    // every line. A single haystack over the whole transcript would match only
    // once, and the panel would show a total it cannot reach.
    const { highlighter } = surface("<p>foo</p><p>foo</p>");
    const result = highlighter.apply(/^foo/g, 0);
    expect(result.total).toBe(2);
  });

  it("treats $ as line end", () => {
    const { highlighter } = surface("<p>foo</p><p>bar</p>");
    expect(highlighter.apply(/^bar$/g, 0).total).toBe(1);
  });

  it("does not let a pattern span two rows", () => {
    const { highlighter } = surface("<p>foo</p><p>bar</p>");
    expect(highlighter.apply(/foo.bar/g, 0).total).toBe(0);
  });

  it("still crosses inline elements inside one row", () => {
    // Per-row haystacks must not break the cross-node case: a `<strong>` is
    // inline, so its text belongs to the same row.
    const { highlighter } = surface("<p>foo <strong>bar</strong></p>");
    const result = highlighter.apply(/^foo bar$/g, 0);
    expect(result.total).toBe(1);
    expect(result.ranges[0]?.toString()).toBe("foo bar");
  });
});

describe("skipped subtrees", () => {
  const cases: Array<{ name: string; html: string }> = [
    { name: "hidden", html: '<p>visible</p><p hidden>needle</p>' },
    { name: "data-turn-process-hidden", html: '<p>visible</p><p data-turn-process-hidden>needle</p>' },
    { name: "data-text-interaction-exclude", html: '<p>visible</p><p data-text-interaction-exclude>needle</p>' },
    { name: "data-chat-search-panel", html: '<p>visible</p><p data-chat-search-panel>needle</p>' },
  ];

  for (const { name, html } of cases) {
    it(`ignores text inside ${name}`, () => {
      const { highlighter } = surface(html);
      expect(highlighter.apply(/needle/g, 0).total).toBe(0);
      // The visible row is still searched, so the skip is targeted, not total.
      expect(highlighter.apply(/visible/g, 0).total).toBe(1);
    });
  }

  it("keeps matches in host-owned searchable collapsed content", () => {
    const { highlighter } = surface('<div hidden="until-found" data-turn-process-hidden><p>needle</p></div>');
    expect(highlighter.apply(/needle/g, 0).total).toBe(1);
  });

  it("ignores text hidden by styling or kept for screen readers", () => {
    const { highlighter } = surface('<p style="display:none">needle</p><p class="sr-only">needle</p><p>needle</p>');
    expect(highlighter.apply(/needle/g, 0).total).toBe(1);
  });

  it("ignores a skipped subtree nested deep inside the transcript", () => {
    const { highlighter } = surface('<div><div><p><span hidden>needle</span></p></div></div>');
    expect(highlighter.apply(/needle/g, 0).total).toBe(0);
  });

  it("ignores script and style text", () => {
    // The style body is valid CSS carrying the word in a comment: jsdom parses
    // stylesheets eagerly and would log a parse error for a bare word, which
    // would bury real failures in noise.
    const { highlighter } = surface(
      "<p>visible</p><script>var needle = 1;</script><style>/* needle */ p { color: red; }</style>",
    );
    expect(highlighter.apply(/needle/g, 0).total).toBe(0);
  });
});

describe("zero-width patterns", () => {
  it("terminates instead of spinning", () => {
    // A zero-width match does not advance lastIndex, so without a manual step
    // this walk never ends and the panel hangs on the first search.
    const { highlighter } = surface("<p>aaa</p>");
    const started = Date.now();
    const result = highlighter.apply(/(?=a)/g, 0);
    expect(Date.now() - started).toBeLessThan(1000);
    expect(result.total).toBe(3);
  }, 3000);

  it("keeps a zero-width match at the very start of the text", () => {
    // The end offset of a lookahead at position 0 is also 0, so a segment lookup
    // that required `start < offset` found nothing and silently dropped it,
    // losing the first match of every lookahead pattern.
    const { highlighter } = surface("<p>aaa</p>");
    const result = highlighter.apply(/(?=a)/g, 0);
    expect(result.total).toBe(3);
    expect(result.ranges.map(range => range.startOffset)).toEqual([0, 1, 2]);
  });

  it("terminates when the text contains an astral character", () => {
    // With the u flag a regex snaps lastIndex back to the high surrogate, so
    // stepping by one UTF-16 unit parks the walk on the emoji forever.
    const { highlighter } = surface("<p>aaa🎯aaa</p>");
    const started = Date.now();
    const result = highlighter.apply(/x*/gu, 0);
    expect(Date.now() - started).toBeLessThan(1000);
    expect(result.total).toBeGreaterThan(0);
  }, 3000);
});

describe("the native highlight path", () => {
  it("registers both layers and removes them on clear", () => {
    const { dom, highlighter } = surface("<p>alpha beta alpha</p>");
    const api = installHighlightApi(dom);
    const restore = useGlobals(dom);
    try {
      const result = highlighter.apply(/alpha/g, 1);
      expect(result.total).toBe(2);

      const all = api.set.find(entry => entry.name === HIGHLIGHT_ALL);
      const active = api.set.find(entry => entry.name === HIGHLIGHT_ACTIVE);
      expect(all?.ranges).toHaveLength(2);
      expect(active?.ranges).toHaveLength(1);
      expect(active?.ranges[0]?.startOffset).toBe(11);

      highlighter.clear();
      expect(api.deleted).toContain(HIGHLIGHT_ALL);
      expect(api.deleted).toContain(HIGHLIGHT_ACTIVE);
    } finally {
      restore();
    }
  });

  it("leaves the all-layer alone when only the current match moves", () => {
    // Stepping between matches must not rescan: the walk is the expensive half.
    const { dom, highlighter } = surface("<p>alpha beta alpha</p>");
    const api = installHighlightApi(dom);
    const restore = useGlobals(dom);
    try {
      highlighter.apply(/alpha/g, 0);
      const allSetsBefore = api.set.filter(entry => entry.name === HIGHLIGHT_ALL).length;

      highlighter.setActive(1);

      const allSetsAfter = api.set.filter(entry => entry.name === HIGHLIGHT_ALL).length;
      expect(allSetsAfter).toBe(allSetsBefore);
      const actives = api.set.filter(entry => entry.name === HIGHLIGHT_ACTIVE);
      expect(actives.at(-1)?.ranges[0]?.startOffset).toBe(11);
    } finally {
      restore();
    }
  });

  it("paints a Range selected by the caller in the native highlight layer", () => {
    const { dom, highlighter } = surface("<p>alpha beta alpha</p>");
    const api = installHighlightApi(dom);
    const restore = useGlobals(dom);
    try {
      const result = highlighter.apply(/alpha/g, -1);
      const selected = result.ranges[1];
      expect(selected).toBeDefined();
      highlighter.setActiveRange(selected ?? null);
      const active = api.set.filter(entry => entry.name === HIGHLIGHT_ACTIVE).at(-1);
      expect(active?.ranges[0]?.startOffset).toBe(11);
    } finally {
      restore();
    }
  });

  it("drops the current layer when the index is out of range", () => {
    const { dom, highlighter } = surface("<p>alpha</p>");
    const api = installHighlightApi(dom);
    const restore = useGlobals(dom);
    try {
      highlighter.apply(/alpha/g, 0);
      highlighter.setActive(99);
      expect(api.deleted).toContain(HIGHLIGHT_ACTIVE);
    } finally {
      restore();
    }
  });
});

describe("the fallback path", () => {
  it("draws one fixed rectangle for the current match only", () => {
    // jsdom has neither CSS.highlights nor Highlight, so this is the real
    // fallback path with no simulation at all.
    const { doc, highlighter } = surface("<p>alpha beta alpha</p>");
    const result = highlighter.apply(/alpha/g, 1);
    expect(result.total).toBe(2);

    const overlays = doc.querySelectorAll("[data-chat-search-overlay]");
    expect(overlays).toHaveLength(1);
    const overlay = overlays[0] as HTMLElement;
    expect(overlay.style.position).toBe("fixed");
    expect(overlay.style.pointerEvents).toBe("none");

    highlighter.clear();
    expect(doc.querySelectorAll("[data-chat-search-overlay]")).toHaveLength(0);
  });

  it("never touches a highlight registry it does not have", () => {
    const { dom, highlighter } = surface("<p>alpha</p>");
    const api = installHighlightApi(dom);
    // Deliberately do not expose the fake: the surface stays absent.
    const restore = useGlobals(dom);
    const target = globalThis as unknown as Record<string, unknown>;
    target["CSS"] = undefined;
    target["Highlight"] = undefined;
    try {
      highlighter.apply(/alpha/g, 0);
      highlighter.setActive(0);
      highlighter.clear();
      expect(api.set).toHaveLength(0);
      expect(api.deleted).toHaveLength(0);
    } finally {
      restore();
    }
  });

  it("does not draw a rectangle when the index is out of range", () => {
    const { doc, highlighter } = surface("<p>alpha</p>");
    highlighter.apply(/alpha/g, 5);
    expect(doc.querySelectorAll("[data-chat-search-overlay]")).toHaveLength(0);
  });
});

describe("the exported style contract", () => {
  it("names the two custom properties the stylesheet reads", () => {
    // S5 builds the stylesheet from these names, so they are part of the seam.
    expect(HIGHLIGHT_STYLE_VARS.all).toBe("--dsh-chat-search-all");
    expect(HIGHLIGHT_STYLE_VARS.active).toBe("--dsh-chat-search-active");
  });
});

describe("agreement with the host's count", () => {
  /** Scan the same two-line text on the host side. */
  function hostTotal(pattern: string, lines: readonly string[]): number {
    const events = lines.map((text, index) => ({
      type: "user/message",
      seq: index + 1,
      time: 0,
      data: { content: [{ type: "text", text }], role: "user" },
    }));
    const compiled = compilePattern(pattern, "regex", false, false);
    if ("error" in compiled) throw new Error("pattern did not compile");
    return scanTexts(extractTexts(events), { regex: compiled.regex, maxHits: 1000 }).total;
  }

  /** Scan the same two rows on the client side. */
  function clientTotal(pattern: string, lines: readonly string[]): number {
    const { highlighter } = surface(lines.map(line => `<p>${line}</p>`).join(""));
    return highlighter.apply(new RegExp(pattern, "gu"), 0).total;
  }

  const cases: Array<{ pattern: string; lines: string[] }> = [
    { pattern: "^foo", lines: ["foo", "foo"] },
    { pattern: "^foo$", lines: ["foo", "bar"] },
    { pattern: "foo", lines: ["foo foo", "foo"] },
    { pattern: "foo.bar", lines: ["foo", "bar"] },
  ];

  for (const { pattern, lines } of cases) {
    it(`counts ${pattern} the same on both sides`, () => {
      // The panel shows the host count and the reader jumps through client
      // ranges, so any disagreement is a hit with nothing to jump to.
      expect(clientTotal(pattern, lines)).toBe(hostTotal(pattern, lines));
    });
  }
});

describe("identifying a painted match", () => {
  it("reports the Turn and the matched text for every span", () => {
    // Stepping resolves a host hit to a rendered match by Turn and text; without
    // these two facts the panel can only guess by position, which is how Enter
    // ended up painting a different occurrence than the counter promised.
    const { highlighter } = surface(
      '<div data-chat-turn="3"><p>alpha beta</p></div><div data-chat-turn="7"><p>gamma alpha</p></div>',
    );

    const { spans } = highlighter.apply(/alpha/gu, -1);

    expect(spans.map(span => span.text)).toEqual(["alpha", "alpha"]);
    expect(spans.map(span => span.turn)).toEqual([3, 7]);
  });

  it("paints a span chosen by identity rather than by index", () => {
    const { highlighter } = surface(
      '<div data-chat-turn="3"><p>alpha beta</p></div><div data-chat-turn="7"><p>gamma alpha</p></div>',
    );
    const { spans } = highlighter.apply(/alpha/gu, -1);

    highlighter.setActiveRange(spans[1]?.range ?? null);

    // The registry is absent in jsdom, so the observable contract is that the
    // call is accepted and does not disturb the span list the panel resolves
    // against.
    expect(highlighter.spans()).toHaveLength(2);
  });

  it("leaves the Turn null for text outside a Turn row", () => {
    const { highlighter } = surface("<p>alpha</p>");
    expect(highlighter.apply(/alpha/gu, -1).spans[0]?.turn).toBeNull();
  });
});
