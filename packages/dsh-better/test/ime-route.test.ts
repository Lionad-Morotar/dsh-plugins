/**
 * The `/better/api/ime` handler against stub req/res pairs.
 *
 * The switch dependency is always a stub: the real one would change this
 * machine's input source. What matters is the status and the `{ok}` envelope,
 * not node's http module.
 */
import { EventEmitter } from "node:events";
import type { IncomingMessage, ServerResponse } from "node:http";
import { describe, expect, it, vi } from "vitest";

import {
  createImeHandler,
  IME_BODY_LIMIT_BYTES,
  IME_ROUTE,
  registerImeRoute,
  type ImeRouteDeps,
  type ImeRouteServer,
} from "../src/host/ime-route.ts";

/** What one stubbed response recorded. */
interface Recorded {
  readonly status: number;
  readonly headers: Record<string, string>;
  readonly body: unknown;
}

function stubResponse(): { res: ServerResponse; read: () => Recorded } {
  const state: { status: number; headers: Record<string, string>; text: string } = {
    status: 0,
    headers: {},
    text: "",
  };
  const res = {
    writeHead(status: number, headers?: Record<string, string>) {
      state.status = status;
      state.headers = headers ?? {};
      return res;
    },
    end(chunk?: string) {
      state.text = chunk ?? "";
      return res;
    },
  } as unknown as ServerResponse;
  return {
    res,
    read: () => ({
      status: state.status,
      headers: state.headers,
      body: state.text === "" ? undefined : (JSON.parse(state.text) as unknown),
    }),
  };
}

/** A request that streams one in-memory body through the data/end events. */
function stubRequest(body?: string, method = "POST"): IncomingMessage {
  const req = new EventEmitter() as IncomingMessage & EventEmitter;
  req.method = method;
  req.url = IME_ROUTE;
  (req as unknown as { resume: () => void }).resume = () => undefined;
  queueMicrotask(() => {
    if (body !== undefined) req.emit("data", Buffer.from(body, "utf8"));
    req.emit("end");
  });
  return req;
}

/** One JSON body of exactly `totalBytes` bytes whose op is a valid switch. */
function paddedBody(totalBytes: number): string {
  const head = '{"op":"switch","pad":"';
  const tail = '"}';
  return head + "x".repeat(totalBytes - head.length - tail.length) + tail;
}

function deps(switched: boolean): ImeRouteDeps {
  return { switch: { switch: async () => switched } };
}

async function drive(
  handler: ReturnType<typeof createImeHandler>,
  body?: string,
  method = "POST",
): Promise<Recorded> {
  const { res, read } = stubResponse();
  await handler(stubRequest(body, method), res);
  return read();
}

describe("createImeHandler", () => {
  it("rejects non-POST requests", async () => {
    const recorded = await drive(createImeHandler(deps(true)), undefined, "GET");
    expect(recorded.status).toBe(405);
    expect(recorded.body).toEqual({ ok: false });
  });

  it("answers 400 for a body that is not JSON", async () => {
    const recorded = await drive(createImeHandler(deps(true)), "not json");
    expect(recorded.status).toBe(400);
    expect(recorded.body).toEqual({ ok: false });
  });

  it("answers 400 for an op other than switch", async () => {
    for (const body of ['{"op":"focus"}', "null", "[]", '{"op":123}']) {
      const recorded = await drive(createImeHandler(deps(true)), body);
      expect(recorded.status).toBe(400);
      expect(recorded.body).toEqual({ ok: false });
    }
  });

  it("answers 413 once the body passes the byte budget", async () => {
    expect(IME_BODY_LIMIT_BYTES).toBe(1024);
    const within = await drive(createImeHandler(deps(true)), paddedBody(1024));
    expect(within.status).toBe(204);
    const over = await drive(createImeHandler(deps(true)), paddedBody(1025));
    expect(over.status).toBe(413);
    expect(over.body).toEqual({ ok: false });
  });

  it("answers 204 when the switch succeeded", async () => {
    const recorded = await drive(createImeHandler(deps(true)), '{"op":"switch"}');
    expect(recorded.status).toBe(204);
    expect(recorded.body).toEqual({ ok: true });
  });

  it("answers 503 unavailable when the switch failed", async () => {
    const recorded = await drive(createImeHandler(deps(false)), '{"op":"switch"}');
    expect(recorded.status).toBe(503);
    expect(recorded.body).toEqual({ ok: false, reason: "unavailable" });
  });
});

describe("registerImeRoute", () => {
  it("registers one exact route and hands back its disposer", () => {
    const dispose = vi.fn();
    const register = vi.fn(() => dispose);
    const server = { register } as unknown as ImeRouteServer;
    const registered = registerImeRoute(server, deps(true));
    expect(registered).toBe(dispose);
    expect(register).toHaveBeenCalledTimes(1);
    expect(register).toHaveBeenCalledWith(expect.objectContaining({ kind: "exact", path: IME_ROUTE }));
    registered();
    expect(dispose).toHaveBeenCalledTimes(1);
  });
});
