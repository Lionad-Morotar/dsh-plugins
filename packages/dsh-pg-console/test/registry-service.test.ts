/**
 * The registry service: the two-layer model, the masked reads and the cascade.
 *
 * These are the product rules ticket 04 pinned, stated over a store the suite
 * can seed: a stored password never appears in a read, an env reference is
 * validated when it is saved, a binding resolves override → workspace → none,
 * and deleting an entry takes its history, its session defaults, its bindings
 * and its overrides with it.
 */
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createRegistryService, type RegistryHooks } from "../src/host/registry.ts";
import { createMemoryStore, openFileStore, type RegistryStore } from "../src/host/storage.ts";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "pgc-registry-"));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

function createService(options: { store?: RegistryStore; workspaces?: Record<string, string>; release?: RegistryHooks["releaseEntry"] } = {}) {
  const store = options.store ?? createMemoryStore();
  const workspaces = options.workspaces ?? { "session-a": "/work/a", "session-b": "/work/b" };
  const release = options.release ?? ((): { executions: number; sqlSessions: number } => ({ executions: 0, sqlSessions: 0 }));
  let counter = 0;
  const service = createRegistryService({
    store,
    hooks: {
      resolveWorkspace: async sessionId => workspaces[sessionId],
      releaseEntry: release,
    },
    newId: () => `id-${String(++counter)}`,
  });
  return { service, store };
}

async function withInstance(service: ReturnType<typeof createService>["service"], envFile?: string) {
  const saved = await service.saveInstance({
    label: "local",
    host: "127.0.0.1",
    port: 15432,
    user: "appuser",
    ssl: "prefer",
    ...(envFile === undefined
      ? { credential: { kind: "inline" as const, password: "s3cret" } }
      : { credential: { kind: "env" as const, file: envFile } }),
  });
  if (!saved.ok) throw new Error("instance save failed");
  return saved.instance;
}

/** A file-tier store seeded with the document shape the later slices will write. */
async function seededFileStore(extra: { history?: Record<string, unknown>; sessionConfig?: Record<string, unknown> } = {}): Promise<{
  store: RegistryStore;
  path: string;
}> {
  const path = join(root, "registry.json");
  await writeFile(
    path,
    JSON.stringify(
      {
        version: 1,
        instances: [
          {
            id: "inst",
            label: "local",
            host: "127.0.0.1",
            port: 15432,
            user: "appuser",
            ssl: "prefer",
            credential: { kind: "inline", password: "pw" },
          },
        ],
        entries: [{ id: "entry", instanceId: "inst", database: "appdb", readOnly: true }],
        bindings: { "/work/a": "entry" },
        history: extra.history ?? {},
        sessionConfig: extra.sessionConfig ?? {},
      },
      null,
      2,
    ),
    "utf8",
  );
  return { store: await openFileStore(path), path };
}

describe("instances", () => {
  it("masks an inline password on every read and on the save answer", async () => {
    const { service } = createService();
    const instance = await withInstance(service);
    expect(instance.credential).toEqual({ kind: "inline", hasPassword: true });
    const registry = await service.read();
    expect(JSON.stringify(registry)).not.toContain("s3cret");
    expect(registry.instances[0]?.credential).toEqual({ kind: "inline", hasPassword: true });
  });

  it("validates an env reference when it is saved, and reports hasPassword from the file", async () => {
    const file = join(root, "app.env");
    await writeFile(file, "DATABASE_URL=postgresql://appuser:pw@localhost:15432/appdb\n", "utf8");
    const { service } = createService();
    const instance = await withInstance(service, file);
    expect(instance.credential).toMatchObject({ kind: "env", file, key: "DATABASE_URL", hasPassword: true });
    expect(JSON.stringify(instance)).not.toContain("pw");
  });

  it("refuses to save an env reference whose key is missing", async () => {
    const file = join(root, "empty.env");
    await writeFile(file, "OTHER=postgresql://u:p@h:5432/d\n", "utf8");
    const { service } = createService();
    const answer = await service.saveInstance({
      label: "x",
      host: "h",
      user: "u",
      credential: { kind: "env", file, key: "DATABASE_URL" },
    });
    expect(answer.ok).toBe(false);
    if (!answer.ok) expect(answer.error).toMatchObject({ kind: "gateway", code: "env-parse-failed" });
  });

  it("keeps the stored credential when an edit omits it", async () => {
    const { service } = createService();
    const instance = await withInstance(service);
    const renamed = await service.saveInstance({ id: instance.id, label: "renamed", host: "127.0.0.1", user: "appuser" });
    expect(renamed.ok).toBe(true);
    if (renamed.ok) {
      expect(renamed.instance.label).toBe("renamed");
      expect(renamed.instance.credential).toEqual({ kind: "inline", hasPassword: true });
    }
    const target = await service.instanceRecord(instance.id);
    expect(target?.credential).toEqual({ kind: "inline", password: "s3cret" });
  });

  it("answers instance-not-found for an edit of an id that does not exist", async () => {
    const { service } = createService();
    const answer = await service.saveInstance({
      id: "ghost",
      label: "x",
      host: "h",
      user: "u",
      credential: { kind: "inline", password: "" },
    });
    expect(answer.ok).toBe(false);
    if (!answer.ok) expect(answer.error).toMatchObject({ code: "instance-not-found" });
  });
});

describe("entries and the cascade", () => {
  it("requires an existing instance, and an edit requires an existing entry", async () => {
    const { service } = createService();
    const missingInstance = await service.saveEntry({ instanceId: "ghost", database: "appdb" });
    expect(missingInstance.ok).toBe(false);
    if (!missingInstance.ok) expect(missingInstance.error).toMatchObject({ code: "instance-not-found" });

    await withInstance(service);
    const missingEntry = await service.saveEntry({ id: "ghost", instanceId: "id-1", database: "appdb" });
    expect(missingEntry.ok).toBe(false);
    if (!missingEntry.ok) expect(missingEntry.error).toMatchObject({ code: "entry-not-found" });
  });

  it("deletes the entry with its history, session defaults, bindings and overrides, and reports the counts", async () => {
    const release = vi.fn(() => ({ executions: 2, sqlSessions: 1 }));
    const { store } = await seededFileStore({
      history: { entry: { version: 1, items: [{ id: "h1" }, { id: "h2" }] } },
      sessionConfig: { entry: { version: 1, gucs: { search_path: "public" } } },
    });
    const { service } = createService({ store, release });
    await service.setOverride("session-a", "entry");

    const answer = await service.deleteEntry("entry");
    expect(answer).toEqual({
      ok: true,
      cascaded: { history: 2, sessionConfig: 1 },
      released: { executions: 2, sqlSessions: 1 },
    });
    expect(release).toHaveBeenCalledWith("entry");
    const registry = await service.read();
    expect(registry.entries).toEqual([]);
    // The binding pointed at the deleted entry and the override did too; the
    // session now resolves to nothing rather than to a ghost id.
    expect(await service.resolveBinding("session-a")).toMatchObject({ entryId: null, source: "none" });
  });

  it("cascades an instance delete over its entries and reports their records", async () => {
    const { store } = await seededFileStore({
      history: { entry: { version: 1, items: [{ id: "h1" }] } },
      sessionConfig: { entry: { version: 1, gucs: { role: "r" } } },
    });
    const { service } = createService({ store });
    const answer = await service.deleteInstance("inst");
    expect(answer).toEqual({ ok: true, cascaded: { entries: 1, history: 1, sessionConfig: 1 } });
    const registry = await service.read();
    expect(registry.instances).toEqual([]);
    expect(registry.entries).toEqual([]);
    expect(registry.bindings).toEqual([]);
  });

  it("answers entry-not-found rather than silently doing nothing", async () => {
    const { service } = createService();
    const answer = await service.deleteEntry("ghost");
    expect(answer.ok).toBe(false);
    if (!answer.ok) expect(answer.error).toMatchObject({ code: "entry-not-found" });
  });
});

describe("bindings", () => {
  it("resolves override, then the workspace default, then none", async () => {
    const { service } = createService();
    await withInstance(service);
    const a = await service.saveEntry({ instanceId: "id-1", database: "a" });
    const b = await service.saveEntry({ instanceId: "id-1", database: "b" });
    if (!a.ok || !b.ok) throw new Error("entry save failed");

    expect(await service.resolveBinding("session-a")).toMatchObject({ entryId: null, source: "none", workspacePath: "/work/a" });
    await service.setBinding("session-a", a.entry.id);
    expect(await service.resolveBinding("session-a")).toMatchObject({ entryId: a.entry.id, source: "workspace" });
    expect(await service.resolveBinding("session-b")).toMatchObject({ entryId: null, source: "none", workspacePath: "/work/b" });

    await service.setOverride("session-a", b.entry.id);
    expect(await service.resolveBinding("session-a")).toMatchObject({ entryId: b.entry.id, source: "override" });

    await service.setOverride("session-a", null);
    expect(await service.resolveBinding("session-a")).toMatchObject({ entryId: a.entry.id, source: "workspace" });
  });

  it("answers no-session for an unknown session instead of failing", async () => {
    const { service } = createService();
    expect(await service.resolveBinding("nobody")).toEqual({
      ok: true,
      entryId: null,
      source: "none",
      workspacePath: null,
      reason: "no-session",
    });
  });

  it("refuses a binding to an entry that does not exist, and a set from a session without a workspace", async () => {
    const { service } = createService();
    await withInstance(service);
    const ghost = await service.setBinding("session-a", "ghost");
    expect(ghost.ok).toBe(false);
    if ("error" in ghost) expect(ghost.error).toMatchObject({ code: "entry-not-found" });

    const entry = await service.saveEntry({ instanceId: "id-1", database: "a" });
    if (!entry.ok) throw new Error("entry save failed");
    const noWorkspace = await service.setBinding("nobody", entry.entry.id);
    expect(noWorkspace).toMatchObject({ ok: false, protocol: expect.stringContaining("workspace") });
  });

  it("falls back to the workspace default when the override's entry is deleted", async () => {
    const { service } = createService();
    await withInstance(service);
    const a = await service.saveEntry({ instanceId: "id-1", database: "a" });
    const b = await service.saveEntry({ instanceId: "id-1", database: "b" });
    if (!a.ok || !b.ok) throw new Error("entry save failed");
    await service.setBinding("session-a", a.entry.id);
    await service.setOverride("session-a", b.entry.id);
    await service.deleteEntry(b.entry.id);
    expect(await service.resolveBinding("session-a")).toMatchObject({ entryId: a.entry.id, source: "workspace" });
  });
});

describe("connection targets", () => {
  it("uses the stored password for an inline credential", async () => {
    const { service } = createService();
    const instance = await withInstance(service);
    const record = await service.instanceRecord(instance.id);
    if (record === undefined) throw new Error("instance missing");
    expect(await service.connectionTarget(record, "appdb")).toEqual({
      host: "127.0.0.1",
      port: 15432,
      user: "appuser",
      password: "s3cret",
      database: "appdb",
      ssl: "prefer",
    });
  });

  it("resolves an env reference at dial time and reports the failure when it drifts", async () => {
    const file = join(root, "app.env");
    await writeFile(file, "DATABASE_URL=postgresql://appuser:pw@localhost:15432/appdb\n", "utf8");
    const { service } = createService();
    const instance = await withInstance(service, file);
    const record = await service.instanceRecord(instance.id);
    if (record === undefined) throw new Error("instance missing");
    expect(await service.connectionTarget(record)).toMatchObject({ password: "pw", database: "appdb" });

    await writeFile(file, "OTHER=postgresql://u:p@h:5432/d\n", "utf8");
    const drifted = await service.connectionTarget(record);
    expect(drifted).toMatchObject({ ok: false });
    if ("ok" in drifted) expect(drifted.error).toMatchObject({ kind: "gateway", code: "env-parse-failed" });
  });
});

describe("the orphan sweep", () => {
  it("runs before the first operation and drops records for missing entries", async () => {
    const { store, path } = await seededFileStore({
      history: { entry: { version: 1, items: [] }, gone: { version: 1, items: [] } },
      sessionConfig: { gone: { version: 1, gucs: { role: "r" } } },
    });
    const { service } = createService({ store });
    await service.read();
    const document = JSON.parse(await readFile(path, "utf8")) as {
      history: Record<string, unknown>;
      sessionConfig: Record<string, unknown>;
    };
    expect(Object.keys(document.history)).toEqual(["entry"]);
    expect(Object.keys(document.sessionConfig)).toEqual([]);
  });
});
