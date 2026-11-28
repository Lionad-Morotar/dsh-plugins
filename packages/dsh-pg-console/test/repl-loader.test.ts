/**
 * The entry-half handle on the REPL chunk.
 *
 * Three behaviours matter and each fails silently without a test: the loader
 * hand-over must be required (a preview page has none), a successful fetch must
 * be cached (a tab switch must not refetch), and a failed fetch must NOT be
 * cached (a transient 404 has to be retryable).
 */
import { beforeEach, describe, expect, it, vi } from "vitest";

import { boot, hasLoader, loadReplChunk, resetReplLoader } from "../src/client/repl/loader.ts";
import { REPL_CHUNK } from "../src/shared.ts";

const Repl = (): null => null;

beforeEach(() => {
  resetReplLoader();
});

describe("loadReplChunk", () => {
  it("refuses to load before the loader hands its require over", async () => {
    expect(hasLoader()).toBe(false);
    await expect(loadReplChunk()).rejects.toThrow(/loader require was not handed over/u);
  });

  it("fetches the chunk by its package-local name and validates the export", async () => {
    const async = vi.fn(async () => ({ Repl }));
    boot(Object.assign(() => undefined, { async }));
    const module = await loadReplChunk();
    expect(module.Repl).toBe(Repl);
    expect(async).toHaveBeenCalledWith(`./${REPL_CHUNK}`);
  });

  it("caches a successful fetch", async () => {
    const async = vi.fn(async () => ({ Repl }));
    boot(Object.assign(() => undefined, { async }));
    await loadReplChunk();
    await loadReplChunk();
    expect(async).toHaveBeenCalledTimes(1);
  });

  it("does not cache a failed fetch, so a retry can succeed", async () => {
    let attempt = 0;
    const async = vi.fn(async () => {
      attempt += 1;
      if (attempt === 1) throw new Error("404");
      return { Repl };
    });
    boot(Object.assign(() => undefined, { async }));
    await expect(loadReplChunk()).rejects.toThrow("404");
    const module = await loadReplChunk();
    expect(module.Repl).toBe(Repl);
    expect(async).toHaveBeenCalledTimes(2);
  });

  it("rejects a chunk that is not the panel", async () => {
    boot(Object.assign(() => undefined, { async: async () => ({ somethingElse: 1 }) }));
    await expect(loadReplChunk()).rejects.toThrow(/does not export the REPL panel/u);
  });
});
