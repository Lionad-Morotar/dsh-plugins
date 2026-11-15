/**
 * Reading a written reference as something the workbench can open.
 *
 * The ordering is the part a reader notices: a link written beside a document
 * must open the file beside it, not a same-named file at the repository root.
 * Everything here is pure, so the ordering is asserted without a file service.
 */
import { describe, expect, it } from "vitest";

import {
  directoryOf,
  followCandidates,
  matchFollowCandidate,
  parseFollowTarget,
} from "../src/client/reference-follow.ts";

describe("parseFollowTarget", () => {
  it("keeps a relative path as written", () => {
    expect(parseFollowTarget("docs/a.md")).toEqual({ kind: "path", path: "docs/a.md" });
  });

  it("strips the angle brackets Markdown uses around a destination", () => {
    expect(parseFollowTarget("<docs/a b.md>")).toEqual({ kind: "path", path: "docs/a b.md" });
  });

  it("drops a fragment, a query and a line suffix", () => {
    expect(parseFollowTarget("docs/a.md#L12")).toEqual({ kind: "path", path: "docs/a.md" });
    expect(parseFollowTarget("docs/a.md?raw=1")).toEqual({ kind: "path", path: "docs/a.md" });
    expect(parseFollowTarget("src/a.ts:12")).toEqual({ kind: "path", path: "src/a.ts" });
    expect(parseFollowTarget("src/a.ts:12:4")).toEqual({ kind: "path", path: "src/a.ts" });
  });

  it("answers an in-page anchor with nothing to open", () => {
    expect(parseFollowTarget("#heading")).toBeUndefined();
  });

  it("separates a web address from a path", () => {
    expect(parseFollowTarget("https://example.com/a")).toEqual({
      kind: "external",
      href: "https://example.com/a",
    });
    expect(parseFollowTarget("mailto:a@b.c")).toEqual({ kind: "external", href: "mailto:a@b.c" });
  });

  it("refuses a scheme this half cannot open", () => {
    expect(parseFollowTarget("javascript:void(0)")).toBeUndefined();
    expect(parseFollowTarget("data:text/plain,x")).toBeUndefined();
    expect(parseFollowTarget("//example.com/a")).toBeUndefined();
  });

  it("answers an empty reference with nothing", () => {
    expect(parseFollowTarget("   ")).toBeUndefined();
    expect(parseFollowTarget("<>")).toBeUndefined();
  });
});

describe("followCandidates", () => {
  it("reads a relative path beside the document first, then from the root", () => {
    expect(followCandidates("docs/qa/report.md", "debug/a.png")).toEqual([
      { path: "docs/qa/debug/a.png", absolute: false },
      { path: "debug/a.png", absolute: false },
    ]);
  });

  it("resolves dot segments against the document's own folder", () => {
    expect(followCandidates("docs/qa/report.md", "../debug/a.png")[0]).toEqual({
      path: "docs/debug/a.png",
      absolute: false,
    });
  });

  it("reads a leading slash as the workspace root first, then as the filesystem", () => {
    expect(followCandidates("docs/report.md", "/docs/a.png")).toEqual([
      { path: "docs/a.png", absolute: false },
      { path: "/docs/a.png", absolute: true },
    ]);
  });

  it("keeps a drive letter absolute", () => {
    expect(followCandidates("docs/report.md", "C:\\tmp\\a.png")).toEqual([
      { path: "C:\\tmp\\a.png", absolute: true },
    ]);
  });

  it("refuses a tilde, which this half cannot expand", () => {
    expect(followCandidates("docs/report.md", "~/a.png")).toEqual([]);
  });

  it("offers no document-relative reading when the document's own path is unknown", () => {
    expect(followCandidates(undefined, "docs/a.png")).toEqual([{ path: "docs/a.png", absolute: false }]);
  });

  it("drops a candidate that climbs out of the workspace", () => {
    expect(followCandidates("docs/report.md", "../../../etc/passwd")).toEqual([]);
  });

  it("does not repeat one reading twice", () => {
    expect(followCandidates("report.md", "docs/a.png")).toEqual([{ path: "docs/a.png", absolute: false }]);
  });
});

describe("matchFollowCandidate", () => {
  const entries = [
    { name: "a.png", type: "file" },
    { name: "nested", type: "directory" },
  ];

  it("confirms a file", () => {
    expect(matchFollowCandidate(entries, { path: "docs/a.png", absolute: false })).toEqual({
      path: "docs/a.png",
      kind: "file",
      absolute: false,
    });
  });

  it("confirms a directory", () => {
    expect(matchFollowCandidate(entries, { path: "docs/nested", absolute: false })).toEqual({
      path: "docs/nested",
      kind: "directory",
      absolute: false,
    });
  });

  it("answers nothing for a name the listing does not have", () => {
    expect(matchFollowCandidate(entries, { path: "docs/missing.png", absolute: false })).toBeUndefined();
  });
});

describe("directoryOf", () => {
  it("answers the workspace root for a top-level path", () => {
    expect(directoryOf("a.png")).toBe("");
    expect(directoryOf("/a.png")).toBe("");
    expect(directoryOf("docs/a.png")).toBe("docs");
  });
});
