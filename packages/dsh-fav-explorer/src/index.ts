/* The host entry exposes one storage service; browser React is loaded only by the client bundle. */
import type { Context } from "@deepseek-ai/cordis";

import { FavStorageService } from "./host/service.ts";
import type { FavoritesStoreOptions } from "./host/store.ts";

export * from "./shared.ts";
export { FavStorageService } from "./host/service.ts";
export { FavoritesStore, favoritesConfigPath } from "./host/store.ts";
export type { FavoritesStoreOptions } from "./host/store.ts";
export { migrateFavorites } from "./host/migrate.ts";
export type { MigrateFavoritesOptions, MigrateFavoritesResult } from "./host/migrate.ts";

export const name = "dsh-fav-explorer";
export const inject: string[] = [];

export function apply(ctx: Context, options: FavoritesStoreOptions = {}): void {
  new FavStorageService(ctx, options);
}

apply.inject = inject;

export default apply;
