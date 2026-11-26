// src/index.ts
import { randomUUID } from "node:crypto";

// src/event.ts
var SET_TOOL_NAME = "set_time_reminder";
var CANCEL_TOOL_NAME = "cancel_time_reminder";
var LIST_TOOL_NAME = "list_time_reminders";
var ASK_TOOL_NAME = "ask_user_question";
var REMINDER_EVENT_TYPES = /* @__PURE__ */ new Set(["turn/start", "turn/end", "tool/call", "tool/result", "user/message"]);
function isReminderEvent(event) {
  return REMINDER_EVENT_TYPES.has(event.type);
}

// src/render.ts
var SOURCE_KIND = "time-reminder";
var MAX_SUMMARY_CHARS = 120;
var CLOSING_TAG = "</system-reminder";
function formatDuration(ms) {
  const totalSeconds = Number.isFinite(ms) ? Math.floor(Math.max(0, ms) / 1e3) : 0;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes === 0 ? `${seconds}s` : `${minutes}m ${seconds}s`;
}
function escapeTip(tip) {
  return tip.split(CLOSING_TAG).join("<\\/system-reminder");
}
function renderTimeReminder(input) {
  const lines = [
    "<system-reminder>",
    `Time budget reminder you set yourself: this turn has run ${formatDuration(input.elapsedMs)} against the ${formatDuration(input.timeMs)} you committed to. Nothing is blocked and no work was stopped; this note exists so you can decide for yourself.`
  ];
  if (input.tips.length > 0) {
    lines.push(`Your note to yourself: ${escapeTip(input.tips[0] ?? "")}`);
    for (const tip of input.tips.slice(1)) lines.push(escapeTip(tip));
  }
  lines.push("</system-reminder>");
  return lines.join("\n");
}
function summarizeTimeReminder(tips) {
  const text = tips.map((tip) => tip.replace(/\s+/gu, " ").trim()).filter((tip) => tip !== "").join("; ");
  if (text === "") return "Time budget reached.";
  const characters = [...text];
  if (characters.length <= MAX_SUMMARY_CHARS) return text;
  return `${characters.slice(0, MAX_SUMMARY_CHARS - 1).join("").trimEnd()}\u2026`;
}

// src/schema.ts
function reject(issues) {
  throw new Error(`time reminder: ${issues.join("; ")}`);
}
function asRecord(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return void 0;
  return value;
}
function assertCount(value, field, issues) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) issues.push(`${field} must be a non-negative integer`);
}
function assertTime(value, field, issues) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) issues.push(`${field} must be a non-negative finite number`);
}
function assertOptionalTime(value, field, issues) {
  if (value !== null) assertTime(value, field, issues);
}
function assertText(value, field, issues) {
  if (typeof value !== "string" || value === "") issues.push(`${field} must be a non-empty string`);
}
function assertList(value, field, issues) {
  if (!Array.isArray(value)) {
    issues.push(`${field} must be an array`);
    return void 0;
  }
  return value;
}
function assertNoExtras(record, allowed, shape, issues) {
  const expected = new Set(allowed);
  for (const key of Object.keys(record)) if (!expected.has(key)) issues.push(`${shape} must not carry extra field ${JSON.stringify(key)}`);
}
var REMINDER_FIELDS = ["id", "timeMs", "tip", "armedAt"];
function assertReminder(value, field, issues) {
  const record = asRecord(value);
  if (record === void 0) {
    issues.push(`${field} must be an object`);
    return;
  }
  assertText(record.id, `${field}.id`, issues);
  assertTime(record.timeMs, `${field}.timeMs`, issues);
  assertText(record.tip, `${field}.tip`, issues);
  assertTime(record.armedAt, `${field}.armedAt`, issues);
  assertNoExtras(record, REMINDER_FIELDS, field, issues);
}
var PENDING_SET_FIELDS = ["kind", "callId", "timeMs", "tip"];
var PENDING_CANCEL_FIELDS = ["kind", "callId", "targetId"];
function assertPending(value, field, issues) {
  const record = asRecord(value);
  if (record === void 0) {
    issues.push(`${field} must be an object`);
    return;
  }
  if (record.kind === "set") {
    assertText(record.callId, `${field}.callId`, issues);
    assertTime(record.timeMs, `${field}.timeMs`, issues);
    assertText(record.tip, `${field}.tip`, issues);
    assertNoExtras(record, PENDING_SET_FIELDS, field, issues);
    return;
  }
  if (record.kind === "cancel") {
    assertText(record.callId, `${field}.callId`, issues);
    assertText(record.targetId, `${field}.targetId`, issues);
    assertNoExtras(record, PENDING_CANCEL_FIELDS, field, issues);
    return;
  }
  issues.push(`${field}.kind must be "set" or "cancel"`);
}
function assertOpenAsk(value, field, issues) {
  if (value === null) return;
  const record = asRecord(value);
  if (record === void 0) {
    issues.push(`${field} must be null or an object`);
    return;
  }
  assertText(record.callId, `${field}.callId`, issues);
  assertTime(record.since, `${field}.since`, issues);
  assertNoExtras(record, ["callId", "since"], field, issues);
}
function assertReminders(value, issues) {
  const list = assertList(value, "reminders", issues);
  if (list === void 0) return;
  list.forEach((entry, index) => assertReminder(entry, `reminders[${index}]`, issues));
}
function assertPendingList(value, issues) {
  const list = assertList(value, "pending", issues);
  if (list === void 0) return;
  list.forEach((entry, index) => assertPending(entry, `pending[${index}]`, issues));
}
function assertFired(value, issues) {
  const list = assertList(value, "fired", issues);
  if (list === void 0) return;
  list.forEach((entry, index) => assertText(entry, `fired[${index}]`, issues));
}
var STATE_FIELDS = ["inheritedEventCount", "reminders", "pending", "turn", "turnStart", "waitMs", "openAsk", "fired"];
var reminderStateSchema = {
  parse(value) {
    const issues = [];
    const record = asRecord(value);
    if (record === void 0) reject(["state must be an object"]);
    assertCount(record.inheritedEventCount, "inheritedEventCount", issues);
    assertReminders(record.reminders, issues);
    assertPendingList(record.pending, issues);
    assertCount(record.turn, "turn", issues);
    assertOptionalTime(record.turnStart, "turnStart", issues);
    assertTime(record.waitMs, "waitMs", issues);
    assertOpenAsk(record.openAsk, "openAsk", issues);
    assertFired(record.fired, issues);
    assertNoExtras(record, STATE_FIELDS, "state", issues);
    if (issues.length > 0) reject(issues);
    return value;
  }
};
function createReminderState(inheritedEventCount = 0) {
  return {
    inheritedEventCount,
    reminders: [],
    pending: [],
    turn: 0,
    turnStart: null,
    waitMs: 0,
    openAsk: null,
    fired: []
  };
}

// src/projection.ts
function parseJson(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
function argumentRecord(raw) {
  const parsed = typeof raw === "string" ? parseJson(raw) : raw;
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;
  return parsed;
}
function readSetArguments(raw) {
  const args = argumentRecord(raw);
  if (args === null) return null;
  const seconds = args["time"];
  const tip = args["tip"];
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds <= 0) return null;
  if (typeof tip !== "string" || tip === "") return null;
  return { timeMs: Math.round(seconds * 1e3), tip };
}
function readCancelTarget(raw) {
  const args = argumentRecord(raw);
  if (args === null) return null;
  const id = args["id"];
  return typeof id === "string" && id !== "" ? id : null;
}
function settleOpenAsk(state, closedAt, callId) {
  const ask = state.openAsk;
  if (ask === null || ask.callId !== callId) return state;
  return { ...state, waitMs: state.waitMs + Math.max(0, closedAt - ask.since), openAsk: null };
}
function appendReminder(reminders, reminder, maxReminders) {
  const next = [...reminders, reminder];
  if (next.length <= maxReminders) return next;
  return next.slice(next.length - maxReminders);
}
function recordFired(state, ids) {
  if (!Array.isArray(ids) || ids.length === 0) return state;
  const fresh = [];
  for (const id of ids) {
    if (typeof id !== "string" || id === "") continue;
    if (state.fired.includes(id) || fresh.includes(id)) continue;
    fresh.push(id);
  }
  if (fresh.length === 0) return state;
  return { ...state, fired: [...state.fired, ...fresh] };
}
function fold(state, event, maxReminders) {
  switch (event.type) {
    case "turn/start":
      return { ...state, turn: event.data.turn, turnStart: event.time, waitMs: 0, openAsk: null, fired: [] };
    case "turn/end":
      return { ...state, turnStart: null, openAsk: null, fired: [], waitMs: 0 };
    case "tool/call": {
      const { name: name2, callId } = event.data;
      if (name2 === ASK_TOOL_NAME) {
        if (state.openAsk !== null) return state;
        const openAsk = { callId, since: event.time };
        return { ...state, openAsk };
      }
      if (name2 === SET_TOOL_NAME) {
        const args = readSetArguments(event.data.arguments);
        if (args === null) return state;
        const pending = { kind: "set", callId, timeMs: args.timeMs, tip: args.tip };
        return { ...state, pending: [...state.pending, pending] };
      }
      if (name2 === CANCEL_TOOL_NAME) {
        const targetId = readCancelTarget(event.data.arguments);
        if (targetId === null) return state;
        const pending = { kind: "cancel", callId, targetId };
        return { ...state, pending: [...state.pending, pending] };
      }
      return state;
    }
    case "tool/result": {
      const { source, isError } = event.data.message;
      const callId = source.callId;
      const settled = settleOpenAsk(state, event.time, callId);
      const index = settled.pending.findIndex((entry2) => entry2.callId === callId);
      if (index === -1) return settled;
      const entry = settled.pending[index];
      if (entry === void 0) return settled;
      const pending = settled.pending.filter((_, at) => at !== index);
      if (isError === true) return { ...settled, pending };
      if (entry.kind === "cancel") {
        const kept = settled.reminders.filter((reminder2) => reminder2.id !== entry.targetId);
        const reminders = kept.length === settled.reminders.length ? settled.reminders : kept;
        return { ...settled, pending, reminders };
      }
      const reminder = { id: entry.callId, timeMs: entry.timeMs, tip: entry.tip, armedAt: event.time };
      return { ...settled, pending, reminders: appendReminder(settled.reminders, reminder, maxReminders) };
    }
    case "user/message":
      if (event.data.source.kind !== SOURCE_KIND) return state;
      return recordFired(state, event.data.source.reminderIds);
    default:
      return state;
  }
}
function createReminderProjectionDefinition(config) {
  const maxReminders = Math.max(0, Math.trunc(config.maxReminders));
  return {
    key: "timeReminder",
    stateVersion: 1,
    stateSchema: reminderStateSchema,
    init: (_header, inheritedEventCount) => createReminderState(inheritedEventCount),
    apply: (state, event) => {
      if (event.seq < state.inheritedEventCount) return state;
      return isReminderEvent(event) ? fold(state, event, maxReminders) : state;
    }
  };
}

// src/tools.ts
var SET_DESCRIPTION = "Arm an advisory time-budget reminder for this session. Call this when you begin handling a request and commit how long you expect to spend: if a turn runs longer than `time` seconds, the harness adds `tip` to your context as a non-binding reminder, and nothing is blocked or forced. Use it to hold yourself to a limit you have decided on, especially to catch yourself doing work you meant to hand off. Stays armed across turns until cancelled; list_time_reminders shows the armed set, cancel_time_reminder disarms one.";
var LIST_DESCRIPTION = "List the time-budget reminders currently armed in this session, with the budget and tip of each.";
var CANCEL_DESCRIPTION = "Disarm one time-budget reminder by its id, as returned by set_time_reminder.";
var SET_PARAMETERS = {
  type: "object",
  properties: {
    time: {
      type: "number",
      description: "How long you expect to spend, in seconds: a positive finite number, so 300 means five minutes. Zero or below is rejected."
    },
    tip: {
      type: "string",
      description: "The reminder to read back when the budget is spent; a non-empty string, since an empty tip is rejected."
    }
  },
  required: ["time", "tip"],
  additionalProperties: false
};
var SET_OUTPUT = {
  type: "object",
  properties: {
    id: { type: "string", description: "The reminder id, which is this call's id." },
    time: { type: "number", description: "The budget that is armed, in seconds." },
    tip: { type: "string", description: "The text injected once the budget is spent." }
  },
  required: ["id", "time", "tip"],
  additionalProperties: false
};
var LIST_PARAMETERS = { type: "object", properties: {}, additionalProperties: false };
var LIST_OUTPUT = {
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
          armedAt: { type: "number", description: "When the budget was armed, as a millisecond epoch timestamp. The budget is counted from each Turn's start, not from this instant." }
        },
        required: ["id", "time", "tip", "armedAt"],
        additionalProperties: false
      }
    }
  },
  required: ["reminders"],
  additionalProperties: false
};
var CANCEL_PARAMETERS = {
  type: "object",
  properties: {
    id: { type: "string", description: "Reminder id returned by set_time_reminder." }
  },
  required: ["id"],
  additionalProperties: false
};
var CANCEL_OUTPUT = {
  type: "object",
  properties: {
    cancelled: { type: "boolean", description: "Whether a reminder with that id was armed." },
    id: { type: "string", description: "The id the call named." }
  },
  required: ["cancelled", "id"],
  additionalProperties: false
};
function describeValue(value) {
  if (value === void 0) return "nothing";
  if (typeof value === "string") return JSON.stringify(value);
  return String(value);
}
function argumentRecord2(args) {
  if (typeof args !== "object" || args === null || Array.isArray(args)) return {};
  return args;
}
function readTime(args) {
  const raw = args["time"];
  if (typeof raw !== "number" || !Number.isFinite(raw) || raw <= 0) {
    throw new Error(
      `set_time_reminder needs \`time\` as a positive finite number of seconds (got ${describeValue(raw)}); pass how long you expect to spend, so five minutes is 300.`
    );
  }
  return raw;
}
function readTip(args) {
  const raw = args["tip"];
  if (typeof raw !== "string" || raw.trim() === "") {
    throw new Error(
      `set_time_reminder needs \`tip\` as a non-empty string (got ${describeValue(raw)}); pass the sentence you want to read when the budget is spent.`
    );
  }
  return raw;
}
function readReminderId(args) {
  const raw = args["id"];
  if (typeof raw !== "string" || raw.trim() === "") {
    throw new Error(
      `cancel_time_reminder needs \`id\` as a non-empty string (got ${describeValue(raw)}); pass the id set_time_reminder returned, or call list_time_reminders to see the armed ones.`
    );
  }
  return raw;
}
function readSession(exec) {
  const session = exec.agent?.session;
  if (session === void 0) {
    throw new Error("This call arrived without an agent session, so the armed reminders cannot be read. Report this to the user instead of retrying.");
  }
  return session;
}
function secondsOf(timeMs) {
  return timeMs / 1e3;
}
function createReminderTools(deps) {
  return [
    {
      name: SET_TOOL_NAME,
      description: SET_DESCRIPTION,
      parameters: SET_PARAMETERS,
      output: {
        schema: SET_OUTPUT,
        render: (_args, value) => {
          const typed = value;
          return [{ type: "text", text: `Time reminder armed for ${typed.time}s: ${typed.tip}` }];
        }
      },
      execute: async (args, exec) => {
        const record = argumentRecord2(args);
        const time = readTime(record);
        const tip = readTip(record);
        return { id: exec.callId, time, tip };
      }
    },
    {
      name: LIST_TOOL_NAME,
      description: LIST_DESCRIPTION,
      parameters: LIST_PARAMETERS,
      output: {
        schema: LIST_OUTPUT,
        render: (_args, value) => {
          const typed = value;
          const lines = typed.reminders.map((reminder) => `- ${reminder.id} ${reminder.time}s: ${reminder.tip}`);
          return [{ type: "text", text: lines.length === 0 ? "No time reminders armed." : lines.join("\n") }];
        }
      },
      execute: async (_args, exec) => {
        const state = deps.stateOf(readSession(exec));
        return {
          reminders: state.reminders.map((reminder) => ({
            id: reminder.id,
            time: secondsOf(reminder.timeMs),
            tip: reminder.tip,
            armedAt: reminder.armedAt
          }))
        };
      }
    },
    {
      name: CANCEL_TOOL_NAME,
      description: CANCEL_DESCRIPTION,
      parameters: CANCEL_PARAMETERS,
      output: {
        schema: CANCEL_OUTPUT,
        render: (_args, value) => {
          const typed = value;
          return [{ type: "text", text: typed.cancelled ? `Cancelled ${typed.id}.` : `No reminder with id ${typed.id}.` }];
        }
      },
      execute: async (args, exec) => {
        const id = readReminderId(argumentRecord2(args));
        const state = deps.stateOf(readSession(exec));
        if (!state.reminders.some((reminder) => reminder.id === id)) {
          throw new Error(
            `cancel_time_reminder found no armed reminder with id ${JSON.stringify(id)}; call ${LIST_TOOL_NAME} to see the ids currently armed, then cancel one of those.`
          );
        }
        return { cancelled: true, id };
      }
    }
  ];
}

// src/index.ts
var name = "time-reminder";
var inject = ["sessionProjections", "tools"];
var DEFAULT_MAX_REMINDERS = 20;
function normalizeMaxReminders(value) {
  if (value === void 0) return DEFAULT_MAX_REMINDERS;
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new Error(
      `maxReminders must be a positive safe integer (got ${String(value)}); omit it to keep the default of ${DEFAULT_MAX_REMINDERS}.`
    );
  }
  return value;
}
function normalizeRetrigger(value) {
  if (value === void 0) return "turn";
  if (value !== "turn" && value !== "step") {
    throw new Error(`retrigger must be "turn" or "step" (got ${JSON.stringify(value)}); omit it to read a spent reminder once per Turn.`);
  }
  return value;
}
function registerTools(ctx, projection) {
  const disposers = createReminderTools({ stateOf: (session) => projection.stateOf(session) }).map(
    (definition) => ctx.tools.register(definition)
  );
  return () => {
    for (const dispose of disposers) dispose();
  };
}
function workedMs(turnStart, state, now) {
  const openWait = state.openAsk === null ? 0 : Math.max(0, now - state.openAsk.since);
  return Math.max(0, now - turnStart - state.waitMs - openWait);
}
function dueReminders(state, retrigger, elapsed) {
  return state.reminders.filter(
    (reminder) => elapsed >= reminder.timeMs && (retrigger === "step" || !state.fired.includes(reminder.id))
  );
}
async function injectSpentReminders(event, next, deps) {
  const decision = await next();
  if (decision.kind === "reject" || event.signal?.aborted === true) return decision;
  const messages = decision.messages ?? [];
  if (messages.length === 0) return decision;
  const state = deps.stateOf(event.agent.session);
  if (state.turnStart === null) return decision;
  const now = Date.now();
  const elapsed = workedMs(state.turnStart, state, now);
  const due = dueReminders(state, deps.retrigger, elapsed);
  if (due.length === 0) return decision;
  const tips = due.map((reminder) => reminder.tip);
  const message = {
    role: "user",
    id: randomUUID(),
    content: [
      {
        type: "text",
        text: renderTimeReminder({
          elapsedMs: elapsed,
          // The tightest spent budget names the note: it is the commitment the
          // Turn overran first, and every other due tip rides along beneath it.
          timeMs: Math.min(...due.map((reminder) => reminder.timeMs)),
          tips
        })
      }
    ],
    source: {
      kind: SOURCE_KIND,
      form: "notice",
      summary: summarizeTimeReminder(tips),
      // This list is the whole reason the note is folded back: without it the
      // same tip would be appended again at every later step.
      reminderIds: due.map((reminder) => reminder.id)
    }
  };
  return { ...decision, messages: [...messages, message] };
}
async function apply(ctx, config) {
  const maxReminders = normalizeMaxReminders(config?.maxReminders);
  const retrigger = normalizeRetrigger(config?.retrigger);
  const projection = await ctx.sessionProjections.register(createReminderProjectionDefinition({ maxReminders }));
  ctx.effect(
    () => registerTools(ctx, projection),
    "dsh-time-reminder: reminder tools"
  );
  ctx.on(
    "agent/pre-step",
    (event, next) => injectSpentReminders(event, next, { stateOf: (session) => projection.stateOf(session), retrigger }),
    { prepend: true }
  );
}
export {
  apply,
  inject,
  name
};
