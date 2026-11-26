/**
 * The pre-step injection, driven through the seams the host hands `apply`.
 *
 * Every case here is one line of the admission rule: the note may only appear
 * for a Turn that is actually running, only once the worked clock (wall time
 * minus time spent waiting on a human) passes the budget, and only for a
 * reminder this Turn has not already read. The ledger assertion is why the
 * injected message carries `reminderIds`: without it the same tip would be
 * appended at every step of the Turn.
 *
 * The decision is asserted by reference for every no-op path, because a plugin
 * that rebuilds an unchanged decision changes request-series bookkeeping it does
 * not own.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { UnknownEvent } from "../src/event.ts";
import { apply, type Config, type HostContextLike, type PreStepDecisionLike, type PreStepEventLike, type PreStepListener } from "../src/index.ts";
import { createReminderProjectionDefinition } from "../src/projection.ts";
import { SOURCE_KIND, renderTimeReminder, summarizeTimeReminder } from "../src/render.ts";
import { createReminderState } from "../src/schema.ts";
import type { Reminder, ReminderState } from "../src/types.ts";

const SESSION = { id: "session-1" };
const NOW = 1_700_000_000_000;

type ProjectionDefinition = ReturnType<typeof createReminderProjectionDefinition>;

/** The host seams `apply` reaches, with the listener and its options captured. */
interface FakeHost {
  readonly ctx: HostContextLike;
  /** The listener `apply` registered; fails loudly when it registered none. */
  readonly listener: () => PreStepListener;
  readonly listenerOptions: () => unknown;
  readonly state: () => ReminderState;
  readonly setState: (next: ReminderState) => void;
  /** The registered fold, so a test can replay the notice it just injected. */
  readonly definition: () => ProjectionDefinition;
}

/** Build a host that answers `stateOf` from a mutable slot. */
function createFakeHost(initial: ReminderState): FakeHost {
  let state = initial;
  let listener: PreStepListener | undefined;
  let options: unknown;
  let definition: ProjectionDefinition | undefined;
  const ctx: HostContextLike = {
    sessionProjections: {
      register(candidate) {
        definition = candidate;
        return Promise.resolve({ stateOf: (session) => (session === SESSION ? state : createReminderState()) });
      },
    },
    tools: {
      register() {
        return () => {};
      },
    },
    effect(run) {
      run();
    },
    on(_event, registered, registeredOptions) {
      listener = registered;
      options = registeredOptions;
      return () => {};
    },
  };
  return {
    ctx,
    listener: () => {
      if (listener === undefined) throw new Error("no pre-step listener was registered");
      return listener;
    },
    listenerOptions: () => options,
    state: () => state,
    setState: (next) => {
      state = next;
    },
    definition: () => {
      if (definition === undefined) throw new Error("no projection was registered");
      return definition;
    },
  };
}

/** One armed reminder, with a budget in whole seconds. */
function reminder(id: string, budgetSeconds: number, tip: string): Reminder {
  return { id, timeMs: budgetSeconds * 1_000, tip, armedAt: NOW - 60_000 };
}

/** A fold state with the given fields replaced. */
function stateWith(overrides: Partial<ReminderState>): ReminderState {
  return { ...createReminderState(), ...overrides };
}

/** One accepted decision, carrying host bookkeeping the plugin must preserve. */
function acceptDecision(): PreStepDecisionLike {
  return {
    kind: "accept",
    messages: [{ role: "user", content: [{ type: "text", text: "do the thing" }], id: "message-before" }],
    startsRequestSeries: true,
  } as PreStepDecisionLike;
}

/** Drive the registered listener once, with `next` answering the given decision. */
async function drive(
  host: FakeHost,
  decision: PreStepDecisionLike,
  event: Partial<PreStepEventLike> = {},
): Promise<PreStepDecisionLike> {
  const next = vi.fn(async () => decision);
  const fullEvent: PreStepEventLike = { agent: { session: SESSION }, turn: 1, step: 1, ...event };
  return host.listener()(fullEvent, next);
}

/** The appended message, which is always last. */
function injectedOf(decision: PreStepDecisionLike): Record<string, unknown> {
  const messages = decision.messages ?? [];
  const last = messages[messages.length - 1];
  if (last === undefined) throw new Error("the decision carries no message");
  return last as unknown as Record<string, unknown>;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOW);
});

afterEach(() => {
  vi.useRealTimers();
});

describe("pre-step injection", () => {
  it("registers a prepended listener so other hooks run first", async () => {
    const host = createFakeHost(createReminderState());
    await apply(host.ctx);
    expect(host.listenerOptions()).toEqual({ prepend: true });
  });

  it("leaves the decision untouched while the budget is unspent", async () => {
    const host = createFakeHost(
      stateWith({ turnStart: NOW - 42_000, reminders: [reminder("call-a", 300, "wrap up")] }),
    );
    await apply(host.ctx);
    const decision = acceptDecision();
    expect(await drive(host, decision)).toBe(decision);
  });

  it("does nothing between turns", async () => {
    const host = createFakeHost(stateWith({ turnStart: null, reminders: [reminder("call-a", 1, "wrap up")] }));
    await apply(host.ctx);
    const decision = acceptDecision();
    expect(await drive(host, decision)).toBe(decision);
  });

  it("leaves a zero-message decision alone, even once the budget is spent", async () => {
    const host = createFakeHost(
      stateWith({ turnStart: NOW - 305_000, reminders: [reminder("call-a", 300, "wrap up")] }),
    );
    await apply(host.ctx);
    // The host closes a Turn without a model call when the proposed step holds no
    // message. Appending a note here would turn that free close into a request
    // that carries nothing but the reminder.
    const decision: PreStepDecisionLike = { kind: "enter", messages: [] };
    expect(await drive(host, decision)).toBe(decision);
  });

  it("appends one notice once the worked clock passes the budget", async () => {
    const host = createFakeHost(
      stateWith({ turnStart: NOW - 305_000, reminders: [reminder("call-a", 300, "stop polishing the CSS")] }),
    );
    await apply(host.ctx);
    const decision = acceptDecision();

    const result = await drive(host, decision);

    expect(result).not.toBe(decision);
    expect(result.startsRequestSeries).toBe(true);
    expect(result.messages).toHaveLength(2);
    expect(result.messages?.[0]).toBe(decision.messages?.[0]);

    const injected = injectedOf(result);
    expect(injected["role"]).toBe("user");
    expect(String(injected["id"])).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/u);
    expect(injected["content"]).toEqual([
      {
        type: "text",
        text: renderTimeReminder({ elapsedMs: 305_000, timeMs: 300_000, tips: ["stop polishing the CSS"] }),
      },
    ]);
    expect(injected["source"]).toEqual({
      kind: SOURCE_KIND,
      form: "notice",
      summary: summarizeTimeReminder(["stop polishing the CSS"]),
      reminderIds: ["call-a"],
    });
    const text = (injected["content"] as readonly { text: string }[])[0]?.text ?? "";
    expect(text).toContain("has run 5m 5s against the 5m 0s you committed to");
  });

  it("measures against the open turn's start, not the arming instant", async () => {
    const host = createFakeHost(
      stateWith({
        turnStart: NOW - 305_000,
        // Armed a second ago inside the very Turn that already overran: a reader
        // that anchored the budget on the arming instant would stay silent here.
        reminders: [{ ...reminder("call-a", 300, "wrap up"), armedAt: NOW - 1_000 }],
      }),
    );
    await apply(host.ctx);

    expect((await drive(host, acceptDecision())).messages).toHaveLength(2);
  });

  it("reports the tightest budget and every due tip, in arming order", async () => {
    const host = createFakeHost(
      stateWith({
        turnStart: NOW - 700_000,
        reminders: [reminder("call-a", 300, "wrap up"), reminder("call-b", 600, "hand off"), reminder("call-c", 1_800, "later")],
      }),
    );
    await apply(host.ctx);

    const injected = injectedOf(await drive(host, acceptDecision()));

    expect(injected["source"]).toEqual({
      kind: SOURCE_KIND,
      form: "notice",
      summary: summarizeTimeReminder(["wrap up", "hand off"]),
      reminderIds: ["call-a", "call-b"],
    });
    const text = (injected["content"] as readonly { text: string }[])[0]?.text ?? "";
    expect(text).toContain("has run 11m 40s against the 5m 0s you committed to");
    expect(text).toContain("Your note to yourself: wrap up\nhand off\n</system-reminder>");
  });

  it("skips a reminder the fold already recorded as fired", async () => {
    const host = createFakeHost(
      stateWith({
        turnStart: NOW - 700_000,
        reminders: [reminder("call-a", 300, "wrap up")],
        fired: ["call-a"],
      }),
    );
    await apply(host.ctx);
    const decision = acceptDecision();
    expect(await drive(host, decision)).toBe(decision);
  });

  it("does not inject the same reminder twice in one turn", async () => {
    const host = createFakeHost(
      stateWith({ turnStart: NOW - 305_000, reminders: [reminder("call-a", 300, "wrap up")] }),
    );
    await apply(host.ctx);

    const first = await drive(host, acceptDecision());
    const injected = injectedOf(first);
    const source = injected["source"] as { kind: string; reminderIds: readonly string[] };
    const notice: UnknownEvent = {
      seq: 1,
      time: NOW,
      type: "user/message",
      data: { source: { kind: source.kind, reminderIds: source.reminderIds } },
    };
    host.setState(host.definition().apply(host.state(), notice));
    vi.setSystemTime(NOW + 60_000);

    const second = acceptDecision();
    expect(await drive(host, second)).toBe(second);
  });

  it("repeats the notice every step when configured to retrigger", async () => {
    const host = createFakeHost(
      stateWith({
        turnStart: NOW - 305_000,
        reminders: [reminder("call-a", 300, "wrap up")],
        fired: ["call-a"],
      }),
    );
    await apply(host.ctx, { retrigger: "step" } satisfies Config);
    const decision = acceptDecision();
    const result = await drive(host, decision);
    expect(result).not.toBe(decision);
    expect(result.messages).toHaveLength(2);
  });

  it("subtracts question waits already settled in this turn", async () => {
    const host = createFakeHost(
      stateWith({
        turnStart: NOW - 305_000,
        waitMs: 300_000,
        reminders: [reminder("call-a", 300, "wrap up")],
      }),
    );
    await apply(host.ctx);
    const decision = acceptDecision();
    expect(await drive(host, decision)).toBe(decision);
  });

  it("subtracts a question that is still open", async () => {
    const host = createFakeHost(
      stateWith({
        turnStart: NOW - 305_000,
        openAsk: { callId: "ask-1", since: NOW - 300_000 },
        reminders: [reminder("call-a", 300, "wrap up")],
      }),
    );
    await apply(host.ctx);
    const decision = acceptDecision();
    expect(await drive(host, decision)).toBe(decision);
  });

  it("returns a rejected decision untouched", async () => {
    const host = createFakeHost(stateWith({ turnStart: NOW - 700_000, reminders: [reminder("call-a", 300, "wrap up")] }));
    await apply(host.ctx);
    const rejected: PreStepDecisionLike = { kind: "reject" };
    expect(await drive(host, rejected)).toBe(rejected);
  });

  it("returns untouched when the step was aborted", async () => {
    const host = createFakeHost(stateWith({ turnStart: NOW - 700_000, reminders: [reminder("call-a", 300, "wrap up")] }));
    await apply(host.ctx);
    const decision = acceptDecision();
    expect(await drive(host, decision, { signal: { aborted: true } })).toBe(decision);
  });

  it("refuses a retrigger value it cannot honor", async () => {
    const host = createFakeHost(createReminderState());
    await expect(apply(host.ctx, { retrigger: "hour" as unknown as Config["retrigger"] })).rejects.toThrow(/retrigger/u);
    expect(() => host.listener()).toThrow(/no pre-step listener/u);
  });
});
