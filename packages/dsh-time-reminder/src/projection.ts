/**
 * The `timeReminder` projection unit.
 *
 * A whole-log fold over the tool calls the session already records. A set call
 * only becomes a reminder once its result lands without an error: the tool may
 * reject a budget, and a fold that armed on the call would promise a reminder
 * the tool never accepted. Cancels work the same way in reverse, which is why
 * both live in `pending` rather than being applied optimistically.
 *
 * Reminders outlive the Turn that armed them; the per-Turn ledger (`fired`,
 * `waitMs`, `openAsk`) does not. That split is what lets the injection step ask
 * "has this reminder already fired in this Turn" without touching the budgets.
 *
 * The ledger is folded from the injected note itself rather than from the
 * injection step's in-memory bookkeeping. A note is a committed message, so a
 * resumed or forked session rebuilds the same ledger from the log, and the step
 * that appends a note cannot disagree with the step that reads it.
 *
 * @module dsh-time-reminder/projection
 */
import { ASK_TOOL_NAME, CANCEL_TOOL_NAME, SET_TOOL_NAME, isReminderEvent, type ReminderEvent, type UnknownEvent } from "./event.ts";
import { SOURCE_KIND } from "./render.ts";
import { createReminderState, reminderStateSchema } from "./schema.ts";
import type { OpenAsk, PendingCancel, PendingSet, Reminder, ReminderProjectionConfig, ReminderState } from "./types.ts";

/** Parse a JSON string without throwing; the durable log stores arguments that way. */
function parseJson(raw: string): unknown {
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

/**
 * Read tool arguments as a record, accepting both log forms.
 *
 * The committed event carries a JSON string, while a replayed or synthesized
 * event may already hold the parsed object; rejecting the second form would
 * make the fold depend on how the event was produced.
 * @param raw - the `arguments` field of a `tool/call`.
 * @returns the argument record, or null when it is not an object.
 */
function argumentRecord(raw: unknown): Record<string, unknown> | null {
  const parsed = typeof raw === "string" ? parseJson(raw) : raw;
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;
  return parsed as Record<string, unknown>;
}

/**
 * Read a usable budget and tip.
 *
 * A budget of zero or below, a non-numeric budget, or an empty tip is a call
 * the tool itself rejects, so the fold must leave no trace of it.
 * @param raw - the `arguments` field of a set call.
 * @returns the threshold in milliseconds and the tip, or null when unusable.
 */
function readSetArguments(raw: unknown): { timeMs: number; tip: string } | null {
  const args = argumentRecord(raw);
  if (args === null) return null;
  const seconds = args["time"];
  const tip = args["tip"];
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds <= 0) return null;
  if (typeof tip !== "string" || tip === "") return null;
  return { timeMs: Math.round(seconds * 1000), tip };
}

/**
 * Read the reminder a cancel call names.
 * @param raw - the `arguments` field of a cancel call.
 * @returns the target id, or null when the call has none.
 */
function readCancelTarget(raw: unknown): string | null {
  const args = argumentRecord(raw);
  if (args === null) return null;
  const id = args["id"];
  return typeof id === "string" && id !== "" ? id : null;
}

/**
 * Close the open question wait when its result is the given call.
 * @param state - the fold state carrying the wait.
 * @param closedAt - instant the closing result was committed.
 * @param callId - the call the result belongs to.
 * @returns the settled state, or the same reference when the wait does not match.
 */
function settleOpenAsk(state: ReminderState, closedAt: number, callId: string): ReminderState {
  const ask = state.openAsk;
  if (ask === null || ask.callId !== callId) return state;
  return { ...state, waitMs: state.waitMs + Math.max(0, closedAt - ask.since), openAsk: null };
}

/**
 * Append an armed reminder, dropping the oldest past the limit.
 *
 * Eviction is by arming order, not by deadline: the list is already ordered, and
 * a reminder that has waited longest is the one least likely to be the reader's
 * focus.
 * @param reminders - the armed list, oldest first.
 * @param reminder - the one just armed.
 * @param maxReminders - how many may stay armed.
 * @returns the trimmed list.
 */
function appendReminder(reminders: readonly Reminder[], reminder: Reminder, maxReminders: number): readonly Reminder[] {
  const next = [...reminders, reminder];
  if (next.length <= maxReminders) return next;
  return next.slice(next.length - maxReminders);
}

/**
 * Record the reminders one injected note covered.
 * @param state - the fold state carrying the per-Turn ledger.
 * @param ids - the ids the note claims, as committed.
 * @returns the settled state, or the same reference when the note adds no id.
 */
function recordFired(state: ReminderState, ids: unknown): ReminderState {
  if (!Array.isArray(ids) || ids.length === 0) return state;
  const fresh: string[] = [];
  for (const id of ids as readonly unknown[]) {
    if (typeof id !== "string" || id === "") continue;
    if (state.fired.includes(id) || fresh.includes(id)) continue;
    fresh.push(id);
  }
  if (fresh.length === 0) return state;
  return { ...state, fired: [...state.fired, ...fresh] };
}

/** Fold one committed event; return the same reference when nothing changed. */
function fold(state: ReminderState, event: ReminderEvent, maxReminders: number): ReminderState {
  switch (event.type) {
    case "turn/start":
      return { ...state, turn: event.data.turn, turnStart: event.time, waitMs: 0, openAsk: null, fired: [] };
    case "turn/end":
      // The wait a Turn abandoned is not waiting time it spent: the answer may
      // never come, and absorbing a later arrival into this Turn's clock would
      // inflate it.
      return { ...state, turnStart: null, openAsk: null, fired: [], waitMs: 0 };
    case "tool/call": {
      const { name, callId } = event.data;
      if (name === ASK_TOOL_NAME) {
        // A second concurrent question keeps the first wait's anchor: the model
        // is blocked on whichever call opened the gate first.
        if (state.openAsk !== null) return state;
        const openAsk: OpenAsk = { callId, since: event.time };
        return { ...state, openAsk };
      }
      if (name === SET_TOOL_NAME) {
        const args = readSetArguments(event.data.arguments);
        if (args === null) return state;
        const pending: PendingSet = { kind: "set", callId, timeMs: args.timeMs, tip: args.tip };
        return { ...state, pending: [...state.pending, pending] };
      }
      if (name === CANCEL_TOOL_NAME) {
        const targetId = readCancelTarget(event.data.arguments);
        if (targetId === null) return state;
        const pending: PendingCancel = { kind: "cancel", callId, targetId };
        return { ...state, pending: [...state.pending, pending] };
      }
      return state;
    }
    case "tool/result": {
      const { source, isError } = event.data.message;
      const callId = source.callId;
      const settled = settleOpenAsk(state, event.time, callId);
      const index = settled.pending.findIndex((entry) => entry.callId === callId);
      if (index === -1) return settled;
      const entry = settled.pending[index];
      if (entry === undefined) return settled;
      const pending = settled.pending.filter((_, at) => at !== index);
      // A failed call changes nothing but its own pending entry: the tool
      // refused, so no budget was armed and no cancel took effect.
      if (isError === true) return { ...settled, pending };
      if (entry.kind === "cancel") {
        const kept = settled.reminders.filter((reminder) => reminder.id !== entry.targetId);
        const reminders = kept.length === settled.reminders.length ? settled.reminders : kept;
        return { ...settled, pending, reminders };
      }
      const reminder: Reminder = { id: entry.callId, timeMs: entry.timeMs, tip: entry.tip, armedAt: event.time };
      return { ...settled, pending, reminders: appendReminder(settled.reminders, reminder, maxReminders) };
    }
    case "user/message":
      if (event.data.source.kind !== SOURCE_KIND) return state;
      return recordFired(state, event.data.source.reminderIds);
    default:
      return state;
  }
}

/**
 * Build the `timeReminder` unit registered on `ctx.sessionProjections`.
 * @param config - the fold's limits, already validated by the plugin config.
 * @returns the projection definition the registry stores.
 */
export function createReminderProjectionDefinition(config: ReminderProjectionConfig) {
  const maxReminders = Math.max(0, Math.trunc(config.maxReminders));
  return {
    key: "timeReminder",
    stateVersion: 1,
    stateSchema: reminderStateSchema,
    init: (_header: unknown, inheritedEventCount: number): ReminderState => createReminderState(inheritedEventCount),
    apply: (state: ReminderState, event: UnknownEvent): ReminderState => {
      if (event.seq < state.inheritedEventCount) return state;
      return isReminderEvent(event) ? fold(state, event, maxReminders) : state;
    },
  };
}
