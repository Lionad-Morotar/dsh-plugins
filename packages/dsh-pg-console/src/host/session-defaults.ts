/**
 * Session defaults: the GUCs and role a connection entry expects, applied to
 * every connection the console runs on.
 *
 * Ticket 09 pinned both the list and the mechanism, and ticket 11 rev3 extended
 * it to stateless reads: the data grid must see the same `search_path` and the
 * same role as a pinned REPL session, otherwise the grid reads with the
 * connection user's superuser rights and the server's default schema while
 * every other panel reads the configured ones. The application function is the
 * same one on both paths — this module is that function, and the execution
 * engine calls it for a pinned session once and for every stateless read.
 *
 * Two rules decide the shape:
 *
 * - Ordinary GUCs go through `SELECT set_config($1, $2, false)`. It is the
 *   function form of `SET` (PostgreSQL documents it as such), the value is
 *   bound as a parameter so no quoting layer exists, and `is_local = false`
 *   makes it session-scoped. `search_path` is a list GUC and `set_config`
 *   accepts the comma-separated spelling verbatim, which is exactly what the
 *   panel stores.
 * - `role` is not a GUC: it has no `pg_settings` row and `set_config('role', …)`
 *   errors. It is applied with `SET ROLE <identifier>` and `RESET ROLE`.
 *
 * A stateless connection returns to the pool, so every applied value is
 * restored afterwards. A pinned session keeps its defaults for its lifetime and
 * restores them when the session closes — a pooled connection carrying another
 * session's role is a poisoned connection.
 */
import type { PoolClientFace } from "./pool.ts";

/**
 * The eight settings the panel may persist (ticket 09 §6).
 *
 * The order is the application order. `role` is last because `SET ROLE`
 * changes the identity every later statement runs as; the seven GUCs above it
 * are safe under any role the connection is allowed to become.
 */
export const SESSION_GUC_WHITELIST = [
  "search_path",
  "statement_timeout",
  "lock_timeout",
  "idle_in_transaction_session_timeout",
  "default_transaction_isolation",
  "TimeZone",
  "work_mem",
] as const;

export type SessionGucName = (typeof SESSION_GUC_WHITELIST)[number];

/** The persisted shape of one entry's session defaults (ticket 09 §2). */
export interface SessionConfigRecord {
  readonly version: 1;
  readonly gucs: Readonly<Record<string, string>>;
}

/** `SHOW`-style read of one GUC's current value; null means "unset/default". */
type PreviousValue = string | null | undefined;

/**
 * Parse a stored session-config record.
 *
 * Unknown keys are dropped rather than rejected: the whitelist is this build's
 * contract, and a record written by a later build may legitimately carry a
 * name this one does not apply. A value that is not a string makes the record
 * unusable, and `undefined` lets the caller treat the entry as having no
 * defaults instead of failing every execution.
 * @param value - the raw stored value.
 * @returns the record, or undefined when it is not one.
 */
export function parseSessionConfig(value: unknown): SessionConfigRecord | undefined {
  if (typeof value !== "object" || value === null) return undefined;
  const record = value as { version?: unknown; gucs?: unknown };
  if (record.version !== 1) return undefined;
  if (typeof record.gucs !== "object" || record.gucs === null || Array.isArray(record.gucs)) return undefined;
  const gucs: Record<string, string> = {};
  for (const [name, setting] of Object.entries(record.gucs as Record<string, unknown>)) {
    if (typeof setting !== "string") return undefined;
    if (!isWhitelisted(name) && name !== "role") continue;
    gucs[name] = setting;
  }
  return { version: 1, gucs };
}

/** Whether a name is one of the seven ordinary GUCs this build applies. */
export function isWhitelisted(name: string): name is SessionGucName {
  return (SESSION_GUC_WHITELIST as readonly string[]).includes(name);
}

/** One setting the engine will apply, in order. */
export interface SessionDefaultSetting {
  readonly name: string;
  readonly value: string;
}

/** The resolved defaults for one connection. */
export interface SessionDefaultsSpec {
  /** Ordinary GUCs in application order; `role` is never in this list. */
  readonly settings: readonly SessionDefaultSetting[];
  /** The role to `SET ROLE` to, when the entry configures one. */
  readonly role?: string;
}

/**
 * Resolve one entry's defaults.
 *
 * Precedence is ticket 09's: `session_config.search_path` over the entry's
 * `searchPath` field over the server default. The entry field exists from the
 * registry slice; the panel-managed value is the one a reader saved explicitly,
 * so it wins.
 * @param entrySearchPath - the entry's own `searchPath` field.
 * @param record - the stored session config, when one exists.
 * @returns the settings to apply; empty when the entry configures none.
 */
export function resolveSessionDefaults(
  entrySearchPath: string | undefined,
  record: SessionConfigRecord | undefined,
): SessionDefaultsSpec {
  const values = new Map<string, string>();
  if (entrySearchPath !== undefined && entrySearchPath.trim() !== "") values.set("search_path", entrySearchPath);
  if (record !== undefined) {
    for (const [name, value] of Object.entries(record.gucs)) {
      if (name === "role") continue;
      if (value === "") continue;
      values.set(name, value);
    }
  }
  const settings: SessionDefaultSetting[] = [];
  for (const name of SESSION_GUC_WHITELIST) {
    const value = values.get(name);
    if (value !== undefined) settings.push({ name, value });
  }
  const role = record?.gucs["role"];
  return { settings, ...(role === undefined || role === "" ? {} : { role }) };
}

/**
 * Quote a role name for `SET ROLE`.
 *
 * The value comes from the reader's config, so it is always treated as an
 * identifier: wrapped in double quotes with embedded double quotes doubled.
 * `SET ROLE` has no parameter form (the role is syntax, not a value), which is
 * why this is the one place a string is composed.
 * @param role - the role name.
 * @returns the quoted identifier.
 */
export function quoteRoleIdent(role: string): string {
  return `"${role.replace(/"/gu, '""')}"`;
}

/** A defaults application that failed; `guc` names the setting that refused. */
export class SessionDefaultsError extends Error {
  readonly guc: string;
  readonly sqlState?: string;
  /**
   * Whether the partial application was rolled back. False means the
   * connection is in an unknown role/schema and must be discarded.
   */
  restored?: boolean;

  constructor(guc: string, message: string, sqlState?: string) {
    super(message);
    this.name = "SessionDefaultsError";
    this.guc = guc;
    if (sqlState !== undefined) this.sqlState = sqlState;
  }
}

/** The handle on applied defaults; `reset` puts the connection back. */
export interface AppliedSessionDefaults {
  /**
   * Restore every applied setting.
   * @returns false when at least one restore statement failed; the connection
   *   is then not in a known state and must be discarded rather than pooled.
   */
  reset(): Promise<boolean>;
}

/** The client surface this module uses. */
export type DefaultsClientFace = Pick<PoolClientFace, "query">;

function sqlStateOf(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : undefined;
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/** Read one GUC's current value, tolerating a driver that answers differently. */
async function readPrevious(client: DefaultsClientFace, name: string): Promise<PreviousValue> {
  try {
    const answer = (await client.query({
      text: "SELECT current_setting($1, true)",
      values: [name],
      rowMode: "array",
    })) as { readonly rows?: readonly (readonly unknown[])[] } | undefined;
    const row = answer?.rows?.[0];
    const value = Array.isArray(row) ? row[0] : undefined;
    return typeof value === "string" ? value : value === null ? null : undefined;
  } catch {
    // The previous value is only used to restore the connection. A driver or
    // server that cannot answer leaves the reset to the whitelisted RESET.
    return undefined;
  }
}

/**
 * Apply one entry's defaults to a connection.
 *
 * Values are applied in whitelist order, role last. Every ordinary GUC's
 * previous value is read first so `reset` can put it back exactly; a setting
 * that had no value is reset rather than set to a guess. Any failure rolls the
 * already-applied settings back and throws, which the engine turns into the
 * fail-closed `defaults-apply-failed` envelope — silently running under the
 * wrong role or `search_path` is worse than refusing to run.
 * @param client - the connection to configure.
 * @param spec - the resolved defaults.
 * @returns the handle that restores the connection.
 * @throws SessionDefaultsError when a setting cannot be applied.
 */
export async function applySessionDefaults(
  client: DefaultsClientFace,
  spec: SessionDefaultsSpec,
): Promise<AppliedSessionDefaults> {
  const applied: Array<{ readonly name: string; readonly previous: PreviousValue }> = [];
  let roleApplied = false;

  const restoreApplied = async (): Promise<boolean> => {
    let restored = true;
    for (const item of [...applied].reverse()) {
      try {
        if (item.previous === undefined || item.previous === null) {
          await client.query(`RESET ${item.name}`);
        } else {
          await client.query({ text: "SELECT set_config($1, $2, false)", values: [item.name, item.previous] });
        }
      } catch {
        // The caller must know the connection is not clean; it discards it.
        restored = false;
      }
    }
    if (roleApplied) {
      try {
        await client.query("RESET ROLE");
      } catch {
        restored = false;
      }
    }
    return restored;
  };

  try {
    for (const setting of spec.settings) {
      const previous = await readPrevious(client, setting.name);
      try {
        await client.query({ text: "SELECT set_config($1, $2, false)", values: [setting.name, setting.value] });
      } catch (error) {
        throw new SessionDefaultsError(setting.name, messageOf(error), sqlStateOf(error));
      }
      applied.push({ name: setting.name, previous });
    }
    if (spec.role !== undefined) {
      try {
        await client.query(`SET ROLE ${quoteRoleIdent(spec.role)}`);
        roleApplied = true;
      } catch (error) {
        throw new SessionDefaultsError("role", messageOf(error), sqlStateOf(error));
      }
    }
  } catch (error) {
    const restored = await restoreApplied();
    if (error instanceof SessionDefaultsError) error.restored = restored;
    throw error;
  }

  return {
    async reset() {
      const restored = await restoreApplied();
      applied.length = 0;
      roleApplied = false;
      return restored;
    },
  };
}
