import { describe, expect, it } from "vitest";

import {
  composeInsertion,
  displayPath,
  escapesWorkspace,
  hexRefQuery,
  isAbsolutePath,
  isTypedAbsolutePath,
  separatorOf,
  tildeForm,
  fromAbsolutePath,
  toAbsolutePath,
} from "../src/client/paths.ts";

/**
 * The navigation mode's only irreversible step is writing into the composer, and
 * the two ways to get it wrong are a glued path and a Windows path built with
 * the wrong separator. Both are decided here.
 */

describe("toAbsolutePath", () => {
  const cwd = "/Users/lionad/Github/Lionad-Morotar/dsh-plugins";

  it("joins a relative candidate onto the session cwd", () => {
    expect(toAbsolutePath(cwd, "src/client/panel.ts")).toBe(`${cwd}/src/client/panel.ts`);
  });

  it("keeps a directory candidate's trailing separator", () => {
    expect(toAbsolutePath(cwd, "src/client/")).toBe(`${cwd}/src/client/`);
  });

  it("strips a leading ./ before joining", () => {
    expect(toAbsolutePath(cwd, "./README.md")).toBe(`${cwd}/README.md`);
  });

  it("leaves an absolute candidate untouched", () => {
    expect(toAbsolutePath(cwd, "/etc/hosts")).toBe("/etc/hosts");
  });

  it("does not duplicate the separator when cwd ends with one", () => {
    expect(toAbsolutePath("/tmp/", "a.txt")).toBe("/tmp/a.txt");
  });

  it("joins against a filesystem root without doubling slashes", () => {
    expect(toAbsolutePath("/", "a.txt")).toBe("/a.txt");
  });

  it("uses backslashes for a Windows cwd", () => {
    const windows = "C:\\Users\\lionad\\project";
    expect(toAbsolutePath(windows, "src/a.ts")).toBe(`${windows}\\src\\a.ts`);
  });

  it("treats a drive-rooted candidate as absolute", () => {
    expect(toAbsolutePath("C:\\project", "D:\\other\\a.ts")).toBe("D:\\other\\a.ts");
  });

  it("returns the candidate as-is when there is no cwd", () => {
    expect(toAbsolutePath("", "src/a.ts")).toBe("src/a.ts");
  });
});

describe("isAbsolutePath", () => {
  it("recognises posix, drive-letter and UNC paths", () => {
    expect(isAbsolutePath("/a")).toBe(true);
    expect(isAbsolutePath("C:/a")).toBe(true);
    expect(isAbsolutePath("C:\\a")).toBe(true);
    expect(isAbsolutePath("\\\\server\\share")).toBe(true);
    expect(isAbsolutePath("a/b")).toBe(false);
  });
});

describe("isTypedAbsolutePath", () => {
  it("treats the tilde spellings a reader types as absolute", () => {
    expect(isTypedAbsolutePath("~")).toBe(true);
    expect(isTypedAbsolutePath("~/notes/todo.md")).toBe(true);
    expect(isTypedAbsolutePath("~\\notes")).toBe(true);
    expect(isTypedAbsolutePath("~user/notes")).toBe(false);
  });

  it("accepts the platform absolute spellings and rejects relative words", () => {
    expect(isTypedAbsolutePath("/etc/hosts")).toBe(true);
    expect(isTypedAbsolutePath("C:\\Users\\lionad")).toBe(true);
    expect(isTypedAbsolutePath("\\\\server\\share")).toBe(true);
    expect(isTypedAbsolutePath("src/client/panel.ts")).toBe(false);
    expect(isTypedAbsolutePath("panel")).toBe(false);
  });
});

describe("hexRefQuery", () => {
  it("accepts a bare hex spelling of four or more digits, case-folded", () => {
    expect(hexRefQuery("face")).toBe("face");
    expect(hexRefQuery("9393130AB")).toBe("9393130ab");
    expect(hexRefQuery(`  ${"f".repeat(40)}`)).toBe("f".repeat(40));
  });

  it("rejects anything that could still be a word or a path", () => {
    expect(hexRefQuery("abc")).toBeUndefined();
    expect(hexRefQuery("faces")).toBeUndefined();
    expect(hexRefQuery("face/off")).toBeUndefined();
    expect(hexRefQuery("face off")).toBeUndefined();
    expect(hexRefQuery("f".repeat(41))).toBeUndefined();
    expect(hexRefQuery("")).toBeUndefined();
  });
});

describe("tildeForm", () => {
  it("spells a home path back into the tilde form a query would use", () => {
    expect(tildeForm("/Users/lionad/notes/todo.md", "/Users/lionad")).toBe("~/notes/todo.md");
    expect(tildeForm("/Users/lionad/notes/", "/Users/lionad")).toBe("~/notes/");
    expect(tildeForm("/Users/lionad", "/Users/lionad")).toBe("~");
  });

  it("leaves paths outside home unspelled", () => {
    expect(tildeForm("/opt/homebrew/x", "/Users/lionad")).toBeUndefined();
    expect(tildeForm("/Users/lionadother/x", "/Users/lionad")).toBeUndefined();
    expect(tildeForm("/x", "")).toBeUndefined();
  });
});

describe("separatorOf", () => {
  it("infers from the spelling and defaults to a slash", () => {
    expect(separatorOf("C:\\a\\b")).toBe("\\");
    expect(separatorOf("/a/b")).toBe("/");
  });
});

describe("composeInsertion", () => {
  it("adds nothing in an empty draft", () => {
    expect(composeInsertion("", 0, "/a/b.ts")).toBe("/a/b.ts");
  });

  it("separates from a preceding word", () => {
    expect(composeInsertion("看看这个", 4, "/a/b.ts")).toBe(" /a/b.ts");
  });

  it("does not pad after existing whitespace", () => {
    expect(composeInsertion("look at ", 8, "/a/b.ts")).toBe("/a/b.ts");
  });

  it("pads both sides when inserted inside a word", () => {
    expect(composeInsertion("abcd", 2, "/a/b.ts")).toBe(" /a/b.ts ");
  });

  it("does not pad against a closing bracket", () => {
    expect(composeInsertion("()", 1, "/a/b.ts")).toBe("/a/b.ts");
  });

  it("does not pad after an opening bracket", () => {
    expect(composeInsertion("(", 1, "/a/b.ts")).toBe("/a/b.ts");
  });

  it("skips the trailing pad for a directory path", () => {
    expect(composeInsertion("abcd", 2, "/a/b/")).toBe(" /a/b/");
  });

  it("clamps an out-of-range caret instead of throwing", () => {
    // Clamped to the end: separated from the preceding word.
    expect(composeInsertion("abc", 99, "/x")).toBe(" /x");
    // Clamped to the start: separated from the following word.
    expect(composeInsertion("abc", -3, "/x")).toBe("/x ");
  });
});

describe("displayPath", () => {
  it("keeps a directory's trailing slash and strips ./", () => {
    expect(displayPath({ path: "./src", kind: "directory" })).toBe("src/");
    expect(displayPath({ path: "src/", kind: "directory" })).toBe("src/");
    expect(displayPath({ path: "./src/a.ts", kind: "file" })).toBe("src/a.ts");
  });
});

describe("escapesWorkspace", () => {
  it("names a leading parent step as an escape, not a mid-path dot segment", () => {
    expect(escapesWorkspace("..")).toBe(true);
    expect(escapesWorkspace("../")).toBe(true);
    expect(escapesWorkspace("../sibling")).toBe(true);
    expect(escapesWorkspace("..\\win")).toBe(true);
    expect(escapesWorkspace("a/../b")).toBe(false);
    expect(escapesWorkspace("./src")).toBe(false);
    expect(escapesWorkspace("src")).toBe(false);
    expect(escapesWorkspace("")).toBe(false);
  });
});

describe("fromAbsolutePath", () => {
  const cwd = "/Users/lionad/Github/86Links/86links-2027";

  it("answers the workspace spelling of a file written in full", () => {
    expect(fromAbsolutePath(cwd, `${cwd}/.planning/wayfinder/map.md`)).toBe(".planning/wayfinder/map.md");
  });

  it("answers undefined outside the workspace, so the caller keeps the absolute spelling", () => {
    expect(fromAbsolutePath(cwd, "/Users/lionad/.claude/skills/x.md")).toBeUndefined();
    // A sibling whose name merely starts with the same letters is not inside.
    expect(fromAbsolutePath(cwd, `${cwd}-old/map.md`)).toBeUndefined();
  });

  it("answers undefined for the workspace root itself, which no file row names", () => {
    expect(fromAbsolutePath(cwd, cwd)).toBeUndefined();
    expect(fromAbsolutePath(cwd, `${cwd}/`)).toBeUndefined();
  });
});
