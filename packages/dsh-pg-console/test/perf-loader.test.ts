/**
 * The entry-half handle on the performance chunk.
 *
 * The capture, cache and retry rules are shared with the REPL and editor
 * chunks; this file pins the two things specific to this chunk: it is fetched
 * under its own package-local name, and a module that does not export the panel
 * is refused instead of rendered as an empty tab.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";

import { bootLoader, resetLoader } from "../src/client/lazy.ts";
import { loadPerfChunk } from "../src/client/perf/loader.ts";
import { PERF_CHUNK } from "../src/shared.ts";

const Perf = (): null => null;

beforeEach(() => {
  resetLoader();
});

describe("loadPerfChunk", () => {
  it("fetches the chunk by its package-local name and validates the export", async () => {
    const async = vi.fn(async () => ({ Perf }));
    bootLoader(Object.assign(() => undefined, { async }));
    const module = await loadPerfChunk();
    expect(module.Perf).toBe(Perf);
    expect(async).toHaveBeenCalledWith(`./${PERF_CHUNK}`);
  });

  it("rejects a chunk that is not the panel", async () => {
    bootLoader(Object.assign(() => undefined, { async: async () => ({ somethingElse: 1 }) }));
    await expect(loadPerfChunk()).rejects.toThrow(/does not export the performance panel/u);
  });
});
