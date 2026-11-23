/**
 * The document endpoints, minus the Cordis wiring.
 *
 * Everything here is a plain function over injected dependencies, so the
 * error mapping and the size budget are testable without a host: the service
 * class in `../index.ts` only resolves the session's working directory and
 * hands the rest over. The text endpoints read an injected filesystem face;
 * the annotation endpoint writes the plugin's own global directory through
 * `node:fs/promises` with the directory injected, because a global tmp file
 * is not a workspace path and needs no boundary arbitration.
 */
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

import { addressActions } from "dsh-fs-address/actions.ts";
import { targetKindOf, type EntryKind, type FollowedKind } from "dsh-fs-address/kind.ts";

import type {
  DocumentFailure,
  DocumentFailureCode,
  FileSystemFace,
  FsFileInfo,
  FsTargetFace,
  LocateRequest,
  LocateResult,
  OpenDocumentRequest,
  OpenDocumentResult,
  SaveAnnotationRequest,
  SaveAnnotationResult,
  SaveDocumentRequest,
  SaveDocumentResult,
} from "./types.ts";
import { relativeInside } from "./workspace.ts";

export interface DocumentsConfig {
  readonly maxBytes: number;
}

/** One editable document's budget. Twice the paging preview's page, by design. */
export const DEFAULT_DOCUMENTS_CONFIG: DocumentsConfig = { maxBytes: 2 * 1024 * 1024 };

/** Below this a Markdown document is barely a document; above it is a file dump. */
const MIN_BYTES = 64 * 1024;
const MAX_BYTES = 16 * 1024 * 1024;

/** Longest backend message that may ride the wire; the client only displays it. */
const MAX_MESSAGE = 600;

/**
 * How many times one open re-reads a file that changes under it.
 *
 * The version handed to the client authorizes the next save, so it has to
 * describe the text the client actually received. One retry covers an external
 * editor or a background formatter writing during the read; a file that keeps
 * moving is reported instead of pinned to a torn observation.
 */
const OPEN_RETRIES = 1;

function clampInt(value: unknown, fallback: number, min: number, max: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(value)));
}

/** Normalize live-edited config without trusting the plugin row contents. */
export function normalizeConfig(config?: Partial<DocumentsConfig>): DocumentsConfig {
  return { maxBytes: clampInt(config?.maxBytes, DEFAULT_DOCUMENTS_CONFIG.maxBytes, MIN_BYTES, MAX_BYTES) };
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export function fail(code: DocumentFailureCode, message: string): { readonly ok: false; readonly error: DocumentFailure } {
  return { ok: false, error: { code, message: message.slice(0, MAX_MESSAGE) } };
}

/**
 * Backend failures that already have a client-facing meaning.
 *
 * `FsError` is identified by its stable `code` field rather than `instanceof`:
 * the backend may be a different copy of the protocol package, and a class
 * check would then miss every real error.
 */
const FS_FAILURES: Readonly<Record<string, DocumentFailureCode>> = {
  FS_TOO_LARGE: "too-large",
  FS_NOT_TEXT: "not-text",
  FS_NOT_REGULAR_FILE: "not-regular-file",
  FS_STALE_VERSION: "stale-version",
};

function codeOf(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const { code } = error as { code?: unknown };
  return typeof code === "string" ? code : undefined;
}

/** Collapse a thrown backend error into the response union. */
export function failureOf(error: unknown): { readonly ok: false; readonly error: DocumentFailure } {
  const code = codeOf(error);
  return fail((code === undefined ? undefined : FS_FAILURES[code]) ?? "io-error", messageOf(error));
}

/**
 * The path a save can address, preferring the backend's own absolute form.
 *
 * `displayPath` is UI-facing and may be relative to the session cwd; only
 * `processPath` promises an absolute path in the session's execution world.
 */
function absolutePathOf(fs: FileSystemFace, target: FsTargetFace): string {
  return fs.processPath?.(target) ?? target.displayPath;
}

/** Reject a request whose path cannot name anything, before any backend call. */
function blankPath(request: OpenDocumentRequest | SaveDocumentRequest): boolean {
  return typeof request?.path !== "string" || request.path.trim() === "";
}

/** The byte length a budget is spent on: what actually lands on disk. */
function utf8Bytes(text: string): number {
  return Buffer.byteLength(text, "utf8");
}

function tooLarge(bytes: number, maxBytes: number): { readonly ok: false; readonly error: DocumentFailure } {
  return fail("too-large", `${String(bytes)} bytes exceeds the ${String(maxBytes)}-byte document limit`);
}

/** What one endpoint call needs beyond the request: a filesystem and its root. */
export interface DocumentDeps {
  readonly fs: FileSystemFace;
  /** Resolved session working directory; relative request paths resolve here. */
  readonly cwd: string;
  readonly maxBytes: number;
}

/**
 * Read one whole document and the observation it was read under.
 *
 * The read is bracketed by two `stat` calls on the same target: a version that
 * moved means the text may belong to a newer file than the reported version,
 * and a save guarded by that version would then silently overwrite the change.
 */
export async function openDocument(
  deps: DocumentDeps,
  request: OpenDocumentRequest,
  signal?: AbortSignal,
): Promise<OpenDocumentResult> {
  if (blankPath(request)) return fail("io-error", "path must be a non-empty string");
  try {
    const target = await deps.fs.resolve(request.path, { cwd: deps.cwd, signal });
    let before = await deps.fs.stat(target, signal);
    for (let attempt = 0; attempt <= OPEN_RETRIES; attempt += 1) {
      if (before === undefined) return fail("io-error", `${target.displayPath} does not exist`);
      if (before.type !== "file") return fail("not-regular-file", `${target.displayPath} is not a regular file`);
      if (typeof before.size === "number" && before.size > deps.maxBytes) return tooLarge(before.size, deps.maxBytes);
      const text = await deps.fs.readText(target, signal);
      const after: FsFileInfo | undefined = await deps.fs.stat(target, signal);
      if (after !== undefined && after.version === before.version) {
        return {
          ok: true,
          document: {
            absolutePath: absolutePathOf(deps.fs, target),
            version: before.version,
            text,
            bytes: utf8Bytes(text),
          },
        };
      }
      before = after;
    }
    return fail("io-error", `${target.displayPath} kept changing while it was read; try again`);
  } catch (error) {
    return failureOf(error);
  }
}

/**
 * Atomically replace one document, guarded by the version the client read.
 *
 * The budget covers writes as well as reads: a client allowed to save past it
 * could put a file on disk that this same channel then refuses to reopen.
 */
export async function saveDocument(
  deps: DocumentDeps,
  request: SaveDocumentRequest,
  signal?: AbortSignal,
): Promise<SaveDocumentResult> {
  if (blankPath(request)) return fail("io-error", "path must be a non-empty string");
  if (typeof request.text !== "string") return fail("io-error", "text must be a string");
  const bytes = utf8Bytes(request.text);
  if (bytes > deps.maxBytes) return tooLarge(bytes, deps.maxBytes);
  try {
    const target = await deps.fs.resolve(request.path, { cwd: deps.cwd, signal });
    const outcome = await deps.fs.writeText(
      target,
      request.text,
      { kind: "replaceIfVersion", version: request.expectedVersion },
      signal,
    );
    return { ok: true, document: { absolutePath: absolutePathOf(deps.fs, target), version: outcome.version, bytes } };
  } catch (error) {
    return failureOf(error);
  }
}

/**
 * Where a path lands once its final component is followed.
 *
 * The workspace file service refuses to read a symbolic link even when the link
 * points at a regular file inside the workspace. The preview still has to show
 * that file, and it has to say where the link points, so this answers with the
 * canonical path `resolve` lands on, whether the path as named is itself a link,
 * and what the target ultimately is. A folder target or a gone target is an
 * answer rather than a refusal: the panel cannot read either as bytes, but it
 * can name them and offer the moves that change something. Only an address
 * nothing is reachable at stays a failure.
 */
export async function locatePath(
  deps: DocumentDeps,
  request: LocateRequest,
  signal?: AbortSignal,
): Promise<LocateResult> {
  if (blankPath(request)) return fail("io-error", "path must be a non-empty string");
  try {
    const target = await deps.fs.resolve(request.path, { cwd: deps.cwd, signal });
    const info = await deps.fs.stat(target, signal);
    const entry = await deps.fs.lstat?.(request.path, { cwd: deps.cwd }, signal);
    const linked = entry?.type === "symlink";
    // Nothing at the address as named and nothing after following it: the
    // request names no place at all, which is different from a link whose
    // target is gone. A host without lstat cannot tell the two apart and keeps
    // the old refusal rather than guessing "missing".
    if (entry === undefined && info === undefined) return fail("io-error", `${target.displayPath} does not exist`);
    const entryKind: EntryKind = linked ? "symlink" : (info?.type ?? "missing");
    const followed: FollowedKind | null = linked && info !== undefined ? info.type : null;
    const absolutePath = absolutePathOf(deps.fs, target);
    const kind = targetKindOf({ entry: entryKind, followed });
    // The workspace root is resolved through the backend, not compared as the
    // raw session cwd: a workspace opened through a symlink (macOS `/tmp`) or
    // another spelling would otherwise miss its own files. A backend that
    // cannot prove containment is treated as outside, because guessing from a
    // string prefix is what a link or `..` segment defeats.
    const root = await deps.fs.resolve(deps.cwd, { cwd: deps.cwd, signal });
    const inside = typeof deps.fs.contains === "function" ? deps.fs.contains(root, target) : false;
    if (!inside) {
      return {
        ok: false,
        error: {
          code: "outside-workspace",
          message: `${absolutePath} is outside the session workspace`,
        },
        refusal: { address: absolutePath, kind },
      };
    }
    const rootAbsolute = absolutePathOf(deps.fs, root);
    const workspacePath = relativeInside(rootAbsolute, absolutePath);
    return {
      ok: true,
      located: {
        absolutePath,
        symlink: linked,
        kind,
        ...(workspacePath === undefined ? {} : { workspacePath }),
        actions: addressActions(kind, absolutePath),
      },
    };
  } catch (error) {
    return failureOf(error);
  }
}

/**
 * How many children one outside-workspace listing reports before the rest are
 * cut.
 *
 * The workspace listing bounds itself at a host-configured cap; the authorized
 * external channel in `external.ts` has no config row, so it keeps this
 * shared one. 500 covers every real sibling directory many times over, and the
 * flyout states the cut instead of implying the list is complete. The constant
 * kept its historical name because the channel named it before it grew a
 * consent door.
 */
export const PEERS_MAX_ENTRIES = 500;

/** The annotation budget: decoded PNG bytes, not the base64 text that carries them. */
export const ANNOTATION_MAX_BYTES = 32 * 1024 * 1024;

/** Longest sanitized basename that may name a tmp file. */
const ANNOTATION_NAME_MAX = 60;

/**
 * How many names one save may try before reporting the collision.
 *
 * The suffix is random, so a collision is already unlikely; a name that keeps
 * colliding is a directory something else is flooding, and looping forever
 * would turn that into a hung endpoint instead of an error the reader can act on.
 */
const ANNOTATION_WRITE_ATTEMPTS = 5;

/** What one annotation save needs beyond the request. */
export interface AnnotationDeps {
  /** The global tmp directory; tests inject a mkdtemp so the real one is untouched. */
  readonly directory: string;
  /** Decoded-byte budget; defaults to {@link ANNOTATION_MAX_BYTES}. */
  readonly maxBytes?: number;
  /** The filename's clock; injectable so a test pins the timestamp. */
  readonly now?: () => Date;
  /** The filename's four-character suffix; injectable so a test forces collisions. */
  readonly random?: () => string;
}

/**
 * The plugin's own global tmp directory.
 *
 * Deliberately not `os.tmpdir()`: macOS cleans that directory after a few days
 * of disuse, which would break the absolute path references older sessions
 * still carry in their drafts.
 */
export function annotationDirectory(): string {
  return join(homedir(), ".data", "dsh-fs-explorer", "tmp");
}

/**
 * The basename half of a tmp filename, safe to join onto a directory.
 *
 * Only the last segment of the source name survives, so a path-shaped name
 * cannot address another directory; control characters go, the rest is cut to
 * length, and a name that sanitizes away falls back to a generic one.
 */
function annotationBaseName(sourceName: string): string {
  const base = sourceName.split(/[\\/]/u).pop() ?? "";
  const clean = [...base]
    .filter(char => {
      const code = char.codePointAt(0) ?? 0;
      return code > 31 && code !== 127;
    })
    .join("")
    .slice(0, ANNOTATION_NAME_MAX);
  return clean === "" ? "image" : clean;
}

/** The `YYMMDD-HHmmss` half of a tmp filename, in the host's local time. */
function annotationStamp(now: Date): string {
  const pad = (value: number): string => String(value).padStart(2, "0");
  return (
    `${pad(now.getFullYear() % 100)}${pad(now.getMonth() + 1)}${pad(now.getDate())}` +
    `-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
  );
}

/** Canonical padded base64; `Buffer.from` alone would silently drop bad characters. */
function isBase64(value: string): boolean {
  return value.length > 0 && value.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/u.test(value);
}

/**
 * Land one exported annotation PNG in the global tmp directory.
 *
 * The write flag is `wx`: the file is created only if absent, so two saves
 * racing on the same name cannot overwrite each other. A collision retries
 * with a fresh suffix, bounded; every other write failure is reported with
 * the backend's own message.
 */
export async function saveAnnotation(
  deps: AnnotationDeps,
  request: SaveAnnotationRequest,
  signal?: AbortSignal,
): Promise<SaveAnnotationResult> {
  if (typeof request?.dataBase64 !== "string" || !isBase64(request.dataBase64)) {
    return fail("io-error", "dataBase64 must be a non-empty canonical base64 string");
  }
  const data = Buffer.from(request.dataBase64, "base64");
  const maxBytes = deps.maxBytes ?? ANNOTATION_MAX_BYTES;
  if (data.length > maxBytes) {
    return fail("too-large", `${String(data.length)} bytes exceeds the ${String(maxBytes)}-byte annotation limit`);
  }
  const base = annotationBaseName(typeof request.sourceName === "string" ? request.sourceName : "");
  const stamp = annotationStamp((deps.now ?? (() => new Date()))());
  const random = deps.random ?? ((): string => randomUUID().slice(0, 4));
  try {
    await mkdir(deps.directory, { recursive: true });
    let lastError: unknown;
    for (let attempt = 0; attempt < ANNOTATION_WRITE_ATTEMPTS; attempt += 1) {
      const absolutePath = join(deps.directory, `${base}-${stamp}-${random()}.png`);
      try {
        await writeFile(absolutePath, data, { flag: "wx", signal });
        return { ok: true, absolutePath, bytes: data.length };
      } catch (error) {
        // Only an occupied name is worth another suffix; anything else (a full
        // disk, a permission refusal) would fail the same way on every retry.
        if (codeOf(error) !== "EEXIST") return failureOf(error);
        lastError = error;
      }
    }
    return failureOf(lastError);
  } catch (error) {
    return failureOf(error);
  }
}
