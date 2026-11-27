/**
 * The entry-half handle on the schema graph chunk.
 *
 * Same rules as the other lazy panels: fetched under the package-local name the
 * build emits, a module without the graph export is refused, and a failed fetch
 * is retryable rather than cached.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";

import { bootLoader, resetLoader } from "../src/client/lazy.ts";
import { loadSchemaChunk } from "../src/client/schema/loader.ts";
import { SCHEMA_CHUNK } from "../src/shared.ts";

const Graph = (): null => null;

beforeEach(() => {
  resetLoader();
});

describe("loadSchemaChunk", () => {
  it("fetches the chunk by its package-local name and validates the export", async () => {
    const async = vi.fn(async () => ({ Graph }));
    bootLoader(Object.assign(() => undefined, { async }));
    const module = await loadSchemaChunk();
    expect(module.Graph).toBe(Graph);
    expect(async).toHaveBeenCalledWith(`./${SCHEMA_CHUNK}`);
  });

  it("rejects a chunk that is not the graph", async () => {
    bootLoader(Object.assign(() => undefined, { async: async () => ({ somethingElse: 1 }) }));
    await expect(loadSchemaChunk()).rejects.toThrow(/does not export the schema graph/u);
  });
});
