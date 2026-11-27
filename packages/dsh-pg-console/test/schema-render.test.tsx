// @vitest-environment jsdom
/**
 * The schema tab through a real React root.
 *
 * jsdom has no layout, so the assertions are structural: which sections and
 * counts the tree shows, what identity each click sends to the host, and how a
 * refusal is rendered. The catalog itself is the sandbox suite's job; here the
 * API is a mutable fake so a refresh and a scope switch can be observed exactly
 * as the host would see them.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { DdlApiQuery, PgConsoleApi, SchemaApiQuery } from "../src/client/api.ts";
import { bindCopy } from "../src/client/copy.ts";
import { createDemoApi, demoSchemaTree } from "../src/client/fixtures.ts";
import type { GraphProps } from "../src/client/schema/Graph.tsx";
import { Schema } from "../src/client/schema/Schema.tsx";
import type {
  DdlResponse,
  DomainErrorResponse,
  SchemaExtensionsWire,
  SchemaFkWire,
  SchemaResponse,
  SchemaScope,
  SchemaTreeWire,
  SchemaUnchangedResponse,
  WireEntry,
} from "../src/shared.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");

interface Harness {
  readonly api: PgConsoleApi;
  readonly schemaCalls: SchemaApiQuery[];
  readonly ddlCalls: DdlApiQuery[];
  setTree(next: SchemaTreeWire): void;
  setTreeForScope(scope: SchemaScope, next: SchemaTreeWire): void;
  setExtensions(next: SchemaExtensionsWire | DomainErrorResponse): void;
  setFk(next: SchemaFkWire | DomainErrorResponse): void;
  setDdl(next: DdlResponse | DomainErrorResponse): void;
  readonly state: { unchanged: boolean };
}

function createHarness(options: { readonly entries?: readonly WireEntry[] } = {}): Harness {
  const demo = createDemoApi();
  const schemaCalls: SchemaApiQuery[] = [];
  const ddlCalls: DdlApiQuery[] = [];
  let tree = demoSchemaTree();
  const treeByScope = new Map<SchemaScope, SchemaTreeWire>();
  let extensions: SchemaExtensionsWire | DomainErrorResponse = {
    extensions: [
      { name: "plpgsql", version: "1.0", schema: "pg_catalog" },
      { name: "vector", version: "0.8.2", schema: "public" },
    ],
  };
  let fk: SchemaFkWire | DomainErrorResponse = {
    edges: [
      { schema: "public", table: "agent_tools", name: "agent_tools_agent_fkey", cols: [1], refSchema: "public", refTable: "agents", refCols: [1] },
    ],
  };
  let ddl: DdlResponse | DomainErrorResponse = {
    ok: true,
    ddl: 'CREATE TABLE "public"."agents" (\n  "id" uuid NOT NULL\n);',
    source: "reconstructed",
    object: { kind: "table", schema: "public", name: "agents" },
  };
  const state = { unchanged: false };

  const registry = async () => ({
    ok: true as const,
    storage: "domain" as const,
    instances: [],
    entries: options.entries ?? [{ id: "entry-app", instanceId: "inst-demo", database: "appdb", label: "主库", readOnly: true }],
    bindings: [],
  });

  const api: PgConsoleApi = {
    ...demo,
    registry,
    schema: async (query): Promise<SchemaResponse | SchemaUnchangedResponse | DomainErrorResponse> => {
      schemaCalls.push(query);
      if (query.domain === "extensions") {
        // A refusal carries `ok:false`; the payload itself has no `ok` key.
        if ("ok" in extensions) return extensions;
        return { ok: true, version: "v1", scope: query.scope, domain: "extensions", data: extensions };
      }
      if (query.domain === "fk") {
        if ("ok" in fk) return fk;
        return { ok: true, version: "v1", scope: query.scope, domain: "fk", data: fk };
      }
      if (state.unchanged && query.knownVersion !== undefined) {
        return { ok: true, version: "v1", scope: query.scope, unchanged: true };
      }
      return { ok: true, version: "v1", scope: query.scope, domain: "tree", data: treeByScope.get(query.scope) ?? tree };
    },
    ddl: async query => {
      ddlCalls.push(query);
      return ddl;
    },
  };

  return {
    api,
    schemaCalls,
    ddlCalls,
    setTree: next => {
      tree = next;
    },
    setTreeForScope: (scope, next) => {
      treeByScope.set(scope, next);
    },
    setExtensions: next => {
      extensions = next;
    },
    setFk: next => {
      fk = next;
    },
    setDdl: next => {
      ddl = next;
    },
    state,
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
    await Promise.resolve();
  });
}

async function render(
  harness: Harness,
  options: {
    readonly loadGraph?: () => Promise<{ readonly Graph: (props: GraphProps) => React.ReactElement }>;
    readonly onOpenTable?: (schema: string, name: string) => void;
  } = {},
): Promise<void> {
  act(() => {
    root.render(
      createElement(Schema, {
        api: harness.api,
        sessionId: "s1",
        t,
        ...(options.loadGraph === undefined ? {} : { loadGraph: options.loadGraph }),
        ...(options.onOpenTable === undefined ? {} : { onOpenTable: options.onOpenTable }),
      }),
    );
  });
  await flush();
}

function node(kind: string, name: string): HTMLButtonElement {
  const found = container.querySelector(`[data-pgc-node-kind="${kind}"][data-pgc-node-name="${name}"]`);
  if (found === null) throw new Error(`no ${kind} node ${name}`);
  return found as HTMLButtonElement;
}

describe("Schema rendering", () => {
  it("renders the nine families with their counts", async () => {
    const harness = createHarness();
    await render(harness);
    expect(harness.schemaCalls[0]).toMatchObject({ entryId: "entry-app", domain: "tree", scope: "public" });
    const counts = (id: string) => container.querySelector(`[data-pgc-section-count="${id}"]`)?.textContent;
    expect(counts("tables")).toBe("2");
    expect(counts("views")).toBe("1");
    expect(counts("matviews")).toBe("1");
    expect(counts("sequences")).toBe("1");
    expect(counts("functions")).toBe("1");
    expect(counts("triggers")).toBe("1");
    expect(counts("enums")).toBe("1");
    expect(counts("types")).toBe("1");
    expect(container.querySelector('[data-pgc-version="v1"]')).not.toBeNull();
    // Tables is the section open by default; its rows are in the DOM.
    expect(node("table", "agents")).toBeTruthy();
  });

  it("renders the extensions list as a read-only gate", async () => {
    const harness = createHarness();
    await render(harness);
    act(() => (container.querySelector('[data-pgc-section-toggle="extensions"]') as HTMLButtonElement).click());
    await flush();
    expect(container.textContent).toContain("vector");
    expect(container.textContent).toContain("0.8.2");
  });

  it("opens a table's DDL preview", async () => {
    const harness = createHarness();
    await render(harness);
    act(() => node("table", "agents").click());
    await flush();
    expect(harness.ddlCalls[0]).toMatchObject({ entryId: "entry-app", kind: "table", schema: "public", name: "agents" });
    const preview = container.querySelector("[data-pgc-ddl]");
    expect(preview?.textContent).toContain('CREATE TABLE "public"."agents"');
    expect(container.querySelector("[data-pgc-ddl-object]")?.textContent).toContain("table public.agents");
    expect(container.querySelector('[data-pgc-ddl-source="reconstructed"]')).not.toBeNull();
  });

  it("opens a constraint from inside an expanded table, carrying the table identity", async () => {
    const harness = createHarness();
    await render(harness);
    const expander = container.querySelector('[data-pgc-expander="table:public::agents"]');
    if (expander === null) throw new Error("no expander");
    act(() => (expander as HTMLButtonElement).click());
    await flush();
    const constraint = node("constraint", "agents_pkey");
    expect(constraint.dataset.pgcNodeTable).toBe("agents");
    act(() => constraint.click());
    await flush();
    expect(harness.ddlCalls[0]).toMatchObject({ kind: "constraint", schema: "public", name: "agents_pkey", table: "agents" });
  });

  it("keeps the tree when the entry select re-fires the same entry", async () => {
    const harness = createHarness();
    await render(harness);
    const select = container.querySelector("[data-pgc-schema-entry]") as HTMLSelectElement;
    act(() => {
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
    await flush();
    expect(container.querySelector('[data-pgc-section-count="tables"]')?.textContent).toBe("2");
  });

  it("re-requests with scope=all when the scope toggle changes", async () => {
    const harness = createHarness();
    await render(harness);
    act(() => (container.querySelector('[data-pgc-scope="all"]') as HTMLButtonElement).click());
    await flush();
    expect(harness.schemaCalls.at(-1)).toMatchObject({ domain: "tree", scope: "all" });
  });

  it("passes the cached version on refresh and renders the unchanged notice", async () => {
    const harness = createHarness();
    await render(harness);
    harness.state.unchanged = true;
    act(() => (container.querySelector('[data-pgc-action="schema-refresh"]') as HTMLButtonElement).click());
    await flush();
    const treeCalls = harness.schemaCalls.filter(call => call.domain === "tree");
    expect(treeCalls.at(-1)).toMatchObject({ domain: "tree", scope: "public", knownVersion: "v1" });
    expect(container.querySelector("[data-pgc-schema-notice]")?.textContent).toContain("目录未变化");
  });

  it("restores the cached tree of the scope it returns to", async () => {
    const harness = createHarness();
    const allTree: SchemaTreeWire = {
      ...demoSchemaTree(),
      tables: [...demoSchemaTree().tables, { schema: "drizzle", name: "__drizzle_migrations", kind: "r", comment: null }],
    };
    harness.setTreeForScope("all", allTree);
    await render(harness);
    const counts = (id: string) => container.querySelector(`[data-pgc-section-count="${id}"]`)?.textContent;
    expect(counts("tables")).toBe("2");

    act(() => (container.querySelector('[data-pgc-scope="all"]') as HTMLButtonElement).click());
    await flush();
    expect(counts("tables")).toBe("3");

    // The public fingerprint still matches, so the third request short-circuits;
    // the tree it restores must be the public one, not the all-scope one.
    harness.state.unchanged = true;
    act(() => (container.querySelector('[data-pgc-scope="public"]') as HTMLButtonElement).click());
    await flush();
    expect(counts("tables")).toBe("2");
    expect(container.querySelector("[data-pgc-schema-notice]")?.textContent).toContain("目录未变化");
  });

  it("renders an ambiguous refusal with candidates and re-requests by oid", async () => {
    const harness = createHarness();
    harness.setDdl({
      ok: false,
      error: {
        kind: "gateway",
        code: "ambiguous-object",
        message: "4 overloads match",
        candidates: [
          { oid: "28105", args: "double precision" },
          { oid: "28107", args: "double precision[], integer, boolean" },
        ],
      },
    });
    await render(harness);
    // Functions is closed by default; open it first.
    act(() => (container.querySelector('[data-pgc-section-toggle="functions"]') as HTMLButtonElement).click());
    await flush();
    act(() => node("function", "agent_count").click());
    await flush();
    expect(container.querySelector("[data-pgc-ddl-error]")?.getAttribute("data-pgc-ddl-error")).toBe("ambiguous-object");
    const candidates = container.querySelectorAll("[data-pgc-candidate]");
    expect(candidates).toHaveLength(2);
    act(() => (candidates[1] as HTMLButtonElement).click());
    await flush();
    expect(harness.ddlCalls.at(-1)).toMatchObject({ kind: "function", name: "agent_count", oid: "28107", args: "double precision[], integer, boolean" });
  });

  it("renders the extensions gate when the domain is refused", async () => {
    const harness = createHarness();
    harness.setExtensions({ ok: false, error: { kind: "gateway", code: "entry-not-found", message: "no entry" } });
    await render(harness);
    expect(container.querySelector("[data-pgc-extensions-gate]")?.textContent).toContain("扩展清单不可用");
  });

  it("tells the reader when no entry exists", async () => {
    const harness = createHarness({ entries: [] });
    await render(harness);
    expect(container.querySelector("[data-pgc-panel=schema]")?.textContent).toContain("还没有连接条目");
  });
});

describe("Schema graph mode", () => {
  const FakeGraph = (props: GraphProps) =>
    createElement(
      "div",
      {
        "data-testid": "fake-graph",
        "data-graph-scope": props.scope,
        "data-graph-tables": String(props.tree.tables.length),
        "data-graph-edges": String(props.fk.edges.length),
      },
      createElement("button", {
        "data-testid": "fake-graph-open",
        onClick: () => props.onOpenTable("public", "agents"),
      }),
    );

  async function openGraph(options: {
    readonly harness?: Harness;
    readonly loadGraph?: () => Promise<{ readonly Graph: (props: GraphProps) => React.ReactElement }>;
    readonly onOpenTable?: (schema: string, name: string) => void;
  } = {}): Promise<{ harness: Harness; loads: () => number }> {
    const harness = options.harness ?? createHarness();
    let loads = 0;
    await render(harness, {
      loadGraph:
        options.loadGraph ??
        (async () => {
          loads += 1;
          return { Graph: FakeGraph };
        }),
      ...(options.onOpenTable === undefined ? {} : { onOpenTable: options.onOpenTable }),
    });
    act(() => (container.querySelector('[data-pgc-schema-mode="graph"]') as HTMLButtonElement).click());
    await flush();
    return { harness, loads: () => loads };
  }

  it("fetches the graph chunk and the fk domain on first use, then reuses both", async () => {
    const harness = createHarness();
    let loads = 0;
    await render(harness, {
      loadGraph: async () => {
        loads += 1;
        return { Graph: FakeGraph };
      },
    });
    // The text face never pays for the graph.
    expect(loads).toBe(0);
    expect(harness.schemaCalls.some(call => call.domain === "fk")).toBe(false);

    act(() => (container.querySelector('[data-pgc-schema-mode="graph"]') as HTMLButtonElement).click());
    await flush();
    expect(loads).toBe(1);
    expect(harness.schemaCalls.filter(call => call.domain === "fk")).toHaveLength(1);
    const graph = container.querySelector('[data-testid="fake-graph"]');
    expect(graph?.getAttribute("data-graph-scope")).toBe("public");
    expect(graph?.getAttribute("data-graph-tables")).toBe("4");
    expect(graph?.getAttribute("data-graph-edges")).toBe("1");

    // Back to text and into the graph again: neither the chunk nor the fk
    // payload is fetched twice for the same entry and scope.
    act(() => (container.querySelector('[data-pgc-schema-mode="text"]') as HTMLButtonElement).click());
    await flush();
    act(() => (container.querySelector('[data-pgc-schema-mode="graph"]') as HTMLButtonElement).click());
    await flush();
    expect(loads).toBe(1);
    expect(harness.schemaCalls.filter(call => call.domain === "fk")).toHaveLength(1);
  });

  it("re-reads the fk edges for the other scope", async () => {
    const { harness } = await openGraph();
    act(() => (container.querySelector('[data-pgc-scope="all"]') as HTMLButtonElement).click());
    await flush();
    const fkCalls = harness.schemaCalls.filter(call => call.domain === "fk");
    expect(fkCalls.map(call => call.scope)).toEqual(["public", "all"]);
  });

  it("hands a clicked node to the view as a table focus", async () => {
    const opened: string[] = [];
    await openGraph({
      onOpenTable: (schema, name) => opened.push(`${schema}.${name}`),
    });
    act(() => (container.querySelector('[data-testid="fake-graph-open"]') as HTMLButtonElement).click());
    expect(opened).toEqual(["public.agents"]);
  });

  it("renders a graph chunk failure with a retry that refetches", async () => {
    const harness = createHarness();
    let attempts = 0;
    await render(harness, {
      loadGraph: async () => {
        attempts += 1;
        if (attempts === 1) throw new Error("chunk 404");
        return { Graph: FakeGraph };
      },
    });
    act(() => (container.querySelector('[data-pgc-schema-mode="graph"]') as HTMLButtonElement).click());
    await flush();
    const failed = container.querySelector('[data-pgc-chunk="failed-schema"]');
    expect(failed?.textContent).toContain("chunk 404");
    act(() => (failed?.querySelector('[data-pgc-action="reload-schema"]') as HTMLButtonElement).click());
    await flush();
    expect(container.querySelector('[data-testid="fake-graph"]')).not.toBeNull();
  });

  it("renders an fk refusal in the graph area with a retry", async () => {
    const harness = createHarness();
    harness.setFk({ ok: false, error: { kind: "gateway", code: "entry-not-found", message: "no entry" } });
    await openGraph({ harness });
    expect(container.querySelector("[data-pgc-schema-graph-error]")?.textContent).toContain("no entry");
    harness.setFk({ edges: [] });
    act(() => (container.querySelector('[data-pgc-action="graph-retry"]') as HTMLButtonElement).click());
    await flush();
    expect(container.querySelector('[data-testid="fake-graph"]')?.getAttribute("data-graph-edges")).toBe("0");
  });
});
