/**
 * Pure view-state derivation for the search counter and status line.
 *
 * Separates precedence rules (errors outrank caveats, empty query hides count)
 * from DOM mutation so both stay concise and independently readable.
 */
import type { SearchMessages } from "../i18n.ts";
import type { HostAnswer } from "./protocol.ts";

export interface PanelStatusInput {
  readonly query: string;
  readonly transcriptMissing: boolean;
  readonly builtPatternIsInvalid: boolean;
  readonly hostTotal: number;
  readonly domTotal: number;
  readonly hostHitsLength: number;
  readonly current: number;
  readonly pendingAnswer: boolean;
  readonly hostCountUsable: boolean;
  readonly lastAnswer: HostAnswer | null;
  readonly errorText: string;
  readonly stepNote: string;
}

export interface PanelViewState {
  readonly countHidden: boolean;
  readonly countEmpty: boolean;
  readonly countCurrentText: string;
  readonly countTotalText: string;
  readonly countPending: boolean;
  readonly navDisabled: boolean;
  readonly statusHidden: boolean;
  readonly statusTone: "error" | "note";
  readonly statusRole: "alert" | "status";
  readonly statusText: string;
  readonly statusTitle: string | null;
}

/** Derive the exact counter and status presentation for the current state. */
export function derivePanelViewState(input: PanelStatusInput, msg: SearchMessages): PanelViewState {
  const searching = input.query.trim() !== "";
  const countHidden = !searching || input.transcriptMissing || input.builtPatternIsInvalid;
  const countEmpty = !countHidden && input.hostTotal === 0 && !input.pendingAnswer && input.hostCountUsable;
  const countCurrentText = countHidden || countEmpty ? "" : String(input.hostTotal === 0 ? 0 : input.current + 1);
  const countTotalText = countHidden
    ? ""
    : countEmpty
      ? msg.noResults
      : input.pendingAnswer
        ? `/${input.hostTotal}…`
        : `/${input.hostTotal}`;

  const canStep = input.hostHitsLength > 0 || input.domTotal > 0;
  const navDisabled = !searching || !canStep;

  if (input.errorText !== "") {
    return {
      countHidden,
      countEmpty,
      countCurrentText,
      countTotalText,
      countPending: !countHidden && input.pendingAnswer,
      navDisabled,
      statusHidden: false,
      statusTone: "error",
      statusRole: "alert",
      statusText: input.errorText,
      statusTitle: null,
    };
  }

  const notes: string[] = [];
  if (input.stepNote !== "") notes.push(input.stepNote);
  if (input.transcriptMissing) notes.push(msg.noTranscript);
  if (!input.hostCountUsable && searching) notes.push(msg.loadedOnly);

  const answer = input.lastAnswer;
  if (answer !== null) {
    if (answer.unitTruncated === true) notes.push(msg.unitTruncated);
    const budgeted = answer.stopReason === "char-budget" || answer.stopReason === "time-budget";
    if (budgeted && answer.totalChars > 0) {
      const share = Math.round((answer.scannedChars / answer.totalChars) * 100);
      notes.push(msg.partialResults(share));
    }
    if (answer.stopReason === "event-hit-cap") notes.push(msg.eventHitCap);
    if (answer.total > input.domTotal) notes.push(msg.olderMatches(answer.total - input.domTotal));
    const listed = answer.hits?.length ?? 0;
    if (answer.total > listed) notes.push(msg.pastListingLimit(answer.total - listed));
  }

  return {
    countHidden,
    countEmpty,
    countCurrentText,
    countTotalText,
    countPending: !countHidden && input.pendingAnswer,
    navDisabled,
    statusHidden: notes.length === 0,
    statusTone: "note",
    statusRole: "status",
    statusText: notes[0] ?? "",
    statusTitle: notes.length > 1 ? notes.join("\n") : null,
  };
}
