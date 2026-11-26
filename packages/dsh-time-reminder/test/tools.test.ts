/**
 * The three tools and the plugin entry, pinned on the one identity the fold needs.
 *
 * A set call answers with its own `callId` because the projection arms the
 * reminder under that same value. A tool that minted an id of its own would
 * still pass every render assertion here and would leave a reminder nothing
 * could ever cancel, so the identity is asserted by value rather than by shape.
 *
 * The other load-bearing property is the absence of one: `set` must not read the
 * session. Arming is the fold's job, which is what keeps a replayed or forked
 * transcript from arming the same budget twice.
 */
import { describe, expect, it, vi } from "vitest";
import { CANCEL_TOOL_NAME, LIST_TOOL_NAME, SET_TOOL_NAME, type UnknownEvent } from "../src/event.ts";
import { apply, inject, name, type HostContextLike } from "../src/index.ts";
import { createReminderProjectionDefinition } from "../src/projection.ts";
import { createReminderState } from "../src/schema.ts";
import { createReminderTools, type ToolDefinitionLike, type ToolExecLike } from "../src/tools.ts";
import type { Reminder, ReminderState } from "../src/types.ts";

type ProjectionDefinition = ReturnType<typeof createReminderProjectionDefinition>;

/** The canonical values the tools answer with, spelled locally for the assertions. */
interface SetValue {
  readonly id: string;
  readonly time: number;
  readonly tip: string;
}

/** The armed set as the model sees it: budgets already converted back to seconds. */
interface ListValue {
  readonly reminders: readonly { readonly id: string; readonly time: number; readonly tip: string; readonly armedAt: number }[];
}

interface CancelValue {
  readonly cancelled: boolean;
  readonly id: string;
}

const SESSION = { id: "session-1" };

/** One exec context as the host builds it for a call. */
function exec(callId: string, session: unknown = SESSION): ToolExecLike {
  return { callId, agent: { session } };
}

/** Find one tool by name, failing loudly rather than returning undefined. */
function toolNamed(tools: readonly ToolDefinitionLike[], toolName: string): ToolDefinitionLike {
  const found = tools.find((tool) => tool.name === toolName);
  if (found === undefined) throw new Error(`no tool named ${toolName}`);
  return found;
}

/** Run one call and type its canonical value. */
async function call<T>(tool: ToolDefinitionLike, args: unknown, context: ToolExecLike): Promise<T> {
  return (await tool.execute(args, context)) as T;
}

/** A state carrying exactly the given armed reminders. */
function armed(reminders: readonly Reminder[]): ReminderState {
  return { ...createReminderState(), reminders };
}

/** One committed `set_time_reminder` call, arguments in the form the durable log stores them. */
function setCall(seq: number, time: number, callId: string): UnknownEvent {
  return {
    seq,
    time,
    type: "tool/call",
    data: { turn: 1, step: 1, callId, name: SET_TOOL_NAME, arguments: JSON.stringify({ time: 10, tip: `tip-${callId}` }) },
  };
}

/** One committed successful result for that call. */
function toolResult(seq: number, time: number, callId: string): UnknownEvent {
  return { seq, time, type: "tool/result", data: { message: { source: { callId } } } };
}

/** Arm, answer, repeat: what the fold sees when `count` reminders are set. */
function foldSetCalls(definition: ProjectionDefinition, count: number): ReminderState {
  let state = definition.init(undefined, 0);
  for (let index = 0; index < count; index += 1) {
    state = definition.apply(state, setCall(index * 2, 1_000 + index, `call-${index}`));
    state = definition.apply(state, toolResult(index * 2 + 1, 2_000 + index, `call-${index}`));
  }
  return state;
}

/** Two reminders, oldest first, with a fractional budget on the second. */
const TWO_REMINDERS: readonly Reminder[] = [
  { id: "call-a", timeMs: 10_000, tip: "stretch", armedAt: 1_700_000_000_000 },
  { id: "call-b", timeMs: 2_500, tip: "drink water", armedAt: 1_700_000_020_000 },
];

/** One listener the plugin subscribed, in the order the host received them. */
interface ListenerRegistration {
  readonly event: string;
  readonly listener: unknown;
  readonly options?: { readonly prepend?: boolean };
}

/** The host seams `apply` reaches, captured instead of mocked. */
interface FakeHost {
  readonly ctx: HostContextLike;
  readonly tools: ToolDefinitionLike[];
  readonly labels: string[];
  readonly listeners: ListenerRegistration[];
  readonly projection: () => ProjectionDefinition | undefined;
}

/** Build a host that records registrations and reads a fixed fold state. */
function createFakeHost(state: ReminderState = createReminderState()): FakeHost {
  const tools: ToolDefinitionLike[] = [];
  const labels: string[] = [];
  const listeners: ListenerRegistration[] = [];
  let definition: ProjectionDefinition | undefined;
  const ctx: HostContextLike = {
    sessionProjections: {
      register(candidate) {
        definition = candidate;
        return Promise.resolve({ stateOf: (session) => (session === SESSION ? state : createReminderState()) });
      },
    },
    tools: {
      register(candidate) {
        tools.push(candidate);
        return () => {
          const at = tools.indexOf(candidate);
          if (at !== -1) tools.splice(at, 1);
        };
      },
    },
    effect(run, label) {
      labels.push(label);
      run();
    },
    on(event, listener, options) {
      listeners.push({ event, listener, options });
      return () => {};
    },
  };
  return { ctx, tools, labels, listeners, projection: () => definition };
}

describe("reminder tools", () => {
  it("registers under the names the fold discriminates on", () => {
    const tools = createReminderTools({ stateOf: () => createReminderState() });
    expect(tools.map((tool) => tool.name)).toEqual([SET_TOOL_NAME, LIST_TOOL_NAME, CANCEL_TOOL_NAME]);
  });

  it("keeps the wording that tells the model the reminder is advisory", () => {
    const tools = createReminderTools({ stateOf: () => createReminderState() });
    const description = toolNamed(tools, SET_TOOL_NAME).description;
    expect(description).toContain("non-binding");
    expect(description).toContain("hand off");
  });

  it("arms a budget without reading or writing the session", async () => {
    const stateOf = vi.fn(() => createReminderState());
    const tools = createReminderTools({ stateOf });

    const value = await call<SetValue>(toolNamed(tools, SET_TOOL_NAME), { time: 10, tip: "wrap up" }, exec("call-set"));

    expect(value).toEqual({ id: "call-set", time: 10, tip: "wrap up" });
    expect(stateOf).not.toHaveBeenCalled();
  });

  it("rejects a set call that names no usable budget", async () => {
    const tools = createReminderTools({ stateOf: () => createReminderState() });
    const set = toolNamed(tools, SET_TOOL_NAME);

    for (const args of [{}, { tip: "x" }, { time: 0, tip: "x" }, { time: -5, tip: "x" }, { time: Number.POSITIVE_INFINITY, tip: "x" }, { time: "10", tip: "x" }]) {
      await expect(call(set, args, exec("call-set"))).rejects.toThrow(/time/u);
    }
  });

  it("rejects a set call whose tip is missing or empty", async () => {
    const tools = createReminderTools({ stateOf: () => createReminderState() });
    const set = toolNamed(tools, SET_TOOL_NAME);

    for (const args of [{ time: 10 }, { time: 10, tip: "" }, { time: 10, tip: "   " }, { time: 10, tip: 42 }]) {
      await expect(call(set, args, exec("call-set"))).rejects.toThrow(/tip/u);
    }
  });

  it("lists nothing when nothing is armed", async () => {
    const tools = createReminderTools({ stateOf: () => createReminderState() });
    const value = await call<ListValue>(toolNamed(tools, LIST_TOOL_NAME), {}, exec("call-list"));
    expect(value).toEqual({ reminders: [] });
  });

  it("lists the armed set in seconds, in arming order", async () => {
    const stateOf = vi.fn(() => armed(TWO_REMINDERS));
    const tools = createReminderTools({ stateOf });

    const value = await call<ListValue>(toolNamed(tools, LIST_TOOL_NAME), {}, exec("call-list"));

    expect(stateOf).toHaveBeenCalledWith(SESSION);
    expect(value.reminders).toEqual([
      { id: "call-a", time: 10, tip: "stretch", armedAt: 1_700_000_000_000 },
      { id: "call-b", time: 2.5, tip: "drink water", armedAt: 1_700_000_020_000 },
    ]);
  });

  it("refuses to list or cancel when the call carries no session", async () => {
    const tools = createReminderTools({ stateOf: () => createReminderState() });

    await expect(call(toolNamed(tools, LIST_TOOL_NAME), {}, { callId: "call-list" })).rejects.toThrow(/session/u);
    await expect(call(toolNamed(tools, CANCEL_TOOL_NAME), { id: "call-a" }, { callId: "call-cancel" })).rejects.toThrow(/session/u);
  });

  it("reports the id it was given when the reminder is armed", async () => {
    const tools = createReminderTools({ stateOf: () => armed(TWO_REMINDERS) });
    const value = await call<CancelValue>(toolNamed(tools, CANCEL_TOOL_NAME), { id: "call-a" }, exec("call-cancel"));
    expect(value).toEqual({ cancelled: true, id: "call-a" });
  });

  it("refuses a cancel that names no armed reminder, and points at the list", async () => {
    const tools = createReminderTools({ stateOf: () => armed(TWO_REMINDERS) });
    const cancel = toolNamed(tools, CANCEL_TOOL_NAME);

    // A silent `cancelled: false` reads as success to the model, which then
    // believes the budget is gone while it still fires. The rejection names the
    // id it could not find and the tool that shows the armed set.
    await expect(call(cancel, { id: "call-gone" }, exec("call-cancel"))).rejects.toThrow(/call-gone/u);
    await expect(call(cancel, { id: "call-gone" }, exec("call-cancel"))).rejects.toThrow(/list_time_reminders/u);
  });

  it("rejects a cancel call that names no id", async () => {
    const tools = createReminderTools({ stateOf: () => armed(TWO_REMINDERS) });
    for (const args of [{}, { id: "" }, { id: 7 }]) {
      await expect(call(toolNamed(tools, CANCEL_TOOL_NAME), args, exec("call-cancel"))).rejects.toThrow(/id/u);
    }
  });

  it("renders one line the model can read back", async () => {
    const tools = createReminderTools({ stateOf: () => armed(TWO_REMINDERS) });
    const render = (toolName: string, value: unknown): string =>
      toolNamed(tools, toolName)
        .output.render({}, value)
        .map((part) => part.text)
        .join("");

    expect(render(SET_TOOL_NAME, { id: "call-set", time: 10, tip: "wrap up" })).toBe("Time reminder armed for 10s: wrap up");
    expect(render(LIST_TOOL_NAME, { reminders: [] })).toBe("No time reminders armed.");
    expect(render(LIST_TOOL_NAME, await call<ListValue>(toolNamed(tools, LIST_TOOL_NAME), {}, exec("call-list")))).toBe(
      "- call-a 10s: stretch\n- call-b 2.5s: drink water",
    );
    expect(render(CANCEL_TOOL_NAME, { cancelled: true, id: "call-a" })).toBe("Cancelled call-a.");
    expect(render(CANCEL_TOOL_NAME, { cancelled: false, id: "call-gone" })).toBe("No reminder with id call-gone.");
  });
});

describe("plugin entry", () => {
  it("declares its loader identity and both services", () => {
    expect(name).toBe("time-reminder");
    expect(inject).toEqual(["sessionProjections", "tools"]);
  });

  it("registers the fold and the three tools", async () => {
    const host = createFakeHost();
    await apply(host.ctx);

    expect(host.projection()?.key).toBe("timeReminder");
    expect(host.tools.map((tool) => tool.name)).toEqual([SET_TOOL_NAME, LIST_TOOL_NAME, CANCEL_TOOL_NAME]);
    expect(host.labels).toHaveLength(1);
  });

  it("subscribes to the pre-step hook, prepended, so a spent budget reaches the request", async () => {
    const host = createFakeHost();
    await apply(host.ctx);

    expect(host.listeners).toHaveLength(1);
    expect(host.listeners[0]?.event).toBe("agent/pre-step");
    expect(host.listeners[0]?.options?.prepend).toBe(true);
  });

  it("wires the tools to the projection handle rather than to a table of its own", async () => {
    const host = createFakeHost(armed(TWO_REMINDERS));
    await apply(host.ctx);

    const value = await call<ListValue>(toolNamed(host.tools, LIST_TOOL_NAME), {}, exec("call-list"));
    expect(value.reminders.map((reminder) => reminder.id)).toEqual(["call-a", "call-b"]);
  });

  it("arms up to twenty reminders by default", async () => {
    const host = createFakeHost();
    await apply(host.ctx);
    const definition = host.projection();
    if (definition === undefined) throw new Error("apply registered no projection");

    const state = foldSetCalls(definition, 21);

    expect(state.reminders).toHaveLength(20);
    expect(state.reminders[0]?.id).toBe("call-1");
  });

  it("passes a configured limit through to the fold", async () => {
    const host = createFakeHost();
    await apply(host.ctx, { maxReminders: 2 });
    const definition = host.projection();
    if (definition === undefined) throw new Error("apply registered no projection");

    const state = foldSetCalls(definition, 3);

    expect(state.reminders.map((reminder) => reminder.id)).toEqual(["call-1", "call-2"]);
  });

  it("refuses a limit the fold cannot use, before registering anything", async () => {
    for (const maxReminders of [0, -1, 2.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1]) {
      const host = createFakeHost();
      await expect(apply(host.ctx, { maxReminders })).rejects.toThrow(/maxReminders/u);
      expect(host.tools).toEqual([]);
      expect(host.projection()).toBeUndefined();
    }
  });
});
