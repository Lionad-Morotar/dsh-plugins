/* Invalid documents fail reads and adds without overwriting bytes; import, list and add share one queue, and import only claims a missing target. */
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { homedir } from "node:os";
import { basename, dirname, join } from "node:path";

import {
  appendFavorite,
  parseFavoritesDocument,
  type AddFavoriteInput,
  type AppendFavoriteResult,
  type FavoritesDocument,
} from "../shared.ts";
import { migrateFavorites, vscodeInsidersFavoritesPath } from "./migrate.ts";

export interface FavoritesStoreOptions {
  home?: string;
  path?: string;
  /** Undefined selects the platform VSCode Insiders source; false disables import. */
  migrationSource?: string | false;
}

export function favoritesConfigPath(options: FavoritesStoreOptions = {}): string {
  if (options.path !== undefined) return options.path;
  return join(options.home ?? homedir(), ".data", "dsh-fav-explorer", "favorites.json");
}

function errorCode(error: unknown): unknown {
  return typeof error === "object" && error !== null && "code" in error ? error.code : undefined;
}

export class FavoritesStore {
  readonly configPath: string;
  private queue: Promise<void> = Promise.resolve();
  private readonly ready: Promise<void>;

  constructor(options: FavoritesStoreOptions = {}) {
    this.configPath = favoritesConfigPath(options);
    const migrationSource = options.migrationSource
      ?? vscodeInsidersFavoritesPath(options.home ?? homedir());
    this.ready = this.enqueue(async () => {
      if (migrationSource === false) return;
      await migrateFavorites({ source: migrationSource, target: this.configPath });
    });
    // Direct store users can await list/add without preparing; service still observes this rejection for logging.
    void this.ready.catch(() => undefined);
  }

  prepare(): Promise<void> {
    return this.ready;
  }

  async list(signal?: AbortSignal): Promise<FavoritesDocument> {
    return await this.enqueue(async () => await this.read(signal));
  }

  async add(input: AddFavoriteInput, signal?: AbortSignal): Promise<AppendFavoriteResult> {
    return await this.enqueue(async () => {
      signal?.throwIfAborted();
      const result = appendFavorite(await this.read(signal), input);
      if (!result.added) return result;
      signal?.throwIfAborted();
      await this.write(result.document);
      return result;
    });
  }

  private enqueue<Result>(operation: () => Promise<Result>): Promise<Result> {
    const result = this.queue.then(operation);
    this.queue = result.then(() => undefined, () => undefined);
    return result;
  }

  private async read(signal?: AbortSignal): Promise<FavoritesDocument> {
    signal?.throwIfAborted();
    let source: string;
    try {
      source = await readFile(this.configPath, "utf8");
    } catch (error) {
      if (errorCode(error) === "ENOENT") return [];
      throw new Error(`dsh-fav-explorer: 无法读取收藏配置 ${this.configPath}`, { cause: error });
    }
    try {
      const value: unknown = JSON.parse(source);
      return parseFavoritesDocument(value);
    } catch (error) {
      throw new Error(`dsh-fav-explorer: 收藏配置 ${this.configPath} 格式无效: ${error instanceof Error ? error.message : String(error)}`, {
        cause: error,
      });
    }
  }

  private async write(document: FavoritesDocument): Promise<void> {
    const directory = dirname(this.configPath);
    const temporary = join(directory, `.${basename(this.configPath)}.tmp-${String(process.pid)}-${randomUUID()}`);
    try {
      await mkdir(directory, { recursive: true });
      await writeFile(temporary, `${JSON.stringify(document, null, 2)}\n`, {
        encoding: "utf8",
        mode: 0o600,
        flag: "wx",
      });
      await rename(temporary, this.configPath);
    } catch (error) {
      throw new Error(`dsh-fav-explorer: 无法写入收藏配置 ${this.configPath}`, { cause: error });
    } finally {
      await rm(temporary, { force: true }).catch(() => undefined);
    }
  }
}
