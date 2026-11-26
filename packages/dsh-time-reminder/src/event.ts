/**
 * The durable event slice this fold reads.
 *
 * The registry hands `apply` every committed event as the host appended it, so
 * the parameter type admits event types this fold ignores, hence the
 * `UnknownEvent` base and the narrowing guard. The known cases then carry their
 * payload structurally instead of as `unknown`: the fold reads exactly the
 * fields listed here, and a widened payload would let a typo through silently.
 *
 * `tool/call.arguments` stays `unknown` on purpose. The durable log carries it
 * as a JSON string, while a replayed or synthesized event may already hold the
 * parsed object; deciding whether it is usable belongs to the fold, not here.
 *
 * `user/message` is folded for the ledger rather than for conversation content:
 * the note this package injects is itself a committed message, so recording that
 * a reminder fired has to happen in the same fold as the reminder it fired.
 */

/** Any committed event: the only four fields every durable record carries. */
export interface UnknownEvent {
  readonly seq: number;
  readonly time: number;
  readonly type: string;
  readonly data: unknown;
}

/** The payloads this fold discriminates on. */
export interface EventDataByType {
  readonly "turn/start": { readonly turn: number };
  readonly "turn/end": { readonly turn: number };
  readonly "tool/call": {
    readonly turn: number;
    readonly step: number;
    readonly callId: string;
    readonly name: string;
    readonly arguments: unknown;
  };
  readonly "tool/result": {
    readonly message: {
      readonly source: { readonly callId: string };
      /** Present and true only when the tool call failed. */
      readonly isError?: boolean;
    };
  };
  readonly "user/message": {
    readonly source: {
      readonly kind: string;
      /** Reminder ids the note covered; present only on this package's own notes. */
      readonly reminderIds?: readonly string[];
    };
  };
}

/** One committed event of a type this fold folds. */
export type ReminderEvent = {
  [T in keyof EventDataByType]: {
    readonly seq: number;
    readonly time: number;
    readonly type: T;
    readonly data: EventDataByType[T];
  };
}[keyof EventDataByType];

/** Arms one reminder budget. */
export const SET_TOOL_NAME = "set_time_reminder";

/** Disarms one reminder early. */
export const CANCEL_TOOL_NAME = "cancel_time_reminder";

/** Reads the armed reminders back to the model. */
export const LIST_TOOL_NAME = "list_time_reminders";

/** The question tool whose foreground wait the Turn clock subtracts. */
export const ASK_TOOL_NAME = "ask_user_question";

const REMINDER_EVENT_TYPES: ReadonlySet<string> = new Set<keyof EventDataByType>(["turn/start", "turn/end", "tool/call", "tool/result", "user/message"]);

/**
 * Whether one committed event is a type this fold folds.
 * @param event - any committed session event.
 * @returns true when the fold has a case for the event's type.
 */
export function isReminderEvent(event: UnknownEvent): event is ReminderEvent {
  return REMINDER_EVENT_TYPES.has(event.type);
}
