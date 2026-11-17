/**
 * The focus grammar and the chip spellings: a wire format other packages
 * hand to this view, pinned on its own.
 *
 * A parser that accepted `pr:gitee:o/r:51:a:b` would open the wrong file and
 * say nothing, so every malformed shape is refused rather than truncated.
 * The chip's three spellings (label, draft text, model text) are pinned
 * together because a drift between them is what makes a sent reference
 * unreadable to the model while looking fine in the composer.
 */
import { describe, expect, it } from "vitest";

import {
  formatPrFocus,
  parsePrFocus,
  prChipLabel,
  prReferenceText,
  type PrFocusTarget,
} from "../src/client/model.ts";

const TARGET: PrFocusTarget = { owner: "acme", repo: "widget", number: 51 };

describe("the focus grammar", () => {
  it("round-trips a pull, a file and a line range", () => {
    const cases: PrFocusTarget[] = [
      TARGET,
      { ...TARGET, path: "src/dashboard/StatCard.ts" },
      { ...TARGET, path: "src/dashboard/StatCard.ts", lines: [4, 8] },
      { ...TARGET, path: "src/dashboard/StatCard.ts", lines: [4, 4] },
    ];
    for (const target of cases) {
      expect(parsePrFocus(formatPrFocus(target))).toEqual(target);
    }
  });

  it("spells a single line without the range suffix", () => {
    expect(formatPrFocus({ ...TARGET, path: "a.ts", lines: [4, 4] })).toBe("pr:gitee:acme/widget:51:a.ts#L4");
    expect(formatPrFocus({ ...TARGET, path: "a.ts", lines: [4, 8] })).toBe("pr:gitee:acme/widget:51:a.ts#L4-L8");
    expect(formatPrFocus({ ...TARGET, path: "a.ts" })).toBe("pr:gitee:acme/widget:51:a.ts");
    expect(formatPrFocus(TARGET)).toBe("pr:gitee:acme/widget:51");
  });

  it("orders a reversed range instead of refusing it", () => {
    expect(parsePrFocus("pr:gitee:acme/widget:51:a.ts#L8-L4")).toEqual({ ...TARGET, path: "a.ts", lines: [4, 8] });
  });

  it("refuses shapes that would open the wrong thing", () => {
    const bad = [
      undefined,
      "",
      "compare:main:feature",
      "pr:gitee:acme/widget",
      "pr:gitee:acme/widget:0",
      "pr:gitee:acme/widget:-3",
      "pr:gitee:acme/widget:51:extra:segment",
      "pr:gitee:acme/widget:51:/absolute.ts",
      "pr:gitee:acme/widget:51:../escape.ts",
      "pr:gitee:acme/widget:51:a.ts#L0",
      "pr:gitee:acme/widget:51:a.ts#L4-L0",
      "pr:gitee:acme/widget:51:a.ts#Lx",
      "pr:gitee:acme/widget:51:a.ts#4",
      // An anchor without a file names lines in nothing.
      "pr:gitee:acme/widget:51#L4",
      "pr:gitee:acme/widget:51#L4-L8",
      // The number is a colon segment, not a third path segment.
      "pr:gitee:acme/widget/51",
      "pr:gitee:acme/widget/51:a.ts",
    ];
    for (const focus of bad) {
      expect(parsePrFocus(focus), focus).toBeUndefined();
    }
  });
});

describe("the chip spellings", () => {
  it("labels a line quote with the file and the range", () => {
    expect(prChipLabel({ ...TARGET, path: "src/StatCard.ts", lines: [4, 8] })).toBe("PR #51 · src/StatCard.ts#L4-L8");
    expect(prChipLabel({ ...TARGET, path: "src/StatCard.ts", lines: [4, 4] })).toBe("PR #51 · src/StatCard.ts#L4");
    expect(prChipLabel({ ...TARGET, path: "src/StatCard.ts" })).toBe("PR #51 · src/StatCard.ts");
    expect(prChipLabel(TARGET)).toBe("PR #51 · acme/widget");
  });

  it("spells the model text as a platform reference the model can read", () => {
    expect(prReferenceText({ ...TARGET, path: "src/StatCard.ts", lines: [4, 8] })).toBe(
      "[gitee pr acme/widget#51] src/StatCard.ts#L4-L8",
    );
    expect(prReferenceText({ ...TARGET, path: "src/StatCard.ts", lines: [4, 4] })).toBe(
      "[gitee pr acme/widget#51] src/StatCard.ts#L4",
    );
    expect(prReferenceText(TARGET)).toBe("[gitee pr acme/widget#51]");
  });
});