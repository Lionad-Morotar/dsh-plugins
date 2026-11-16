import { describe, expect, it } from "vitest";

import { parseReviewFocus } from "../src/client/interop.ts";

describe("review focus grammar", () => {
  it("accepts 4 to 64 hexadecimal characters and normalizes the hash", () => {
    expect(parseReviewFocus("commit:AbCd")).toEqual({ scope: { kind: "commit", hash: "abcd" } });
    expect(parseReviewFocus(`commit:${"A".repeat(64)}`)).toEqual({
      scope: { kind: "commit", hash: "a".repeat(64) },
    });
  });

  it("carries one repository-relative file after the hash", () => {
    expect(parseReviewFocus("commit:abc1234:src/client/view.tsx")).toEqual({
      scope: { kind: "commit", hash: "abc1234" },
      path: "src/client/view.tsx",
    });
    // The path may hold colons; only the hash segment is split off.
    expect(parseReviewFocus("commit:abc1234:docs/a:b.md")).toEqual({
      scope: { kind: "commit", hash: "abc1234" },
      path: "docs/a:b.md",
    });
    expect(parseReviewFocus("commit:abc1234:./src/a.ts")).toEqual({
      scope: { kind: "commit", hash: "abc1234" },
      path: "src/a.ts",
    });
  });

  it("rejects empty, malformed and partially matching payloads", () => {
    for (const focus of [
      undefined,
      "",
      "commit",
      "commit:",
      "commit:abc",
      `commit:${"a".repeat(65)}`,
      "commit:not-a-hash",
      "path:abcd",
    ]) {
      expect(parseReviewFocus(focus)).toBeUndefined();
    }
  });

  it("refuses a path that is not repository-relative", () => {
    for (const focus of [
      "commit:abcd:",
      "commit:abcd:/etc/passwd",
      "commit:abcd:../outside.ts",
      "commit:abcd:src/../../outside.ts",
    ]) {
      expect(parseReviewFocus(focus), focus).toBeUndefined();
    }
  });
});
