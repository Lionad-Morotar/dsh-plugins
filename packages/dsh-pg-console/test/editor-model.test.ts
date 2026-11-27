/**
 * The editor's pure decisions and its completion wiring.
 *
 * The completion cases here do not assert that an extension was configured;
 * they build a real `EditorState` with the real `@codemirror/lang-sql`
 * extension and invoke the real completion source through the state's language
 * data. That is the only way to prove the gateway's nested payload reaches the
 * popup without a browser, and it is exactly the path the browser acceptance
 * then drives with real catalog data.
 */
import { CompletionContext, type CompletionSource } from "@codemirror/autocomplete";
import { EditorState } from "@codemirror/state";
import { describe, expect, it } from "vitest";

import type { SchemaCompletionWire } from "../src/shared.ts";
import { schemaExtension } from "../src/client/editor/language.ts";
import {
  completionAnswerOf,
  defaultSchemaOf,
  extractParameters,
  parameterValuesOf,
  shouldReconfigure,
} from "../src/client/editor/model.ts";

const SCHEMA: SchemaCompletionWire = {
  public: {
    agent_tools: ["id", "agent_id", "tool_id", "created_at", "deleted_at"],
    agents: ["id", "name"],
  },
  drizzle: {
    agent_tools: ["x"],
  },
};

/** Every option label the real completion sources offer at the end of `doc`. */
async function completionsAt(doc: string, data: SchemaCompletionWire | undefined): Promise<string[]> {
  const state = EditorState.create({ doc, extensions: [schemaExtension(data)] });
  const sources = state.languageDataAt<CompletionSource>("autocomplete", doc.length);
  const labels: string[] = [];
  for (const source of sources) {
    const result = await source(new CompletionContext(state, doc.length, false));
    if (result !== null) labels.push(...result.options.map(option => option.label));
  }
  return labels;
}

describe("extractParameters", () => {
  it("collects positional parameters in ordinal order, once each", () => {
    expect(extractParameters("select * from t where a = $2 and b = $1 and c = $2")).toEqual([
      { name: "$1", ordinal: 1 },
      { name: "$2", ordinal: 2 },
    ]);
  });

  it("ignores a parameter that is inside a string literal", () => {
    expect(extractParameters("select '$1', $2")).toEqual([{ name: "$2", ordinal: 2 }]);
    expect(extractParameters("select 'it''s $1', $3")).toEqual([{ name: "$3", ordinal: 3 }]);
  });

  it("ignores a parameter inside a quoted identifier", () => {
    expect(extractParameters('select "$1" from t')).toEqual([]);
  });

  it("leaves a dollar that continues an unquoted identifier inside that name", () => {
    // `amount$1` is one legal column name (PostgreSQL identifiers may contain
    // `$`), so treating it as a parameter would bind a value the statement has
    // no place for and the server would reject it with 08P01.
    expect(extractParameters("select amount$1 from measurements")).toEqual([]);
    expect(extractParameters("select price$2, $1 from t")).toEqual([{ name: "$1", ordinal: 1 }]);
  });

  it("ignores comments, including nested block comments", () => {
    expect(extractParameters("-- $1\nselect $2")).toEqual([{ name: "$2", ordinal: 2 }]);
    expect(extractParameters("/* $1 /* $2 */ $3 */ select $4")).toEqual([{ name: "$4", ordinal: 4 }]);
  });

  it("treats dollar-quoted bodies as data, tagged or not", () => {
    expect(extractParameters("select $$ $1 $$, $2")).toEqual([{ name: "$2", ordinal: 2 }]);
    expect(extractParameters("select $tag$ $1 $tag$, $3")).toEqual([{ name: "$3", ordinal: 3 }]);
  });

  it("returns nothing for statements without parameters", () => {
    expect(extractParameters("select 1")).toEqual([]);
    expect(extractParameters("")).toEqual([]);
  });
});

describe("parameterValuesOf", () => {
  it("returns undefined when the statement has no parameters", () => {
    expect(parameterValuesOf([], {})).toBeUndefined();
  });

  it("builds a dense positional array, filling holes with null", () => {
    expect(parameterValuesOf([{ name: "$1", ordinal: 1 }, { name: "$3", ordinal: 3 }], { 1: "left", 3: "right" })).toEqual([
      "left",
      null,
      "right",
    ]);
  });
});

describe("defaultSchemaOf", () => {
  it("prefers public, which is where the console's corpus lives", () => {
    expect(defaultSchemaOf(SCHEMA)).toBe("public");
  });

  it("uses the only schema when there is exactly one", () => {
    expect(defaultSchemaOf({ analytics: { events: ["id"] } })).toBe("analytics");
  });

  it("leaves the default open when several schemas exist without public", () => {
    expect(defaultSchemaOf({ a: { t: ["id"] }, b: { t: ["id"] } })).toBeUndefined();
  });
});

describe("completion wiring", () => {
  it("offers a matching public table while typing after FROM", async () => {
    const labels = await completionsAt("SELECT * FROM agent_to", SCHEMA);
    expect(labels).toContain("agent_tools");
  });

  it("offers the table's columns after `table.`", async () => {
    const labels = await completionsAt("SELECT * FROM agent_tools.", SCHEMA);
    expect(labels).toEqual(expect.arrayContaining(["id", "agent_id", "tool_id", "created_at", "deleted_at"]));
  });

  it("keeps same-named tables in different schemas apart", async () => {
    const publicColumns = await completionsAt("SELECT * FROM public.agent_tools.", SCHEMA);
    expect(publicColumns).toContain("agent_id");
    expect(publicColumns).not.toContain("x");

    const drizzleColumns = await completionsAt("SELECT * FROM drizzle.agent_tools.", SCHEMA);
    expect(drizzleColumns).toContain("x");
  });

  it("completes keywords before any catalog data arrives", async () => {
    const labels = await completionsAt("SELEC", undefined);
    expect(labels.map(label => label.toUpperCase())).toContain("SELECT");
  });
});

describe("completion answers", () => {
  const data: SchemaCompletionWire = { public: { agents: ["id"] } };

  it("reads a completion answer as the data it is, with its fingerprint", () => {
    expect(
      completionAnswerOf({ ok: true, version: "v1", scope: "all", domain: "completion", data }),
    ).toEqual({ kind: "data", version: "v1", data });
  });

  it("reads the unchanged short-circuit without inventing data", () => {
    expect(completionAnswerOf({ ok: true, version: "v1", scope: "all", unchanged: true })).toEqual({ kind: "unchanged" });
  });

  it("carries the gateway's message on a domain error", () => {
    expect(
      completionAnswerOf({
        ok: false,
        error: { kind: "gateway", code: "connect-failed", message: "no connection" },
      }),
    ).toEqual({ kind: "error", message: "no connection" });
  });

  it("reconfigures exactly when the fingerprint moved", () => {
    const fresh = completionAnswerOf({ ok: true, version: "v2", scope: "all", domain: "completion", data });
    expect(shouldReconfigure(undefined, fresh)).toBe(true);
    expect(shouldReconfigure("v1", fresh)).toBe(true);
    expect(shouldReconfigure("v2", fresh)).toBe(false);
    expect(shouldReconfigure("v1", { kind: "unchanged" })).toBe(false);
  });
});
