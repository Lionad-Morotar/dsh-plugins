import { describe, expect, it } from "vitest";

import { elasticLimitFor, elasticOffset } from "../src/elastic.ts";

describe("elasticOffset", () => {
  it("uses the named resize limits", () => {
    expect(elasticLimitFor("pane")).toBe(16);
    expect(elasticLimitFor("column")).toBe(8);
    expect(elasticLimitFor("height")).toBe(12);
  });

  it("maps overflow into a bounded visual offset", () => {
    expect(elasticOffset(0, 16)).toBe(0);
    expect(elasticOffset(16, 16)).toBe(8);
    expect(elasticOffset(48, 16)).toBe(12);
    expect(elasticOffset(-16, 16)).toBe(-8);
    expect(elasticOffset(-48, 16)).toBe(-12);
  });

  it("keeps the mapping symmetric and strictly below its limit", () => {
    for (const overdraft of [1, 8, 16, 48, 1_000_000, Number.MAX_VALUE]) {
      const positive = elasticOffset(overdraft, 16);
      const negative = elasticOffset(-overdraft, 16);
      expect(negative).toBe(-positive);
      expect(Math.abs(positive)).toBeLessThan(16);
    }
  });

  it("returns zero for unusable inputs", () => {
    expect(elasticOffset(20, 0)).toBe(0);
    expect(elasticOffset(20, -1)).toBe(0);
    expect(elasticOffset(Number.NaN, 16)).toBe(0);
    expect(elasticOffset(20, Number.NaN)).toBe(0);
    expect(elasticOffset(Number.POSITIVE_INFINITY, 16)).toBe(0);
    expect(elasticOffset(20, Number.POSITIVE_INFINITY)).toBe(0);
  });
});
