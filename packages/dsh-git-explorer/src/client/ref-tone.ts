/**
 * Ref tones: the colour family a history chip belongs to.
 *
 * One row can carry the whole naming zoo at once (`main`, `feat/x`, `v1.2.3`),
 * and a chip that only says "branch" or "tag" makes the reader parse the name
 * before the row can be read by colour. The family is decided here, apart from
 * the stylesheet, which only maps a tone to a hue: the naming convention has
 * one source, and the theme keeps the last word on how it looks.
 */
import type { GitRefKind } from "../host/types.ts";

export type RefTone =
  | "trunk"
  | "develop"
  | "feature"
  | "fix"
  | "release"
  | "docs"
  | "chore"
  | "other"
  | "tag-release"
  | "tag-package"
  | "tag-prerelease"
  | "tag-other";

/**
 * Every tone.
 *
 * Exported so the style-sync test can walk this table against the stylesheet,
 * rather than trusting two hand-kept lists to stay in step.
 */
export const REF_TONES: readonly RefTone[] = [
  "trunk",
  "develop",
  "feature",
  "fix",
  "release",
  "docs",
  "chore",
  "other",
  "tag-release",
  "tag-package",
  "tag-prerelease",
  "tag-other",
];

/**
 * Branch path prefixes that name a family.
 *
 * Only the first segment is consulted, so every entry earns its place by being
 * a word people write at the front of a branch (`feat/x`, `fix/abc`) rather
 * than somewhere inside a slug.
 */
const BRANCH_TONES: Readonly<Record<string, RefTone>> = {
  main: "trunk",
  master: "trunk",
  trunk: "trunk",
  prod: "trunk",
  production: "trunk",
  stable: "trunk",
  develop: "develop",
  development: "develop",
  dev: "develop",
  devel: "develop",
  next: "develop",
  staging: "develop",
  stage: "develop",
  preview: "develop",
  integration: "develop",
  nightly: "develop",
  feat: "feature",
  feature: "feature",
  features: "feature",
  fix: "fix",
  fixes: "fix",
  bugfix: "fix",
  bugfixes: "fix",
  hotfix: "fix",
  hotfixes: "fix",
  bug: "fix",
  bugs: "fix",
  release: "release",
  releases: "release",
  rel: "release",
  rc: "release",
  publish: "release",
  dist: "release",
  deploy: "release",
  docs: "docs",
  doc: "docs",
  documentation: "docs",
  readme: "docs",
  notes: "docs",
  chore: "chore",
  chores: "chore",
  build: "chore",
  ci: "chore",
  test: "chore",
  tests: "chore",
  testing: "chore",
  refactor: "chore",
  perf: "chore",
  style: "chore",
  lint: "chore",
  deps: "chore",
  dependabot: "chore",
  renovate: "chore",
};

// A package tag is `<name>@<version>`, and the name may carry an npm scope
// whose own `@` must not be read as the version separator.
const PACKAGE_NAME = String.raw`(?:@[^/@\s]+/)?[^/@\s]+@`;
const BUILD_SUFFIX = String.raw`(?:\+[0-9A-Za-z][0-9A-Za-z.-]*)?`;

// Tested in this order: `dsh-jump@0.1.0-rc.1` carries the `@` of a package tag
// and the suffix of a prerelease, and the suffix is the more specific fact.
const TAG_PRERELEASE = new RegExp(
  String.raw`^(?:${PACKAGE_NAME})?v?\d+\.\d+\.\d+-[0-9A-Za-z][0-9A-Za-z.-]*${BUILD_SUFFIX}$`,
  "u",
);
const TAG_RELEASE = new RegExp(String.raw`^v?\d+\.\d+(?:\.\d+)?${BUILD_SUFFIX}$`, "u");
const TAG_PACKAGE = new RegExp(String.raw`^${PACKAGE_NAME}\d+\.\d+(?:\.\d+)?$`, "u");

/** Drop the remote name: what the reader compares is the branch, not its owner. */
function withoutRemote(name: string): string {
  const slash = name.indexOf("/");
  return slash === -1 ? name : name.slice(slash + 1);
}

/** Read the leading path segment as the family; a bare name is its own segment. */
function branchTone(name: string): RefTone {
  const slash = name.indexOf("/");
  const segment = (slash === -1 ? name : name.slice(0, slash)).toLowerCase();
  return BRANCH_TONES[segment] ?? "other";
}

function tagTone(name: string): RefTone {
  if (TAG_PRERELEASE.test(name)) return "tag-prerelease";
  if (TAG_RELEASE.test(name)) return "tag-release";
  if (TAG_PACKAGE.test(name)) return "tag-package";
  return "tag-other";
}

/**
 * Resolve the colour family of a ref.
 * @param kind - the git kind; only a tag has the name read as a version.
 * @param name - the full ref name, remote prefix included.
 * @returns the tone the chip is painted by. A name no convention claims falls
 * back to `other` / `tag-other` instead of being guessed into a family.
 */
export function refTone(kind: GitRefKind, name: string): RefTone {
  return kind === "tag" ? tagTone(name) : branchTone(kind === "remote" ? withoutRemote(name) : name);
}
