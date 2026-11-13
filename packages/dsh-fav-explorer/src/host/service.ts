/* Construction warms one import; its warning is observed while store operations still wait for that attempt. */
import type { Context } from "@deepseek-ai/cordis";
import { Remote, TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";
import { homedir } from "node:os";

import {
  FAV_STORAGE_SERVICE,
  type AddFavoriteRequest,
  type AddFavoriteResult,
  type FavoritesListResult,
  type ListFavoritesRequest,
  type ResolveFavoritePathRequest,
} from "../shared.ts";
import { resolveFavoritePath } from "../paths.ts";
import { FavoritesStore, type FavoritesStoreOptions } from "./store.ts";

export class FavStorageService extends TypertRemoteService {
  static inject: string[] = [];

  private readonly store: FavoritesStore;
  private readonly home: string;

  constructor(ctx: Context, options: FavoritesStoreOptions = {}) {
    super(ctx, FAV_STORAGE_SERVICE);
    this.store = new FavoritesStore(options);
    this.home = options.home ?? homedir();
    void this.store.prepare().catch((error: unknown) => {
      ctx.logger.warn("收藏自动导入失败：%s", error);
    });
  }

  @Remote
  async list(request: ListFavoritesRequest, signal?: AbortSignal): Promise<FavoritesListResult> {
    void request;
    return { configPath: this.store.configPath, document: await this.store.list(signal) };
  }

  @Remote
  async add(request: AddFavoriteRequest, signal?: AbortSignal): Promise<AddFavoriteResult> {
    const result = await this.store.add(request, signal);
    return { configPath: this.store.configPath, ...result };
  }

  @Remote
  async resolve(request: ResolveFavoritePathRequest, signal?: AbortSignal): Promise<string> {
    signal?.throwIfAborted();
    return resolveFavoritePath(request, this.home);
  }
}

export default FavStorageService;
