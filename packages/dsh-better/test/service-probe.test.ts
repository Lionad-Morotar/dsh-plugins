/**
 * The bounded wait every optional seam in this package now shares.
 *
 * The reason this helper exists is a silent failure, so the cases here are about
 * the silence rather than the happy path: a service that appears after `apply`, a
 * service that never appears at all, and a read that throws while the scope is
 * still being composed. In each case the registration either happens exactly once
 * or does not happen at all — never twice, and never after the wait expired.
 *
 * Timers are faked rather than injected so the tests exercise the same
 * `setInterval`/`Date.now` the host will.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  SERVICE_POLL_MS,
  SERVICE_WAIT_MS,
  whenService,
} from "../src/host/service-probe.ts";

describe("whenService", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("mounts in the same turn and starts no timer when the service is already there", () => {
    const service = { id: "present" };
    const mounted: unknown[] = [];

    const stop = whenService(() => service, value => mounted.push(value));

    expect(mounted).toEqual([service]);
    expect(vi.getTimerCount()).toBe(0);
    stop();
  });

  it("treats null as absent, because hosts answer either spelling", () => {
    const mounted: unknown[] = [];
    const read = vi.fn().mockReturnValue(null);

    whenService(read, value => mounted.push(value));

    expect(mounted).toEqual([]);
    expect(vi.getTimerCount()).toBe(1);
  });

  it("mounts once the service appears, and stops polling afterwards", () => {
    let service: { id: string } | undefined;
    const mounted: unknown[] = [];

    whenService(() => service, value => mounted.push(value));
    vi.advanceTimersByTime(SERVICE_POLL_MS * 3);
    expect(mounted).toEqual([]);

    service = { id: "late" };
    vi.advanceTimersByTime(SERVICE_POLL_MS);
    expect(mounted).toEqual([service]);

    vi.advanceTimersByTime(SERVICE_POLL_MS * 10);
    expect(mounted).toHaveLength(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("gives up on its own when the host never grows the service", () => {
    const mounted: unknown[] = [];

    whenService(() => undefined, value => mounted.push(value));
    vi.advanceTimersByTime(SERVICE_WAIT_MS - SERVICE_POLL_MS);
    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(SERVICE_POLL_MS * 2);
    expect(vi.getTimerCount()).toBe(0);
    expect(mounted).toEqual([]);
  });

  it("keeps waiting through a throwing read instead of losing the seam", () => {
    const service = { id: "eventually" };
    const mounted: unknown[] = [];
    let calls = 0;

    whenService(
      () => {
        calls += 1;
        if (calls < 3) throw new Error("scope not composed yet");
        return service;
      },
      value => mounted.push(value),
    );

    vi.advanceTimersByTime(SERVICE_POLL_MS * 2);
    expect(mounted).toEqual([service]);
  });

  it("stops waiting when the disposer runs before the service appears", () => {
    const mounted: unknown[] = [];
    let service: { id: string } | undefined;

    const stop = whenService(() => service, value => mounted.push(value));
    stop();
    service = { id: "too late" };
    vi.advanceTimersByTime(SERVICE_POLL_MS * 10);

    expect(mounted).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
  });
});
