/**
 * The host namespace the preview reads a refused link through.
 *
 * The service is the only place a Session id becomes a working directory, so
 * these cases drive that resolution and the Remote surface; the path work
 * itself belongs to `host/locate.ts` and is covered there.
 */
import { Context } from "@deepseek-ai/cordis";
import { remoteMethods } from "@deepseek-ai/dsh-typert-protocol";
import { describe, expect, it, vi } from "vitest";

import { PreviewMoreAddressService, inject } from "../src/index.ts";

/** A fake filesystem whose one file is reached through a link inside the workspace. */
function fakeFs() {
  return {
    resolve: vi.fn(async (path: string) =>
      path === "/workspace" || path === "/persisted"
        ? { targetKey: "tk-root", displayPath: path }
        : { targetKey: "tk-real", displayPath: "models/scene.glb" },
    ),
    stat: vi.fn(async () => ({ version: "v1", type: "file" as const, size: 16 })),
    lstat: vi.fn(async () => ({ type: "symlink" as const })),
    processPath: vi.fn((target: { readonly displayPath: string }) =>
      target.displayPath.startsWith("/") ? target.displayPath : `/workspace/${target.displayPath}`,
    ),
    contains: vi.fn(() => true),
  };
}

describe("PreviewMoreAddressService", () => {
  it("waits for the services the app host guarantees", () => {
    expect(inject).toEqual(["fs", "sessions", "sessionPersistence"]);
    expect(PreviewMoreAddressService.inject).toEqual(inject);
  });

  it("exposes exactly the locate endpoint", () => {
    const ctx = new Context();
    ctx.provide("fs", fakeFs());
    const service = new PreviewMoreAddressService(ctx);

    expect(remoteMethods(service).map(marker => marker.exportName ?? marker.method)).toEqual(["locate"]);
  });

  it("refuses to activate without the filesystem service", () => {
    expect(() => new PreviewMoreAddressService(new Context())).toThrow(/fs service is unavailable/u);
  });

  it("answers the real path under the live session's working directory", async () => {
    const ctx = new Context();
    const fs = fakeFs();
    ctx.provide("fs", fs);
    ctx.provide("sessions", { get: (id: string) => (id === "s1" ? { header: { cwd: "/workspace" } } : undefined) });
    const service = new PreviewMoreAddressService(ctx);

    await expect(service.locate({ sessionId: "s1", path: "scene.glb" })).resolves.toEqual({
      ok: true,
      located: { absolutePath: "/workspace/models/scene.glb", symlink: true, kind: "file" },
    });
    expect(fs.resolve).toHaveBeenCalledWith("scene.glb", { cwd: "/workspace", signal: undefined });
  });

  it("falls back to the persisted header of a closed session", async () => {
    const ctx = new Context();
    const fs = fakeFs();
    ctx.provide("fs", fs);
    ctx.provide("sessionPersistence", {
      stat: async (id: string) => (id === "s2" ? { header: { cwd: "/persisted" } } : undefined),
    });
    const service = new PreviewMoreAddressService(ctx);

    await expect(service.locate({ sessionId: "s2", path: "scene.glb" })).resolves.toMatchObject({ ok: true });
    expect(fs.resolve).toHaveBeenCalledWith("scene.glb", { cwd: "/persisted", signal: undefined });
  });

  it("answers no-workspace instead of guessing a working directory", async () => {
    const ctx = new Context();
    const fs = fakeFs();
    ctx.provide("fs", fs);
    const service = new PreviewMoreAddressService(ctx);

    await expect(service.locate({ sessionId: "ghost", path: "scene.glb" })).resolves.toMatchObject({
      ok: false,
      error: { code: "no-workspace" },
    });
    expect(fs.resolve).not.toHaveBeenCalled();
  });
});
