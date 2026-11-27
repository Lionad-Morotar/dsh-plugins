import { describe, expect, it, vi } from "vitest";
import { Context } from "@deepseek-ai/cordis";
import { remoteMethods } from "@deepseek-ai/dsh-typert-protocol";

import GitExplorerService, { __test, DEFAULT_CONFIG, normalizeConfig } from "../src/index.ts";
import type { GitRunRequest } from "../src/host/types.ts";

/** A live session header as the host `sessions` service carries it. */
function sessionWith(cwd: string): { header?: { cwd?: string } } {
  return { header: { cwd } };
}

describe("GitExplorerService", () => {
  it("declares only services the app host guarantees", () => {
    // `typert` and `workingDirectory` do not exist as host services; listing
    // them kept the whole plugin inactive forever, silently.
    expect(GitExplorerService.inject).toEqual(["subprocess", "sessions", "sessionPersistence"]);
  });

  it("marks every data endpoint as Remote in source order", () => {
    const ctx = new Context();
    ctx.provide("subprocess", { spawn: () => { throw new Error("unused in this test"); } });
    const service = new GitExplorerService(ctx, {});
    const markers = remoteMethods(service);
    expect(markers.map(marker => marker.exportName ?? marker.method)).toEqual([
      "snapshot",
      "query",
      "commit",
      "show",
      "run",
      "branches",
      "switchBranch",
      "refs",
      "compare",
      "compareDiff",
    ]);
  });

  it("answers the branches endpoint with an empty list outside a repository", async () => {
    const ctx = new Context();
    ctx.provide("subprocess", {
      spawn: () => ({
        done: Promise.resolve({ exitCode: 128, signal: null }),
        collected: {
          stdout: { readFrom: () => ({ text: "", lossy: false }) },
          stderr: { readFrom: () => ({ text: "fatal: not a git repository", lossy: false }) },
        },
      }),
    });
    ctx.provide("sessions", { get: () => sessionWith("/missing/repo") });
    const service = new GitExplorerService(ctx, {});
    await expect(service.branches({ sessionId: "s1" })).resolves.toEqual({
      ok: true,
      list: {
        root: "/missing/repo",
        isRepository: false,
        detached: false,
        headHash: null,
        branches: [],
        worktree: { dirty: false, additions: 0, deletions: 0, trackedFiles: 0, untrackedFiles: 0 },
      },
    });
  });

  it("normalizes hostile config values into the allowed ranges", () => {
    expect(normalizeConfig(undefined)).toEqual(DEFAULT_CONFIG);
    expect(normalizeConfig({ timeoutMs: 1, maxBytes: -5, maxCommits: 999_999 })).toEqual({
      timeoutMs: 1_000,
      maxBytes: 64 * 1024,
      maxCommits: 5_000,
    });
  });

  it("keeps business failures in the result union the client unwraps", async () => {
    const ctx = new Context();
    ctx.provide("subprocess", { spawn: () => { throw new Error("unused in this test"); } });
    const service = new GitExplorerService(ctx, {});
    await expect(service.commit({ sessionId: "s1", hash: "--all" })).resolves.toEqual({
      ok: false,
      error: { code: "invalid-request", message: "hash must be a hexadecimal object id" },
    });
    await expect(service.show({ sessionId: "s1", hash: "zzz", path: "a.ts" })).resolves.toMatchObject({
      ok: false,
      error: { code: "invalid-request" },
    });
  });

  it("rejects a malformed action before it spawns anything", async () => {
    const ctx = new Context();
    const spawned = vi.fn();
    ctx.provide("subprocess", { spawn: spawned });
    const service = new GitExplorerService(ctx, {});
    for (const hash of ["HEAD~1", "--all", "abc123"]) {
      await expect(
        service.run({ sessionId: "s1", operation: "add-tag", hash, name: "v1", kind: "lightweight" }),
      ).resolves.toEqual({
        ok: false,
        error: { code: "invalid-request", message: "hash must be a full hexadecimal commit id" },
        repository: "unchanged",
      });
    }
    await expect(
      service.run({ sessionId: "", operation: "checkout", hash: "a".repeat(40) }),
    ).resolves.toMatchObject({ ok: false, error: { code: "invalid-request" }, repository: "unchanged" });
    expect(spawned).not.toHaveBeenCalled();
  });

  it("rejects an operation name outside the closed union", async () => {
    const ctx = new Context();
    const spawned = vi.fn();
    ctx.provide("subprocess", { spawn: spawned });
    const service = new GitExplorerService(ctx, {});
    // Every declared operation is implemented now, so the only refusal left at
    // this boundary is a name the union never declared.
    const request = {
      sessionId: "s1",
      operation: "explode",
      hash: "b".repeat(40),
    } as unknown as GitRunRequest;
    await expect(service.run(request)).resolves.toEqual({
      ok: false,
      error: { code: "invalid-request", message: "unknown operation" },
      repository: "unchanged",
    });
    expect(spawned).not.toHaveBeenCalled();
  });

  it("resolves the working directory from the live session header", async () => {
    const ctx = new Context();
    const cwds: string[] = [];
    ctx.provide("subprocess", {
      spawn: (spec: { cwd: string }) => {
        cwds.push(spec.cwd);
        return { done: Promise.resolve({ exitCode: 0, stdout: "", stderr: "" }) };
      },
    });
    ctx.provide("sessions", { get: (id: string) => (id === "s1" ? sessionWith("/repo/live") : undefined) });
    ctx.provide("sessionPersistence", {
      stat: async (id: string) => (id === "s2" ? sessionWith("/repo/persisted") : undefined),
    });
    const service = new GitExplorerService(ctx, {});
    await service.snapshot({ sessionId: "s1" });
    expect(cwds[0]).toBe("/repo/live");
    await service.snapshot({ sessionId: "s2" });
    expect(cwds[1]).toBe("/repo/persisted");
    await service.snapshot({ sessionId: "ghost" });
    expect(cwds[2]).toBe(process.cwd());
  });

  it("prefers an explicit absolute directory over the session header", async () => {
    const ctx = new Context();
    const cwds: string[] = [];
    ctx.provide("subprocess", {
      spawn: (spec: { cwd: string }) => {
        cwds.push(spec.cwd);
        return { done: Promise.resolve({ exitCode: 0, stdout: "", stderr: "" }) };
      },
    });
    ctx.provide("sessions", { get: () => sessionWith("/repo/live") });
    const service = new GitExplorerService(ctx, {});
    await service.snapshot({ sessionId: "s1", cwd: "/other/repo" });
    expect(cwds[0]).toBe("/other/repo");
  });
});
