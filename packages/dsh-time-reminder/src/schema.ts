/**
 * Persisted state validation for the `timeReminder` projection unit.
 *
 * The registry only calls `.parse`, so a hand-written validator with that exact
 * contract keeps the package free of a runtime dependency. Validation here is
 * load-bearing rather than ceremony: the state is restored from the session log,
 * and a `pending` entry that folded back without its `tip` would arm a reminder
 * whose injection text is the string "undefined".
 */
import type { ReminderState } from "./types.ts";

/** Shape a rejection the way `.parse` callers expect, naming every failed field. */
function reject(issues: readonly string[]): never {
  throw new Error(`time reminder: ${issues.join("; ")}`);
}

/** Read a plain object, rejecting arrays and null. */
function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return undefined;
  return value as Record<string, unknown>;
}

/** Assert a non-negative safe integer. */
function assertCount(value: unknown, field: string, issues: string[]): void {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) issues.push(`${field} must be a non-negative integer`);
}

/** Assert a non-negative finite number. */
function assertTime(value: unknown, field: string, issues: string[]): void {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) issues.push(`${field} must be a non-negative finite number`);
}

/** Assert null or a non-negative finite number. */
function assertOptionalTime(value: unknown, field: string, issues: string[]): void {
  if (value !== null) assertTime(value, field, issues);
}

/** Assert a non-empty string. */
function assertText(value: unknown, field: string, issues: string[]): void {
  if (typeof value !== "string" || value === "") issues.push(`${field} must be a non-empty string`);
}

/** Assert an array, returning it for per-entry checks. */
function assertList(value: unknown, field: string, issues: string[]): readonly unknown[] | undefined {
  if (!Array.isArray(value)) {
    issues.push(`${field} must be an array`);
    return undefined;
  }
  return value as readonly unknown[];
}

/** Reject unknown fields so a renamed key never rides along silently. */
function assertNoExtras(record: Record<string, unknown>, allowed: readonly string[], shape: string, issues: string[]): void {
  const expected = new Set<string>(allowed);
  for (const key of Object.keys(record)) if (!expected.has(key)) issues.push(`${shape} must not carry extra field ${JSON.stringify(key)}`);
}

/** Fields one armed reminder carries. */
const REMINDER_FIELDS = ["id", "timeMs", "tip", "armedAt"] as const;

/** Validate one armed reminder. */
function assertReminder(value: unknown, field: string, issues: string[]): void {
  const record = asRecord(value);
  if (record === undefined) {
    issues.push(`${field} must be an object`);
    return;
  }
  assertText(record.id, `${field}.id`, issues);
  assertTime(record.timeMs, `${field}.timeMs`, issues);
  assertText(record.tip, `${field}.tip`, issues);
  assertTime(record.armedAt, `${field}.armedAt`, issues);
  assertNoExtras(record, REMINDER_FIELDS, field, issues);
}

/** Fields a set call carries; the tip is what a restored state must still hold. */
const PENDING_SET_FIELDS = ["kind", "callId", "timeMs", "tip"] as const;

/** Fields a cancel call carries. */
const PENDING_CANCEL_FIELDS = ["kind", "callId", "targetId"] as const;

/** Validate one call waiting on its result. */
function assertPending(value: unknown, field: string, issues: string[]): void {
  const record = asRecord(value);
  if (record === undefined) {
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

/** Validate one open question wait. */
function assertOpenAsk(value: unknown, field: string, issues: string[]): void {
  if (value === null) return;
  const record = asRecord(value);
  if (record === undefined) {
    issues.push(`${field} must be null or an object`);
    return;
  }
  assertText(record.callId, `${field}.callId`, issues);
  assertTime(record.since, `${field}.since`, issues);
  assertNoExtras(record, ["callId", "since"], field, issues);
}

/** Validate the armed reminders list. */
function assertReminders(value: unknown, issues: string[]): void {
  const list = assertList(value, "reminders", issues);
  if (list === undefined) return;
  list.forEach((entry, index) => assertReminder(entry, `reminders[${index}]`, issues));
}

/** Validate the pending call list. */
function assertPendingList(value: unknown, issues: string[]): void {
  const list = assertList(value, "pending", issues);
  if (list === undefined) return;
  list.forEach((entry, index) => assertPending(entry, `pending[${index}]`, issues));
}

/** Validate the per-turn injection ledger. */
function assertFired(value: unknown, issues: string[]): void {
  const list = assertList(value, "fired", issues);
  if (list === undefined) return;
  list.forEach((entry, index) => assertText(entry, `fired[${index}]`, issues));
}

/** Every field the persisted state carries. */
const STATE_FIELDS = ["inheritedEventCount", "reminders", "pending", "turn", "turnStart", "waitMs", "openAsk", "fired"] as const;

/** Validate the persisted fold state. */
export const reminderStateSchema = {
  parse(value: unknown): ReminderState {
    const issues: string[] = [];
    const record = asRecord(value);
    if (record === undefined) reject(["state must be an object"]);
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
    return value as ReminderState;
  },
};

/** Build the fold's zero state for one session. */
export function createReminderState(inheritedEventCount = 0): ReminderState {
  return {
    inheritedEventCount,
    reminders: [],
    pending: [],
    turn: 0,
    turnStart: null,
    waitMs: 0,
    openAsk: null,
    fired: [],
  };
}
