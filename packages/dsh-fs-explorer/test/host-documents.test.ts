/**
 * The document channel's contract, driven through a fake `ctx.fs`.
 *
 * Nothing here touches the disk: the point of these tests is the wire shape
 * and the error vocabulary the client half branches on, not the backend's own
 * behaviour. The fake also fixes the installed `readText(target, signal)`
 * signature, which is the one the host composition actually provides — a
 * signature that only exists in our heads would pass here and fail on install.
 */
import { Context } from "@deepseek-ai/cordis";
import { remoteMethods } from "@deepseek-ai/dsh-typert-protocol";
import { describe, expect, it, vi } from "vitest";

import {
  DEFAULT_DOCUMENTS_CONFIG,
  locatePath,
  normalizeConfig,
  openDocument,
  saveDocument,
  type DocumentDeps,
} from "../src/host/documents.ts";
import type { FsFileInfo, FsPathInfo, FsTargetFace, FsWriteOutcome } from "../src/host/types.ts";
import { FsExplorerDocumentsService } from "../src/index.ts";

/** A target as `resolve` hands it back: the display path is not necessarily absolute. */
const FILE_TARGET: FsTargetFace = { targetKey: "tk-a", displayPath: "notes/a.md" };

/** The session's workspace root, as `resolve(cwd)` answers it. */
const ROOT_TARGET: FsTargetFace = { targetKey: "tk-root", displayPath: "/workspace" };

/** Resolve the session cwd to the workspace root and every request path to `target`. */
function resolving(target: FsTargetFace): ReturnType<typeof vi.fn> {
  return vi.fn(async (path: string) => (path === "/workspace" ? ROOT_TARGET : target));
}

/**
 * One `FsError`-shaped rejection.
 *
 * The host's error class is not imported: the mapper reads the stable `code`
 * field structurally, exactly as it must for an error raised by another copy
 * of the protocol package.
 */
function fsError(code: string, message = code): Error {
  return Object.assign(new Error(message), { code });
}

interface FakeFs {
  readonly resolve: ReturnType<typeof vi.fn>;
  readonly stat: ReturnType<typeof vi.fn>;
  readonly readText: ReturnType<typeof vi.fn>;
  readonly writeText: ReturnType<typeof vi.fn>;
  readonly processPath: ReturnType<typeof vi.fn>;
  readonly lstat: ReturnType<typeof vi.fn>;
  readonly contains: ReturnType<typeof vi.fn>;
}

/** A fake filesystem: every call is a spy, defaults describe one stable text file. */
function fakeFs(overrides: Partial<FakeFs> = {}): FakeFs {
  const fs: FakeFs = {
    resolve: resolving(FILE_TARGET),
    stat: vi.fn(async (): Promise<FsFileInfo | undefined> => ({ version: "v1", type: "file", size: 3 })),
    readText: vi.fn(async () => "abc"),
    writeText: vi.fn(async (): Promise<FsWriteOutcome> => ({ version: "v2" })),
    processPath: vi.fn((target: FsTargetFace) =>
      target.targetKey === ROOT_TARGET.targetKey ? "/workspace" : `/workspace/${target.displayPath}`,
    ),
    lstat: vi.fn(async (): Promise<FsPathInfo | undefined> => ({ type: "file" })),
    contains: vi.fn(() => true),
    ...overrides,
  };
  return fs;
}

function deps(fs: FakeFs, maxBytes = DEFAULT_DOCUMENTS_CONFIG.maxBytes): DocumentDeps {
  return { fs, cwd: "/workspace", maxBytes };
}

describe("normalizeConfig", () => {
  it("defaults the document budget to 2 MiB", () => {
    expect(normalizeConfig()).toEqual({ maxBytes: 2 * 1024 * 1024 });
  });

  it("clamps a hostile budget into the 64 KiB..16 MiB window", () => {
    expect(normalizeConfig({ maxBytes: 1 }).maxBytes).toBe(64 * 1024);
    expect(normalizeConfig({ maxBytes: 64 * 1024 * 1024 }).maxBytes).toBe(16 * 1024 * 1024);
    expect(normalizeConfig({ maxBytes: 300_000.9 }).maxBytes).toBe(300_000);
  });

  it("falls back to the default when the value is not a finite number", () => {
    expect(normalizeConfig({ maxBytes: Number.NaN }).maxBytes).toBe(2 * 1024 * 1024);
  });
});

describe("openDocument", () => {
  it("returns the whole text with the observation it was read under", async () => {
    const fs = fakeFs({ readText: vi.fn(async () => "你好") });
    await expect(
      openDocument(deps(fs), { sessionId: "s1", path: "notes/a.md" }),
    ).resolves.toEqual({
      ok: true,
      document: {
        absolutePath: "/workspace/notes/a.md",
        version: "v1",
        text: "你好",
        bytes: 6,
      },
    });
    expect(fs.resolve).toHaveBeenCalledWith("notes/a.md", { cwd: "/workspace", signal: undefined });
  });

  it("rejects a file over the budget without reading it", async () => {
    const fs = fakeFs({
      stat: vi.fn(async () => ({ version: "v1", type: "file", size: 5 })),
    });
    await expect(openDocument(deps(fs, 4), { sessionId: "s1", path: "notes/a.md" })).resolves.toMatchObject({
      ok: false,
      error: { code: "too-large" },
    });
    expect(fs.readText).not.toHaveBeenCalled();
  });

  it("maps a binary rejection to not-text", async () => {
    const fs = fakeFs({ readText: vi.fn(async () => { throw fsError("FS_NOT_TEXT", "binary file"); }) });
    await expect(openDocument(deps(fs), { sessionId: "s1", path: "notes/a.md" })).resolves.toEqual({
      ok: false,
      error: { code: "not-text", message: "binary file" },
    });
  });

  it("reports a vanished target as io-error instead of inventing a version", async () => {
    const fs = fakeFs({ stat: vi.fn(async () => undefined) });
    await expect(openDocument(deps(fs), { sessionId: "s1", path: "notes/a.md" })).resolves.toMatchObject({
      ok: false,
      error: { code: "io-error" },
    });
    expect(fs.readText).not.toHaveBeenCalled();
  });

  it("re-reads once when the version moves under the read", async () => {
    const versions = ["v1", "v2", "v2", "v2"];
    const fs = fakeFs({
      stat: vi.fn(async () => ({ version: versions.shift() ?? "v2", type: "file", size: 3 })),
    });
    const result = await openDocument(deps(fs), { sessionId: "s1", path: "notes/a.md" });
    expect(result).toMatchObject({ ok: true, document: { version: "v2" } });
    expect(fs.readText).toHaveBeenCalledTimes(2);
  });

  it("gives up after the retry instead of returning a torn observation", async () => {
    let version = 0;
    const fs = fakeFs({ stat: vi.fn(async () => ({ version: `v${String((version += 1))}`, type: "file", size: 3 })) });
    await expect(openDocument(deps(fs), { sessionId: "s1", path: "notes/a.md" })).resolves.toMatchObject({
      ok: false,
      error: { code: "io-error" },
    });
  });
});

describe("saveDocument", () => {
  it("passes the opaque version straight into the guarded write", async () => {
    const fs = fakeFs();
    await expect(
      saveDocument(deps(fs), { sessionId: "s1", path: "notes/a.md", text: "hello", expectedVersion: "v1" }),
    ).resolves.toEqual({
      ok: true,
      document: { absolutePath: "/workspace/notes/a.md", version: "v2", bytes: 5 },
    });
    expect(fs.writeText).toHaveBeenCalledWith(
      FILE_TARGET,
      "hello",
      { kind: "replaceIfVersion", version: "v1" },
      undefined,
    );
  });

  it("maps a version mismatch to stale-version", async () => {
    const fs = fakeFs({ writeText: vi.fn(async () => { throw fsError("FS_STALE_VERSION", "file changed since it was read"); }) });
    await expect(
      saveDocument(deps(fs), { sessionId: "s1", path: "notes/a.md", text: "hello", expectedVersion: "v1" }),
    ).resolves.toEqual({
      ok: false,
      error: { code: "stale-version", message: "file changed since it was read" },
    });
  });

  it("maps a non-regular target to not-regular-file", async () => {
    const fs = fakeFs({ writeText: vi.fn(async () => { throw fsError("FS_NOT_REGULAR_FILE"); }) });
    await expect(
      saveDocument(deps(fs), { sessionId: "s1", path: "notes/a.md", text: "hello", expectedVersion: "v1" }),
    ).resolves.toMatchObject({ ok: false, error: { code: "not-regular-file" } });
  });

  it("keeps every other backend failure in io-error", async () => {
    const fs = fakeFs({ writeText: vi.fn(async () => { throw fsError("FS_IO_ERROR", "EACCES"); }) });
    await expect(
      saveDocument(deps(fs), { sessionId: "s1", path: "notes/a.md", text: "hello", expectedVersion: "v1" }),
    ).resolves.toEqual({ ok: false, error: { code: "io-error", message: "EACCES" } });
  });

  it("refuses text over the budget before touching the filesystem", async () => {
    const fs = fakeFs();
    await expect(
      saveDocument(deps(fs, 4), { sessionId: "s1", path: "notes/a.md", text: "hello", expectedVersion: "v1" }),
    ).resolves.toMatchObject({ ok: false, error: { code: "too-large" } });
    expect(fs.resolve).not.toHaveBeenCalled();
  });
});

describe("locatePath", () => {
  it("follows a link that stays inside the workspace", async () => {
    const target: FsTargetFace = { targetKey: "tk-real", displayPath: "/workspace/CLAUDE.md" };
    const fs = fakeFs({
      resolve: resolving(target),
      processPath: vi.fn((value: FsTargetFace) => value.displayPath),
      lstat: vi.fn(async () => ({ type: "symlink" })),
    });

    await expect(locatePath(deps(fs), { sessionId: "s1", path: "CLAUDE.md" })).resolves.toEqual({
      ok: true,
      located: {
        absolutePath: "/workspace/CLAUDE.md",
        symlink: true,
        kind: "file",
        workspacePath: "CLAUDE.md",
        actions: [],
      },
    });
    expect(fs.resolve).toHaveBeenCalledWith("CLAUDE.md", { cwd: "/workspace", signal: undefined });
    expect(fs.readText).not.toHaveBeenCalled();
  });

  it("follows a link out of the workspace and labels where it landed", async () => {
    // The file service reads absolute paths anywhere the deployment allows, so
    // the same file is readable by its real path. Refusing only the link
    // spelling would hide a file the reader can already open directly; the
    // boundary fact rides along as a label instead of stopping the read.
    const target: FsTargetFace = { targetKey: "tk-out", displayPath: "/etc/passwd" };
    const fs = fakeFs({
      resolve: resolving(target),
      processPath: vi.fn((value: FsTargetFace) => value.displayPath),
      lstat: vi.fn(async () => ({ type: "symlink" })),
      contains: vi.fn(() => false),
    });

    await expect(locatePath(deps(fs), { sessionId: "s1", path: "leak.txt" })).resolves.toMatchObject({
      ok: true,
      located: {
        absolutePath: "/etc/passwd",
        symlink: true,
        kind: "file",
        outsideWorkspace: true,
      },
    });
  });

  it("follows without the label when the backend cannot prove containment", async () => {
    const target: FsTargetFace = { targetKey: "tk-real", displayPath: "/workspace/CLAUDE.md" };
    const fs = fakeFs({
      resolve: resolving(target),
      processPath: vi.fn((value: FsTargetFace) => value.displayPath),
      lstat: vi.fn(async () => ({ type: "symlink" })),
    });
    delete (fs as { contains?: unknown }).contains;

    const result = await locatePath(deps(fs), { sessionId: "s1", path: "CLAUDE.md" });
    expect(result).toMatchObject({ ok: true });
    expect(result).not.toHaveProperty("located.outsideWorkspace");
  });

  it("reports a regular file as not a link", async () => {
    const fs = fakeFs();
    await expect(locatePath(deps(fs), { sessionId: "s1", path: "notes/a.md" })).resolves.toMatchObject({
      ok: true,
      located: { symlink: false, kind: "file" },
    });
  });

  it("answers where a link to a directory lands instead of refusing it", async () => {
    const target: FsTargetFace = { targetKey: "tk-dir", displayPath: "/workspace/data" };
    const fs = fakeFs({
      resolve: resolving(target),
      stat: vi.fn(async () => ({ version: "v1", type: "directory" as const })),
      processPath: vi.fn((value: FsTargetFace) => value.displayPath),
      lstat: vi.fn(async () => ({ type: "symlink" as const })),
    });

    await expect(locatePath(deps(fs), { sessionId: "s1", path: "data-link" })).resolves.toEqual({
      ok: true,
      located: {
        absolutePath: "/workspace/data",
        symlink: true,
        kind: "directory",
        workspacePath: "data",
        actions: [
          { id: "open-directory", labelKey: "fsAddress.action.openDirectory", path: "/workspace/data" },
          { id: "copy-path", labelKey: "fsAddress.action.copyPath", path: "/workspace/data" },
        ],
      },
    });
  });

  it("spells the workspace path against the canonical root", async () => {
    const root: FsTargetFace = { targetKey: "tk-root", displayPath: "/private/ws" };
    const target: FsTargetFace = { targetKey: "tk-dir", displayPath: "/private/ws/data" };
    const fs = fakeFs({
      resolve: vi.fn(async (path: string) => (path === "/tmp/linked-workspace" ? root : target)),
      stat: vi.fn(async () => ({ version: "v1", type: "directory" as const })),
      processPath: vi.fn((value: FsTargetFace) => value.displayPath),
      lstat: vi.fn(async () => ({ type: "symlink" as const })),
    });

    await expect(
      locatePath({ fs, cwd: "/tmp/linked-workspace", maxBytes: DEFAULT_DOCUMENTS_CONFIG.maxBytes }, {
        sessionId: "s1",
        path: "data-link",
      }),
    ).resolves.toMatchObject({
      ok: true,
      located: { absolutePath: "/private/ws/data", workspacePath: "data", kind: "directory" },
    });
  });

  it("names the link's own address when its target is gone", async () => {
    // The backend's realpath falls back to the nearest existing ancestor plus
    // the missing suffix for a dangling link, so the address is the link itself,
    // not a target the fs face cannot read. The copy action must say so.
    const target: FsTargetFace = { targetKey: "tk-gone", displayPath: "/workspace/broken" };
    const fs = fakeFs({
      resolve: resolving(target),
      processPath: vi.fn((value: FsTargetFace) => value.displayPath),
      stat: vi.fn(async () => undefined),
      lstat: vi.fn(async () => ({ type: "symlink" })),
    });

    await expect(locatePath(deps(fs), { sessionId: "s1", path: "broken" })).resolves.toEqual({
      ok: true,
      located: {
        absolutePath: "/workspace/broken",
        symlink: true,
        kind: "missing",
        workspacePath: "broken",
        actions: [
          { id: "reveal-parent", labelKey: "fsAddress.action.revealParent", path: "/workspace" },
          { id: "copy-path", labelKey: "fsAddress.action.copyLinkPath", path: "/workspace/broken" },
        ],
      },
    });
  });

  it("still refuses a path nothing exists at", async () => {
    const fs = fakeFs({ stat: vi.fn(async () => undefined), lstat: vi.fn(async () => undefined) });
    await expect(locatePath(deps(fs), { sessionId: "s1", path: "nothing" })).resolves.toMatchObject({
      ok: false,
      error: { code: "io-error" },
    });
  });
});

describe("FsExplorerDocumentsService", () => {
  it("declares the services the app host guarantees", () => {
    expect(FsExplorerDocumentsService.inject).toEqual(["fs", "sessions", "sessionPersistence"]);
  });

  it("exposes exactly the open, save, locate and saveAnnotation endpoints", () => {
    const ctx = new Context();
    ctx.provide("fs", fakeFs());
    const service = new FsExplorerDocumentsService(ctx, {});
    expect(remoteMethods(service).map(marker => marker.exportName ?? marker.method)).toEqual([
      "open",
      "save",
      "locate",
      "saveAnnotation",
    ]);
  });

  it("refuses to activate without the filesystem service", () => {
    expect(() => new FsExplorerDocumentsService(new Context(), {})).toThrow(/fs service is unavailable/u);
  });

  it("answers no-workspace instead of falling back to the process cwd", async () => {
    const ctx = new Context();
    const fs = fakeFs();
    ctx.provide("fs", fs);
    const service = new FsExplorerDocumentsService(ctx, {});
    await expect(service.open({ sessionId: "ghost", path: "notes/a.md" })).resolves.toMatchObject({
      ok: false,
      error: { code: "no-workspace" },
    });
    expect(fs.resolve).not.toHaveBeenCalled();
  });

  it("roots a closed session at its persisted working directory", async () => {
    const ctx = new Context();
    const fs = fakeFs();
    ctx.provide("fs", fs);
    ctx.provide("sessionPersistence", {
      stat: async (id: string) => (id === "s2" ? { header: { cwd: "/persisted" } } : undefined),
    });
    const service = new FsExplorerDocumentsService(ctx, {});
    await service.open({ sessionId: "s2", path: "notes/a.md" });
    expect(fs.resolve).toHaveBeenCalledWith("notes/a.md", { cwd: "/persisted", signal: undefined });
  });

  it("prefers the live session header over the persisted one", async () => {
    const ctx = new Context();
    const fs = fakeFs();
    ctx.provide("fs", fs);
    ctx.provide("sessions", { get: (id: string) => (id === "s1" ? { header: { cwd: "/live" } } : undefined) });
    ctx.provide("sessionPersistence", { stat: async () => ({ header: { cwd: "/persisted" } }) });
    const service = new FsExplorerDocumentsService(ctx, {});
    await service.open({ sessionId: "s1", path: "notes/a.md" });
    expect(fs.resolve).toHaveBeenCalledWith("notes/a.md", { cwd: "/live", signal: undefined });
  });

  it("applies the clamped budget to the endpoint", async () => {
    const ctx = new Context();
    const fs = fakeFs({ stat: vi.fn(async () => ({ version: "v1", type: "file", size: 70_000 })) });
    ctx.provide("fs", fs);
    ctx.provide("sessions", { get: () => ({ header: { cwd: "/live" } }) });
    // A config below the floor clamps to 64 KiB, so 70 KB is over budget.
    const service = new FsExplorerDocumentsService(ctx, { maxBytes: 1 });
    await expect(
      service.save({ sessionId: "s1", path: "notes/a.md", text: "x".repeat(70_000), expectedVersion: "v1" }),
    ).resolves.toMatchObject({ ok: false, error: { code: "too-large" } });
    expect(fs.resolve).not.toHaveBeenCalled();
  });
});
