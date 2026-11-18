/**
 * The `/better/api/ime` route.
 *
 * The page cannot switch the system input source itself (browser sandbox), so
 * it asks the host, which owns the one process escape hatch. The request
 * carries a single word, and the byte budget exists only so an oversized or
 * streaming body cannot pin memory in the host process — not because the op
 * ever needs more than a few bytes.
 *
 * The ops are the two halves of a round: `begin` opens one (remember the
 * current source, land on latin) and `end` closes it (restore the saved
 * source). `end` answers 204 no matter whether the restore ran — the client
 * has nothing to do with a failed restore, and the host's own sweep retries
 * it until the round closes. Like the other `/better/api` routes, the handler
 * is exported apart from its registration so tests can drive it with stub
 * req/res pairs, and every failure is flattened to an `{ok:false}` JSON body:
 * an exception escaping into the web server would take down the whole route
 * table.
 */
import type { IncomingMessage, ServerResponse } from "node:http";

import type { InputMethodRound } from "./ime-switch.ts";

/** The exact route this module registers. */
export const IME_ROUTE = "/better/api/ime";

/** Most bytes of request body this route is willing to read. */
export const IME_BODY_LIMIT_BYTES = 1024;

/** Structural slice of the webServer service: the exact-route registration shape. */
export interface ImeRouteServer {
  register(route: {
    readonly kind: "exact";
    readonly path: string;
    readonly handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void>;
  }): () => void;
}

/** Everything the route needs: the round itself. */
export interface ImeRouteDeps {
  readonly round: InputMethodRound;
}

/** Write one JSON response with the headers every branch shares. */
function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  res.end(JSON.stringify(body));
}

/**
 * Read the request body up to `limit` bytes.
 *
 * The success branch is the status itself (204 admits no payload — node drops
 * whatever body is offered), so the envelope is nominal; the callers look at
 * `res.status`, and a failure carries its reason in a real body.
 *
 * @returns the body text, or undefined once the limit is passed, in which case
 *   the rest of the stream is drained and discarded.
 */
function readBody(req: IncomingMessage, limit: number): Promise<string | undefined> {
  return new Promise(resolve => {
    const chunks: Buffer[] = [];
    let total = 0;
    let settled = false;
    const finish = (value: string | undefined): void => {
      if (settled) return;
      settled = true;
      resolve(value);
    };
    req.on("data", (chunk: Buffer) => {
      total += chunk.length;
      if (total > limit) {
        finish(undefined);
        // Keep consuming so the socket carries the 413 instead of a reset.
        req.resume();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => finish(Buffer.concat(chunks).toString("utf8")));
    // A socket error mid-body is unreadable, not oversized; "" parses as bad
    // JSON and the client is gone anyway.
    req.on("error", () => finish(""));
  });
}

/**
 * Build the request handler.
 * @param deps - the input source round.
 * @returns a handler that always answers, never throws.
 */
export function createImeHandler(
  deps: ImeRouteDeps,
): (req: IncomingMessage, res: ServerResponse) => Promise<void> {
  return async (req, res) => {
    try {
      if (req.method !== "POST") {
        sendJson(res, 405, { ok: false });
        return;
      }
      const body = await readBody(req, IME_BODY_LIMIT_BYTES);
      if (body === undefined) {
        sendJson(res, 413, { ok: false });
        return;
      }
      let parsed: unknown;
      try {
        parsed = JSON.parse(body) as unknown;
      } catch {
        parsed = undefined;
      }
      const op = typeof parsed === "object" && parsed !== null ? (parsed as { op?: unknown }).op : undefined;
      if (op !== "begin" && op !== "end") {
        sendJson(res, 400, { ok: false });
        return;
      }
      if (op === "begin") {
        const began = await deps.round.begin();
        if (began) {
          sendJson(res, 204, { ok: true });
        } else {
          sendJson(res, 503, { ok: false, reason: "unavailable" });
        }
        return;
      }
      // The restore result is deliberately not surfaced: the client cannot
      // retry it, and the round keeps its saved source so the sweep will.
      await deps.round.end();
      sendJson(res, 204, { ok: true });
    } catch {
      sendJson(res, 500, { ok: false });
    }
  };
}

/**
 * Register the route on one web server.
 * @param server - host web server.
 * @param deps - the input source round.
 * @returns the disposer that unregisters the route.
 */
export function registerImeRoute(server: ImeRouteServer, deps: ImeRouteDeps): () => void {
  return server.register({ kind: "exact", path: IME_ROUTE, handler: createImeHandler(deps) });
}
