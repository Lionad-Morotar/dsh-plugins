import type { Context } from "@deepseek-ai/cordis";
import { Remote, TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";

import {
  FAV_STORAGE_SERVICE,
  type AddFavoriteRequest,
  type AddFavoriteResult,
  type FavoritesListResult,
  type ListFavoritesRequest,
} from "../shared.ts";
import { FavoritesStore, type FavoritesStoreOptions } from "./store.ts";

export class FavStorageService extends TypertRemoteService {
  static inject: string[] = [];

  private readonly store: FavoritesStore;

  constructor(ctx: Context, options: FavoritesStoreOptions = {}) {
    super(ctx, FAV_STORAGE_SERVICE);
    this.store = new FavoritesStore(options);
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
}

export default FavStorageService;
