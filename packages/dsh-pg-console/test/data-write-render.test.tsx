// @vitest-environment jsdom
/**
 * The data tab's write affordances.
 *
 * What this suite owns is the reader-visible surface: the edit toggle appears
 * only on a writable entry and a writable table, generated columns have no
 * editor, staging shows in the grid and the review, review problems disable the
 * submit button, and the submit result (success or conflict) renders the next
 * step. The gateway's own behaviour is covered by the service and sandbox
 * suites.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type {
  ColumnDescriptor,
  ExecuteRequest,
  Row,
  SchemaTreeWire,
  WireEntry,
  WriteCatalogResponse,
  WriteFailure,
  WriteRequest,
  WriteResponse,
} from "../src/shared.ts";
import type { PgConsoleApi } from "../src/client/api.ts";
import { bindCopy } from "../src/client/copy.ts";
import { Data } from "../src/client/data/Data.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");

const columns: readonly ColumnDescriptor[] = [
  { name: "id", oid: 2950, typeName: "uuid" },
  { name: "title", oid: 25, typeName: "text" },
  { name: "qty", oid: 23, typeName: "int4" },
  { name: "done", oid: 16, typeName: "bool" },
  { name: "seq", oid: 20, typeName: "int8" },
  { name: "total", oid: 23, typeName: "int4" },
];

const rows: readonly Row[] = [
  ["u1", "first", 3, true, 1, 6],
  ["u2", "second", 4, false, 2, 8],
];

const catalog: WriteCatalogResponse["catalog"] = {
  schema: "public",
  table: "todos",
  relkind: "r",
  writable: true,
  key: { kind: "primary", columns: ["id"] },
  columns: [
    { name: "id", attnum: 1, type: "uuid", cast: "uuid", notNull: true, default: "gen_random_uuid()", identity: "", generated: "" },
    { name: "title", attnum: 2, type: "text", cast: "text", notNull: true, default: null, identity: "", generated: "" },
    { name: "qty", attnum: 3, type: "integer", cast: "integer", notNull: true, default: "0", identity: "", generated: "" },
    { name: "done", attnum: 4, type: "boolean", cast: "boolean", notNull: false, default: null, identity: "", generated: "" },
    { name: "seq", attnum: 5, type: "bigint", cast: "bigint", notNull: true, default: null, identity: "a", generated: "" },
    { name: "total", attnum: 6, type: "integer", cast: "integer", notNull: true, default: null, identity: "", generated: "s" },
  ],
  foreignKeys: [],
};

const tree: SchemaTreeWire = {
  tables: [{ schema: "public", name: "todos", kind: "r", comment: null }],
  columns: catalog.columns.map(column => ({
    schema: "public",
    table: "todos",
    name: column.name,
    type: column.type,
    notNull: column.notNull,
    default: column.default,
    identity: column.identity,
    generated: column.generated,
    comment: null,
  })),
  constraints: [],
  indexes: [],
  functions: [],
  enums: [],
  sequences: [],
  triggers: [],
  types: [],
};

interface Scenario {
  readonly readOnly?: boolean;
  readonly table?: WriteCatalogResponse["catalog"];
  readonly catalogFailure?: boolean;
  readonly write?: (request: WriteRequest) => WriteResponse | WriteFailure;
}

function entry(id: string, readOnly: boolean): WireEntry {
  return { id, instanceId: "i1", database: "appdb", label: id, readOnly };
}

function stubApi(scenario: Scenario = {}): PgConsoleApi {
  const unused = async (): Promise<never> => {
    throw new Error("not used in this suite");
  };
  const entries = [entry("entry-rw", false), entry("entry-ro", true)];
  return {
    registry: async () => ({
      ok: true,
      instances: [{ id: "i1", label: "local", host: "127.0.0.1", port: 5432, user: "u", ssl: "disable", credential: { kind: "inline", hasPassword: true } }],
      entries,
      bindings: [],
      storage: "memory",
    }),
    resolveBinding: async () => ({
      ok: true,
      entryId: scenario.readOnly === true ? "entry-ro" : "entry-rw",
      source: "workspace",
      workspacePath: "/work",
    }),
    schema: async query => ({
      ok: true,
      version: "v1",
      scope: query.scope,
      domain: "tree",
      data: tree,
    }),
    execute: async (request: ExecuteRequest) => ({
      ok: true,
      executionId: request.executionId,
      results: [{ command: "SELECT", rowCount: rows.length, rows, columns }],
      durationMs: 1,
    }),
    release: async () => ({ ok: true }),
    writeCatalog: async () => {
      if (scenario.catalogFailure === true) {
        return { ok: false, error: { kind: "gateway" as const, code: "driver-unavailable" as const, message: "no catalog" } };
      }
      return { ok: true as const, catalog: scenario.table ?? catalog };
    },
    write: async (request: WriteRequest) => {
      if (scenario.write !== undefined) return scenario.write(request);
      return {
        ok: true,
        executionId: request.executionId,
        results: request.intents.map((intent, index) => ({
          intentIndex: index,
          op: intent.op,
          command: intent.op.toUpperCase(),
          rowCount: 1,
        })),
        session: { sqlSessionId: "sql-1", transaction: { status: "I" } },
        durationMs: 1,
        historyId: "hist-1",
      };
    },
    saveInstance: unused,
    deleteInstance: unused,
    saveEntry: unused,
    deleteEntry: unused,
    setBinding: unused,
    setOverride: unused,
    envCandidates: unused,
    probe: unused,
    databases: unused,
    ddl: unused,
    fetch: unused,
    cell: unused,
    cancel: unused,
    openSqlSession: unused,
    sqlSession: unused,
    closeSqlSession: unused,
    sessionConfig: unused,
    saveSessionConfig: unused,
    perfStats: unused,
    history: unused,
    deleteHistory: unused,
    clearHistory: unused,
    explain: unused,
  };
}

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

async function flush(times = 10): Promise<void> {
  for (let index = 0; index < times; index += 1) {
    await act(async () => {
      await Promise.resolve();
    });
  }
}

async function mount(scenario: Scenario = {}): Promise<void> {
  await act(async () => {
    root.render(createElement(Data, { api: stubApi(scenario), sessionId: "session-a", t }));
  });
  await flush();
  const table = container.querySelector<HTMLElement>("[data-pgc-table='public.todos']");
  expect(table).not.toBeNull();
  await act(async () => {
    (table as HTMLElement).click();
  });
  await flush();
}

function button(action: string): HTMLButtonElement {
  const found = container.querySelector(`[data-pgc-action="${action}"]`);
  if (found === null) throw new Error(`no button ${action}`);
  return found as HTMLButtonElement;
}

async function click(action: string): Promise<void> {
  await act(async () => {
    button(action).click();
  });
  await flush();
}

function setControl(selector: string, value: string): void {
  const control = container.querySelector(selector) as HTMLInputElement | HTMLTextAreaElement | null;
  if (control === null) throw new Error(`no control ${selector}`);
  const prototype = control instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
  setter?.call(control, value);
  act(() => {
    control.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function openCell(row: number, column: number): Promise<void> {
  await act(async () => {
    (container.querySelector(`[data-pgc-cell='${String(row)}:${String(column)}'] .pgc-cell-button`) as HTMLElement).click();
  });
  await flush();
}

describe("write affordances: entry and table gates", () => {
  it("offers no editing on a read-only entry", async () => {
    await mount({ readOnly: true });
    expect(container.querySelector("[data-pgc-action='data-edit-toggle']")).toBeNull();
    expect(container.querySelector("[data-pgc-readonly-note]")?.textContent).toContain("只读条目");
  });

  it("offers no editing on a table without a row identity, and says why", async () => {
    await mount({ table: { ...catalog, writable: false, reason: "no-row-identity", key: null } });
    expect(container.querySelector("[data-pgc-action='data-edit-toggle']")).toBeNull();
    expect(container.querySelector("[data-pgc-catalog-reason='no-row-identity']")?.textContent).toContain("主键");
  });

  it("offers no editing on a view", async () => {
    await mount({ table: { ...catalog, writable: false, reason: "relkind", relkind: "v" } });
    expect(container.querySelector("[data-pgc-action='data-edit-toggle']")).toBeNull();
    expect(container.querySelector("[data-pgc-catalog-reason='relkind']")).not.toBeNull();
  });
});

describe("write affordances: staging", () => {
  it("stages a cell edit and shows it in the grid and the review", async () => {
    await mount();
    await click("data-edit-toggle");
    await openCell(0, 1);
    setControl("[data-pgc-cell-input]", "renamed");
    await click("data-cell-save");
    expect(container.querySelector("[data-pgc-cell='0:1']")?.getAttribute("data-pgc-cell-staged")).toBe("");
    expect(container.querySelector("[data-pgc-cell='0:1']")?.textContent).toContain("renamed");
    expect(container.querySelector("[data-pgc-staged-count]")?.getAttribute("data-pgc-staged-count")).toBe("1");

    await click("data-review");
    expect(container.querySelector("[data-pgc-intent='update']")).not.toBeNull();
    expect(container.querySelector("[data-pgc-intent-sql]")?.textContent).toContain('"title" IS NOT DISTINCT FROM');
    expect(button("data-submit").disabled).toBe(false);
  });

  it("does not offer an editor for identity-ALWAYS or generated columns", async () => {
    await mount();
    await click("data-edit-toggle");
    await openCell(0, 4);
    expect(container.querySelector("[data-pgc-cell-input]")).toBeNull();
    await click("drawer-close");
    await openCell(0, 5);
    expect(container.querySelector("[data-pgc-cell-input]")).toBeNull();
  });

  it("stages a new row and blocks submit while a required field is missing", async () => {
    await mount();
    await click("data-edit-toggle");
    await click("data-add-row");
    expect(container.querySelector("[data-pgc-draft-form]")).not.toBeNull();
    // The draft form never offers generated or identity columns.
    expect(container.querySelector("[data-pgc-draft-field='seq']")).toBeNull();
    expect(container.querySelector("[data-pgc-draft-field='total']")).toBeNull();
    setControl("[data-pgc-draft-field='qty']", "5");
    await click("data-draft-save");

    await click("data-review");
    expect(container.querySelector("[data-pgc-missing-fields]")?.getAttribute("data-pgc-missing-fields")).toBe("title");
    expect(container.querySelector("[data-pgc-submit-blocked]")).not.toBeNull();
    expect(button("data-submit").disabled).toBe(true);
  });

  it("blocks a draft that references another draft and hides its SQL preview", async () => {
    // A self-referencing FK is the simplest corpus for the cross-staged rule:
    // the second draft's FK column carries the first draft's identity value.
    const selfRef: WriteCatalogResponse["catalog"] = {
      ...catalog,
      foreignKeys: [{ name: "todos_parent_fk", columns: ["title"], refSchema: "public", refTable: "todos", refColumns: ["id"] }],
    };
    await mount({ table: selfRef });
    await click("data-edit-toggle");
    await click("data-add-row");
    setControl("[data-pgc-draft-field='id']", "99999999-9999-9999-9999-999999999999");
    setControl("[data-pgc-draft-field='title']", "parent");
    await click("data-draft-save");
    await click("data-add-row");
    setControl("[data-pgc-draft-field='title']", "99999999-9999-9999-9999-999999999999");
    setControl("[data-pgc-draft-field='qty']", "1");
    await click("data-draft-save");
    await click("data-review");

    const crossStaged = container.querySelector("[data-pgc-problem]");
    expect(crossStaged?.textContent).toContain("跨暂存行");
    expect(container.querySelector("[data-pgc-submit-blocked]")).not.toBeNull();
    expect(button("data-submit").disabled).toBe(true);
    // The blocked intent shows the reason instead of a statement preview.
    const blocked = container.querySelector("[data-pgc-intent-blocked]");
    expect(blocked?.querySelector("[data-pgc-intent-sql]")).toBeNull();
  });

  it("fills the required field and enables submit", async () => {
    await mount();
    await click("data-edit-toggle");
    await click("data-add-row");
    setControl("[data-pgc-draft-field='title']", "third");
    setControl("[data-pgc-draft-field='qty']", "5");
    await click("data-draft-save");
    await click("data-review");
    expect(container.querySelector("[data-pgc-intent='insert']")).not.toBeNull();
    expect(container.querySelector("[data-pgc-intent-sql]")?.textContent).toContain("INSERT INTO");
    expect(button("data-submit").disabled).toBe(false);
  });
});

describe("write affordances: submit", () => {
  it("submits one batch, shows the result and reloads the grid", async () => {
    const requests: WriteRequest[] = [];
    await mount({
      write: request => {
        requests.push(request);
        return {
          ok: true,
          executionId: request.executionId,
          results: [{ intentIndex: 0, op: "update", command: "UPDATE 1", rowCount: 1 }],
          session: { sqlSessionId: "sql-1", transaction: { status: "I" } },
          durationMs: 1,
          historyId: "hist-1",
        };
      },
    });
    await click("data-edit-toggle");
    await openCell(0, 1);
    setControl("[data-pgc-cell-input]", "renamed");
    await click("data-cell-save");
    await click("data-review");
    await click("data-submit");

    expect(requests).toHaveLength(1);
    expect(requests[0]?.intents).toEqual([
      {
        op: "update",
        schema: "public",
        table: "todos",
        key: { id: "u1" },
        set: { title: "renamed" },
        original: { title: "first" },
      },
    ]);
    expect(container.querySelector("[data-pgc-write-result]")?.textContent).toContain("已提交 1 条语句");
    expect(container.querySelector("[data-pgc-staged-count]")?.getAttribute("data-pgc-staged-count")).toBe("0");
  });

  it("renders a conflict with its failed index and keeps the staging", async () => {
    await mount({
      write: request => ({
        ok: false,
        error: {
          kind: "gateway",
          code: "write-conflict",
          message: "the row was changed or removed by another session; refresh the grid and resubmit",
          context: { reason: "row-not-matched", intentIndex: "0" },
        },
        repository: "unchanged",
        failedIndex: 0,
        executionId: request.executionId,
        historyId: "hist-1",
      }),
    });
    await click("data-edit-toggle");
    await openCell(0, 1);
    setControl("[data-pgc-cell-input]", "renamed");
    await click("data-cell-save");
    await click("data-review");
    await click("data-submit");

    expect(container.querySelector("[data-pgc-write-error='write-conflict']")).not.toBeNull();
    expect(container.querySelector("[data-pgc-write-failed='0']")).not.toBeNull();
    expect(container.querySelector("[data-pgc-intent-failed]")).not.toBeNull();
    // The staging survives: the reader can reload when ready.
    expect(container.querySelector("[data-pgc-staged-count]")?.getAttribute("data-pgc-staged-count")).toBe("1");
  });

  it("renders a read-only refusal from the database", async () => {
    await mount({
      write: request => ({
        ok: false,
        error: { kind: "pg", sqlState: "25006", message: "cannot execute INSERT in a read-only transaction" },
        repository: "unchanged",
        executionId: request.executionId,
        historyId: "hist-1",
      }),
    });
    await click("data-edit-toggle");
    await click("data-add-row");
    setControl("[data-pgc-draft-field='title']", "third");
    await click("data-draft-save");
    await click("data-review");
    await click("data-submit");
    expect(container.querySelector("[data-pgc-write-error='25006']")).not.toBeNull();
  });
});
