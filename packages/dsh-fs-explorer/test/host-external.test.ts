/**
 * The workspace channel's authorized external-listing endpoints.
 *
 * The host's own `workspaceFiles.list` refuses every directory whose resolved
 * location leaves the workspace, and a symlinked data directory is refused for
 * good. These endpoints are the consent door beside that refusal: the reader
 * clicks one button in the tree, the host records the grant per workspace, and
 * the listing then flows through here instead of through the workspace-scoped
 * gateway.
 *
 * What the tests protect is the shape of the consent, not the plumbing: a grant
 * covers its own subtree and nothing else, listing without a grant names the
 * target so the client can say what it is asking about, revocation removes
 * exactly the grants that cover the path, and a host without storage keeps
 * working with a run-scoped store instead of refusing.
 */
import { posix } from "node:path";

import { describe, expect, it, vi } from "vitest";

import {
  GRANT_DOMAIN_SPEC,
  GRANT_TABLE_NAME,
  grantExternalDirectory,
  listExternalDirectory,
  memoryGrantStore,
  openGrantStore,
  parseGrantRecord,
  revokeExternalDirectory,
  type ExternalDeps,
  type ExternalFsFace,
  type ExternalStore,
} from "../src/host/external.ts";
import type { FsDirEntryFace, FsTargetFace, WorkspaceExternalListResult } from "../src/host/types.ts";

function targetOf(path: string): FsTargetFace {
  return { targetKey: `tk:${path}`, displayPath: path };
}

/** Direct children per directory, as the backend's `listDir` would report. */
const CHILDREN: Readonly<Record<string, readonly FsDirEntryFace[]>> = {
  "/data": [
    { name: "run-24h-bot", type: "directory" },
    { name: "rules", type: "directory" },
    { name: "index.md", type: "file" },
    { name: "socket", type: "other" },
  ],
  "/data/run-24h-bot": [{ name: "datas.md", type: "file" }],
};

/**
 * A fake filesystem rooted at `/workspace`, with an outside `/data` tree.
 *
 * The row the reader sees is the workspace-relative name `datas`, and the real
 * backend's `resolve` follows that symlink, which is exactly why the workspace
 * gateway refuses it: containment runs on the resolved location. The fake
 * models the same link so the tests speak the real flow's language, and `..`
 * segments fold like a real backend, so the traversal cases stay containment
 * questions rather than string-prefix accidents.
 */
function fakeFs(): ExternalFsFace {
  return {
    resolve: vi.fn(async (path: string, opts?: { readonly cwd?: string }) => {
      const linked = path === "datas" ? "/data" : path.startsWith("datas/") ? `/data/${path.slice("datas/".length)}` : path;
      return targetOf(posix.resolve(opts?.cwd ?? "/workspace", linked));
    }),
    stat: vi.fn(async (target: FsTargetFace): Promise<{ version: string; type: "file" | "directory" } | undefined> => {
      const path = target.displayPath;
      if (path === "/workspace" || path === "/data" || path === "/data/run-24h-bot") {
        return { version: "v1", type: "directory" };
      }
      if (path === "/workspace/docs/a.md" || path === "/data/index.md") {
        return { version: "v1", type: "file" };
      }
      return undefined;
    }),
    contains: vi.fn((parent: FsTargetFace, child: FsTargetFace) => {
      const root = parent.displayPath.replace(/\/+$/u, "");
      return child.displayPath === root || child.displayPath.startsWith(`${root}/`);
    }),
    listDir: vi.fn(async (target: FsTargetFace) => CHILDREN[target.displayPath] ?? []),
    processPath: vi.fn((target: FsTargetFace) => target.displayPath),
  };
}

function deps(fs: ExternalFsFace = fakeFs()): ExternalDeps {
  return { fs, cwd: "/workspace" };
}

/** A memory-backed storage domain double, shaped like the host service. */
function fakeStorageDomain() {
  const tables = new Map<string, Map<string, unknown>>();
  return {
    open: vi.fn(async (_spec: unknown) => ({
      table: (name: string) => {
        let rows = tables.get(name);
        if (rows === undefined) {
          rows = new Map();
          tables.set(name, rows);
        }
        return {
          get: (key: string) => rows?.get(key),
          put: async (key: string, value: unknown) => {
            rows?.set(key, value);
          },
          delete: async (key: string) => {
            rows?.delete(key);
          },
          entries: rows?.entries() ?? (function* () {})(),
        };
      },
      close: async () => undefined,
    })),
  };
}

/** A store with one grant on the outside directory, as a previous consent left it. */
async function storeWithGrant(fs = fakeFs(), path = "/data"): Promise<ExternalStore> {
  const store = memoryGrantStore();
  const granted = await grantExternalDirectory(deps(fs), store, { path });
  expect(granted.ok).toBe(true);
  return store;
}

describe("grantExternalDirectory", () => {
  it("records the grant and answers the listing", async () => {
    const store = memoryGrantStore();
    const result = await grantExternalDirectory(deps(), store, { path: "datas" });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.target).toBe("/data");
    expect(result.listing.path).toBe("/data");
    // Backend order, untouched: sorting is the tree's job, not the wire's.
    expect(result.listing.entries).toEqual([
      { name: "run-24h-bot", kind: "directory" },
      { name: "rules", kind: "directory" },
      { name: "index.md", kind: "file" },
    ]);
    expect(result.listing.truncated).toBe(false);
  });

  it("refuses a path that resolves inside the workspace", async () => {
    const store = memoryGrantStore();
    const result = await grantExternalDirectory(deps(), store, { path: "docs" });
    expect(result).toEqual({
      ok: false,
      error: { code: "inside-workspace", message: expect.any(String) },
    });
  });

  it("refuses a target that does not exist", async () => {
    const store = memoryGrantStore();
    const result = await grantExternalDirectory(deps(), store, { path: "/data/gone" });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.error.code).toBe("not-found");
  });

  it("refuses a target that is a file", async () => {
    const store = memoryGrantStore();
    const result = await grantExternalDirectory(deps(), store, { path: "/data/index.md" });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.error.code).toBe("not-directory");
  });

  it("refuses a blank path", async () => {
    const store = memoryGrantStore();
    const result = await grantExternalDirectory(deps(), store, { path: "   " });
    expect(result).toEqual({ ok: false, error: { code: "io-error", message: expect.any(String) } });
  });
});

describe("listExternalDirectory", () => {
  it("answers needs-authorization with the target when no grant covers the path", async () => {
    const result = await listExternalDirectory(deps(), memoryGrantStore(), { path: "datas" });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.error.code).toBe("needs-authorization");
    expect(result.error.target).toBe("/data");
  });

  it("lists a directory whose ancestor carries the grant", async () => {
    const store = await storeWithGrant();
    const result = await listExternalDirectory(deps(), store, { path: "datas/run-24h-bot" });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.listing.entries).toEqual([{ name: "datas.md", kind: "file" }]);
  });

  it("refuses an inside path instead of answering it", async () => {
    const store = await storeWithGrant();
    const result = await listExternalDirectory(deps(), store, { path: "docs" });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.error.code).toBe("inside-workspace");
  });

  it("narrows children to files and directories and states the cut", async () => {
    const store = await storeWithGrant();
    const result = await listExternalDirectory(deps(), store, { path: "datas" });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.listing.entries.some(entry => entry.name === "socket")).toBe(false);
    expect(result.listing.entries).toHaveLength(3);
    expect(result.listing.truncated).toBe(false);
  });

  it("caps the listing and marks it truncated", async () => {
    const fs = fakeFs();
    fs.listDir = vi.fn(async () =>
      Array.from({ length: 700 }, (_, index) => ({ name: `f${String(index)}`, type: "file" as const })),
    );
    const store = await storeWithGrant(fs);
    const result = await listExternalDirectory(deps(fs), store, { path: "datas" });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.listing.entries).toHaveLength(500);
    expect(result.listing.truncated).toBe(true);
  });
});

describe("revokeExternalDirectory", () => {
  it("removes the grant that covers the path, so a later list needs authorization again", async () => {
    const store = await storeWithGrant();
    const revoked = await revokeExternalDirectory(deps(), store, { path: "datas/run-24h-bot" });
    expect(revoked).toEqual({ ok: true });
    const result = await listExternalDirectory(deps(), store, { path: "datas/run-24h-bot" });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.error.code).toBe("needs-authorization");
  });

  it("keeps a deeper grant that does not cover the revoked path", async () => {
    const store = await storeWithGrant();
    await grantExternalDirectory(deps(), store, { path: "/data/run-24h-bot" });
    await revokeExternalDirectory(deps(), store, { path: "datas" });
    const deep = await listExternalDirectory(deps(), store, { path: "datas/run-24h-bot" });
    expect(deep.ok).toBe(true);
  });

  it("answers ok when nothing covers the path", async () => {
    const store = memoryGrantStore();
    const result = await revokeExternalDirectory(deps(), store, { path: "datas" });
    expect(result).toEqual({ ok: true });
  });
});

describe("grant store", () => {
  it("persists through a storage domain, keyed by the workspace path", async () => {
    const domain = fakeStorageDomain();
    const store = await openGrantStore(domain as never);
    expect(store).not.toBeNull();
    if (store === null) return;
    await store.grant("/workspace", "/data");
    const grants = await store.list("/workspace");
    expect(grants.map(grant => grant.target)).toEqual(["/data"]);
    expect(grants[0]?.grantedAt).toEqual(expect.any(String));
    const fresh = await openGrantStore(domain as never);
    expect((await fresh?.list("/workspace"))?.map(grant => grant.target)).toEqual(["/data"]);
    await store.close();
  });

  it("answers null when the host has no storage domain", async () => {
    expect(await openGrantStore(undefined)).toBeNull();
  });

  it("keeps a run-scoped memory store working without a domain", async () => {
    const store = memoryGrantStore();
    await store.grant("/workspace", "/data");
    expect((await store.list("/workspace")).map(grant => grant.target)).toEqual(["/data"]);
    await store.revoke("/workspace", "/data");
    expect(await store.list("/workspace")).toEqual([]);
  });

  it("rejects a record this build cannot read", () => {
    expect(() => parseGrantRecord({ version: 2 })).toThrow();
    expect(() => parseGrantRecord({ version: 1, grants: [{ target: "" }] })).toThrow();
    expect(() => parseGrantRecord({ version: 1, grants: "all" })).toThrow();
    expect(parseGrantRecord({ version: 1, grants: [{ target: "/data", grantedAt: "2026-01-01" }] })).toEqual({
      version: 1,
      grants: [{ target: "/data", grantedAt: "2026-01-01" }],
    });
  });

  it("declares the access domain next to the bookmark domain", () => {
    expect(GRANT_DOMAIN_SPEC.name).toBe("dsh_fs_explorer_access");
    expect(GRANT_DOMAIN_SPEC.version).toBe(1);
    expect(GRANT_DOMAIN_SPEC.invalidRecords).toBe("backup-and-skip");
    expect(GRANT_TABLE_NAME).toBe("grants");
    expect(GRANT_DOMAIN_SPEC.tables[GRANT_TABLE_NAME]?.valueSchema.parse).toBe(parseGrantRecord);
  });
});

describe("type contract", () => {
  it("carries the target on a needs-authorization failure", () => {
    const failure: WorkspaceExternalListResult = {
      ok: false,
      error: { code: "needs-authorization", message: "", target: "/data" },
    };
    expect(failure.ok).toBe(false);
  });
});
