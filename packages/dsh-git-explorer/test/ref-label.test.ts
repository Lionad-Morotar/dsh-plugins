import { describe, expect, it } from "vitest";

import { REF_LABEL_MAX_CHARS, truncateRefName } from "../src/client/ref-label.ts";

describe("truncateRefName", () => {
  it("returns short names untouched", () => {
    expect(truncateRefName("main")).toBe("main");
    expect(truncateRefName("worktree-panel-empty-state")).toBe("worktree-panel-empty-state");
  });

  it("accepts a name exactly at the budget", () => {
    const name = "a".repeat(REF_LABEL_MAX_CHARS);
    expect(truncateRefName(name)).toBe(name);
  });

  it("middle-truncates a name past the budget within the budget", () => {
    const name = "worktree-git-explorer-refs-inline-and-a-long-slug-tail";
    const label = truncateRefName(name);
    expect(label.length).toBe(REF_LABEL_MAX_CHARS);
    // Head and tail both survive, joined by the ellipsis: a shared prefix alone
    // cannot tell two worktree branches apart, and a tail alone cannot say
    // which family the branch belongs to.
    expect(label.startsWith("worktree-git-explorer-r")).toBe(true);
    expect(label.endsWith("long-slug-tail")).toBe(true);
    expect(label.slice(23, 26)).toBe("...");
  });

  it("honours a custom budget smaller than the default", () => {
    const label = truncateRefName("worktree-something", 12);
    expect(label.length).toBe(12);
    expect(label).toBe("worktr...ing");
  });

  it("keeps the namespace head and the name tail of a long branch", () => {
    // A remote-tracking branch overruns the budget by one character; the head
    // still carries the remote and the tail still carries the branch name.
    expect(truncateRefName("origin/feature/fullstack-migration-design")).toBe("origin/feature/fullstac...gration-design");
  });
});
