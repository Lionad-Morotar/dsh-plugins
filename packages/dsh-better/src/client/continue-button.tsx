/**
 * The continue button under a stopped turn.
 *
 * A turn the harness cancelled or the process never finished leaves the
 * conversation in a state the shell has no affordance for: it paints a stopped
 * label and offers no way back, so resuming means typing "continue" into the
 * composer by hand. This is that affordance, and the decision behind it lives in
 * `continue-turn.ts` so it can be asserted without a renderer.
 *
 * Everything it needs arrives as a prop rather than through an import. The slot
 * hands a turn-tail entry the owner's position value plus the standard kit, and
 * reading the host's real hooks here would make this component untestable and
 * would couple it to a package it does not depend on. A missing prop is therefore
 * a normal state, not a bug: the host may not offer that seam at all, and a row
 * that disappears is better than a row that throws.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";

import { messageInFlight } from "./composer-phase.ts";
import { delaySecondsOf } from "./continue-schedule.ts";
import {
  quotaRetrySeconds,
  shouldOfferContinue,
  suggestedRetrySeconds,
  suggestedRetrySecondsFromFailure,
  type ContinueOfferInput,
  type ContinueRetryChainLike,
} from "./continue-turn.ts";
import {
  CONTINUE_BUTTON_CLASS,
  CONTINUE_BUTTON_STANDALONE_CLASS,
  CONTINUE_CONTAINER_CLASS,
  CONTINUE_ERROR_CLASS,
  CONTINUE_MENU_CLASS,
  CONTINUE_SCHEDULE_ACTION_CLASS,
  CONTINUE_SCHEDULE_ACTIONS_CLASS,
  CONTINUE_SCHEDULE_ERROR_CLASS,
  CONTINUE_SCHEDULE_FIELD_CLASS,
  CONTINUE_SCHEDULE_FIELDS_CLASS,
  CONTINUE_SCHEDULE_INPUT_CLASS,
  CONTINUE_SCHEDULE_PANEL_CLASS,
  CONTINUE_SCHEDULE_STATUS_CLASS,
} from "./continue-styles.ts";

/** The slot entry's translator, bound to this package's namespace. */
export type ContinueTranslate = (key: string, params?: Record<string, unknown>) => string;

/** One turn's closing event data, as the host writes it into `turn/end`. */
export type ContinueTurnEnd = NonNullable<ContinueTurnLike["end"]>["data"];

/** The owner's position value for one turn, as the slot passes it. */
export interface ContinueTurnLike {
  /** The turn number this row belongs to. */
  readonly turn: number;
  /** The turn's closing event, absent while the turn is still running. */
  readonly end?: { readonly data?: ContinueOfferInput["end"] | undefined } | undefined;
}

/**
 * The chat snapshot this component reads.
 *
 * Only the turn order is needed: "is this the last turn" is a question about the
 * conversation, and the turn's own prop cannot answer it, because a stale row can
 * outlive its position.
 */
export interface ContinueChatSnapshotLike {
  readonly timeline: { readonly turnOrder: readonly number[] };
  /**
   * The chat node store, read for one turn's retry chains.
   *
   * Optional because the host owns this seam: an older build without the store
   * leaves the suggestion absent and every other part of the row intact.
   */
  readonly nodes?: ContinueChatNodesLike | undefined;
}

/** The host's retry-chain reader for one turn, as this component consumes it. */
export interface ContinueChatNodesLike {
  readonly turnDataSource?:
    | ((turn: number, kind: string) => { readonly getSnapshot: () => readonly ContinueRetryChainLike[]; readonly subscribe: (listener: () => void) => () => void })
    | undefined;
}

/** The node kind the host publishes one turn's failed model requests under. */
const RETRY_NODE_KIND = "model-retry";

/** No chains: the answer for a host that offers no node store, or no turn yet. */
const NO_RETRY_CHAINS: readonly ContinueRetryChainLike[] = [];


/** The session snapshot this component reads: anything still unsettled. */
export interface ContinueSessionSnapshotLike {
  readonly pendingSubmissions?: readonly unknown[];
}

/** The composer snapshot this component reads: only the submit phase. */
export interface ContinueInputSnapshotLike {
  readonly phase?: string | undefined;
}

/** Everything the slot hands this entry that it reads. */
export interface ContinueButtonProps {
  /** The owner's turn location, including its closing event. */
  readonly turn?: ContinueTurnLike | undefined;
  /** The standard kit's current session id. */
  readonly sessionId?: string | undefined;
  /** The standard kit's chat snapshot selector. */
  readonly useChat?: ((select: (snapshot: ContinueChatSnapshotLike) => unknown) => unknown) | undefined;
  /** The standard kit's session snapshot selector, used to read unsettled submissions. */
  readonly useSession?: ((select: (snapshot: ContinueSessionSnapshotLike) => unknown) => unknown) | undefined;
  /**
   * The standard kit's composer selector.
   *
   * The host's pending submissions are published only after acceptance, so the
   * window before acceptance is invisible there; phase is the only face that can
   * see it. Older hosts may omit this seam, which leaves the pending list as the
   * sole guard.
   */
  readonly useInput?: ((select: (snapshot: ContinueInputSnapshotLike) => unknown) => unknown) | undefined;
  /** The standard kit's translator, bound to this package's namespace. */
  readonly t?: ContinueTranslate | undefined;
  /** Injected send action; its absence hides the whole row. */
  readonly submitContinue?: ((sessionId: string) => Promise<void>) | undefined;
  /** Injected host-schedule action; its absence hides the dropdown. */
  readonly scheduleContinue?: ((sessionId: string, delaySeconds: number) => Promise<void>) | undefined;
  /** Whole seconds the provider suggests waiting before a quota turn can resume. */
  readonly retryAfterSeconds?: number | null;
}

/** One controlled face of the delayed-resume form, with its product defaults. */
export interface ContinueSchedulePanelProps {
  readonly t: ContinueTranslate;
  readonly hours?: number;
  readonly minutes?: number;
  readonly retryAfterSeconds?: number | null;
  readonly busy?: boolean;
  readonly error?: string | null;
  readonly onHoursChange?: (hours: number) => void;
  readonly onMinutesChange?: (minutes: number) => void;
  readonly onSubmit?: () => void;
  readonly onRetryAfter?: () => void;
}

/**
 * The text of a failed send.
 *
 * Anything can be thrown, and a rejection with no message would otherwise render
 * an empty alert that reads as a layout bug rather than a failure.
 * @param error - whatever the send rejected with.
 * @returns the message to show.
 */
export function continueFailureText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/**
 * Whether the given turn is the conversation's last.
 *
 * The turn order is the authority, not the row's own number: a row can be
 * re-rendered after the conversation moved on, and offering to continue a turn
 * the user has already scrolled past would append to the wrong place.
 * @param turnOrder - the timeline's turn numbers, oldest first.
 * @param turn - the turn this row belongs to.
 * @returns true when the row is the last turn in the timeline.
 */
function isLatestTurn(turnOrder: readonly number[], turn: number): boolean {
  return turnOrder.length > 0 && turnOrder[turnOrder.length - 1] === turn;
}

/**
 * Read one snapshot without a host hook, for hosts that hand none.
 * @returns always undefined.
 */
function noSnapshot(): undefined {
  return undefined;
}

/** Number fields report an unfinished edit as an empty string, not as zero. */
function numberOf(raw: string): number {
  return raw.trim() === "" ? Number.NaN : Number(raw);
}

/**
 * The delayed-resume form, drawn from props alone.
 *
 * Keeping it free of state and effects makes the whole panel statically
 * renderable; the entry owns the form's values so the same component can be
 * asserted without a document and reused inside the split button.
 */
export function ContinueSchedulePanel({
  t,
  hours = 1,
  minutes = 0,
  retryAfterSeconds = null,
  busy = false,
  error = null,
  onHoursChange = () => undefined,
  onMinutesChange = () => undefined,
  onSubmit = () => undefined,
  onRetryAfter = () => undefined,
}: ContinueSchedulePanelProps): ReactNode {
  const suggested =
    typeof retryAfterSeconds === "number" && Number.isFinite(retryAfterSeconds) && retryAfterSeconds > 0
      ? retryAfterSeconds
      : null;
  return (
    <div
      className={CONTINUE_SCHEDULE_PANEL_CLASS}
      data-testid="better-continue-schedule"
      role="group"
      aria-label={t("continue.schedule")}
    >
      <div className={CONTINUE_SCHEDULE_FIELDS_CLASS}>
        <label className={CONTINUE_SCHEDULE_FIELD_CLASS}>
          <span>{t("continue.hours")}</span>
          <input
            className={CONTINUE_SCHEDULE_INPUT_CLASS}
            data-testid="better-continue-hours"
            type="number"
            min="0"
            step="1"
            value={hours}
            aria-label={t("continue.hours")}
            onChange={event => onHoursChange(numberOf(event.currentTarget.value))}
          />
        </label>
        <label className={CONTINUE_SCHEDULE_FIELD_CLASS}>
          <span>{t("continue.minutes")}</span>
          <input
            className={CONTINUE_SCHEDULE_INPUT_CLASS}
            data-testid="better-continue-minutes"
            type="number"
            min="0"
            step="1"
            value={minutes}
            aria-label={t("continue.minutes")}
            onChange={event => onMinutesChange(numberOf(event.currentTarget.value))}
          />
        </label>
      </div>
      <div className={CONTINUE_SCHEDULE_ACTIONS_CLASS}>
        <button
          type="button"
          className={CONTINUE_SCHEDULE_ACTION_CLASS}
          data-testid="better-continue-schedule-submit"
          disabled={busy}
          onClick={onSubmit}
        >
          {busy ? t("continue.scheduling") : t("continue.set")}
        </button>
        {suggested === null ? null : (
          <button
            type="button"
            className={CONTINUE_SCHEDULE_ACTION_CLASS}
            data-testid="better-continue-retry-after"
            disabled={busy}
            onClick={onRetryAfter}
          >
            {t("continue.retryAfter")}
          </button>
        )}
      </div>
      {error === null ? null : (
        <span className={CONTINUE_SCHEDULE_ERROR_CLASS} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

/**
 * The delay the dropdown should prefill, or null when nothing is worth offering.
 *
 * Three sources, freshest first: the injected reading of the owner's closing
 * event, the closing event this row can read itself, then the retry chain (a
 * turn the user stopped while a quota retry was pending closes as `aborted` and
 * carries the failure only in that chain). The provider's own millisecond hint
 * wins over its prose, and the prose is parsed in two shapes.
 *
 * Every read is fenced. The suggestion is a convenience on top of the button, so
 * a host that writes its failure differently must cost this row, not the row.
 * @param end - the turn's closing event data.
 * @param chains - the turn's retry chains, or the empty list.
 * @param injected - the owner's own reading of the same fact, when it has one.
 * @returns whole seconds to prefill, or null.
 */
function suggestionOf(
  end: ContinueTurnEnd | undefined,
  chains: readonly ContinueRetryChainLike[],
  injected: number | null | undefined,
): number | null {
  const read = (): number | null =>
    injected ??
    quotaRetrySeconds(end) ??
    suggestedRetrySecondsFromFailure(end?.reason?.error, Date.now()) ??
    suggestedRetrySeconds(chains, Date.now());
  let waiting: number | null;
  try {
    waiting = read();
  } catch {
    return null;
  }
  return typeof waiting === "number" && Number.isFinite(waiting) && waiting > 0 ? waiting : null;
}

/**
 * The turn-tail entry.
 *
 * All three selectors and every hook are called before any early return. React
 * requires the same hooks in the same order on every render, and this component
 * returns null for most of the states it can be in, so a conditional call would
 * break the moment the host's state changed between two renders of the same row.
 * @param props - the turn's position, the injected kit, and both send actions.
 * @returns the split button, or null when continuing is not on offer.
 */
export function ContinueButton({
  turn,
  sessionId,
  useChat,
  useSession,
  useInput,
  t,
  submitContinue,
  scheduleContinue,
  retryAfterSeconds,
}: ContinueButtonProps): ReactNode {
  const readChat = useChat ?? noSnapshot;
  const readSession = useSession ?? noSnapshot;
  const readInput = useInput ?? noSnapshot;
  const chat = readChat(select => select) as ContinueChatSnapshotLike | undefined;
  const session = readSession(select => select) as ContinueSessionSnapshotLike | undefined;
  // Read on every render, not only when the send is clicked: the composer
  // publishes `sending` the moment the user presses Enter, which is the one
  // update that can take this row away before the host accepts the message.
  const composer = readInput(select => select) as ContinueInputSnapshotLike | undefined;

  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [hours, setHours] = useState(1);
  const [minutes, setMinutes] = useState(0);
  const [scheduling, setScheduling] = useState(false);
  const [scheduleError, setScheduleError] = useState<string | null>(null);
  const [scheduled, setScheduled] = useState(false);
  const root = useRef<HTMLDivElement | null>(null);
  // A turn the user stopped while a quota retry was pending ends as `aborted`,
  // so its closing event carries no failure; the allowance evidence is in the
  // retry chain instead. Read it during render rather than subscribing: the
  // host publishes a retry before the closing event that ends its turn, and
  // this row re-renders on every chat publication anyway. A host without the
  // reader, or a row rendered before its turn, reads as no chains.
  const retryChains =
    turn === undefined ? NO_RETRY_CHAINS : (chat?.nodes?.turnDataSource?.(turn.turn, RETRY_NODE_KIND)?.getSnapshot() ?? NO_RETRY_CHAINS);

  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent): void => {
      const container = root.current;
      if (container !== null && event.target instanceof Node && !container.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const latest = turn !== undefined && isLatestTurn(chat?.timeline.turnOrder ?? [], turn.turn);
  // Two faces for one question. `pendingSubmissions` covers everything the host
  // has accepted; the composer's `sending` phase covers the window before
  // acceptance, which 0.2.2 made invisible here. Without the second face a
  // person who just pressed send can press "continue" on the same stopped turn.
  //
  // This only dims the row. Hiding it would take the affordance away exactly
  // while the user is looking at the failure that needs it, and the disabled
  // state already says the send is under way.
  const busy = (session?.pendingSubmissions?.length ?? 0) > 0 || messageInFlight(composer?.phase);

  if (turn === undefined || sessionId === undefined || submitContinue === undefined || t === undefined) return null;
  if (!shouldOfferContinue({ end: turn.end?.data, latest })) return null;

  // The owner's turn reaches this component directly, while the registration's
  // inject sees only the session id. Deriving here keeps the provider's wait
  // visible on hosts that pass no owner-shaped argument to the injection.
  // Three sources, freshest first. The closing event's own failure covers a
  // turn the allowance killed; the retry chain covers a turn the user stopped
  // while a retry was pending, which ends as `aborted` with no failure on it.
  // Reading the provider's prose is the one guess in this file, so it is fenced
  // off: a shape this host writes differently costs the suggested row, never the
  // button. The suggestion is an offer, the button is the feature.
  const suggested = suggestionOf(turn.end?.data, retryChains, retryAfterSeconds);
  const schedule = scheduleContinue;
  // The arrow joins the main button into one control; without it the main
  // button needs the standalone shape so its right corners are rounded too.
  const buttonClass =
    schedule === undefined
      ? `${CONTINUE_BUTTON_CLASS} ${CONTINUE_BUTTON_STANDALONE_CLASS}`
      : CONTINUE_BUTTON_CLASS;

  const send = (): void => {
    setSending(true);
    setFailure(null);
    void submitContinue(sessionId).catch((error: unknown) => {
      // The button comes back so the user can retry; staying disabled after a
      // failure would leave the row permanently inert with no way to recover.
      setSending(false);
      setFailure(continueFailureText(error));
    });
  };

  const toggle = (): void => {
    setOpen(current => !current);
    setScheduleError(null);
    setScheduled(false);
  };

  const applySuggestion = (): void => {
    if (suggested === null) return;
    setHours(Math.floor(suggested / 3600));
    setMinutes(Math.floor((suggested % 3600) / 60));
  };

  const submitSchedule = (): void => {
    const seconds = delaySecondsOf(hours, minutes);
    if (seconds === null) {
      setScheduleError(t("continue.invalidDelay"));
      return;
    }
    if (schedule === undefined || scheduling) return;
    setScheduling(true);
    setScheduleError(null);
    void schedule(sessionId, seconds)
      .then(() => {
        setScheduling(false);
        setOpen(false);
        setScheduled(true);
      })
      .catch(() => {
        setScheduling(false);
        setScheduleError(t("continue.scheduleFailed"));
      });
  };

  return (
    <div className={CONTINUE_CONTAINER_CLASS} ref={root}>
      <button
        type="button"
        className={buttonClass}
        data-testid="better-continue"
        disabled={sending || busy}
        onClick={send}
      >
        {sending ? t("continue.sending") : t("continue.label")}
      </button>
      {schedule === undefined ? null : (
        <button
          type="button"
          className={CONTINUE_MENU_CLASS}
          data-testid="better-continue-menu"
          aria-expanded={open}
          disabled={busy}
          aria-haspopup="dialog"
          aria-label={t("continue.menuAria")}
          onClick={toggle}
        >
          {"▾"}
        </button>
      )}
      {open && schedule !== undefined ? (
        <ContinueSchedulePanel
          t={t}
          hours={hours}
          minutes={minutes}
          retryAfterSeconds={suggested}
          busy={scheduling}
          error={scheduleError}
          onHoursChange={setHours}
          onMinutesChange={setMinutes}
          onSubmit={submitSchedule}
          onRetryAfter={applySuggestion}
        />
      ) : null}
      {failure === null ? null : (
        <span className={CONTINUE_ERROR_CLASS} role="alert">
          {failure}
        </span>
      )}
      {scheduled && !open ? (
        <span className={CONTINUE_SCHEDULE_STATUS_CLASS} role="status">
          {t("continue.scheduled")}
        </span>
      ) : null}
    </div>
  );
}
