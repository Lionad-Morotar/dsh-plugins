/**
 * The `/better/api/ime` handler against stub req/res pairs.
 *
 * The round dependency is always a stub: the real one would change this
 * machine's input source. What matters is the status and the `{ok}` envelope,
 * not node's http module.
 */
import { EventEmitter } from "node:events";
import type { IncomingMessage, ServerResponse } from "node:http";
import { describe, expect, it, vi } from "vitest";

import type { InputSourceRound } from "../src/host/ime-switch.ts";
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

/** One JSON body of exactly `totalBytes` bytes whose op is a valid begin. */
function paddedBody(totalBytes: number): string {
  const head = '{"op":"begin","pad":"';
  const tail = '"}';
  return head + "x".repeat(totalBytes - head.length - tail.length) + tail;
}

/** A round stub whose two verbs answer as given, with the calls kept for assertions. */
function stubRound(begin: boolean, end: boolean): InputSourceRound & {
  begin: ReturnType<typeof vi.fn>;
  end: ReturnType<typeof vi.fn>;
} {
  return {
    begin: vi.fn(async () => begin),
    end: vi.fn(async () => end),
    sweep: vi.fn(async () => undefined),
  };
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
    const recorded = await drive(createImeHandler({ round: stubRound(true, true) }), undefined, "GET");
    expect(recorded.status).toBe(405);
    expect(recorded.body).toEqual({ ok: false });
  });

  it("answers 400 for a body that is not JSON", async () => {
    const recorded = await drive(createImeHandler({ round: stubRound(true, true) }), "not json");
    expect(recorded.status).toBe(400);
    expect(recorded.body).toEqual({ ok: false });
  });

  it("answers 400 for an op other than begin or end", async () => {
    for (const body of ['{"op":"switch"}', '{"op":"focus"}', "null", "[]", '{"op":123}']) {
      const recorded = await drive(createImeHandler({ round: stubRound(true, true) }), body);
      expect(recorded.status).toBe(400);
      expect(recorded.body).toEqual({ ok: false });
    }
  });

  it("answers 413 once the body passes the byte budget", async () => {
    expect(IME_BODY_LIMIT_BYTES).toBe(1024);
    const within = await drive(createImeHandler({ round: stubRound(true, true) }), paddedBody(1024));
    expect(within.status).toBe(204);
    const over = await drive(createImeHandler({ round: stubRound(true, true) }), paddedBody(1025));
    expect(over.status).toBe(413);
    expect(over.body).toEqual({ ok: false });
  });

  it("answers 204 for a begin that opened a round", async () => {
    const round = stubRound(true, true);
    const recorded = await drive(createImeHandler({ round }), '{"op":"begin"}');
    expect(recorded.status).toBe(204);
    expect(recorded.body).toEqual({ ok: true });
    expect(round.begin).toHaveBeenCalledTimes(1);
    expect(round.end).not.toHaveBeenCalled();
  });

  it("answers 503 unavailable when the begin could not open a round", async () => {
    const recorded = await drive(createImeHandler({ round: stubRound(false, true) }), '{"op":"begin"}');
    expect(recorded.status).toBe(503);
    expect(recorded.body).toEqual({ ok: false, reason: "unavailable" });
  });

  it("answers 204 for end even when the restore failed", async () => {
    const round = stubRound(true, false);
    const recorded = await drive(createImeHandler({ round }), '{"op":"end"}');
    // The client has nothing to do with a failed restore; the host's sweep
    // owns the retry, so the status must not scare the page into one.
    expect(recorded.status).toBe(204);
    expect(recorded.body).toEqual({ ok: true });
    expect(round.end).toHaveBeenCalledTimes(1);
  });
});

describe("registerImeRoute", () => {
  it("registers one exact route and hands back its disposer", () => {
    const dispose = vi.fn();
    const register = vi.fn(() => dispose);
    const server = { register } as unknown as ImeRouteServer;
    const registered = registerImeRoute(server, { round: stubRound(true, true) });
    expect(registered).toBe(dispose);
    expect(register).toHaveBeenCalledTimes(1);
    expect(register).toHaveBeenCalledWith(expect.objectContaining({ kind: "exact", path: IME_ROUTE }));
    registered();
    expect(dispose).toHaveBeenCalledTimes(1);
  });
});
