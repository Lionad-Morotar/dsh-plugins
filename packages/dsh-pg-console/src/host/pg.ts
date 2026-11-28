/**
 * The PostgreSQL driver seam, the probe and the database listing.
 *
 * The driver is loaded lazily and is the only host dependency that talks to a
 * database. Two rules keep it from leaking into the rest of the host half:
 *
 * - Nothing imports `pg` statically. A host whose install lacks the driver
 *   answers `driver-unavailable` and every other panel keeps working, which is
 *   the same degradation posture the rest of the package uses for optional
 *   services.
 * - Every connection is a one-shot client with a connect timeout, created only
 *   for the call. Pools and pinned sessions belong to the execution slice; a
 *   probe that leaked a pool would be a connection the reader never asked to
 *   keep.
 *
 * Errors are folded into the two envelopes ticket 11 pinned: a server answer
 * carries `kind:"pg"` with its SQLSTATE and fields, while a refused socket has
 * no SQLSTATE and is reported as `connect-failed` rather than dressed up as a
 * database error.
 */
import type { DomainErrorResponse, GatewayErrorWire, PgErrorWire, SslMode } from "../shared.ts";
import type { ConnectionTarget, DatabasesResponse, ProbeResponse } from "../shared.ts";

/** One result row set, as far as this slice reads it. */
export interface PgResultFace {
  readonly rows: readonly unknown[];
}

/** One connection, as far as this slice uses it. */
export interface PgClientFace {
  connect(): Promise<void>;
  query(text: string, params?: readonly unknown[]): Promise<PgResultFace>;
  end(): Promise<void>;
  on(event: "error", listener: (error: Error) => void): unknown;
}

/** The driver module's shape. */
export interface PgModuleFace {
  readonly Client: new (config: Readonly<Record<string, unknown>>) => PgClientFace;
}

/** Loader seam, injectable so the tests never need a server. */
export type PgLoader = () => Promise<PgModuleFace | undefined>;

let cachedDriver: PgModuleFace | undefined | null = null;

/**
 * Import the driver on first use.
 *
 * The specifier is held in a variable on purpose: a literal would make the
 * bundler inline the whole driver into `lib/index.js`, and a static import
 * would make the package fail to load on a host that installed it without
 * optional dependencies. The result is cached, including the failure, so a
 * missing driver costs one import attempt per host process.
 * @returns the module, or undefined when it cannot be loaded.
 */
export async function loadPgModule(): Promise<PgModuleFace | undefined> {
  if (cachedDriver !== null) return cachedDriver ?? undefined;
  try {
    const specifier = "pg";
    const module = (await import(specifier)) as unknown as PgModuleFace & { readonly default?: PgModuleFace };
    cachedDriver = module.default ?? module;
  } catch {
    cachedDriver = undefined;
  }
  return cachedDriver ?? undefined;
}

/** Test seam: forget the cached import so a fake driver can be installed. */
export function resetPgModuleCache(): void {
  cachedDriver = null;
}

/**
 * Map the three-way SSL preference onto the driver's binary choice.
 *
 * node-postgres takes TLS or it does not; `prefer` is implemented by the caller
 * as "plain first, TLS when the server refuses plain". `rejectUnauthorized` is
 * false because a local server's self-signed certificate is the normal case for
 * this console's audience, and the connection only ever reaches a host the
 * reader registered themselves.
 * @param mode - the registry's preference.
 * @returns the driver's `ssl` option.
 */
export function sslOption(mode: SslMode): false | { readonly rejectUnauthorized: boolean } | undefined {
  if (mode === "disable") return false;
  if (mode === "require") return { rejectUnauthorized: false };
  return undefined;
}

/** A connection failure, split into the two envelopes. */
export type PgFailure =
  | { readonly ok: false; readonly error: PgErrorWire; readonly retryWithTls: boolean }
  | { readonly ok: false; readonly error: GatewayErrorWire; readonly retryWithTls: boolean };

/**
 * Whether an error object looks like a PostgreSQL ErrorResponse.
 *
 * The driver sets a five-character `code` for server errors and Node's own
 * errno strings (`ECONNREFUSED`, `ETIMEDOUT`) for transport failures; only the
 * former is a database answer.
 * @param error - whatever the driver threw.
 * @returns the SQLSTATE, when there is one.
 */
function sqlStateOf(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" && /^[0-9A-Z]{5}$/u.test(code) ? code : undefined;
}

function stringField(error: unknown, field: string): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const value = (error as Record<string, unknown>)[field];
  return typeof value === "string" && value !== "" ? value : undefined;
}

/**
 * Fold one thrown value into the wire envelope.
 *
 * Every field the server sent is copied; absent ones stay absent (ticket 11:
 * do not fill missing fields with null). A transport failure keeps the Node
 * error code in the context so the reader can tell a refused port from a name
 * that does not resolve.
 * @param error - the thrown value.
 * @returns the failure, with the TLS hint the `prefer` mode needs.
 */
export function toPgFailure(error: unknown): PgFailure {
  const message = error instanceof Error ? error.message : String(error);
  // `prefer` dials plain first, so the only retry worth making is the server
  // saying it will not talk without TLS: an hba line ending in "no encryption"
  // or an explicit SSL requirement. A server that does not support SSL at all
  // has already answered the plain attempt successfully, which is the point.
  const retryWithTls = /SSL required|no encryption/iu.test(message);
  const sqlState = sqlStateOf(error);
  if (sqlState !== undefined) {
    const wire: PgErrorWire = {
      kind: "pg",
      message,
      sqlState,
      severity: stringField(error, "severity"),
      detail: stringField(error, "detail"),
      hint: stringField(error, "hint"),
      position: stringField(error, "position"),
      internalPosition: stringField(error, "internalPosition"),
      internalQuery: stringField(error, "internalQuery"),
      where: stringField(error, "where"),
      schema: stringField(error, "schema"),
      table: stringField(error, "table"),
      column: stringField(error, "column"),
      dataType: stringField(error, "dataType"),
      constraint: stringField(error, "constraint"),
      file: stringField(error, "file"),
      line: stringField(error, "line"),
      routine: stringField(error, "routine"),
    };
    return { ok: false, error: wire, retryWithTls };
  }
  const code = stringField(error, "code");
  const context: Record<string, string> = {};
  if (code !== undefined) context.code = code;
  return {
    ok: false,
    error: { kind: "gateway", code: "connect-failed", message, context },
    retryWithTls,
  };
}

/** How long a probe may spend establishing a connection. */
export const DEFAULT_CONNECT_TIMEOUT_MS = 5000;

function clientConfig(target: ConnectionTarget, ssl: ReturnType<typeof sslOption>, connectTimeoutMs: number): Record<string, unknown> {
  return {
    host: target.host,
    port: target.port,
    user: target.user,
    password: target.password,
    database: target.database,
    ...(ssl === undefined ? {} : { ssl }),
    connectionTimeoutMillis: connectTimeoutMs,
    application_name: "dsh-pg-console",
  };
}

/** What one connection attempt yields: the callback's value or a folded failure. */
export type ClientRun<Result> = { readonly ok: true; readonly value: Result } | PgFailure;

/**
 * Run a callback on one fresh client and close it.
 *
 * One connection per call is deliberate: a probe is a short conversation
 * ("what version are you? which databases do you have?"), and holding the
 * client across both questions is what makes the second answer come from the
 * same server the first one did.
 *
 * The client gets an `error` listener before connecting: a backend that dies
 * between `connect` and `end` emits on the client, and an unhandled `error`
 * event would take the host process down over a probe.
 *
 * @param target - where to connect.
 * @param options - connect budget and driver loader.
 * @param run - the queries to run on the connected client.
 * @returns the callback's value, or the failure envelope.
 */
export async function withPgClient<Result>(
  target: ConnectionTarget,
  options: { readonly connectTimeoutMs?: number; readonly loadDriver?: PgLoader },
  run: (client: PgClientFace) => Promise<Result>,
): Promise<ClientRun<Result>> {
  const driver = await (options.loadDriver ?? loadPgModule)();
  if (driver === undefined) {
    return {
      ok: false,
      error: {
        kind: "gateway",
        code: "driver-unavailable",
        message: "the pg driver could not be loaded on the host",
      },
      retryWithTls: false,
    };
  }

  const connectTimeoutMs = options.connectTimeoutMs ?? DEFAULT_CONNECT_TIMEOUT_MS;
  const attempt = async (ssl: ReturnType<typeof sslOption>): Promise<ClientRun<Result>> => {
    const client = new driver.Client(clientConfig(target, ssl, connectTimeoutMs));
    client.on("error", () => undefined);
    try {
      await client.connect();
      return { ok: true, value: await run(client) };
    } catch (error) {
      return toPgFailure(error);
    } finally {
      await client.end().catch(() => undefined);
    }
  };

  if (target.ssl !== "prefer") return await attempt(sslOption(target.ssl));
  const plain = await attempt(undefined);
  if (plain.ok) return plain;
  // `prefer` tries TLS only when the server explicitly wants it; a refused port
  // or a bad password is not going to improve with encryption.
  return plain.retryWithTls ? await attempt({ rejectUnauthorized: false }) : plain;
}

/** What a probe needs beyond the request. */
export interface ProbeOptions {
  readonly connectTimeoutMs?: number;
  readonly loadDriver?: PgLoader;
}

/**
 * Probe one server: connect, read its version, and list databases when a
 * database was named.
 *
 * @param target - connection fields; the caller resolved any env reference.
 * @param database - the database to verify, when the request named one.
 * @param options - connect budget and driver loader.
 * @returns the probe answer or a domain error.
 */
export async function probeConnection(
  target: ConnectionTarget,
  database: string | undefined,
  options: ProbeOptions = {},
): Promise<{ readonly ok: true; readonly body: ProbeResponse } | { readonly ok: false; readonly body: DomainErrorResponse }> {
  const connected: ConnectionTarget = { ...target, database: database ?? (target.database !== "" ? target.database : "postgres") };
  const answer = await withPgClient(connected, options, async client => {
    const version = await client.query("SHOW server_version");
    const row = version.rows[0];
    const serverVersion =
      typeof row === "object" && row !== null && typeof (row as { server_version?: unknown }).server_version === "string"
        ? (row as { server_version: string }).server_version
        : "";
    if (database === undefined) return { serverVersion };
    const databases = await client.query("SELECT datname FROM pg_database WHERE datistemplate = false ORDER BY datname");
    return {
      serverVersion,
      databases: databases.rows.map(nameOf).filter((name): name is { name: string } => name !== undefined),
    };
  });
  if (!answer.ok) return { ok: false, body: { ok: false, error: answer.error } };
  return { ok: true, body: { ok: true, ...answer.value } };
}

function nameOf(row: unknown): { name: string } | undefined {
  if (typeof row !== "object" || row === null) return undefined;
  const datname = (row as { datname?: unknown }).datname;
  return typeof datname === "string" ? { name: datname } : undefined;
}

/**
 * List the non-template databases on one instance.
 *
 * The connection goes to a maintenance database, because listing databases must
 * work even when the database the reader cares about is gone. `postgres` is the
 * normal maintenance database; `template1` is the fallback when it does not
 * exist (a server can have it dropped). Only a server error other than
 * "database does not exist" stops the fallback — a wrong password would fail
 * identically on both, and retrying it would just double the wait.
 *
 * @param target - connection fields; `database` is ignored.
 * @param options - connect budget and driver loader.
 * @returns the listing or a domain error.
 */
export async function listDatabases(
  target: ConnectionTarget,
  options: ProbeOptions = {},
): Promise<{ readonly ok: true; readonly body: DatabasesResponse } | { readonly ok: false; readonly body: DomainErrorResponse }> {
  const candidates = ["postgres", "template1"];
  let lastFailure: PgFailure | undefined;
  for (const database of candidates) {
    const attempt = await withPgClient({ ...target, database }, options, async client => {
      const result = await client.query("SELECT datname FROM pg_database WHERE datistemplate = false ORDER BY datname");
      return result.rows.map(nameOf).filter((name): name is { name: string } => name !== undefined);
    });
    if (attempt.ok) {
      return {
        ok: true,
        body: { ok: true, databases: attempt.value, maintenanceDb: database },
      };
    }
    lastFailure = attempt;
    // A server answer other than "that database does not exist" is final: the
    // next maintenance database would answer the same way.
    if (attempt.error.kind === "pg" && attempt.error.sqlState !== "3D000") {
      return { ok: false, body: { ok: false, error: attempt.error } };
    }
  }
  const detail = lastFailure === undefined ? "no maintenance database could be reached" : lastFailure.error.message;
  return {
    ok: false,
    body: {
      ok: false,
      error: { kind: "gateway", code: "maintenance-db-unavailable", message: detail },
    },
  };
}
