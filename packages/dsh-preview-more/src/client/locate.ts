/**
 * The client half of address following.
 *
 * Two jobs, both about the one refusal the browser cannot resolve on its own.
 * The locator asks this plugin's host namespace where a link really points; the
 * reader retries the refused byte read at that real address. They live together
 * because the retry is the locator's only consumer, and because both are pure
 * enough to test without a host.
 *
 * A locate failure never replaces the caller's own refusal: the refusal is what
 * the surface was already prepared to explain, and a missing endpoint, a
 * dangling link or a directory target all mean the same thing here, that there
 * are no bytes behind this address for this preview.
 */
import type { TargetKind } from "dsh-fs-address/kind.ts";

// The contract module is IO-free by construction: it only folds facts the caller
// gathered, so the browser bundle can take the wire key and the answer shape
// from it without pulling host-only code along.
import { ADDRESS_SERVICE, type LocatedAddress } from "../host/locate.ts";
import type { ReadFile } from "./runtime.ts";

/** The one unary transport call this module makes. */
export type LocateRpcCall = (endpoint: string, payload: unknown, signal?: AbortSignal) => Promise<unknown>;

/** Ask the host where an address lands; undefined when it cannot answer. */
export type PreviewLocator = (
  sessionId: string,
  path: string,
  signal?: AbortSignal,
) => Promise<LocatedAddress | undefined>;

/** The subset of a client context the locator resolves the transport from. */
export interface LocatorContext {
  /** Cordis service reader; absent in a minimal test context. */
  readonly get?: (name: string) => unknown;
}

/** The complete-file read the reader retries, narrowed to what it inspects. */
export type PreviewReadBytes = (
  sessionId: string,
  path: string,
  signal?: AbortSignal,
) => Promise<
  { readonly ok: true; readonly value: { readonly data: Uint8Array } } | { readonly ok: false; readonly error: unknown }
>;

export interface FollowingReaderDeps {
  /** Read one file's complete bytes through the host workspace service. */
  readonly readBytes: PreviewReadBytes;
  /** Resolve a refused link, or answer undefined when no host endpoint exists. */
  readonly locate: PreviewLocator;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

function safeRead(source: () => unknown): unknown {
  try {
    return source();
  } catch {
    // An unmounted Cordis service and a whitelist rejection are both "absent".
    return undefined;
  }
}

/**
 * Whether one read refusal is the workspace service declining a link.
 *
 * The structured `details.kind` is the stable signal; the message check exists
 * because a carrier may flatten the payload on the way to the client, and the
 * backend's own message always names the link kind.
 */
export function isLinkRefusal(error: unknown): boolean {
  if (!isRecord(error)) return false;
  const details = isRecord(error.details) ? error.details : undefined;
  if (details?.kind === "symlink") return true;
  const message = typeof error.message === "string" ? error.message : "";
  return message.toLowerCase().includes("symlink");
}

/** One line for the surface to paint, from whatever the wire handed over. */
function describe(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  if (isRecord(error)) {
    const code = error.code;
    if (typeof code === "string") return code;
  }
  return "unknown error";
}

/** The failure the reader throws: the caller's own refusal stays the cause. */
function readFailure(error: unknown, message?: string): Error {
  return new Error("read failed: " + (message ?? describe(error)), { cause: error });
}

/** Fold one wire value into the shared target kind, or undefined when unknown. */
function targetKindOfWire(value: unknown): TargetKind | undefined {
  switch (value) {
    case "file":
    case "directory":
    case "missing":
    case "other":
      return value;
    default:
      return undefined;
  }
}

/**
 * Fold one `locate` answer down to the address it names.
 *
 * The generated Remote wraps the endpoint result in `{ok, value}`; a test
 * double hands the result over directly. Anything that is not a followed
 * address reads as absent, because the caller already holds the refusal it will
 * show instead.
 */
export function normalizeLocatedAddress(response: unknown): LocatedAddress | undefined {
  const outer = isRecord(response) ? response : undefined;
  if (outer === undefined || outer.ok === false) return undefined;
  const inner = outer.ok === true && "value" in outer ? outer.value : response;
  const result = isRecord(inner) ? inner : undefined;
  if (result === undefined) return undefined;
  if (result.ok === false) {
    // The boundary refusal is still an answer: the reader must stop before a
    // second read and say why. Anything else stays undefined so the caller
    // keeps the refusal it already holds.
    const refusal = isRecord(result.refusal) ? result.refusal : undefined;
    const kind = targetKindOfWire(refusal?.kind);
    const address = refusal?.address;
    if (typeof address !== "string" || address === "" || kind === undefined) return undefined;
    return { absolutePath: address, symlink: true, kind, outside: true };
  }
  if (result.ok !== true) return undefined;
  const located = isRecord(result.located) ? result.located : undefined;
  if (located === undefined) return undefined;
  const { absolutePath } = located;
  const kind = targetKindOfWire(located.kind);
  if (typeof absolutePath !== "string" || absolutePath === "" || kind === undefined) return undefined;
  return { absolutePath, symlink: located.symlink === true, kind };
}

/** The connection service's unary caller, as the client exposes it. */
interface ConnectionRpcFace {
  call(scope: string, endpoint: string, payload: unknown, signal?: AbortSignal): Promise<unknown>;
}

/**
 * Reach the plugin's host namespace through the raw connection RPC.
 *
 * A third-party package ships no generated client contribution, so
 * `ctx.remote.<namespace>` never exists for it. `ctx.get` is read on every call
 * rather than captured once, so a connection that mounts after this row still
 * becomes reachable.
 * @param ctx - client context carrying the connection service.
 * @returns the caller, or undefined when this host exposes no connection.
 */
function connectionRpc(ctx: LocatorContext): LocateRpcCall | undefined {
  const connection = safeRead(() => (typeof ctx.get === "function" ? ctx.get("connection") : undefined));
  const rpc = isRecord(connection) ? connection.rpc : undefined;
  if (!isRecord(rpc) || typeof rpc.call !== "function") return undefined;
  const face = rpc as unknown as ConnectionRpcFace;
  return (endpoint, payload, signal) => face.call("/api", endpoint, payload, signal);
}

/**
 * Bind the locator to this plugin's host endpoint.
 *
 * Every failure answers undefined rather than throwing: the reader has a real
 * refusal to report, and a locate that could not answer is not more informative
 * than the refusal itself.
 * @param ctx - client context carrying the connection service.
 * @returns the locator the reader follows a refused link through.
 */
export function createPreviewLocator(ctx: LocatorContext): PreviewLocator {
  return async (sessionId, path, signal) => {
    const call = connectionRpc(ctx);
    if (call === undefined) return undefined;
    try {
      const response = await call(
        ADDRESS_SERVICE + "/locate",
        { args: { request: { sessionId, path } } },
        signal,
      );
      return normalizeLocatedAddress(response);
    } catch {
      return undefined;
    }
  };
}

/**
 * Read one file, crossing a final link when the workspace service refuses it.
 *
 * A regular read is untouched. A link refusal is retried only at a target the
 * host calls a regular file: a directory, a dangling link and a host without
 * the endpoint all leave the original refusal as the truer answer than
 * anything this reader could invent.
 * @param deps - byte reader and locator.
 * @returns the reader the preview bodies receive.
 */
export function createFollowingReader(deps: FollowingReaderDeps): ReadFile {
  const { readBytes, locate } = deps;
  return async (sessionId, path, signal) => {
    const first = await readBytes(sessionId, path, signal);
    if (first.ok) return first.value.data;
    if (!isLinkRefusal(first.error)) throw readFailure(first.error);

    let followed: LocatedAddress | undefined;
    try {
      followed = await locate(sessionId, path, signal);
    } catch {
      followed = undefined;
    }
    if (followed === undefined) throw readFailure(first.error);
    if (followed.outside === true) {
      throw readFailure(first.error, `the link target is outside the workspace: ${followed.absolutePath}`);
    }
    if (followed.kind !== "file") throw readFailure(first.error);

    const second = await readBytes(sessionId, followed.absolutePath, signal);
    if (second.ok) return second.value.data;
    throw readFailure(second.error);
  };
}