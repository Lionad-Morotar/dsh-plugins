import { link, lstat, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { basename, dirname, join } from "node:path";

import { parseFavoritesDocument } from "../shared.ts";

export interface MigrateFavoritesOptions {
  source: string;
  target: string;
}

export interface MigrateFavoritesResult {
  status: "migrated" | "exists";
  source: string;
  target: string;
}

function errorCode(error: unknown): unknown {
  return typeof error === "object" && error !== null && "code" in error ? error.code : undefined;
}

async function exists(path: string): Promise<boolean> {
  try {
    await lstat(path);
    return true;
  } catch (error) {
    if (errorCode(error) === "ENOENT") return false;
    throw error;
  }
}

/** Validate first, then atomically claim a previously absent destination. */
export async function migrateFavorites(
  options: MigrateFavoritesOptions,
  signal?: AbortSignal,
): Promise<MigrateFavoritesResult> {
  const { source, target } = options;
  signal?.throwIfAborted();
  if (await exists(target)) return { status: "exists", source, target };

  let body: string;
  try {
    body = await readFile(source, "utf8");
  } catch (error) {
    throw new Error(`无法读取迁移源 ${source}`, { cause: error });
  }
  try {
    const value: unknown = JSON.parse(body);
    parseFavoritesDocument(value);
  } catch (error) {
    throw new Error(`迁移源 ${source} 格式无效: ${error instanceof Error ? error.message : String(error)}`, { cause: error });
  }

  signal?.throwIfAborted();
  const directory = dirname(target);
  const temporary = join(directory, `.${basename(target)}.tmp-${String(process.pid)}-${randomUUID()}`);
  try {
    await mkdir(directory, { recursive: true });
    await writeFile(temporary, body, { encoding: "utf8", mode: 0o600, flag: "wx" });
    signal?.throwIfAborted();
    try {
      // A hard-link claim cannot overwrite a destination created after the
      // initial exists check; rename would silently replace that newer file.
      await link(temporary, target);
    } catch (error) {
      if (errorCode(error) === "EEXIST") return { status: "exists", source, target };
      throw error;
    }
    return { status: "migrated", source, target };
  } catch (error) {
    throw new Error(`无法写入迁移目标 ${target}`, { cause: error });
  } finally {
    await rm(temporary, { force: true }).catch(() => undefined);
  }
}

export default migrateFavorites;
