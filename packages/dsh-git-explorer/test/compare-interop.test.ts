/**
 * The compare focus grammar: a wire format shared with other packages.
 *
 * It is pinned on its own rather than through a mounted panel because a parser
 * that accepted `compare:a:b:c` would compare the wrong pair and say nothing: the
 * producer and the consumer of the string live in different modules that never
 * meet, so the grammar is the only contract between them.
 */
import { describe, expect, it } from "vitest";

import { formatCompareFocus, parseCompareFocus } from "../src/client/compare/interop.ts";

describe("the compare focus grammar", () => {
  it("round-trips a pair", () => {
    const focus = formatCompareFocus("main", "feature");

    expect(focus).toBe("compare:main:feature");
    expect(parseCompareFocus(focus)).toEqual({ base: "main", head: "feature" });
  });

  it("accepts a hash on either side", () => {
    expect(parseCompareFocus("compare:17b6a55:HEAD")).toEqual({ base: "17b6a55", head: "HEAD" });
  });

  it("accepts a remote-tracking ref, which holds a slash not a colon", () => {
    // A ref name cannot contain a colon, which is what makes the first-colon
    // split unambiguous for everything git can name.
    expect(parseCompareFocus("compare:origin/main:origin/release/2.0")).toEqual({
      base: "origin/main",
      head: "origin/release/2.0",
    });
  });

  it("rejects a payload with no head", () => {
    expect(parseCompareFocus("compare:main")).toBeUndefined();
  });

  it("rejects a payload with more than two segments", () => {
    // `compare:a:b:c` is not a pair. Accepting it would compare `a` to `b` and
    // silently drop `c`, which is worse than ignoring the request.
    expect(parseCompareFocus("compare:a:b:c")).toBeUndefined();
  });

  it("rejects an empty segment", () => {
    expect(parseCompareFocus("compare::feature")).toBeUndefined();
    expect(parseCompareFocus("compare:main:")).toBeUndefined();
    expect(parseCompareFocus("compare::")).toBeUndefined();
  });

  it("rejects another view's focus", () => {
    expect(parseCompareFocus("commit:17b6a55")).toBeUndefined();
    expect(parseCompareFocus("path:src/a.ts")).toBeUndefined();
  });

  it("rejects an absent focus", () => {
    expect(parseCompareFocus(undefined)).toBeUndefined();
    expect(parseCompareFocus("")).toBeUndefined();
  });

  it("formats a pair that the parser reads back", () => {
    const round = parseCompareFocus(formatCompareFocus("origin/main", "17b6a55"));

    expect(round).toEqual({ base: "origin/main", head: "17b6a55" });
  });
});
