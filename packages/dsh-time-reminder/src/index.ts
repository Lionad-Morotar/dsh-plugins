/**
 * Loader row for the time reminder.
 *
 * Two contributions: the `timeReminder` fold and the three tools that read it.
 * `apply` awaits the projection handle before it registers anything, because the
 * tools answer from that handle and keep no table of their own: a tool holding its
 * own copy would drift from the log it is supposed to describe, and the drift
 * would be invisible until a resume or a fork.
 *
 * The tools are registered inside an `effect` so unloading this row takes them
 * away with the projection they read. `maxReminders` is normalized before the
 * first await, so a bad config fails the fiber instead of half-registering a
 * plugin whose only trace is a missing tool.
 */
import { createReminderProjectionDefinition } from "./projection.ts";
import { createReminderTools, type ToolDefinitionLike } from "./tools.ts";
import type { ReminderState } from "./types.ts";

/** Loader row name; must match the id in `cordis.patch.yml`. */
export const name = "time-reminder";

/** Services this half reads. */
export const inject: string[] = ["sessionProjections", "tools"];

/** How many reminders stay armed when the config names no limit. */
const DEFAULT_MAX_REMINDERS = 20;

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
}

/** The read face the registry returns for one registration. */
export interface ProjectionHandleLike {
  stateOf(session: unknown): ReminderState;
}

/** The host seams this plugin needs, described structurally to avoid a host dependency. */
export interface HostContextLike {
  readonly sessionProjections: {
    register(definition: ReturnType<typeof createReminderProjectionDefinition>): Promise<ProjectionHandleLike>;
  };
  readonly tools: {
    register(definition: ToolDefinitionLike): () => void;
  };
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

/** Register the three tools against one projection handle, returning their combined disposer. */
function registerTools(ctx: HostContextLike, projection: ProjectionHandleLike): () => void {
  const disposers = createReminderTools({ stateOf: (session) => projection.stateOf(session) }).map((definition) =>
    ctx.tools.register(definition),
  );
  return () => {
    for (const dispose of disposers) dispose();
  };
}

/**
 * Register the fold and the tools built on it.
 * @param ctx - host context carrying both seams.
 * @param config - optional plugin config.
 */
export async function apply(ctx: HostContextLike, config?: Config): Promise<void> {
  const maxReminders = normalizeMaxReminders(config?.maxReminders);
  const projection = await ctx.sessionProjections.register(createReminderProjectionDefinition({ maxReminders }));
  ctx.effect(
    () => registerTools(ctx, projection),
    "dsh-time-reminder: reminder tools",
  );
}
