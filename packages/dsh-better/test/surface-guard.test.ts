/**
 * One surface failing must not take the others down.
 *
 * `apply` runs as a single fiber, so an exception escaping it marks the whole
 * plugin failed. That is not hypothetical: the host throws on a duplicate route
 * by contract, and a reload can leave the previous generation's route registered.
 * Observed on this machine, one leftover `/better/api/ime` route took the plugin
 * down whole — including the compaction count, whose absence is completely
 * silent.
 *
 * These cases pin the blast radius: the throwing surface is reported through the
 * host logger, everything else still installs, and `apply` itself never throws.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { COMPACTION_PROJECTION_KEY } from "../src/compaction.ts";
import { SKILL_USAGE_PROJECTION_KEY } from "../src/skill-usage.ts";

/** The path whose registration is made to collide in these cases. */
const COLLIDING_PATH = "/better/api/ime";

/** A web server that records routes, and refuses the colliding one unless asked not to. */
function stubWebServer(
  collides = true,
): { register: (route: { path: string }) => () => void; paths: string[] } {
  const paths: string[] = [];
  return {
    paths,
    register: (route: { path: string }) => {
      if (collides && route.path === COLLIDING_PATH) {
        throw new Error(`webserver: duplicate exact route ${JSON.stringify(COLLIDING_PATH)}`);
      }
      paths.push(route.path);
      return () => undefined;
    },
  };
}

/** A projection registry that records the keys it was given. */
function stubRegistry(): { register: (definition: { key: string }) => () => void; keys: string[] } {
  const keys: string[] = [];
  return {
    keys,
    register: (definition: { key: string }) => {
      keys.push(definition.key);
      return () => undefined;
    },
  };
}

describe("apply: surface isolation", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("keeps the other surfaces when one route collides", async () => {
    const { apply } = await import("../src/index.ts");
    const webServer = stubWebServer();
    const registry = stubRegistry();
    const warnings: string[] = [];
    const ctx = {
      effect: (callback: () => unknown) => callback(),
      get: (name: string) =>
        name === "webServer" ? webServer : name === "sessionProjections" ? registry : undefined,
      logger: { warn: (message: unknown) => warnings.push(String(message)) },
    };

    expect(() => apply(ctx as never)).not.toThrow();

    // The projection is the surface whose absence has no other symptom.
    expect(registry.keys).toEqual([COMPACTION_PROJECTION_KEY, SKILL_USAGE_PROJECTION_KEY]);
    // Both siblings still install.
    expect(webServer.paths).toContain("/better/api/skill-profile");
    expect(webServer.paths).toContain("/better/api/image-path");
    expect(webServer.paths).not.toContain(COLLIDING_PATH);

    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toContain("ime round route");
    expect(warnings[0]).toContain("duplicate exact route");
  });

  it("keeps the routes when the projection registry throws", async () => {
    const { apply } = await import("../src/index.ts");
    const webServer = stubWebServer(false);
    const warnings: string[] = [];
    const ctx = {
      effect: (callback: () => unknown) => callback(),
      get: (name: string) =>
        name === "webServer"
          ? webServer
          : name === "sessionProjections"
            ? {
                register: () => {
                  throw new Error("session projection key is already registered");
                },
              }
            : undefined,
      logger: { warn: (message: unknown) => warnings.push(String(message)) },
    };

    expect(() => apply(ctx as never)).not.toThrow();

    expect(webServer.paths).toContain("/better/api/skill-profile");
    expect(webServer.paths).toContain("/better/api/image-path");
    expect(warnings).toHaveLength(2);
  });
});
