/**
 * A history service that refuses everything.
 *
 * The A–E route suites need the dependency slot filled but never call it. Every
 * answer is a gateway refusal so a suite that accidentally reaches an F group
 * route sees a loud, wrong answer rather than a silent empty page.
 */
import type { HistoryService } from "../../src/host/history.ts";

export function unusedHistoryService(): HistoryService {
  const refused = { ok: false as const, error: { kind: "gateway" as const, code: "driver-unavailable" as const, message: "not used" } };
  return {
    record: async () => undefined,
    read: async () => refused,
    delete: async () => refused,
    clear: async () => refused,
  };
}
