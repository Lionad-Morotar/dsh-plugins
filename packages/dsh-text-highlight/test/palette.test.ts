/**
 * The palette: ten roles, one definition, two surfaces.
 *
 * These assertions are about the contract the two consumers depend on — a role
 * that exists, a variable named after the consumer's prefix, and a class rule
 * that resolves through it. They are deliberately not about the literal colour
 * values beyond "a host token, not a hard-coded hex": the shell owns colour.
 */
import { describe, expect, it } from "vitest";

import { SYNTAX_ROLES, syntaxStyles, tokenClass } from "../src/palette.ts";

describe("the syntax palette", () => {
  it("declares ten roles with unique ids", () => {
    expect(SYNTAX_ROLES).toHaveLength(10);
    expect(new Set(SYNTAX_ROLES.map(role => role.id)).size).toBe(10);
  });

  it("names the classes after the role, never after a consumer", () => {
    expect(tokenClass("keyword")).toBe("hl-syn-keyword");
    for (const role of SYNTAX_ROLES) expect(tokenClass(role.id)).toBe(`hl-syn-${role.id}`);
  });

  it("declares one variable per role under the caller's prefix", () => {
    const css = syntaxStyles('[data-testid="review-map"]', "rm");
    for (const role of SYNTAX_ROLES) {
      expect(css).toContain(`--rm-syn-${role.id}:`);
      expect(css).toContain(`[data-testid="review-map"] .hl-syn-${role.id} { color: var(--rm-syn-${role.id})`);
    }
    const declared = [...css.matchAll(/--rm-syn-([a-z]+)\s*:/gu)].map(match => match[1]);
    expect(declared.sort()).toEqual(SYNTAX_ROLES.map(role => role.id).sort());
  });

  it("keeps every colour on a host token", () => {
    const css = syntaxStyles(".root", "p");
    const values = [...css.matchAll(/--p-syn-[a-z]+:\s*([^;]+);/gu)].map(match => match[1]);
    expect(values).toHaveLength(SYNTAX_ROLES.length);
    for (const value of values) expect(value).toContain("--dsw-alias-");
    for (const value of values) expect(value).not.toMatch(/#[0-9a-f]{3,8}/iu);
  });

  it("carries the emphasis each role asks for", () => {
    const css = syntaxStyles(".root", "p");
    expect(css).toContain(".root .hl-syn-comment { color: var(--p-syn-comment); font-style: italic; }");
    expect(css).toContain("font-weight: 600");
    expect(css).toContain("text-decoration: underline");
  });
});
