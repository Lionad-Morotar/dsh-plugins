/**
 * The read model's product decisions, without a DOM.
 *
 * The cases here are the ones a component gets wrong: a review queue ordered
 * by the wrong clock, an author shown as a login when a display name exists,
 * a repository input that accepts a path it cannot address. Each expectation
 * is a literal from the spec, not a recomputation of the implementation.
 */
import { describe, expect, it } from "vitest";

import { branchLabel, fill, parseRepoInput, pullAuthor, sortPulls, stateKey } from "../src/client/model.ts";
import type { PullSummary } from "../src/shared.ts";

/** One pull with the fields a case cares about; the rest are inert defaults. */
function makePull(overrides: Partial<PullSummary> & { number: number }): PullSummary {
  return {
    title: `pull ${String(overrides.number)}`,
    authorLogin: "someone",
    authorName: "",
    state: "open",
    draft: false,
    mergeable: true,
    head: { ref: "topic", sha: "a".repeat(40), label: "someone:topic" },
    base: { ref: "main", sha: "b".repeat(40), label: "acme:main" },
    createdAt: "2026-11-01T00:00:00+08:00",
    updatedAt: "2026-11-01T00:00:00+08:00",
    assignees: [],
    ...overrides,
  };
}

describe("the review queue order", () => {
  it("puts the most recently updated pull first, whatever order the platform sent", () => {
    const older = makePull({ number: 37, updatedAt: "2026-11-10T08:00:00+08:00" });
    const newest = makePull({ number: 42, updatedAt: "2026-11-17T09:30:00+08:00" });
    const middle = makePull({ number: 51, updatedAt: "2026-11-16T10:00:00+08:00" });

    const sorted = sortPulls([older, newest, middle]);

    expect(sorted.map(pull => pull.number)).toEqual([42, 51, 37]);
  });

  it("breaks an activity tie with the newer pull number first", () => {
    const same = "2026-11-16T10:00:00+08:00";
    const sorted = sortPulls([makePull({ number: 7, updatedAt: same }), makePull({ number: 9, updatedAt: same })]);
    expect(sorted.map(pull => pull.number)).toEqual([9, 7]);
  });

  it("compares instants, not spellings: a later offset can be an earlier moment", () => {
    // 10:00+08:00 is 02:00Z; 09:00+00:00 is 09:00Z, which is later.
    const east = makePull({ number: 1, updatedAt: "2026-11-16T10:00:00+08:00" });
    const utc = makePull({ number: 2, updatedAt: "2026-11-16T09:00:00+00:00" });
    expect(sortPulls([east, utc]).map(pull => pull.number)).toEqual([2, 1]);
  });

  it("does not mutate the list the platform answer came in", () => {
    const input = [makePull({ number: 1 }), makePull({ number: 2, updatedAt: "2026-11-17T00:00:00+08:00" })];
    sortPulls(input);
    expect(input.map(pull => pull.number)).toEqual([1, 2]);
  });
});

describe("the row's readings", () => {
  it("shows the display name when there is one, the login otherwise", () => {
    expect(pullAuthor(makePull({ number: 1, authorName: "Teammate A", authorLogin: "teammate-a" }))).toBe("Teammate A");
    expect(pullAuthor(makePull({ number: 2, authorName: "", authorLogin: "teammate-b" }))).toBe("teammate-b");
  });

  it("reads the branches as source into target", () => {
    const pull = makePull({
      number: 51,
      head: { ref: "feature/dashboard-style", sha: "c".repeat(40), label: "teammate-a:feature/dashboard-style" },
      base: { ref: "develop", sha: "8".repeat(40), label: "acme:develop" },
    });
    expect(branchLabel(pull)).toBe("feature/dashboard-style → develop");
  });

  it("maps the platform state words and treats anything else as unknown", () => {
    expect(stateKey("open")).toBe("open");
    expect(stateKey("closed")).toBe("closed");
    expect(stateKey("merged")).toBe("merged");
    expect(stateKey("")).toBe("unknown");
    expect(stateKey("locked")).toBe("unknown");
  });
});

describe("the repository input", () => {
  it("accepts owner/repo and trims the reader's whitespace", () => {
    expect(parseRepoInput("acme/widget")).toEqual({ owner: "acme", repo: "widget" });
    expect(parseRepoInput("  acme/widget  ")).toEqual({ owner: "acme", repo: "widget" });
  });

  it("refuses every shape that cannot address one repository", () => {
    for (const bad of ["", "acme", "acme/", "/widget", "acme/widget/extra", "../etc/widget", "acme/wi dget", "acme//widget"]) {
      expect(parseRepoInput(bad)).toBeUndefined();
    }
  });
});

describe("fill", () => {
  it("substitutes the named values", () => {
    expect(fill("{count} open pulls", { count: "3" })).toBe("3 open pulls");
  });

  it("leaves a placeholder visible when its value is missing", () => {
    // A visible {count} is a bug report; "undefined" in a header is a ticket.
    expect(fill("{count} open pulls", {})).toBe("{count} open pulls");
  });
});