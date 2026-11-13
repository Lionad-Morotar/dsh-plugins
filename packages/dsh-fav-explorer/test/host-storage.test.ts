import { chmod, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Context } from "@deepseek-ai/cordis";
import { remoteMethods } from "@deepseek-ai/dsh-typert-protocol";

import { FavStorageService } from "../src/index.ts";
import { flattenFavorites } from "../src/shared.ts";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "dsh-fav-storage-"));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

describe("FavStorageService", () => {
  it("lists a missing file as an empty document without creating it", async () => {
    const home = join(root, "home");
    const configPath = join(home, ".data", "dsh-fav-explorer", "favorites.json");
    const service = new FavStorageService(new Context(), { home });

    expect(await service.list({})).toEqual({ configPath, document: [] });
    expect(service.name).toBe("favStorage");
    expect(remoteMethods(service).map(marker => marker.exportName ?? marker.method)).toEqual(["list", "add", "resolve"]);
    expect(await readdir(root)).toEqual([]);
  });

  it("adds into nested groups atomically without losing extension fields", async () => {
    const configPath = join(root, "favorites.json");
    await writeFile(configPath, JSON.stringify([{ label: "Keep", resourcePath: "keep.md", custom: { rank: 1 } }]));
    const service = new FavStorageService(new Context(), { path: configPath });

    const result = await service.add({ group: "Work/Docs", label: "Spec", resourcePath: "missing/spec.md" });

    expect(result).toEqual({
      configPath,
      added: true,
      item: { label: "Spec", resourcePath: "missing/spec.md" },
      document: [
        { label: "Keep", resourcePath: "keep.md", custom: { rank: 1 } },
        { label: "Work", children: [{ label: "Docs", children: [result.item] }] },
      ],
    });
    expect(await readFile(configPath, "utf8")).toBe(`${JSON.stringify(result.document, null, 2)}\n`);
    expect(fileMode(await stat(configPath))).toBe(0o600);
    expect((await readdir(dirname(configPath))).filter(name => name.includes(".tmp-"))).toEqual([]);
  });

  it("serializes concurrent read-modify-write additions so none are lost", async () => {
    const configPath = join(root, "favorites.json");
    const service = new FavStorageService(new Context(), { path: configPath });
    const inputs = Array.from({ length: 16 }, (_, index) => ({
      group: "Work",
      label: `Favorite ${String(index)}`,
      resourcePath: `relative/${String(index)}.md`,
    }));

    await Promise.all(inputs.map(async input => service.add(input)));

    const { document } = await service.list({});
    const rows = flattenDocument(document);
    expect(rows).toHaveLength(inputs.length);
    expect(new Set(rows)).toEqual(new Set(inputs.map(input => input.resourcePath)));
  });

  it("reports a write failure and lets the next queued write succeed", async () => {
    const directory = join(root, "data");
    const configPath = join(directory, "favorites.json");
    await mkdir(directory);
    await writeFile(configPath, "[]");
    const service = new FavStorageService(new Context(), { path: configPath });
    await chmod(directory, 0o555);
    try {
      await expect(service.add({ group: "Work", label: "Blocked", resourcePath: "blocked.md" }))
        .rejects.toThrow(/无法写入收藏配置/);
    } finally {
      await chmod(directory, 0o755);
    }

    await expect(service.add({ group: "Work", label: "Recovered", resourcePath: "recovered.md" }))
      .resolves.toMatchObject({ added: true });
    expect(flattenDocument((await service.list({})).document)).toEqual(["recovered.md"]);
  });

  it("honors an aborted request without creating a file", async () => {
    const configPath = join(root, "favorites.json");
    const service = new FavStorageService(new Context(), { path: configPath });
    const controller = new AbortController();
    controller.abort();

    await expect(service.add({ group: "Work", label: "A", resourcePath: "a.md" }, controller.signal))
      .rejects.toMatchObject({ name: "AbortError" });
    expect((await readdir(root))).toEqual([]);
  });
});

function flattenDocument(document: import("../src/shared.ts").FavoritesDocument): string[] {
  return flattenFavorites(document).map(row => row.resourcePath);
}

function fileMode(info: { mode: number }): number {
  return info.mode & 0o777;
}
