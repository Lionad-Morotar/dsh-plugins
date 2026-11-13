/**
 * The repository word in front of the session title, decided without a page.
 *
 * Every case here is a product decision that fails quietly: a header labelled
 * `~` for a session that really runs three directories down is worse than a header
 * with no label at all, and a label taken from somebody else's Workspace is worse
 * than that. None of those throw, so each is pinned here.
 */
import { describe, expect, it } from "vitest";

import {
  HOME_LABEL,
  pathBase,
  repoLabelOf,
  samePath,
  trimTrailingSeparators,
} from "../src/client/session-repo.ts";

describe("trimTrailingSeparators", () => {
  it("drops posix trailing separators but keeps the root", () => {
    expect(trimTrailingSeparators("/a/b/")).toBe("/a/b");
    expect(trimTrailingSeparators("/a/b///")).toBe("/a/b");
    expect(trimTrailingSeparators("/")).toBe("/");
  });

  it("keeps a windows drive root readable", () => {
    expect(trimTrailingSeparators("C:\\")).toBe("C:\\");
    expect(trimTrailingSeparators("C:\\Users\\work\\")).toBe("C:\\Users\\work");
  });
});

describe("pathBase", () => {
  it("names the last segment of either separator family", () => {
    expect(pathBase("/Users/someone/GL/dsh-plugins")).toBe("dsh-plugins");
    expect(pathBase("/Users/someone/GL/dsh-plugins/")).toBe("dsh-plugins");
    expect(pathBase("C:\\Users\\work\\dsh-plugins")).toBe("dsh-plugins");
  });

  it("answers nothing for a missing path or a bare root", () => {
    expect(pathBase(undefined)).toBeUndefined();
    expect(pathBase("")).toBeUndefined();
    expect(pathBase("   ")).toBeUndefined();
    expect(pathBase("/")).toBeUndefined();
    expect(pathBase("C:\\")).toBeUndefined();
  });
});

describe("samePath", () => {
  it("ignores a trailing separator", () => {
    expect(samePath("/Users/someone", "/Users/someone/")).toBe(true);
  });

  it("folds case only for windows-style paths", () => {
    expect(samePath("C:\\Users\\Work", "c:\\users\\work")).toBe(true);
    expect(samePath("/Users/Someone", "/Users/someone")).toBe(false);
  });
});

describe("repoLabelOf", () => {
  it("names the directory the session runs in", () => {
    expect(repoLabelOf({ cwd: "/Users/someone/GL/dsh-plugins" })).toBe("dsh-plugins");
  });

  it("prefers the cwd over the Workspace, because the cwd is where work happens", () => {
    expect(repoLabelOf({
      cwd: "/Users/someone/worktrees/feature-a",
      workspacePath: "/Users/someone/GL/dsh-plugins",
    })).toBe("feature-a");
  });

  it("falls back to the Workspace path before the session row carries a cwd", () => {
    expect(repoLabelOf({ workspacePath: "/Users/someone/GL/dsh-plugins" })).toBe("dsh-plugins");
  });

  it("prints the home directory itself as the host's own abbreviation", () => {
    expect(repoLabelOf({ cwd: "/Users/someone", home: "/Users/someone" })).toBe(HOME_LABEL);
    expect(repoLabelOf({ cwd: "/Users/someone/", home: "/Users/someone" })).toBe(HOME_LABEL);
  });

  it("still names a directory below the home directory", () => {
    expect(repoLabelOf({ cwd: "/Users/someone/GL/foo", home: "/Users/someone" })).toBe("foo");
  });

  it("claims nothing when no path is known", () => {
    expect(repoLabelOf({})).toBeUndefined();
    expect(repoLabelOf({ cwd: "", workspacePath: "" })).toBeUndefined();
    expect(repoLabelOf({ cwd: "/" })).toBeUndefined();
    expect(repoLabelOf({ cwd: "/", workspacePath: "/" })).toBeUndefined();
  });
});
