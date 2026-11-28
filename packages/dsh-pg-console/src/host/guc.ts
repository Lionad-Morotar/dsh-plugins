/**
 * Session defaults: the eight whitelisted GUCs, their validation and the one
 * function that applies them to a pinned connection.
 *
 * Ticket 09 pinned both halves. The whitelist is a built-in constant because
 * the catalog cannot supply it: `role` has no `pg_settings` row at all, and
 * `TimeZone` only exists under that exact case. Validation still reads
 * `pg_settings` for `vartype`/`unit`/`enumvals`, so a value the server would
 * reject at SET time is rejected at save time instead.
 *
 * Application is `set_config($1, $2, false)` for the ordinary seven, not
 * `SET name = '<literal>'`. The function form hands the value straight to the
 * GUC's assign hook with no SQL quoting layer, which is what keeps a list GUC
 * like `search_path` a list: `"$user", public` stays two entries instead of
 * becoming one schema named `"$user", public`. `role` cannot go through
 * `set_config` (there is no such parameter) and is applied as
 * `SET ROLE <quote_ident>`; that is also the only form PostgreSQL defines.
 *
 * Failure is reported, never swallowed: the caller marks the session degraded
 * and refuses to run the reader's SQL on it (ticket 09's fail-closed rule).
 */
import { SESSION_GUC_WHITELIST, type FailedGucWire, type GucMap, type SessionGucName } from "../shared.ts";
import type { PoolClientFace } from "./pool.ts";

/**
 * What the execution engine needs from the session service on stateless reads.
 *
 * The service is the only owner of the stored defaults, and this seam is how a
 * data-grid read asks for them without importing the service (or a second
 * resolution rule). Both calls are the ones the pinned path uses.
 */
export interface SessionDefaultsSeam {
  /**
   * The sparse defaults in effect for one entry right now.
   * @param entryId - the connection entry.
   * @returns name → value; empty when the entry configures none.
   */
  resolve(entryId: string): Promise<GucMap>;
  /**
   * Apply one map to a pooled connection.
   * @param client - the connection the read will run on.
   * @param defaults - the map from {@link SessionDefaultsSeam.resolve}.
   * @returns what was applied, and the setting that refused when one did.
   */
  apply(client: PoolClientFace, defaults: GucMap): Promise<GucApplyOutcome>;
}

/**
 * The sparse defaults one entry's stored record and field add up to.
 *
 * Ticket 09's precedence: the panel-managed `search_path` wins over the
 * entry's own `searchPath` field, which predates the panel. A name the record
 * does not carry is simply absent, so the server default (or the connection
 * baseline the pool installs) governs it.
 * @param entrySearchPath - the entry's own `searchPath` field, when it has one.
 * @param record - the stored session config, when one exists.
 * @returns the effective map.
 */
export function resolveDefaults(entrySearchPath: string | undefined, record: { readonly gucs: Readonly<Record<string, string>> } | undefined): GucMap {
  const gucs: Record<string, string> = { ...(record?.gucs ?? {}) };
  if (gucs["search_path"] === undefined && entrySearchPath !== undefined && entrySearchPath.trim() !== "") {
    gucs["search_path"] = entrySearchPath;
  }
  return gucs;
}

/** The catalog facts one GUC's validation needs. */
export interface GucSetting {
  readonly name: string;
  readonly vartype: string;
  readonly unit?: string;
  readonly enumvals?: readonly string[];
}

/** One applied default, or the one that refused. */
export interface GucApplyOutcome {
  readonly applied: Readonly<Record<string, string>>;
  readonly failedGuc?: FailedGucWire;
}

/** The answer one save-validation pass produces. */
export type GucValidation =
  | { readonly ok: true }
  | { readonly ok: false; readonly name: string; readonly reason: string };

function isSessionGucName(name: string): name is SessionGucName {
  return (SESSION_GUC_WHITELIST as readonly string[]).includes(name);
}

function sqlStateOf(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : undefined;
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/** Read array-mode rows off a driver result. */
function rowsOf(result: unknown): readonly (readonly unknown[])[] {
  if (typeof result !== "object" || result === null) return [];
  const rows = (result as { rows?: unknown }).rows;
  return Array.isArray(rows) ? (rows as readonly (readonly unknown[])[]) : [];
}

/**
 * `quote_ident` for a role name.
 *
 * The identifier is always quoted, so a reserved word or mixed case survives;
 * inner quotes are doubled, which is PostgreSQL's own rule.
 * @param value - the role name as stored.
 * @returns the quoted identifier.
 */
export function quoteIdent(value: string): string {
  return `"${value.replace(/"/gu, '""')}"`;
}

/** The `pg_settings` facts for the names that have rows (role never does). */
export async function loadGucSettings(client: PoolClientFace, names: readonly string[]): Promise<Map<string, GucSetting>> {
  const wanted = names.filter(name => name !== "role" && isSessionGucName(name));
  const settings = new Map<string, GucSetting>();
  if (wanted.length === 0) return settings;
  const result = await client.query({
    text: "SELECT name, vartype, unit, enumvals FROM pg_settings WHERE name = ANY($1::text[])",
    values: [wanted],
    rowMode: "array",
  });
  for (const row of rowsOf(result)) {
    const name = row[0];
    if (typeof name !== "string") continue;
    settings.set(name, {
      name,
      vartype: typeof row[1] === "string" ? row[1] : "",
      ...(typeof row[2] === "string" ? { unit: row[2] } : {}),
      ...(Array.isArray(row[3]) ? { enumvals: row[3].filter((value): value is string => typeof value === "string") } : {}),
    });
  }
  return settings;
}

/** Whether a string is one of the spellings PostgreSQL accepts for a boolean GUC. */
function isBooleanValue(value: string): boolean {
  return /^(?:true|false|t|f|yes|no|y|n|on|off|1|0)$/iu.test(value.trim());
}

/**
 * Whether a numeric GUC value looks like a number, optionally with a unit.
 *
 * PostgreSQL accepts `5000`, `5s`, `1min`, `64MB` and similar; a bare number
 * takes the GUC's own unit. The check is about shape, not range: a value the
 * server still refuses at apply time is exactly what fail-closed is for.
 * @param value - the saved string.
 * @returns true when the shape is plausible.
 */
function isNumericValue(value: string): boolean {
  return /^[+-]?[0-9]+(?:\.[0-9]+)?\s*[a-zA-Z]{0,6}$/u.test(value.trim());
}

/**
 * Validate one saved map against the whitelist and the catalog.
 *
 * Checks membership first (a non-whitelisted name is refused without touching
 * the server), then per-type shape from `pg_settings`, and finally role
 * membership with `pg_has_role`. The connection must be the entry's own, so a
 * role is judged from the identity that will actually apply it.
 * @param client - one connection to the entry's database.
 * @param gucs - the map the reader asked to save.
 * @returns ok, or the first offending name and why.
 */
export async function validateGucs(client: PoolClientFace, gucs: GucMap): Promise<GucValidation> {
  for (const name of Object.keys(gucs)) {
    if (!isSessionGucName(name)) {
      return { ok: false, name, reason: "not in the session-default whitelist" };
    }
  }
  const settings = await loadGucSettings(client, Object.keys(gucs));
  for (const [name, value] of Object.entries(gucs)) {
    if (name === "role") {
      try {
        const result = await client.query({
          text: "SELECT pg_has_role(current_user, $1, 'MEMBER') AS ok",
          values: [value],
          rowMode: "array",
        });
        const row = rowsOf(result)[0];
        if (row?.[0] !== true) {
          return { ok: false, name, reason: `the login role is not a member of ${value}` };
        }
      } catch (error) {
        return { ok: false, name, reason: messageOf(error) };
      }
      continue;
    }
    const setting = settings.get(name);
    if (setting === undefined) {
      return { ok: false, name, reason: "unknown parameter" };
    }
    const trimmed = value.trim();
    if (trimmed === "") {
      return { ok: false, name, reason: "the value is empty; remove the row to clear a default" };
    }
    if (setting.vartype === "bool") {
      if (!isBooleanValue(trimmed)) return { ok: false, name, reason: "not a boolean" };
      continue;
    }
    if (setting.vartype === "enum") {
      const accepted = (setting.enumvals ?? []).map(entry => entry.toLowerCase());
      if (!accepted.includes(trimmed.toLowerCase())) {
        return { ok: false, name, reason: `must be one of ${(setting.enumvals ?? []).join(", ")}` };
      }
      continue;
    }
    if (setting.vartype === "integer" || setting.vartype === "real") {
      if (!isNumericValue(trimmed)) {
        return { ok: false, name, reason: "not a number (a unit suffix such as ms, s or MB is allowed)" };
      }
      continue;
    }
    // `string` and anything unexpected: non-empty is the only shape rule.
  }
  return { ok: true };
}

/**
 * Apply one sparse default map to a session in whitelist order.
 *
 * Stops at the first failure: a session half-configured is exactly the silent
 * misconfiguration fail-closed exists to prevent. The caller keeps `applied`
 * for the panel and marks the session degraded on `failedGuc`.
 * @param client - the pinned connection.
 * @param defaults - name → value; absent names are left at the server default.
 * @returns what was applied, and what refused.
 */
export async function applySessionDefaults(client: PoolClientFace, defaults: GucMap): Promise<GucApplyOutcome> {
  const applied: Record<string, string> = {};
  for (const name of SESSION_GUC_WHITELIST) {
    const value = defaults[name];
    if (value === undefined) continue;
    try {
      if (name === "role") {
        await client.query(`SET ROLE ${quoteIdent(value)}`);
      } else {
        await client.query({ text: "SELECT set_config($1, $2, false)", values: [name, value] });
      }
      applied[name] = value;
    } catch (error) {
      return {
        applied,
        failedGuc: {
          name,
          ...(sqlStateOf(error) === undefined ? {} : { sqlState: sqlStateOf(error) as string }),
          message: messageOf(error),
        },
      };
    }
  }
  return { applied };
}

/**
 * Read the eight effective values off one connection.
 *
 * One statement, one round trip: every name is a constant literal from the
 * whitelist, so there is no interpolation. `current_setting('role')` answers
 * `none` when no `SET ROLE` is active, which is the value the panel shows.
 * @param client - the pinned connection.
 * @returns name → current value.
 */
export async function readEffectiveGucs(client: PoolClientFace): Promise<Record<string, string>> {
  const columns = SESSION_GUC_WHITELIST.map(name => `current_setting('${name}')`).join(", ");
  const result = await client.query({ text: `SELECT ${columns}`, rowMode: "array" });
  const row = rowsOf(result)[0] ?? [];
  const gucs: Record<string, string> = {};
  SESSION_GUC_WHITELIST.forEach((name, index) => {
    const value = row[index];
    if (value !== undefined && value !== null) gucs[name] = String(value);
  });
  return gucs;
}
