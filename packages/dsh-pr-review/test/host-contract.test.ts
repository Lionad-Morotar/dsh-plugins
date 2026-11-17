/**
 * The read-only contract: which upstream paths this package may build, and how
 * a credential record becomes a usable token without the value ever leaving
 * the host.
 *
 * The path builders are the whitelist. A caller cannot hand this package a raw
 * URL or a path fragment: the only two shapes it can construct are the pull
 * list and one pull's detail, both GET reads, so "this package cannot write"
 * is a property of the code rather than of the callers' discipline.
 */
import { describe, expect, it } from "vitest";

import {
  describeGiteeCredential,
  pullPath,
  pullsPath,
  readGiteeToken,
  type CredentialsFace,
} from "../src/host/contract.ts";
import { CREDENTIAL_KEY, ROUTE_PREFIX } from "../src/shared.ts";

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