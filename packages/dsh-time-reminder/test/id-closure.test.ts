/**
 * The identity that binds the two halves: one tool call's `callId`.
 *
 * The set tool answers with its own `callId`, the fold arms the reminder under
 * that same value when the call's result lands, and cancel locates the entry by
 * it again. Each half is tested alone elsewhere, and each of those tests passes
 * against a half that agrees with nobody: a tool minting a fresh id, or a fold
 * keying on something else, would only fail here, where a real set call is
 * replayed into a real fold and the armed id is fed back to a real cancel.
 *
 * Nothing below is mocked. The tools read the fold's own state through the same
 * injected reader the Loader row builds, and the fold only ever advances through
 * committed events, so the chain is the one a session actually walks.
 */
import { describe, expect, it } from "vitest";
import { CANCEL_TOOL_NAME, LIST_TOOL_NAME, SET_TOOL_NAME, type UnknownEvent } from "../src/event.ts";
import { createReminderProjectionDefinition } from "../src/projection.ts";
import { createReminderState } from "../src/schema.ts";
import { createReminderTools, type ToolDefinitionLike, type ToolExecLike } from "../src/tools.ts";
import type { ReminderState } from "../src/types.ts";

const SESSION = { id: "session-1" };
const T0 = 1_700_000_000_000;

/** The canonical values the chain answers with, spelled locally for the assertions. */
interface SetValue {
  readonly id: string;
  readonly time: number;
  readonly tip: string;
}

interface ListValue {
  readonly reminders: readonly { readonly id: string }[];
}

interface CancelValue {
  readonly cancelled: boolean;
  readonly id: string;
}

/** Both real halves, wired the way `apply` wires them: one fold, one injected reader. */
interface Harness {
  /** Commit one event to the fold, exactly as the session log does. */
  readonly append: (type: string, time: number, data: unknown) => ReminderState;
  readonly state: () => ReminderState;
  readonly tool: (name: string) => ToolDefinitionLike;
  /** One exec context as the host builds it, carrying the session the tools read. */
  readonly exec: (callId: string) => ToolExecLike;
}

/** Build the chain from the package's own projection definition and tool factory. */
function createHarness(): Harness {
  const definition = createReminderProjectionDefinition({ maxReminders: 20 });
  let state = definition.init(undefined, 0);
  let seq = 0;
  const append = (type: string, time: number, data: unknown): ReminderState => {
    seq += 1;
    const event: UnknownEvent = { seq, time, type, data };
    state = definition.apply(state, event);
    return state;
  };
  const tools = createReminderTools({
    stateOf: (session) => (session === SESSION ? state : createReminderState()),
  });
  return {
    append,
    state: () => state,
    tool: (toolName) => {
      const found = tools.find((candidate) => candidate.name === toolName);
      if (found === undefined) throw new Error(`no tool named ${toolName}`);
      return found;
    },
    exec: (callId) => ({ callId, agent: { session: SESSION } }),
  };
}

/** Run one call and type its canonical value. */
async function call<T>(tool: ToolDefinitionLike, args: unknown, context: ToolExecLike): Promise<T> {
  return (await tool.execute(args, context)) as T;
}

describe("id closure between the tools and the fold", () => {
  it("arms under the id the set tool answers with, and cancels by it", async () => {
    const harness = createHarness();
    harness.append("turn/start", T0, { turn: 1 });

    harness.append("tool/call", T0 + 1_000, {
      turn: 1,
      step: 1,
      callId: "call-1",
      name: SET_TOOL_NAME,
      arguments: JSON.stringify({ time: 300, tip: "wrap up" }),
    });
    const armed = await call<SetValue>(harness.tool(SET_TOOL_NAME), { time: 300, tip: "wrap up" }, harness.exec("call-1"));

    expect(armed).toEqual({ id: "call-1", time: 300, tip: "wrap up" });
    // The call alone arms nothing, which is why the id it answers with has to be
    // the call's own: the fold keys the reminder on the call the result belongs to.
    expect(harness.state().reminders).toEqual([]);

    harness.append("tool/result", T0 + 2_000, { message: { source: { callId: "call-1" } } });
    expect(harness.state().reminders.map((reminder) => reminder.id)).toEqual(["call-1"]);

    const listed = await call<ListValue>(harness.tool(LIST_TOOL_NAME), {}, harness.exec("call-3"));
    expect(listed.reminders.map((reminder) => reminder.id)).toEqual([armed.id]);

    // Both sides now hold the same string, so cancel locates the entry.
    const cancelled = await call<CancelValue>(harness.tool(CANCEL_TOOL_NAME), { id: armed.id }, harness.exec("call-2"));
    expect(cancelled).toEqual({ cancelled: true, id: "call-1" });

    harness.append("tool/call", T0 + 3_000, {
      turn: 1,
      step: 2,
      callId: "call-2",
      name: CANCEL_TOOL_NAME,
      arguments: JSON.stringify({ id: armed.id }),
    });
    harness.append("tool/result", T0 + 4_000, { message: { source: { callId: "call-2" } } });
    expect(harness.state().reminders).toEqual([]);

    // Closure includes the miss: the same id, asked for again, must refuse rather
    // than report a disarm that did not happen.
    await expect(call(harness.tool(CANCEL_TOOL_NAME), { id: armed.id }, harness.exec("call-3"))).rejects.toThrow(/list_time_reminders/u);
  });
});
