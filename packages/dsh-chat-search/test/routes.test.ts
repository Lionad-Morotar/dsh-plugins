/**
 * The route contract, without a server.
 *
 * `handleSearchRequest` is a pure function over `{method, url, body}`, so every
 * status code and body shape is asserted directly. The last block covers the one
 * thing that is not pure: that `apply` declines to register a route when its
 * services are missing, which is the difference between a degraded panel and a
 * fiber that never mounts.
 */
import { describe, expect, it, vi } from "vitest";

import { Config, apply, whenWebServer, type SessionQueryFace } from "../src/index.ts";
import {
  ROUTE_PREFIX,
  SEARCH_SUFFIX,
  handleSearchRequest,
  registerSearchRoutes,
  type SearchRouteDeps,
  type WebServerFace,
} from "../src/host/routes.ts";

/** A `user/message` event in the shape a real log carries. */
function userEvent(seq: number, text: string): unknown {
  return { type: "user/message", seq, time: 0, data: { content: [{ type: "text", text }], role: "user" } };
}

/** Deps over a fixed log. */
function deps(events: readonly unknown[] = [userEvent(1, "alpha beta")]): SearchRouteDeps {
  return { readSessionEvents: async () => events };
}

/** Build a request body as the client would send it. */
function body(fields: Record<string, unknown>): string {
  return JSON.stringify(fields);
}

/** The route descriptor the host hands `register`; typed so `mock.calls` is readable. */
type RegisterArgs = Parameters<WebServerFace["register"]>;

/**
 * A `register` spy that records the descriptor and returns a disposer.
 * @param dispose - the disposer the fake host hands back.
 * @returns the spy, typed so its call arguments can be asserted.
 */
function registerSpy(dispose: () => void = () => undefined) {
  return vi.fn((_route: RegisterArgs[0]) => dispose);
}

/** The url the client posts to. */
const URL_OF_SEARCH = `${ROUTE_PREFIX}${SEARCH_SUFFIX}`;

describe("search route", () => {
  it("answers a literal pattern that contains a parenthesis", async () => {
    // The default mode must never make ordinary typing look like a broken request.
    const response = await handleSearchRequest(deps([userEvent(1, "call f(x) now")]), {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ sessionId: "s", pattern: "f(x)" }),
    });
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ total: 1, truncated: false, degraded: false });
  });

  it("rejects an uncompilable regex with 400 invalid-pattern", async () => {
    const response = await handleSearchRequest(deps(), {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ sessionId: "s", pattern: "(", mode: "regex" }),
    });
    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ error: "invalid-pattern" });
  });

  it("rejects an empty pattern", async () => {
    for (const pattern of ["", "   "]) {
      const response = await handleSearchRequest(deps(), {
        method: "POST",
        url: URL_OF_SEARCH,
        body: body({ sessionId: "s", pattern }),
      });
      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({ error: "empty-pattern" });
    }
  });

  it("rejects a missing session id", async () => {
    const response = await handleSearchRequest(deps(), {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ pattern: "alpha" }),
    });
    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ error: "missing-session-id" });
  });

  it("rejects a method other than POST with 405", async () => {
    const response = await handleSearchRequest(deps(), {
      method: "GET",
      url: URL_OF_SEARCH,
      body: undefined,
    });
    expect(response.status).toBe(405);
  });

  it("rejects a body that is not JSON with 400", async () => {
    const response = await handleSearchRequest(deps(), {
      method: "POST",
      url: URL_OF_SEARCH,
      body: "{not json",
    });
    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ error: "invalid-json" });
  });

  it("rejects a JSON body that is not an object", async () => {
    const response = await handleSearchRequest(deps(), { method: "POST", url: URL_OF_SEARCH, body: "[1,2]" });
    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ error: "invalid-json" });
  });

  it("rejects an unknown mode rather than guessing one", async () => {
    const response = await handleSearchRequest(deps(), {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ sessionId: "s", pattern: "a", mode: "fuzzy" }),
    });
    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ error: "invalid-mode" });
  });

  it("reports total and hits across several events", async () => {
    const response = await handleSearchRequest(deps([userEvent(1, "alpha"), userEvent(2, "alpha alpha")]), {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ sessionId: "s", pattern: "alpha" }),
    });
    expect(response.status).toBe(200);
    const parsed = response.body as { total: number; hits: unknown[]; scannedEvents: number };
    expect(parsed.total).toBe(3);
    expect(parsed.hits).toHaveLength(3);
    expect(parsed.scannedEvents).toBe(2);
  });

  it("truncates the hit list at maxHits while keeping the true total", async () => {
    const response = await handleSearchRequest(deps([userEvent(1, "hit hit hit hit")]), {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ sessionId: "s", pattern: "hit", maxHits: 2 }),
    });
    const parsed = response.body as { total: number; truncated: boolean; hits: unknown[] };
    expect(parsed.total).toBe(4);
    expect(parsed.hits).toHaveLength(2);
    expect(parsed.truncated).toBe(true);
  });

  it("clamps an oversized maxHits instead of refusing the request", async () => {
    const response = await handleSearchRequest(deps([userEvent(1, "hit")]), {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ sessionId: "s", pattern: "hit", maxHits: 999_999 }),
    });
    expect(response.status).toBe(200);
    expect((response.body as { hits: unknown[] }).hits).toHaveLength(1);
  });

  it("degrades to an empty result when the session cannot be read", async () => {
    // An unreadable session is a state the client renders, not a broken request.
    const failing: SearchRouteDeps = {
      readSessionEvents: async () => {
        throw new Error("no such session");
      },
    };
    const response = await handleSearchRequest(failing, {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ sessionId: "nope", pattern: "alpha" }),
    });
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ total: 0, hits: [], degraded: true });
  });

  it("answers 404 for a suffix it does not serve", async () => {
    const response = await handleSearchRequest(deps(), {
      method: "POST",
      url: `${ROUTE_PREFIX}/other`,
      body: body({ sessionId: "s", pattern: "a" }),
    });
    expect(response.status).toBe(404);
  });
});

describe("route registration", () => {
  it("registers one prefix route and returns the host's disposer", () => {
    const dispose = vi.fn();
    const register = registerSpy(dispose);
    const webServer: WebServerFace = { register };
    const returned = registerSearchRoutes(webServer, deps());

    expect(register).toHaveBeenCalledTimes(1);
    expect(register.mock.calls[0]?.[0]).toMatchObject({ kind: "prefix", path: ROUTE_PREFIX });
    expect(returned).toBe(dispose);
  });
});

describe("mounting", () => {
  /** A host context stub exposing only what `apply` reads. */
  function contextWith(services: Record<string, unknown>): {
    ctx: Parameters<typeof apply>[0];
    effects: number;
    warn: ReturnType<typeof vi.fn>;
  } {
    const warn = vi.fn();
    const state = { effects: 0 };
    const ctx = {
      get: (name: string) => services[name],
      effect: (execute: () => unknown) => {
        state.effects += 1;
        execute();
      },
      logger: { warn },
    } as unknown as Parameters<typeof apply>[0];
    return {
      ctx,
      get effects() {
        return state.effects;
      },
      warn,
    } as { ctx: Parameters<typeof apply>[0]; effects: number; warn: ReturnType<typeof vi.fn> };
  }

  it("does not register a route and does not throw without sessionQuery", () => {
    const register = registerSpy();
    const built = contextWith({ webServer: { register } });
    expect(() => apply(built.ctx)).not.toThrow();
    expect(register).not.toHaveBeenCalled();
    expect(built.warn).toHaveBeenCalled();
  });

  it("does not register a route when there is no web server", () => {
    const register = registerSpy();
    const sessionQuery: SessionQueryFace = { readSession: async () => ({ events: [] }) };
    const built = contextWith({ sessionQuery });
    expect(() => apply(built.ctx)).not.toThrow();
    expect(register).not.toHaveBeenCalled();
  });

  it("registers the route when both services are present", () => {
    const register = registerSpy();
    const sessionQuery: SessionQueryFace = { readSession: async () => ({ events: [userEvent(1, "alpha")] }) };
    const built = contextWith({ sessionQuery, webServer: { register } });
    apply(built.ctx);
    expect(register).toHaveBeenCalledTimes(1);
    expect(register.mock.calls[0]?.[0]).toMatchObject({ kind: "prefix", path: ROUTE_PREFIX });
  });
});

describe("the bounded web server wait", () => {
  it("mounts synchronously when the service is already there", () => {
    const mount = vi.fn();
    const webServer: WebServerFace = { register: () => () => undefined };
    const stop = whenWebServer(() => webServer, mount);
    expect(mount).toHaveBeenCalledTimes(1);
    stop();
  });

  it("treats a throwing read as not yet rather than giving up", () => {
    const mount = vi.fn();
    const stop = whenWebServer(() => {
      throw new Error("scope not composed");
    }, mount);
    expect(mount).not.toHaveBeenCalled();
    stop();
  });
});

describe("budget fields on the wire", () => {
  it("reports totalChars and a null stopReason when nothing was cut", async () => {
    const response = await handleSearchRequest(deps([userEvent(1, "alpha beta")]), {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ sessionId: "s", pattern: "alpha" }),
    });
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      total: 1,
      truncated: false,
      stopReason: null,
      totalChars: "alpha beta".length,
      degraded: false,
    });
  });

  it("reports max-hits when the caller's cap cut the list", async () => {
    const response = await handleSearchRequest(deps([userEvent(1, "hit hit hit")]), {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ sessionId: "s", pattern: "hit", maxHits: 2 }),
    });
    expect(response.body).toMatchObject({ stopReason: "max-hits", truncated: true, total: 3 });
  });

  it("carries the configured budget through to the scan", async () => {
    // A 1ms clock budget with a clock that has already moved on: the first unit
    // is scanned, the second is refused, and the reason says which budget did it.
    let calls = 0;
    const now = (): number => (calls++ < 2 ? 0 : 5000);
    const response = await handleSearchRequest(
      { ...deps([userEvent(1, "alpha"), userEvent(2, "alpha")]), budget: { ms: 1 }, now },
      { method: "POST", url: URL_OF_SEARCH, body: body({ sessionId: "s", pattern: "alpha" }) },
    );
    expect(response.body).toMatchObject({ stopReason: "time-budget", truncated: true, scannedEvents: 1 });
  });

  it("reports zero text volume for a degraded read", async () => {
    const failing: SearchRouteDeps = {
      readSessionEvents: async () => {
        throw new Error("no such session");
      },
    };
    const response = await handleSearchRequest(failing, {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ sessionId: "nope", pattern: "alpha" }),
    });
    expect(response.body).toMatchObject({ totalChars: 0, stopReason: null, degraded: true });
  });
});

describe("the per-unit ceiling on the wire", () => {
  it("reports unitTruncated when one message exceeds the ceiling", async () => {
    // The panel needs to know a message was only partly searched, otherwise a
    // short count on a huge message looks like the text simply is not there.
    const huge = `${"a".repeat(200)}needle`;
    const response = await handleSearchRequest(
      { ...deps([userEvent(1, huge)]), maxUnitChars: 100 },
      { method: "POST", url: URL_OF_SEARCH, body: body({ sessionId: "s", pattern: "needle" }) },
    );
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ total: 0, unitTruncated: true });
  });

  it("leaves the flag false when every message fits", async () => {
    const response = await handleSearchRequest(deps([userEvent(1, "needle")]), {
      method: "POST",
      url: URL_OF_SEARCH,
      body: body({ sessionId: "s", pattern: "needle" }),
    });
    expect(response.body).toMatchObject({ total: 1, unitTruncated: false });
  });
});

describe("the loader-row config", () => {
  /** Validate a raw config the way the Loader does. */
  function validate(value: unknown): Record<string, unknown> {
    return Config["~standard"].validate(value).value as Record<string, unknown>;
  }

  it("passes usable budget overrides through", () => {
    expect(validate({ scanBudgetBytes: 1024, scanBudgetMs: 50 })).toEqual({
      scanBudgetBytes: 1024,
      scanBudgetMs: 50,
    });
  });

  it("passes a usable per-unit ceiling through and drops an unusable one", () => {
    expect(validate({ maxUnitBytes: 4096 })).toEqual({ maxUnitBytes: 4096 });
    for (const bad of [-1, 0, "4096", null, Number.NaN]) {
      expect(validate({ maxUnitBytes: bad })).toEqual({});
    }
  });

  it("drops unusable overrides instead of throwing", () => {
    // A hand-edited cordis.patch.yml must degrade to the defaults, never to a
    // boot failure: the row is loaded before anyone can read a log about it.
    for (const bad of [-1, 0, "1024", null, Number.NaN, Number.POSITIVE_INFINITY]) {
      const value = validate({ scanBudgetBytes: bad, scanBudgetMs: bad });
      expect(value["scanBudgetBytes"]).toBeUndefined();
      expect(value["scanBudgetMs"]).toBeUndefined();
    }
  });

  it("keeps one bad field from discarding a good one", () => {
    expect(validate({ scanBudgetBytes: 2048, scanBudgetMs: "soon" })).toEqual({ scanBudgetBytes: 2048 });
  });

  it("treats a non-object config as empty", () => {
    for (const bad of [null, 42, "text", undefined]) {
      expect(validate(bad)).toEqual({});
    }
  });
});
