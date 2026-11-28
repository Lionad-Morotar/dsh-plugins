/**
 * The read-only statement guard.
 *
 * `readOnly` on a connection entry is an accident guard, not a security
 * boundary: `default_transaction_read_only` is `context=user`, so any session
 * can turn it back off. Ticket 11 therefore puts a narrow, conservative scan in
 * front of the SQL-session face that refuses the six statement shapes which
 * flip the session (or a transaction) back to read-write, plus `RESET ALL`,
 * before the statement ever reaches a connection.
 *
 * The scan masks string literals, quoted identifiers, comments and dollar-quoted
 * bodies first. That is not SQL parsing — it is what keeps the guard from
 * refusing `SELECT 'SET default_transaction_read_only = off'` while still
 * catching `SET default_transaction_read_only = off; DELETE …` pasted as one
 * submission. The residual bypasses tickets 03/11 register (dynamic `EXECUTE`,
 * text assembled at run time) remain; the real protection on the reference
 * database is that the acceptance only reads from it.
 */

/** What the guard matched. */
export interface ReadOnlyGuardHit {
  /** A short stable name for the matched shape, carried as `context.form`. */
  readonly form: string;
  /** The reader-facing refusal; says what happened and why the guard exists. */
  readonly message: string;
}

/**
 * Replace comments and quoted regions with spaces, preserving length.
 *
 * Length preservation keeps any message/position arithmetic honest even though
 * this guard does not use positions; more importantly, it means a match can
 * never span a masked region by accident.
 * @param sql - the submitted text.
 * @returns the same text with masked characters replaced by spaces.
 */
export function maskSqlLiterals(sql: string): string {
  return maskSql(sql, true);
}

/**
 * The same mask, optionally leaving double-quoted identifiers intact.
 *
 * The read-only guard needs both views: masking identifiers protects the main
 * patterns from a column literally named `SET TRANSACTION READ WRITE`, while
 * keeping them visible is the only way to catch `SET "default_transaction_read_only"
 * = off`, which is valid SQL and the same parameter. Single-quoted strings,
 * comments and dollar bodies are masked in both views (they are data, never a
 * statement).
 * @param sql - the submitted text.
 * @param maskIdentifiers - whether double-quoted regions are blanked too.
 * @returns the masked text, same length as the input.
 */
function maskSql(sql: string, maskIdentifiers: boolean): string {
  const out = sql.split("");
  const blank = (start: number, end: number): void => {
    for (let index = start; index < end; index += 1) {
      if (out[index] !== "\n" && out[index] !== "\r") out[index] = " ";
    }
  };
  let index = 0;
  while (index < sql.length) {
    const char = sql[index] ?? "";
    const next = sql[index + 1] ?? "";

    if (char === "-" && next === "-") {
      const start = index;
      while (index < sql.length && sql[index] !== "\n") index += 1;
      blank(start, index);
      continue;
    }

    if (char === "/" && next === "*") {
      const start = index;
      let depth = 1;
      index += 2;
      while (index < sql.length && depth > 0) {
        if (sql[index] === "/" && sql[index + 1] === "*") {
          depth += 1;
          index += 2;
        } else if (sql[index] === "*" && sql[index + 1] === "/") {
          depth -= 1;
          index += 2;
        } else {
          index += 1;
        }
      }
      blank(start, index);
      continue;
    }

    if (char === "'") {
      // `E'…'` treats a backslash as an escape; standard-conforming strings do not.
      const escapeString = index > 0 && (sql[index - 1] === "E" || sql[index - 1] === "e");
      const start = index;
      index += 1;
      while (index < sql.length) {
        const current = sql[index] ?? "";
        if (escapeString && current === "\\") {
          index += 2;
          continue;
        }
        if (current === "'") {
          if (sql[index + 1] === "'") {
            index += 2;
            continue;
          }
          index += 1;
          break;
        }
        index += 1;
      }
      blank(start, index);
      continue;
    }

    if (char === '"') {
      const start = index;
      index += 1;
      while (index < sql.length) {
        if (sql[index] === '"') {
          if (sql[index + 1] === '"') {
            index += 2;
            continue;
          }
          index += 1;
          break;
        }
        index += 1;
      }
      if (maskIdentifiers) blank(start, index);
      continue;
    }

    if (char === "$") {
      // `$tag$ … $tag$`; a `$1` placeholder has no second `$` and is left alone.
      const match = /^\$([A-Za-z_][A-Za-z0-9_]*)?\$/u.exec(sql.slice(index));
      if (match !== null) {
        const tag = match[0];
        const start = index;
        const close = sql.indexOf(tag, index + tag.length);
        index = close < 0 ? sql.length : close + tag.length;
        blank(start, index);
        continue;
      }
    }

    index += 1;
  }
  return out.join("");
}

interface GuardPattern {
  readonly form: string;
  readonly pattern: RegExp;
}

/**
 * The pinned shapes, in the order they are reported.
 *
 * All patterns run on masked text, so the leading `\b` is enough to avoid
 * matching an identifier that merely ends with the word.
 */
const GUARD_PATTERNS: readonly GuardPattern[] = [
  {
    form: "default_transaction_read_only",
    pattern: /\b(?:set|reset)\s+(?:(?:session|local)\s+)?default_transaction_read_only\b/iu,
  },
  {
    form: "transaction_read_only",
    pattern: /\bset\s+(?:(?:session|local)\s+)?transaction_read_only\b/iu,
  },
  {
    form: "session_characteristics_read_write",
    pattern: /\bset\s+session\s+characteristics\s+as\s+transaction\s+read\s+write\b/iu,
  },
  {
    form: "set_transaction_read_write",
    pattern: /\bset\s+(?:(?:session|local)\s+)?transaction\s+read\s+write\b/iu,
  },
  {
    form: "begin_read_write",
    pattern: /\b(?:begin|start\s+transaction)\b[^;]*\bread\s+write\b/iu,
  },
  { form: "reset_all", pattern: /\breset\s+all\b/iu },
];

/**
 * The same two GUC names, allowing the name itself to be double-quoted.
 *
 * `SET "default_transaction_read_only" = off` names the same parameter as the
 * unquoted form; the main patterns run on text whose quoted identifiers are
 * blanked, so this second view keeps them visible. Only the GUC-name position
 * accepts quotes, which is why the other four shapes need no variant: their
 * keywords are syntax, not identifiers.
 */
const QUOTED_GUC_PATTERNS: readonly GuardPattern[] = [
  {
    form: "default_transaction_read_only",
    pattern: /\b(?:set|reset)\s+(?:(?:session|local)\s+)?(?:"default_transaction_read_only"|default_transaction_read_only(?!\w))/iu,
  },
  {
    form: "transaction_read_only",
    pattern: /\bset\s+(?:(?:session|local)\s+)?(?:"transaction_read_only"|transaction_read_only(?!\w))/iu,
  },
];

/**
 * Refuse a statement that would turn a read-only entry writable.
 *
 * Runs before any connection is acquired, so a refused statement never reaches
 * the database. Only the SQL-session face (a reader's own text) is scanned;
 * `source=data-read` statements are gateway-generated, and the write path has
 * its own gates.
 * @param sql - the submitted SQL text.
 * @returns the matched form and the refusal message, or undefined when clean.
 */
export function readOnlyGuard(sql: string): ReadOnlyGuardHit | undefined {
  const masked = maskSqlLiterals(sql);
  const withIdentifiers = maskSql(sql, false);
  const hit = (form: string): ReadOnlyGuardHit => ({
    form,
    message:
      "this connection entry is read-only; the gateway refused a statement that tries to change the read-only mode " +
      "(readOnly is an accident guard, not a security boundary). Remove the mode change, or register a writable entry.",
  });
  for (const { form, pattern } of GUARD_PATTERNS) {
    if (pattern.test(masked)) return hit(form);
  }
  for (const { form, pattern } of QUOTED_GUC_PATTERNS) {
    if (pattern.test(withIdentifiers)) return hit(form);
  }
  return undefined;
}
