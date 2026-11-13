import { flattenFavorites } from "../shared.ts";
import {
  isTildeFavoritePath,
  normalizeFavoriteAbsolutePath,
  resolveFavoritePath,
} from "../paths.ts";
import type {
  FavoriteClientContext,
  FavoriteLoadRequest,
  FavoriteLoadResult,
  FavoritePanelRow,
} from "./contracts.ts";
import { createFavStorageWire, favoriteFailureMessage } from "./wire.ts";

export type { FavoriteClientContext } from "./contracts.ts";

function currentCwd(ctx: FavoriteClientContext, sessionId: string | null): string {
  if (sessionId === null) return "";
  return ctx.sessions.list.getSnapshot().byId[sessionId]?.cwd ?? "";
}

/** Load provider-ordered rows; command-panel owns query ranking and path keyboard semantics. */
export async function loadFavorites(
  ctx: FavoriteClientContext,
  request: FavoriteLoadRequest,
): Promise<FavoriteLoadResult> {
  try {
    const wire = createFavStorageWire(ctx);
    const { document } = await wire.list(request.signal);
    const cwd = currentCwd(ctx, request.sessionId);
    const rows = await Promise.all(flattenFavorites(document).map(async (favorite): Promise<FavoritePanelRow> => {
      const absolutePath = isTildeFavoritePath(favorite.resourcePath)
        ? normalizeFavoriteAbsolutePath(await wire.resolve({ resourcePath: favorite.resourcePath, cwd }, request.signal))
        : resolveFavoritePath({ resourcePath: favorite.resourcePath, cwd }, "");
      const groupPath = favorite.groups.join("/");
      return {
        key: `fav:${favorite.key}`,
        label: favorite.label,
        alias: [groupPath, favorite.resourcePath].filter(value => value !== "").join(" "),
        detail: absolutePath,
        group: groupPath === "" ? "未分组" : groupPath,
        origin: "filesystem",
        action: { kind: "insert-path", absolutePath },
      };
    }));
    return { rows, status: "ready" };
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") return { rows: [], status: "ready" };
    return { rows: [], status: "error", message: favoriteFailureMessage(error, "无法读取收藏") };
  }
}
