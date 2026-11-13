/* Remote and raw RPC failures cross the same package-prefixed error boundary. */
import {
  isFavoritesGroup,
  parseFavoritesDocument,
  type AddFavoriteRequest,
  type AddFavoriteResult,
  type FavoritesListResult,
  type ResolveFavoritePathRequest,
} from "../shared.ts";
import type { FavoriteWireContext } from "./contracts.ts";

export interface FavStorageWire {
  list(signal?: AbortSignal): Promise<FavoritesListResult>;
  add(request: AddFavoriteRequest, signal?: AbortSignal): Promise<AddFavoriteResult>;
  resolve(request: ResolveFavoritePathRequest, signal?: AbortSignal): Promise<string>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function favoriteFailureMessage(error: unknown, fallback = "收藏服务请求失败"): string {
  const prefix = "dsh-fav-explorer: ";
  if (error instanceof Error && error.message !== "") {
    return error.message.startsWith(prefix) ? error.message : `${prefix}${error.message}`;
  }
  if (typeof error === "string" && error !== "") return error.startsWith(prefix) ? error : `${prefix}${error}`;
  if (isRecord(error)) {
    if (typeof error.message === "string" && error.message !== "") {
      return error.message.startsWith(prefix) ? error.message : `${prefix}${error.message}`;
    }
    if (typeof error.code === "string" && error.code !== "") return `${prefix}${error.code}`;
  }
  return `${prefix}${fallback}`;
}

function unwrapRemote(value: unknown): unknown {
  if (!isRecord(value)) return value;
  if (value.ok === false) {
    const error = isRecord(value.error) ? value.error : undefined;
    throw new Error(favoriteFailureMessage(error, "收藏服务返回失败"));
  }
  if (value.ok === true && "value" in value) return unwrapRemote(value.value);
  return value;
}

function directFace(ctx: FavoriteWireContext) {
  try {
    return ctx.remote?.favStorage;
  } catch {
    return undefined;
  }
}

interface GatewayRpc {
  call(scope: string, endpoint: string, payload: unknown, signal?: AbortSignal): Promise<unknown>;
}

function rawRpc(ctx: FavoriteWireContext): GatewayRpc | undefined {
  try {
    const connection = ctx.get?.("connection") as { readonly rpc?: GatewayRpc } | undefined;
    return typeof connection?.rpc?.call === "function" ? connection.rpc : undefined;
  } catch {
    return undefined;
  }
}

async function callRaw(
  ctx: FavoriteWireContext,
  endpoint: "list" | "add" | "resolve",
  request: unknown,
  signal?: AbortSignal,
): Promise<unknown> {
  const rpc = rawRpc(ctx);
  if (rpc === undefined) throw new Error("收藏存储服务不可用");
  return await rpc.call("/api", `favStorage/${endpoint}`, { args: { request } }, signal);
}

function asWireError(error: unknown): Error {
  if (error instanceof Error && error.name === "AbortError") return error;
  return new Error(favoriteFailureMessage(error), { cause: error });
}

/** Read the typed Remote first; the raw gateway fallback lives beside it for ungenerated mounts. */
export function createFavStorageWire(ctx: FavoriteWireContext): FavStorageWire {
  return {
    async list(signal) {
      try {
        const face = directFace(ctx);
        const response = face?.list !== undefined
          ? await face.list({}, signal)
          : await callRaw(ctx, "list", {}, signal);
        const value = unwrapRemote(response);
        if (!isRecord(value) || typeof value.configPath !== "string") {
          throw new Error("收藏列表响应格式无效");
        }
        return { configPath: value.configPath, document: parseFavoritesDocument(value.document) };
      } catch (error) {
        throw asWireError(error);
      }
    },
    async add(request, signal) {
      try {
        const face = directFace(ctx);
        const response = face?.add !== undefined
          ? await face.add(request, signal)
          : await callRaw(ctx, "add", request, signal);
        const value = unwrapRemote(response);
        if (!isRecord(value) || typeof value.configPath !== "string" || typeof value.added !== "boolean") {
          throw new Error("添加收藏响应格式无效");
        }
        const [item] = parseFavoritesDocument([value.item]);
        if (item === undefined || isFavoritesGroup(item)) throw new Error("添加收藏响应格式无效");
        return {
          configPath: value.configPath,
          document: parseFavoritesDocument(value.document),
          item,
          added: value.added,
        };
      } catch (error) {
        throw asWireError(error);
      }
    },
    async resolve(request, signal) {
      try {
        const face = directFace(ctx);
        const response = face?.resolve !== undefined
          ? await face.resolve(request, signal)
          : await callRaw(ctx, "resolve", request, signal);
        const value = unwrapRemote(response);
        if (typeof value !== "string" || value === "") throw new Error("收藏路径解析响应格式无效");
        return value;
      } catch (error) {
        throw asWireError(error);
      }
    },
  };
}

export async function listFavorites(ctx: FavoriteWireContext, signal?: AbortSignal): Promise<FavoritesListResult> {
  return await createFavStorageWire(ctx).list(signal);
}
