import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { migrateFavorites } from "../src/host/migrate.ts";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "dsh-fav-migrate-"));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

describe("migrateFavorites", () => {
  it("migrates a valid source once and never changes existing bytes", async () => {
    const source = join(root, "source.json");
    const target = join(root, "nested", "favorites.json");
    const original = `${JSON.stringify([{ label: "Keep", resourcePath: "../keep.md", custom: true }], null, 4)}\n`;
    await writeFile(source, original);

    await expect(migrateFavorites({ source, target })).resolves.toEqual({ status: "migrated", source, target });
    expect(await readFile(target, "utf8")).toBe(original);
    expect(await readFile(source, "utf8")).toBe(original);

    await writeFile(target, "existing bytes");
    await expect(migrateFavorites({ source, target })).resolves.toEqual({ status: "exists", source, target });
    expect(await readFile(target, "utf8")).toBe("existing bytes");
    expect(await readFile(source, "utf8")).toBe(original);
    expect((await readdir(join(root, "nested"))).filter(name => name.includes(".tmp-"))).toEqual([]);
  });

  it("rejects an invalid source without creating a target", async () => {
    const source = join(root, "source.json");
    const target = join(root, "favorites.json");
    await writeFile(source, JSON.stringify({ label: "not an array" }));

    await expect(migrateFavorites({ source, target })).rejects.toThrow(/根节点必须是数组/);
    expect(await readdir(root)).toEqual(["source.json"]);
  });
});
