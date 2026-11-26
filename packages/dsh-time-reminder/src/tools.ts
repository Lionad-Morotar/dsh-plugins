/**
 * The three model-facing tools.
 *
 * None of them writes anything. The armed set is a fold over the session log, so
 * a set call's only durable trace is the call itself: the projection arms the
 * reminder when that call's result lands without an error. Replaying a transcript
 * therefore cannot arm the same budget twice, and it is also why `set` has to
 * answer with the call's own id. The fold keys the reminder on `callId`, so an id
 * minted here would describe a reminder nothing could ever cancel.
 *
 * Reading goes through an injected `stateOf` rather than a table this module
 * keeps: one source of truth, and the tools cannot fall behind the log during a
 * session's lifetime.
 *
 * The definitions are described by local interfaces instead of importing host
 * types, and both schemas stay inside the JSON Schema subset the host enforces, so
 * the package keeps building without a host dependency and registering it can
 * never fail on a schema keyword.
 */
import { CANCEL_TOOL_NAME, LIST_TOOL_NAME, SET_TOOL_NAME } from "./event.ts";
import type { ReminderState } from "./types.ts";

/** What the tools need to read the armed set. */
export interface ToolsDeps {
  /** Folds one session's log into the armed set; the tools keep no state of their own. */
  readonly stateOf: (session: unknown) => ReminderState;
}

/** The exec context the host hands one call. */
export interface ToolExecLike {
  /** This call's identity, which is also the reminder id a set call returns. */
  readonly callId: string;
  readonly agent?: { readonly session: unknown };
}

/** One rendered content part. */
export interface ToolContentPart {
  readonly type: "text";
  readonly text: string;
}

/** A tool definition, described locally to avoid importing the host's types. */
export interface ToolDefinitionLike {
  readonly name: string;
  readonly description: string;
  /** JSON Schema for the arguments, in the subset the host forwards untouched. */
  readonly parameters: Record<string, unknown>;
  readonly output: {
    /** JSON Schema for the canonical value, in the subset the host enforces. */
    readonly schema: Record<string, unknown>;
    readonly render: (args: unknown, value: unknown) => readonly ToolContentPart[];
  };
  readonly execute: (args: unknown, exec: ToolExecLike) => Promise<unknown>;
}

/**
 * The advisory framing is most of this description's job.
 *
 * The model reads it while deciding whether to commit a budget at all, and the
 * two failure modes are symmetric: a description that sounds like a hard limit
 * scares it off from a tool that costs nothing, and one that sounds like a timer
 * invites calls on work nobody asked to bound. `non-binding` and `hand off` are
 * the phrases that carry that framing, and the test pins them.
 */
const SET_DESCRIPTION =
  "Arm an advisory time-budget reminder for this session. Call this when you begin handling a request and commit how long you expect to spend: if a turn runs longer than `time` seconds, the harness adds `tip` to your context as a non-binding reminder, and nothing is blocked or forced. Use it to hold yourself to a limit you have decided on, especially to catch yourself doing work you meant to hand off. Stays armed across turns until cancelled; list_time_reminders shows the armed set, cancel_time_reminder disarms one.";

const LIST_DESCRIPTION = "List the time-budget reminders currently armed in this session, with the budget and tip of each.";

const CANCEL_DESCRIPTION = "Disarm one time-budget reminder by its id, as returned by set_time_reminder.";

/**
 * The set arguments.
 *
 * No numeric or length constraints here, deliberately. The subset the host
 * enforces carries none of them, so they could only ever be hints, while a host
 * that did start validating the argument schema would reject the whole tool at
 * registration: total failure in exchange for a hint. The requirement lives in the
 * descriptions and `readTime`/`readTip` enforce it.
 */
const SET_PARAMETERS: Record<string, unknown> = {
  type: "object",
  properties: {
    time: {
      type: "number",
      description: "How long you expect to spend, in seconds: a positive finite number, so 300 means five minutes. Zero or below is rejected.",
    },
    tip: {
      type: "string",
      description: "The reminder to read back when the budget is spent; a non-empty string, since an empty tip is rejected.",
    },
  },
  required: ["time", "tip"],
  additionalProperties: false,
};

const SET_OUTPUT: Record<string, unknown> = {
  type: "object",
  properties: {
    id: { type: "string", description: "The reminder id, which is this call's id." },
    time: { type: "number", description: "The budget that is armed, in seconds." },
    tip: { type: "string", description: "The text injected once the budget is spent." },
  },
  required: ["id", "time", "tip"],
  additionalProperties: false,
};

const LIST_PARAMETERS: Record<string, unknown> = { type: "object", properties: {}, additionalProperties: false };

const LIST_OUTPUT: Record<string, unknown> = {
  type: "object",
  properties: {
    reminders: {
      type: "array",
      description: "The armed reminders, oldest first.",
      items: {
        type: "object",
        properties: {
          id: { type: "string", description: "The id cancel_time_reminder takes." },
          time: { type: "number", description: "The budget, in seconds." },
          tip: { type: "string", description: "The text injected once the budget is spent." },
          armedAt: { type: "number", description: "When the budget was armed, as a millisecond epoch timestamp. The budget is counted from each Turn's start, not from this instant." },
        },
        required: ["id", "time", "tip", "armedAt"],
        additionalProperties: false,
      },
    },
  },
  required: ["reminders"],
  additionalProperties: false,
};

const CANCEL_PARAMETERS: Record<string, unknown> = {
  type: "object",
  properties: {
    id: { type: "string", description: "Reminder id returned by set_time_reminder." },
  },
  required: ["id"],
  additionalProperties: false,
};

const CANCEL_OUTPUT: Record<string, unknown> = {
  type: "object",
  properties: {
    cancelled: { type: "boolean", description: "Whether a reminder with that id was armed." },
    id: { type: "string", description: "The id the call named." },
  },
  required: ["cancelled", "id"],
  additionalProperties: false,
};

/**
 * Spell an argument for a rejection message.
 *
 * `JSON.stringify` is the wrong tool here on its own: it turns `NaN` and
 * `Infinity` into `null`, so a budget that was passed but unusable would read as
 * one that was never passed, and the model would repair the wrong thing.
 * @param value - the argument as it arrived.
 * @returns a short form the reader can act on.
 */
function describeValue(value: unknown): string {
  if (value === undefined) return "nothing";
  if (typeof value === "string") return JSON.stringify(value);
  return String(value);
}

/** Read the arguments as a record, with a non-object call treated as naming nothing. */
function argumentRecord(args: unknown): Record<string, unknown> {
  if (typeof args !== "object" || args === null || Array.isArray(args)) return {};
  return args as Record<string, unknown>;
}

/**
 * Read the budget, refusing anything the injection step could not compare.
 *
 * The message names the unit because that is the mistake worth catching: a model
 * that read "budget" and wrote `5` meaning five minutes gets a budget five
 * seconds long, and only a prompt that says seconds catches it.
 * @param args - the parsed call arguments.
 * @returns the budget in seconds.
 */
function readTime(args: Record<string, unknown>): number {
  const raw = args["time"];
  if (typeof raw !== "number" || !Number.isFinite(raw) || raw <= 0) {
    throw new Error(
      `set_time_reminder needs \`time\` as a positive finite number of seconds (got ${describeValue(raw)}); pass how long you expect to spend, so five minutes is 300.`,
    );
  }
  return raw;
}

/**
 * Read the tip, refusing one the fold would drop.
 *
 * An empty tip is the one invalid argument the fold silently discards, so a tool
 * that accepted it would answer "armed" while nothing was armed.
 * @param args - the parsed call arguments.
 * @returns the tip text.
 */
function readTip(args: Record<string, unknown>): string {
  const raw = args["tip"];
  if (typeof raw !== "string" || raw.trim() === "") {
    throw new Error(
      `set_time_reminder needs \`tip\` as a non-empty string (got ${describeValue(raw)}); pass the sentence you want to read when the budget is spent.`,
    );
  }
  return raw;
}

/**
 * Read the reminder id a cancel call names.
 * @param args - the parsed call arguments.
 * @returns the id to look up.
 */
function readReminderId(args: Record<string, unknown>): string {
  const raw = args["id"];
  if (typeof raw !== "string" || raw.trim() === "") {
    throw new Error(
      `cancel_time_reminder needs \`id\` as a non-empty string (got ${describeValue(raw)}); pass the id set_time_reminder returned, or call list_time_reminders to see the armed ones.`,
    );
  }
  return raw;
}

/**
 * Read the session whose armed set the call is about.
 * @param exec - the exec context of the call.
 * @returns the session handle the injected reader folds.
 */
function readSession(exec: ToolExecLike): unknown {
  const session = exec.agent?.session;
  if (session === undefined) {
    throw new Error("This call arrived without an agent session, so the armed reminders cannot be read. Report this to the user instead of retrying.");
  }
  return session;
}

/** The budget in seconds, which is the unit the model thinks in. */
function secondsOf(timeMs: number): number {
  return timeMs / 1000;
}

/** Build the three definitions, bound to one reader. */
export function createReminderTools(deps: ToolsDeps): readonly ToolDefinitionLike[] {
  return [
    {
      name: SET_TOOL_NAME,
      description: SET_DESCRIPTION,
      parameters: SET_PARAMETERS,
      output: {
        schema: SET_OUTPUT,
        render: (_args, value) => {
          const typed = value as { id: string; time: number; tip: string };
          return [{ type: "text", text: `Time reminder armed for ${typed.time}s: ${typed.tip}` }];
        },
      },
      execute: async (args, exec) => {
        const record = argumentRecord(args);
        const time = readTime(record);
        const tip = readTip(record);
        return { id: exec.callId, time, tip };
      },
    },
    {
      name: LIST_TOOL_NAME,
      description: LIST_DESCRIPTION,
      parameters: LIST_PARAMETERS,
      output: {
        schema: LIST_OUTPUT,
        render: (_args, value) => {
          const typed = value as { reminders: readonly { id: string; time: number; tip: string }[] };
          const lines = typed.reminders.map((reminder) => `- ${reminder.id} ${reminder.time}s: ${reminder.tip}`);
          return [{ type: "text", text: lines.length === 0 ? "No time reminders armed." : lines.join("\n") }];
        },
      },
      execute: async (_args, exec) => {
        const state = deps.stateOf(readSession(exec));
        return {
          reminders: state.reminders.map((reminder) => ({
            id: reminder.id,
            time: secondsOf(reminder.timeMs),
            tip: reminder.tip,
            armedAt: reminder.armedAt,
          })),
        };
      },
    },
    {
      name: CANCEL_TOOL_NAME,
      description: CANCEL_DESCRIPTION,
      parameters: CANCEL_PARAMETERS,
      output: {
        schema: CANCEL_OUTPUT,
        render: (_args, value) => {
          const typed = value as { cancelled: boolean; id: string };
          return [{ type: "text", text: typed.cancelled ? `Cancelled ${typed.id}.` : `No reminder with id ${typed.id}.` }];
        },
      },
      execute: async (args, exec) => {
        const id = readReminderId(argumentRecord(args));
        const state = deps.stateOf(readSession(exec));
        // A silent `cancelled: false` reads as a disarm that happened, and the
        // model walks away from a budget that still fires. The id it could not
        // find is spelled out along with the tool that shows what is armed.
        if (!state.reminders.some((reminder) => reminder.id === id)) {
          throw new Error(
            `cancel_time_reminder found no armed reminder with id ${JSON.stringify(id)}; call ${LIST_TOOL_NAME} to see the ids currently armed, then cancel one of those.`,
          );
        }
        return { cancelled: true, id };
      },
    },
  ];
}
