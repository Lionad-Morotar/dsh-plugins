/**
 * The text of one injected note, and the identity that keeps it from repeating.
 *
 * The note is a message the model asked to receive, and the wording carries that
 * framing: it reports a spent budget without claiming to have stopped anything,
 * because nothing stops. Rendering lives apart from the injection step so one
 * module decides who gets a note and this one decides what it says.
 *
 * The closing tag is escaped because the tip is free text the model itself chose:
 * an unescaped `</system-reminder` inside a tip would end the block early and let
 * the remainder read as ordinary conversation. Only that sequence is escaped, so
 * the model reads its own words back unchanged.
 *
 * @module dsh-time-reminder/render
 */

/** The `source.kind` stamped on injected notes; the fold reads it back to record what fired. */
export const SOURCE_KIND = "time-reminder";

/** Longest summary a notice may carry, counted in characters rather than UTF-16 units. */
const MAX_SUMMARY_CHARS = 120;

/** The closing tag a tip must never smuggle into the block. */
const CLOSING_TAG = "</system-reminder";

/** What the note is rendered from. */
export interface TimeReminderRenderInput {
  /** Worked time in the open Turn, already net of question waits. */
  readonly elapsedMs: number;
  /** The tightest spent budget among the reminders this note covers. */
  readonly timeMs: number;
  /** The tips to read back, in arming order. */
  readonly tips: readonly string[];
}

/**
 * Format a span as whole seconds, or as minutes and seconds.
 *
 * The two units are the ones a budget is committed in. A span past an hour reads
 * as more minutes on purpose: the sentence is about one Turn, and `132m 7s` is
 * the same fact as `2h 12m 7s` without a third unit to parse.
 * @param ms - the span, clamped at zero because a wall clock can step backwards.
 * @returns a short human-readable span.
 */
export function formatDuration(ms: number): string {
  const totalSeconds = Number.isFinite(ms) ? Math.floor(Math.max(0, ms) / 1000) : 0;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes === 0 ? `${seconds}s` : `${minutes}m ${seconds}s`;
}

/** Keep a tip from terminating the reminder block early. */
function escapeTip(tip: string): string {
  return tip.split(CLOSING_TAG).join("<\\/system-reminder");
}

/**
 * Render one injected note.
 * @param input - the worked span, the spent budget and the tips to read back.
 * @returns the note body, wrapped in the block the model recognizes.
 */
export function renderTimeReminder(input: TimeReminderRenderInput): string {
  const lines = [
    "<system-reminder>",
    `Time budget reminder you set yourself: this turn has run ${formatDuration(input.elapsedMs)} against the ${formatDuration(input.timeMs)} you committed to. Nothing is blocked and no work was stopped; this note exists so you can decide for yourself.`,
  ];
  if (input.tips.length > 0) {
    lines.push(`Your note to yourself: ${escapeTip(input.tips[0] ?? "")}`);
    for (const tip of input.tips.slice(1)) lines.push(escapeTip(tip));
  }
  lines.push("</system-reminder>");
  return lines.join("\n");
}

/**
 * Summarize the tips for the message list, on one line and within budget.
 *
 * The summary is the only part of a notice a client may render outside the
 * conversation body, so it has to survive being put on one line: whitespace runs
 * collapse rather than letting a tip's own line breaks split the notice in two.
 * @param tips - the tips the note covers.
 * @returns a single-line summary, truncated with an ellipsis past 120 characters.
 */
export function summarizeTimeReminder(tips: readonly string[]): string {
  const text = tips
    .map((tip) => tip.replace(/\s+/gu, " ").trim())
    .filter((tip) => tip !== "")
    .join("; ");
  if (text === "") return "Time budget reached.";
  const characters = [...text];
  if (characters.length <= MAX_SUMMARY_CHARS) return text;
  return `${characters.slice(0, MAX_SUMMARY_CHARS - 1).join("").trimEnd()}…`;
}
