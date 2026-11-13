import { describe, expect, it, vi } from "vitest";

import type { AddFavoriteRequest } from "../src/shared.ts";
import { createFavStorageWire } from "../src/client/wire.ts";
import type { FavoriteWireContext } from "../src/client/contracts.ts";

const request: AddFavoriteRequest = {
  group: "工作/文档",
  label: "设计规范",
  resourcePath: "docs/../spec.md",
};

describe("favorites storage wire", () => {
  it("unwraps list responses and sends a raw resolve request with its signal", async () => {
    const controller = new AbortController();
    const list = vi.fn(async () => ({
      ok: true,
      value: { ok: true, value: { configPath: "/home/tester/favorites.json", document: [] } },
    }));
    const resolve = vi.fn(async () => ({ ok: true, value: "/home/tester/note.md" }));
    const ctx: FavoriteWireContext = { remote: { favStorage: { list, resolve } } };
    const wire = createFavStorageWire(ctx);

    await expect(wire.list(controller.signal)).resolves.toEqual({ configPath: "/home/tester/favorites.json", document: [] });
    await expect(wire.resolve({ resourcePath: "~/note.md", cwd: "" }, controller.signal))
      .resolves.toBe("/home/tester/note.md");
    expect(list).toHaveBeenCalledWith({}, controller.signal);
    expect(resolve).toHaveBeenCalledWith({ resourcePath: "~/note.md", cwd: "" }, controller.signal);
  });

  it("uses raw list and resolve envelopes and preserves the original error prefix once", async () => {
    const controller = new AbortController();
    const call = vi.fn(async (_scope: string, endpoint: string) => {
      if (endpoint === "favStorage/list") {
        return { ok: true, value: { configPath: "/home/tester/favorites.json", document: [] } };
      }
      return { ok: false, error: { message: "dsh-fav-explorer: home unavailable" } };
    });
    const ctx: FavoriteWireContext = {
      get: name => name === "connection" ? { rpc: { call } } : undefined,
    };
    const wire = createFavStorageWire(ctx);

    await expect(wire.list()).resolves.toMatchObject({ document: [] });
    await expect(wire.resolve({ resourcePath: "~", cwd: "" }, controller.signal))
      .rejects.toThrow(/^dsh-fav-explorer: home unavailable$/);
    expect(call).toHaveBeenNthCalledWith(1, "/api", "favStorage/list", { args: { request: {} } }, undefined);
    expect(call).toHaveBeenNthCalledWith(
      2,
      "/api",
      "favStorage/resolve",
      { args: { request: { resourcePath: "~", cwd: "" } } },
      controller.signal,
    );
  });

  it.each([
    { method: "list", response: { ok: true, value: { configPath: 42, document: [] } }, message: "收藏列表响应格式无效" },
    { method: "resolve", response: { ok: true, value: { path: "/wrong-shape" } }, message: "收藏路径解析响应格式无效" },
  ])("rejects a malformed $method response with a package-prefixed error", async ({ method, response, message }) => {
    const face = method === "list" ? { list: async () => response } : { resolve: async () => response };
    const ctx: FavoriteWireContext = { remote: { favStorage: face } };
    const wire = createFavStorageWire(ctx);
    const pending = method === "list" ? wire.list() : wire.resolve({ resourcePath: "~", cwd: "" });

    await expect(pending).rejects.toThrow(`dsh-fav-explorer: ${message}`);
    await expect(pending).rejects.not.toThrow("dsh-fav-explorer: dsh-fav-explorer:");
  });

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
      message: "dsh-fav-explorer: 收藏宿主不可用",
    },
    {
      name: "business",
      response: { ok: true, value: { ok: false, error: { code: "read-only", message: "收藏配置无法写入" } } },
      message: "dsh-fav-explorer: 收藏配置无法写入",
    },
  ])("surfaces a $name error from add", async ({ response, message }) => {
    const ctx: FavoriteWireContext = { remote: { favStorage: { add: async () => response } } };

    await expect(createFavStorageWire(ctx).add(request)).rejects.toThrow(message);
  });
});
