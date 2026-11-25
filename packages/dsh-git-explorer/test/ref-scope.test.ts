import { describe, expect, it } from "vitest";

import { completesScopeToken, takeScopeToken } from "../src/client/ref-scope.ts";

describe("takeScopeToken", () => {
  it("returns nothing for plain text", () => {
    expect(takeScopeToken("fix typo")).toBeUndefined();
  });

  it("reads a branch token as the scope with nothing left to grep", () => {
    expect(takeScopeToken("branch:develop")).toEqual({ ref: "develop", search: "" });
  });

  it("keeps the words after the token as the search", () => {
    expect(takeScopeToken("branch:develop 资源分享")).toEqual({ ref: "develop", search: "资源分享" });
  });

  it("keeps the words before the token as well", () => {
    expect(takeScopeToken("资源分享 branch:develop")).toEqual({ ref: "develop", search: "资源分享" });
  });

  it("joins the two sides with one space whatever gap the token left", () => {
    expect(takeScopeToken("fix  branch:develop  typo")?.search).toBe("fix typo");
  });

  it("keeps spaces the reader typed inside a side", () => {
    expect(takeScopeToken("fix  typo branch:develop")?.search).toBe("fix  typo");
  });

  it("accepts the git spelling as the same token", () => {
    expect(takeScopeToken("ref:develop")).toEqual({ ref: "develop", search: "" });
  });

  it("keeps a remote-tracking name whole", () => {
    expect(takeScopeToken("branch:origin/feature/resource-share")).toEqual({
      ref: "origin/feature/resource-share",
      search: "",
    });
  });

  it("keeps a tag name whole", () => {
    expect(takeScopeToken("branch:v1.0.0 fast-forward")).toEqual({ ref: "v1.0.0", search: "fast-forward" });
  });

  it("does not read a word that merely ends in the prefix", () => {
    // `rebranch:x` is a search term; only a token at a word boundary is a scope.
    expect(takeScopeToken("rebranch:x")).toBeUndefined();
  });

  it("leaves a prefix with nothing after it as search text", () => {
    expect(takeScopeToken("branch:")).toBeUndefined();
    expect(takeScopeToken("fix branch: develop")).toBeUndefined();
  });

  it("refuses a value git could not take as a revision", () => {
    // Range syntax and option-like values would change what `git log` walks.
    expect(takeScopeToken("branch:a..b")).toBeUndefined();
    expect(takeScopeToken("branch:--all")).toBeUndefined();
    expect(takeScopeToken("branch:.hidden")).toBeUndefined();
  });

  it("takes only the first token and leaves the second as search text", () => {
    expect(takeScopeToken("branch:a branch:b")).toEqual({ ref: "a", search: "branch:b" });
  });
});

describe("completesScopeToken", () => {
  it("only fires once the reader types the space that finishes the name", () => {
    // `branch:dev` is a name being typed; committing it would jump to a branch
    // the reader never named.
    expect(completesScopeToken("branch:dev")).toBe(false);
    expect(completesScopeToken("branch:dev ")).toBe(true);
    expect(completesScopeToken("branch:develop 资源分享 ")).toBe(true);
  });

  it("does not fire for a space that finishes ordinary words", () => {
    expect(completesScopeToken("fix ")).toBe(false);
    expect(completesScopeToken(" branch: ")).toBe(false);
  });
});
