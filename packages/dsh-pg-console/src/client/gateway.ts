/**
 * The client's liveness probe for the host gateway.
 *
 * This is the first half of the contract the following slices fill in: the
 * client asks one route whether the gateway exists, and the answer decides
 * between a working panel and an explicit degraded state. "No gateway" is a
 * first-class outcome, not an error to hide: on a host where the plugin's host
 * half has not been installed the route honestly answers 404, and the panel
 * says so instead of rendering an empty console.
 *
 * The fetch implementation is an argument rather than a global so the state
 * machine is testable without a network and without jsdom's fetch shims.
 */
import { HEALTH_PATH, type GatewayReady, type GatewayUnavailable, type HealthResponse } from "../shared.ts";

/** What a probe call needs from its environment. */
export interface ProbeGatewayOptions {
  /** Fetch to call; defaults to the global one when present. */
  fetchImpl?: typeof fetch;
  /** Abort the probe after this long; defaults to 2.5s. */
  timeoutMs?: number;
}

/** The settled result of one probe. */
export type ProbeResult = GatewayReady | GatewayUnavailable;

/** Whether a parsed body is the health response this half expects. */
export function isHealthResponse(value: unknown): value is HealthResponse {
  if (typeof value !== "object" || value === null) return false;
  const body = value as { ok?: unknown; version?: unknown };
  return body.ok === true && typeof body.version === "string";
}

/**
 * Probe the gateway once.
 *
 * Three failure reasons are kept apart on purpose: `http` means the host half
 * is missing or refuses the route, `network` means the host process could not
 * be reached at all, and `shape` means both halves are present but disagree
 * about the contract. The reader is sent to a different place in each case.
 *
 * @param options - fetch implementation and timeout.
 * @returns the settled state, never throws.
 */
export async function probeGateway(options: ProbeGatewayOptions = {}): Promise<ProbeResult> {
  const fetchImpl = options.fetchImpl ?? (typeof fetch === "function" ? fetch : undefined);
  if (fetchImpl === undefined) {
    return { status: "unavailable", reason: "network", detail: "fetch is not available in this host" };
  }
  const timeoutMs = options.timeoutMs ?? 2500;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(HEALTH_PATH, {
      method: "GET",
      headers: { accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    });
    if (!response.ok) {
      return { status: "unavailable", reason: "http", detail: String(response.status) };
    }
    let body: unknown;
    try {
      body = await response.json();
    } catch {
      return { status: "unavailable", reason: "shape", detail: "response body is not JSON" };
    }
    if (!isHealthResponse(body)) {
      return { status: "unavailable", reason: "shape", detail: "response body is not a health envelope" };
    }
    return { status: "ready", version: body.version };
  } catch (error) {
    const detail =
      error instanceof Error
        ? error.name === "AbortError"
          ? `timeout after ${String(timeoutMs)}ms`
          : error.message
        : String(error);
    return { status: "unavailable", reason: "network", detail };
  } finally {
    clearTimeout(timer);
  }
}
