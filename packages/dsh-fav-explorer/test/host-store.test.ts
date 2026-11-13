import { chmod, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join, posix, win32 } from "node:path";
import { tmpdir } from "node:os";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Context } from "@deepseek-ai/cordis";
import { remoteMethods } from "@deepseek-ai/dsh-typert-protocol";

import { FavStorageService } from "../src/index.ts";
import { vscodeInsidersFavoritesPath } from "../src/host/migrate.ts";
import { flattenFavorites } from "../src/shared.ts";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "dsh-fav-storage-"));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

describe("FavStorageService", () => {
  it("automatically imports VSCode favorites before the first list", async () => {
    const home = join(root, "home");
    const source = join(root, "insiders.json");
    const configPath = join(root, "favorites.json");
    const document = [{ label: "Imported", resourcePath: "imported.md" }];
    await writeFile(source, JSON.stringify(document));
    const service = new FavStorageService(new Context(), { home, path: configPath, migrationSource: source });

    await expect(service.list({})).resolves.toEqual({ configPath, document });
    expect(await readFile(configPath, "utf8")).toBe(JSON.stringify(document));
    expect(await readFile(source, "utf8")).toBe(JSON.stringify(document));
  });

  it("derives platform VSCode Insiders paths and imports the default source", async () => {
    const suffix = ["Code - Insiders", "User", "globalStorage", "fredjeck.fav", "favorites.json"];
    expect(vscodeInsidersFavoritesPath("/Users/test", "darwin", {}))
      .toBe(posix.join("/Users/test", "Library", "Application Support", ...suffix));
    expect(vscodeInsidersFavoritesPath("C:\\Users\\test", "win32", { APPDATA: "D:\\Config" }))
      .toBe(win32.join("D:\\Config", ...suffix));
    expect(vscodeInsidersFavoritesPath("/home/test", "linux", { XDG_CONFIG_HOME: "/config" }))
      .toBe(posix.join("/config", ...suffix));

    const home = join(root, "home");
    const source = vscodeInsidersFavoritesPath(home);
    const document = [{ label: "Default import", resourcePath: "default.md" }];
    await mkdir(dirname(source), { recursive: true });
    await writeFile(source, JSON.stringify(document));
    const service = new FavStorageService(new Context(), { home });

    await expect(service.list({})).resolves.toMatchObject({ document });
  });

  it("queues automatic import before concurrent first list and add", async () => {
    const source = join(root, "insiders.json");
    const configPath = join(root, "favorites.json");
    const imported = { label: "Imported", resourcePath: "imported.md" };
    await writeFile(source, JSON.stringify([imported]));
    const service = new FavStorageService(new Context(), {
      home: root,
      path: configPath,
      migrationSource: source,
    });

    const [listed, added] = await Promise.all([
      service.list({}),
      service.add({ group: "Work", label: "Added", resourcePath: "added.md" }),
    ]);

    expect(listed.document).toEqual([imported]);
    expect(added.added).toBe(true);
    expect(added.document).toEqual([imported, { label: "Work", children: [added.item] }]);
    expect((await service.list({})).document).toEqual(added.document);
  });

  it.each(["invalid", "missing"])("keeps an existing target when the source is %s", async kind => {
    const source = join(root, "insiders.json");
    const configPath = join(root, "favorites.json");
    const original = '[{"label":"Keep","resourcePath":"keep.md"}]';
    if (kind === "invalid") await writeFile(source, "not json");
    await writeFile(configPath, original);
    const ctx = new Context();
    const warn = vi.spyOn(ctx.logger, "warn").mockImplementation(() => undefined);
    const service = new FavStorageService(ctx, { home: root, path: configPath, migrationSource: source });

    await expect(service.list({})).resolves.toMatchObject({ document: [{ label: "Keep", resourcePath: "keep.md" }] });
    expect(await readFile(configPath, "utf8")).toBe(original);
    expect(warn).not.toHaveBeenCalled();
  });

  it("treats a missing migration source as an empty start without creating a target", async () => {
    const configPath = join(root, "favorites.json");
    const ctx = new Context();
    const warn = vi.spyOn(ctx.logger, "warn").mockImplementation(() => undefined);
    const service = new FavStorageService(ctx, {
      home: root,
      path: configPath,
      migrationSource: join(root, "missing-insiders.json"),
    });

    await expect(service.list({})).resolves.toEqual({ configPath, document: [] });
    await expect(readFile(configPath, "utf8")).rejects.toMatchObject({ code: "ENOENT" });
    expect(warn).not.toHaveBeenCalled();
  });

  it("logs an invalid migration source with its cause and still lists the current target", async () => {
    const source = join(root, "insiders.json");
    const configPath = join(root, "favorites.json");
    await writeFile(source, "not json");
    const ctx = new Context();
    const warn = vi.spyOn(ctx.logger, "warn").mockImplementation(() => undefined);
    const service = new FavStorageService(ctx, { home: root, path: configPath, migrationSource: source });

    await expect(service.list({})).resolves.toEqual({ configPath, document: [] });
    expect(warn).toHaveBeenCalledTimes(1);
    const [message, error] = warn.mock.calls[0] ?? [];
    expect(String(message)).toContain("自动导入失败");
    expect(error).toBeInstanceOf(Error);
    expect((error as Error).cause).toBeInstanceOf(SyntaxError);
    await expect(readFile(configPath, "utf8")).rejects.toMatchObject({ code: "ENOENT" });
  });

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
    const service = new FavStorageService(new Context(), { home: root, path: configPath });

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
    const service = new FavStorageService(new Context(), { home: root, path: configPath });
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

  it("refuses to overwrite a dirty target on add", async () => {
    const configPath = join(root, "favorites.json");
    await writeFile(configPath, "not a favorites document");
    const service = new FavStorageService(new Context(), { home: root, path: configPath, migrationSource: false });

    await expect(service.add({ group: "Work", label: "A", resourcePath: "a.md" }))
      .rejects.toThrow(/^dsh-fav-explorer: 收藏配置 .* 格式无效/);
    expect(await readFile(configPath, "utf8")).toBe("not a favorites document");
  });

  it("reports a write failure and lets the next queued write succeed", async () => {
    const directory = join(root, "data");
    const configPath = join(directory, "favorites.json");
    await mkdir(directory);
    await writeFile(configPath, "[]");
    const service = new FavStorageService(new Context(), { home: root, path: configPath });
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
    const service = new FavStorageService(new Context(), { home: root, path: configPath });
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
