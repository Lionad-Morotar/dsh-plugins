/**
 * The A/B endpoint groups as a pure function.
 *
 * Eleven endpoints, their success envelopes, their domain errors and the
 * protocol boundary are asserted here without a server: `handleRequest` is the
 * wire contract, and this suite is what keeps a status code or an envelope from
 * drifting while the client half is written against it. The adapter test at the
 * end covers the only part that is not pure (body size and JSON writing).
 */
import { Readable } from "node:stream";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { readEnvCandidates, resolveEnvReference } from "../src/host/env.ts";
import { createRegistryService } from "../src/host/registry.ts";
import {
  handleRequest,
  registerPgConsoleRoutes,
  type ConnTarget,
  type PgConsoleRouteDeps,
  type RouteRequest,
  type WebServerFace,
} from "../src/host/routes.ts";
import { createMemoryStore } from "../src/host/storage.ts";
import { unusedPerfService } from "./support/perf-stub.ts";
import { unusedHistoryService } from "./support/history-stub.ts";
import { unusedSessionService } from "./support/session-stub.ts";
import { unusedWriteService } from "./support/write-stub.ts";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "pgc-routes-"));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

interface Harness {
  readonly deps: PgConsoleRouteDeps;
  readonly probe: ReturnType<typeof vi.fn>;
  readonly listDatabases: ReturnType<typeof vi.fn>;
}

function createHarness(): Harness {
  const workspaces: Record<string, string> = { "session-a": "/work/a", "session-b": "/work/b" };
  let counter = 0;
  const registry = createRegistryService({
    store: createMemoryStore(),
    hooks: {
      resolveWorkspace: async sessionId => workspaces[sessionId],
      releaseEntry: () => ({ executions: 0, sqlSessions: 0 }),
    },
    newId: () => `id-${String(++counter)}`,
  });
  const probe = vi.fn(async (target: ConnTarget) => ({
    ok: true,
    body: { ok: true, serverVersion: "16.14", target },
  }));
  const listDatabases = vi.fn(async () => ({
    ok: true,
    body: {
      ok: true,
      maintenanceDb: "postgres",
      databases: [{ name: "appdb" }, { name: "postgres" }],
    },
  }));
  const deps: PgConsoleRouteDeps = {
    registry,
    perf: unusedPerfService(),
    session: unusedSessionService(),
    history: unusedHistoryService(),
    // The A/B suites never call the introspection routes; an explicit stub
    // keeps the dependency honest without dragging a fake driver in.
    introspect: {
      schema: async query => ({
        ok: true,
        version: "test",
        scope: query.scope,
        domain: "tree",
        data: { tables: [], columns: [], constraints: [], indexes: [], functions: [], enums: [], sequences: [], triggers: [], types: [] },
      }),
      ddl: async query => ({
        ok: true,
        ddl: `-- ${query.name}`,
        source: "reconstructed",
        object: { kind: query.kind, schema: query.schema, name: query.name },
      }),
    },
    envCandidates: readEnvCandidates,
    resolveEnv: resolveEnvReference,
    probe,
    listDatabases,
    // The D group is exercised in its own suites; this one only needs the
    // dependency to exist so the A/B contract stays the subject here.
    execute: async () => ({ ok: true, body: { ok: true, executionId: "x", results: [], durationMs: 0 } }),
    cell: async () => ({ ok: true, body: { ok: true, value: null } }),
    fetch: async () => ({ ok: true, body: { ok: true, rows: [], hasMore: false } }),
    cancel: async () => ({ ok: true, accepted: false }),
    release: async () => ({ ok: true, alreadyReleased: true }),
    executionExists: () => false,
    write: unusedWriteService(),
    version: "0.1.0",
  };
  return { deps, probe, listDatabases };
}

function call(deps: PgConsoleRouteDeps, method: string, path: string, body?: unknown): Promise<{ status: number; body: unknown }> {
  const request: RouteRequest = { method, url: `/pg-console/api/${path}`, ...(body === undefined ? {} : { body }) };
  return handleRequest(deps, request);
}

async function saveInstance(deps: PgConsoleRouteDeps, extra: Record<string, unknown> = {}) {
  const answer = await call(deps, "POST", "instance/save", {
    label: "local",
    host: "127.0.0.1",
    port: 15432,
    user: "appuser",
    credential: { kind: "inline", password: "s3cret" },
    ...extra,
  });
  return answer;
}

async function saveEntry(deps: PgConsoleRouteDeps, instanceId: string, database = "appdb") {
  return await call(deps, "POST", "entry/save", { instanceId, database });
}

describe("health and the registry", () => {
  it("answers the health probe with the package version", async () => {
    const { deps } = createHarness();
    expect(await call(deps, "GET", "health")).toEqual({ status: 200, body: { ok: true, version: "0.1.0" } });
  });

  it("lists instances, entries, bindings and the storage tier, with the password masked", async () => {
    const { deps } = createHarness();
    const saved = await saveInstance(deps);
    const instanceId = (saved.body as { instance: { id: string } }).instance.id;
    await saveEntry(deps, instanceId);
    const answer = await call(deps, "GET", "registry");
    expect(answer.status).toBe(200);
    const body = answer.body as { ok: boolean; storage: string; instances: unknown[]; entries: unknown[] };
    expect(body.ok).toBe(true);
    expect(body.storage).toBe("memory");
    expect(body.instances).toHaveLength(1);
    expect(body.entries).toHaveLength(1);
    expect(JSON.stringify(answer.body)).not.toContain("s3cret");
    expect((body.instances[0] as { credential: unknown }).credential).toEqual({ kind: "inline", hasPassword: true });
  });
});

describe("A 组：注册表与绑定", () => {
  it("saves, edits and deletes an instance, reporting the entry cascade", async () => {
    const { deps } = createHarness();
    const created = await saveInstance(deps);
    expect(created.status).toBe(200);
    const instance = (created.body as { instance: { id: string; credential: unknown } }).instance;
    expect(instance.credential).toEqual({ kind: "inline", hasPassword: true });

    const edited = await saveInstance(deps, { id: instance.id, label: "renamed" });
    expect((edited.body as { instance: { label: string } }).instance.label).toBe("renamed");

    await saveEntry(deps, instance.id);
    const deleted = await call(deps, "POST", "instance/delete", { id: instance.id });
    expect(deleted).toEqual({ status: 200, body: { ok: true, cascaded: { entries: 1, history: 0, sessionConfig: 0 } } });
  });

  it("refuses a new instance without a credential as a protocol error", async () => {
    const { deps } = createHarness();
    const answer = await call(deps, "POST", "instance/save", { label: "x", host: "h", user: "u" });
    expect(answer.status).toBe(400);
  });

  it("saves an entry and cascades its delete with released counts", async () => {
    const { deps } = createHarness();
    const instance = (await saveInstance(deps)).body as { instance: { id: string } };
    const entry = await saveEntry(deps, instance.instance.id);
    expect(entry.status).toBe(200);
    const entryId = (entry.body as { entry: { id: string; readOnly: boolean } }).entry;
    expect(entryId.readOnly).toBe(false);
    const deleted = await call(deps, "POST", "entry/delete", { id: entryId.id });
    expect(deleted).toEqual({
      status: 200,
      body: { ok: true, cascaded: { history: 0, sessionConfig: 0 }, released: { executions: 0, sqlSessions: 0 } },
    });
  });

  it("answers a domain error for an entry whose instance is gone", async () => {
    const { deps } = createHarness();
    const answer = await saveEntry(deps, "ghost");
    expect(answer.status).toBe(200);
    expect(answer.body).toMatchObject({ ok: false, error: { kind: "gateway", code: "instance-not-found" } });
  });

  it("resolves a binding: none → workspace → override → cleared", async () => {
    const { deps } = createHarness();
    const instance = (await saveInstance(deps)).body as { instance: { id: string } };
    const a = (await saveEntry(deps, instance.instance.id, "a")).body as { entry: { id: string } };
    const b = (await saveEntry(deps, instance.instance.id, "b")).body as { entry: { id: string } };

    expect((await call(deps, "GET", "binding/resolve?sessionId=session-a")).body).toMatchObject({
      ok: true,
      entryId: null,
      source: "none",
      workspacePath: "/work/a",
    });
    const set = await call(deps, "POST", "binding/set", { sessionId: "session-a", entryId: a.entry.id });
    expect(set).toEqual({ status: 200, body: { ok: true, workspacePath: "/work/a", entryId: a.entry.id } });
    expect((await call(deps, "GET", "binding/resolve?sessionId=session-a")).body).toMatchObject({ source: "workspace" });

    await call(deps, "POST", "binding/override", { sessionId: "session-a", entryId: b.entry.id });
    expect((await call(deps, "GET", "binding/resolve?sessionId=session-a")).body).toMatchObject({
      source: "override",
      entryId: b.entry.id,
    });
    await call(deps, "POST", "binding/override", { sessionId: "session-a", entryId: null });
    expect((await call(deps, "GET", "binding/resolve?sessionId=session-a")).body).toMatchObject({
      source: "workspace",
      entryId: a.entry.id,
    });
  });

  it("answers no-session for an unknown session and refuses a binding set without a workspace", async () => {
    const { deps } = createHarness();
    expect((await call(deps, "GET", "binding/resolve?sessionId=nobody")).body).toMatchObject({
      ok: true,
      entryId: null,
      source: "none",
      reason: "no-session",
    });
    const instance = (await saveInstance(deps)).body as { instance: { id: string } };
    const entry = (await saveEntry(deps, instance.instance.id)).body as { entry: { id: string } };
    const answer = await call(deps, "POST", "binding/set", { sessionId: "nobody", entryId: entry.entry.id });
    expect(answer.status).toBe(400);
  });
});

describe("B 组：发现与探针", () => {
  it("lists env candidates without the value or password", async () => {
    const file = join(root, "app.env");
    await writeFile(file, "DATABASE_URL=postgresql://appuser:topsecret@localhost:15432/appdb\n", "utf8");
    const { deps } = createHarness();
    const answer = await call(deps, "POST", "env/candidates", { file });
    expect(answer).toMatchObject({
      status: 200,
      body: {
        ok: true,
        candidates: [{ key: "DATABASE_URL", host: "localhost", port: 15432, database: "appdb", user: "appuser", hasPassword: true }],
      },
    });
    expect(JSON.stringify(answer.body)).not.toContain("topsecret");
  });

  it("answers env-file-not-found as a domain error", async () => {
    const { deps } = createHarness();
    const answer = await call(deps, "POST", "env/candidates", { file: join(root, "missing.env") });
    expect(answer.status).toBe(200);
    expect(answer.body).toMatchObject({ ok: false, error: { kind: "gateway", code: "env-file-not-found" } });
  });

  it("probes a saved instance by id, and an unsaved one from the form", async () => {
    const { deps, probe } = createHarness();
    const instance = (await saveInstance(deps)).body as { instance: { id: string } };
    const saved = await call(deps, "POST", "probe", { instanceId: instance.instance.id, database: "appdb" });
    expect(saved.status).toBe(200);
    expect((saved.body as { ok: boolean }).ok).toBe(true);
    expect(probe).toHaveBeenCalledWith(expect.objectContaining({ host: "127.0.0.1", password: "s3cret", database: "appdb" }), "appdb", {});

    const inline = await call(deps, "POST", "probe", {
      instance: { host: "db.example.com", port: 5433, user: "u", credential: { kind: "inline", password: "pw" }, ssl: "require" },
    });
    expect(inline.status).toBe(200);
    expect(probe).toHaveBeenLastCalledWith(expect.objectContaining({ host: "db.example.com", ssl: "require" }), undefined, {});
  });

  it("passes a PostgreSQL credential rejection through as a pg error", async () => {
    const { deps: base } = createHarness();
    const deps: PgConsoleRouteDeps = {
      ...base,
      probe: async () => ({
        ok: false,
        body: { ok: false, error: { kind: "pg" as const, sqlState: "28P01", message: "password authentication failed" } },
      }),
    };
    const answer = await call(deps, "POST", "probe", {
      instance: { host: "h", user: "u", credential: { kind: "inline", password: "wrong" } },
    });
    expect(answer).toEqual({
      status: 200,
      body: { ok: false, error: { kind: "pg", sqlState: "28P01", message: "password authentication failed" } },
    });
  });

  it("answers instance-not-found for a probe or listing of an unknown instance", async () => {
    const { deps } = createHarness();
    const probed = await call(deps, "POST", "probe", { instanceId: "ghost" });
    expect(probed.body).toMatchObject({ ok: false, error: { code: "instance-not-found" } });
    const listed = await call(deps, "GET", "databases?instanceId=ghost");
    expect(listed.body).toMatchObject({ ok: false, error: { code: "instance-not-found" } });
  });

  it("lists databases through the maintenance database", async () => {
    const { deps, listDatabases } = createHarness();
    const instance = (await saveInstance(deps)).body as { instance: { id: string } };
    const answer = await call(deps, "GET", `databases?instanceId=${instance.instance.id}`);
    expect(answer).toEqual({
      status: 200,
      body: { ok: true, maintenanceDb: "postgres", databases: [{ name: "appdb" }, { name: "postgres" }] },
    });
    expect(listDatabases).toHaveBeenCalledTimes(1);
  });

  it("resolves an env credential for a saved instance at probe time", async () => {
    const file = join(root, "app.env");
    await writeFile(file, "DATABASE_URL=postgresql://appuser:pw@localhost:15432/appdb\n", "utf8");
    const { deps, probe } = createHarness();
    const instance = (await saveInstance(deps, { credential: { kind: "env", file } })).body as { instance: { id: string } };
    const answer = await call(deps, "POST", "probe", { instanceId: instance.instance.id });
    expect(answer.status).toBe(200);
    expect(probe).toHaveBeenCalledWith(expect.objectContaining({ password: "pw" }), undefined, {});

    await writeFile(file, "OTHER=postgresql://u:p@h:5432/d\n", "utf8");
    const drifted = await call(deps, "POST", "probe", { instanceId: instance.instance.id });
    expect(drifted.body).toMatchObject({ ok: false, error: { code: "env-parse-failed" } });
  });
});

describe("the protocol boundary", () => {
  it("answers 404 for an unknown suffix and 405 for a known one with the wrong method", async () => {
    const { deps } = createHarness();
    expect((await call(deps, "GET", "nope")).status).toBe(404);
    expect((await call(deps, "POST", "registry")).status).toBe(405);
    expect((await call(deps, "GET", "probe")).status).toBe(405);
  });

  it("answers 400 for missing required fields and query parameters", async () => {
    const { deps } = createHarness();
    expect((await call(deps, "POST", "instance/save", {})).status).toBe(400);
    expect((await call(deps, "POST", "entry/save", {})).status).toBe(400);
    expect((await call(deps, "POST", "entry/delete", {})).status).toBe(400);
    expect((await call(deps, "GET", "binding/resolve")).status).toBe(400);
    expect((await call(deps, "POST", "binding/override", {})).status).toBe(400);
    expect((await call(deps, "GET", "databases")).status).toBe(400);
    expect((await call(deps, "POST", "env/candidates", {})).status).toBe(400);
    expect((await call(deps, "POST", "probe", {})).status).toBe(400);
  });

  it("folds a thrown dependency into a 500 instead of leaking it", async () => {
    const { deps: base } = createHarness();
    const deps: PgConsoleRouteDeps = {
      ...base,
      registry: {
        ...base.registry,
        read: async () => {
          throw new Error("store exploded");
        },
      },
    };
    const answer = await call(deps, "GET", "registry");
    expect(answer.status).toBe(500);
    expect(answer.body).toMatchObject({ error: { kind: "protocol", message: "store exploded" } });
  });
});

describe("the transport adapter", () => {
  it("refuses a body over the cap with 413 and writes JSON otherwise", async () => {
    const { deps } = createHarness();
    const handler = (() => {
      let captured: ((req: unknown, res: unknown) => void | Promise<void>) | undefined;
      const webServer: WebServerFace = {
        register(route) {
          expect(route.kind).toBe("prefix");
          expect(route.path).toBe("/pg-console/api");
          captured = route.handler as unknown as (req: unknown, res: unknown) => void | Promise<void>;
          return () => undefined;
        },
      };
      registerPgConsoleRoutes(webServer, deps);
      return captured;
    })();
    if (handler === undefined) throw new Error("routes were not registered");

    interface FakeResponse {
      status?: number;
      body?: unknown;
      writeHead(status: number): void;
      end(text: string): void;
    }
    const response = (): FakeResponse => ({
      writeHead(status: number) {
        this.status = status;
      },
      end(text: string) {
        this.body = JSON.parse(text) as unknown;
      },
    });

    const tooLarge = Readable.from([Buffer.alloc(1024 * 1024 + 1, 0x20)]);
    Object.assign(tooLarge, { method: "POST", url: "/pg-console/api/instance/save" });
    const largeResponse = response();
    await handler(tooLarge, largeResponse);
    expect(largeResponse.status).toBe(413);

    const ok = Readable.from([Buffer.from(JSON.stringify({ label: "x", host: "h", user: "u", credential: { kind: "inline", password: "p" } }))]);
    Object.assign(ok, { method: "POST", url: "/pg-console/api/instance/save" });
    const okResponse = response();
    await handler(ok, okResponse);
    expect(okResponse.status).toBe(200);
    expect(okResponse.body).toMatchObject({ ok: true });

    const notJson = Readable.from([Buffer.from("{nope")]);
    Object.assign(notJson, { method: "POST", url: "/pg-console/api/instance/save" });
    const badResponse = response();
    await handler(notJson, badResponse);
    expect(badResponse.status).toBe(400);
  });
});
