import { describe, expect, it } from "vitest";

import { followOutcome, shouldFollow } from "../src/index.ts";

describe("shouldFollow", () => {
  it("follows only a link whose target is a regular file", () => {
    expect(shouldFollow("file", true)).toBe(true);
  });

  it("leaves every other combination on the non-follow branch", () => {
    expect(shouldFollow("directory", true)).toBe(false);
    expect(shouldFollow("missing", true)).toBe(false);
    expect(shouldFollow("other", true)).toBe(false);
    expect(shouldFollow("file", false)).toBe(false);
  });
});

describe("followOutcome", () => {
  it("returns readable bytes and the resolved address for a link to a file", () => {
    expect(followOutcome({ linked: true, address: "/real/docs/a.md", kind: "file" })).toEqual({
      kind: "file",
      follow: true,
      readable: true,
      address: "/real/docs/a.md",
      descriptionKey: "fsAddress.target.file",
    });
  });

  it("keeps the target address when the link lands on a directory", () => {
    expect(followOutcome({ linked: true, address: "/real/docs", kind: "directory" })).toEqual({
      kind: "directory",
      follow: false,
      readable: false,
      address: "/real/docs",
      descriptionKey: "fsAddress.target.directory",
    });
  });

  it("reports a broken link as missing while keeping the address the link named", () => {
    expect(followOutcome({ linked: true, address: "/real/gone.md", kind: "missing" })).toEqual({
      kind: "missing",
      follow: false,
      readable: false,
      address: "/real/gone.md",
      descriptionKey: "fsAddress.target.missing",
    });
  });

  it("does not follow a link to a special file", () => {
    const outcome = followOutcome({ linked: true, address: "/real/pipe", kind: "other" });
    expect(outcome.follow).toBe(false);
    expect(outcome.readable).toBe(false);
    expect(outcome.descriptionKey).toBe("fsAddress.target.other");
  });

  it("reads a regular file without entering the follow branch", () => {
    const outcome = followOutcome({ linked: false, address: "/ws/notes.md", kind: "file" });
    expect(outcome.follow).toBe(false);
    expect(outcome.readable).toBe(true);
    expect(outcome.address).toBe("/ws/notes.md");
  });
});
