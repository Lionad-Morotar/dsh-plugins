/**
 * Env-file references: discovery and connection-time resolution.
 *
 * Ticket 04 pinned two rules this module exists to keep: discovery is an
 * explicit action, and an env reference is read when a connection is made and
 * never written back. So the file is parsed twice in its life — once to show the
 * reader what a key points at (host/port/database, password reduced to a
 * boolean), and once at dial time to obtain the password.
 *
 * Nothing here ever returns a raw value. The candidate shape has no field for
 * one, and resolution returns only the parts a connection needs, so a future
 * caller cannot accidentally render a secret into a response.
 */
import { readFile, stat } from "node:fs/promises";

import type { EnvCandidateWire } from "../shared.ts";

/** A file larger than this is refused rather than parsed. */
export const MAX_ENV_BYTES = 1024 * 1024;

/** Why a reference could not be used. */
export type EnvFailureCode = "env-file-not-found" | "env-parse-failed";

/** A reference failure with the gateway code the route answers with. */
export class EnvError extends Error {
  readonly code: EnvFailureCode;
  readonly context: Readonly<Record<string, string>>;

  constructor(code: EnvFailureCode, message: string, context: Readonly<Record<string, string>> = {}) {
    super(message);
    this.name = "EnvError";
    this.code = code;
    this.context = context;
  }
}

/** One parsed line that carries a PostgreSQL URL. */
interface ParsedEntry {
  readonly key: string;
  readonly value: string;
}

/** How the value of one key resolved. */
export interface ResolvedEnv {
  readonly host: string;
  readonly port: number;
  readonly user: string;
  readonly password: string;
  readonly database: string;
}

const KEY_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/u;
const URL_PATTERN = /^postgres(?:ql)?:\/\//iu;

function errorCode(error: unknown): unknown {
  return typeof error === "object" && error !== null && "code" in error ? error.code : undefined;
}

/**
 * Read an env file's text, or explain why it could not be read.
 *
 * The size gate comes first: a path that points at something enormous (a log, a
 * disk image) must be refused before it is loaded into the host process.
 * @param file - absolute path as the reader typed it.
 * @param label - the key being looked for, for the error context.
 * @returns the text.
 * @throws EnvError when the file is missing or too large.
 */
async function readEnvText(file: string): Promise<string> {
  let size: number;
  try {
    const info = await stat(file);
    if (!info.isFile()) {
      throw new EnvError("env-file-not-found", `${file} is not a regular file`, { file });
    }
    size = info.size;
  } catch (error) {
    if (error instanceof EnvError) throw error;
    const code = errorCode(error);
    throw new EnvError(
      "env-file-not-found",
      code === "ENOENT" ? `${file} does not exist` : `cannot read ${file}: ${error instanceof Error ? error.message : String(error)}`,
      { file },
    );
  }
  if (size > MAX_ENV_BYTES) {
    throw new EnvError("env-parse-failed", `${file} is larger than ${String(MAX_ENV_BYTES)} bytes`, { file });
  }
  try {
    return await readFile(file, "utf8");
  } catch (error) {
    throw new EnvError(
      "env-file-not-found",
      `cannot read ${file}: ${error instanceof Error ? error.message : String(error)}`,
      { file },
    );
  }
}

/**
 * Strip dotenv syntax down to `key=value` pairs that look like PG URLs.
 *
 * Supported: blank lines, `#` comments, an optional `export ` prefix, single or
 * double quoted values. Anything else is ignored rather than guessed at — a
 * malformed line is not a candidate, and a value that is not a URL is not a
 * candidate either (04: "只收 URL 值键").
 * @param text - the file's text.
 * @returns the URL-carrying entries, later keys winning over earlier ones.
 */
export function parseEnvEntries(text: string): ParsedEntry[] {
  const byKey = new Map<string, string>();
  const lines = text.replace(/^﻿/u, "").split(/\r?\n/u);
  for (const rawLine of lines) {
    let line = rawLine.trim();
    if (line === "" || line.startsWith("#")) continue;
    if (line.startsWith("export ")) line = line.slice("export ".length).trim();
    const equals = line.indexOf("=");
    if (equals <= 0) continue;
    const key = line.slice(0, equals).trim();
    if (!KEY_PATTERN.test(key)) continue;
    let value = line.slice(equals + 1).trim();
    if (value.length >= 2) {
      const first = value[0];
      const last = value[value.length - 1];
      if ((first === "'" && last === "'") || (first === '"' && last === '"')) value = value.slice(1, -1);
    }
    if (!URL_PATTERN.test(value)) continue;
    byKey.set(key, value);
  }
  return [...byKey.entries()].map(([key, value]) => ({ key, value }));
}

/**
 * Decode one URL component, turning a malformed escape into a parse failure.
 *
 * `decodeURIComponent` throws `URIError` on an incomplete escape (`%ZZ`, `%E0`),
 * and the URL parser accepts such bytes in the userinfo and path. Letting that
 * throw escape would turn one bad env file into an HTTP 500 for the whole
 * discovery or save call, which is exactly the failure mode the two env error
 * codes exist to prevent.
 * @param value - the raw component.
 * @returns the decoded text, or the reason it cannot be decoded.
 */
function decodeComponent(value: string): { readonly text: string } | { readonly parseError: string } {
  try {
    return { text: decodeURIComponent(value) };
  } catch {
    return { parseError: "malformed percent-encoding" };
  }
}

/** Parse one PostgreSQL URL into the parts a connection needs. */
function parseUrl(value: string): ResolvedEnv | { readonly parseError: string } {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return { parseError: "value is not a valid URL" };
  }
  if (url.protocol !== "postgres:" && url.protocol !== "postgresql:") {
    return { parseError: `unsupported scheme ${url.protocol}` };
  }
  const host = url.hostname;
  if (host === "") return { parseError: "URL has no host" };
  const user = decodeComponent(url.username);
  if ("parseError" in user) return { parseError: user.parseError };
  if (user.text === "") return { parseError: "URL has no user" };
  const database = decodeComponent(url.pathname.replace(/^\//u, ""));
  if ("parseError" in database) return { parseError: database.parseError };
  const password = decodeComponent(url.password);
  if ("parseError" in password) return { parseError: password.parseError };
  const port = url.port === "" ? 5432 : Number(url.port);
  return {
    host,
    port: Number.isInteger(port) && port > 0 && port <= 65535 ? port : 5432,
    user: user.text,
    password: password.text,
    database: database.text,
  };
}

function isParseFailure(value: ResolvedEnv | { readonly parseError: string }): value is { readonly parseError: string } {
  return "parseError" in value;
}

/**
 * List the candidates in one env file.
 *
 * A URL that cannot be parsed is still listed, with `parseError`, so the reader
 * sees that the key exists and why it cannot be used instead of a key silently
 * missing from the list.
 * @param file - absolute path.
 * @returns the candidates.
 * @throws EnvError when the file cannot be read.
 */
export async function readEnvCandidates(file: string): Promise<EnvCandidateWire[]> {
  const entries = parseEnvEntries(await readEnvText(file));
  return entries.map(entry => {
    const parsed = parseUrl(entry.value);
    if (isParseFailure(parsed)) {
      return { key: entry.key, host: "", port: 5432, database: "", user: "", hasPassword: false, parseError: parsed.parseError };
    }
    return {
      key: entry.key,
      host: parsed.host,
      port: parsed.port,
      database: parsed.database,
      user: parsed.user,
      hasPassword: parsed.password !== "",
    };
  });
}

/**
 * Resolve one key to the values a connection needs.
 * @param file - absolute path.
 * @param key - the key to look up.
 * @returns the resolved connection fields.
 * @throws EnvError with `env-file-not-found` or `env-parse-failed`.
 */
export async function resolveEnvReference(file: string, key: string): Promise<ResolvedEnv> {
  const entries = parseEnvEntries(await readEnvText(file));
  const entry = entries.find(candidate => candidate.key === key);
  if (entry === undefined) {
    throw new EnvError("env-parse-failed", `${file} has no PostgreSQL URL under ${key}`, { file, key });
  }
  const parsed = parseUrl(entry.value);
  if (isParseFailure(parsed)) {
    throw new EnvError("env-parse-failed", `${key} in ${file}: ${parsed.parseError}`, { file, key });
  }
  return parsed;
}
