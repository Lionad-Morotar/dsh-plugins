import { describe, expect, it } from "vitest";

import type { ResolveFavoritePathRequest } from "../src/shared.ts";
import { loadFavorites, type FavoriteClientContext } from "../src/client/load.ts";

function request(sessionId: string | null = "session-a") {
  return { query: "", sessionId, signal: new AbortController().signal };
}

describe("favorite panel loading", () => {
  it("flattens nested VSCode favorites into searchable absolute-path rows", async () => {
    const resolveRequests: ResolveFavoritePathRequest[] = [];
    const ctx: FavoriteClientContext = {
      remote: {
        favStorage: {
          list: async () => ({
            ok: true as const,
            value: {
              configPath: "/home/tester/.data/favorites.json",
              document: [
                {
                  label: "Work",
                  children: [
                    {
                      label: "Docs",
                      children: [{ label: "Spec", resourcePath: "docs/../spec.md" }],
                    },
                    { label: "Home note", resourcePath: "~/notes/../todo.md" },
                  ],
                },
                { label: "Root", resourcePath: "/var/./root.md" },
              ],
            },
          }),
          resolve: async (input: ResolveFavoritePathRequest) => {
            resolveRequests.push(input);
            return { ok: true as const, value: "/home/tester/todo.md" };
          },
        },
      },
      sessions: {
        list: {
          getSnapshot: () => ({ byId: { "session-a": { cwd: "/workspace/project" } } }),
        },
      },
    };

    const result = await loadFavorites(ctx, request());

    expect(result.status).toBe("ready");
    expect(result.rows.map(row => row.label)).toEqual(["Spec", "Home note", "Root"]);
    expect(result.rows[0]).toMatchObject({
      key: "fav:0/0/0",
      group: "Work/Docs",
      detail: "/workspace/project/spec.md",
      origin: "filesystem",
      action: { kind: "insert-path", absolutePath: "/workspace/project/spec.md" },
    });
    expect(result.rows[0]?.alias).toContain("Work/Docs");
    expect(result.rows[0]?.alias).toContain("docs/../spec.md");
    expect(result.rows[1]).toMatchObject({
      group: "Work",
      action: { kind: "insert-path", absolutePath: "/home/tester/todo.md" },
    });
    expect(result.rows[2]?.group).toBe("未分组");
    expect(resolveRequests).toEqual([{ resourcePath: "~/notes/../todo.md", cwd: "/workspace/project" }]);
  });

  it("keeps a relative favorite searchable but disabled when its session cwd is missing", async () => {
    const ctx: FavoriteClientContext = {
      remote: {
        favStorage: {
          list: async () => ({
            configPath: "/home/tester/.data/favorites.json",
            document: [
              { label: "Missing", resourcePath: "docs/missing.md" },
              { label: "Absolute", resourcePath: "/not-required-to-exist.md" },
            ],
          }),
        },
      },
      sessions: { list: { getSnapshot: () => ({ byId: {} }) } },
    };

    const result = await loadFavorites(ctx, request("missing-session"));

    expect(result.status).toBe("ready");
    expect(result.rows).toHaveLength(2);
    expect(result.rows[0]).toMatchObject({
      label: "Missing",
      detail: "docs/missing.md",
      hint: "路径不可用",
      group: "未分组",
      origin: "filesystem",
      action: { kind: "insert-path", absolutePath: "docs/missing.md", disabled: true },
    });
    expect(result.rows[0]?.alias).toContain("docs/missing.md");
    expect(result.rows[1]?.action).toEqual({ kind: "insert-path", absolutePath: "/not-required-to-exist.md" });
  });

  it("isolates a failed tilde resolution instead of rejecting the whole list", async () => {
    const ctx: FavoriteClientContext = {
      remote: {
        favStorage: {
          list: async () => ({
            configPath: "/home/tester/.data/favorites.json",
            document: [
              { label: "Work", children: [{ label: "Broken", resourcePath: "~/broken.md" }] },
              { label: "Healthy", resourcePath: "/healthy.md" },
            ],
          }),
          resolve: async () => { throw new Error("host home unavailable"); },
        },
      },
      sessions: { list: { getSnapshot: () => ({ byId: {} }) } },
    };

    const result = await loadFavorites(ctx, request(null));

    expect(result.status).toBe("ready");
    expect(result.rows.map(row => row.label)).toEqual(["Broken", "Healthy"]);
    expect(result.rows[0]).toMatchObject({
      detail: "~/broken.md",
      group: "Work",
      hint: "路径不可用",
      action: { absolutePath: "~/broken.md", disabled: true },
    });
    expect(result.rows[1]?.action).toEqual({ kind: "insert-path", absolutePath: "/healthy.md" });
  });

  it.each([
    {
      name: "transport",
      response: { ok: false, error: { code: "gateway/unavailable", message: "收藏宿主不可用" } },
      message: "收藏宿主不可用",
    },
    {
      name: "business",
      response: { ok: true, value: { ok: false, error: { code: "invalid", message: "收藏配置格式无效" } } },
      message: "收藏配置格式无效",
    },
  ])("returns a visible $name error instead of blank success", async ({ response, message }) => {
    const ctx: FavoriteClientContext = {
      remote: { favStorage: { list: async () => response } },
      sessions: { list: { getSnapshot: () => ({ byId: {} }) } },
    };

    const result = await loadFavorites(ctx, request(null));

    expect(result.status).toBe("error");
    expect(result.rows).toEqual([]);
    expect(result.message).toBe(`dsh-fav-explorer: ${message}`);
  });

  it("reports a rejected list call rather than swallowing it", async () => {
    const ctx: FavoriteClientContext = {
      remote: { favStorage: { list: async () => { throw new Error("收藏读取被拒绝"); } } },
      sessions: { list: { getSnapshot: () => ({ byId: {} }) } },
    };

    const result = await loadFavorites(ctx, request(null));

    expect(result.status).toBe("error");
    expect(result.message).toBe("dsh-fav-explorer: 收藏读取被拒绝");
  });

  it("uses the raw API gateway when the typed Remote namespace is not mounted", async () => {
    const calls: { scope: string; endpoint: string; payload: unknown; signal?: AbortSignal }[] = [];
    const ctx: FavoriteClientContext = {
      sessions: { list: { getSnapshot: () => ({ byId: {} }) } },
      get: name => name === "connection" ? {
        rpc: {
          call: async (scope: string, endpoint: string, payload: unknown, signal?: AbortSignal) => {
            calls.push({ scope, endpoint, payload, signal });
            if (endpoint === "favStorage/list") {
              return {
                ok: true,
                value: {
                  configPath: "/home/tester/.data/favorites.json",
                  document: [{ label: "Home", resourcePath: "~/note.md" }],
                },
              };
            }
            if (endpoint === "favStorage/resolve") return { ok: true, value: "/home/tester/note.md" };
            throw new Error("unexpected endpoint");
          },
        },
      } : undefined,
    };
    const input = request(null);

    const result = await loadFavorites(ctx, input);

    expect(result).toMatchObject({
      status: "ready",
      rows: [{ action: { kind: "insert-path", absolutePath: "/home/tester/note.md" } }],
    });
    expect(calls).toEqual([
      { scope: "/api", endpoint: "favStorage/list", payload: { args: { request: {} } }, signal: input.signal },
      {
        scope: "/api",
        endpoint: "favStorage/resolve",
        payload: { args: { request: { resourcePath: "~/note.md", cwd: "" } } },
        signal: input.signal,
      },
    ]);
  });
});
