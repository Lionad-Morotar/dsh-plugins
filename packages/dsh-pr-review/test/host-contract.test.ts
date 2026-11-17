/**
 * The read-only contract: which upstream paths this package may build, and how
 * a credential record becomes a usable token without the value ever leaving
 * the host.
 *
 * The path builders are the whitelist. A caller cannot hand this package a raw
 * URL or a path fragment: the only shapes it can construct are the pull list,
 * one pull's detail, one three-dot compare and one file's contents, all GET
 * reads, so "this package cannot write" is a property of the code rather than
 * of the callers' discipline.
 */
import { describe, expect, it } from "vitest";

import {
  commentsPath,
  comparePath,
  contentsPath,
  describeGiteeCredential,
  pullPath,
  pullsPath,
  readGiteeToken,
  type CredentialsFace,
} from "../src/host/contract.ts";
import { CREDENTIAL_KEY, ROUTE_PREFIX, safeRelativePath } from "../src/shared.ts";

/** A fake credentials service over one stored record. */
function credentials(record: unknown, info?: { configured: boolean; writable: boolean }): CredentialsFace {
  return {
    async readRecord(key) {
      expect(key).toBe(CREDENTIAL_KEY);
      return record as Awaited<ReturnType<CredentialsFace["readRecord"]>>;
    },
    async describeRecord(key) {
      expect(key).toBe(CREDENTIAL_KEY);
      return info ?? { configured: record !== undefined, writable: true };
    },
  };
}

describe("the read-only endpoint whitelist", () => {
  it("builds exactly the pull list path with the state as a query parameter", () => {
    expect(pullsPath("acme", "widget", "open")).toBe("/repos/acme/widget/pulls?state=open&page=1&per_page=100");
  });

  it("builds exactly one pull's detail path", () => {
    expect(pullPath("acme", "widget", 42)).toBe("/repos/acme/widget/pulls/42");
  });

  it("refuses segments that could climb out of the repository path", () => {
    for (const bad of ["", ".", "..", "../etc", "a/b", "a\\b", "a b", "a\0b", "a?b", "a#b"]) {
      expect(pullsPath(bad, "widget", "open")).toBeUndefined();
      expect(pullsPath("acme", bad, "open")).toBeUndefined();
      expect(pullPath(bad, "widget", 1)).toBeUndefined();
      expect(pullPath("acme", bad, 1)).toBeUndefined();
    }
  });

  it("refuses a pull number that is not a positive integer", () => {
    for (const bad of [0, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(pullPath("acme", "widget", bad)).toBeUndefined();
    }
  });
});

describe("the compare endpoint", () => {
  const BASE = "89eb5416a1b2c3d4e5f60718293a4b5c6d7e8f90";
  const HEAD = "c50a3b77d94e2f1a8b6c5d4e3f2a1b0c9d8e7f6a";

  it("builds the three-dot path, base first, so the merge base pins the file set", () => {
    expect(comparePath("acme", "widget", BASE, HEAD)).toBe(`/repos/acme/widget/compare/${BASE}...${HEAD}`);
  });

  it("refuses a sha that is not hexadecimal, so revision syntax never reaches the URL", () => {
    for (const bad of ["", "main", "HEAD", "abc", "g".repeat(40), `${BASE}..${HEAD}`, "a b", "a?b"]) {
      expect(comparePath("acme", "widget", bad, HEAD)).toBeUndefined();
      expect(comparePath("acme", "widget", BASE, bad)).toBeUndefined();
    }
  });

  it("refuses repository segments that could climb out of the path", () => {
    expect(comparePath("../etc", "widget", BASE, HEAD)).toBeUndefined();
    expect(comparePath("acme", "a/b", BASE, HEAD)).toBeUndefined();
  });
});

describe("the contents endpoint", () => {
  const HEAD = "c50a3b77d94e2f1a8b6c5d4e3f2a1b0c9d8e7f6a";

  it("builds the path with the ref as a query parameter", () => {
    expect(contentsPath("acme", "widget", "src/dashboard/StatCard.ts", HEAD)).toBe(
      `/repos/acme/widget/contents/src/dashboard/StatCard.ts?ref=${HEAD}`,
    );
  });

  it("percent-encodes each segment, so a space or a Chinese name stays one segment", () => {
    expect(contentsPath("acme", "widget", "src/卡片 1.ts", HEAD)).toBe(
      `/repos/acme/widget/contents/src/${encodeURIComponent("卡片 1.ts")}?ref=${HEAD}`,
    );
  });

  it("refuses a path that escapes the repository, however it is spelled", () => {
    for (const bad of ["", "/etc/passwd", "../secret", "a/../../secret", "a\\..\\..\\secret", "a\0b", ".", "a/.."]) {
      expect(contentsPath("acme", "widget", bad, HEAD)).toBeUndefined();
    }
  });

  it("refuses a ref that is not a commit sha", () => {
    expect(contentsPath("acme", "widget", "a.ts", "main")).toBeUndefined();
    expect(contentsPath("acme", "widget", "a.ts", "")).toBeUndefined();
  });
});

describe("the comments endpoint", () => {
  it("builds exactly one pull's comments path, one page of a hundred", () => {
    expect(commentsPath("acme", "widget", 51)).toBe("/repos/acme/widget/pulls/51/comments?page=1&per_page=100");
  });

  it("refuses the same segments the other builders refuse", () => {
    for (const bad of ["", ".", "..", "../etc", "a/b", "a\\b", "a b", "a\0b", "a?b", "a#b"]) {
      expect(commentsPath(bad, "widget", 51)).toBeUndefined();
      expect(commentsPath("acme", bad, 51)).toBeUndefined();
    }
  });

  it("refuses a pull number that is not a positive integer", () => {
    for (const bad of [0, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(commentsPath("acme", "widget", bad)).toBeUndefined();
    }
  });
});

describe("safeRelativePath", () => {
  it("keeps a repository-relative path as itself", () => {
    expect(safeRelativePath("src/client/view.tsx")).toBe("src/client/view.tsx");
    expect(safeRelativePath("README.md")).toBe("README.md");
  });

  it("normalizes interior dot segments without climbing out", () => {
    expect(safeRelativePath("src/./client/../host/diff.ts")).toBe("src/host/diff.ts");
  });

  it("refuses absolute paths, escapes and NUL", () => {
    for (const bad of ["", "/abs", "../up", "a/../../up", "..", "a\0b"]) {
      expect(safeRelativePath(bad)).toBeUndefined();
    }
  });
});

describe("the credential read", () => {
  it("pins the record address to this package's own scope", () => {
    expect(CREDENTIAL_KEY).toBe("dsh-pr-review/gitee");
    expect(ROUTE_PREFIX).toBe("/pr-review/api");
  });

  it("uses a record address the credential seam can legally store", () => {
    // The seam's key grammar (KEY_SEGMENT_PATTERN) is replicated here, not
    // imported: the host half keeps a structural face and never pulls the
    // seam's runtime code. A segment the grammar rejects has no legal write
    // path (modifyRecord goes through credentialKey), so a token configured
    // under such an id could never be read back at runtime. The platform host
    // is implied by the plugin's purpose; the id need not carry the domain.
    const segment = /^[a-z][a-z0-9-]*$/u;
    const parts = CREDENTIAL_KEY.split("/");
    expect(parts).toHaveLength(2);
    for (const part of parts) expect(part).toMatch(segment);
  });

  it("reads the token from an api-key record", async () => {
    const token = await readGiteeToken(credentials({ kind: "api-key", key: "pat-secret" }));
    expect(token).toBe("pat-secret");
  });

  it("reads nothing when no record is stored", async () => {
    expect(await readGiteeToken(credentials(undefined))).toBeUndefined();
  });

  it("reads nothing from a record that carries no key", async () => {
    // The seam counts an empty api-key record as configured (ambient auth),
    // but this package has no ambient Gitee auth: no key means no token.
    expect(await readGiteeToken(credentials({ kind: "api-key" }))).toBeUndefined();
    expect(await readGiteeToken(credentials({ kind: "api-key", key: "" }))).toBeUndefined();
  });

  it("does not interpret a grant payload it does not own the format of", async () => {
    expect(await readGiteeToken(credentials({ kind: "grant", payload: { token: "pat-secret" } }))).toBeUndefined();
  });

  it("describes presence and writability without ever returning the value", async () => {
    const status = await describeGiteeCredential(credentials({ kind: "api-key", key: "pat-secret" }));
    expect(status).toEqual({ configured: true, writable: true });
    expect(JSON.stringify(status)).not.toContain("pat-secret");
  });

  it("reports an absent record as unconfigured", async () => {
    const status = await describeGiteeCredential(credentials(undefined, { configured: false, writable: true }));
    expect(status).toEqual({ configured: false, writable: true });
  });
});