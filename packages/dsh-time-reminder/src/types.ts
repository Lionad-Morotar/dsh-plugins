/**
 * What the fold remembers between events.
 *
 * The state is deliberately small and flat: the host restores it from the
 * session log on every open, so every field has to be reconstructible from
 * committed events alone. Nothing here is derived for display; the client half
 * and the tools read this shape directly.
 *
 * Two clocks live side by side. `reminders` is session-scoped and survives Turn
 * boundaries, because a budget the agent promised is not scoped to the Turn it
 * was promised in. `turnStart` and `waitMs` are Turn-scoped and are wiped on
 * both `turn/start` and `turn/end`.
 */

/** One armed reminder. */
export interface Reminder {
  /** The identity of the `set_time_reminder` call that armed it. */
  readonly id: string;
  /**
   * Threshold in milliseconds, counted inside each Turn from that Turn's
   * `turn/start`.
   *
   * Not from `armedAt`: a budget armed mid-Turn is already spending against the
   * Turn that armed it, and anchoring on the arming instant would restart the
   * clock on that Turn and postpone the note on every Turn after it.
   */
  readonly timeMs: number;
  /** The text injected once the threshold is crossed. */
  readonly tip: string;
  /**
   * Instant the arming result was committed.
   *
   * A record of when the budget was set, never the start of the clock it is
   * measured against, so nothing may anchor the budget on it.
   */
  readonly armedAt: number;
}

/** A set call whose result has not landed yet. */
export interface PendingSet {
  readonly kind: "set";
  /** The call awaiting its result. */
  readonly callId: string;
  /** Threshold the call asked for, kept so the result needs no reparse. */
  readonly timeMs: number;
  readonly tip: string;
}

/** A cancel call whose result has not landed yet. */
export interface PendingCancel {
  readonly kind: "cancel";
  readonly callId: string;
  /** The reminder id the call is cancelling. */
  readonly targetId: string;
}

/** A tool call whose result has not landed yet. */
export type PendingToolCall = PendingSet | PendingCancel;

/** A foreground wait on a human that no result has closed yet. */
export interface OpenAsk {
  readonly callId: string;
  /** Instant the question was asked, which is where the wait is measured from. */
  readonly since: number;
}

/** The fold state. */
export interface ReminderState {
  /** Events below this seq belong to a fork parent and are skipped. */
  readonly inheritedEventCount: number;
  /** Armed reminders, oldest first, so eviction can drop from the head. */
  readonly reminders: readonly Reminder[];
  /** Calls waiting on a result, in call order. */
  readonly pending: readonly PendingToolCall[];
  /** The most recent `turn/start` number, 0 before the first one. */
  readonly turn: number;
  /** Instant the open Turn started, or null between Turns. */
  readonly turnStart: number | null;
  /** Foreground question wait already settled inside the open Turn. */
  readonly waitMs: number;
  /** The question currently blocking the Turn, or null while it runs. */
  readonly openAsk: OpenAsk | null;
  /**
   * Reminders already injected inside the open Turn.
   *
   * This is what keeps one Turn from repeating the same tip at every step: the
   * injection step skips ids that are already listed here.
   */
  readonly fired: readonly string[];
}

/** Fold configuration. */
export interface ReminderProjectionConfig {
  /**
   * How many reminders stay armed at once.
   *
   * Reminders are a nudge, not a ledger, and an unbounded list would inflate
   * every projection update shipped to the client.
   */
  readonly maxReminders: number;
}
