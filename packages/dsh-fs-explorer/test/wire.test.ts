import { describe, expect, it, vi } from "vitest";

import type { OpenResult } from "../src/client/document-session.ts";
import { PreviewReadError } from "../src/client/preview.ts";
import {
  createByteReader,
  createFilesResolver,
  createGitPreviewReader,
  createGitShowResolver,
  createGitStatusResolver,
  followSymlinkReader,
  normalizeBytes,
  normalizeListing,
  normalizeStatusSnapshot,
  outsideDocumentReader,
} from "../src/client/wire.ts";

describe("normalizeListing", () => {
  it("unwraps the generated Remote envelope", () => {
    const result = normalizeListing({
      ok: true,
      value: { path: "src", entries: [{ name: "a.ts", type: "file" }], truncated: true },
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.listing.entries).toHaveLength(1);
      expect(result.listing.truncated).toBe(true);
    }
  });

  it("unwraps an inner business result as well", () => {
    const result = normalizeListing({
      ok: true,
      value: { ok: true, value: { entries: [{ name: "src", type: "directory" }], truncated: false } },
    });
    expect(result.ok).toBe(true);
  });

  it("accepts a bare listing from a test double", () => {
    const result = normalizeListing({ entries: [{ name: "src", kind: "directory" }], truncated: false });
    expect(result.ok).toBe(true);
  });

  it("describes transport and business failures", () => {
    expect(normalizeListing({ ok: false, error: { code: "workspace-file/not-found", message: "gone" } })).toEqual({
      ok: false,
      message: "gone",
      code: "workspace-file/not-found",
    });
    expect(normalizeListing({ ok: true, value: { ok: false, error: { code: "denied" } } })).toEqual({
      ok: false,
      message: "denied",
      code: "denied",
    });
    expect(normalizeListing(null)).toEqual({ ok: false, message: "文件服务返回了无效响应" });
  });

  it("keeps the outside-workspace code so the view can offer the consent door", () => {
    const result = normalizeListing({
      ok: false,
      error: { code: "workspace-file/outside-workspace", message: '"datas" is outside the workspace' },
    });
    expect(result).toEqual({
      ok: false,
      message: '"datas" is outside the workspace',
      code: "workspace-file/outside-workspace",
    });
  });

  it("rejects an envelope without entries", () => {
    const result = normalizeListing({ ok: true, value: { path: "src" } });
    expect(result.ok).toBe(false);
  });
});

describe("createFilesResolver", () => {
  const face = { list: () => Promise.resolve({ ok: true, value: { entries: [] } }) };

  it("prefers the direct workspaceFiles service", () => {
    const ctx = { workspaceFiles: face, remote: { workspaceFiles: { list: () => Promise.resolve({}) } } };
    expect(createFilesResolver(ctx)()).toBe(face);
  });

  it("falls back to the Remote carrier", () => {
    const ctx = { remote: { workspaceFiles: face } };
    expect(createFilesResolver(ctx)()).toBe(face);
  });

  it("reads through the non-throwing resolver", () => {
    const ctx = { get: (name: string) => (name === "remote.workspaceFiles" ? face : undefined) };
    expect(createFilesResolver(ctx)()).toBe(face);
  });

  it("answers undefined for a missing or half-shaped service", () => {
    expect(createFilesResolver({})()).toBeUndefined();
    expect(createFilesResolver({ workspaceFiles: { read: () => undefined } })()).toBeUndefined();
  });
});

describe("createGitStatusResolver", () => {
  const face = { snapshot: () => Promise.resolve({ ok: true, value: { ok: true, snapshot: { status: "" } } }) };

  it("prefers the direct Remote namespace", () => {
    expect(createGitStatusResolver({ remote: { gitExplorer: face } })()).toBe(face);
  });

  it("falls back to the non-throwing resolver", () => {
    expect(createGitStatusResolver({ get: name => (name === "remote.gitExplorer" ? face : undefined) })()).toBe(face);
  });

  it("answers undefined for a missing or half-shaped namespace", () => {
    expect(createGitStatusResolver({})()).toBeUndefined();
    expect(createGitStatusResolver({ remote: { gitExplorer: { query: () => undefined } } })()).toBeUndefined();
  });

  it("prefers the raw RPC over a stale typed namespace", async () => {
    const calls: { endpoint: string; payload: unknown }[] = [];
    const ctx = {
      remote: { gitExplorer: { snapshot: () => Promise.resolve({ ok: true, value: { ok: true, snapshot: { status: "stale" } } }) } },
      get: (name: string) =>
        name === "connection"
          ? {
              rpc: {
                call: async (_scope: string, endpoint: string, payload: unknown) => {
                  calls.push({ endpoint, payload });
                  return { ok: true, value: { ok: true, snapshot: { isRepository: true, status: "", remotes: [] } } };
                },
              },
            }
          : undefined,
    };
    const resolved = createGitStatusResolver(ctx)();
    expect(resolved).not.toBe(ctx.remote.gitExplorer);
    await resolved?.snapshot({ sessionId: "s1", maxCommits: 1 });
    expect(calls[0]?.endpoint).toBe("gitExplorer/snapshot");
    expect(calls[0]?.payload).toEqual({ args: { request: { sessionId: "s1", maxCommits: 1 } } });
  });
});

describe("normalizeStatusSnapshot", () => {
  it("unwraps the transport and the business envelope", () => {
    const result = normalizeStatusSnapshot({
      ok: true,
      value: { ok: true, snapshot: { isRepository: true, status: "1 .M N... 100644 100644 100644 a b src/a.ts\0" } },
    });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.status).toContain("src/a.ts");
  });

  it("accepts a flattened business result", () => {
    const result = normalizeStatusSnapshot({ ok: true, snapshot: { isRepository: true, status: "? a.md\0" } });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.status).toBe("? a.md\0");
  });

  it("treats a plain directory as an empty status map", () => {
    const result = normalizeStatusSnapshot({ ok: true, value: { ok: true, snapshot: { isRepository: false, status: "" } } });
    expect(result).toEqual({ ok: true, status: "" });
  });

  it("describes transport and business failures", () => {
    expect(normalizeStatusSnapshot({ ok: false, error: { message: "denied" } })).toEqual({
      ok: false,
      message: "denied",
    });
    expect(normalizeStatusSnapshot({ ok: true, value: { ok: false, error: { code: "git-failed" } } })).toEqual({
      ok: false,
      message: "git-failed",
    });
    expect(normalizeStatusSnapshot(null)).toEqual({ ok: false, message: "Git 服务返回了无效响应" });
  });

  it("folds out the snapshot's line stats and head", () => {
    const result = normalizeStatusSnapshot({
      ok: true,
      value: {
        ok: true,
        snapshot: {
          isRepository: true,
          status: "1 .M N... 100644 100644 100644 aaaa bbbb src/a.ts\0",
          stats: [
            { path: "src/a.ts", additions: 3, deletions: 1 },
            { path: "assets/logo.png", additions: null, deletions: null },
          ],
          head: { hash: "9af31c2e6bd2", branch: "main", detached: false, upstream: "origin/main", ahead: 2, behind: 0 },
        },
      },
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.stats).toEqual([
        { path: "src/a.ts", additions: 3, deletions: 1 },
        { path: "assets/logo.png", additions: null, deletions: null },
      ]);
      expect(result.head).toEqual({
        hash: "9af31c2e6bd2",
        branch: "main",
        detached: false,
        upstream: "origin/main",
        ahead: 2,
        behind: 0,
      });
    }
  });

  it("folds stats and head from the flattened business form too", () => {
    const result = normalizeStatusSnapshot({
      ok: true,
      snapshot: {
        isRepository: true,
        status: "",
        stats: [{ path: "a.ts", additions: 0, deletions: 9 }],
        head: { hash: null, branch: null, detached: false },
      },
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.stats).toEqual([{ path: "a.ts", additions: 0, deletions: 9 }]);
      expect(result.head).toEqual({ hash: null, branch: null, detached: false });
    }
  });

  it("leaves stats and head undefined for an old host that only carries status", () => {
    const result = normalizeStatusSnapshot({
      ok: true,
      value: { ok: true, snapshot: { isRepository: true, status: "? a.md\0" } },
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.stats).toBeUndefined();
      expect(result.head).toBeUndefined();
    }
  });

  it("drops malformed stats and a null head instead of failing", () => {
    const result = normalizeStatusSnapshot({
      ok: true,
      snapshot: {
        isRepository: true,
        status: "",
        stats: [{ path: "a.ts", additions: 3, deletions: 1 }, { path: 7, additions: 1, deletions: 1 }, "nope"],
        head: null,
      },
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.stats).toEqual([{ path: "a.ts", additions: 3, deletions: 1 }]);
      expect(result.head).toBeUndefined();
    }
  });

  it("folds the remote list the snapshot carries", () => {
    const result = normalizeStatusSnapshot({
      ok: true,
      value: {
        ok: true,
        snapshot: {
          isRepository: true,
          status: "",
          remotes: [
            { name: "origin", url: "git@github.com:acme/app.git" },
            { name: "upstream", url: "https://github.com/acme/up.git" },
          ],
        },
      },
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.remotes).toEqual([
        { name: "origin", url: "git@github.com:acme/app.git" },
        { name: "upstream", url: "https://github.com/acme/up.git" },
      ]);
    }
  });

  it("leaves remotes undefined for a host that predates the field", () => {
    // The menu reads undefined as "this deployment cannot tell me", which is a
    // different sentence from "this repository has no remote".
    const result = normalizeStatusSnapshot({
      ok: true,
      value: { ok: true, snapshot: { isRepository: true, status: "? a.md\0" } },
    });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.remotes).toBeUndefined();
  });

  it("drops malformed remote entries one by one", () => {
    const result = normalizeStatusSnapshot({
      ok: true,
      snapshot: {
        isRepository: true,
        status: "",
        remotes: [
          { name: "origin", url: "https://github.com/acme/app.git" },
          { name: "", url: "https://example.com/x.git" },
          { name: "no-url" },
          { url: "https://example.com/orphan.git" },
          { name: "blank", url: "" },
          "nope",
          null,
        ],
      },
    });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.remotes).toEqual([{ name: "origin", url: "https://github.com/acme/app.git" }]);
  });

  it("treats a non-array remote list as absent", () => {
    const result = normalizeStatusSnapshot({
      ok: true,
      snapshot: { isRepository: true, status: "", remotes: "origin\thttps://example.com/a.git" },
    });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.remotes).toBeUndefined();
  });
});

describe("normalizeBytes", () => {
  const data = new Uint8Array([1, 2, 3]);

  it("unwraps the generated Remote envelope", () => {
    expect(normalizeBytes({ ok: true, value: { data, offset: 0, eof: true } })).toEqual({ ok: true, value: { data } });
  });

  it("accepts the file itself from a test double", () => {
    expect(normalizeBytes({ data })).toEqual({ ok: true, value: { data } });
  });

  it("keeps the host's error payload", () => {
    const error = { code: "workspace-file/too-large", message: "file is too large" };
    expect(normalizeBytes({ ok: false, error })).toEqual({ ok: false, error });
  });

  it("reports a payload without bytes as a failure, never as an empty file", () => {
    expect(normalizeBytes({ ok: true, value: { data: "not bytes" } }).ok).toBe(false);
    expect(normalizeBytes({ ok: true, value: {} }).ok).toBe(false);
    expect(normalizeBytes(null).ok).toBe(false);
  });
});

describe("createByteReader", () => {
  const sessionId = "s1";
  const signal = new AbortController().signal;

  it("answers undefined when the face cannot read bytes", () => {
    expect(createByteReader(undefined)).toBeUndefined();
    expect(createByteReader({ list: () => undefined })).toBeUndefined();
  });

  it("assembles the call the host expects: session, path, empty options, signal", async () => {
    const calls: unknown[][] = [];
    const readBytes = async (...args: unknown[]) => {
      calls.push(args);
      return { ok: true, value: { data: new Uint8Array([7]) } };
    };
    const reader = createByteReader({ list: () => undefined, readBytes });

    const bytes = await reader?.(sessionId, "assets/model.glb", signal);

    expect(bytes).toEqual(new Uint8Array([7]));
    // No range: a renderer decodes the whole file and lets the host's cap refuse it.
    expect(calls).toEqual([[sessionId, "assets/model.glb", {}, signal]]);
  });

  it("throws the host's refusal as the preview's own error", async () => {
    const reader = createByteReader({
      list: () => undefined,
      readBytes: async () => ({
        ok: false,
        error: { code: "workspace-file/not-regular-file", message: "not a regular file", details: { kind: "symlink" } },
      }),
    });

    await expect(reader?.(sessionId, "link.glb", signal)).rejects.toBeInstanceOf(PreviewReadError);
    try {
      await reader?.(sessionId, "link.glb", signal);
    } catch (error) {
      expect(error).toMatchObject({
        code: "workspace-file/not-regular-file",
        message: "not a regular file",
        detail: "symlink",
      });
    }
  });

  it("surfaces a size-cap refusal with a code the classifier recognises", async () => {
    const reader = createByteReader({
      list: () => undefined,
      readBytes: async () => ({ ok: false, error: { code: "workspace-file/too-large", message: "too large" } }),
    });
    await expect(reader?.(sessionId, "big.glb", signal)).rejects.toMatchObject({ code: "workspace-file/too-large" });
  });

  const symlinkRefusal = {
    ok: false,
    error: {
      code: "workspace-file/not-regular-file",
      message: "not a regular file",
      details: { kind: "symlink" },
    },
  };
  const modelBytes = new Uint8Array([1, 2, 3]);

  it("re-reads a refused link's bytes through the address it lands on", async () => {
    const calls: string[] = [];
    const reader = createByteReader(
      {
        list: () => undefined,
        readBytes: async (_sessionId: string, path: string) => {
          calls.push(path);
          if (path === "assets/model.glb") return symlinkRefusal;
          return { ok: true, value: { data: modelBytes } };
        },
      },
      async () => ({ absolutePath: "/Users/lionad/models/model.glb", kind: "file" }),
    );

    await expect(reader?.(sessionId, "assets/model.glb", signal)).resolves.toEqual(modelBytes);
    expect(calls).toEqual(["assets/model.glb", "/Users/lionad/models/model.glb"]);
  });

  it("names the folder a refused link lands on instead of reading a path that cannot open", async () => {
    const calls: string[] = [];
    const reader = createByteReader(
      {
        list: () => undefined,
        readBytes: async (_sessionId: string, path: string) => {
          calls.push(path);
          return symlinkRefusal;
        },
      },
      async () => ({
        absolutePath: "/Users/lionad/datas",
        kind: "directory",
        actions: [
          { id: "open-directory", labelKey: "fsAddress.action.openDirectory", path: "/Users/lionad/datas" },
          { id: "copy-path", labelKey: "fsAddress.action.copyPath", path: "/Users/lionad/datas" },
        ],
      }),
    );

    await expect(reader?.(sessionId, "datas.glb", signal)).rejects.toMatchObject({
      code: "workspace-file/not-regular-file",
      message: "not a regular file",
      detail: "symlink",
      address: "/Users/lionad/datas",
      targetKind: "directory",
    });
    expect(calls).toEqual(["datas.glb"]);
  });

  it("names the address of a dangling link", async () => {
    const reader = createByteReader(
      { list: () => undefined, readBytes: async () => symlinkRefusal },
      async () => ({ absolutePath: "/Users/lionad/gone.glb", kind: "missing" }),
    );

    await expect(reader?.(sessionId, "broken.glb", signal)).rejects.toMatchObject({
      detail: "symlink",
      address: "/Users/lionad/gone.glb",
      targetKind: "missing",
    });
  });

  it("re-reads a linked file whose real path sits outside the workspace", async () => {
    // The byte reader follows the address the locator names; whether that
    // address is inside the workspace is the host's call, not this reader's.
    const calls: string[] = [];
    const bytes = new Uint8Array([1, 2, 3]);
    const reader = createByteReader(
      {
        list: () => undefined,
        readBytes: async (_sessionId: string, path: string) => {
          calls.push(path);
          return path === "/etc/passwd" ? { ok: true, value: { data: bytes } } : symlinkRefusal;
        },
      },
      async () => ({ absolutePath: "/etc/passwd", kind: "file" }),
    );

    await expect(reader?.(sessionId, "leak.txt", signal)).resolves.toEqual(bytes);
    expect(calls).toEqual(["leak.txt", "/etc/passwd"]);
  });

  it("does not ask the locator about a refusal that is not a link", async () => {
    const locate = vi.fn(async () => ({ absolutePath: "/somewhere", kind: "file" as const }));
    const reader = createByteReader(
      {
        list: () => undefined,
        readBytes: async () => ({ ok: false, error: { code: "workspace-file/too-large", message: "too large" } }),
      },
      locate,
    );

    await expect(reader?.(sessionId, "huge.glb", signal)).rejects.toMatchObject({ code: "workspace-file/too-large" });
    expect(locate).not.toHaveBeenCalled();
  });

  it("keeps following an older locator that answers no kind", async () => {
    const reader = createByteReader(
      {
        list: () => undefined,
        readBytes: async (_sessionId: string, path: string) =>
          path === "assets/model.glb" ? symlinkRefusal : { ok: true, value: { data: modelBytes } },
      },
      async () => ({ absolutePath: "/Users/lionad/models/model.glb" }),
    );

    await expect(reader?.(sessionId, "assets/model.glb", signal)).resolves.toEqual(modelBytes);
  });
});


describe("followSymlinkReader", () => {
  const refused = {
    ok: false,
    error: { code: "workspace-file/not-regular-file", message: "is a symlink", details: { kind: "symlink" } },
  };

  it("re-reads a refused link by the canonical path and names the target", async () => {
    const calls: string[] = [];
    const reader = followSymlinkReader(
      {
        read: async path => {
          calls.push(path);
          if (path === "CLAUDE.md") return refused;
          return { ok: true, value: { text: "# real\n", offset: 1, lines: 1, eof: true } };
        },
      },
      async () => ({ absolutePath: "/Users/lionad/.claude/CLAUDE.md" }),
    );

    const page = await reader.read("CLAUDE.md", { limit: 200 });

    expect(calls).toEqual(["CLAUDE.md", "/Users/lionad/.claude/CLAUDE.md"]);
    expect(page).toMatchObject({ text: "# real\n", linkTarget: "/Users/lionad/.claude/CLAUDE.md" });
  });

  it("pages a linked file whose real path sits outside the workspace", async () => {
    const calls: string[] = [];
    const reader = followSymlinkReader(
      {
        read: async path => {
          calls.push(path);
          return path === "/etc/passwd"
            ? { ok: true, value: { text: "root", lines: 1, offset: 1, eof: true } }
            : refused;
        },
      },
      async () => ({ absolutePath: "/etc/passwd", kind: "file" }),
    );

    await expect(reader.read("leak.txt", { limit: 200 })).resolves.toMatchObject({
      text: "root",
      linkTarget: "/etc/passwd",
    });
    expect(calls).toEqual(["leak.txt", "/etc/passwd"]);
  });

  it("keeps the original refusal when the link cannot be followed", async () => {
    const reader = followSymlinkReader(
      { read: async () => refused },
      async () => undefined,
    );

    await expect(reader.read("broken", { limit: 200 })).rejects.toMatchObject({ detail: "symlink" });
  });

  it("names the folder a link lands on instead of reading a path that cannot open", async () => {
    const calls: string[] = [];
    const reader = followSymlinkReader(
      {
        read: async path => {
          calls.push(path);
          return refused;
        },
      },
      async () => ({
        absolutePath: "/Users/lionad/datas",
        kind: "directory",
        workspacePath: "datas",
        actions: [
          { id: "open-directory", labelKey: "fsAddress.action.openDirectory", path: "/Users/lionad/datas" },
          { id: "copy-path", labelKey: "fsAddress.action.copyPath", path: "/Users/lionad/datas" },
        ],
      }),
    );

    await expect(reader.read("datas", { limit: 200 })).rejects.toMatchObject({
      code: "workspace-file/not-regular-file",
      message: "is a symlink",
      detail: "symlink",
      address: "/Users/lionad/datas",
      targetKind: "directory",
      workspacePath: "datas",
      actions: [
        { id: "open-directory", labelKey: "fsAddress.action.openDirectory", path: "/Users/lionad/datas" },
        { id: "copy-path", labelKey: "fsAddress.action.copyPath", path: "/Users/lionad/datas" },
      ],
    });
    // The target is a folder, so there is nothing to page through.
    expect(calls).toEqual(["datas"]);
  });

  it("names the address a dangling link points at", async () => {
    const reader = followSymlinkReader(
      { read: async () => refused },
      async () => ({ absolutePath: "/Users/lionad/gone.md", kind: "missing" }),
    );

    await expect(reader.read("broken.md", { limit: 200 })).rejects.toMatchObject({
      detail: "symlink",
      address: "/Users/lionad/gone.md",
      targetKind: "missing",
    });
  });

  it("follows a link whose refusal is thrown instead of resolved as an envelope", async () => {
    // Which of the two shapes arrives depends on the face that answered. A
    // reader that only guarded the envelope left the panel on the refusal
    // while the link was followable all along.
    const thrown = new Error('"CLAUDE.md" is a symlink') as Error & { code: string; detail: string };
    thrown.code = "workspace-file/not-regular-file";
    thrown.detail = "symlink";
    const reader = followSymlinkReader(
      {
        read: async () => {
          throw thrown;
        },
      },
      async () => ({ absolutePath: "/Users/lionad/.dsh/AGENTS.md", kind: "file" as const }),
      async () => ({ ok: true as const, text: "# Lionad\n" }),
    );

    await expect(reader.read("CLAUDE.md", { limit: 200 })).resolves.toMatchObject({ text: "# Lionad" });
  });

  it("opens the link through the document channel when no locator can answer", async () => {
    // A host without the address endpoint can still open the link itself, and
    // that door follows it. Making the page depend on the locator left the
    // panel on "not readable" while the bytes were one call away.
    const opened: string[] = [];
    const reader = followSymlinkReader(
      { read: async () => refused },
      async () => undefined,
      async (path: string) => {
        opened.push(path);
        return { ok: true, text: "# real\nsecond\n", version: "v1" };
      },
    );

    await expect(reader.read("CLAUDE.md", { limit: 200 })).resolves.toMatchObject({
      text: "# real\nsecond",
      lines: 2,
      offset: 1,
      eof: true,
      totalLines: 2,
    });
    expect(opened).toEqual(["CLAUDE.md"]);
  });

  it("cuts the page it read through the document channel", async () => {
    const reader = followSymlinkReader(
      { read: async () => refused },
      async () => undefined,
      async () => ({ ok: true, text: "a\nb\nc\nd\n", version: "v1" }),
    );

    await expect(reader.read("CLAUDE.md", { offset: 2, limit: 2 })).resolves.toMatchObject({
      text: "b\nc",
      offset: 2,
      eof: false,
      totalLines: 4,
    });
  });

  it("follows a link the locator confirms lands on a file", async () => {
    const reader = followSymlinkReader(
      {
        read: async path =>
          path === "CLAUDE.md"
            ? refused
            : { ok: true, value: { text: "# real\n", offset: 1, lines: 1, eof: true } },
      },
      async () => ({ absolutePath: "/Users/lionad/.claude/CLAUDE.md", kind: "file" }),
    );

    await expect(reader.read("CLAUDE.md", { limit: 200 })).resolves.toMatchObject({
      linkTarget: "/Users/lionad/.claude/CLAUDE.md",
    });
  });

  it("does not follow a refusal that is not a symbolic link", async () => {
    let located = false;
    const reader = followSymlinkReader(
      {
        read: async () => ({
          ok: false,
          error: { code: "workspace-file/not-found", message: "no entry", details: { kind: "file" } },
        }),
      },
      async () => {
        located = true;
        return { absolutePath: "/somewhere" };
      },
    );

    await expect(reader.read("gone.md", { limit: 200 })).rejects.toMatchObject({ code: "workspace-file/not-found" });
    expect(located).toBe(false);
  });
});

describe("createGitShowResolver", () => {
  it("resolves the Git namespace by its show method, from either probe path", () => {
    const face = { show: () => undefined, snapshot: () => undefined };
    expect(createGitShowResolver({ remote: { gitExplorer: face } })()).toBe(face);
    expect(createGitShowResolver({ get: name => (name === "remote.gitExplorer" ? face : undefined) })()).toBe(face);
  });

  it("answers undefined while the host half predates show", () => {
    // A gitExplorer with only the data endpoints is an old host half: the
    // commit-version preview degrades instead of calling a missing method.
    expect(createGitShowResolver({ remote: { gitExplorer: { snapshot: () => undefined } } })()).toBeUndefined();
    expect(createGitShowResolver({})()).toBeUndefined();
  });

  it("reaches a hand-published host half through the connection RPC", async () => {
    const calls: unknown[] = [];
    const rpc = {
      call(scope: string, endpoint: string, payload: unknown) {
        calls.push({ scope, endpoint, payload });
        return Promise.resolve({ ok: true, value: { ok: true, page: { text: "" } } });
      },
    };
    const face = createGitShowResolver({ get: name => (name === "connection" ? { rpc } : undefined) })();
    expect(face).toBeDefined();
    await face?.show({ sessionId: "s1", hash: "abcd", path: "a.ts" });
    expect(calls).toEqual([
      { scope: "/api", endpoint: "gitExplorer/show", payload: { args: { request: { sessionId: "s1", hash: "abcd", path: "a.ts" } } } },
    ]);
  });
});

describe("createGitPreviewReader", () => {
  it("pages the commit version and folds both envelopes into a page", async () => {
    const calls: unknown[] = [];
    const reader = createGitPreviewReader(
      {
        show: async request => {
          calls.push(request);
          return {
            ok: true,
            value: {
              ok: true,
              page: {
                path: "src/a.ts",
                revision: `${"e".repeat(39)}1`,
                source: "commit",
                offset: 41,
                lines: 2,
                text: "alpha\nbeta",
                eof: false,
                bytes: 3000,
                binary: false,
                kind: "text",
              },
            },
          };
        },
      },
      "s1",
      "17b6a55",
    );
    const page = await reader.read("src/a.ts", { offset: 41, limit: 200 });
    expect(calls).toEqual([
      { sessionId: "s1", hash: "17b6a55", path: "src/a.ts", offset: 41, limit: 200 },
    ]);
    expect(page).toEqual({ text: "alpha\nbeta", lines: 2, offset: 41, eof: false, source: "commit" });
  });

  it("omits paging fields the caller did not ask for", async () => {
    const calls: unknown[] = [];
    const reader = createGitPreviewReader(
      {
        show: async request => {
          calls.push(request);
          return { ok: true, value: { ok: true, page: { text: "hi", lines: 1, offset: 1, eof: true, binary: false, kind: "text" } } };
        },
      },
      "s1",
      "17b6a55",
    );
    await reader.read("a.txt", { limit: 200 });
    expect(calls).toEqual([{ sessionId: "s1", hash: "17b6a55", path: "a.txt", limit: 200 }]);
  });

  it("throws the business failure code for triage", async () => {
    const reader = createGitPreviewReader(
      { show: async () => ({ ok: true, value: { ok: false, error: { code: "not-found", message: "no such path" } } }) },
      "s1",
      "deadbeef",
    );
    await expect(reader.read("gone.txt", { limit: 40 })).rejects.toMatchObject({
      code: "not-found",
      message: "no such path",
    });
  });

  it("refuses a binary or submodule answer instead of paging it", async () => {
    const binary = createGitPreviewReader(
      {
        show: async () => ({
          ok: true,
          value: { ok: true, page: { text: "", lines: 0, offset: 1, eof: true, bytes: 9, binary: true, kind: "binary" } },
        }),
      },
      "s1",
      "17b6a55",
    );
    await expect(binary.read("x.png", { limit: 40 })).rejects.toMatchObject({ code: "git/binary" });
    const submodule = createGitPreviewReader(
      {
        show: async () => ({
          ok: true,
          value: { ok: true, page: { text: "", lines: 0, offset: 1, eof: true, bytes: 0, binary: false, kind: "submodule" } },
        }),
      },
      "s1",
      "17b6a55",
    );
    await expect(submodule.read("vendor/lib", { limit: 40 })).rejects.toMatchObject({ code: "git/submodule" });
  });

  it("carries the abort signal through to the face", async () => {
    const signals: (AbortSignal | undefined)[] = [];
    const reader = createGitPreviewReader(
      {
        show: async (_request, signal) => {
          signals.push(signal);
          return { ok: true, value: { ok: true, page: { text: "hi", lines: 1, offset: 1, eof: true, binary: false, kind: "text" } } };
        },
      },
      "s1",
      "17b6a55",
    );
    const controller = new AbortController();
    await reader.read("a.txt", { limit: 1 }, controller.signal);
    expect(signals).toEqual([controller.signal]);
  });

  it("keeps PreviewReadError for a malformed transport answer", async () => {
    const reader = createGitPreviewReader({ show: async () => null }, "s1", "17b6a55");
    await expect(reader.read("a.txt", { limit: 1 })).rejects.toBeInstanceOf(PreviewReadError);
  });
});

describe("outsideDocumentReader", () => {
  const WORKSPACE_TEXT = Array.from({ length: 450 }, (_, i) => `line-${String(i + 1)}`).join("\n");
  /** A reader whose workspace read refuses with the host's not-found envelope. */
  function refusingReader(calls: string[] = []) {
    return {
      async read(path: string) {
        calls.push(path);
        return { ok: false, error: { code: "workspace-file/not-found", message: `no entry at "${path}"` } };
      },
    };
  }

  it("falls back to the document channel for an absolute path and cuts the page", async () => {
    const calls: string[] = [];
    const opened: string[] = [];
    const reader = outsideDocumentReader(refusingReader(calls), async path => {
      opened.push(path);
      return { ok: true, text: WORKSPACE_TEXT } satisfies OpenResult;
    });
    const page = (await reader.read("/Users/lionad/.env.example", { limit: 200 })) as {
      text: string;
      lines: number;
      offset: number;
      eof: boolean;
      totalLines: number;
    };
    expect(calls).toEqual(["/Users/lionad/.env.example"]);
    expect(opened).toEqual(["/Users/lionad/.env.example"]);
    expect(page).toMatchObject({ offset: 1, lines: 200, eof: false, totalLines: 450 });
    expect(page.text.startsWith("line-1\n")).toBe(true);
    expect(page.text.endsWith("line-200")).toBe(true);
    expect(page.text.includes("\n\n")).toBe(false);
  });

  it("serves a later page with 1-based offsets and the eof marker", async () => {
    const reader = outsideDocumentReader(refusingReader(), async () => ({ ok: true, text: "a\nb\nc" }));
    const page = (await reader.read("/Users/lionad/.env.example", { offset: 2, limit: 200 })) as {
      text: string;
      lines: number;
      offset: number;
      eof: boolean;
      totalLines: number;
    };
    expect(page).toMatchObject({ text: "b\nc", offset: 2, lines: 2, eof: true, totalLines: 3 });
  });

  it("keeps the original refusal when the fallback fails too", async () => {
    const reader = outsideDocumentReader(refusingReader(), async () => ({
      ok: false,
      code: "io-error",
      message: "disk gone",
    }));
    await expect(reader.read("/Users/lionad/.env.example", { limit: 10 })).rejects.toMatchObject({
      code: "workspace-file/not-found",
    });
  });

  it("does not fall back for workspace-relative paths", async () => {
    const reader = outsideDocumentReader(refusingReader(), async () => ({ ok: true, text: "x" }));
    await expect(reader.read("src/a.ts", { limit: 10 })).rejects.toBeInstanceOf(PreviewReadError);
  });

  it("does not fall back when the refusal is not an outside-file refusal", async () => {
    const open = async (): Promise<OpenResult> => ({ ok: true, text: "x" });
    const denied = outsideDocumentReader(
      { async read() { return { ok: false, error: { code: "workspace-file/not-regular-file", message: "is a directory" } }; } },
      open,
    );
    await expect(denied.read("/Users/lionad", { limit: 10 })).rejects.toMatchObject({
      code: "workspace-file/not-regular-file",
    });
    const unknown = outsideDocumentReader(
      { async read() { throw new Error("socket"); } },
      open,
    );
    await expect(unknown.read("/Users/lionad/a.md", { limit: 10 })).rejects.toThrow("socket");
  });

  it("also falls back on the outside-workspace refusal", async () => {
    const opened: string[] = [];
    const reader = outsideDocumentReader(
      { async read(path: string) { return { ok: false, error: { code: "workspace-file/outside-workspace", message: "outside" } }; } },
      async path => {
        opened.push(path);
        return { ok: true, text: "whole" };
      },
    );
    const page = (await reader.read("/Users/lionad/.env", { limit: 10 })) as { text: string; lines: number; eof: boolean; totalLines: number };
    expect(opened).toEqual(["/Users/lionad/.env"]);
    expect(page).toMatchObject({ text: "whole", lines: 1, eof: true, totalLines: 1 });
  });

  it("passes a successful workspace read through untouched", async () => {
    const opened: string[] = [];
    const reader = outsideDocumentReader(
      { async read() { return { ok: true, value: { text: "host page", lines: 1, offset: 1, eof: true } }; } },
      async path => {
        opened.push(path);
        return { ok: true, text: "fallback" };
      },
    );
    const page = await reader.read("src/a.ts", { limit: 10 });
    expect(opened).toEqual([]);
    // The raw envelope passes through; the loader normalizes it downstream.
    expect(page).toMatchObject({ ok: true, value: { text: "host page", lines: 1, eof: true } });
  });

  it("passes reads through when no opener exists", async () => {
    const reader = outsideDocumentReader(refusingReader(), undefined);
    // No fallback face: the raw envelope travels on, for the loader to classify.
    const page = await reader.read("/Users/lionad/.env.example", { limit: 10 });
    expect(page).toMatchObject({ ok: false, error: { code: "workspace-file/not-found" } });
  });
});
