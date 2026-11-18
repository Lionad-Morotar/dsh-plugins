/**
 * The continue offer's decision, pinned where a wrong answer is invisible.
 *
 * The button's whole value is that it appears exactly when the turn was cut
 * short and the user is looking at it. Every failure mode here is silent: an
 * offer on a finished turn is noise, an offer on a background turn sends a
 * message the user cannot see the result of, and a missing offer after a stop
 * leaves the user retyping "continue" by hand. So the table below is the
 * contract, and the constants are asserted rather than trusted, because the
 * registration slice wires them into a slot without re-checking them.
 *
 * A quota failure is a stop the user can wait out, so it belongs here even
 * though the host's own row will not call it 已停止. The machine code lives on
 * the end event; the human-readable message is not a stable discriminator.
 */
import { describe, expect, it } from "vitest";

import {
  CONTINUE_ID,
  CONTINUE_MESSAGE,
  CONTINUE_ORDER,
  CONTINUE_QUOTA_CODES,
  CONTINUE_SLOT,
  quotaRetrySeconds,
  shouldOfferContinue,
  suggestedRetrySeconds,
  suggestedRetrySecondsFromFailure,
  type ContinueOfferInput,
} from "../src/client/continue-turn.ts";
import { DICTIONARIES } from "../src/client/dictionaries.ts";

/** A turn that was interrupted, is the last one, and has nothing in flight. */
const OFFER: ContinueOfferInput = {
  end: { reason: { kind: "interrupted" } },
  latest: true,
  pending: false,
};

/** A turn the user stopped: the other ending the host paints as 已停止. */
const ABORTED: ContinueOfferInput = {
  end: { reason: { kind: "aborted", reason: { kind: "user" } } },
  latest: true,
  pending: false,
};

/** A turn that reached its own conclusion. */
function ended(kind: string): ContinueOfferInput {
  return { ...OFFER, end: { reason: { kind } } };
}

/** A turn that failed with a machine code, or failed without naming one. */
function failed(code: string | undefined): ContinueOfferInput {
  return { ...OFFER, end: { reason: { kind: "error", error: { code } } } };
}

/** One row of the decision table: the input and the answer it must produce. */
function caseOf(name: string, input: ContinueOfferInput, expected: boolean) {
  return { name, input, expected };
}

describe("continue identity", () => {
  it("sends the bare word the model reads as a resume instruction", () => {
    expect(CONTINUE_MESSAGE).toBe("continue");
  });

  it("targets the turn tail slot, after the cost meter", () => {
    expect(CONTINUE_SLOT).toBe("conversation.chat.turnTail");
    // The cost meter registers at 10; a lower number here would put the button
    // on the wrong side of a row the user already reads left to right.
    expect(CONTINUE_ORDER).toBeGreaterThan(10);
    expect(CONTINUE_ORDER).toBe(20);
  });

  it("uses its own slot entry id, so it cannot displace the cost meter", () => {
    expect(CONTINUE_ID).toBe("better-continue");
    expect(CONTINUE_ID).not.toBe("cost-meter-turn");
  });

  it("names exactly the retryable quota codes the host can emit", () => {
    expect([...CONTINUE_QUOTA_CODES].sort()).toEqual(["ACCOUNT_QUOTA", "QUOTA", "RATE_LIMIT"]);
  });
});

describe("shouldOfferContinue", () => {
  it("offers on an interrupted last turn with nothing in flight", () => {
    expect(shouldOfferContinue(OFFER)).toBe(true);
  });

  it("offers on an aborted last turn, the ending a user stop produces", () => {
    expect(shouldOfferContinue(ABORTED)).toBe(true);
  });

  it.each(["user", "parent", "hook", "disposed", "legacy"])(
    "offers after a %s cancellation, because the host's stop label does not split causes",
    cause => {
      expect(shouldOfferContinue({ ...OFFER, end: { reason: { kind: "aborted", reason: { kind: cause } } } })).toBe(true);
    },
  );

  it.each(["RATE_LIMIT", "QUOTA", "ACCOUNT_QUOTA"])(
    "offers after a %s failure, because the quota can be waited out",
    code => {
      expect(shouldOfferContinue(failed(code))).toBe(true);
    },
  );

  it.each([
    caseOf("the turn has not ended yet", { ...OFFER, end: undefined }, false),
    caseOf("the end carries no reason", { ...OFFER, end: {} }, false),
    caseOf("the reason carries no kind", { ...OFFER, end: { reason: {} } }, false),
    caseOf("the turn finished on its own", ended("completed"), false),
    caseOf("the turn was blocked", ended("blocked"), false),
    caseOf("the turn failed with an auth error", failed("AUTH"), false),
    caseOf("the turn failed with a server error", failed("SERVER"), false),
    caseOf("the turn failed without a machine code", failed(undefined), false),
    caseOf("the turn hit the output-token ceiling", ended("max-tokens"), false),
    caseOf("the turn was closed by a fork", ended("forked"), false),
    caseOf("the reason kind is one this host never emits", ended("unknown"), false),
    caseOf("the turn is not the last one", { ...OFFER, latest: false }, false),
    caseOf("a submission is still in flight", { ...OFFER, pending: true }, false),
    caseOf("a stopped turn is no longer the last one", { ...ABORTED, latest: false }, false),
    caseOf("a stopped turn already has a submission queued", { ...ABORTED, pending: true }, false),
    caseOf("a quota turn is no longer the last one", { ...failed("RATE_LIMIT"), latest: false }, false),
    caseOf("a quota turn already has a submission queued", { ...failed("RATE_LIMIT"), pending: true }, false),
  ])("stays silent when $name", ({ input, expected }) => {
    expect(shouldOfferContinue(input)).toBe(expected);
  });

  it("matches the host's own stopped test, so the status row and the button agree", () => {
    // The host paints 已停止 for `reason.kind === "aborted" || "interrupted"`
    // and for nothing else (TurnProcessNodeView's `stopped`). A bare `error`
    // here carries no machine code, so the quota path stays out of this list.
    const kinds = ["interrupted", "aborted", "completed", "blocked", "error", "max-tokens", "forked", "unknown"];
    const offered = kinds.filter(kind => shouldOfferContinue({ ...OFFER, end: { reason: { kind } } }));
    expect(offered).toEqual(["interrupted", "aborted"]);
  });
});

describe("continue copy", () => {
  const KEYS = ["continue.label", "continue.sending"] as const;

  it("exists in every dictionary, so the button never prints a raw key", () => {
    for (const [locale, dictionary] of Object.entries(DICTIONARIES)) {
      for (const key of KEYS) {
        const text = dictionary[key];
        expect(text, `${locale} is missing ${key}`).toBeTypeOf("string");
        expect(text?.trim()).not.toBe("");
      }
    }
  });

  it("is translated rather than copied between locales", () => {
    for (const key of KEYS) {
      expect(DICTIONARIES.zh?.[key]).not.toBe(DICTIONARIES.en?.[key]);
    }
  });

  it("says what the two states are", () => {
    expect(DICTIONARIES.zh?.["continue.label"]).toBe("继续");
    expect(DICTIONARIES.en?.["continue.label"]).toBe("Continue");
    expect(DICTIONARIES.zh?.["continue.sending"]).toBe("继续中…");
    expect(DICTIONARIES.en?.["continue.sending"]).toBe("Continuing…");
  });
});

describe("quotaRetrySeconds", () => {
  /** An error end carrying the provider's own hint, or one carrying none. */
  function quotaEnd(providerRetryAfterMs: number | undefined): ContinueOfferInput["end"] {
    return { reason: { kind: "error", error: { code: "RATE_LIMIT", providerRetryAfterMs } } };
  }

  it("rounds the provider hint up to a whole minute", () => {
    expect(quotaRetrySeconds(quotaEnd(1))).toBe(60);
    expect(quotaRetrySeconds(quotaEnd(60_000))).toBe(60);
    expect(quotaRetrySeconds(quotaEnd(60_001))).toBe(120);
    expect(quotaRetrySeconds(quotaEnd(150_000))).toBe(180);
  });

  it("floors the suggestion at a minute, even for a stale or negative hint", () => {
    expect(quotaRetrySeconds(quotaEnd(0))).toBe(60);
    expect(quotaRetrySeconds(quotaEnd(-5_000))).toBe(60);
  });

  it("has no suggestion when the provider gives none", () => {
    expect(quotaRetrySeconds(quotaEnd(undefined))).toBeNull();
    expect(quotaRetrySeconds({ reason: { kind: "error", error: {} } })).toBeNull();
    expect(quotaRetrySeconds({ reason: { kind: "interrupted" } })).toBeNull();
    expect(quotaRetrySeconds(undefined)).toBeNull();
  });

  it("ignores a hint that is not a finite number", () => {
    expect(quotaRetrySeconds(quotaEnd(Number.NaN))).toBeNull();
    expect(quotaRetrySeconds(quotaEnd(Number.POSITIVE_INFINITY))).toBeNull();
  });
});

describe("suggestedRetrySeconds", () => {
  /** One failed model request inside a retry chain, as the host publishes it. */
  function attempt(
    code: string,
    extra: { readonly message?: string; readonly providerRetryAfterMs?: number } = {},
  ): { readonly failure: { readonly code: string; readonly message?: string; readonly providerRetryAfterMs?: number } } {
    return { failure: { code, ...extra } };
  }

  /** One turn's retry chains, each holding the attempts made under one retry id. */
  function chain(...attempts: readonly ReturnType<typeof attempt>[]): { readonly attempts: readonly ReturnType<typeof attempt>[] } {
    return { attempts };
  }

  /** The reset notice this provider writes into the failure message. */
  const RESET_MESSAGE =
    "[1308][已达到 5 小时的使用上限。您的限额将在 2026-11-17 15:26:45 重置。][202611171325513786921bbf0d40ca]";

  /** One instant in this machine's zone, which is how the notice is written. */
  const NOW = new Date(2026, 10, 17, 13, 25, 42).getTime();

  it("prefers the provider's own hint", () => {
    const chains = [chain(attempt("RATE_LIMIT", { providerRetryAfterMs: 600_000 }))];
    expect(suggestedRetrySeconds(chains, NOW)).toBe(600);
  });

  it("reads the reset instant out of the notice when no hint came with it", () => {
    const chains = [chain(attempt("RATE_LIMIT", { message: RESET_MESSAGE }))];
    // 13:25:42 to 15:26:45 is 2h1m3s, rounded up to the next whole minute.
    expect(suggestedRetrySeconds(chains, NOW)).toBe(7_320);
  });

  it("counts a notice without seconds from the top of that minute", () => {
    const chains = [chain(attempt("QUOTA", { message: "resets at 2026-11-17 14:00" }))];
    expect(suggestedRetrySeconds(chains, NOW)).toBe(2_100);
  });

  it("has nothing to suggest while the chain did not end on an allowance failure", () => {
    expect(suggestedRetrySeconds([chain(attempt("SERVER", { message: RESET_MESSAGE }))], NOW)).toBeNull();
    expect(suggestedRetrySeconds([chain(attempt("RATE_LIMIT"), attempt("SERVER"))], NOW)).toBeNull();
  });

  it("ignores an instant that has already passed, and one beyond a week", () => {
    expect(suggestedRetrySeconds([chain(attempt("RATE_LIMIT", { message: "2026-11-17 09:00:00" }))], NOW)).toBeNull();
    expect(suggestedRetrySeconds([chain(attempt("RATE_LIMIT", { message: "2026-11-30 09:00:00" }))], NOW)).toBeNull();
  });

  it("rejects an impossible calendar stamp instead of letting Date roll it over", () => {
    expect(suggestedRetrySeconds([chain(attempt("RATE_LIMIT", { message: "2026-13-45 09:00:00" }))], NOW)).toBeNull();
  });

  it("reads the freshest chain, because an earlier one has been superseded", () => {
    const chains = [
      chain(attempt("RATE_LIMIT", { providerRetryAfterMs: 3_600_000 })),
      chain(attempt("RATE_LIMIT", { providerRetryAfterMs: 300_000 })),
    ];
    expect(suggestedRetrySeconds(chains, NOW)).toBe(300);
  });

  it("has nothing to suggest without a chain", () => {
    expect(suggestedRetrySeconds([], NOW)).toBeNull();
    expect(suggestedRetrySeconds([chain()], NOW)).toBeNull();
  });
});

describe("suggestedRetrySecondsFromFailure", () => {
  /** The Codex allowance notice, which names a wall-clock time and an offset. */
  const CODEX =
    '429: {"code":null,"message":"Codex: The usage limit has been reached (out of its allowance: not asked again before 04:17 UTC+8)",' +
    '"param":null,"type":"rate_limit_error"}';

  /** An instant written in this machine's zone, which is also UTC+8 here. */
  function at(hour: number, minute: number): number {
    return new Date(2026, 10, 18, hour, minute, 0).getTime();
  }

  it("rolls a bare clock time to its next occurrence", () => {
    // 10:57 -> next 04:17 is tomorrow morning: 17h20m.
    expect(suggestedRetrySecondsFromFailure({ code: "RATE_LIMIT", message: CODEX }, at(10, 57))).toBe(62_400);
  });

  it("keeps a clock time that has not passed yet on the same day", () => {
    // 03:00 -> 04:17 today is 1h17m.
    expect(suggestedRetrySecondsFromFailure({ code: "RATE_LIMIT", message: CODEX }, at(3, 0))).toBe(4_620);
  });

  it("reads the offset in the notice rather than assuming this machine's zone", () => {
    // 04:17 at UTC+8 is 20:17 the previous day at UTC+0.
    const notice = "not asked again before 04:17 UTC+8";
    const nowUtc = Date.UTC(2026, 10, 17, 20, 0, 0);
    expect(suggestedRetrySecondsFromFailure({ code: "RATE_LIMIT", message: notice }, nowUtc)).toBe(1_020);
  });

  it("still refuses to answer for a code that is not an allowance failure", () => {
    expect(suggestedRetrySecondsFromFailure({ code: "AUTH", message: CODEX }, at(10, 57))).toBeNull();
    expect(suggestedRetrySecondsFromFailure(undefined, at(10, 57))).toBeNull();
  });

  it("prefers the provider's millisecond hint over any prose", () => {
    expect(suggestedRetrySecondsFromFailure({ code: "QUOTA", message: CODEX, providerRetryAfterMs: 90_000 }, at(10, 57))).toBe(120);
  });
});
