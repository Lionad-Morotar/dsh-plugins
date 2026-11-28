/**
 * The gateway probe's four outcomes.
 *
 * The probe is the one place the client learns whether the host half exists, so
 * each branch is pinned by the state it produces *and* by the request it made:
 * a probe that reports the right thing after asking the wrong URL is a bug that
 * only shows up against a live host.
 */
import { describe, expect, it } from "vitest";

import { isHealthResponse, probeGateway } from "../src/client/gateway.ts";
import { HEALTH_PATH } from "../src/shared.ts";

/** A Response carrying a JSON body, built with the platform's own class. */
function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

describe("probeGateway", () => {
  it("asks the health route and reports the version it was given", async () => {
    const seen: string[] = [];
    const fetchImpl = (async (input: RequestInfo | URL) => {
      seen.push(String(input));
      return jsonResponse({ ok: true, version: "0.1.0" });
    }) as typeof fetch;

    const result = await probeGateway({ fetchImpl });

    expect(seen).toEqual([HEALTH_PATH]);
    expect(result).toEqual({ status: "ready", version: "0.1.0" });
  });

  it("reports the status when the route answers non-2xx", async () => {
    const fetchImpl = (async () => jsonResponse({ error: "not found" }, 404)) as typeof fetch;
    expect(await probeGateway({ fetchImpl })).toEqual({ status: "unavailable", reason: "http", detail: "404" });
  });

  it("reports a network failure when fetch rejects", async () => {
    const fetchImpl = (async () => {
      throw new Error("connection refused");
    }) as typeof fetch;
    const result = await probeGateway({ fetchImpl });
    expect(result.status).toBe("unavailable");
    if (result.status !== "unavailable") throw new Error("unreachable");
    expect(result.reason).toBe("network");
    expect(result.detail).toContain("connection refused");
  });

  it("reports a shape failure when the body is not JSON", async () => {
    const fetchImpl = (async () => new Response("<html>", { status: 200 })) as typeof fetch;
    const result = await probeGateway({ fetchImpl });
    expect(result.status).toBe("unavailable");
    if (result.status !== "unavailable") throw new Error("unreachable");
    expect(result.reason).toBe("shape");
  });

  it("reports a shape failure when the JSON is not a health envelope", async () => {
    const fetchImpl = (async () => jsonResponse({ ok: false })) as typeof fetch;
    const result = await probeGateway({ fetchImpl });
    expect(result.status).toBe("unavailable");
    if (result.status !== "unavailable") throw new Error("unreachable");
    expect(result.reason).toBe("shape");
  });

  it("aborts a hung probe after the timeout and calls it a network failure", async () => {
    const fetchImpl = ((_input: RequestInfo | URL, init?: RequestInit) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => {
          const error = new Error("aborted");
          error.name = "AbortError";
          reject(error);
        });
      })) as typeof fetch;

    const result = await probeGateway({ fetchImpl, timeoutMs: 20 });
    expect(result.status).toBe("unavailable");
    if (result.status !== "unavailable") throw new Error("unreachable");
    expect(result.reason).toBe("network");
    expect(result.detail).toContain("timeout after 20ms");
  });
});

describe("isHealthResponse", () => {
  it("accepts only ok with a string version", () => {
    expect(isHealthResponse({ ok: true, version: "1" })).toBe(true);
    expect(isHealthResponse({ ok: true })).toBe(false);
    expect(isHealthResponse({ ok: false, version: "1" })).toBe(false);
    expect(isHealthResponse(null)).toBe(false);
    expect(isHealthResponse("ok")).toBe(false);
  });
});
