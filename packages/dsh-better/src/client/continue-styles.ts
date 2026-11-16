/**
 * The stylesheet for the continue button.
 *
 * Its own sheet and its own style tag id, like the compaction count: the two
 * surfaces are installed by different entries, so either can come and go without
 * touching the other's sheet.
 *
 * The button sits in the turn tail, which the host lays out as a flex column with
 * a 16px gap, so the container's `align-self` is the whole of the right alignment.
 * Nothing here borrows a hashed class from the shell: those names change per
 * build and cannot be read from outside. The tokens below are the shell's public
 * design tokens, which is what keeps this button the same size, weight and colour
 * as the cost reading it sits beside, in both color schemes.
 */

/** Stable id so a second mount does not add a second copy. */
const STYLE_ID = "dsh-better-continue";

/** The main action's class, exported so the component and tests share one spelling. */
export const CONTINUE_BUTTON_CLASS = "dshBetter_continue";

/** The main action's standalone shape, when no arrow shares the row. */
export const CONTINUE_BUTTON_STANDALONE_CLASS = "dshBetter_continueStandalone";

/** The split button's positioning row. */
export const CONTINUE_CONTAINER_CLASS = "dshBetter_continueRow";

/** The arrow that opens the delayed-resume form. */
export const CONTINUE_MENU_CLASS = "dshBetter_continueMenu";

/** The failure line's class, exported for the same reason. */
export const CONTINUE_ERROR_CLASS = "dshBetter_continueError";

/** The delayed-resume panel and its children. */
export const CONTINUE_SCHEDULE_PANEL_CLASS = "dshBetter_continueSchedule";
export const CONTINUE_SCHEDULE_FIELDS_CLASS = "dshBetter_continueScheduleFields";
export const CONTINUE_SCHEDULE_FIELD_CLASS = "dshBetter_continueScheduleField";
export const CONTINUE_SCHEDULE_INPUT_CLASS = "dshBetter_continueScheduleInput";
export const CONTINUE_SCHEDULE_ACTIONS_CLASS = "dshBetter_continueScheduleActions";
export const CONTINUE_SCHEDULE_ACTION_CLASS = "dshBetter_continueScheduleAction";
export const CONTINUE_SCHEDULE_ERROR_CLASS = "dshBetter_continueScheduleError";
export const CONTINUE_SCHEDULE_STATUS_CLASS = "dshBetter_continueScheduleStatus";

/**
 * The rules.
 *
 * Deliberately a secondary control: a 1px outline on a transparent fill, in the
 * tertiary label colour, at the same 13px as the cost reading. A filled primary
 * button here would read as the thing the user is supposed to do next, and after
 * an interruption that is usually not true; most of the time the user reads what
 * the model said and stops.
 *
 * The row is a flex item of the turn tail and the containing block of the
 * dropdown, so the two halves can align as one control without owning layout.
 */
const CSS = `
.${CONTINUE_CONTAINER_CLASS} {
  position: relative;
  align-self: flex-end;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
}

.${CONTINUE_BUTTON_CLASS} {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  font: inherit;
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px) 0 0 var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

/* The left-only radius above exists to meet the arrow. On hosts without a
   schedule action the button stands alone, so every corner rounds off. It sits
   after the paired-shape rule because the two selectors share specificity. */
.${CONTINUE_BUTTON_STANDALONE_CLASS} {
  border-radius: var(--dsw-radius-sm, 6px);
}

.${CONTINUE_BUTTON_CLASS}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${CONTINUE_BUTTON_CLASS}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* Disabled covers both halves of the pressed state: the request is in flight, so
   the button must not invite a second one, and the dimming is what says so. */
.${CONTINUE_BUTTON_CLASS}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${CONTINUE_MENU_CLASS} {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  margin-left: -1px;
  font: inherit;
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 0 var(--dsw-radius-sm, 6px) var(--dsw-radius-sm, 6px) 0;
  cursor: pointer;
}

.${CONTINUE_MENU_CLASS}:hover:not(:disabled),
.${CONTINUE_MENU_CLASS}[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${CONTINUE_MENU_CLASS}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${CONTINUE_MENU_CLASS}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${CONTINUE_ERROR_CLASS} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}

/* Opaque on purpose: the panel floats over arbitrary transcript content. The
   skin may publish layer-2 as a translucent ground colour, so the solid twin
   pins alpha 1 while keeping the hue the skin chose. */
.${CONTINUE_SCHEDULE_PANEL_CLASS} {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  z-index: 60;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 220px;
  max-width: min(320px, calc(100vw - 24px));
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
  box-shadow: var(--dsw-elevation-prominent);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  animation: dshBetterContinuePanelIn 120ms ease-out;
}

@keyframes dshBetterContinuePanelIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .${CONTINUE_SCHEDULE_PANEL_CLASS} {
    animation: none;
  }
}

.${CONTINUE_SCHEDULE_FIELDS_CLASS} {
  display: flex;
  gap: 8px;
}

.${CONTINUE_SCHEDULE_FIELD_CLASS} {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  color: var(--dsw-alias-label-secondary);
}

.${CONTINUE_SCHEDULE_INPUT_CLASS} {
  box-sizing: border-box;
  width: 100%;
  padding: 2px 6px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px);
}

.${CONTINUE_SCHEDULE_INPUT_CLASS}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${CONTINUE_SCHEDULE_ACTIONS_CLASS} {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.${CONTINUE_SCHEDULE_ACTION_CLASS} {
  padding: 2px 8px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
}

.${CONTINUE_SCHEDULE_ACTION_CLASS}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.${CONTINUE_SCHEDULE_ACTION_CLASS}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${CONTINUE_SCHEDULE_ACTION_CLASS}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${CONTINUE_SCHEDULE_ERROR_CLASS} {
  color: var(--dsw-alias-state-business-primary);
}

.${CONTINUE_SCHEDULE_STATUS_CLASS} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;

/**
 * Insert the stylesheet once per document.
 *
 * Idempotent by id rather than by module state: a profile reload re-applies the
 * plugin while the document survives, and a second copy would be dead weight that
 * never disagrees but never goes away either. A call that inserted nothing
 * returns a no-op disposer, so it cannot remove the tag another call owns.
 * @param doc - document to style.
 * @returns a disposer removing what this call inserted.
 */
export function installContinueStyles(doc: Document | undefined): () => void {
  if (doc === undefined) return () => undefined;
  if (doc.getElementById(STYLE_ID) !== null) return () => undefined;
  const style = doc.createElement("style");
  style.id = STYLE_ID;
  style.textContent = CSS;
  doc.head.append(style);
  return () => {
    style.remove();
  };
}

/** The sheet's text, for tests that assert the placement rule is present. */
export const CONTINUE_CSS = CSS;
