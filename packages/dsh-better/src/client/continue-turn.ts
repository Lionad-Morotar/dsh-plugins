/**
 * The "continue this turn" offer: its identity and the one decision behind it.
 *
 * A turn that was cut short leaves the conversation in a state the shell has no
 * affordance for. The host paints the turn's own row as 已停止 and offers no way
 * back, so resuming means typing "continue" into the composer by hand. This
 * module owns the two facts such an affordance needs and nothing else: where it
 * sits, and when it is honest to show it. Rendering lives in the component slice.
 *
 * Kept free of React and of host types on purpose. The decision is the part
 * worth asserting on its own, and a plain structural input lets the component
 * pass whatever the projection hands it without importing the projection.
 */

/** The user message the button sends. One spelling, so the copy cannot drift. */
export const CONTINUE_MESSAGE = "continue";

/** The turn tail slot: one row under the last turn, where the stop notice lands. */
export const CONTINUE_SLOT = "conversation.chat.turnTail";

/**
 * Slot entry id.
 *
 * Distinct from the cost meter's `cost-meter-turn` because both are mounted in
 * the same slot; a shared id would have one silently replace the other.
 */
export const CONTINUE_ID = "better-continue";

/** Order within the slot, after the cost meter at 10. */
export const CONTINUE_ORDER = 20;

/**
 * The turn-end reasons the host itself paints as 已停止.
 *
 * `aborted` is a live turn the harness cancelled: the user's stop, a parent
 * session or hook cancelling it, or the host disposing the session before the
 * turn finished. `interrupted` is a turn the DSH process never closed and
 * recovery appended a closer for afterwards. The host's turn-process row labels
 * exactly those two 已停止 (`aborted || interrupted`) and nothing else, so this
 * set is that same decision read from the outside.
 */
const STOPPED_REASON_KINDS: ReadonlySet<string> = new Set(["aborted", "interrupted"]);

/**
 * Failures caused by an allowance that replenishes on its own.
 *
 * The host's LLM failures carry a stable machine code for routing, and its
 * quota notice and retry policy agree on these three. The human-readable part
 * of a failure is provider prose that changes without notice, so the code is
 * the only safe discriminator. A turn ending on one of these is resumable in
 * the same sense as a stop, except that the user may need to wait first.
 */
export const CONTINUE_QUOTA_CODES: ReadonlySet<string> = new Set([
  "RATE_LIMIT",
  "QUOTA",
  "ACCOUNT_QUOTA",
]);

/**
 * What the decision reads.
 *
 * `end` is the turn's closing event, and its absence is meaningful rather than
 * a gap: a turn still running has no end, and offering to continue it would
 * queue a message behind work that is already happening.
 */
export interface ContinueOfferInput {
  /**
   * 本轮收尾事件的数据；undefined 表示这一轮还没收尾（仍在跑）。
   *
   * `aborted` 的收尾在 `reason.reason` 里还带一层取消原因
   * （`user` / `parent` / `hook` / `disposed` / `legacy`）。这里把它建模出来只是
   * 为了让调用方可以原样转交宿主给的值，判定刻意不读它：宿主画「已停止」时也
   * 不区分这些原因。
   */
  readonly end:
    | {
        readonly reason?:
          | {
              readonly kind?: string;
              readonly reason?: { readonly kind?: string } | undefined;
              /**
               * The failure the step ended on. The message is carried because
               * some providers name their allowance reset only in prose, and
               * this is the only place a turn-ending failure survives.
               */
              readonly error?: ContinueFailureLike | undefined;
            }
          | undefined;
      }
    | undefined;
  /**
   * 这一轮是不是会话的最后一轮。
   *
   * 早先的轮次也有收尾事件，但「继续」总是把消息发到会话末尾，所以历史行不画。
   */
  readonly latest: boolean;
}

/**
 * The two endings a person can resume.
 *
 * - a reason the host itself paints as 已停止 (`aborted` or `interrupted`), so
 *   the button and that row can never disagree;
 * - a failure on an allowance code (`RATE_LIMIT` / `QUOTA` / `ACCOUNT_QUOTA`),
 *   which the host does not label as a stop but which recovers on its own.
 *
 * Every other reason (`completed`, `blocked`, `max-tokens`, `forked`, or an
 * error whose code is not one of those) is a turn that reached its own
 * conclusion; continuing it would be a new request, not a resume.
 * @param end - the turn's closing event data, absent while it still runs.
 * @returns true when the ending is one the user can pick up again.
 */
export function isResumableEnd(end: ContinueOfferInput["end"]): boolean {
  const reason = end?.reason;
  const kind = reason?.kind;
  if (kind !== undefined && STOPPED_REASON_KINDS.has(kind)) return true;
  const code = reason?.error?.code;
  return kind === "error" && typeof code === "string" && CONTINUE_QUOTA_CODES.has(code);
}

/**
 * Whether the row should be drawn at all.
 *
 * Two questions and only two: is this ending one a person can resume, and is
 * this the turn the conversation ends on. A queued or in-flight submission is
 * not a reason to hide the row — the surface disables it instead, because a
 * button that vanishes while the user is looking at a failed turn reads as a
 * missing feature and nothing on screen explains it.
 * @param input - the closing event and the row's position in the timeline.
 * @returns true when the row belongs under this turn.
 */
export function shouldOfferContinue(input: ContinueOfferInput): boolean {
  return isResumableEnd(input.end) && input.latest;
}

/**
 * How long the provider suggests waiting before a quota turn can resume.
 *
 * The hint arrives in milliseconds, while the schedule UI works in whole
 * minutes. Rounding up keeps the resume behind the allowance's reset instead
 * of a moment before it, and a floor of one minute avoids queueing a second
 * failure into the same exhausted window. A missing or unusable hint means the
 * caller must ask the user rather than invent a number.
 * @param end - the turn's closing event.
 * @returns whole seconds, or null when the provider gave no usable hint.
 */
export function quotaRetrySeconds(end: ContinueOfferInput["end"]): number | null {
  const ms = end?.reason?.error?.providerRetryAfterMs;
  if (typeof ms !== "number" || !Number.isFinite(ms)) return null;
  return wholeMinuteSeconds(ms);
}

/**
 * How far ahead a reset notice may point and still count as a quota hint.
 *
 * Allowance windows are hours long, so a week is far past anything a provider
 * means by "resets at". The bound is not decoration: a message that happens to
 * carry an unrelated far-future date would otherwise prefill a delay nobody can
 * use, and the field the user reads would look authoritative.
 */
const MAX_SUGGESTED_HORIZON_MS = 7 * 24 * 60 * 60 * 1_000;

/** Milliseconds rounded up to whole minutes, floored at one minute. */
function wholeMinuteSeconds(ms: number): number {
  return Math.max(1, Math.ceil(ms / 60_000)) * 60;
}

/** A `YYYY-MM-DD HH:mm` (or `T`, with optional seconds) stamp, nothing looser. */
const RESET_INSTANT = /(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/u;

/**
 * A bare clock time with a UTC offset, the shape some providers write instead.
 *
 * Codex states its allowance this way: `not asked again before 04:17 UTC+8`.
 * There is no date, so it can only mean the next time that clock reads that
 * value, which the caller resolves against now.
 */
const RESET_CLOCK_WITH_OFFSET = /before\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*UTC([+-]\d{1,2})(?::?(\d{2}))?/iu;

/**
 * The instant a failure message names, read as this machine's local time.
 *
 * Providers that replenish an allowance on a clock write the reset moment into
 * the prose, because the structured `providerRetryAfterMs` hint is optional and
 * several of them leave it out. These numbers are only ever used to prefill a
 * delay the user can edit, never to decide whether a turn is resumable, so
 * reading the prose here does not loosen the code-based judgement below.
 * Impossible calendar values are rejected rather than normalised: `Date` rolls
 * 2026-13-45 into the next year without complaining, which would fabricate a
 * delay out of a malformed notice.
 * @param message - the failure's human-readable text.
 * @returns epoch milliseconds, or null when the text names no usable instant.
 */
/**
 * The next instant one offset's wall clock reads the given time.
 *
 * Offsets are fixed-width (`UTC+8`), so the current calendar date is read in
 * that offset and the candidate is built from it directly. A time already
 * passed today belongs to tomorrow, which is the only reading that matches
 * "not asked again before".
 * @param now - the instant to resolve against.
 * @param match - the offset pattern's groups.
 * @returns epoch milliseconds, or null when the groups are unusable.
 */
function nextClockInstant(now: number, match: RegExpExecArray): number | null {
  const [, hour, minute, second, offsetHour, offsetMinute] = match;
  if (hour === undefined || minute === undefined || offsetHour === undefined) return null;
  const h = Number(hour);
  const mi = Number(minute);
  const s = Number(second ?? "0");
  const sign = offsetHour.startsWith("-") ? -1 : 1;
  const offset = sign * (Math.abs(Number(offsetHour)) * 60 + Number(offsetMinute ?? "0"));
  if (h > 23 || mi > 59 || s > 59 || Math.abs(offset) > 14 * 60) return null;
  const shifted = new Date(now + offset * 60_000);
  const year = shifted.getUTCFullYear();
  const month = shifted.getUTCMonth();
  const day = shifted.getUTCDate();
  const candidate = Date.UTC(year, month, day, h, mi, s) - offset * 60_000;
  return candidate > now ? candidate : candidate + 24 * 60 * 60 * 1_000;
}

/** The instant a failure names, in whichever of the two shapes it uses. */
function resetInstantOf(message: string | undefined, now: number): number | null {
  if (typeof message !== "string") return null;
  const clock = RESET_CLOCK_WITH_OFFSET.exec(message);
  if (clock !== null) return nextClockInstant(now, clock);
  const match = RESET_INSTANT.exec(message);
  if (match === null) return null;
  const [, year, month, day, hour, minute, second] = match;
  if (
    year === undefined ||
    month === undefined ||
    day === undefined ||
    hour === undefined ||
    minute === undefined
  ) {
    return null;
  }
  const parts = [year, month, day, hour, minute, second ?? "0"].map(Number);
  const [y, mo, d, h, mi, s] = parts;
  if (y === undefined || mo === undefined || d === undefined || h === undefined || mi === undefined || s === undefined) {
    return null;
  }
  const instant = new Date(y, mo - 1, d, h, mi, s);
  const roundTrips =
    instant.getFullYear() === y &&
    instant.getMonth() === mo - 1 &&
    instant.getDate() === d &&
    instant.getHours() === h &&
    instant.getMinutes() === mi &&
    instant.getSeconds() === s;
  return roundTrips ? instant.getTime() : null;
}

/** One failed model request, as the host's retry node publishes it. */
export interface ContinueRetryAttemptLike {
  readonly failure?:
    | {
        readonly code?: string | undefined;
        readonly message?: string | undefined;
        readonly providerRetryAfterMs?: number | undefined;
      }
    | undefined;
}

/** One retry chain: the attempts accumulated under a single retry identity. */
export interface ContinueRetryChainLike {
  readonly attempts?: readonly ContinueRetryAttemptLike[] | undefined;
}

/** The last attempt made in the freshest chain, or undefined when there is none. */
function lastAttemptOf(chains: readonly ContinueRetryChainLike[] | undefined): ContinueRetryAttemptLike | undefined {
  if (chains === undefined) return undefined;
  for (let index = chains.length - 1; index >= 0; index -= 1) {
    const attempts = chains[index]?.attempts;
    if (attempts === undefined || attempts.length === 0) continue;
    return attempts[attempts.length - 1];
  }
  return undefined;
}

/** The failure facts both sources expose: a code, a message, an optional hint. */
export interface ContinueFailureLike {
  readonly code?: string | undefined;
  readonly message?: string | undefined;
  readonly providerRetryAfterMs?: number | undefined;
}

/**
 * How long to wait before a turn that failed on an allowance can resume.
 *
 * The decision to offer a continue is code-based; this only answers how far
 * ahead to prefill the delay. It reads the provider's hint first, then the
 * instant its prose names, and gives up rather than guessing when neither is
 * usable. A code that is not an allowance failure has nothing to wait for.
 * @param failure - the failed request's code, message, and optional hint.
 * @param now - the instant to measure a reset notice against.
 * @returns whole seconds, or null when the failure offers no usable wait.
 */
export function suggestedRetrySecondsFromFailure(
  failure: ContinueFailureLike | undefined,
  now: number,
): number | null {
  const code = failure?.code;
  if (typeof code !== "string" || !CONTINUE_QUOTA_CODES.has(code)) return null;
  const hint = failure?.providerRetryAfterMs;
  if (typeof hint === "number" && Number.isFinite(hint)) return wholeMinuteSeconds(hint);
  const reset = resetInstantOf(failure?.message, now);
  if (reset === null) return null;
  const wait = reset - now;
  if (wait <= 0 || wait > MAX_SUGGESTED_HORIZON_MS) return null;
  return wholeMinuteSeconds(wait);
}

/**
 * How long to wait before a stopped turn can resume, read from its retries.
 *
 * A turn the user stopped while a quota retry was pending ends as `aborted`,
 * not as `error`, so its closing event carries no failure at all; the allowance
 * evidence lives in the retry chain instead. The chain must end on a quota code
 * for this to answer, because a turn that recovered from an earlier quota
 * failure and then stopped for another reason has nothing to wait for.
 * @param chains - one turn's retry chains, in anchor order.
 * @param now - the instant to measure a reset notice against.
 * @returns whole seconds, or null when the chain offers no usable wait.
 */
export function suggestedRetrySeconds(
  chains: readonly ContinueRetryChainLike[] | undefined,
  now: number,
): number | null {
  return suggestedRetrySecondsFromFailure(lastAttemptOf(chains)?.failure, now);
}
