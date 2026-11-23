/**
 * The client half of address following: one preview read that crosses a link
 * the workspace service refused, plus the raw RPC that resolves the link.
 *
 * The reader is exercised through its only public boundary, the bytes it
 * returns and the error it throws. Which of the two `readBytes` calls carried
 * the address is asserted because the second one is the whole point: retrying
 * the same refused spelling would prove nothing.
 */
import { describe, expect, it, vi } from "vitest";

import { createFollowingReader, createPreviewLocator, isLinkRefusal } from "../src/client/locate.ts";

/** One `FsError`-shaped refusal, as the workspace service hands it over. */
function refusal(code: string, message: string, details?: Record<string, unknown>): Error {
  return Object.assign(new Error(message), { code, ...(details === undefined ? {} : { details }) });
}

/** The first refusal: the workspace service will not read through a link. */
function symlinkRefusal(): Error {
  return refusal("workspace-file/not-regular-file", '"scene.glb" is a symlink', { path: "scene.glb", kind: "symlink" });
}

const BYTES = new Uint8Array([1, 2, 3]);

describe("isLinkRefusal", () => {
  it("recognizes the structured kind the workspace service reports", () => {
    expect(isLinkRefusal(symlinkRefusal())).toBe(true);
  });

  it("recognizes a carrier that only names the link in its message", () => {
    expect(isLinkRefusal(refusal("workspace-file/not-regular-file", "the path is a symlink and cannot be read"))).toBe(true);
  });

  it("leaves every other refusal alone", () => {
    expect(isLinkRefusal(refusal("workspace-file/too-large", "the file is too large"))).toBe(false);
    expect(isLinkRefusal("symlink")).toBe(false);
  });
});

describe("createFollowingReader", () => {
  it("reads the target when the first read is refused for being a link", async () => {
    const readBytes = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, error: symlinkRefusal() })
      .mockResolvedValueOnce({ ok: true, value: { data: BYTES } });
    const locate = vi.fn(async () => ({ absolutePath: "/workspace/models/scene.glb", symlink: true, kind: "file" as const }));

    const read = createFollowingReader({ readBytes, locate });

    await expect(read("s1", "scene.glb", new AbortController().signal)).resolves.toBe(BYTES);
    expect(readBytes).toHaveBeenCalledTimes(2);
    expect(readBytes.mock.calls[1]?.[1]).toBe("/workspace/models/scene.glb");
  });

  it("re-reads a linked file whose real path sits outside the workspace", async () => {
    // Whether that address is readable is the host's call; the reader follows
    // the answer it was given instead of second-guessing the boundary.
    const readBytes = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, error: symlinkRefusal() })
      .mockResolvedValueOnce({ ok: true, value: { data: BYTES } });
    const locate = vi.fn(async () => ({
      absolutePath: "/etc/passwd",
      symlink: true,
      kind: "file" as const,
      outside: true,
    }));

    const read = createFollowingReader({ readBytes, locate });

    await expect(read("s1", "leak.txt", new AbortController().signal)).resolves.toBe(BYTES);
    expect(readBytes.mock.calls[1]?.[1]).toBe("/etc/passwd");
  });

  it("keeps the original refusal when the link's target is gone", async () => {
    const original = symlinkRefusal();
    const readBytes = vi.fn().mockResolvedValue({ ok: false, error: original });
    const locate = vi.fn(async () => ({ absolutePath: "/shared/models/gone.glb", symlink: true, kind: "missing" as const }));

    const read = createFollowingReader({ readBytes, locate });

    await expect(read("s1", "gone.glb", new AbortController().signal)).rejects.toMatchObject({
      message: expect.stringContaining("is a symlink"),
      cause: original,
    });
    expect(readBytes).toHaveBeenCalledTimes(1);
  });

  it("keeps the original refusal when the link lands on a directory", async () => {
    const original = symlinkRefusal();
    const readBytes = vi.fn().mockResolvedValue({ ok: false, error: original });
    const locate = vi.fn(async () => ({ absolutePath: "/shared/models", symlink: true, kind: "directory" as const }));

    const read = createFollowingReader({ readBytes, locate });

    await expect(read("s1", "folder", new AbortController().signal)).rejects.toMatchObject({ cause: original });
    expect(readBytes).toHaveBeenCalledTimes(1);
  });

  it("keeps the original refusal when no locator can answer", async () => {
    const original = symlinkRefusal();
    const readBytes = vi.fn().mockResolvedValue({ ok: false, error: original });
    const locate = vi.fn(async () => undefined);

    const read = createFollowingReader({ readBytes, locate });

    await expect(read("s1", "scene.glb", new AbortController().signal)).rejects.toMatchObject({ cause: original });
    expect(readBytes).toHaveBeenCalledTimes(1);
  });

  it("does not follow a refusal that is not about a link", async () => {
    const readBytes = vi
      .fn()
      .mockResolvedValue({ ok: false, error: refusal("workspace-file/too-large", "exceeds the cap", { limit: 1024 }) });
    const locate = vi.fn();

    const read = createFollowingReader({ readBytes, locate });

    await expect(read("s1", "scene.glb", new AbortController().signal)).rejects.toThrow(/exceeds the cap/u);
    expect(locate).not.toHaveBeenCalled();
    expect(readBytes).toHaveBeenCalledTimes(1);
  });

  it("reports the retry's own refusal when the real file cannot be read either", async () => {
    const retryRefusal = refusal("workspace-file/too-large", "the real file is too large", { limit: 1024 });
    const readBytes = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, error: symlinkRefusal() })
      .mockResolvedValueOnce({ ok: false, error: retryRefusal });
    const locate = vi.fn(async () => ({ absolutePath: "/shared/models/huge.glb", symlink: true, kind: "file" as const }));

    const read = createFollowingReader({ readBytes, locate });

    await expect(read("s1", "huge.glb", new AbortController().signal)).rejects.toMatchObject({
      message: expect.stringContaining("the real file is too large"),
      cause: retryRefusal,
    });
  });

  it("passes a successful first read through without asking the host", async () => {
    const readBytes = vi.fn().mockResolvedValue({ ok: true, value: { data: BYTES } });
    const locate = vi.fn();

    const read = createFollowingReader({ readBytes, locate });

    await expect(read("s1", "scene.glb", new AbortController().signal)).resolves.toBe(BYTES);
    expect(locate).not.toHaveBeenCalled();
  });
});

describe("createPreviewLocator", () => {
  const located = { absolutePath: "/workspace/models/scene.glb", symlink: true, kind: "file" };

  function contextWith(call: unknown): { get(name: string): unknown } {
    return { get: (name: string) => (name === "connection" ? { rpc: { call } } : undefined) };
  }

  it("calls the plugin's own endpoint with the request under args", async () => {
    const call = vi.fn(async () => ({ ok: true, value: { ok: true, located } }));
    const signal = new AbortController().signal;

    const locate = createPreviewLocator(contextWith(call));

    await expect(locate("s1", "scene.glb", signal)).resolves.toEqual(located);
    expect(call).toHaveBeenCalledWith(
      "/api",
      "previewMoreAddress/locate",
      { args: { request: { sessionId: "s1", path: "scene.glb" } } },
      signal,
    );
  });

  it("accepts an endpoint answer that did not arrive inside the wire envelope", async () => {
    const call = vi.fn(async () => ({ ok: true, located }));

    await expect(createPreviewLocator(contextWith(call))("s1", "scene.glb")).resolves.toEqual(located);
  });

  it("answers undefined when the host refuses the locate", async () => {
    const call = vi.fn(async () => ({ ok: true, value: { ok: false, error: { code: "io-error", message: "gone" } } }));

    await expect(createPreviewLocator(contextWith(call))("s1", "gone.glb")).resolves.toBeUndefined();
  });

  it("answers undefined when the transport throws", async () => {
    const call = vi.fn(async () => Promise.reject(new Error("no route")));

    await expect(createPreviewLocator(contextWith(call))("s1", "scene.glb")).resolves.toBeUndefined();
  });

  it("answers undefined on a host with no connection service", async () => {
    const locate = createPreviewLocator({ get: () => undefined });

    await expect(locate("s1", "scene.glb")).resolves.toBeUndefined();
  });

  it("answers undefined when the answer carries no usable kind", async () => {
    const call = vi.fn(async () => ({ ok: true, value: { ok: true, located: { absolutePath: "/x", symlink: true } } }));

    await expect(createPreviewLocator(contextWith(call))("s1", "x")).resolves.toBeUndefined();
  });
});
