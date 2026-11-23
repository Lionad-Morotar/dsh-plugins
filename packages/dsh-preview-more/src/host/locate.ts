/**
 * Where one preview address lands once its final link is followed.
 *
 * The workspace byte reader refuses every path whose final component is a
 * symbolic link, even when the link points at a regular file inside the
 * workspace. A preview opened at such an address could therefore only ever show
 * the refusal. This module answers the two facts the reader needs instead: the
 * canonical absolute path, and what the link lands on.
 *
 * Plain functions over injected filesystem facts, so the fold is testable
 * without a host. Nothing here imports `node:fs` or reaches the disk: the
 * caller passes the backend in. That is also why the client bundle may take
 * {@link ADDRESS_SERVICE} from this module without pulling host-only code.
 */
import { targetKindOf, type EntryKind, type FollowedKind, type TargetKind } from "dsh-fs-address/kind.ts";

/** Cordis service key and Remote namespace of the address channel. */
export const ADDRESS_SERVICE = "previewMoreAddress";

/**
 * A resolved target, narrowed to what this module reads.
 *
 * `targetKey` is opaque and never inspected here; it only keeps the shape
 * compatible with the installed backend's own target type.
 */
export interface AddressTargetFace {
  readonly displayPath: string;
  readonly targetKey?: string;
}

/** What `stat` reports after following the link; only the kind matters. */
export interface AddressFileInfoFace {
  readonly type: "file" | "directory" | "other";
}

/** What `lstat` reports for the path itself; `symlink` is the fact `stat` cannot. */
export interface AddressPathInfoFace {
  readonly type: EntryKind;
}

/** The filesystem slice this module can run on. */
export interface AddressFsFace {
  resolve(
    path: string,
    opts?: { readonly cwd?: string; readonly signal?: AbortSignal },
  ): Promise<AddressTargetFace>;
  stat(target: AddressTargetFace, signal?: AbortSignal): Promise<AddressFileInfoFace | undefined>;
  /**
   * Optional for the same reason the backend marks it optional: a fake or an
   * older backend may not answer it, in which case the path is reported as not
   * being a link rather than failing the whole locate.
   */
  lstat?(
    path: string,
    opts?: { readonly cwd?: string },
    signal?: AbortSignal,
  ): Promise<AddressPathInfoFace | undefined>;
  /** Canonical absolute path in the backend's execution world. */
  processPath?(target: AddressTargetFace): string;
  /**
   * Canonical containment: whether `child` is `parent` or a descendant of it.
   *
   * Optional only so a test fake or an older backend can omit it. A caller
   * that cannot prove containment treats the target as outside: a string
   * prefix is defeated by a link or a `..` segment, so it is not a boundary.
   */
  contains?(parent: AddressTargetFace, child: AddressTargetFace): boolean;
}

/** What one locate call needs beyond the request. */
export interface LocateAddressDeps {
  readonly fs: AddressFsFace;
  /** The session's working directory; relative request paths resolve here. */
  readonly cwd: string;
}

export interface LocateAddressRequest {
  readonly sessionId: string;
  readonly path: string;
}

/** One followed address: where it really is, how it was reached, what it is. */
export interface LocatedAddress {
  readonly absolutePath: string;
  /** Whether the address as named is a symbolic link. */
  readonly symlink: boolean;
  readonly kind: TargetKind;
  /**
   * The target resolves outside the session workspace.
   *
   * A label, not a gate: the byte reader reads absolute paths wherever the
   * deployment allows, so refusing only the link spelling would hide a file the
   * reader can already open by its real path. Absent when the backend cannot say.
   */
  readonly outsideWorkspace?: boolean;
}

/** The facts an out-of-workspace refusal keeps so the surface can name it. */
export interface AddressRefusalTarget {
  readonly address: string;
  readonly kind: TargetKind;
}

/**
 * Closed on purpose: the client treats every failure as "no answer and keep
 * the original refusal", so a code the client does not know would be a silent
 * no-op. `no-workspace` is produced by the service when the Session has no cwd.
 */
export type AddressFailureCode =
  | "invalid-request"
  | "no-workspace"
  | "permission"
  | "outside-workspace"
  | "io-error";

export interface AddressFailure {
  readonly code: AddressFailureCode;
  readonly message: string;
}

export type LocateAddressResult =
  | { readonly ok: true; readonly located: LocatedAddress }
  | {
      readonly ok: false;
      readonly error: AddressFailure;
      readonly refusal?: AddressRefusalTarget;
    };

/** Longest backend message that may cross the wire; the client only displays it. */
const MAX_MESSAGE = 600;

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function codeOf(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const { code } = error as { code?: unknown };
  return typeof code === "string" ? code : undefined;
}

/**
 * Backend failures that already have a client-facing meaning.
 *
 * Identified by the stable `code` field rather than `instanceof`: the backend
 * may be a different copy of the protocol package, and a class check would then
 * miss every real error.
 */
const FS_FAILURES: Readonly<Record<string, AddressFailureCode>> = {
  FS_PERMISSION_DENIED: "permission",
  FS_SANDBOX_DENIED: "permission",
};

/** The one failure constructor, so every answer carries a clamped message. */
export function failAddress(
  code: AddressFailureCode,
  message: string,
): { readonly ok: false; readonly error: AddressFailure } {
  return { ok: false, error: { code, message: message.slice(0, MAX_MESSAGE) } };
}

/** Collapse a thrown backend error into the response union. */
function failureOf(error: unknown): { readonly ok: false; readonly error: AddressFailure } {
  const code = codeOf(error);
  return failAddress((code === undefined ? undefined : FS_FAILURES[code]) ?? "io-error", messageOf(error));
}

/**
 * The path a subprocess can open, preferring the backend's own absolute form.
 *
 * `displayPath` is UI-facing and may be workspace-relative; only `processPath`
 * promises an absolute path in the execution world.
 */
function absolutePathOf(fs: AddressFsFace, target: AddressTargetFace): string {
  return fs.processPath?.(target) ?? target.displayPath;
}

/**
 * Follow one request path to what it ultimately addresses.
 *
 * `resolve` is the only call that follows the final component, so its target is
 * the real file; `stat` names that target's kind, and `lstat` on the original
 * spelling is the only way to tell the reader the address itself was a link.
 * A link that lands on nothing is `missing`, not a failure: there is no byte to
 * read, and the client already holds the refusal it will show.
 */
export async function locateAddress(
  deps: LocateAddressDeps,
  request: LocateAddressRequest,
  signal?: AbortSignal,
): Promise<LocateAddressResult> {
  if (typeof request?.path !== "string" || request.path.trim() === "") {
    return failAddress("invalid-request", "path must be a non-empty string");
  }
  try {
    const target = await deps.fs.resolve(request.path, { cwd: deps.cwd, signal });
    const info = await deps.fs.stat(target, signal);
    const entry = await deps.fs.lstat?.(request.path, { cwd: deps.cwd }, signal);
    const linked = entry?.type === "symlink";
    // `targetKindOf` consults the followed fact only for a link. When lstat is
    // absent or raced the stat, the path is reported as not a link and the
    // stat kind stands alone.
    const entryKind: EntryKind = linked ? "symlink" : (info?.type ?? "missing");
    const followed: FollowedKind | null = linked && info !== undefined ? info.type : null;
    const absolutePath = absolutePathOf(deps.fs, target);
    const kind = targetKindOf({ entry: entryKind, followed });
    // The workspace root is resolved through the backend so a workspace opened
    // through a symlink still names itself. Containment is reported, not
    // enforced: the byte reader reads absolute paths anywhere the deployment
    // allows, and a file reachable by its real path must not become unreadable
    // merely because it was named through a link.
    const root = await deps.fs.resolve(deps.cwd, { cwd: deps.cwd, signal });
    const contains = typeof deps.fs.contains === "function" ? deps.fs.contains(root, target) : undefined;
    return {
      ok: true,
      located: {
        absolutePath,
        symlink: linked,
        kind,
        ...(contains === false ? { outsideWorkspace: true } : {}),
      },
    };
  } catch (error) {
    return failureOf(error);
  }
}
