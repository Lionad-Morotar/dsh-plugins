import { describe, expect, it } from "vitest";

import { EN, ZH } from "../src/client/copy.ts";

describe("commit review copy", () => {
  it("names the action in both locales and explains that it reviews this commit", () => {
    expect(ZH["review.action"]).toBe("评审");
    expect(EN["review.action"]).toBe("Review");
    expect(ZH["review.hint"]).toBe("评审此提交的改动");
    expect(EN["review.hint"]).toBe("Review this commit's changes");
    expect(Object.keys(ZH).sort()).toEqual(Object.keys(EN).sort());
  });
});
