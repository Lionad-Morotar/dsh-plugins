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

interface FakeFs {
  readonly resolve: ReturnType<typeof vi.fn>;
  readonly stat: ReturnType<typeof vi.fn>;
  readonly lstat: ReturnType<typeof vi.fn>;
  readonly processPath: ReturnType<typeof vi.fn>;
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
    resolve: vi.fn(async () => TARGET),
    stat: vi.fn(async () => ({ version: "v1", type: "file" as const, size: 8 })),
    lstat: vi.fn(async () => ({ type: "file" as const })),
    processPath: vi.fn((target: AddressTargetFace) => `/workspace/${target.displayPath}`),
    ...overrides,
  };
}

function deps(fs: FakeFs): { fs: AddressFsFace; cwd: string } {
  return { fs: fs as unknown as AddressFsFace, cwd: "/workspace" };
}

describe("locateAddress", () => {
  it("names the real file a link lands on", async () => {
    const fs = fakeFs({
      lstat: vi.fn(async () => ({ type: "symlink" as const })),
      processPath: vi.fn(() => "/shared/models/scene.glb"),
    });

    await expect(locateAddress(deps(fs), { sessionId: "s1", path: "scene.glb" })).resolves.toEqual({
      ok: true,
      located: { absolutePath: "/shared/models/scene.glb", symlink: true, kind: "file" },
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
    const fs = fakeFs({
      lstat: vi.fn(async () => ({ type: "symlink" as const })),
      stat: vi.fn(async () => ({ version: "v1", type: "directory" as const })),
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
