// @vitest-environment jsdom
/**
 * The review map's stylesheet carries the shared syntax palette.
 *
 * The palette is generated when the module loads, so the source never spells
 * `--rm-syn-keyword`; only a runtime read of the installed sheet proves the
 * tokens the diff spans name actually resolve to the panel's colours.
 */
import { describe, expect, it } from "vitest";
import { syntaxStyles } from "dsh-text-highlight/palette.ts";

import { ensureStyles } from "../src/client/styles.ts";

describe("the review map's syntax palette", () => {
  it("installs the shared generator's output for this panel", () => {
    const sheet = ensureStyles(document);
    expect(sheet?.textContent).toContain(syntaxStyles('[data-testid="review-map"]', "rm"));
  });

  it("declares a variable and a class rule for every role", () => {
    const text = ensureStyles(document)?.textContent ?? "";
    for (const role of ["keyword", "string", "number", "comment", "function", "type", "property", "heading", "link", "invalid"]) {
      expect(text, role).toContain(`--rm-syn-${role}:`);
      expect(text, role).toContain(`[data-testid="review-map"] .hl-syn-${role} {`);
    }
  });

  it("installs once per document", () => {
    expect(ensureStyles(document)).toBe(ensureStyles(document));
  });
});
