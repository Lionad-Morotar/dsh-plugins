/**
 * How `apply` reaches the projection registry.
 *
 * This is the seam that made the compaction count disappear. The unit used to be
 * registered from inside a nested `ctx.inject` fiber, and a fiber that never runs
 * its body fails without a sound: the count is simply never folded, the persisted
 * projection checkpoint writes one row per *registered* key and therefore drops
 * this one, and the reading beside the context meter vanishes for every session
 * while the plugin still reports itself as loaded.
 *
 * So the cases below are about the access shape rather than about folding, which
 * `compaction.test.ts` already owns: the units register through `ctx.get`, a
 * registry that arrives late is still picked up, a registry that never arrives
 * leaves the plugin quiet, and unloading the plugin gives both keys back.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SERVICE_POLL_MS, SERVICE_WAIT_MS } from "../src/host/service-probe.ts";
import { COMPACTION_PROJECTION_KEY } from "../src/compaction.ts";
import { SKILL_USAGE_PROJECTION_KEY } from "../src/skill-usage.ts";

/** One definition as the stub registry recorded it. */
interface RecordedDefinition {
  readonly key: string;
}

/** A projection registry that records registrations and their releases. */
function stubRegistry(): {
  registry: { register: (definition: RecordedDefinition) => () => void };
  keys: string[];
  released: string[];
} {
  const keys: string[] = [];
  const released: string[] = [];
  return {
    registry: {
      register: (definition: RecordedDefinition) => {
        keys.push(definition.key);
        return () => released.push(definition.key);
      },
    },
    keys,
    released,
  };
}

/**
 * A host ctx whose effects run immediately, as cordis does during setup, and whose
 * `get` answers from a live table so a case can add a service later.
 */
function hostCtx(services: Record<string, unknown>): {
  ctx: {
    effect: (callback: () => unknown) => unknown;
    get: (name: string) => unknown;
    inject?: (deps: readonly string[], callback: (scope: unknown) => void) => () => void;
  };
  disposers: (() => void)[];
} {
  const disposers: (() => void)[] = [];
  return {
    ctx: {
      effect: (callback: () => unknown) => {
        const result = callback();
        if (typeof result === "function") disposers.push(result as () => void);
        return result;
      },
      get: (name: string) => services[name],
    },
    disposers,
  };
}

describe("apply: projection registration", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("registers both units through get when the registry is already mounted", async () => {
    const { apply } = await import("../src/index.ts");
    const { registry, keys } = stubRegistry();
    const { ctx, disposers } = hostCtx({ sessionProjections: registry });

    apply(ctx as never);

    expect(keys).toEqual([COMPACTION_PROJECTION_KEY, SKILL_USAGE_PROJECTION_KEY]);
    for (const dispose of disposers) dispose();
  });

  it("picks up a registry that appears after apply", async () => {
    const { apply } = await import("../src/index.ts");
    const { registry, keys } = stubRegistry();
    const services: Record<string, unknown> = {};
    const { ctx, disposers } = hostCtx(services);

    apply(ctx as never);
    expect(keys).toEqual([]);

    services.sessionProjections = registry;
    vi.advanceTimersByTime(SERVICE_POLL_MS * 2);

    expect(keys).toEqual([COMPACTION_PROJECTION_KEY, SKILL_USAGE_PROJECTION_KEY]);
    for (const dispose of disposers) dispose();
  });

  it("gives back both keys when the plugin unloads", async () => {
    const { apply } = await import("../src/index.ts");
    const { registry, released } = stubRegistry();
    const { ctx, disposers } = hostCtx({ sessionProjections: registry });

    apply(ctx as never);
    expect(released).toEqual([]);

    for (const dispose of disposers) dispose();

    expect(released).toEqual([COMPACTION_PROJECTION_KEY, SKILL_USAGE_PROJECTION_KEY]);
  });

  it("stays quiet on a host that never provides the registry", async () => {
    const { apply } = await import("../src/index.ts");
    const { keys } = stubRegistry();
    const { ctx } = hostCtx({});

    expect(() => apply(ctx as never)).not.toThrow();
    vi.advanceTimersByTime(SERVICE_WAIT_MS + SERVICE_POLL_MS);

    expect(keys).toEqual([]);
  });

  it("falls back to the nested inject fiber on a host without get", async () => {
    const { apply } = await import("../src/index.ts");
    const { registry, keys } = stubRegistry();
    const requested: string[][] = [];
    const ctx = {
      effect: (callback: () => unknown) => callback(),
      inject: (deps: readonly string[], callback: (scope: unknown) => void) => {
        requested.push([...deps]);
        if (deps.includes("sessionProjections")) callback({ sessionProjections: registry });
        return () => undefined;
      },
    };

    apply(ctx as never);

    expect(requested).toContainEqual(["sessionProjections"]);
    expect(keys).toEqual([COMPACTION_PROJECTION_KEY, SKILL_USAGE_PROJECTION_KEY]);
  });
});
