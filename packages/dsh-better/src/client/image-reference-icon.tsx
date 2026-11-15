/**
 * The keyed `contextMenu.icon` renderer for the image-reference row.
 *
 * The host's own image actions all carry a glyph, so a bare label in the same
 * list reads as a group heading rather than an action. This draws the same
 * stroke vocabulary at the same 14px box: a picture frame with a horizon.
 */
import type { ReactNode } from "react";

/** The icon key the menu action names; registration and use must share it. */
export const IMAGE_REFERENCE_ICON_KEY = "better.image.reference";

/**
 * Render the reference-path glyph.
 * @returns a 14px image outline following the host's menu icons.
 */
export function ImageReferenceIcon(): ReactNode {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="2.5" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="5.7" cy="6" r="1" fill="currentColor" />
      <path
        d="M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
