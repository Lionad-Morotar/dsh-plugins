/**
 * The editor's pure model: what can be decided without a DOM, a CodeMirror
 * view or a server.
 *
 * Three pieces live here because each has a silent failure mode:
 *
 * - Parameter extraction is a scanner, not a regular expression. `$1` inside a
 *   string literal, a quoted identifier or a comment is not a parameter, and a
 *   `$tag$…$tag$` block is one string that may contain anything, including
 *   `$1`. A regex would bind a parameter the server never sees.
 * - The completion answer is used exactly as the gateway nests it. The only
 *   client-side decision is which schema lang-sql should treat as the default
 *   at the top level; the data itself is never reshaped.
 * - "Did the catalog version change" is the trigger for reconfiguring the
 *   editor, so it is stated once, as a function, instead of being inferred
 *   from React state at the call site.
 */
import type { DomainErrorResponse, SchemaCompletionWire, SchemaResponse, SchemaUnchangedResponse } from "../../shared.ts";

/** One positional parameter the statement refers to. */
export interface SqlParameter {
  /** The wire spelling, `$1`. */
  readonly name: string;
  /** The 1-based ordinal PostgreSQL assigned it. */
  readonly ordinal: number;
}

/** What one completion answer means for the panel. */
export type CompletionAnswer =
  | { readonly kind: "data"; readonly version: string; readonly data: SchemaCompletionWire }
  | { readonly kind: "unchanged" }
  | { readonly kind: "error"; readonly message: string };

/** Characters that may appear in a dollar-quote tag. */
const TAG_START = /[A-Za-z_]/u;
const TAG_PART = /[A-Za-z0-9_]/u;

/**
 * Scan a statement for the positional parameters it actually uses.
 *
 * PostgreSQL only has `$n` parameters (there is no named form), so the scan
 * collects distinct ordinals and returns them in ascending order. The scanner
 * walks the same lexical regions the server does: single-quoted strings with
 * doubled-quote escapes, double-quoted identifiers, line and block comments
 * (block comments nest in PostgreSQL), and dollar-quoted strings. A `$` that
 * continues an unquoted identifier belongs to that identifier (`amount$1` is a
 * legal column name, not parameter 1), which is why every `$` is checked
 * against the character before it.
 *
 * @param sql - the statement text.
 * @returns the parameters it refers to, ordered by ordinal.
 */
export function extractParameters(sql: string): SqlParameter[] {
  const ordinals = new Set<number>();
  let index = 0;

  /** Skip a single-quoted string starting at `start`; return the index after it. */
  const skipSingle = (start: number): number => {
    // Only the `E'…'` form gives backslash an escape meaning; a standard string
    // stores it verbatim, so treating it as an escape there would hide a quote.
    const escapes = (sql[start - 1] ?? "").toLowerCase() === "e" && !/[A-Za-z0-9_]/u.test(sql[start - 2] ?? "");
    let at = start + 1;
    while (at < sql.length) {
      if (escapes && sql[at] === "\\") {
        at += 2;
        continue;
      }
      if (sql[at] === "'") {
        if (sql[at + 1] === "'") {
          at += 2;
          continue;
        }
        return at + 1;
      }
      at += 1;
    }
    return sql.length;
  };

  /** Skip a double-quoted identifier starting at `start`; return the index after it. */
  const skipDouble = (start: number): number => {
    let at = start + 1;
    while (at < sql.length) {
      if (sql[at] === '"') {
        if (sql[at + 1] === '"') {
          at += 2;
          continue;
        }
        return at + 1;
      }
      at += 1;
    }
    return sql.length;
  };

  /** Skip a `$tag$…$tag$` block starting at `start`; return the index after it. */
  const skipDollar = (start: number): number => {
    let at = start + 1;
    while (at < sql.length && TAG_PART.test(sql[at] ?? "")) at += 1;
    if (sql[at] !== "$") return start + 1;
    const tag = sql.slice(start, at + 1);
    const close = sql.indexOf(tag, at + 1);
    return close < 0 ? sql.length : close + tag.length;
  };

  while (index < sql.length) {
    const char = sql[index];
    const next = sql[index + 1];
    if (char === "'") {
      index = skipSingle(index);
      continue;
    }
    if (char === '"') {
      index = skipDouble(index);
      continue;
    }
    if (char === "-" && next === "-") {
      const newline = sql.indexOf("\n", index + 2);
      index = newline < 0 ? sql.length : newline + 1;
      continue;
    }
    if (char === "/" && next === "*") {
      let depth = 1;
      let at = index + 2;
      while (at < sql.length && depth > 0) {
        if (sql[at] === "/" && sql[at + 1] === "*") {
          depth += 1;
          at += 2;
        } else if (sql[at] === "*" && sql[at + 1] === "/") {
          depth -= 1;
          at += 2;
        } else {
          at += 1;
        }
      }
      index = at;
      continue;
    }
    // An unquoted identifier may contain `$` after its first character, so a
    // `$` that follows one is part of that name, never a parameter or a quote.
    const previous = index === 0 ? "" : (sql[index - 1] ?? "");
    const continuesIdentifier = /[\p{L}\p{N}_$]/u.test(previous);
    if (char === "$" && next !== undefined && !continuesIdentifier) {
      if (next >= "0" && next <= "9") {
        let at = index + 1;
        while (at < sql.length) {
          const digit = sql[at];
          if (digit === undefined || digit < "0" || digit > "9") break;
          at += 1;
        }
        ordinals.add(Number(sql.slice(index + 1, at)));
        index = at;
        continue;
      }
      if (next === "$" || TAG_START.test(next)) {
        const after = skipDollar(index);
        if (after > index + 1) {
          index = after;
          continue;
        }
      }
    }
    index += 1;
  }

  return [...ordinals]
    .filter(ordinal => Number.isInteger(ordinal) && ordinal > 0)
    .sort((left, right) => left - right)
    .map(ordinal => ({ name: `$${String(ordinal)}`, ordinal }));
}

/**
 * Build the `params` array one execution sends.
 *
 * PostgreSQL passes parameters positionally, so the array runs from `$1` to the
 * highest ordinal the statement names. An ordinal with no input becomes `null`;
 * a statement with a hole is rejected by the server's own type inference, which
 * is the honest place for that complaint.
 * @param parameters - extracted parameters.
 * @param values - typed text, keyed by ordinal.
 * @returns the positional array, or undefined when the statement has no parameters.
 */
export function parameterValuesOf(
  parameters: readonly SqlParameter[],
  values: Readonly<Record<number, string>>,
): readonly unknown[] | undefined {
  const highest = parameters.at(-1)?.ordinal ?? 0;
  if (highest === 0) return undefined;
  const out: unknown[] = [];
  for (let ordinal = 1; ordinal <= highest; ordinal += 1) {
    const value = values[ordinal];
    out.push(value === undefined ? null : value);
  }
  return out;
}

/**
 * The schema lang-sql should treat as the default at the top level.
 *
 * lang-sql shows bare table names only for a default schema; otherwise the
 * reader has to type `public.` first. The console's corpus lives in `public`,
 * so that schema wins when present; a database with a single schema gets that
 * one; anything else is left undefined and every name must be schema-qualified.
 * @param data - the completion domain, exactly as the gateway nested it.
 * @returns the default schema name, or undefined.
 */
export function defaultSchemaOf(data: SchemaCompletionWire): string | undefined {
  const names = Object.keys(data);
  if (names.includes("public")) return "public";
  return names.length === 1 ? names[0] : undefined;
}

/**
 * Read one completion answer into the panel's terms.
 * @param answer - the gateway answer.
 * @returns the new data, "unchanged", or the error message to render.
 */
export function completionAnswerOf(
  answer: SchemaResponse | SchemaUnchangedResponse | DomainErrorResponse,
): CompletionAnswer {
  if (!answer.ok) return { kind: "error", message: answer.error.message };
  if ("unchanged" in answer) return { kind: "unchanged" };
  if (answer.domain !== "completion") {
    return { kind: "error", message: `gateway answered domain ${answer.domain}` };
  }
  return { kind: "data", version: answer.version, data: answer.data };
}

/**
 * Whether an answer must replace the editor's language extension.
 *
 * The catalog fingerprint is the only signal: same version means the data is
 * the same data, and reconfiguring would throw away completion state for
 * nothing.
 * @param previousVersion - the version currently configured, if any.
 * @param answer - the fresh gateway answer.
 * @returns true when the editor should be reconfigured with the new data.
 */
export function shouldReconfigure(previousVersion: string | undefined, answer: CompletionAnswer): boolean {
  return answer.kind === "data" && answer.version !== previousVersion;
}
