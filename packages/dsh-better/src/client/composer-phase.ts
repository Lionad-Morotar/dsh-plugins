/**
 * The composer's published submit phase.
 *
 * A message leaves the editor on send, but the host has not accepted it yet:
 * 0.2.2 publishes `sending` for that window and keeps the draft in place until
 * the sink settles. Everything this package draws around the composer must read
 * the same window, because the host's "is something queued" face
 * (`pendingSubmissions`) now appears only after acceptance, which leaves the
 * send itself invisible.
 *
 * The union is local on purpose: no runtime import of a host package, and any
 * phase this list does not know is treated as busy rather than idle — a future
 * phase that freezes the editor must not be mistaken for a writable one.
 */

/** The phases the host publishes; only `plain` accepts input. */
export type ComposerPhase = "plain" | "adjudicating" | "claimed" | "submitting" | "sending";

/** One session's published composer state, narrowed to the phase store. */
export interface ComposerPhaseStoreLike {
  getSnapshot(): { readonly phase: string };
  subscribe(listener: () => void): () => void;
}

/**
 * Whether the composer is mid-submit.
 *
 * The host's guard has three tiers, not two: `plain` and `claimed` both leave
 * the editor usable, and only `adjudicating`, `submitting` and `sending` freeze
 * it. `claimed` is a resting state — a command token sits in the draft and waits
 * for its arguments — so a surface that reads it as a submit in flight stays
 * inert for as long as that token is there.
 *
 * Any phase this list does not know counts as busy: a future frozen phase must
 * not be mistaken for an idle composer. An unpublished phase (a host older than
 * `sending`) is not busy, because those hosts freeze nothing this package
 * writes.
 * @param phase - the published phase, or undefined when the host publishes none.
 * @returns true while a submission is being adjudicated, submitted or accepted.
 */
export function composerBusy(phase: string | undefined): boolean {
  return phase !== undefined && phase !== "plain" && phase !== "claimed";
}

/**
 * Whether a message of the user's own is on its way to the host.
 *
 * Narrower than {@link composerBusy} on purpose. The continue row only has to
 * avoid queueing a second prompt behind the one just sent, and that window is
 * `sending` alone: the host publishes the echo at acceptance, so anything later
 * is already visible as a pending submission. A command being adjudicated or
 * run freezes the editor but is not a duplicate of the row's own message, and
 * treating it as one leaves the row inert for as long as the command lives.
 * @param phase - the published phase, or undefined when the host publishes none.
 * @returns true only while an ordinary message waits for acceptance.
 */
export function messageInFlight(phase: string | undefined): boolean {
  return phase === "sending";
}
