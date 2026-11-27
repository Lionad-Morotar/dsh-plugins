import { describe, expect, it, vi } from "vitest";

import {
  createRpcRemoteFace,
  GIT_RPC_METHODS,
  probeRunEndpoint,
  RUN_PROBE_HASH,
  unwrapTransport,
  type GitRemoteFace,
  type RemoteResult,
} from "../src/client/wire.ts";
import type { GitRunResult } from "../src/host/types.ts";

describe("GIT_RPC_METHODS", () => {
  it("mirrors the host endpoints the client consumes, branch pair, show and run included", () => {
    expect(GIT_RPC_METHODS).toEqual([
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
});

describe("unwrapTransport", () => {
  it("unwraps the transport envelope when the business result is nested", () => {
    const business = { ok: true as const, snapshot: { root: "/repo" } };
    expect(unwrapTransport<typeof business>({ ok: true, value: business })).toEqual({ ok: true, result: business });
  });

  it("accepts a flattened success where the envelope already is the business result", () => {
    const business = { ok: true as const, snapshot: { root: "/repo" } };
    expect(unwrapTransport<typeof business>(business)).toEqual({ ok: true, result: business });
  });

  it("folds a flattened business failure to its message", () => {
    expect(unwrapTransport({ ok: false, error: { code: "git-failed", message: "boom" } })).toEqual({ ok: false, message: "boom" });
  });

  it("folds a transport failure into a message", () => {
    expect(unwrapTransport({ ok: false, error: { code: "gateway/internal", message: "offline" } })).toEqual({
      ok: false,
      message: "offline",
    });
    expect(unwrapTransport({ ok: false, error: { code: "gateway/cancelled" } })).toEqual({ ok: false, message: "gateway/cancelled" });
    expect(unwrapTransport(undefined)).toEqual({ ok: false, message: "malformed remote response" });
  });
});

describe("rpc face", () => {
  it("covers show alongside the data endpoints", async () => {
    expect(GIT_RPC_METHODS).toEqual([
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
    const calls: Array<[string, unknown]> = [];
    const face = createRpcRemoteFace((endpoint, payload) => {
      calls.push([endpoint, payload]);
      return Promise.resolve({ ok: true, value: { ok: true, page: {} } });
    });
    await face.show({ sessionId: "s1", hash: "abcd1234", path: "src/a.ts", offset: 1, limit: 40 });
    expect(calls).toEqual([
      ["show", { args: { request: { sessionId: "s1", hash: "abcd1234", path: "src/a.ts", offset: 1, limit: 40 } } }],
    ]);
  });

  it("reaches the run endpoint through the same channel", async () => {
    const calls: Array<[string, unknown]> = [];
    const face = createRpcRemoteFace((endpoint, payload) => {
      calls.push([endpoint, payload]);
      return Promise.resolve({ ok: true, value: { ok: false, error: { code: "not-implemented", message: "later" }, repository: "unchanged" } });
    });
    if (typeof face.run !== "function") throw new Error("run missing from the rpc face");
    await face.run({ sessionId: "s1", operation: "checkout", hash: "a".repeat(40) });
    expect(calls).toEqual([
      ["run", { args: { request: { sessionId: "s1", operation: "checkout", hash: "a".repeat(40) } } }],
    ]);
  });
});

describe("probeRunEndpoint", () => {
  const faceWith = (run: GitRemoteFace["run"]): GitRemoteFace => ({
    snapshot: vi.fn(),
    query: vi.fn(),
    commit: vi.fn(),
    branches: vi.fn(),
    switchBranch: vi.fn(),
    show: vi.fn(),
    ...(run === undefined ? {} : { run }),
  }) as unknown as GitRemoteFace;

  it("treats a business refusal as proof that the route exists", async () => {
    const run = vi.fn(
      async (): Promise<RemoteResult<GitRunResult>> => ({
        ok: true,
        value: { ok: false, error: { code: "not-implemented", message: "later slice" }, repository: "unchanged" },
      }),
    );
    await expect(probeRunEndpoint(faceWith(run), "s1")).resolves.toBe(true);
    expect(run).toHaveBeenCalledWith({ sessionId: "s1", operation: "checkout", hash: RUN_PROBE_HASH });
  });

  it("answers false on a host below the action slice", async () => {
    const run = vi.fn(async () => {
      throw new Error("gateway: no route");
    });
    await expect(probeRunEndpoint(faceWith(run), "s1")).resolves.toBe(false);
  });

  it("answers false when the face has no run method at all", async () => {
    await expect(probeRunEndpoint(faceWith(undefined), "s1")).resolves.toBe(false);
  });

  it("answers false when the transport itself refuses", async () => {
    const run = vi.fn(async () => ({ ok: false as const, error: { code: "gateway/not-found", message: "no route" } }));
    await expect(probeRunEndpoint(faceWith(run), "s1")).resolves.toBe(false);
  });
});
