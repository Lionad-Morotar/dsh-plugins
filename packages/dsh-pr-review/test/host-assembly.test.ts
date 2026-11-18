/**
 * The host-half assembly: what the Loader mounts, how it finds the web server,
 * and how the credential read composes with the Gitee client end to end.
 *
 * The fake context restates the host's awkward rule rather than smoothing it
 * over: `webServer` arrives after this row activates, so a one-shot read misses
 * it and the routes would never register. The end-to-end cases drive the
 * registered handler with a stubbed global fetch, so "no token, no upstream
 * request" and "the token never reaches the response" are asserted on the
 * whole chain, not on one layer's promise.
 */
import { afterEach, describe, expect, it, vi } from "vitest";

import plugin, { apply, inject, name } from "../src/index.ts";
import { CREDENTIAL_KEY, ROUTE_PREFIX } from "../src/shared.ts";
import commentsFixture from "./fixtures/gitee-comments.raw.json" with { type: "json" };
import pullsFixture from "./fixtures/gitee-pulls.raw.json" with { type: "json" };

/** One recorded route registration. */
interface Registration {
  readonly kind: string;
  readonly path: string;
  readonly handler: (req: unknown, res: unknown) => Promise<void>;
}

interface ContextOptions {
  readonly webServer?: unknown;
  /** How many `get("webServer")` calls return undefined before the server appears. */
  readonly webServerAfter?: number;
  readonly credentials?: unknown;
  readonly withEffect?: boolean;
  readonly subprocess?: unknown;
  readonly sessions?: unknown;
  readonly sessionPersistence?: unknown;
}

function createContext(options: ContextOptions = {}) {
  const registrations: Registration[] = [];
  const effects: (() => void)[] = [];
  let webServerReads = 0;
  let unregistered = false;

  const webServer =
    options.webServer === undefined
      ? undefined
      : {
          register(route: Registration) {
            registrations.push(route);
            return () => {
              unregistered = true;
            };
          },
        };

  const services: Record<string, unknown> = {
    webServer,
    credentials: options.credentials,
    subprocess: options.subprocess,
    sessions: options.sessions,
    sessionPersistence: options.sessionPersistence,
  };

  const ctx = {
    get(serviceName: string): unknown {
      if (serviceName === "webServer") {
        webServerReads += 1;
        if (options.webServerAfter !== undefined && webServerReads <= options.webServerAfter) return undefined;
      }
      return services[serviceName];
    },
    effect(setup: () => (() => void) | void): void {
      const disposer = setup();
      if (typeof disposer === "function") effects.push(disposer);
    },
  };

  if (options.withEffect === false) delete (ctx as { effect?: unknown }).effect;

  return { ctx, registrations, effects, isUnregistered: () => unregistered };
}

/** A credentials service over one stored record. */
function credentialsService(record: unknown) {
  return {
    async readRecord(key: string) {
      expect(key).toBe(CREDENTIAL_KEY);
      return record;
    },
    async describeRecord(key: string) {
      expect(key).toBe(CREDENTIAL_KEY);
      return { configured: record !== undefined, writable: true };
    },
  };
}

/** Drive one registered handler and parse its JSON body. */
async function callHandler(handler: Registration["handler"], url: string): Promise<unknown> {
  let text = "";
  const res = {
    writeHead() {},
    end(value: string) {
      text = value;
    },
  };
  await handler({ method: "GET", url }, res);
  return JSON.parse(text) as unknown;
}

/** The one handler the assembly should have registered, or a loud failure. */
function handlerOf(registrations: Registration[]): Registration["handler"] {
  const handler = registrations[0]?.handler;
  if (handler === undefined) throw new Error("no route was registered");
  return handler;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("the plugin object", () => {
  it("exports the shape the Loader mounts", () => {
    expect(name).toBe("dsh-pr-review");
    expect(plugin.name).toBe("dsh-pr-review");
    expect(typeof plugin.apply).toBe("function");
    expect(plugin.inject).toBe(inject);
  });

  it("declares the host guarantees and deliberately not the web server", () => {
    // `webServer` arrives after this row activates; declaring it would keep the
    // whole plugin pending on a host that never provides one, taking the tab
    // down with it. The credential and workspace reads are host guarantees
    // worth waiting for, the same bargain the PR explorer makes.
    expect(inject).toEqual(["credentials", "subprocess", "sessions", "sessionPersistence"]);
    expect(inject).not.toContain("webServer");
  });
});

describe("web server discovery", () => {
  it("registers the prefix once when the server is already there", () => {
    const { ctx, registrations } = createContext({ webServer: {}, credentials: credentialsService(undefined) });

    apply(ctx as never);

    expect(registrations).toHaveLength(1);
    expect(registrations[0]?.kind).toBe("prefix");
    expect(registrations[0]?.path).toBe(ROUTE_PREFIX);
  });

  it("waits for a server that arrives after apply returns", async () => {
    const { ctx, registrations } = createContext({
      webServer: {},
      webServerAfter: 2,
      credentials: credentialsService(undefined),
    });

    apply(ctx as never);
    expect(registrations).toHaveLength(0);

    // The poll interval is 250ms; three ticks see the third read land.
    await new Promise(resolve => setTimeout(resolve, 900));

    expect(registrations).toHaveLength(1);
  });

  it("registers nothing and does not throw when no server ever appears", async () => {
    const { ctx, registrations } = createContext({ credentials: credentialsService(undefined) });

    expect(() => apply(ctx as never)).not.toThrow();
    await new Promise(resolve => setTimeout(resolve, 400));

    expect(registrations).toHaveLength(0);
  });

  it("unregisters the prefix when the host disposes the plugin", () => {
    const { ctx, effects, isUnregistered } = createContext({ webServer: {}, credentials: credentialsService(undefined) });

    apply(ctx as never);
    expect(effects).toHaveLength(1);

    effects[0]?.();

    expect(isUnregistered()).toBe(true);
  });

  it("survives a host with no effect service", () => {
    const { ctx, registrations } = createContext({
      webServer: {},
      credentials: credentialsService(undefined),
      withEffect: false,
    });

    expect(() => apply(ctx as never)).not.toThrow();
    expect(registrations).toHaveLength(1);
  });
});

describe("the credential chain, end to end", () => {
  it("describes the stored credential without its value", async () => {
    const { ctx, registrations } = createContext({
      webServer: {},
      credentials: credentialsService({ kind: "api-key", key: "pat-secret" }),
    });
    apply(ctx as never);

    const body = await callHandler(handlerOf(registrations), `${ROUTE_PREFIX}/credential`);

    expect(body).toEqual({ configured: true, writable: true });
    expect(JSON.stringify(body)).not.toContain("pat-secret");
  });

  it("answers no-credential without making any upstream request", async () => {
    const fetchSpy = vi.fn(() => {
      throw new Error("no upstream request may happen without a token");
    });
    vi.stubGlobal("fetch", fetchSpy);
    const { ctx, registrations } = createContext({ webServer: {}, credentials: credentialsService(undefined) });
    apply(ctx as never);

    const body = await callHandler(handlerOf(registrations), `${ROUTE_PREFIX}/pulls?owner=acme&repo=widget`);

    expect(body).toEqual({ ok: false, error: "no-credential" });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("reads the list with the stored token, and the token never reaches the body", async () => {
    const urls: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn((input: RequestInfo | URL) => {
        urls.push(String(input));
        return Promise.resolve(
          new Response(JSON.stringify(pullsFixture), { status: 200, headers: { "content-type": "application/json" } }),
        );
      }),
    );
    const { ctx, registrations } = createContext({
      webServer: {},
      credentials: credentialsService({ kind: "api-key", key: "pat-secret" }),
    });
    apply(ctx as never);

    const body = await callHandler(handlerOf(registrations), `${ROUTE_PREFIX}/pulls?owner=acme&repo=widget`);

    expect(body).toMatchObject({ ok: true });
    expect((body as { pulls: unknown[] }).pulls).toHaveLength(3);
    expect(urls).toHaveLength(1);
    expect(urls[0]).toContain("access_token=pat-secret");
    expect(JSON.stringify(body)).not.toContain("pat-secret");
  });

  it("still answers when the host provides no credential service at all", async () => {
    const { ctx, registrations } = createContext({ webServer: {} });
    apply(ctx as never);

    const status = await callHandler(handlerOf(registrations), `${ROUTE_PREFIX}/credential`);
    const list = await callHandler(handlerOf(registrations), `${ROUTE_PREFIX}/pulls?owner=acme&repo=widget`);

    expect(status).toEqual({ configured: false, writable: false });
    expect(list).toEqual({ ok: false, error: "no-credential" });
  });
});
describe("the comments chain, end to end", () => {
  it("answers no-credential without making any upstream request", async () => {
    const fetchSpy = vi.fn(() => {
      throw new Error("no upstream request may happen without a token");
    });
    vi.stubGlobal("fetch", fetchSpy);
    const { ctx, registrations } = createContext({ webServer: {}, credentials: credentialsService(undefined) });
    apply(ctx as never);

    const body = await callHandler(handlerOf(registrations), `${ROUTE_PREFIX}/comments?owner=acme&repo=widget&number=51`);

    expect(body).toEqual({ ok: false, error: "no-credential" });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("reads the comments with the stored token, and the token never reaches the body", async () => {
    const urls: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn((input: RequestInfo | URL) => {
        urls.push(String(input));
        return Promise.resolve(
          new Response(JSON.stringify(commentsFixture), { status: 200, headers: { "content-type": "application/json" } }),
        );
      }),
    );
    const { ctx, registrations } = createContext({
      webServer: {},
      credentials: credentialsService({ kind: "api-key", key: "pat-secret" }),
    });
    apply(ctx as never);

    const body = await callHandler(handlerOf(registrations), `${ROUTE_PREFIX}/comments?owner=acme&repo=widget&number=51`);

    expect(body).toMatchObject({ ok: true });
    expect((body as { comments: unknown[] }).comments).toHaveLength(7);
    expect(urls).toHaveLength(1);
    expect(urls[0]).toContain("/repos/acme/widget/pulls/51/comments?");
    expect(urls[0]).toContain("access_token=pat-secret");
    expect(JSON.stringify(body)).not.toContain("pat-secret");
  });
});

describe("the workspace default chain, end to end", () => {
  /** A subprocess double answering the two whitelisted git remote reads. */
  function gitSubprocess(remoteUrl: string) {
    const argvs: string[][] = [];
    return {
      argvs,
      service: {
        spawn(spec: { argv: readonly string[] }) {
          argvs.push([...spec.argv]);
          const isList = spec.argv.length === 2;
          const text = isList ? "origin\n" : `${remoteUrl}\n`;
          return {
            done: Promise.resolve({ exitCode: 0 }),
            collected: { stdout: { readFrom: () => ({ text, lossy: false }) } },
          };
        },
      },
    };
  }

  it("prefills from the session workspace's gitee remote without any upstream request", async () => {
    const fetchSpy = vi.fn(() => {
      throw new Error("the workspace default must not spend a Gitee request");
    });
    vi.stubGlobal("fetch", fetchSpy);
    const git = gitSubprocess("git@gitee.com:acme/widget.git");
    const { ctx, registrations } = createContext({
      webServer: {},
      credentials: credentialsService(undefined),
      subprocess: git.service,
      sessions: { get: (id: string) => (id === "s1" ? { header: { cwd: process.cwd() } } : undefined) },
    });
    apply(ctx as never);

    const body = await callHandler(handlerOf(registrations), `${ROUTE_PREFIX}/repo-default?sessionId=s1`);

    expect(body).toEqual({ ok: true, owner: "acme", repo: "widget" });
    expect(git.argvs).toEqual([["git", "remote"], ["git", "remote", "get-url", "origin"]]);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("answers no-session for an unknown session, and no-remote without a gitee address", async () => {
    const git = gitSubprocess("git@github.com:acme/widget.git");
    const { ctx, registrations } = createContext({
      webServer: {},
      credentials: credentialsService(undefined),
      subprocess: git.service,
      sessions: { get: (id: string) => (id === "s1" ? { header: { cwd: process.cwd() } } : undefined) },
    });
    apply(ctx as never);

    const ghost = await callHandler(handlerOf(registrations), `${ROUTE_PREFIX}/repo-default?sessionId=ghost`);
    const github = await callHandler(handlerOf(registrations), `${ROUTE_PREFIX}/repo-default?sessionId=s1`);

    expect(ghost).toEqual({ ok: false, error: "no-session" });
    expect(github).toEqual({ ok: false, error: "no-remote" });
  });

  it("still answers when the host provides no workspace services at all", async () => {
    const { ctx, registrations } = createContext({ webServer: {}, credentials: credentialsService(undefined) });
    apply(ctx as never);

    const body = await callHandler(handlerOf(registrations), `${ROUTE_PREFIX}/repo-default?sessionId=s1`);

    expect(body).toEqual({ ok: false, error: "no-session" });
  });
});
