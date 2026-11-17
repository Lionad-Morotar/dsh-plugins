/**
 * Host half of dsh-chat-search.
 *
 * The search runs host-side by design: the client never compiles a user pattern,
 * so a hostile or runaway expression can only ever cost the bounded scan in
 * `host/search.ts`, and the browser keeps working under a tightened CSP. It also
 * has to live here for a structural reason: the client only holds the loaded
 * page of history, so the total count and the hits in unloaded history can only
 * come from reading the whole log, which only the host can do.
 *
 * Both seams are soft probes rather than a plugin-level `inject`. A composition
 * without `sessionQuery` or without a web server must still mount: the client
 * half degrades to searching the loaded window, and a hard dependency would
 * leave the fiber pending instead, taking the panel down with it.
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
 * Empty, and deliberately so: both seams are read through `ctx.get` below, which
 * is what lets the row mount on a host that has neither. It is still copied onto
 * `apply` because the Loader reads `module.default.inject`, and a module-level
 * binding alone is invisible to it.
 */
export const inject: string[] = [];

/**
 * Loader-row config.
 *
 * Both budgets are optional and absent means "use the built-in default", so a
 * row that configures nothing behaves exactly like one that spells the defaults
 * out. They exist for the operator who has a session the defaults do not fit.
 */
export interface ChatSearchConfig {
  /** Characters of event text one scan may walk; default 32 MiB. */
  scanBudgetBytes?: number;
  /** Wall-clock milliseconds one scan may spend; default 4000. */
  scanBudgetMs?: number;
  /**
   * Longest single message text one `exec` may be handed; default 128 KiB.
   *
   * A separate knob from the two budgets because it bounds a different thing:
   * the budgets bound a whole request, while this bounds one call into the regex
   * engine, which the wall clock cannot interrupt.
   */
  maxUnitBytes?: number;
}

/**
 * Keep a budget override only when it is a usable positive finite number.
 *
 * An unusable value is dropped rather than rejected or clamped to the default:
 * dropping leaves the field absent, which `resolveScanBudget` already reads as
 * "use the default", and it keeps one bad field from discarding its neighbour.
 * Throwing is not an option here, because this runs while the row is loading and
 * a rejected config would take the whole plugin down over a typo in a YAML file.
 * @param value - the raw field.
 * @returns the number, or undefined when the field should be ignored.
 */
function usableBudget(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : undefined;
}

/**
 * Loader-row schema.
 *
 * Written against the Standard Schema interface rather than schemastery:
 * `validate` under `~standard` is the only member the Loader reads
 * (`fiber.resolveConfig`), so this is the whole contract, and it holds without
 * pulling a schema library into a package that has two numeric fields to check.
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
      const unit = usableBudget(record["maxUnitBytes"]);
      if (unit !== undefined) config.maxUnitBytes = unit;
      return { value: config };
    },
  },
};

/**
 * How often to re-read `webServer` while it is still absent, and how long to keep
 * trying.
 *
 * The desktop web app provides the server well inside the first second, so 250ms
 * is frequent enough to feel immediate without busy-looping a fiber. The 15s cap
 * is the stop condition for a host that never grows one at all (headless): the
 * same numbers `dsh-better` and `dsh-arch` arrived at for the same seam.
 */
export const WEB_SERVER_POLL_MS = 250;
export const WEB_SERVER_WAIT_MS = 15000;

/** The slice of `sessionQuery` this row reads. */
export interface SessionQueryFace {
  readSession(sessionId: string): Promise<{ readonly events: readonly unknown[] }>;
}

/**
 * Call `mount` once `read` answers a web server, waiting a bounded time for it.
 *
 * The first read is synchronous, so a host that already has the service mounts in
 * the same turn with no timer at all. A host that never provides one stops after
 * {@link WEB_SERVER_WAIT_MS} and is left exactly as it was.
 *
 * A throwing read is treated as "not yet": the scope may not be composed, and
 * giving up on the first exception would lose the route for the whole session.
 * @param read - reads the service from the calling scope.
 * @param mount - installs the route; called at most once.
 * @returns a disposer that stops the wait, safe to call after a successful mount.
 */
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

/**
 * Read one service from the host context, tolerating a host without `get`.
 * @param ctx - host context.
 * @param service - the service name.
 * @returns the service, or undefined when absent.
 */
function readService(ctx: Context, service: string): unknown {
  return ctx.get?.(service);
}

/**
 * Mount the host half.
 *
 * The route is registered inside `ctx.effect`, so unloading the row removes it:
 * a route left behind would keep answering searches for a plugin the user
 * disabled, and the client would never learn that its panel is orphaned.
 * @param ctx - host context.
 * @param config - loader-row config; only the two scan budgets are read.
 */
export function apply(ctx: Context, config?: ChatSearchConfig): void {
  const sessionQuery = readService(ctx, "sessionQuery") as SessionQueryFace | undefined;
  if (sessionQuery === undefined || typeof sessionQuery.readSession !== "function") {
    ctx.logger?.warn?.(
      "dsh-chat-search: sessionQuery is unavailable; the search route stays unregistered and the client can only search the loaded window",
    );
    return;
  }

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
    ...(config?.maxUnitBytes === undefined ? {} : { maxUnitChars: config.maxUnitBytes }),
  };

  ctx.effect(
    () =>
      whenWebServer(() => readService(ctx, "webServer") as WebServerFace | null | undefined, webServer => {
        ctx.effect(() => registerSearchRoutes(webServer, deps), "dsh-chat-search: search route");
      }),
    "dsh-chat-search: webServer wait",
  );
}

/** The dependency list the Loader actually reads; see {@link inject}. */
apply.inject = inject;

export default apply;
