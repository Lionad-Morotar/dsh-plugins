/**
 * The session bar's pure model.
 *
 * The bar is a form over a sparse map, so the only decisions worth extracting
 * are: how a saved map becomes an editable draft, how a draft becomes the map
 * that is sent back (empty rows are removals, not empty strings), and which
 * copy key a state reads as. The component stays a renderer of those answers.
 */
import { SESSION_GUC_WHITELIST, type DomainErrorResponse, type GucMap, type SqlSessionState } from "../../shared.ts";
import type { CopyKey } from "../copy.ts";

/** One editable row per whitelisted GUC; an absent saved value is an empty input. */
export type GucDraft = Readonly<Record<string, string>>;

/**
 * Turn the stored map into a draft.
 *
 * Every whitelisted name gets a row even when the store has no value for it:
 * the panel is the whole vocabulary, and hiding empty rows would make "clear
 * this default" an invisible action.
 * @param gucs - the saved map.
 * @returns one input value per whitelisted name.
 */
export function draftFromGucs(gucs: GucMap): Record<string, string> {
  const draft: Record<string, string> = {};
  for (const name of SESSION_GUC_WHITELIST) draft[name] = gucs[name] ?? "";
  return draft;
}

/**
 * Turn an edited draft into the sparse map to save.
 *
 * Whitespace-only rows are removals: the reader cleared the input, and sending
 * `""` would be a value PostgreSQL rejects rather than the absence the panel
 * promises.
 * @param draft - the edited rows.
 * @returns the sparse map.
 */
export function gucsFromDraft(draft: GucDraft): Record<string, string> {
  const gucs: Record<string, string> = {};
  for (const name of SESSION_GUC_WHITELIST) {
    const value = (draft[name] ?? "").trim();
    if (value !== "") gucs[name] = value;
  }
  return gucs;
}

/** The copy key each session state reads as. */
export function sessionStateKey(state: SqlSessionState | undefined): CopyKey {
  switch (state) {
    case "idle":
      return "pg-console.sessionStateIdle";
    case "active":
      return "pg-console.sessionStateActive";
    case "in-transaction":
      return "pg-console.sessionStateInTransaction";
    case "failed-transaction":
      return "pg-console.sessionStateFailedTransaction";
    case "degraded":
      return "pg-console.sessionStateDegraded";
    case "closed":
      return "pg-console.sessionStateClosed";
    default:
      return "pg-console.sessionStateUnknown";
  }
}

/** The reader-facing message of one domain envelope. */
export function messageOf(envelope: DomainErrorResponse): string {
  return envelope.error.message;
}

/** The gateway code of one domain envelope, when it has one. */
export function codeOf(envelope: DomainErrorResponse): string | undefined {
  return envelope.error.kind === "gateway" ? envelope.error.code : undefined;
}
