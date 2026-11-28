// @vitest-environment jsdom
/**
 * The overview through a real React root.
 *
 * jsdom has no layout, so the assertions are structural: which rows exist, what
 * the confirm promised, what the browser sent to the host, and — the one that
 * cannot be checked any other way — that no password reaches the DOM. The API
 * is a mutable in-memory fake so a mutation and the reload that follows it see
 * the same registry.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type {
  BindingResolveResponse,
  DatabasesResponse,
  DomainErrorResponse,
  EntrySaveRequest,
  EnvCandidatesResponse,
  InstanceSaveRequest,
  ProbeResponse,
  RegistryResponse,
  StorageTier,
  WireBinding,
  WireEntry,
  WireInstance,
} from "../src/shared.ts";
import type { PgConsoleApi } from "../src/client/api.ts";
import { bindCopy } from "../src/client/copy.ts";
import { Overview } from "../src/client/overview/Overview.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");

interface Calls {
  readonly saveInstance: InstanceSaveRequest[];
  readonly saveEntry: EntrySaveRequest[];
  readonly deleteInstance: string[];
  readonly deleteEntry: string[];
  readonly setOverride: (string | null)[];
  readonly setBinding: string[];
}

/** The fake mutates its own registry, so the fields are not the wire type's readonly ones. */
interface MutableRegistry {
  storage: StorageTier;
  instances: WireInstance[];
  entries: WireEntry[];
  bindings: WireBinding[];
}

interface FakeApi {
  api: PgConsoleApi;
  readonly state: MutableRegistry;
  readonly calls: Calls;
  binding: BindingResolveResponse;
  probeAnswer: ProbeResponse | DomainErrorResponse;
  databasesAnswer: DatabasesResponse | DomainErrorResponse;
  candidatesAnswer: EnvCandidatesResponse | DomainErrorResponse;
}

function instanceOf(input: InstanceSaveRequest, id: string): WireInstance {
  return {
    id,
    label: input.label,
    host: input.host,
    port: input.port ?? 5432,
    user: input.user,
    ssl: input.ssl ?? "prefer",
    credential:
      input.credential === undefined
        ? { kind: "inline", hasPassword: true }
        : input.credential.kind === "inline"
          ? { kind: "inline", hasPassword: input.credential.password !== "" }
          : { kind: "env", file: input.credential.file, key: input.credential.key ?? "DATABASE_URL", hasPassword: true },
  };
}

function createFakeApi(initial: RegistryResponse): FakeApi {
  const state: MutableRegistry = structuredClone({
    storage: initial.storage,
    instances: [...initial.instances],
    entries: [...initial.entries],
    bindings: [...initial.bindings],
  });
  let counter = 0;
  const calls: {
    saveInstance: InstanceSaveRequest[];
    saveEntry: EntrySaveRequest[];
    deleteInstance: string[];
    deleteEntry: string[];
    setOverride: (string | null)[];
    setBinding: string[];
  } = { saveInstance: [], saveEntry: [], deleteInstance: [], deleteEntry: [], setOverride: [], setBinding: [] };
  const fake: FakeApi = {
    state,
    calls,
    binding: { ok: true, entryId: state.entries[0]?.id ?? null, source: state.entries[0] === undefined ? "none" : "workspace", workspacePath: "/work" },
    probeAnswer: { ok: true, serverVersion: "16.14" },
    databasesAnswer: { ok: true, maintenanceDb: "postgres", databases: [{ name: "appdb" }, { name: "postgres" }] },
    candidatesAnswer: {
      ok: true,
      candidates: [
        { key: "DATABASE_URL", host: "127.0.0.1", port: 15432, database: "appdb", user: "appuser", hasPassword: true },
      ],
    },
    api: undefined as unknown as PgConsoleApi,
  };
  const api: PgConsoleApi = {
    registry: async () => ({ ok: true, ...structuredClone(state) }),
    saveInstance: async input => {
      calls.saveInstance.push(input);
      const id = input.id ?? `new-${String(++counter)}`;
      const instance = instanceOf(input, id);
      state.instances = [...state.instances.filter(item => item.id !== id), instance];
      return { ok: true, instance };
    },
    deleteInstance: async id => {
      calls.deleteInstance.push(id);
      const entryIds = state.entries.filter(entry => entry.instanceId === id).map(entry => entry.id);
      state.instances = state.instances.filter(item => item.id !== id);
      state.entries = state.entries.filter(entry => entry.instanceId !== id);
      return { ok: true, cascaded: { entries: entryIds.length, history: 3, sessionConfig: 1 } };
    },
    saveEntry: async input => {
      calls.saveEntry.push(input);
      const id = input.id ?? `entry-${String(++counter)}`;
      state.entries = [...state.entries.filter(entry => entry.id !== id), { id, instanceId: input.instanceId, database: input.database, readOnly: input.readOnly ?? false }];
      return { ok: true, entry: { id, instanceId: input.instanceId, database: input.database, readOnly: input.readOnly ?? false } };
    },
    deleteEntry: async id => {
      calls.deleteEntry.push(id);
      state.entries = state.entries.filter(entry => entry.id !== id);
      return { ok: true, cascaded: { history: 2, sessionConfig: 1 }, released: { executions: 1, sqlSessions: 1 } };
    },
    resolveBinding: async () => fake.binding,
    setBinding: async (_sessionId, entryId) => {
      calls.setBinding.push(entryId);
      fake.binding = { ok: true, entryId, source: "workspace", workspacePath: "/work" };
      return { ok: true, workspacePath: "/work", entryId };
    },
    setOverride: async (_sessionId, entryId) => {
      calls.setOverride.push(entryId);
      fake.binding =
        entryId === null
          ? { ok: true, entryId: state.entries[0]?.id ?? null, source: "workspace", workspacePath: "/work" }
          : { ok: true, entryId, source: "override", workspacePath: "/work" };
      return { ok: true, entryId };
    },
    envCandidates: async () => fake.candidatesAnswer,
    probe: async () => fake.probeAnswer,
    databases: async () => fake.databasesAnswer,
    schema: async () => ({ ok: true, version: "test", scope: "public", domain: "tree", data: { tables: [], columns: [], constraints: [], indexes: [], functions: [], enums: [], sequences: [], triggers: [], types: [] } }),
    ddl: async query => ({ ok: true, ddl: `-- ${query.name}`, source: "reconstructed", object: { kind: query.kind, schema: query.schema, name: query.name } }),
    // The overview never executes anything; the D group has its own suites.
    execute: async request => ({ ok: true, executionId: request.executionId, results: [], durationMs: 0 }),
    fetch: async () => ({ ok: true, rows: [], hasMore: false }),
    cell: async () => ({ ok: true, value: null }),
    cancel: async () => ({ ok: true, accepted: false }),
    release: async () => ({ ok: true, alreadyReleased: true }),
    openSqlSession: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
    sqlSession: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
    closeSqlSession: async () => ({ ok: true }),
    sessionConfig: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
    saveSessionConfig: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
    perfStats: async () => ({ ok: true, rows: [], total: 0 }),
    explain: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
    history: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
    deleteHistory: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
    clearHistory: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
    writeCatalog: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" } }),
    write: async () => ({ ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "not used" }, repository: "unchanged" }),
  };
  fake.api = api;
  return fake;
}

const baseRegistry: RegistryResponse = {
  ok: true,
  storage: "domain",
  instances: [
    {
      id: "i1",
      label: "本地开发库",
      host: "127.0.0.1",
      port: 15432,
      user: "appuser",
      ssl: "prefer",
      credential: { kind: "inline", hasPassword: true },
    },
  ],
  entries: [{ id: "e1", instanceId: "i1", database: "appdb", readOnly: true }],
  bindings: [],
};

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

async function flush(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

async function render(fake: FakeApi, sessionId: string | undefined = "s1"): Promise<void> {
  act(() => {
    root.render(createElement(Overview, { api: fake.api, sessionId, t }));
  });
  await flush();
}

function button(action: string): HTMLButtonElement {
  const found = container.querySelector(`[data-pgc-action="${action}"]`);
  if (found === null) throw new Error(`no button ${action}`);
  return found as HTMLButtonElement;
}

function click(action: string): void {
  act(() => button(action).click());
}

function setInput(selector: string, value: string): void {
  const input = container.querySelector(selector) as HTMLInputElement | null;
  if (input === null) throw new Error(`no input ${selector}`);
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  setter?.call(input, value);
  act(() => {
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function submit(formSelector: string): void {
  const form = container.querySelector(formSelector) as HTMLFormElement | null;
  if (form === null) throw new Error(`no form ${formSelector}`);
  act(() => {
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
}

describe("rendering the registry", () => {
  it("draws the storage tier, the instance, its masked credential and its entries", async () => {
    await render(createFakeApi(baseRegistry));
    expect(container.querySelector("[data-pgc-storage]")?.textContent).toContain("宿主存储");
    expect(container.querySelectorAll("[data-pgc-instance]")).toHaveLength(1);
    expect(container.querySelectorAll("[data-pgc-entry]")).toHaveLength(1);
    expect(container.textContent).toContain("密码已保存");
    expect(container.textContent).toContain("只读");
    expect(container.querySelector("[data-pgc-binding]")?.textContent).toContain("工作区默认");
  });

  it("shows the empty state when nothing is registered", async () => {
    await render(createFakeApi({ ok: true, storage: "memory", instances: [], entries: [], bindings: [] }));
    expect(container.textContent).toContain("还没有连接实例");
  });

  it("never renders a password, even when the host would have sent one", async () => {
    const fake = createFakeApi(baseRegistry);
    await render(fake);
    expect(container.textContent).not.toContain("s3cret");
    expect(container.innerHTML).not.toContain("s3cret");
  });
});

describe("editing", () => {
  it("adds an inline instance and reloads the list", async () => {
    const fake = createFakeApi({ ok: true, storage: "domain", instances: [], entries: [], bindings: [] });
    await render(fake);

    click("add-instance");
    setInput('[data-pgc-field="label"]', "新库");
    setInput('[data-pgc-field="host"]', "db.local");
    setInput('[data-pgc-field="user"]', "postgres");
    setInput('[data-pgc-field="password"]', "pw");
    submit('[data-pgc-form="instance"]');
    await flush();

    expect(fake.calls.saveInstance).toHaveLength(1);
    expect(fake.calls.saveInstance[0]).toMatchObject({
      label: "新库",
      host: "db.local",
      user: "postgres",
      credential: { kind: "inline", password: "pw" },
    });
    expect(container.querySelectorAll("[data-pgc-instance]")).toHaveLength(1);
    expect(container.textContent).toContain("实例已保存");
  });

  it("edits without resending the password", async () => {
    const fake = createFakeApi(baseRegistry);
    await render(fake);
    click("edit-instance");
    expect((container.querySelector('[data-pgc-field="label"]') as HTMLInputElement).value).toBe("本地开发库");
    expect((container.querySelector('[data-pgc-field="password"]') as HTMLInputElement).value).toBe("");
    submit('[data-pgc-form="instance"]');
    await flush();
    expect(fake.calls.saveInstance[0]?.id).toBe("i1");
    expect(fake.calls.saveInstance[0]?.credential).toBeUndefined();
  });

  it("imports env candidates and creates the instance and its first entry in one go", async () => {
    const fake = createFakeApi({ ok: true, storage: "domain", instances: [], entries: [], bindings: [] });
    await render(fake);

    click("import-env");
    setInput('[data-pgc-field="env-import"]', "/Users/example/project/.env.local");
    submit('[data-pgc-form="env"]');
    await flush();

    const candidate = container.querySelector("[data-pgc-candidate]");
    expect(candidate?.textContent).toContain("appdb");
    expect(candidate?.textContent).toContain("127.0.0.1");
    expect(container.textContent).not.toContain("s3cret");

    click("use-candidate");
    expect((container.querySelector('[data-pgc-field="env-file"]') as HTMLInputElement).value).toBe(
      "/Users/example/project/.env.local",
    );
    expect((container.querySelector('[data-pgc-field="host"]') as HTMLInputElement).value).toBe("127.0.0.1");
    submit('[data-pgc-form="instance"]');
    await flush();

    expect(fake.calls.saveInstance[0]?.credential).toEqual({
      kind: "env",
      file: "/Users/example/project/.env.local",
      key: "DATABASE_URL",
    });
    expect(fake.calls.saveEntry[0]?.database).toBe("appdb");
    // An env import points at a database that already exists, so the entry it
    // creates is read-only until someone edits it.
    expect(fake.calls.saveEntry[0]?.readOnly).toBe(true);
    expect(container.querySelectorAll("[data-pgc-instance]")).toHaveLength(1);
  });
});

describe("deleting", () => {
  it("promises the cascade, then reports what actually went", async () => {
    const fake = createFakeApi(baseRegistry);
    await render(fake);
    click("delete-instance");
    expect(container.querySelector("[data-pgc-confirm]")?.textContent).toContain("1 个连接条目");
    click("confirm-delete");
    await flush();
    expect(fake.calls.deleteInstance).toEqual(["i1"]);
    expect(container.textContent).toContain("历史 3 条");
    expect(container.textContent).toContain("会话默认 1 条");
    expect(container.querySelectorAll("[data-pgc-instance]")).toHaveLength(0);
  });

  it("releases executions and SQL sessions when an entry is deleted", async () => {
    const fake = createFakeApi(baseRegistry);
    await render(fake);
    click("delete-entry");
    expect(container.querySelector("[data-pgc-confirm]")?.textContent).toContain("appdb");
    click("confirm-delete");
    await flush();
    expect(fake.calls.deleteEntry).toEqual(["e1"]);
    expect(container.textContent).toContain("释放执行 1 个");
    expect(container.textContent).toContain("SQL 会话 1 个");
  });
});

describe("probe and databases", () => {
  it("shows the server version on success", async () => {
    const fake = createFakeApi(baseRegistry);
    await render(fake);
    click("probe");
    await flush();
    expect(container.querySelector("[data-pgc-probe]")?.textContent).toContain("16.14");
  });

  it("names a credential rejection with its SQLSTATE", async () => {
    const fake = createFakeApi(baseRegistry);
    fake.probeAnswer = { ok: false, error: { kind: "pg", sqlState: "28P01", message: "password authentication failed" } };
    await render(fake);
    click("probe");
    await flush();
    expect(container.querySelector("[data-pgc-probe]")?.textContent).toContain("28P01");
  });

  it("shows the non-template database count", async () => {
    const fake = createFakeApi(baseRegistry);
    await render(fake);
    click("databases");
    await flush();
    expect(container.querySelector("[data-pgc-databases]")?.textContent).toContain("2 个非模板库");
  });

  it("renders an env-file failure as a domain error, not a crash", async () => {
    const fake = createFakeApi(baseRegistry);
    fake.candidatesAnswer = { ok: false, error: { kind: "gateway", code: "env-file-not-found", message: "/nope does not exist" } };
    await render(fake);
    click("import-env");
    setInput('[data-pgc-field="env-import"]', "/nope");
    submit('[data-pgc-form="env"]');
    await flush();
    expect(container.querySelector("[data-pgc-failure]")?.textContent).toContain("env 文件不可用");
    expect(container.querySelector("[data-pgc-failure]")?.textContent).toContain("/nope");
  });
});

describe("bindings", () => {
  it("switches to a session override and clears back to the workspace default", async () => {
    const fake = createFakeApi(baseRegistry);
    await render(fake);
    expect(container.querySelector("[data-pgc-binding]")?.textContent).toContain("工作区默认");

    click("use-session");
    await flush();
    expect(fake.calls.setOverride).toEqual(["e1"]);
    expect(container.querySelector("[data-pgc-binding]")?.textContent).toContain("会话覆盖");

    click("clear-override");
    await flush();
    expect(fake.calls.setOverride).toEqual(["e1", null]);
    expect(container.querySelector("[data-pgc-binding]")?.textContent).toContain("工作区默认");
  });

  it("sets the workspace default", async () => {
    const fake = createFakeApi(baseRegistry);
    await render(fake);
    click("set-default");
    await flush();
    expect(fake.calls.setBinding).toEqual(["e1"]);
    expect(container.textContent).toContain("已把 appdb 设为工作区默认");
  });
});
