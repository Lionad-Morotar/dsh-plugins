/**
 * Host half: `/pr-review/api` — the Gitee data layer, mounted on the host.
 *
 * This module is the only place in the package that knows about Cordis. The
 * services declared in `inject` are host guarantees: a host missing one should
 * keep this row pending rather than let it half-work. The workspace service
 * trio is the same bargain the PR explorer makes; the default-repository read
 * is materially useless without it.
 *
 * `webServer` is the exception, and it is NOT declared. It arrives after this
 * row activates in the desktop composition, and a declaration would keep the
 * whole plugin pending forever on a host that never provides it, which takes
 * the conversation tab down with it. Polling is what actually sees it (the
 * same bargain the PR explorer and testboard packages verified against
 * cordis 4).
 *
 * The token is resolved per request, not cached at apply: a rotated stored
 * key applies to the next read without a restart, which is the credential
 * seam's own contract. It lives in host memory only — the deps hand the client
 * a status, never a value.
 */
import type { Context } from "@deepseek-ai/cordis";

import { describeGiteeCredential, readGiteeToken, type CredentialsFace } from "./host/contract.ts";
import { createGiteeClient } from "./host/gitee.ts";
import { registerPrReviewRoutes, type PrReviewRouteDeps, type WebServerFace } from "./host/routes.ts";
import {
  createRemoteGitRunner,
  readRepoDefault,
  type SessionsFace,
  type SessionPersistenceFace,
  type SubprocessLike,
} from "./host/workspace.ts";
import { PACKAGE_NAME } from "./shared.ts";

export { PACKAGE_NAME };

/** Loader row name; matches `package.json#name` and the patch row id. */
export const name = PACKAGE_NAME;

/** Services the host half needs before it can answer a request. */
export const inject = ["credentials", "subprocess", "sessions", "sessionPersistence"];

/** Structural slice of the Cordis context this package reads. */
interface HostContext {
  get?(serviceName: string): unknown;
  effect?(setup: () => (() => void | Promise<void>) | Promise<void> | void): void;
}

/**
 * How often to re-read `webServer` while it is still absent, and how long to
 * keep trying. The desktop web app provides it well inside the first second;
 * the cap exists so a host without one does not poll forever.
 */
const WEB_SERVER_POLL_MS = 250;
const WEB_SERVER_WAIT_MS = 15_000;

/**
 * Read one service, treating a null as absent.
 * @param ctx - the host context.
 * @param serviceName - the service to read.
 * @returns the service, or undefined.
 */
function readService(ctx: HostContext, serviceName: string): unknown {
  const value = ctx.get?.(serviceName);
  return value === null ? undefined : value;
}

/**
 * Register `onReady` against the host's web server, waiting for it if needed.
 *
 * Polling rather than `ctx.inject` or the `internal/service` event: both only
 * re-check the scope that provided the service, and a loader row's scope does
 * not inherit the root's isolation table, so its own `ctx.get` never observes
 * a service the root provides.
 * @param ctx - the host context.
 * @param onReady - called once with the server.
 */
function whenWebServer(ctx: HostContext, onReady: (webServer: WebServerFace) => void): void {
  const immediate = readService(ctx, "webServer") as WebServerFace | undefined;
  if (immediate !== undefined) {
    onReady(immediate);
    return;
  }

  const startedAt = Date.now();
  const timer = setInterval(() => {
    const webServer = readService(ctx, "webServer") as WebServerFace | undefined;
    if (webServer !== undefined) {
      clearInterval(timer);
      onReady(webServer);
      return;
    }
    if (Date.now() - startedAt >= WEB_SERVER_WAIT_MS) clearInterval(timer);
  }, WEB_SERVER_POLL_MS);
  // A pending poll must not hold the host process open on its own.
  timer.unref?.();
}

/**
 * Mount the host half: the Gitee data layer behind seven routes.
 * @param ctx - the Cordis context the Loader provides.
 */
export function apply(ctx: Context): void {
  const host = ctx as unknown as HostContext;
  const credentials = readService(host, "credentials") as CredentialsFace | undefined;
  const sessions = readService(host, "sessions") as SessionsFace | undefined;
  const persistence = readService(host, "sessionPersistence") as SessionPersistenceFace | undefined;
  const subprocess = readService(host, "subprocess") as SubprocessLike | undefined;
  const client = createGiteeClient();
  // One runner for the whole plugin: it carries the deadline and the output
  // budget and takes a per-call cwd, so one instance serves every workspace.
  const git = createRemoteGitRunner({ subprocess });

  const deps: PrReviewRouteDeps = {
    async describeCredential() {
      // A host without the service still answers: unconfigured, not broken.
      if (credentials === undefined) return { configured: false, writable: false };
      return describeGiteeCredential(credentials);
    },

    async loadRepoDefault(sessionId) {
      return readRepoDefault(sessionId, { git, sessions, persistence });
    },

    async loadPulls(query, signal) {
      const token = credentials === undefined ? undefined : await readGiteeToken(credentials);
      if (token === undefined) return { ok: false, error: "no-credential" };
      return client.listPulls(query.owner, query.repo, query.state, token, signal);
    },

    async loadPull(query, signal) {
      const token = credentials === undefined ? undefined : await readGiteeToken(credentials);
      if (token === undefined) return { ok: false, error: "no-credential" };
      return client.getPull(query.owner, query.repo, query.number, token, signal);
    },

    async loadFiles(query, signal) {
      const token = credentials === undefined ? undefined : await readGiteeToken(credentials);
      if (token === undefined) return { ok: false, error: "no-credential" };
      return client.listFiles(query.owner, query.repo, query.number, token, signal, query.refresh);
    },

    async loadDiff(query, signal) {
      const token = credentials === undefined ? undefined : await readGiteeToken(credentials);
      if (token === undefined) return { ok: false, error: "no-credential" };
      return client.fileDiff(query.owner, query.repo, query.number, query.path, token, signal, query.refresh);
    },

    async loadComments(query, signal) {
      const token = credentials === undefined ? undefined : await readGiteeToken(credentials);
      if (token === undefined) return { ok: false, error: "no-credential" };
      return client.listComments(query.owner, query.repo, query.number, token, signal);
    },
  };

  whenWebServer(host, webServer => {
    const unregister = registerPrReviewRoutes(webServer, deps);
    // `effect` is absent on older hosts; the routes still work, they just
    // cannot be torn down, which is the same bargain the PR tab makes.
    host.effect?.(() => () => {
      unregister();
    });
  });
}

export default { name, inject, apply };