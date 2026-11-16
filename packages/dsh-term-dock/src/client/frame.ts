/**
 * Where the floating terminal card sits.
 *
 * The dock is no longer a row at the bottom of the conversation column: it is a
 * card that hangs over the transcript and leaves the column's height alone, so
 * its geometry cannot come from layout. The conversation column gives the
 * horizontal track (the same box the composer is centred in), and the composer
 * dock row gives the one vertical anchor the reader cares about — the card's
 * bottom edge sits just above it, so the input never ends up underneath a
 * terminal.
 *
 * Everything here is arithmetic on measured boxes: the wiring reads the DOM and
 * this module decides the numbers, which is what keeps the viewport-relative
 * behaviour pinnable in tests.
 */

/** The conversation column's horizontal track, in viewport pixels. */
export interface DockColumn {
  readonly left: number;
  readonly width: number;
}

/** What the wiring knows when it measures. */
export interface DockFrameInput {
  /** The conversation column the card is centred in. */
  readonly column: DockColumn;
  /** Viewport y of the composer dock row's top edge, where the dock used to start. */
  readonly anchorTop: number;
  readonly viewportHeight: number;
  /** Horizontal air between the column edge and the card, per side. */
  readonly inset: number;
  /** Vertical air between the card's bottom edge and the row's top edge. */
  readonly gap: number;
  /** Narrower than this and the card stops following the column. */
  readonly minWidth: number;
  /** Air kept above the card so it can never grow past the frame's top. */
  readonly topInset: number;
}

/** The fixed-position box the card renders into. */
export interface DockFrame {
  readonly left: number;
  readonly width: number;
  /** Distance from the viewport's bottom edge to the card's bottom edge. */
  readonly bottom: number;
  /** Tallest the card may be at this anchor, so a fullscreen dock still fits. */
  readonly maxHeight: number;
}

/**
 * Solve the card's fixed box.
 *
 * Width follows the column minus the inset, but never drops below `minWidth`:
 * a narrow frame gives a card that overflows the column rather than one too
 * narrow to read a terminal in. Height is not solved here; the card's own mode
 * decides it, and `maxHeight` is the ceiling that keeps it on screen.
 * @param input - measured column, anchor and limits.
 * @returns rounded viewport pixels.
 */
export function dockFrame(input: DockFrameInput): DockFrame {
  const width = Math.max(input.minWidth, Math.round(input.column.width - input.inset * 2));
  const left = Math.round(input.column.left + input.inset);
  const bottom = Math.max(0, Math.round(input.viewportHeight - input.anchorTop + input.gap));
  const maxHeight = Math.max(120, Math.round(input.viewportHeight - bottom - input.topInset));
  return { left, width, bottom, maxHeight };
}
