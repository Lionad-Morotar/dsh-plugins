/**
 * The fold's contract, pinned on the shapes the host actually commits.
 *
 * Two rules carry the whole package and are asserted structurally rather than
 * by value: an ignored event has to come back as the same object, because the
 * projection registry uses reference equality to decide whether a session
 * changed, and a reminder only exists once its set call succeeded, so the
 * reminder table can never promise a budget the tool refused.
 *
 * Tool arguments arrive as a JSON string in the durable log; the fold also
 * reads an already-parsed object because the event type admits it.
 */
import { describe, expect, it } from "vitest";
import { ASK_TOOL_NAME, CANCEL_TOOL_NAME, LIST_TOOL_NAME, SET_TOOL_NAME, isReminderEvent, type UnknownEvent } from "../src/event.ts";
import { createReminderProjectionDefinition } from "../src/projection.ts";
import { SOURCE_KIND } from "../src/render.ts";
import { createReminderState, reminderStateSchema } from "../src/schema.ts";
import type { ReminderState } from "../src/types.ts";

const definition = createReminderProjectionDefinition({ maxReminders: 4 });

/** Fold one event through the registered unit, exactly as the registry would. */
function apply(state: ReminderState, event: UnknownEvent): ReminderState {
  return definition.apply(state, event);
}

/** Fold a whole event list from the zero state. */
function fold(events: readonly UnknownEvent[]): ReminderState {
  return events.reduce(apply, createReminderState());
}

/** One `turn/start`. */
function turnStart(seq: number, time: number, turn = 1): UnknownEvent {
  return { seq, time, type: "turn/start", data: { turn } };
}

/** One `turn/end`. */
function turnEnd(seq: number, time: number, turn = 1): UnknownEvent {
  return { seq, time, type: "turn/end", data: { turn } };
}

/** One tool call, with the payload fields the host records. */
function toolCall(seq: number, time: number, name: string, callId: string, args: unknown = "{}"): UnknownEvent {
  return { seq, time, type: "tool/call", data: { turn: 1, step: 1, callId, name, arguments: args } };
}

/** One `set_time_reminder` call whose arguments are a JSON string. */
function setCall(seq: number, time: number, callId: string, budgetSeconds: number, tip: string): UnknownEvent {
  return toolCall(seq, time, SET_TOOL_NAME, callId, JSON.stringify({ time: budgetSeconds, tip }));
}

/** One `cancel_time_reminder` call naming its target. */
function cancelCall(seq: number, time: number, callId: string, targetId: string): UnknownEvent {
  return toolCall(seq, time, CANCEL_TOOL_NAME, callId, JSON.stringify({ id: targetId }));
}

/** One tool result, successful unless `isError` says otherwise. */
function toolResult(seq: number, time: number, callId: string, isError = false): UnknownEvent {
  const message = isError ? { source: { callId }, isError: true } : { source: { callId } };
  return { seq, time, type: "tool/result", data: { message } };
}

/** One injected user message: the only trace a notice leaves in the log. */
function injectedMessage(seq: number, time: number, reminderIds: readonly string[], kind = SOURCE_KIND): UnknownEvent {
  return { seq, time, type: "user/message", data: { source: { kind, reminderIds } } };
}

describe("timeReminder fold", () => {
  it("starts empty, with no turn and nothing armed", () => {
    expect(createReminderState()).toEqual({
      inheritedEventCount: 0,
      reminders: [],
      pending: [],
      turn: 0,
      turnStart: null,
      waitMs: 0,
      openAsk: null,
      fired: [],
    });
  });

  it("registers as timeReminder v1 and inits from the inherited count", () => {
    expect(definition.key).toBe("timeReminder");
    expect(definition.stateVersion).toBe(1);
    expect(definition.init(undefined, 7).inheritedEventCount).toBe(7);
  });

  it("opens a question wait and settles it when the answer lands", () => {
    const state = fold([
      turnStart(1, 1_000),
      toolCall(2, 2_000, ASK_TOOL_NAME, "ask-1", { question: "which one?" }),
      toolResult(3, 6_500, "ask-1"),
    ]);
    expect(state.openAsk).toBeNull();
    expect(state.waitMs).toBe(4_500);
  });

  it("keeps the first wait anchor when a second question opens", () => {
    const state = fold([
      turnStart(1, 1_000),
      toolCall(2, 2_000, ASK_TOOL_NAME, "ask-1", {}),
      toolCall(3, 3_000, ASK_TOOL_NAME, "ask-2", {}),
    ]);
    expect(state.openAsk).toEqual({ callId: "ask-1", since: 2_000 });
  });

  it("holds a set call in pending until its result lands", () => {
    const state = fold([turnStart(1, 1_000), setCall(2, 2_000, "call-set", 2.5, "stretch")]);
    expect(state.pending).toEqual([{ kind: "set", callId: "call-set", timeMs: 2_500, tip: "stretch" }]);
    expect(state.reminders).toEqual([]);
  });

  it("arms the reminder when the set call succeeds", () => {
    const state = fold([
      turnStart(1, 1_000),
      setCall(2, 2_000, "call-set", 2.5, "stretch"),
      toolResult(3, 9_000, "call-set"),
    ]);
    expect(state.pending).toEqual([]);
    expect(state.reminders).toEqual([{ id: "call-set", timeMs: 2_500, tip: "stretch", armedAt: 9_000 }]);
  });

  it("reads arguments that arrive already parsed", () => {
    const state = fold([
      turnStart(1, 1_000),
      toolCall(2, 2_000, SET_TOOL_NAME, "call-set", { time: 90, tip: "take a walk" }),
      toolResult(3, 3_000, "call-set"),
    ]);
    expect(state.reminders).toEqual([{ id: "call-set", timeMs: 90_000, tip: "take a walk", armedAt: 3_000 }]);
  });

  it("never queues a set call whose arguments are unusable", () => {
    for (const args of ["not json", JSON.stringify({ time: -1, tip: "x" }), JSON.stringify({ time: 5, tip: "" }), { time: "5", tip: "x" }, {}, 42]) {
      const before = fold([turnStart(1, 1_000)]);
      expect(apply(before, toolCall(2, 2_000, SET_TOOL_NAME, "call-set", args))).toBe(before);
    }
  });

  it("drops a failed set call without arming anything", () => {
    const state = fold([turnStart(1, 1_000), setCall(2, 2_000, "call-set", 2.5, "stretch"), toolResult(3, 9_000, "call-set", true)]);
    expect(state.pending).toEqual([]);
    expect(state.reminders).toEqual([]);
  });

  it("removes the targeted reminder when cancel succeeds", () => {
    const state = fold([
      turnStart(1, 1_000),
      setCall(2, 2_000, "call-a", 5, "stretch"),
      toolResult(3, 3_000, "call-a"),
      setCall(4, 4_000, "call-b", 6, "water"),
      toolResult(5, 5_000, "call-b"),
      cancelCall(6, 6_000, "call-cancel", "call-a"),
      toolResult(7, 7_000, "call-cancel"),
    ]);
    expect(state.pending).toEqual([]);
    expect(state.reminders.map((reminder) => reminder.id)).toEqual(["call-b"]);
  });

  it("keeps the reminder when cancel fails", () => {
    const state = fold([
      turnStart(1, 1_000),
      setCall(2, 2_000, "call-a", 5, "stretch"),
      toolResult(3, 3_000, "call-a"),
      cancelCall(4, 4_000, "call-cancel", "call-a"),
      toolResult(5, 5_000, "call-cancel", true),
    ]);
    expect(state.pending).toEqual([]);
    expect(state.reminders.map((reminder) => reminder.id)).toEqual(["call-a"]);
  });

  it("leaves the armed set alone when cancel names nothing", () => {
    const state = fold([
      turnStart(1, 1_000),
      setCall(2, 2_000, "call-a", 5, "stretch"),
      toolResult(3, 3_000, "call-a"),
      cancelCall(4, 4_000, "call-cancel", "call-missing"),
      toolResult(5, 5_000, "call-cancel"),
    ]);
    expect(state.reminders.map((reminder) => reminder.id)).toEqual(["call-a"]);
  });

  it("settles a question wait even when the result pairs with no pending call", () => {
    const withAsk = fold([turnStart(1, 1_000), toolCall(2, 2_000, ASK_TOOL_NAME, "ask-1", {}), setCall(3, 3_000, "call-set", 5, "stretch")]);
    const settled = apply(withAsk, toolResult(4, 8_000, "ask-1"));
    expect(settled.waitMs).toBe(6_000);
    expect(settled.pending).toBe(withAsk.pending);
    expect(settled.reminders).toBe(withAsk.reminders);
  });

  it("drops the oldest reminder past the configured limit", () => {
    const tight = createReminderProjectionDefinition({ maxReminders: 2 });
    const events: UnknownEvent[] = [turnStart(1, 1_000)];
    for (const [index, callId] of ["call-a", "call-b", "call-c"].entries()) {
      events.push(setCall(2 + index * 2, 2_000 + index * 2_000, callId, 5, `tip-${callId}`));
      events.push(toolResult(3 + index * 2, 3_000 + index * 2_000, callId));
    }
    const state = events.reduce(tight.apply, createReminderState());
    expect(state.reminders.map((reminder) => reminder.id)).toEqual(["call-b", "call-c"]);
  });

  it("starts a turn over without disarming the reminders", () => {
    const armed = fold([
      turnStart(1, 1_000),
      setCall(2, 2_000, "call-a", 5, "stretch"),
      toolResult(3, 3_000, "call-a"),
      toolCall(4, 4_000, ASK_TOOL_NAME, "ask-1", {}),
    ]);
    const restarted = apply({ ...armed, fired: ["call-a"] }, turnStart(5, 50_000, 2));
    expect(restarted).toEqual({
      inheritedEventCount: 0,
      reminders: [{ id: "call-a", timeMs: 5_000, tip: "stretch", armedAt: 3_000 }],
      pending: [],
      turn: 2,
      turnStart: 50_000,
      waitMs: 0,
      openAsk: null,
      fired: [],
    });
  });

  it("closes the turn without settling the wait it abandoned", () => {
    const state = fold([
      turnStart(1, 1_000),
      toolCall(2, 2_000, ASK_TOOL_NAME, "ask-1", {}),
      turnEnd(3, 60_000),
    ]);
    expect(state.turnStart).toBeNull();
    expect(state.openAsk).toBeNull();
    expect(state.waitMs).toBe(0);
    expect(state.fired).toEqual([]);
    expect(state.turn).toBe(1);
  });

  it("skips events inherited from a fork parent", () => {
    const inherited = createReminderProjectionDefinition({ maxReminders: 4 }).init(undefined, 5);
    expect(apply(inherited, turnStart(4, 1_000))).toBe(inherited);
    expect(apply(inherited, turnStart(5, 1_000)).turnStart).toBe(1_000);
  });

  it("returns the same reference for everything it does not fold", () => {
    const state = fold([
      turnStart(1, 1_000),
      toolCall(2, 2_000, ASK_TOOL_NAME, "ask-1", {}),
      setCall(3, 3_000, "call-set", 5, "stretch"),
    ]);
    const untouched: readonly UnknownEvent[] = [
      { seq: 4, time: 4_000, type: "assistant/message", data: { content: "hi" } },
      toolCall(4, 4_000, LIST_TOOL_NAME, "call-list", {}),
      toolCall(4, 4_000, ASK_TOOL_NAME, "ask-2", {}),
      toolCall(4, 4_000, SET_TOOL_NAME, "call-bad", "not json"),
      toolCall(4, 4_000, CANCEL_TOOL_NAME, "call-bad", JSON.stringify({ id: "" })),
      toolResult(4, 4_000, "call-unknown"),
    ];
    for (const event of untouched) expect(apply(state, event)).toBe(state);
  });

  it("identifies only the event types it folds", () => {
    expect(isReminderEvent(turnStart(1, 1_000))).toBe(true);
    expect(isReminderEvent(injectedMessage(1, 1_000, ["call-a"]))).toBe(true);
    expect(isReminderEvent({ seq: 1, time: 1_000, type: "assistant/message", data: {} })).toBe(false);
  });
});

describe("timeReminder injection ledger", () => {
  it("records every reminder an injected notice covered", () => {
    const state = fold([turnStart(1, 1_000), injectedMessage(2, 2_000, ["call-a", "call-b"])]);
    expect(state.fired).toEqual(["call-a", "call-b"]);
  });

  it("appends new ids after the recorded ones and drops duplicates", () => {
    const state = fold([
      turnStart(1, 1_000),
      injectedMessage(2, 2_000, ["call-a"]),
      injectedMessage(3, 3_000, ["call-b", "call-a", "call-b"]),
    ]);
    expect(state.fired).toEqual(["call-a", "call-b"]);
  });

  it("returns the same reference when an injection adds no id", () => {
    const state = fold([turnStart(1, 1_000), injectedMessage(2, 2_000, ["call-a"])]);
    expect(apply(state, injectedMessage(3, 3_000, []))).toBe(state);
    expect(apply(state, injectedMessage(3, 3_000, ["call-a"]))).toBe(state);
  });

  it("ignores messages this plugin did not inject", () => {
    const state = fold([turnStart(1, 1_000)]);
    expect(apply(state, injectedMessage(2, 2_000, ["call-a"], "user"))).toBe(state);
    expect(apply(state, { seq: 2, time: 2_000, type: "user/message", data: { source: { kind: SOURCE_KIND } } })).toBe(state);
  });

  it("clears the ledger when the next turn starts", () => {
    const state = fold([turnStart(1, 1_000), injectedMessage(2, 2_000, ["call-a"]), turnStart(3, 3_000, 2)]);
    expect(state.fired).toEqual([]);
  });
});

describe("reminderStateSchema", () => {
  it("accepts the zero state and an inherited one", () => {
    expect(reminderStateSchema.parse(createReminderState())).toEqual(createReminderState());
    expect(reminderStateSchema.parse(createReminderState(12)).inheritedEventCount).toBe(12);
  });

  it("rejects fields a renamed state would smuggle in", () => {
    expect(() => reminderStateSchema.parse({ ...createReminderState(), extra: 1 })).toThrow(/extra field/u);
  });

  it("rejects malformed reminders and pending entries", () => {
    const base = createReminderState();
    expect(() => reminderStateSchema.parse({ ...base, reminders: [{ id: "", timeMs: 1_000, tip: "x", armedAt: 0 }] })).toThrow(/reminders\[0\]\.id/u);
    expect(() => reminderStateSchema.parse({ ...base, reminders: [{ id: "a", timeMs: -1, tip: "x", armedAt: 0 }] })).toThrow(/timeMs/u);
    expect(() => reminderStateSchema.parse({ ...base, pending: [{ kind: "set", callId: "a", timeMs: 1_000 }] })).toThrow(/tip/u);
    expect(() => reminderStateSchema.parse({ ...base, pending: [{ kind: "other", callId: "a" }] })).toThrow(/kind/u);
    expect(() => reminderStateSchema.parse({ ...base, pending: [{ kind: "cancel", callId: "a", targetId: "", extra: 1 }] })).toThrow(/targetId/u);
  });

  it("rejects a turn counter that is not a whole number", () => {
    expect(() => reminderStateSchema.parse({ ...createReminderState(), turn: -1 })).toThrow(/turn must be a non-negative integer/u);
    expect(() => reminderStateSchema.parse({ ...createReminderState(), turnStart: -5 })).toThrow(/turnStart/u);
    expect(() => reminderStateSchema.parse({ ...createReminderState(), openAsk: { callId: "", since: 0 } })).toThrow(/openAsk\.callId/u);
    expect(() => reminderStateSchema.parse({ ...createReminderState(), fired: [1] })).toThrow(/fired\[0\]/u);
  });
});
