/**
 * Loader row for the time reminder.
 *
 * Three contributions: the `timeReminder` fold, the three tools that read it, and
 * the pre-step hook that injects a note once a committed budget is spent. `apply`
 * awaits the projection handle before it registers anything, because both other
 * halves answer from that handle and keep no table of their own: a copy would
 * drift from the log it is supposed to describe, and the drift would be invisible
 * until a resume or a fork.
 *
 * The tools are registered inside an `effect` so unloading this row takes them
 * away with the projection they read. Config is normalized before the first
 * await, so a bad value fails the fiber instead of half-registering a plugin
 * whose only trace is a missing tool.
 */
import { randomUUID } from "node:crypto";
import { createReminderProjectionDefinition } from "./projection.ts";
import { SOURCE_KIND, renderTimeReminder, summarizeTimeReminder } from "./render.ts";
import { createReminderTools, type ToolDefinitionLike } from "./tools.ts";
import type { Reminder, ReminderState } from "./types.ts";

/** Loader row name; must match the id in `cordis.patch.yml`. */
export const name = "time-reminder";

/** Services this half reads. */
export const inject: string[] = ["sessionProjections", "tools"];

/** How many reminders stay armed when the config names no limit. */
const DEFAULT_MAX_REMINDERS = 20;

/**
 * When a spent reminder is read again.
 *
 * `turn` reads it once and leaves the rest of the Turn alone; `step` re-reads it
 * at every step, which is a stronger nudge at the cost of repeating a sentence
 * the model has already ignored once.
 */
export type RetriggerPolicy = "turn" | "step";

/** Plugin config. */
export interface Config {
  /**
   * How many reminders stay armed at once.
   *
   * Reminders are a nudge rather than a ledger, and every armed entry is folded
   * into a projection the client may read; an unbounded list would grow with the
   * session's history for no reader's benefit.
   */
  readonly maxReminders?: number;
  /** Whether a spent reminder may be read again in the same Turn; defaults to `turn`. */
  readonly retrigger?: RetriggerPolicy;
}

/** The read face the registry returns for one registration. */
export interface ProjectionHandleLike {
  stateOf(session: unknown): ReminderState;
}

/** One request message; only the fields this plugin adds are described. */
export interface PreStepMessageLike {
  readonly role: string;
  readonly content?: unknown;
  readonly source?: unknown;
  readonly id?: string;
}

/**
 * The host's proposal for one model step.
 *
 * The index signature is how host-owned fields travel through this plugin: the
 * injection spreads the decision and replaces `messages`, so bookkeeping such as
 * `startsRequestSeries` survives even though this package does not know its
 * meaning.
 */
export interface PreStepDecisionLike {
  readonly kind: string;
  readonly messages?: readonly PreStepMessageLike[];
  readonly startsRequestSeries?: boolean;
  readonly [field: string]: unknown;
}

/** The slice of the agent a pre-step listener reads. */
export interface PreStepEventLike {
  readonly agent: { readonly session: unknown };
  readonly turn: number;
  readonly step: number;
  /** Present when the host allows a step to be abandoned before the request is sent. */
  readonly signal?: { readonly aborted: boolean };
}

/** Continue the chain; resolves to the decision the host would have used. */
export type PreStepNextLike = () => Promise<PreStepDecisionLike>;

/** One waterfall listener for `agent/pre-step`. */
export type PreStepListener = (event: PreStepEventLike, next: PreStepNextLike) => Promise<PreStepDecisionLike>;

/** The host seams this plugin needs, described structurally to avoid a host dependency. */
export interface HostContextLike {
  readonly sessionProjections: {
    register(definition: ReturnType<typeof createReminderProjectionDefinition>): Promise<ProjectionHandleLike>;
  };
  readonly tools: {
    register(definition: ToolDefinitionLike): () => void;
  };
  /**
   * Pre-step hook registration.
   *
   * Required rather than probed. The fold and the tools without the hook are a
   * plugin that arms budgets nobody ever reads back: it would answer "armed"
   * forever while never reminding anyone, and nothing would report the loss.
   * Requiring it puts the surface in the same class as the `inject` services, so
   * a host that lacks it fails `apply` rather than mounting half a plugin.
   */
  readonly on: (
    event: "agent/pre-step",
    listener: PreStepListener,
    options?: { readonly prepend?: boolean },
  ) => unknown;
  effect(run: () => (() => void) | void, label: string): void;
}

/**
 * Normalize the configured limit.
 *
 * Zero is refused rather than clamped to "no reminders": `maxReminders: 0`
 * would make every set call answer "armed" while the fold drops it, which is the
 * one shape of failure a caller cannot notice.
 * @param value - the configured limit, or undefined when absent.
 * @returns a positive safe integer.
 */
function normalizeMaxReminders(value: number | undefined): number {
  if (value === undefined) return DEFAULT_MAX_REMINDERS;
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new Error(
      `maxReminders must be a positive safe integer (got ${String(value)}); omit it to keep the default of ${DEFAULT_MAX_REMINDERS}.`,
    );
  }
  return value;
}

/**
 * Normalize the retrigger policy.
 *
 * An unknown value is refused instead of falling back to the default: a typo
 * would otherwise leave the reader believing the note repeats every step while it
 * quietly fires once.
 * @param value - the configured policy, or undefined when absent.
 * @returns the policy to honor.
 */
function normalizeRetrigger(value: RetriggerPolicy | undefined): RetriggerPolicy {
  if (value === undefined) return "turn";
  if (value !== "turn" && value !== "step") {
    throw new Error(`retrigger must be "turn" or "step" (got ${JSON.stringify(value)}); omit it to read a spent reminder once per Turn.`);
  }
  return value;
}

/** Register the three tools against one projection handle, returning their combined disposer. */
function registerTools(ctx: HostContextLike, projection: ProjectionHandleLike): () => void {
  const disposers = createReminderTools({ stateOf: (session) => projection.stateOf(session) }).map((definition) =>
    ctx.tools.register(definition),
  );
  return () => {
    for (const dispose of disposers) dispose();
  };
}

/** What the injection step needs to read and decide. */
interface InjectionDeps {
  readonly stateOf: (session: unknown) => ReminderState;
  readonly retrigger: RetriggerPolicy;
}

/**
 * Worked time in the open Turn.
 *
 * The clock is wall time minus every foreground question wait, settled or still
 * open: time the model spent blocked on a human is not time it spent working, so
 * a question asked at minute one and answered at minute forty must not spend the
 * budget. Clamped at zero because a wall clock can step backwards.
 * @param turnStart - instant the open Turn started.
 * @param state - the fold state carrying both wait ledgers.
 * @param now - the current wall clock.
 * @returns milliseconds the Turn has been worked.
 */
function workedMs(turnStart: number, state: ReminderState, now: number): number {
  const openWait = state.openAsk === null ? 0 : Math.max(0, now - state.openAsk.since);
  return Math.max(0, now - turnStart - state.waitMs - openWait);
}

/**
 * Pick the reminders the open Turn has actually spent.
 * @param state - the fold state carrying armed reminders and the per-Turn ledger.
 * @param retrigger - whether the ledger suppresses a repeat in this Turn.
 * @param elapsed - worked milliseconds in the open Turn.
 * @returns the due reminders, in arming order.
 */
function dueReminders(state: ReminderState, retrigger: RetriggerPolicy, elapsed: number): readonly Reminder[] {
  return state.reminders.filter(
    (reminder) => elapsed >= reminder.timeMs && (retrigger === "step" || !state.fired.includes(reminder.id)),
  );
}

/**
 * Append one note to the host's request when a budget is spent.
 *
 * Runs after `next()` so the note lands after every other message the chain
 * proposed, which is where a last-minute nudge reads best. A rejected or aborted
 * step is returned by reference: rebuilding an unchanged decision would rewrite
 * host bookkeeping this package does not own. A decision that carries no message
 * is also returned by reference, because the host reads it as a Turn that closes
 * without a model call and a note there would buy a request that asks nothing.
 * @param event - the step being prepared.
 * @param next - the rest of the listener chain.
 * @param deps - the fold reader and the retrigger policy.
 * @returns the decision to use, untouched unless a note was appended.
 */
async function injectSpentReminders(
  event: PreStepEventLike,
  next: PreStepNextLike,
  deps: InjectionDeps,
): Promise<PreStepDecisionLike> {
  const decision = await next();
  if (decision.kind === "reject" || event.signal?.aborted === true) return decision;
  // No message means the host is already closing this Turn without a request: a
  // no-step turn, or a resume whose waking messages were cleared. Appending the
  // note would spend a model call to deliver a reminder about work not being done,
  // so the budget stays armed for the next Turn that actually works.
  const messages = decision.messages ?? [];
  if (messages.length === 0) return decision;
  const state = deps.stateOf(event.agent.session);
  if (state.turnStart === null) return decision;
  const now = Date.now();
  const elapsed = workedMs(state.turnStart, state, now);
  const due = dueReminders(state, deps.retrigger, elapsed);
  if (due.length === 0) return decision;
  const tips = due.map((reminder) => reminder.tip);
  // The message is spelled out rather than built through the host's message
  // factory: the request assembler reads exactly `role`, `content` and `source`,
  // which is the shape a user message already has. Binding this package to a host
  // package would make its build follow a DSH release, and the fold reads the
  // same fields back, so the two halves agree on the shape alone.
  const message: PreStepMessageLike = {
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
          tips,
        }),
      },
    ],
    source: {
      kind: SOURCE_KIND,
      form: "notice",
      summary: summarizeTimeReminder(tips),
      // This list is the whole reason the note is folded back: without it the
      // same tip would be appended again at every later step.
      reminderIds: due.map((reminder) => reminder.id),
    },
  };
  return { ...decision, messages: [...messages, message] };
}

/**
 * Register the fold, the tools built on it, and the injection hook.
 *
 * All three are one feature: the hook is the only reader of the fold, so it is
 * registered unconditionally instead of probed. A host that offers no
 * `agent/pre-step` surface is missing a required dependency, and that fails this
 * call rather than leaving a reminder plugin that never reminds.
 * @param ctx - host context carrying the seams.
 * @param config - optional plugin config.
 */
export async function apply(ctx: HostContextLike, config?: Config): Promise<void> {
  const maxReminders = normalizeMaxReminders(config?.maxReminders);
  const retrigger = normalizeRetrigger(config?.retrigger);
  const projection = await ctx.sessionProjections.register(createReminderProjectionDefinition({ maxReminders }));
  ctx.effect(
    () => registerTools(ctx, projection),
    "dsh-time-reminder: reminder tools",
  );
  // Prepended for the same reason the host's own time context does it: the chain
  // runs `next()` first, so this listener appends its note after every other
  // hook's message and the reader sees the note immediately before the request.
  ctx.on(
    "agent/pre-step",
    (event, next) => injectSpentReminders(event, next, { stateOf: (session) => projection.stateOf(session), retrigger }),
    { prepend: true },
  );
}
