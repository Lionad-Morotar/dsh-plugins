import { describe, expect, it } from "vitest";

import { targetKindOf } from "../src/index.ts";

describe("targetKindOf", () => {
  it("reports the kind a symlink lands on", () => {
    expect(targetKindOf({ entry: "symlink", followed: "file" })).toBe("file");
    expect(targetKindOf({ entry: "symlink", followed: "directory" })).toBe("directory");
  });

  it("treats a broken symlink as missing instead of a generic error", () => {
    expect(targetKindOf({ entry: "symlink", followed: null })).toBe("missing");
  });

  it("keeps special targets distinguishable from regular files", () => {
    expect(targetKindOf({ entry: "symlink", followed: "other" })).toBe("other");
  });

  it("uses the lstat kind alone when the address is not a link", () => {
    expect(targetKindOf({ entry: "file", followed: null })).toBe("file");
    expect(targetKindOf({ entry: "directory", followed: null })).toBe("directory");
    expect(targetKindOf({ entry: "missing", followed: null })).toBe("missing");
  });
});
