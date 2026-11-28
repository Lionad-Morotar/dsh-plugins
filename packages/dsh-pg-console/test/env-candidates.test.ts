/**
 * Env references, at the two moments they are read.
 *
 * Discovery must list what a key points at without ever surfacing the value or
 * the password; resolution must fail closed with the two codes ticket 11 pinned.
 * Both are asserted over real files in a temporary directory, because the
 * failure that matters (a moved file, a key that is not a URL) only exists on
 * disk.
 */
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { EnvError, parseEnvEntries, readEnvCandidates, resolveEnvReference } from "../src/host/env.ts";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "pgc-env-"));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

async function writeEnv(name: string, text: string): Promise<string> {
  const file = join(root, name);
  await writeFile(file, text, "utf8");
  return file;
}

describe("parseEnvEntries", () => {
  it("keeps only PostgreSQL URLs and honours quotes, exports and comments", () => {
    const entries = parseEnvEntries(
      [
        "# a comment",
        "DATABASE_URL=postgresql://appuser:secret@localhost:15432/appdb",
        'QUOTED="postgres://u:p@db.example.com:5433/other"',
        "export EXPORTED='postgresql://u:p@h:5432/d'",
        "NOT_A_URL=hello",
        "EMPTY=",
        "not a pair",
        "  SPACED_URL = postgresql://u:p@h:5432/spaced  ",
      ].join("\n"),
    );
    expect(entries.map(entry => entry.key)).toEqual(["DATABASE_URL", "QUOTED", "EXPORTED", "SPACED_URL"]);
    expect(entries[1]?.value).toBe("postgres://u:p@db.example.com:5433/other");
  });

  it("lets a later assignment win, as dotenv does", () => {
    const entries = parseEnvEntries("DATABASE_URL=postgresql://a:b@h:5432/first\nDATABASE_URL=postgresql://a:b@h:5432/second");
    expect(entries).toHaveLength(1);
    expect(entries[0]?.value).toContain("second");
  });
});

describe("readEnvCandidates", () => {
  it("lists host, port, database and user, and reduces the password to a boolean", async () => {
    const file = await writeEnv(
      "one.env",
      "DATABASE_URL=postgresql://appuser:s3cret@127.0.0.1:15432/appdb\nNO_PASSWORD=postgresql://appuser@127.0.0.1:15432/appdb\n",
    );
    const candidates = await readEnvCandidates(file);
    expect(candidates).toEqual([
      { key: "DATABASE_URL", host: "127.0.0.1", port: 15432, database: "appdb", user: "appuser", hasPassword: true },
      { key: "NO_PASSWORD", host: "127.0.0.1", port: 15432, database: "appdb", user: "appuser", hasPassword: false },
    ]);
    // The wire shape has no field a password could travel in; the assertion is
    // on the serialized form so a future field would fail here.
    expect(JSON.stringify(candidates)).not.toContain("s3cret");
  });

  it("keeps an unparsable URL visible with its reason", async () => {
    const file = await writeEnv("bad.env", "BROKEN=postgresql://\n");
    const candidates = await readEnvCandidates(file);
    expect(candidates).toHaveLength(1);
    expect(candidates[0]?.key).toBe("BROKEN");
    expect(candidates[0]?.parseError).toBeDefined();
  });

  it("answers env-file-not-found for a path that does not exist", async () => {
    await expect(readEnvCandidates(join(root, "missing.env"))).rejects.toMatchObject({ code: "env-file-not-found" });
  });

  it("turns a malformed percent escape into a candidate parse error, not a throw", async () => {
    const file = await writeEnv("escape.env", "BROKEN=postgresql://user:%ZZ@host:5432/db\n");
    const candidates = await readEnvCandidates(file);
    expect(candidates).toHaveLength(1);
    expect(candidates[0]?.key).toBe("BROKEN");
    expect(candidates[0]?.parseError).toBe("malformed percent-encoding");
  });
});

describe("resolveEnvReference", () => {
  it("returns the connection fields at dial time", async () => {
    const file = await writeEnv("ok.env", "DATABASE_URL=postgresql://appuser:pw@localhost:15432/appdb\n");
    await expect(resolveEnvReference(file, "DATABASE_URL")).resolves.toEqual({
      host: "localhost",
      port: 15432,
      user: "appuser",
      password: "pw",
      database: "appdb",
    });
  });

  it("fails closed when the key is absent or is not a URL", async () => {
    const file = await writeEnv("drift.env", "OTHER=postgresql://u:p@h:5432/d\nPLAIN=text\n");
    await expect(resolveEnvReference(file, "DATABASE_URL")).rejects.toBeInstanceOf(EnvError);
    await expect(resolveEnvReference(file, "DATABASE_URL")).rejects.toMatchObject({ code: "env-parse-failed" });
    await expect(resolveEnvReference(file, "PLAIN")).rejects.toMatchObject({ code: "env-parse-failed" });
  });

  it("decodes percent-encoded user, password and database", async () => {
    const file = await writeEnv("encoded.env", "DATABASE_URL=postgresql://u%40ser:p%3Ass@h:5432/db%20name\n");
    await expect(resolveEnvReference(file, "DATABASE_URL")).resolves.toMatchObject({
      user: "u@ser",
      password: "p:ss",
      database: "db name",
    });
  });

  it("fails closed on a malformed percent escape instead of throwing", async () => {
    const file = await writeEnv("escape.env", "DATABASE_URL=postgresql://user:%ZZ@host:5432/db\n");
    await expect(resolveEnvReference(file, "DATABASE_URL")).rejects.toMatchObject({ code: "env-parse-failed" });
    await expect(resolveEnvReference(file, "DATABASE_URL")).rejects.toBeInstanceOf(EnvError);
  });
});
