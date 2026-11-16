/**
 * Which ancestor box stands for the conversation column.
 *
 * The dock sits inside the composer's centred, max-width stack, so anything it
 * measures locally describes that stack rather than the column the card should
 * be centred in. Nothing in CSS can name an ancestor's width, so the dock walks
 * its ancestors once per layout and lets this module pick the one that stands
 * for the column.
 */

/** Any box measured with `getBoundingClientRect`, narrowed to what the dock reads. */
export interface Box {
  readonly left: number;
  readonly right: number;
}

/**
 * Pick the box that stands for the conversation column.
 *
 * The column is the widest ancestor the dock row has that is not the document
 * itself: the sidebar is a sibling of that box, so anything wider would drag the
 * card under the sidebar.
 * @param candidates - ancestor boxes, nearest first, each flagged when it is the
 * document root (`body` / `html`).
 * @returns the chosen box, or undefined when every candidate is the document.
 */
export function pickColumn(candidates: readonly { readonly box: Box; readonly isDocument: boolean }[]): Box | undefined {
  let best: Box | undefined;
  let widest = -1;
  for (const candidate of candidates) {
    if (candidate.isDocument) continue;
    const width = candidate.box.right - candidate.box.left;
    if (width > widest) {
      widest = width;
      best = candidate.box;
    }
  }
  return best;
}
