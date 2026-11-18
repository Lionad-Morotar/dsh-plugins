/**
 * The authorized external-listing channel behind the tree's consent button.
 *
 * The host's `workspaceFiles.list` refuses every directory whose resolved
 * location leaves the session's workspace, and a symlinked data directory is
 * the ordinary way a reader hits that refusal. This module is the consent door
 * beside it: the reader clicks one button naming the row, the host records a
 * grant for that resolved directory, and later listings of anything under it
 * flow through here instead of the workspace-scoped gateway.
 *
 * The scope is deliberately narrow, because this is the one channel that can
 * read outside the tree the reader opened. A grant covers exactly the granted
 * directory's subtree, and only its names and kinds — no content, no writes;
 * those already have their own doors (`read`, `open`) and their own bounds.
 * Grants are keyed by the workspace's canonical path, so two conversations in
 * one workspace share them, and revocation removes every grant whose reach
 * includes the revoked path — each grant is its own consent, so a deeper
 * grant survives revoking an ancestor.
 *
 * Everything is a plain function over injected faces, so containment, coverage
 * and the store are testable without a host.
 */
import { BOOKMARK_DOMAIN_NAME } from "../bookmarks.ts";
import type { BookmarkStorageDomainFace } from "./bookmarks.ts";
import { PEERS_MAX_ENTRIES } from "./documents.ts";
import type {
  ExternalListing,
  FsDirEntryFace,
  FsTargetFace,
  WorkspaceExternalGrantResult,
  WorkspaceExternalListResult,
  WorkspaceExternalRevokeResult,
  WorkspaceFailure,
  WorkspaceFailureCode,
} from "./types.ts";

/** The storage domain name; snake_case because the host's `UNIT_NAME_RE` rejects dashes. */
export const GRANT_ACCESS_DOMAIN_NAME = `${BOOKMARK_DOMAIN_NAME}_access`;

/** The one table this domain owns. */
export const GRANT_TABLE_NAME = "grants";

/** Longest stored target path. */
const MAX_TARGET = 4096;

/** Longest backend message that may ride the wire; the client only displays it. */
const MAX_MESSAGE = 600;

/** One recorded consent: where it points, and when it was made. */
export interface GrantEntry {
  readonly target: string;
  readonly grantedAt: string;
}

/** One workspace's grants, as the store persists it. */
export interface GrantRecord {
  readonly version: 1;
  readonly grants: readonly GrantEntry[];
}

/**
 * Validate one stored or received record and return a normalized copy.
 * @param value - whatever came off the disk.
 * @returns the record, with every field checked.
 * @throws when the value is not a grant record; the message names the field.
 */
export function parseGrantRecord(value: unknown): GrantRecord {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("grants: a record must be an object");
  }
  const record = value as { readonly version?: unknown; readonly grants?: unknown };
  if (record.version !== 1) throw new Error(`grants: version must be 1, received ${JSON.stringify(record.version)}`);
  if (!Array.isArray(record.grants)) throw new Error("grants: grants must be an array");
  const grants: GrantEntry[] = [];
  for (const entry of record.grants) {
    if (typeof entry !== "object" || entry === null) throw new Error("grants: an entry must be an object");
    const candidate = entry as { readonly target?: unknown; readonly grantedAt?: unknown };
    if (typeof candidate.target !== "string" || candidate.target === "" || candidate.target.length > MAX_TARGET) {
      throw new Error("grants: an entry target must be a non-empty path");
    }
    if (typeof candidate.grantedAt !== "string" || candidate.grantedAt === "") {
      throw new Error("grants: an entry grantedAt must be a non-empty string");
    }
    grants.push({ target: candidate.target, grantedAt: candidate.grantedAt });
  }
  return { version: 1, grants };
}

/** The domain declaration handed to `storageDomain.open()`, mirroring the bookmark spec. */
export const GRANT_DOMAIN_SPEC = {
  name: GRANT_ACCESS_DOMAIN_NAME,
  version: 1,
  invalidRecords: "backup-and-skip",
  tables: {
    [GRANT_TABLE_NAME]: {
      valueSchema: { parse: parseGrantRecord },
    },
  },
} as const;

/** Structural slice of one storage-domain table, as the bookmark store reads it. */
export interface GrantTableFace {
  get(key: string): unknown;
  put(key: string, value: unknown): Promise<void>;
  delete(key: string): Promise<void>;
  entries(): IterableIterator<[string, unknown]>;
}

/** What the three endpoints need beyond the request. */
export interface ExternalDeps {
  /** Structural slice of `ctx.fs`: the same face the workspace channel trusts. */
  readonly fs: ExternalFsFace;
  /** Resolved session working directory; request paths resolve against it. */
  readonly cwd: string;
}

/** Structural slice of `ctx.fs` this channel needs. */
export interface ExternalFsFace {
  resolve(path: string, opts?: { readonly cwd?: string; readonly signal?: AbortSignal }): Promise<FsTargetFace>;
  stat(
    target: FsTargetFace,
    signal?: AbortSignal,
  ): Promise<{ readonly type: "file" | "directory" | "other" } | undefined>;
  contains?(parent: FsTargetFace, child: FsTargetFace): boolean;
  listDir?(target: FsTargetFace, signal?: AbortSignal): Promise<readonly FsDirEntryFace[]>;
  processPath?(target: FsTargetFace): string;
}

/** The persisted grant registry behind the endpoints. */
export interface ExternalStore {
  /** One workspace's grants, oldest first. */
  list(key: string): Promise<readonly GrantEntry[]>;
  /** Add one grant to a workspace's record, creating the record when absent. */
  grant(key: string, target: string): Promise<void>;
  /** Remove one exact grant from a workspace's record, if present. */
  revoke(key: string, target: string): Promise<void>;
  close(): Promise<void>;
}

function refuse(code: WorkspaceFailureCode, message: string): { readonly ok: false; readonly error: WorkspaceFailure } {
  return { ok: false, error: { code, message: message.slice(0, MAX_MESSAGE) } };
}

function refuseWithTarget(
  code: WorkspaceFailureCode,
  message: string,
  target: string,
): { readonly ok: false; readonly error: WorkspaceFailure } {
  return { ok: false, error: { code, message: message.slice(0, MAX_MESSAGE), target } };
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function failureOf(error: unknown): { readonly ok: false; readonly error: WorkspaceFailure } {
  return refuse("io-error", messageOf(error));
}

/** Whether a request path is one the workspace gateway owns anyway. */
function blankPath(path: unknown): boolean {
  return typeof path !== "string" || path.trim() === "";
}

/**
 * Open the grant store behind the host's storage domain, or degrade to null.
 *
 * A corrupt record is quarantined by the domain's own `backup-and-skip`; a
 * record this build cannot read additionally reads as absent through the
 * parse, which is what keeps one bad write from taking the tree down.
 * @param storageDomain - the host service if present; absence is a supported composition.
 * @returns the store, or null when this host has no storage domain.
 */
export async function openGrantStore(storageDomain?: BookmarkStorageDomainFace): Promise<ExternalStore | null> {
  if (storageDomain === undefined) return null;
  const domain = await storageDomain.open(GRANT_DOMAIN_SPEC);
  const table = domain.table(GRANT_TABLE_NAME);
  const read = (key: string): readonly GrantEntry[] => {
    const stored = table.get(key);
    if (stored === undefined || stored === null) return [];
    try {
      return parseGrantRecord(stored).grants;
    } catch {
      // A record this build cannot read is one workspace's grants, absent —
      // the domain's own backup-and-skip quarantined the rest.
      return [];
    }
  };
  return {
    async list(key) {
      return read(key);
    },
    async grant(key, target) {
      const current = read(key);
      const next: GrantRecord = {
        version: 1,
        grants: [...current.filter(grant => grant.target !== target), { target, grantedAt: new Date().toISOString() }],
      };
      await table.put(key, parseGrantRecord(next));
    },
    async revoke(key, target) {
      const current = read(key);
      if (!current.some(grant => grant.target === target)) return;
      await table.put(key, parseGrantRecord({ version: 1, grants: current.filter(grant => grant.target !== target) }));
    },
    async close() {
      await domain.close();
    },
  };
}

/**
 * A run-scoped store for hosts without a storage domain.
 *
 * Grants still work for this app run — the consent, the listing and the
 * revocation all behave — they just do not survive a restart, which is the
 * honest degradation when the host keeps no persistent state at all.
 * @returns a store backed by a plain map.
 */
export function memoryGrantStore(): ExternalStore {
  const records = new Map<string, GrantRecord>();
  return {
    async list(key) {
      return records.get(key)?.grants ?? [];
    },
    async grant(key, target) {
      const current = records.get(key)?.grants ?? [];
      records.set(key, {
        version: 1,
        grants: [...current.filter(grant => grant.target !== target), { target, grantedAt: new Date().toISOString() }],
      });
    },
    async revoke(key, target) {
      const current = records.get(key);
      if (current === undefined) return;
      records.set(key, { version: 1, grants: current.grants.filter(grant => grant.target !== target) });
    },
    async close() {
      records.clear();
    },
  };
}

/** One resolved request: the target, its absolute path, the workspace root and the store key. */
interface ResolvedExternal {
  readonly root: FsTargetFace;
  readonly target: FsTargetFace;
  readonly absolutePath: string;
  readonly key: string;
}

/**
 * Resolve one request path and describe where it actually lands.
 *
 * No containment is applied here — deciding inside-versus-outside is each
 * endpoint's own question — but the workspace key is, because that is what
 * makes the grant a per-workspace fact rather than a per-session one.
 */
async function resolveExternal(deps: ExternalDeps, requestPath: string, signal?: AbortSignal): Promise<ResolvedExternal> {
  const root = await deps.fs.resolve(deps.cwd, { cwd: deps.cwd, signal });
  const target = await deps.fs.resolve(requestPath, { cwd: deps.cwd, signal });
  return {
    root,
    target,
    absolutePath: deps.fs.processPath?.(target) ?? target.displayPath,
    key: deps.fs.processPath?.(root) ?? root.displayPath,
  };
}

/** Whether the resolved target is one the workspace gateway already serves. */
function isInside(deps: ExternalDeps, resolved: ResolvedExternal): boolean {
  return deps.fs.contains?.(resolved.root, resolved.target) ?? false;
}

/**
 * Whether one stored grant covers the resolved target.
 *
 * The grant is re-resolved rather than compared as a string: coverage is the
 * same canonical containment question the workspace gateway answers, and a
 * grant that no longer resolves cannot prove it, so it covers nothing.
 */
async function grantCovers(deps: ExternalDeps, grant: GrantEntry, target: FsTargetFace): Promise<boolean> {
  if (deps.fs.contains === undefined) return false;
  try {
    const granted = await deps.fs.resolve(grant.target);
    return deps.fs.contains(granted, target);
  } catch {
    return false;
  }
}

async function coveringGrants(
  deps: ExternalDeps,
  store: ExternalStore,
  resolved: ResolvedExternal,
): Promise<readonly GrantEntry[]> {
  const grants = await store.list(resolved.key);
  const covering: GrantEntry[] = [];
  for (const grant of grants) {
    if (await grantCovers(deps, grant, resolved.target)) covering.push(grant);
  }
  return covering;
}

/**
 * Read one directory through the backend's own filesystem face.
 *
 * Same narrowing and cap as the peers channel: names and kinds only, others
 * dropped, five hundred entries and an honest cut. The reader asked to browse,
 * and this channel's whole reach is the browse.
 */
async function readListing(
  deps: ExternalDeps,
  resolved: ResolvedExternal,
  signal?: AbortSignal,
): Promise<{ readonly ok: true; readonly listing: ExternalListing } | { readonly ok: false; readonly error: WorkspaceFailure }> {
  try {
    const info = await deps.fs.stat(resolved.target, signal);
    if (info === undefined) return refuse("not-found", `${resolved.absolutePath} does not exist`);
    if (info.type !== "directory") return refuse("not-directory", `${resolved.absolutePath} is not a directory`);
    if (deps.fs.listDir === undefined) {
      return refuse("unsupported", "this filesystem backend cannot list directories");
    }
    const children = await deps.fs.listDir(resolved.target, signal);
    const entries = children
      .filter(child => child.type === "file" || child.type === "directory")
      .map(child => ({ name: child.name, kind: child.type === "directory" ? ("directory" as const) : ("file" as const) }));
    return {
      ok: true,
      listing: {
        path: resolved.absolutePath,
        entries: entries.slice(0, PEERS_MAX_ENTRIES),
        truncated: entries.length > PEERS_MAX_ENTRIES,
      },
    };
  } catch (error) {
    return failureOf(error);
  }
}

/**
 * Record one grant and answer the listing it just unlocked.
 *
 * The consent happened in the client — a named button on the row that failed —
 * and this endpoint is where the host remembers it. The target is resolved
 * first and refused when it is inside the workspace (the gateway owns those),
 * missing, or not a directory, so a grant can never be recorded for something
 * that is not a browsable directory.
 */
export async function grantExternalDirectory(
  deps: ExternalDeps,
  store: ExternalStore,
  request: { readonly path: string },
  signal?: AbortSignal,
): Promise<WorkspaceExternalGrantResult> {
  if (blankPath(request?.path)) return refuse("io-error", "path must be a non-empty string");
  let resolved: ResolvedExternal;
  try {
    resolved = await resolveExternal(deps, request.path, signal);
  } catch (error) {
    return failureOf(error);
  }
  if (isInside(deps, resolved)) {
    return refuse("inside-workspace", `${request.path} resolves inside the session workspace`);
  }
  try {
    await store.grant(resolved.key, resolved.absolutePath);
  } catch (error) {
    return failureOf(error);
  }
  const listing = await readListing(deps, resolved, signal);
  if (!listing.ok) {
    // The grant is already recorded and the directory may come back; an
    // empty answer here is a listing failure, not a consent failure.
    return listing;
  }
  return { ok: true, listing: listing.listing, target: resolved.absolutePath };
}

/**
 * List one outside directory a grant covers, or name what a grant would cover.
 *
 * Every covered descendant is served by the same answer — one consent covers
 * the subtree — and the refusal carries the resolved absolute target so the
 * client can tell the reader what the button would allow.
 */
export async function listExternalDirectory(
  deps: ExternalDeps,
  store: ExternalStore,
  request: { readonly path: string },
  signal?: AbortSignal,
): Promise<WorkspaceExternalListResult> {
  if (blankPath(request?.path)) return refuse("io-error", "path must be a non-empty string");
  let resolved: ResolvedExternal;
  try {
    resolved = await resolveExternal(deps, request.path, signal);
  } catch (error) {
    return failureOf(error);
  }
  if (isInside(deps, resolved)) {
    return refuse("inside-workspace", `${request.path} resolves inside the session workspace`);
  }
  if ((await coveringGrants(deps, store, resolved)).length === 0) {
    return refuseWithTarget("needs-authorization", `${resolved.absolutePath} needs an explicit grant`, resolved.absolutePath);
  }
  return readListing(deps, resolved, signal);
}

/**
 * Remove every grant whose reach includes the resolved path.
 *
 * Revoking a path nothing covers succeeds anyway: the reader's intent ("this
 * directory must not be listable anymore") is satisfied whether one grant, no
 * grant or a deeper grant under the same ancestor answered for it — each
 * grant is its own consent, so a deeper grant survives revoking an ancestor
 * that does not cover it.
 */
export async function revokeExternalDirectory(
  deps: ExternalDeps,
  store: ExternalStore,
  request: { readonly path: string },
  signal?: AbortSignal,
): Promise<WorkspaceExternalRevokeResult> {
  if (blankPath(request?.path)) return refuse("io-error", "path must be a non-empty string");
  let resolved: ResolvedExternal;
  try {
    resolved = await resolveExternal(deps, request.path, signal);
  } catch (error) {
    return failureOf(error);
  }
  try {
    for (const grant of await coveringGrants(deps, store, resolved)) {
      await store.revoke(resolved.key, grant.target);
    }
    return { ok: true };
  } catch (error) {
    return failureOf(error);
  }
}
