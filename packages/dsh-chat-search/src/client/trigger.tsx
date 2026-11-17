/**
 * Session-header search action.
 *
 * The glyph is an inline SVG rather than a text character because a character's
 * visual size follows the surrounding font metrics: `⌕` rendered several pixels
 * larger than the line icons beside it, and no font-size value makes two
 * different fonts agree. An SVG carries its own 16px box, which is the size the
 * neighbouring header actions use.
 *
 * Styling lives in the shared sheet (`[data-chat-search-trigger]`) rather than
 * inline: hover and focus-visible states need pseudo-classes, which an inline
 * style object cannot express.
 */
import type { ReactElement } from "react";

/** Props of the trigger; the header slot injects the opener. */
export interface ChatSearchTriggerProps {
  /** Opens the search panel. */
  readonly open: () => void
}

/**
 * Render the header button.
 * @param props - the open callback.
 * @returns the trigger button.
 */
export function ChatSearchTrigger({ open }: ChatSearchTriggerProps): ReactElement {
  // Naming the chord in the tooltip is what teaches the faster path to a reader
  // who only ever finds the button.
  const chord = /Mac|iPhone|iPad/u.test(navigator.userAgent) ? "⌘F" : "Ctrl+F";
  return (
    <button
      type="button"
      data-chat-search-trigger=""
      aria-label="Search this conversation"
      aria-expanded="false"
      title={`Search this conversation (${chord})`}
      onClick={open}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <circle cx="7" cy="7" r="4.25" />
        <path d="M10.2 10.2 13.5 13.5" />
      </svg>
    </button>
  );
}

export default ChatSearchTrigger;
