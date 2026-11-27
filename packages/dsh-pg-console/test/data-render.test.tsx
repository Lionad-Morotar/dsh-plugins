// @vitest-environment jsdom
/**
 * The data tab against the reference corpus' shapes.
 *
 * Every case here is a shape the acceptance names: a 26-column table, an empty
 * table that still shows its columns, a join with two same-named columns, a
 * vector(1024), a text[] that must be compared with its PostgreSQL literal, a
 * bytea, an enum label and a 2.4 MB jsonb cell that only becomes a tree after
 * "load full value". The API is a stub because the engine has its own suites;
 * what this one owns is the reader-visible DOM.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { ColumnDescriptor, ExecuteRequest, Row, SchemaTreeWire } from "../src/shared.ts";
import type { PgConsoleApi } from "../src/client/api.ts";
import { bindCopy } from "../src/client/copy.ts";
import { Data } from "../src/client/data/Data.tsx";
import { createDemoApi } from "../src/client/fixtures.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");

const agentColumns: ColumnDescriptor[] = Array.from({ length: 26 }, (_, index) => ({
  name: `c${String(index + 1)}`,
  oid: 25,
  typeName: "text",
}));
const agentRows: Row[] = [
  Array.from({ length: 26 }, (_, index) => `r0-${String(index + 1)}`),
  Array.from({ length: 26 }, (_, index) => `r1-${String(index + 1)}`),
];

const evalColumns: ColumnDescriptor[] = Array.from({ length: 10 }, (_, index) => ({
  name: `e${String(index + 1)}`,
  oid: 25,
  typeName: "text",
}));

const chatColumns: ColumnDescriptor[] = [
  { name: "role", oid: 9001, typeName: "chat_role" },
  { name: "payload", oid: 3802, typeName: "jsonb" },
];
const fullPayload = { usage: { input_tokens: 10, output_tokens: 20 }, content: [{ type: "text" }], model: "x" };
const chatRows: Row[] = [
  ["assistant", fullPayload],
  ["user", "plain prompt"],
  ["toolResult", { $trunc: { kind: "bytes", full: 2_434_429, head: '{"api":"openai"' } }],
];

const embedColumns: ColumnDescriptor[] = [
  { name: "id", oid: 23, typeName: "int4" },
  { name: "origins", oid: 1009, typeName: "_text" },
];
const embedRows: Row[] = [[1, ["http://127.0.0.1:3000"]]];

const chunkColumns: ColumnDescriptor[] = [
  { name: "id", oid: 23, typeName: "int4" },
  { name: "embedding", oid: 9002, typeName: "vector" },
];
const chunkRows: Row[] = [[1, Array.from({ length: 1024 }, (_, index) => index / 10)]];

const yjsColumns: ColumnDescriptor[] = [
  { name: "doc", oid: 25, typeName: "text" },
  { name: "update", oid: 17, typeName: "bytea" },
];
const yjsRows: Row[] = [["doc-1", "\\x0000abcd"]];

const joinedColumns: ColumnDescriptor[] = [
  { name: "id", oid: 23, typeName: "int4" },
  { name: "id", oid: 23, typeName: "int4" },
];
const joinedRows: Row[] = [[1, 2]];

const tables: Record<string, { columns: ColumnDescriptor[]; rows: Row[]; hasMore?: boolean }> = {
  agents: { columns: agentColumns, rows: agentRows, hasMore: true },
  eval_scores: { columns: evalColumns, rows: [] },
  chat_messages: { columns: chatColumns, rows: chatRows },
  embed_hosts: { columns: embedColumns, rows: embedRows },
  kb_chunks: { columns: chunkColumns, rows: chunkRows },
  workspace_yjs_updates: { columns: yjsColumns, rows: yjsRows },
  joined: { columns: joinedColumns, rows: joinedRows },
};

function catalog(): SchemaTreeWire {
  const columns = Object.entries(tables).flatMap(([table, data]) =>
    data.columns.map((column, index) => ({
      schema: "public",
      table,
      name: column.name,
      type:
        table === "chat_messages" && column.name === "role"
          ? "chat_role"
          : table === "chat_messages" && column.name === "payload"
            ? "jsonb"
            : table === "embed_hosts" && column.name === "origins"
            ? "text[]"
            : table === "kb_chunks" && column.name === "embedding"
              ? "vector(1024)"
              : table === "workspace_yjs_updates" && column.name === "update"
                ? "bytea"
                : column.name.startsWith("c") || column.name.startsWith("e")
                  ? "text"
                  : "int4",
      notNull: index === 0,
      default: null,
      identity: "" as const,
      generated: "" as const,
      comment: null,
    })),
  );
  return {
    tables: Object.keys(tables).map(name => ({ schema: "public", name, kind: "r" as const, comment: null })),
    columns,
    constraints: [],
    indexes: [],
    functions: [],
    enums: [
      { schema: "public", name: "chat_role", label: "user", ord: 1 },
      { schema: "public", name: "chat_role", label: "assistant", ord: 2 },
      { schema: "public", name: "chat_role", label: "toolResult", ord: 3 },
    ],
    sequences: [],
    triggers: [],
    types: [],
  };
}

function tableOf(sql: string): string {
  const match = /FROM "public"\."([^"]+)"/u.exec(sql);
  return match?.[1] ?? "agents";
}

function corpusApi(): PgConsoleApi {
  const base = createDemoApi();
  return {
    ...base,
    schema: async query =>
      query.domain === "tree"
        ? { ok: true, version: "corpus", scope: query.scope, domain: "tree", data: catalog() }
        : base.schema(query),
    execute: async (request: ExecuteRequest) => {
      const table = tableOf(request.sql);
      const data = tables[table] ?? { columns: [], rows: [] };
      return {
        ok: true,
        executionId: request.executionId,
        results: [{ command: "SELECT", rowCount: data.rows.length, rows: data.rows, columns: data.columns }],
        ...(data.hasMore === true ? { cursor: { hasMore: true } } : {}),
        durationMs: 1,
      };
    },
    fetch: async () => ({
      ok: true,
      rows: [Array.from({ length: 26 }, (_, index) => `extra-${String(index + 1)}`)],
      hasMore: false,
    }),
    cell: async () => ({ ok: true, value: fullPayload }),
    release: async () => ({ ok: true }),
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

async function mount(): Promise<void> {
  await act(async () => {
    root.render(createElement(Data, { api: corpusApi(), sessionId: "session-a", t }));
  });
  await flush();
}

async function click(selector: string): Promise<HTMLElement> {
  const element = container.querySelector<HTMLElement>(selector) ?? document.body.querySelector<HTMLElement>(selector);
  expect(element, selector).not.toBeNull();
  await act(async () => {
    (element as HTMLElement).click();
  });
  await flush();
  return element as HTMLElement;
}

async function clickCell(row: number, column: number): Promise<HTMLElement> {
  return await click(`[data-pgc-cell='${String(row)}:${String(column)}'] .pgc-cell-button`);
}

async function openTable(name: string): Promise<void> {
  await click(`[data-pgc-table='public.${name}']`);
}

function headers(): string[] {
  return [...container.querySelectorAll("[data-pgc-col-name]")].map(node => node.getAttribute("data-pgc-col-name") ?? "");
}

function drawer(): HTMLElement | null {
  return container.querySelector<HTMLElement>("[data-pgc-drawer]");
}

describe("the data grid", () => {
  it("renders a 26-column table from the result descriptors, inside its own scroller", async () => {
    await mount();
    await openTable("agents");
    expect(headers()).toHaveLength(26);
    expect(container.querySelectorAll("[data-pgc-row]")).toHaveLength(2);
    expect(container.querySelector("[data-pgc-grid-scroll]")).not.toBeNull();
    expect(container.querySelector("[data-pgc-cell='1:25']")?.textContent).toContain("r1-26");
  });

  it("keeps both columns of a join that share a name", async () => {
    await mount();
    await openTable("joined");
    expect(headers()).toEqual(["id", "id"]);
    expect(container.querySelector("[data-pgc-cell='0:0']")?.textContent).toContain("1");
    expect(container.querySelector("[data-pgc-cell='0:1']")?.textContent).toContain("2");
  });

  it("shows an empty table's columns instead of an empty panel", async () => {
    await mount();
    await openTable("eval_scores");
    expect(headers()).toHaveLength(10);
    expect(container.querySelectorAll("[data-pgc-row]")).toHaveLength(0);
    expect(container.querySelector("[data-pgc-grid-empty]")).not.toBeNull();
  });

  it("loads the next cursor page after the button", async () => {
    await mount();
    await openTable("agents");
    expect(container.querySelectorAll("[data-pgc-row]")).toHaveLength(2);
    await click("[data-pgc-action='data-more']");
    expect(container.querySelectorAll("[data-pgc-row]")).toHaveLength(3);
    expect(container.querySelector("[data-pgc-loaded-rows]")?.textContent).toContain("3");
  });
});

describe("the cell drawer", () => {
  it("renders a jsonb object as a collapsible tree whose node count changes", async () => {
    await mount();
    await openTable("chat_messages");
    await clickCell(0, 1);
    const tree = drawer()?.querySelector("[data-pgc-json-tree]");
    expect(tree).toBeTruthy();
    const before = container.querySelectorAll("[data-pgc-node]").length;
    expect(before).toBeGreaterThan(1);
    // The root is open; its `usage` child is collapsed. Expanding it adds nodes.
    const usageToggle = await click("[data-pgc-json-toggle='closed']");
    const after = container.querySelectorAll("[data-pgc-node]").length;
    expect(after).toBeGreaterThan(before);
    // Collapsing the same node returns to the starting count.
    await act(async () => {
      usageToggle.click();
    });
    await flush();
    expect(container.querySelectorAll("[data-pgc-node]").length).toBe(before);
  });

  it("renders a jsonb string scalar on the text face, not as a tree", async () => {
    await mount();
    await openTable("chat_messages");
    await clickCell(1, 1);
    expect(drawer()?.querySelector("[data-pgc-detail='json-string']")).toBeTruthy();
    expect(drawer()?.textContent).toContain("plain prompt");
    expect(drawer()?.querySelector("[data-pgc-json-tree]")).toBeNull();
  });

  it("loads the full value of a truncated cell and then draws its tree", async () => {
    await mount();
    await openTable("chat_messages");
    expect(container.querySelector("[data-pgc-cell='2:1'] [data-pgc-cell-badge]")?.textContent).toContain("2.3 MB");
    await clickCell(2, 1);
    expect(drawer()?.querySelector("[data-pgc-drawer-truncated]")).toBeTruthy();
    await click("[data-pgc-action='load-full']");
    expect(drawer()?.querySelector("[data-pgc-json-tree]")).toBeTruthy();
    expect(drawer()?.textContent).toContain("usage");
  });

  it("renders a text[] as an array and shows the PostgreSQL literal beside it", async () => {
    await mount();
    await openTable("embed_hosts");
    await clickCell(0, 1);
    const literal = drawer()?.querySelector("[data-pgc-pg-literal]");
    expect(literal?.textContent).toBe("{http://127.0.0.1:3000}");
    expect(drawer()?.querySelector("[data-pgc-detail='array']")).toBeTruthy();
  });

  it("renders a vector(1024) with its dimension count and every number", async () => {
    await mount();
    await openTable("kb_chunks");
    expect(container.querySelector("[data-pgc-cell='0:1'] [data-pgc-cell-badge]")?.textContent).toBe("1024 dims");
    await clickCell(0, 1);
    expect(drawer()?.querySelector("[data-pgc-vector-dims='1024']")).toBeTruthy();
    expect(drawer()?.querySelectorAll("[data-pgc-vector-index]")).toHaveLength(1024);
  });

  it("renders bytea as a hex dump with its true byte count", async () => {
    await mount();
    await openTable("workspace_yjs_updates");
    expect(container.querySelector("[data-pgc-cell='0:1'] [data-pgc-cell-badge]")?.textContent).toBe("4 B");
    await clickCell(0, 1);
    expect(drawer()?.querySelector("[data-pgc-detail='hex']")).toBeTruthy();
    expect(drawer()?.querySelector("[data-pgc-hex-bytes='4']")).toBeTruthy();
  });

  it("renders an enum column as its label", async () => {
    await mount();
    await openTable("chat_messages");
    const label = container.querySelector("[data-pgc-cell='0:0'] [data-pgc-enum]");
    expect(label?.textContent).toBe("assistant");
  });

  it("closes on Escape and on its own button", async () => {
    await mount();
    await openTable("chat_messages");
    await clickCell(0, 1);
    expect(drawer()).not.toBeNull();
    await click("[data-pgc-action='drawer-close']");
    expect(drawer()).toBeNull();

    await clickCell(0, 1);
    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    await flush();
    expect(drawer()).toBeNull();
  });

  it("drops a page that arrives after the reader moved to another table", async () => {
    let releasePage: (() => void) | undefined;
    const api: PgConsoleApi = {
      ...corpusApi(),
      fetch: async () =>
        new Promise(resolve => {
          releasePage = () => resolve({ ok: true, rows: [["stale-page"]], hasMore: false });
        }),
    };
    await act(async () => {
      root.render(createElement(Data, { api, sessionId: "session-a", t }));
    });
    await flush();
    await openTable("agents");
    await click("[data-pgc-action='data-more']");
    await openTable("kb_chunks");

    await act(async () => {
      releasePage?.();
      await Promise.resolve();
    });
    await flush();

    expect(container.querySelector("[data-pgc-grid-table='public.kb_chunks']")).not.toBeNull();
    expect(container.querySelectorAll("[data-pgc-row]")).toHaveLength(tables.kb_chunks?.rows.length ?? 0);
    expect(container.querySelector("[data-pgc-data-page-error]")).toBeNull();
  });

  it("paginates a large array face and omits an unusable literal", async () => {
    const big = Array.from({ length: 150 }, (_, index) => `host-${String(index)}`);
    const api: PgConsoleApi = {
      ...corpusApi(),
      execute: async (request: ExecuteRequest) => ({
        ok: true,
        executionId: request.executionId,
        results: [{ command: "SELECT", rowCount: 1, rows: [[1, big]], columns: embedColumns }],
        durationMs: 1,
      }),
    };
    await act(async () => {
      root.render(createElement(Data, { api, sessionId: "session-a", t }));
    });
    await flush();
    await openTable("embed_hosts");
    await clickCell(0, 1);
    expect(drawer()?.querySelectorAll("[data-pgc-array-index]")).toHaveLength(100);
    await click("[data-pgc-action='array-more']");
    expect(drawer()?.querySelectorAll("[data-pgc-array-index]")).toHaveLength(150);
    expect(drawer()?.querySelector("[data-pgc-pg-literal]")).toBeTruthy();
  });

  it("replaces a huge array's literal with a note", async () => {
    const huge = Array.from({ length: 1001 }, (_, index) => `host-${String(index)}`);
    const api: PgConsoleApi = {
      ...corpusApi(),
      execute: async (request: ExecuteRequest) => ({
        ok: true,
        executionId: request.executionId,
        results: [{ command: "SELECT", rowCount: 1, rows: [[1, huge]], columns: embedColumns }],
        durationMs: 1,
      }),
    };
    await act(async () => {
      root.render(createElement(Data, { api, sessionId: "session-a", t }));
    });
    await flush();
    await openTable("embed_hosts");
    await clickCell(0, 1);
    expect(drawer()?.querySelector("[data-pgc-pg-literal]")).toBeNull();
    expect(drawer()?.querySelector("[data-pgc-literal-omitted]")).toBeTruthy();
  });

  it("offers no full-value button for a truncated cell on a fetched page", async () => {
    const base = corpusApi();
    const api: PgConsoleApi = {
      ...base,
      execute: async (request: ExecuteRequest) => ({
        ok: true,
        executionId: request.executionId,
        results: [{ command: "SELECT", rowCount: 1, rows: [["first", 1]], columns: joinedColumns }],
        cursor: { hasMore: true },
        durationMs: 1,
      }),
      fetch: async () => ({ ok: true, rows: [[{ $trunc: { kind: "text", full: 5000 } }, 2]], hasMore: false }),
    };
    await act(async () => {
      root.render(createElement(Data, { api, sessionId: "session-a", t }));
    });
    await flush();
    await openTable("joined");
    await click("[data-pgc-action='data-more']");
    expect(container.querySelectorAll("[data-pgc-row]")).toHaveLength(2);

    await clickCell(1, 0);
    expect(drawer()?.querySelector("[data-pgc-drawer-truncated]")).toBeTruthy();
    expect(drawer()?.querySelector("[data-pgc-action='load-full']")).toBeNull();
    expect(drawer()?.querySelector("[data-pgc-drawer-unretained]")).toBeTruthy();
  });
});

describe("table focus", () => {
  interface FocusTarget {
    readonly schema: string;
    readonly name: string;
    readonly nonce: number;
  }

  // One API face for the whole test: a fresh object per render would re-run
  // every fetch effect and make the panel look like it lost the table.
  const api = corpusApi();

  async function render(focus: FocusTarget | undefined): Promise<void> {
    await act(async () => {
      root.render(
        createElement(Data, {
          api,
          sessionId: "session-a",
          t,
          ...(focus === undefined ? {} : { focus }),
        }),
      );
    });
    await flush();
  }

  function gridTable(): string | null {
    return container.querySelector("[data-pgc-grid-table]")?.getAttribute("data-pgc-grid-table") ?? null;
  }

  it("selects the named table as soon as the catalog arrives", async () => {
    await render({ schema: "public", name: "embed_hosts", nonce: 1 });
    expect(gridTable()).toBe("public.embed_hosts");
    expect(container.querySelectorAll("[data-pgc-row]")).toHaveLength(1);
  });

  it("hands the reader control after the first focus and only a new nonce selects again", async () => {
    await render({ schema: "public", name: "embed_hosts", nonce: 1 });
    await openTable("agents");
    expect(gridTable()).toBe("public.agents");

    // A re-render with the same focus (same nonce) must not steal the table back.
    await render({ schema: "public", name: "embed_hosts", nonce: 1 });
    expect(gridTable()).toBe("public.agents");

    // A new delivery is a new navigation.
    await render({ schema: "public", name: "embed_hosts", nonce: 2 });
    expect(gridTable()).toBe("public.embed_hosts");
  });

  it("names a table the catalog does not contain instead of failing silently", async () => {
    await render({ schema: "public", name: "no_such_table", nonce: 1 });
    expect(gridTable()).toBeNull();
    expect(container.querySelector("[data-pgc-data-focus-missing]")?.textContent).toContain("public.no_such_table");
  });
});
