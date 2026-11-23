/**
 * The address endpoint's contract, driven through a fake `ctx.fs`.
 *
 * Nothing here touches the disk: the point is the wire shape the client half
 * branches on and the kind fold the shared address package owns. The fake fixes
 * the installed `resolve` / `stat` / `lstat` signatures, which is the pairing a
 * real host provides.
 */
import { describe, expect, it, vi } from "vitest";

import { locateAddress, type AddressFsFace, type AddressTargetFace } from "../src/host/locate.ts";

/** A target as `resolve` hands it back: the display path is not necessarily absolute. */
const TARGET: AddressTargetFace = { targetKey: "tk-real", displayPath: "models/scene.glb" };

/** The session's workspace root, as `resolve(cwd)` answers it. */
const ROOT_TARGET: AddressTargetFace = { targetKey: "tk-root", displayPath: "/workspace" };

/** Resolve the session cwd to the workspace root and every request path to `target`. */
function resolving(target: AddressTargetFace): ReturnType<typeof vi.fn> {
  return vi.fn(async (path: string) => (path === "/workspace" ? ROOT_TARGET : target));
}

interface FakeFs {
  readonly resolve: ReturnType<typeof vi.fn>;
  readonly stat: ReturnType<typeof vi.fn>;
  readonly lstat: ReturnType<typeof vi.fn>;
  readonly processPath: ReturnType<typeof vi.fn>;
  readonly contains: ReturnType<typeof vi.fn>;
}

/**
 * One `FsError`-shaped rejection.
 *
 * The backend error class is not imported: the mapper reads the stable `code`
 * field structurally, exactly as it must for an error raised by another copy of
 * the protocol package.
 */
function fsError(code: string, message = code): Error {
  return Object.assign(new Error(message), { code });
}

/** A fake filesystem whose defaults describe one regular file that is not a link. */
function fakeFs(overrides: Partial<FakeFs> = {}): FakeFs {
  return {
    resolve: resolving(TARGET),
    stat: vi.fn(async () => ({ version: "v1", type: "file" as const, size: 8 })),
    lstat: vi.fn(async () => ({ type: "file" as const })),
    processPath: vi.fn((target: AddressTargetFace) =>
      target.targetKey === ROOT_TARGET.targetKey ? "/workspace" : `/workspace/${target.displayPath}`,
    ),
    contains: vi.fn(() => true),
    ...overrides,
  };
}

function deps(fs: FakeFs): { fs: AddressFsFace; cwd: string } {
  return { fs: fs as unknown as AddressFsFace, cwd: "/workspace" };
}

describe("locateAddress", () => {
  it("names the real file a link lands on inside the workspace", async () => {
    const target: AddressTargetFace = { targetKey: "tk-real", displayPath: "/workspace/models/scene.glb" };
    const fs = fakeFs({
      resolve: resolving(target),
      lstat: vi.fn(async () => ({ type: "symlink" as const })),
      processPath: vi.fn((value: AddressTargetFace) => value.displayPath),
    });

    await expect(locateAddress(deps(fs), { sessionId: "s1", path: "scene.glb" })).resolves.toEqual({
      ok: true,
      located: { absolutePath: "/workspace/models/scene.glb", symlink: true, kind: "file" },
    });
  });

  it("refuses a link that lands outside the workspace without a readable path", async () => {
    const target: AddressTargetFace = { targetKey: "tk-out", displayPath: "/etc/passwd" };
    const fs = fakeFs({
      resolve: resolving(target),
      lstat: vi.fn(async () => ({ type: "symlink" as const })),
      processPath: vi.fn((value: AddressTargetFace) => value.displayPath),
      contains: vi.fn(() => false),
    });

    const result = await locateAddress(deps(fs), { sessionId: "s1", path: "leak.txt" });

    expect(result).toEqual({
      ok: false,
      error: { code: "outside-workspace", message: expect.stringContaining("/etc/passwd") },
      refusal: { address: "/etc/passwd", kind: "file" },
    });
    expect(result).not.toHaveProperty("located");
  });

  it("refuses every link when the backend cannot prove containment", async () => {
    const target: AddressTargetFace = { targetKey: "tk-real", displayPath: "/workspace/models/scene.glb" };
    const fs = fakeFs({
      resolve: resolving(target),
      lstat: vi.fn(async () => ({ type: "symlink" as const })),
      processPath: vi.fn((value: AddressTargetFace) => value.displayPath),
    });
    delete (fs as { contains?: unknown }).contains;

    await expect(locateAddress(deps(fs), { sessionId: "s1", path: "scene.glb" })).resolves.toMatchObject({
      ok: false,
      error: { code: "outside-workspace" },
      refusal: { address: "/workspace/models/scene.glb", kind: "file" },
    });
  });

  it("reports a link whose target is gone as missing instead of an error", async () => {
    const fs = fakeFs({
      lstat: vi.fn(async () => ({ type: "symlink" as const })),
      stat: vi.fn(async () => undefined),
    });

    await expect(locateAddress(deps(fs), { sessionId: "s1", path: "gone.glb" })).resolves.toMatchObject({
      ok: true,
      located: { symlink: true, kind: "missing" },
    });
  });

  it("reports a link that lands on a directory as a directory", async () => {
    const target: AddressTargetFace = { targetKey: "tk-dir", displayPath: "/workspace/models" };
    const fs = fakeFs({
      resolve: resolving(target),
      stat: vi.fn(async () => ({ version: "v1", type: "directory" as const })),
      lstat: vi.fn(async () => ({ type: "symlink" as const })),
      processPath: vi.fn((value: AddressTargetFace) => value.displayPath),
    });

    await expect(locateAddress(deps(fs), { sessionId: "s1", path: "folder" })).resolves.toMatchObject({
      ok: true,
      located: { symlink: true, kind: "directory" },
    });
  });

  it("reports an ordinary file as not a link", async () => {
    const fs = fakeFs();

    await expect(locateAddress(deps(fs), { sessionId: "s1", path: "scene.glb" })).resolves.toMatchObject({
      ok: true,
      located: { symlink: false, kind: "file" },
    });
  });

  it("keeps a regular file readable when the backend has no lstat probe", async () => {
    // A backend older than the probe cannot tell a link from the file it names;
    // the read path still works, it just cannot report the link fact.
    const fs = fakeFs();
    delete (fs as { lstat?: unknown }).lstat;

    await expect(locateAddress(deps(fs), { sessionId: "s1", path: "scene.glb" })).resolves.toMatchObject({
      ok: true,
      located: { symlink: false, kind: "file" },
    });
  });

  it("refuses a blank path before touching the filesystem", async () => {
    const fs = fakeFs();

    await expect(locateAddress(deps(fs), { sessionId: "s1", path: "  " })).resolves.toMatchObject({
      ok: false,
      error: { code: "invalid-request" },
    });
    expect(fs.resolve).not.toHaveBeenCalled();
  });

  it("maps a backend permission refusal by its stable code", async () => {
    const fs = fakeFs({ resolve: vi.fn(async () => Promise.reject(fsError("FS_PERMISSION_DENIED", "denied"))) });

    await expect(locateAddress(deps(fs), { sessionId: "s1", path: "scene.glb" })).resolves.toEqual({
      ok: false,
      error: { code: "permission", message: "denied" },
    });
  });

  it("collapses an unnamed failure into io-error with the backend message", async () => {
    const fs = fakeFs({ stat: vi.fn(async () => Promise.reject(new Error("disk on fire"))) });

    await expect(locateAddress(deps(fs), { sessionId: "s1", path: "scene.glb" })).resolves.toMatchObject({
      ok: false,
      error: { code: "io-error", message: "disk on fire" },
    });
  });
});
