/**
 * Ref tones: which colour family a history chip resolves to.
 *
 * The cases below are names a reader actually meets on a row, not tokens of the
 * expressions that recognise them: the table is a naming convention, and the
 * chip is only as useful as the convention it agrees with. The judgement is
 * pure and separate from the row, so it is asserted here directly;
 * `history-pane.test.tsx` only proves the chip carries its answer.
 */
import { describe, expect, it } from "vitest";

import { REF_TONES, refTone } from "../src/client/ref-tone.ts";
import { GIT_STYLES } from "../src/client/styles.ts";

const branch = (name: string) => refTone("branch", name);
const remote = (name: string) => refTone("remote", name);
const tag = (name: string) => refTone("tag", name);

describe("refTone branch families", () => {
  it("reads the trunk names as trunk", () => {
    for (const name of ["main", "master", "trunk", "prod", "production", "stable"]) {
      expect(branch(name), name).toBe("trunk");
    }
  });

  it("reads the integration names as develop", () => {
    for (const name of [
      "develop",
      "development",
      "dev",
      "devel",
      "next",
      "staging",
      "stage",
      "preview",
      "integration",
      "nightly",
    ]) {
      expect(branch(name), name).toBe("develop");
    }
  });

  it("reads the feature names as feature", () => {
    for (const name of ["feat", "feature", "features"]) {
      expect(branch(name), name).toBe("feature");
    }
  });

  it("reads the fix names as fix", () => {
    for (const name of ["fix", "fixes", "bugfix", "bugfixes", "hotfix", "hotfixes", "bug", "bugs"]) {
      expect(branch(name), name).toBe("fix");
    }
  });

  it("reads the release names as release", () => {
    for (const name of ["release", "releases", "rel", "rc", "publish", "dist", "deploy"]) {
      expect(branch(name), name).toBe("release");
    }
  });

  it("reads the documentation names as docs", () => {
    for (const name of ["docs", "doc", "documentation", "readme", "notes"]) {
      expect(branch(name), name).toBe("docs");
    }
  });

  it("reads the upkeep names as chore", () => {
    for (const name of [
      "chore",
      "chores",
      "build",
      "ci",
      "test",
      "tests",
      "testing",
      "refactor",
      "perf",
      "style",
      "lint",
      "deps",
      "dependabot",
      "renovate",
    ]) {
      expect(branch(name), name).toBe("chore");
    }
  });

  it("reads the leading path segment as the family", () => {
    expect(branch("feat/skill-aliases")).toBe("feature");
    expect(branch("fix/ref-chip-tones")).toBe("fix");
    expect(branch("docs/handoff")).toBe("docs");
  });

  it("leaves names no convention claims in other", () => {
    for (const name of ["worktree-261127-git-ref-tones", "HEAD", "", "lionad/topic"]) {
      expect(branch(name), name).toBe("other");
    }
  });

  it("lowercases before matching, since git branch names are case-sensitive", () => {
    expect(branch("Main")).toBe("trunk");
    expect(branch("FEAT/x")).toBe("feature");
    expect(branch("Staging")).toBe("develop");
  });
});

describe("refTone remotes", () => {
  it("strips the remote name before reading the family", () => {
    expect(remote("origin/main")).toBe("trunk");
    expect(remote("origin/feat/x")).toBe("feature");
    expect(remote("upstream/develop")).toBe("develop");
  });

  it("keeps a remote whose ref names no convention in other", () => {
    // `origin/HEAD` strips to `HEAD`, which is a git landmark but no family.
    expect(remote("origin/HEAD")).toBe("other");
    expect(remote("origin/worktree-261127-x")).toBe("other");
  });
});

describe("refTone tags", () => {
  it("reads a semver with a prerelease suffix as prerelease", () => {
    for (const name of ["v1.2.3-rc.1", "2.0.0-beta", "1.0.0-alpha.2", "dsh-jump@0.1.0-rc.1", "@scope/pkg@1.2.3-rc.1"]) {
      expect(tag(name), name).toBe("tag-prerelease");
    }
  });

  it("reads a release-shaped semver as release, build metadata included", () => {
    for (const name of ["v1.0.0", "1.2.3", "v2.1", "v1.2.3+build.7"]) {
      expect(tag(name), name).toBe("tag-release");
    }
  });

  it("reads a package-scoped version as package", () => {
    for (const name of ["dsh-jump@0.1.0", "pkg@1.2", "@scope/pkg@1.2.3"]) {
      expect(tag(name), name).toBe("tag-package");
    }
  });

  it("leaves dates and hand-named tags in other", () => {
    for (const name of ["260927", "latest", "baseline"]) {
      expect(tag(name), name).toBe("tag-other");
    }
  });

  it("does not let the package reading of a prerelease win", () => {
    // `dsh-jump@0.1.0-rc.1` carries an `@` like a package tag but ends in a
    // prerelease: the suffix is what decides, so the order of the two readings
    // is a product decision, not an implementation detail.
    expect(tag("dsh-jump@0.1.0-rc.1")).not.toBe("tag-package");
  });
});

describe("ref tones and the stylesheet", () => {
  it("lists twelve distinct tones, so the sheet can be walked against the table", () => {
    expect(REF_TONES).toHaveLength(12);
    expect(new Set(REF_TONES).size).toBe(REF_TONES.length);
  });

  it("paints the label and the outline from one tone variable", () => {
    expect(GIT_STYLES).toMatch(/\.gx-ref \{[^}]*--gx-ref-tone: var\(--gx-accent\)/u);
    expect(GIT_STYLES).toMatch(/\.gx-ref \{[^}]*color: var\(--gx-ref-tone\)/u);
    expect(GIT_STYLES).toMatch(
      /\.gx-ref \{[^}]*border: 1px solid color-mix\(in srgb, var\(--gx-ref-tone\) 35%, transparent\)/u,
    );
  });

  it("gives every tone a rule that sets its hue", () => {
    for (const tone of REF_TONES) {
      const rule = new RegExp(`\\.gx-ref\\[data-tone="${tone}"\\][^{]*\\{([^}]*)\\}`, "u");
      expect(GIT_STYLES, tone).toMatch(rule);
    }
  });

  it("fills the tag chips and leaves the branch chips outline-only", () => {
    for (const tone of REF_TONES) {
      const rule = GIT_STYLES.match(new RegExp(`\\.gx-ref\\[data-tone="${tone}"\\][^{]*\\{([^}]*)\\}`, "u"))?.[1] ?? "";
      if (tone.startsWith("tag-")) {
        expect(rule, tone).toContain("background:");
      } else {
        expect(rule, tone).not.toContain("background:");
      }
    }
  });

  it("takes every tone hue from a host semantic token, never a literal colour", () => {
    for (const tone of REF_TONES) {
      const rule = GIT_STYLES.match(new RegExp(`\\.gx-ref\\[data-tone="${tone}"\\][^{]*\\{([^}]*)\\}`, "u"))?.[1] ?? "";
      expect(rule, tone).toContain("--dsw-alias-");
      expect(rule, tone).not.toMatch(/#[0-9a-f]{3,8}\b/iu);
    }
  });

  it("no longer paints tags twice: the tone is the only colour source", () => {
    expect(GIT_STYLES).not.toMatch(/data-kind="tag"/u);
  });
});
