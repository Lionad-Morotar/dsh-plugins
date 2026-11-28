/**
 * The CodeMirror language configuration, in one place.
 *
 * The ticket pinned the completion wiring as "the completion domain, straight
 * into `schemaCompletionSource`". That means this module must not reshape the
 * data: the nested `{[schema]: {[table]: string[]}}` the gateway sends is the
 * same object `sql()` receives. The only choice made here is which schema
 * lang-sql treats as default, and that is a pure decision in `model.ts`.
 *
 * Kept out of the component so tests can build an `EditorState` with the real
 * extension and ask the real completion source, without a DOM.
 */
import { PostgreSQL, sql } from "@codemirror/lang-sql";
import type { Extension } from "@codemirror/state";

import type { SchemaCompletionWire } from "../../shared.ts";
import { defaultSchemaOf } from "./model.ts";

/**
 * Build the SQL language extension for one completion picture.
 * @param data - the completion domain as the gateway sent it, or undefined
 *   while it is still loading (keywords still complete).
 * @returns the language support extension.
 */
export function schemaExtension(data: SchemaCompletionWire | undefined): Extension {
  if (data === undefined) return sql({ dialect: PostgreSQL });
  const defaultSchema = defaultSchemaOf(data);
  return sql({
    dialect: PostgreSQL,
    schema: data,
    ...(defaultSchema === undefined ? {} : { defaultSchema }),
  });
}
