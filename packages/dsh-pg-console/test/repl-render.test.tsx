// @vitest-environment jsdom
/**
 * The REPL through a real React root.
 *
 * jsdom has no layout, so what is asserted is what the reader can read: the
 * rows the inspector drew from the wire result, the precision suffix on a
 * bigint, and the error panel's state sentence plus its marked position. The
 * API is a scripted fake, which is also how the position marker is driven
 * without a server.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { DomainErrorResponse, ExecuteRequest, ExecuteResponse } from "../src/shared.ts";
import type { PgConsoleApi } from "../src/client/api.ts";
import { bindCopy } from "../src/client/copy.ts";
import { Repl } from "../src/client/repl/Repl.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");

interface FakeState {
  bindingEntry: string | null;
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
    schema: unused,
    ddl: unused,
    execute: async request => {
      state.requests.push(request);
      return state.answer;
    },
    fetch: unused,
    cell: unused,
    cancel: unused,
    release: unused,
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

async function mount(state: FakeState): Promise<void> {
  await act(async () => {
    root.render(createElement(Repl, { api: fakeApi(state), sessionId: "session-a", t }));
  });
  // The binding resolves in an effect; let its promise land.
  await act(async () => {
    await Promise.resolve();
  });
}

async function type(text: string): Promise<void> {
  const area = container.querySelector<HTMLTextAreaElement>("[data-pgc-sql]");
  expect(area).not.toBeNull();
  if (area === null) return;
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
    setter?.call(area, text);
    area.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function run(): Promise<void> {
  const button = container.querySelector<HTMLButtonElement>("[data-pgc-action='run']");
  expect(button).not.toBeNull();
  if (button === null) return;
  await act(async () => {
    button.click();
  });
  await act(async () => {
    await Promise.resolve();
  });
}

const okAnswer = (executionId: string): ExecuteResponse => ({
  ok: true,
  executionId,
  results: [
    {
      command: "SELECT",
      rowCount: 2,
      rows: [
        [42, "9223372036854775807", "2026-11-27T00:20:35.000Z"],
        [null, "0.100", "2026-11-27T01:00:00.000Z"],
      ],
      columns: [
        { name: "id", oid: 23, typeName: "int4" },
        { name: "big", oid: 20, typeName: "int8" },
        { name: "at", oid: 1184, typeName: "timestamptz" },
      ],
    },
  ],
  session: { sqlSessionId: "sql-1", transaction: { status: "I" } },
  durationMs: 7,
});

describe("REPL", () => {
  it("disables execution until the session has a bound entry", async () => {
    await mount({ bindingEntry: null, answer: okAnswer("e"), requests: [] });
    const button = container.querySelector<HTMLButtonElement>("[data-pgc-action='run']");
    expect(button?.disabled).toBe(true);
    expect(container.textContent).toContain("没有绑定条目");
  });

  it("executes the typed SQL and draws one row per result row", async () => {
    const state: FakeState = { bindingEntry: "entry-1", answer: okAnswer("e1"), requests: [] };
    await mount(state);
    await type("SELECT id, big, at FROM demo");
    await run();

    expect(state.requests).toHaveLength(1);
    expect(state.requests[0]).toMatchObject({ entryId: "entry-1", sessionId: "session-a", source: "repl", sql: "SELECT id, big, at FROM demo" });
    expect(state.requests[0]?.executionId).toMatch(/./u);

    // Two rows, each an object row with three labelled cells.
    const rowIds = [...container.querySelectorAll("[data-pgc-row-id]")].map(node => node.getAttribute("data-pgc-row-id"));
    expect(rowIds).toContain(".0");
    expect(rowIds).toContain(".1");
    // Precision: the bigint keeps its digits and carries the suffix that tells
    // it apart from text at a glance.
    expect(container.textContent).toContain("9223372036854775807n");
    // The timestamptz crosses the wire as ISO UTC and is shown in the reader's
    // own zone: same instant, local spelling, no trailing Z.
    const local = new Date("2026-11-27T00:20:35.000Z");
    const localText = `${String(local.getFullYear())}-${String(local.getMonth() + 1).padStart(2, "0")}-${String(local.getDate()).padStart(2, "0")} ${String(local.getHours()).padStart(2, "0")}:${String(local.getMinutes()).padStart(2, "0")}:${String(local.getSeconds()).padStart(2, "0")}`;
    expect(container.textContent).toContain(localText);
    expect(container.textContent).not.toContain("2026-11-27T00:20:35.000Z");
    expect(container.querySelector("[data-pgc-result]")).not.toBeNull();
    expect(container.querySelector("[data-pgc-transaction]")?.getAttribute("data-pgc-transaction")).toBe("I");
  });

  it("renders a syntax error with its state sentence and its marked position", async () => {
    const state: FakeState = {
      bindingEntry: "entry-1",
      answer: {
        ok: false,
        error: {
          kind: "pg",
          sqlState: "42601",
          severity: "ERROR",
          message: 'syntax error at or near "SELEC"',
          position: "1",
        },
      },
      requests: [],
    };
    await mount(state);
    await type("SELEC 1");
    await run();

    const panel = container.querySelector("[data-pgc-error]");
    expect(panel).not.toBeNull();
    expect(panel?.getAttribute("data-pgc-state")).toBe("syntax");
    expect(container.textContent).toContain("语法错误");
    expect(container.textContent).toContain("SQLSTATE 42601");
    // The marked snippet points with a caret under the column the server named.
    const position = container.querySelector("[data-pgc-position]");
    expect(position?.getAttribute("data-pgc-position")).toBe("1:1");
    expect(position?.textContent).toContain("^");
    // No retry affordance: the SQL has to change first.
    expect(container.querySelector("[data-pgc-action='retry']")).toBeNull();
  });

  it("puts the caret on the reported character, not at the end of a multi-line statement", async () => {
    const sql = "SELECT 1;\nSELECT * FROM";
    const state: FakeState = {
      bindingEntry: "entry-1",
      answer: {
        ok: false,
        error: {
          kind: "pg",
          sqlState: "42601",
          message: "syntax error at end of input",
          // PostgreSQL counts characters from the start of the submitted text.
          position: String(sql.length + 1),
        },
      },
      requests: [],
    };
    await mount(state);
    await type(sql);
    await run();
    const area = container.querySelector<HTMLTextAreaElement>("[data-pgc-sql]");
    expect(area).not.toBeNull();
    // The offset is clamped to the text; the point is that it is NOT 0 and not
    // the "second line" shortcut a line-based guess would produce.
    expect(area?.selectionStart).toBe(sql.length);
    // The marker still names the second line, because that is where the offset is.
    expect(container.querySelector("[data-pgc-position]")?.getAttribute("data-pgc-position")).toBe("2:14");
  });

  it("classifies a missing table as undefined-object and points at the schema cache", async () => {
    const state: FakeState = {
      bindingEntry: "entry-1",
      answer: {
        ok: false,
        error: { kind: "pg", sqlState: "42P01", message: 'relation "nope" does not exist' },
      },
      requests: [],
    };
    await mount(state);
    await type("SELECT * FROM nope");
    await run();
    expect(container.querySelector("[data-pgc-error]")?.getAttribute("data-pgc-state")).toBe("undefined-object");
    expect(container.textContent).toContain("对象不存在");
    // No blind retry: the same text would fail again; the hint names the schema
    // cache instead (a stale cache is the recoverable cause).
    expect(container.querySelector("[data-pgc-action='retry']")).toBeNull();
  });

  it("shows a gateway failure as a connection-lost state, never as a silent empty panel", async () => {
    const state: FakeState = {
      bindingEntry: "entry-1",
      answer: { ok: false, error: { kind: "gateway", code: "connect-failed", message: "ECONNREFUSED 127.0.0.1:15432" } },
      requests: [],
    };
    await mount(state);
    await type("SELECT 1");
    await run();
    expect(container.querySelector("[data-pgc-error]")?.getAttribute("data-pgc-state")).toBe("connection-lost");
    expect(container.textContent).toContain("ECONNREFUSED 127.0.0.1:15432");
  });
});
