/**
 * A write service that never answers.
 *
 * The route suites for the read groups need a `write` dependency because the
 * deps object is one contract; the write endpoints themselves are exercised by
 * `routes-write.test.ts` and the fake-driver suites. Answering
 * `driver-unavailable` keeps a stray call loud instead of silently passing.
 */
import type { DomainErrorResponse } from "../../src/shared.ts";
import type { WriteCatalogQuery, WriteService } from "../../src/host/write.ts";

const unavailable: DomainErrorResponse = {
  ok: false,
  error: { kind: "gateway", code: "driver-unavailable", message: "the write service is not wired in this suite" },
};

export function unusedWriteService(): WriteService {
  return {
    write: async () => ({
      ok: false,
      body: { ...unavailable, repository: "unchanged" },
    }),
    catalog: async (_query: WriteCatalogQuery) => unavailable,
    cancel: async () => ({ ok: true, accepted: false }),
    executionExists: () => false,
    close: async () => undefined,
  };
}
