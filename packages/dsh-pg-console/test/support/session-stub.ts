/**
 * A session service that refuses everything.
 *
 * The A–D route suites need the dependency slot filled but never call it; this
 * stub keeps that fact explicit instead of leaving a cast in three files. Every
 * answer is a gateway refusal, so a suite that accidentally reaches a session
 * route sees a loud, wrong answer rather than a silent success.
 */
import type { SessionService } from "../../src/host/session-service.ts";

export function unusedSessionService(): SessionService {
  const refused = { ok: false as const, error: { kind: "gateway" as const, code: "driver-unavailable" as const, message: "not used" } };
  return {
    openFor: async () => {
      throw new Error("the session service is not used in this suite");
    },
    open: async () => refused,
    get: async () => refused,
    close: async () => ({ ok: true }),
    readConfig: async () => refused,
    saveConfig: async () => refused,
    resolve: async () => ({}),
    apply: async () => ({ applied: {} }),
  };
}
