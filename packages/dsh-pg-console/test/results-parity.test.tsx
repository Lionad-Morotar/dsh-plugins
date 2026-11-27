// @vitest-environment jsdom
/**
 * One renderer, two panels.
 *
 * The REPL used to carry its own copy of the result and error cards; the editor
 * already drew the shared ones. The wrap-up slice deleted the copy, and this
 * suite is the regression guard for the two cases where the copies had drifted:
 * a multi-statement failure that produced results before the failing statement,
 * and the aborted-transaction state with its ROLLBACK affordance.
 *
 * The assertion is DOM equality against a direct render of the shared
 * components with the same outcome: if a local copy ever grows back, the REPL
 * card stops matching the shared card here first.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { DomainErrorResponse, ExecuteFailure, ExecuteRequest, ExecuteResponse, ResultSet } from "../src/shared.ts";
import type { PgConsoleApi } from "../src/client/api.ts";
import { bindCopy } from "../src/client/copy.ts";
import { Repl } from "../src/client/repl/Repl.tsx";
import { positionInfo } from "../src/client/repl/model.ts";
import { ErrorPanel, ResultPanel, type Outcome } from "../src/client/results.tsx";
import { uiStateOf } from "../src/client/sqlstate.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = bindCopy("zh");

type ExecuteAnswer = ExecuteResponse | ExecuteFailure | DomainErrorResponse;

const PARTIAL: ResultSet = {
  command: "SELECT",
  rowCount: 1,
  rows: [[1]],
  columns: [{ name: "n", oid: 23, typeName: "int4" }],
};

function fakeApi(answer: ExecuteAnswer, requests: ExecuteRequest[]): PgConsoleApi {
  const unused = async (): Promise<never> => {
    throw new Error("not used in this suite");
  };
  return {
    registry: unused,
    saveInstance: unused,
    deleteInstance: unused,
    saveEntry: unused,
    deleteEntry: unused,
    resolveBinding: async () => ({ ok: true, entryId: "entry-1", source: "workspace", workspacePath: "/work" }),
    setBinding: unused,
    setOverride: unused,
    envCandidates: unused,
    probe: unused,
    databases: unused,
    schema: unused,
    ddl: unused,
    execute: async request => {
      requests.push(request);
      return answer;
    },
    fetch: unused,
    cell: unused,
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

let root: Root;
let container: HTMLDivElement;
let referenceRoot: Root;
let reference: HTMLDivElement;

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  reference = document.createElement("div");
  document.body.append(reference);
  referenceRoot = createRoot(reference);
});

afterEach(() => {
  act(() => root.unmount());
  act(() => referenceRoot.unmount());
  container.remove();
  reference.remove();
});

async function settle(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

async function runRepl(sql: string, answer: ExecuteAnswer): Promise<void> {
  const requests: ExecuteRequest[] = [];
  await act(async () => {
    root.render(createElement(Repl, { api: fakeApi(answer, requests), sessionId: "session-a", t }));
  });
  await settle();
  const textarea = container.querySelector<HTMLTextAreaElement>("[data-pgc-sql]");
  expect(textarea).not.toBeNull();
  if (textarea === null) return;
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
  await act(async () => {
    setter?.call(textarea, sql);
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
  });
  const runButton = container.querySelector<HTMLButtonElement>("[data-pgc-action='run']");
  expect(runButton).not.toBeNull();
  await act(async () => {
    runButton?.click();
  });
  await settle();
}

async function renderReference(outcome: Extract<Outcome, { kind: "error" }>): Promise<void> {
  await act(async () => {
    referenceRoot.render(
      createElement(
        "div",
        null,
        createElement(ErrorPanel, { outcome, t }),
        outcome.results?.[0] === undefined ? null : createElement(ResultPanel, { result: outcome.results[0], t }),
      ),
    );
  });
  await settle();
}

describe("shared result and error cards", () => {
  it("draws the REPL's partial results and abort card exactly as the shared components do", async () => {
    const sql = "BEGIN; SELECT 1; SELECT 1/0";
    const answer: ExecuteFailure = {
      ok: false,
      error: { kind: "pg", sqlState: "25P02", message: "current transaction is aborted" },
      results: [PARTIAL],
    };
    await runRepl(sql, answer);

    const errorOutcome: Extract<Outcome, { kind: "error" }> = {
      kind: "error",
      state: uiStateOf(answer.error),
      error: answer.error,
      position: positionInfo(sql, undefined),
      results: [PARTIAL],
    };
    await renderReference(errorOutcome);

    const replError = container.querySelector("[data-pgc-error]");
    const sharedError = reference.querySelector("[data-pgc-error]");
    expect(replError).not.toBeNull();
    expect(replError?.outerHTML).toBe(sharedError?.outerHTML);

    const partial = container.querySelector("[data-pgc-partial-results]");
    expect(partial).not.toBeNull();
    const replResult = partial?.querySelector("[data-pgc-result]");
    const sharedResult = reference.querySelector("[data-pgc-result]");
    expect(replResult).not.toBeNull();
    expect(replResult?.outerHTML).toBe(sharedResult?.outerHTML);

    // The abort state is the second half of the guard: the card names the state
    // and the panel offers the rollback affordance the reader needs.
    expect(replError?.getAttribute("data-pgc-state")).toBe("transaction-aborted");
    expect(container.querySelector("[data-pgc-action='rollback']")).not.toBeNull();
  });
});
