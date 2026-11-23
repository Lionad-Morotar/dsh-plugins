import { describe, expect, it } from "vitest";

import { EN, ZH } from "../src/index.ts";

describe("copy dictionaries", () => {
  it("keeps Chinese and English on the same key set", () => {
    expect(Object.keys(ZH).sort()).toEqual(Object.keys(EN).sort());
  });

  it("has no empty strings in either locale", () => {
    for (const dictionary of [ZH, EN]) {
      for (const value of Object.values(dictionary)) {
        expect(value.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
