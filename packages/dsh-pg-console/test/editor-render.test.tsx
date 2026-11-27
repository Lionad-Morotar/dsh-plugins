// @vitest-environment jsdom
/**
 * The editor through a real React root and a real CodeMirror view.
 *
 * jsdom has no layout, so the completion popup itself is not asserted here —
 * the popup path is covered in `editor-model.test.ts` by invoking the real
 * completion source, and in the browser by the acceptance run. What this suite
 * owns is the wiring around the editor: the catalog request the panel makes,
 * the parameter inputs the scanner produces, the request the run button sends,
 * and the fact that a changed fingerprint really swaps the configured schema.
 */
import { CompletionContext } from "@codemirror/autocomplete";
import { EditorView } from "@codemirror/view";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type {
  DomainErrorResponse,
  ExecuteRequest,
  ExecuteResponse,
  SchemaCompletionWire,
  SchemaResponse,
  SchemaUnchangedResponse,
} from "../src/shared.ts";
import type { PgConsoleApi, SchemaApiQuery } from "../src/client/api.ts";
import { bindCopy } from "../src/client/copy.ts";
import { Editor } from "../src/client/editor/Editor.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");

interface FakeState {
  bindingEntry: string | null;
  /** Completion answers, served in order; the last one repeats. */
  readonly schemaAnswers: readonly (SchemaResponse | SchemaUnchangedResponse | DomainErrorResponse)[];
  readonly schemaQueries: SchemaApiQuery[];
  answer: ExecuteResponse | DomainErrorResponse;
  readonly requests: ExecuteRequest[];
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
    resolveBinding: async () =>
      state.bindingEntry === null
        ? { ok: true, entryId: null, source: "none", workspacePath: "/work" }
        : { ok: true, entryId: state.bindingEntry, source: "workspace", workspacePath: "/work" },
    setBinding: unused,
    setOverride: unused,
    envCandidates: unused,
    probe: unused,
    databases: unused,
    schema: async query => {
      state.schemaQueries.push(query);
      return state.schemaAnswers[Math.min(state.schemaQueries.length - 1, state.schemaAnswers.length - 1)]!;
    },
    ddl: unused,
    execute: async request => {
      state.requests.push(request);
      return state.answer;
    },
    cell: unused,
    fetch: unused,
    cancel: unused,
    release: unused,
    openSqlSession: unused,
    sqlSession: unused,
    closeSqlSession: unused,
    sessionConfig: unused,
    saveSessionConfig: unused,
    perfStats: unused,
    explain: unused,
    history: unused,
    deleteHistory: unused,
    clearHistory: unused,
    writeCatalog: unused,
    write: unused,
  };
}

const COMPLETION: SchemaCompletionWire = {
  public: { agent_tools: ["id", "agent_id", "tool_id"] },
};

const schemaAnswer = (version: string, data: SchemaCompletionWire): SchemaResponse => ({
  ok: true,
  version,
  scope: "all",
  domain: "completion",
  data,
});

const okAnswer = (): ExecuteResponse => ({
  ok: true,
  executionId: "e1",
  results: [{ command: "SELECT", rowCount: 1, rows: [["tool"]], columns: [{ name: "tool", oid: 25, typeName: "text" }] }],
  durationMs: 3,
});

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

async function settle(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

async function mount(state: FakeState): Promise<EditorView | null> {
  await act(async () => {
    root.render(createElement(Editor, { api: fakeApi(state), sessionId: "session-a", t }));
  });
  await settle();
  const host = container.querySelector<HTMLElement>("[data-pgc-editor-cm]");
  return host === null ? null : EditorView.findFromDOM(host);
}

/** Replace the editor's document through CodeMirror, the way a paste would. */
async function type(view: EditorView, text: string): Promise<void> {
  await act(async () => {
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text } });
  });
  await settle();
}

async function click(action: string): Promise<void> {
  const button = container.querySelector<HTMLButtonElement>(`[data-pgc-action='${action}']`);
  expect(button).not.toBeNull();
  if (button === null) return;
  await act(async () => {
    button.click();
  });
  await settle();
}

/** Every option label the live view's configured schema offers at its end. */
async function completions(view: EditorView): Promise<string[]> {
  const state = view.state;
  const pos = state.doc.length;
  const sources = state.languageDataAt<(context: CompletionContext) => unknown>("autocomplete", pos);
  const labels: string[] = [];
  for (const source of sources) {
    const result = (await source(new CompletionContext(state, pos, false))) as
      | { options: readonly { label: string }[] }
      | null;
    if (result !== null) labels.push(...result.options.map(option => option.label));
  }
  return labels;
}

describe("query editor", () => {
  it("mounts a CodeMirror editor and asks the gateway for the completion domain", async () => {
    const state: FakeState = {
      bindingEntry: "entry-1",
      schemaAnswers: [schemaAnswer("v1", COMPLETION)],
      schemaQueries: [],
      answer: okAnswer(),
      requests: [],
    };
    const view = await mount(state);

    expect(view).not.toBeNull();
    expect(container.querySelector(".cm-editor")).not.toBeNull();
    expect(state.schemaQueries[0]).toMatchObject({ entryId: "entry-1", domain: "completion", scope: "all" });
    expect(state.schemaQueries[0]?.knownVersion).toBeUndefined();

    // The configured schema really reaches the completion source.
    await type(view!, "SELECT * FROM agent_to");
    expect(await completions(view!)).toContain("agent_tools");
  });

  it("disables execution until the session has a bound entry", async () => {
    const state: FakeState = {
      bindingEntry: null,
      schemaAnswers: [],
      schemaQueries: [],
      answer: okAnswer(),
      requests: [],
    };
    await mount(state);
    const run = container.querySelector<HTMLButtonElement>("[data-pgc-action='run-editor']");
    expect(run?.disabled).toBe(true);
    expect(container.textContent).toContain("没有绑定条目");
    expect(state.schemaQueries).toHaveLength(0);
  });

  it("turns scanned parameters into inputs and sends them positionally", async () => {
    const state: FakeState = {
      bindingEntry: "entry-1",
      schemaAnswers: [schemaAnswer("v1", COMPLETION)],
      schemaQueries: [],
      answer: okAnswer(),
      requests: [],
    };
    const view = await mount(state);
    await type(view!, "SELECT * FROM agents WHERE id = $1 AND name = $2");

    const labels = [...container.querySelectorAll("[data-pgc-param]")].map(node => node.getAttribute("data-pgc-param"));
    expect(labels).toEqual(["$1", "$2"]);

    const inputs = [...container.querySelectorAll<HTMLInputElement>(".pgc-param-input")];
    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
      setter?.call(inputs[0], "7");
      inputs[0]?.dispatchEvent(new Event("input", { bubbles: true }));
      setter?.call(inputs[1], "lionad");
      inputs[1]?.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await settle();

    await click("run-editor");

    expect(state.requests).toHaveLength(1);
    expect(state.requests[0]).toMatchObject({
      entryId: "entry-1",
      sessionId: "session-a",
      source: "editor",
      sql: "SELECT * FROM agents WHERE id = $1 AND name = $2",
      params: ["7", "lionad"],
    });
    expect(container.querySelector("[data-pgc-result]")).not.toBeNull();
  });

  it("sends no params array when the statement has no parameters", async () => {
    const state: FakeState = {
      bindingEntry: "entry-1",
      schemaAnswers: [schemaAnswer("v1", COMPLETION)],
      schemaQueries: [],
      answer: okAnswer(),
      requests: [],
    };
    const view = await mount(state);
    await type(view!, "SELECT 1");
    await click("run-editor");
    expect(state.requests[0]?.params).toBeUndefined();
  });

  it("reconfigures the completion schema when the fingerprint changed", async () => {
    const next: SchemaCompletionWire = {
      public: { agent_tools: ["id"], agent_notes: ["id", "body"] },
    };
    const state: FakeState = {
      bindingEntry: "entry-1",
      schemaAnswers: [schemaAnswer("v1", COMPLETION), schemaAnswer("v2", next)],
      schemaQueries: [],
      answer: okAnswer(),
      requests: [],
    };
    const view = await mount(state);
    await type(view!, "SELECT * FROM agent_to");
    expect(await completions(view!)).not.toContain("agent_notes");

    await click("refresh-completion");

    expect(state.schemaQueries[1]).toMatchObject({ entryId: "entry-1", domain: "completion", knownVersion: "v1" });
    // The new fingerprint's tables are reachable through the live view.
    await type(view!, "SELECT * FROM agent_no");
    expect(await completions(view!)).toContain("agent_notes");
  });

  it("keeps the current schema when the gateway answers unchanged", async () => {
    const state: FakeState = {
      bindingEntry: "entry-1",
      schemaAnswers: [schemaAnswer("v1", COMPLETION), { ok: true, version: "v1", scope: "all", unchanged: true }],
      schemaQueries: [],
      answer: okAnswer(),
      requests: [],
    };
    const view = await mount(state);
    await type(view!, "SELECT * FROM agent_to");
    await click("refresh-completion");
    expect(state.schemaQueries[1]?.knownVersion).toBe("v1");
    expect(await completions(view!)).toContain("agent_tools");
    expect(container.querySelector("[data-pgc-completion-error]")).toBeNull();
  });

  it("renders a completion failure instead of silently showing an empty list", async () => {
    const state: FakeState = {
      bindingEntry: "entry-1",
      schemaAnswers: [{ ok: false, error: { kind: "gateway", code: "connect-failed", message: "ECONNREFUSED" } }],
      schemaQueries: [],
      answer: okAnswer(),
      requests: [],
    };
    await mount(state);
    expect(container.querySelector("[data-pgc-completion-error]")?.textContent).toContain("ECONNREFUSED");
  });
});
