/**
 * Host half of dsh-preview-more.
 *
 * The preview plumbing lives in the browser half: the renderer registry, the
 * keyed slot body and the better-sidebar viewer are all client services. This
 * entry exists for the one fact a browser cannot obtain by itself: where a
 * symbolic link really points. The workspace byte reader refuses every final
 * link, even one that names a regular file inside the workspace, so a model,
 * drawing or high-bit-depth image reached through a link would otherwise only
 * ever render that refusal.
 *
 * Wiring follows `dsh-fs-explorer`: one `TypertRemoteService` subclass, one
 * `@Remote` method, and a structural read of every collaborator through
 * `ctx.get`. Collaborators stay out of `inject` except for the names the app
 * host guarantees, because a name the host never provides keeps the whole row
 * pending forever, silently.
 */
import type { Context } from "@deepseek-ai/cordis";
import { Remote, TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";

import {
  ADDRESS_SERVICE,
  failAddress,
  locateAddress,
  type AddressFsFace,
  type LocateAddressRequest,
  type LocateAddressResult,
} from "./host/locate.ts";

export { ADDRESS_SERVICE, locateAddress } from "./host/locate.ts";
export type {
  AddressFailure,
  AddressFailureCode,
  AddressFsFace,
  LocatedAddress,
  LocateAddressDeps,
  LocateAddressRequest,
  LocateAddressResult,
} from "./host/locate.ts";

/** Loader row name; must match `package.json#name` and the patch row id. */
export const name = "dsh-preview-more";

/**
 * Services the host half needs before it can answer a locate request.
 *
 * Declared here for readers; the copy the Loader reads is {@link apply.inject},
 * which hangs off the default export. `fs` is mandatory because a locate without
 * a filesystem is a permanently failing endpoint; the session services are read
 * structurally so a partial composition can still construct this service and
 * answer `no-workspace`.
 */
export const inject: string[] = ["fs", "sessions", "sessionPersistence"];

/** Structural slice of a live session header, as this service reads it. */
interface SessionsFace {
  get(id: string): { readonly header?: { readonly cwd?: unknown } } | undefined;
}

/** Structural slice of the persisted header of a closed session. */
interface SessionPersistenceFace {
  stat(id: string): Promise<{ readonly header?: { readonly cwd?: unknown } } | undefined>;
}

/**
 * Read one collaborator without requiring it.
 *
 * A Cordis context resolves an unknown service name through a proxy that may
 * throw in some compositions; `null` is the "provided but absent" value. Both
 * read as absent here.
 */
function readService(ctx: Context, service: string): unknown {
  const reader = ctx as unknown as { get?(name: string): unknown };
  const value = reader.get?.call(ctx, service);
  return value === null ? undefined : value;
}

/**
 * Resolve the working directory a request's path is relative to.
 *
 * Order: live session header, then persisted header. There is deliberately no
 * `process.cwd()` last resort: a locate must never answer about whatever
 * directory the host process happens to run from.
 */
async function baseDirectory(
  sessions: SessionsFace | undefined,
  sessionPersistence: SessionPersistenceFace | undefined,
  sessionId: string,
): Promise<string | undefined> {
  const live = sessions?.get(sessionId)?.header?.cwd;
  if (typeof live === "string" && live !== "") return live;
  try {
    const persisted = (await sessionPersistence?.stat(sessionId))?.header?.cwd;
    if (typeof persisted === "string" && persisted !== "") return persisted;
  } catch {
    // Persistence may be mid-restart; treat it as an absent session rather
    // than turning the endpoint into an error nobody can act on.
  }
  return undefined;
}

/**
 * The host-side address service.
 *
 * `fs` is mandatory: without it no locate can do anything, and a row that
 * activates into a permanently failing service is worse than one that refuses
 * to activate. The session services are optional collaborators, so a context
 * without them constructs fine and answers `no-workspace`.
 */
export class PreviewMoreAddressService extends TypertRemoteService {
  static inject = inject;

  private readonly fs: AddressFsFace;
  private readonly sessions: SessionsFace | undefined;
  private readonly sessionPersistence: SessionPersistenceFace | undefined;

  constructor(ctx: Context) {
    super(ctx, ADDRESS_SERVICE);
    const fs = readService(ctx, "fs");
    if (fs === undefined) throw new Error("dsh-preview-more: fs service is unavailable");
    this.fs = fs as AddressFsFace;
    this.sessions = readService(ctx, "sessions") as SessionsFace | undefined;
    this.sessionPersistence = readService(ctx, "sessionPersistence") as SessionPersistenceFace | undefined;
  }

  /**
   * Follow one request path to the file it names.
   *
   * The client calls this only after the workspace byte reader refused the path
   * as a symbolic link. The answer names the real file, which the same reader
   * then reads by that path. A target outside the workspace is refused with its
   * address and kind and never handed back as readable: the byte reader accepts
   * outside absolute paths, so this endpoint is the boundary.
   */
  @Remote("locate")
  async locate(request: LocateAddressRequest, signal?: AbortSignal): Promise<LocateAddressResult> {
    const cwd = await baseDirectory(this.sessions, this.sessionPersistence, request.sessionId);
    if (cwd === undefined) return failAddress("no-workspace", `session ${request.sessionId} has no workspace directory`);
    return locateAddress({ fs: this.fs, cwd }, request, signal);
  }
}

/**
 * Mount the host namespace from this Loader row.
 *
 * Constructed rather than handed to `ctx.plugin`: a Service class has no
 * `apply`, and Cordis resolves a class plugin to that method, so the plugin call
 * rejects it and the namespace is never published. `dsh-fs-explorer` mounts its
 * services the same way.
 * @param ctx - the host context the row was applied to.
 */
export function apply(ctx: Context): void {
  new PreviewMoreAddressService(ctx);
}

/**
 * The dependency declaration the Loader actually reads.
 *
 * It must hang off the default export: the Loader unwraps this namespace to
 * `module.default` and resolves `plugin.inject` from that value. With the list
 * on the module only, Cordis would run the row before `fs` existed.
 */
apply.inject = inject;

/** What the Loader row mounts. */
export default apply;
