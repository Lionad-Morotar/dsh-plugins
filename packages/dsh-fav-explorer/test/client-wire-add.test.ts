import { describe, expect, it, vi } from "vitest";

import type { AddFavoriteRequest } from "../src/shared.ts";
import { createFavStorageWire } from "../src/client/wire.ts";
import type { FavoriteWireContext } from "../src/client/contracts.ts";

const request: AddFavoriteRequest = {
  group: "工作/文档",
  label: "设计规范",
  resourcePath: "docs/../spec.md",
};

describe("favorites add wire", () => {
  it("adds through the typed Remote and returns the stored item", async () => {
    const controller = new AbortController();
    const add = vi.fn(async () => ({
      ok: true,
      value: {
        configPath: "/home/tester/.data/dsh-fav-explorer/favorites.json",
        document: [{ label: "工作", children: [{ label: "文档", children: [request] }] }],
        item: { label: request.label, resourcePath: request.resourcePath },
        added: true,
      },
    }));
    const ctx: FavoriteWireContext = { remote: { favStorage: { add } } };

    const result = await createFavStorageWire(ctx).add(request, controller.signal);

    expect(add).toHaveBeenCalledWith(request, controller.signal);
    expect(result).toMatchObject({
      added: true,
      item: { label: "设计规范", resourcePath: "docs/../spec.md" },
    });
    expect(result.configPath).toBe("/home/tester/.data/dsh-fav-explorer/favorites.json");
  });

  it("uses the raw add endpoint with the gateway envelope when Remote is absent", async () => {
    const controller = new AbortController();
    const call = vi.fn(async () => ({
      ok: true,
      value: {
        configPath: "/home/tester/.data/dsh-fav-explorer/favorites.json",
        document: [],
        item: { label: "设计规范", resourcePath: "docs/../spec.md" },
        added: false,
      },
    }));
    const ctx: FavoriteWireContext = {
      get: name => name === "connection" ? { rpc: { call } } : undefined,
    };

    const result = await createFavStorageWire(ctx).add(request, controller.signal);

    expect(call).toHaveBeenCalledWith(
      "/api",
      "favStorage/add",
      { args: { request } },
      controller.signal,
    );
    expect(result.added).toBe(false);
  });

  it.each([
    {
      name: "transport",
      response: { ok: false, error: { code: "gateway/unavailable", message: "收藏宿主不可用" } },
      message: "收藏宿主不可用",
    },
    {
      name: "business",
      response: { ok: true, value: { ok: false, error: { code: "read-only", message: "收藏配置无法写入" } } },
      message: "收藏配置无法写入",
    },
  ])("surfaces a $name error from add", async ({ response, message }) => {
    const ctx: FavoriteWireContext = { remote: { favStorage: { add: async () => response } } };

    await expect(createFavStorageWire(ctx).add(request)).rejects.toThrow(message);
  });
});
