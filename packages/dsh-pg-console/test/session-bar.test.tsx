// @vitest-environment jsdom
/**
 * The session bar through a real React root.
 *
 * The panel's product decisions are what is asserted: the row set is exactly
 * the eight whitelisted GUCs (so the read-only guard's parameter has no row),
 * clearing an input is a removal rather than an empty string, a saved default
 * and a runtime value are shown as different things, and a degraded session
 * says which default blocked it.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type {
  DomainErrorResponse,
  SessionConfigResponse,
  SessionConfigSaveResponse,
  SqlSessionCloseResponse,
  SqlSessionGetResponse,
  SqlSessionOpenRequest,
  SqlSessionOpenResponse,
} from "../src/shared.ts";
import { SESSION_GUC_WHITELIST } from "../src/shared.ts";
import type { PgConsoleApi } from "../src/client/api.ts";
import { bindCopy } from "../src/client/copy.ts";
import { SessionBar } from "../src/client/session/SessionBar.tsx";
import { draftFromGucs, gucsFromDraft, sessionStateKey } from "../src/client/session/model.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");

interface FakeState {
  config: SessionConfigResponse | DomainErrorResponse;
  save: SessionConfigSaveResponse | DomainErrorResponse;
  open: SqlSessionOpenResponse | DomainErrorResponse;
  get: SqlSessionGetResponse | DomainErrorResponse;
  readonly opened: SqlSessionOpenRequest[];
  readonly saved: Record<string, string>[];
  readonly closed: string[];
  readonly reads: string[];
}

function fakeApi(state: FakeState): PgConsoleApi {
  const unused = async (): Promise<never> => {
    throw new Error("not used in this suite");
  };
  return {
    registry: unused,
    saveInstance: unused,
    deleteInstance: unused,
    saveEntry: unused,
    deleteEntry: unused,
    resolveBinding: unused,
    setBinding: unused,
    setOverride: unused,
    envCandidates: unused,
    probe: unused,
    databases: unused,
    schema: unused,
    ddl: unused,
    execute: unused,
    fetch: unused,
    cell: unused,
    cancel: unused,
    release: unused,
    sessionConfig: async () => state.config,
    saveSessionConfig: async (_entryId, gucs) => {
      state.saved.push(gucs);
      return state.save;
    },
    perfStats: unused,
    explain: unused,
    history: unused,
    deleteHistory: unused,
    clearHistory: unused,
    writeCatalog: unused,
    write: unused,
    openSqlSession: async request => {
      state.opened.push(request);
      return state.open;
    },
    sqlSession: async sqlSessionId => {
      state.reads.push(sqlSessionId);
      return state.get;
    },
    closeSqlSession: async (sqlSessionId): Promise<SqlSessionCloseResponse> => {
      state.closed.push(sqlSessionId);
      return { ok: true };
    },
  };
}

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

async function render(state: FakeState, options: { readonly entryId?: string | null; readonly sessionHint?: string } = {}): Promise<void> {
  const api = fakeApi(state);
  act(() => {
    root.render(
      createElement(SessionBar, {
        api,
        sessionId: "chat-1",
        entryId: options.entryId === undefined ? "entry-1" : options.entryId,
        ...(options.sessionHint === undefined ? {} : { sessionHint: options.sessionHint }),
        t,
      }),
    );
  });
  await flush();
}

function button(action: string): HTMLButtonElement {
  const found = container.querySelector(`[data-pgc-action="${action}"]`);
  if (found === null) throw new Error(`no button ${action}`);
  return found as HTMLButtonElement;
}

function setInput(name: string, value: string): void {
  const input = container.querySelector(`[data-pgc-guc-input="${name}"]`) as HTMLInputElement | null;
  if (input === null) throw new Error(`no input for ${name}`);
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  setter?.call(input, value);
  act(() => {
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

/** The default empty state every suite starts from. */
function state(overrides: Partial<FakeState> = {}): FakeState {
  return {
    config: { ok: true, gucs: { search_path: "public", statement_timeout: "5s" }, storage: "domain" },
    save: { ok: true, storage: "domain", applied: [] },
    open: {
      ok: true,
      sqlSessionId: "sql-1",
      gucs: { search_path: "public", statement_timeout: "5s", role: "none" },
      transaction: { status: "I" },
      backendPid: 4242,
    },
    get: {
      ok: true,
      entryId: "entry-1",
      state: "idle",
      gucs: { search_path: "public", statement_timeout: "5s", role: "none" },
      transaction: { status: "I" },
      backendPid: 4242,
      idleSince: 1,
    },
    opened: [],
    saved: [],
    closed: [],
    reads: [],
    ...overrides,
  };
}

describe("session bar row set", () => {
  it("renders exactly the eight whitelisted GUCs and no read-only switch", async () => {
    const fake = state();
    await render(fake);
    const rows = [...container.querySelectorAll("[data-pgc-guc]")].map(row => row.getAttribute("data-pgc-guc"));
    expect(rows).toEqual([...SESSION_GUC_WHITELIST]);
    expect(rows).not.toContain("default_transaction_read_only");
    expect(container.querySelector('[data-pgc-guc="default_transaction_read_only"]')).toBeNull();
    expect(container.querySelector("[data-pgc-session-storage]")?.textContent).toContain("宿主存储");
  });

  it("loads saved defaults into the inputs and shows placeholders for unopened sessions", async () => {
    const fake = state();
    await render(fake);
    expect((container.querySelector('[data-pgc-guc-input="statement_timeout"]') as HTMLInputElement).value).toBe("5s");
    expect(container.querySelector('[data-pgc-guc-current="statement_timeout"]')?.textContent).toContain("未打开");
  });
});

describe("saving defaults", () => {
  it("sends only the non-empty rows, so clearing an input removes that default", async () => {
    const fake = state();
    await render(fake);
    setInput("statement_timeout", "7s");
    setInput("search_path", "");
    act(() => button("session-save").click());
    await flush();
    expect(fake.saved).toEqual([{ statement_timeout: "7s" }]);
    expect(container.querySelector("[data-pgc-session-note]")?.textContent).toContain("已保存");
  });

  it("clears the whole map and reports the per-session outcome", async () => {
    const fake = state({
      save: {
        ok: true,
        storage: "domain",
        applied: [
          { sqlSessionId: "sql-1", ok: false, failedGuc: { name: "role", message: "permission denied" } },
          { sqlSessionId: "sql-2", ok: false, failedGuc: { name: "work_mem", message: "invalid value" } },
        ],
      },
    });
    await render(fake);
    act(() => button("session-clear").click());
    await flush();
    expect(fake.saved).toEqual([{}]);
    const note = container.querySelector("[data-pgc-session-note]");
    expect(note?.getAttribute("data-pgc-session-note")).toBe("error");
    // Every failed session is named, not only the first one.
    expect(note?.textContent).toContain("2 个未应用");
    expect(note?.textContent).toContain("role");
    expect(note?.textContent).toContain("work_mem");
  });

  it("shows the gateway refusal when a save is rejected", async () => {
    const fake = state({ save: { ok: false, error: { kind: "gateway", code: "invalid-guc", message: "default_transaction_read_only: not in the whitelist" } } });
    await render(fake);
    act(() => button("session-save").click());
    await flush();
    expect(container.querySelector("[data-pgc-session-note]")?.textContent).toContain("not in the whitelist");
  });
});

describe("the live session", () => {
  it("opens a session with the bound entry and shows the runtime values", async () => {
    const fake = state();
    await render(fake);
    act(() => button("session-open").click());
    await flush();
    expect(fake.opened).toEqual([{ entryId: "entry-1", sessionId: "chat-1" }]);
    expect(container.querySelector("[data-pgc-session-state]")?.getAttribute("data-pgc-session-state")).toBe("idle");
    expect(container.querySelector('[data-pgc-guc-current="role"]')?.textContent).toBe("none");
    expect(container.querySelector("[data-pgc-session-pid]")?.textContent).toContain("4242");
  });

  it("follows the REPL's session hint and maps a transaction state", async () => {
    const fake = state({
      get: { ok: true, entryId: "entry-1", state: "in-transaction", gucs: { role: "none" }, transaction: { status: "T" }, gucsStale: true },
    });
    await render(fake, { sessionHint: "sql-9" });
    expect(fake.reads).toContain("sql-9");
    expect(container.querySelector("[data-pgc-session-state-label]")?.textContent).toBe("事务中");
    expect(container.querySelector("[data-pgc-session-stale]")).not.toBeNull();
  });

  it("shows a degraded session and names the default that blocked it", async () => {
    const degraded = {
      ok: true as const,
      sqlSessionId: "sql-2",
      gucs: { search_path: "public" },
      transaction: { status: "I" as const },
      degraded: { failedGuc: { name: "role", sqlState: "42501", message: "permission denied to set role" } },
    };
    const fake = state({
      open: degraded,
      get: { ok: true, entryId: "entry-1", state: "degraded", gucs: { search_path: "public" }, transaction: { status: "I" }, degraded: degraded.degraded },
    });
    await render(fake);
    act(() => button("session-open").click());
    await flush();
    expect(container.querySelector("[data-pgc-session-state]")?.getAttribute("data-pgc-session-state")).toBe("degraded");
    const banner = container.querySelector("[data-pgc-session-degraded]");
    expect(banner?.getAttribute("data-pgc-session-degraded")).toBe("role");
    expect(banner?.textContent).toContain("permission denied");
  });

  it("closes the session and says the runtime is gone", async () => {
    const fake = state();
    await render(fake, { sessionHint: "sql-1" });
    act(() => button("session-close").click());
    await flush();
    expect(fake.closed).toEqual(["sql-1"]);
    expect(container.querySelector("[data-pgc-session-note]")?.textContent).toContain("会话已关闭");
  });
});

describe("unbound sessions", () => {
  it("disables opening and saving and points at the overview", async () => {
    const fake = state();
    await render(fake, { entryId: null });
    expect(button("session-open").disabled).toBe(true);
    expect(button("session-save").disabled).toBe(true);
    expect(container.querySelector("[data-pgc-session-no-entry]")?.textContent).toContain("概览");
  });
});

describe("model", () => {
  it("materialises every whitelisted row and drops empty values on the way back", () => {
    expect(Object.keys(draftFromGucs({ search_path: "public" }))).toEqual([...SESSION_GUC_WHITELIST]);
    expect(draftFromGucs({ search_path: "public" }).statement_timeout).toBe("");
    expect(gucsFromDraft({ search_path: " public, drizzle ", statement_timeout: "   " })).toEqual({ search_path: "public, drizzle" });
  });

  it("maps every state to its own copy key", () => {
    expect(sessionStateKey(undefined)).toBe("pg-console.sessionStateUnknown");
    expect(sessionStateKey("in-transaction")).toBe("pg-console.sessionStateInTransaction");
    expect(sessionStateKey("failed-transaction")).toBe("pg-console.sessionStateFailedTransaction");
    expect(sessionStateKey("degraded")).toBe("pg-console.sessionStateDegraded");
  });
});
