/**
 * A performance service that refuses everything.
 *
 * The A–E route suites need the dependency slot filled but never call it; this
 * stub keeps that fact explicit instead of leaving a cast in four files. Every
 * answer is a gateway refusal, so a suite that accidentally reaches a perf
 * route sees a loud, wrong answer rather than a silent success.
 */
import type { PerfService } from "../../src/host/perf.ts";

export function unusedPerfService(): PerfService {
  const refused = { ok: false as const, error: { kind: "gateway" as const, code: "driver-unavailable" as const, message: "not used" } };
  return {
    perfStats: async () => refused,
    explain: async () => refused,
    status: async () => refused,
    cancel: async () => ({ ok: true, accepted: false }),
    executionExists: () => false,
  };
}
