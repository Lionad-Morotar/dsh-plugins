/**
 * The path boundary in front of the diff endpoint.
 *
 * `compareDiff` is the one endpoint a caller can name a file on, so it is the one
 * place a `../` would turn a diff read into a worktree read. These cases are the
 * shapes that have to be refused, kept apart from the ported host suites because
 * the guard is not a git read and needs no repository.
 */
import { describe, expect, it } from "vitest";

import { safeRelativePath } from "../src/host/compare/contract.ts";

describe("safeRelativePath", () => {
  it("accepts a plain relative path", () => {
    expect(safeRelativePath("src/index.ts")).toBe("src/index.ts");
  });

  it("normalizes a path that stays inside", () => {
    expect(safeRelativePath("src/./deep/../index.ts")).toBe("src/index.ts");
  });

  it("accepts non-ASCII names", () => {
    expect(safeRelativePath("文档/评审.md")).toBe("文档/评审.md");
  });

  it("rejects every shape that escapes or is not a path", () => {
    for (const raw of ["", ".", "..", "../x", "../../etc/passwd", "/etc/passwd", "a/../../b", "a\0b"]) {
      expect(safeRelativePath(raw), `path ${raw}`).toBeUndefined();
    }
  });

  it("treats a backslash as a separator so both platforms agree", () => {
    expect(safeRelativePath("..\\..\\etc\\passwd")).toBeUndefined();
    expect(safeRelativePath("src\\index.ts")).toBe("src/index.ts");
  });
});
