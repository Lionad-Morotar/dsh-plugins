/**
 * The scheduled-continue action.
 *
 * A delayed resume is a host task, not a timer this plugin owns: only the host
 * survives a restart and shows the task in its Automation page. This module
 * therefore stops at building and submitting one create request, with the
 * host's own field spellings left visible rather than normalised away.
 */
import { CONTINUE_MESSAGE } from "./continue-turn.ts";

/**
 * The shape `schedule/create` accepts.
 *
 * `timing.after_seconds` is snake_case while `target.sessionId` is camelCase;
 * they come from different layers of the host schema, and normalising either
 * one would silently produce a rejected request.
 */
export interface ScheduleCreateRequestLike {
  readonly title: string;
  readonly prompt: string;
  readonly timing: {
    readonly kind: "after";
    readonly after_seconds: number;
  };
  readonly target: {
    readonly kind: "session";
    readonly sessionId: string;
  };
}

/**
 * Convert the panel's hours and minutes into a one-shot delay.
 *
 * Input comes from number fields, so a non-finite or negative value is a field
 * the user has not finished filling in rather than an error to report. Zero is
 * rejected because the immediate continue already has its own button.
 * @returns seconds, or null when the entry cannot describe a delay.
 */
export function delaySecondsOf(hours: number, minutes: number): number | null {
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  if (hours < 0 || minutes < 0) return null;
  const seconds = hours * 3600 + minutes * 60;
  return seconds > 0 ? seconds : null;
}

/**
 * Build the one-shot task that sends continue into this session later.
 *
 * `prompt` is the message the host will deliver, not a description of the task;
 * `title` is what the Automation page shows. Reusing the manual button's word
 * keeps the model receiving one spelling of a resume instruction.
 */
export function buildScheduleRequest(
  sessionId: string,
  delaySeconds: number,
  title: string,
): ScheduleCreateRequestLike {
  return {
    title,
    prompt: CONTINUE_MESSAGE,
    timing: { kind: "after", after_seconds: delaySeconds },
    target: { kind: "session", sessionId },
  };
}

/** The host face this action needs; the rest of the remote is not ours to model. */
export interface ScheduleRemoteLike {
  create(request: ScheduleCreateRequestLike): Promise<unknown>;
}

/** A resolved RemoteResult can still mean no task was created. */
function refused(result: unknown): boolean {
  return typeof result === "object" && result !== null && "ok" in result && (result as { ok?: unknown }).ok === false;
}

/** Host errors are not guaranteed to be Error instances, so keep their readable part only. */
function reasonOf(value: unknown): string {
  if (value instanceof Error && value.message.trim()) return value.message;
  if (typeof value === "string" && value.trim()) return value;
  return "宿主未给出原因";
}

/**
 * Ask the host to create the delayed resume task.
 *
 * The host can refuse either by rejecting or by resolving with a failed
 * RemoteResult; both mean no task exists, and the panel has to say so. Every
 * failure is a rejection rather than a synchronous throw, because the caller
 * awaits this inside a click handler. The error text is Chinese because it is
 * shown verbatim in the panel's alert, not translated by the host.
 */
export async function submitScheduledContinue(
  remote: ScheduleRemoteLike,
  sessionId: string,
  delaySeconds: number,
  title: string,
): Promise<void> {
  const request = buildScheduleRequest(sessionId, delaySeconds, title);
  let result: unknown;
  try {
    result = await remote.create(request);
  } catch (error) {
    throw new Error(`定时继续创建失败：${reasonOf(error)}`);
  }
  if (refused(result)) {
    throw new Error(`定时继续创建失败：${reasonOf((result as { error?: unknown }).error)}`);
  }
}
