/**
 * The pool fingerprint, which decides when a pool is rebuilt.
 *
 * The case that matters is a rotated credential: an env file's password can
 * change between two executions, and a pool keeps the config it was created
 * with. If the password were not part of the fingerprint the pool would keep
 * dialling with the old one until something else forced a rebuild.
 */
import { describe, expect, it } from "vitest";

import { poolFingerprint } from "../src/host/pool.ts";

const base = { host: "db", port: 5432, user: "u", password: "first", database: "d", ssl: "disable" } as const;

describe("poolFingerprint", () => {
  it("changes when the password rotates", () => {
    expect(poolFingerprint({ ...base, password: "second" }, false)).not.toBe(poolFingerprint(base, false));
  });

  it("changes for every field that decides which server is dialled", () => {
    const fingerprints = [
      poolFingerprint(base, false),
      poolFingerprint({ ...base, host: "other" }, false),
      poolFingerprint({ ...base, port: 5433 }, false),
      poolFingerprint({ ...base, user: "other" }, false),
      poolFingerprint({ ...base, database: "other" }, false),
      poolFingerprint({ ...base, ssl: "require" }, false),
      poolFingerprint(base, true),
    ];
    expect(new Set(fingerprints).size).toBe(fingerprints.length);
  });

  it("is stable for the same target", () => {
    expect(poolFingerprint(base, true)).toBe(poolFingerprint({ ...base }, true));
  });
});
