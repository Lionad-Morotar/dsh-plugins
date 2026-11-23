import { describe, expect, it } from "vitest";

import { parentOf } from "../src/index.ts";

describe("parentOf", () => {
  it("walks up a POSIX address", () => {
    expect(parentOf("/a/b/c")).toBe("/a/b");
  });

  it("stops at the filesystem root", () => {
    expect(parentOf("/a")).toBe("/");
  });

  it("answers no parent for a bare name", () => {
    expect(parentOf("a")).toBe(".");
  });

  it("keeps the drive separator when walking up a Windows address", () => {
    expect(parentOf("C:\\a\\b")).toBe("C:\\a");
    expect(parentOf("C:\\a")).toBe("C:\\");
  });

  it("drops trailing separators before walking up", () => {
    expect(parentOf("/a/b/c/")).toBe("/a/b");
    expect(parentOf("C:\\a\\b\\")).toBe("C:\\a");
  });

  it("treats a root as its own parent", () => {
    expect(parentOf("/")).toBe("/");
    expect(parentOf("C:\\")).toBe("C:\\");
  });
});
