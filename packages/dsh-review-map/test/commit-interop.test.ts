import { describe, expect, it } from "vitest";

import { parseCommitFocus } from "../src/client/interop.ts";

describe("commit focus grammar", () => {
  it("accepts 4 to 64 hexadecimal characters and normalizes the hash", () => {
    expect(parseCommitFocus("commit:AbCd")).toEqual({ kind: "commit", hash: "abcd" });
    expect(parseCommitFocus(`commit:${"A".repeat(64)}`)).toEqual({ kind: "commit", hash: "a".repeat(64) });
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
      "commit:abcd:ef",
      "commit:abcd:",
      "path:abcd",
    ]) {
      expect(parseCommitFocus(focus)).toBeUndefined();
    }
  });
});
