/**
 * Host half of dsh-chat-search.
 *
 * The search runs host-side so the client never compiles user regexes under a
 * tightened CSP and so the total count covers unloaded history. Both host seams
 * (`sessionQuery`, `webServer`) are soft probes so a composition lacking either
 * still mounts cleanly.
 *
 * @module dsh-chat-search
 */
import type { Context } from "@deepseek-ai/cordis";

import { registerSearchRoutes, type SearchRouteDeps, type WebServerFace } from "./host/routes.ts";

/** Loader row name; must match the id in `cordis.patch.yml`. */
export const name = "dsh-chat-search";

/**
 * Services this row needs before it can be applied.
 *
 * Deliberately empty because both seams are soft-probed via `ctx.get`. Copied
 * onto `apply` below because the Loader reads `module.default.inject`.
 */
export const inject: string[] = [];

/** Loader-row configuration; every field is optional and falls back to defaults. */
export interface ChatSearchConfig {
  /** Characters of event text one scan may walk; default 32 MiB. */
  scanBudgetBytes?: number;
  /** Wall-clock milliseconds one scan may spend; default 4000. */
  scanBudgetMs?: number;
  /** Longest single message text one `exec` may be handed (UTF-16 chars); default 128 KiB. */
  maxUnitChars?: number;
  /** Deprecated alias for `maxUnitChars`, kept for existing `cordis.patch.yml` files. */
  maxUnitBytes?: number;
}

/** Keep a budget override only when it is a usable positive finite number. */
function usableBudget(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : undefined;
}

/**
 * Standard Schema validator read by the Loader (`fiber.resolveConfig`).
 * Invalid fields are dropped individually so a typo never disables the row.
 */
export const Config = {
  "~standard": {
    version: 1,
    vendor: "dsh-chat-search",
    validate: (value: unknown): { value: ChatSearchConfig } => {
      if (typeof value !== "object" || value === null || Array.isArray(value)) return { value: {} };
      const record = value as Record<string, unknown>;
      const config: ChatSearchConfig = {};
      const bytes = usableBudget(record["scanBudgetBytes"]);
      if (bytes !== undefined) config.scanBudgetBytes = bytes;
      const ms = usableBudget(record["scanBudgetMs"]);
      if (ms !== undefined) config.scanBudgetMs = ms;
      const unitChars = usableBudget(record["maxUnitChars"]);
      if (unitChars !== undefined) config.maxUnitChars = unitChars;
      const unitBytes = usableBudget(record["maxUnitBytes"]);
      if (unitBytes !== undefined) config.maxUnitBytes = unitBytes;
      return { value: config };
    },
  },
};

export const WEB_SERVER_POLL_MS = 250;
export const WEB_SERVER_WAIT_MS = 15000;

/** The slice of `sessionQuery` this row reads. */
export interface SessionQueryFace {
  readSession(sessionId: string): Promise<{ readonly events: readonly unknown[] }>;
}

/** Poll for `webServer` up to {@link WEB_SERVER_WAIT_MS}, mounting at most once. */
export function whenWebServer(
  read: () => WebServerFace | null | undefined,
  mount: (webServer: WebServerFace) => void,
): () => void {
  const attempt = (): WebServerFace | undefined => {
    try {
      const value = read();
      return value === null ? undefined : value;
    } catch {
      return undefined;
    }
  };

  const present = attempt();
  if (present !== undefined) {
    mount(present);
    return () => undefined;
  }

  const startedAt = Date.now();
  const timer = setInterval(() => {
    const webServer = attempt();
    if (webServer === undefined) {
      if (Date.now() - startedAt >= WEB_SERVER_WAIT_MS) clearInterval(timer);
      return;
    }
    clearInterval(timer);
    mount(webServer);
  }, WEB_SERVER_POLL_MS);

  return () => clearInterval(timer);
}

function readService(ctx: Context, service: string): unknown {
  return ctx.get?.(service);
}

/** Mount the host half and bind route teardown to `ctx.effect`. */
export function apply(ctx: Context, config?: ChatSearchConfig): void {
  const sessionQuery = readService(ctx, "sessionQuery") as SessionQueryFace | undefined;
  if (sessionQuery === undefined || typeof sessionQuery.readSession !== "function") {
    ctx.logger?.warn?.(
      "dsh-chat-search: sessionQuery is unavailable; the search route stays unregistered and the client can only search the loaded window",
    );
    return;
  }

  const unitCeiling = config?.maxUnitChars ?? config?.maxUnitBytes;
  const deps: SearchRouteDeps = {
    readSessionEvents: async sessionId => {
      const snapshot = await sessionQuery.readSession(sessionId);
      return snapshot.events;
    },
    ...(config?.scanBudgetBytes === undefined && config?.scanBudgetMs === undefined
      ? {}
      : {
          budget: {
            ...(config.scanBudgetBytes === undefined ? {} : { bytes: config.scanBudgetBytes }),
            ...(config.scanBudgetMs === undefined ? {} : { ms: config.scanBudgetMs }),
          },
        }),
    ...(unitCeiling === undefined ? {} : { maxUnitChars: unitCeiling }),
  };

  ctx.effect(
    () =>
      whenWebServer(() => readService(ctx, "webServer") as WebServerFace | null | undefined, webServer => {
        ctx.effect(() => registerSearchRoutes(webServer, deps), "dsh-chat-search: search route");
      }),
    "dsh-chat-search: webServer wait",
  );
}

apply.inject = inject;

export default apply;
