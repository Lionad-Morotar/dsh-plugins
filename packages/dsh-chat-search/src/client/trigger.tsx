/**
 * Session-header search action.
 *
 * Uses an inline 16px SVG rather than a Unicode glyph so its visual box matches
 * neighbouring header icons regardless of surrounding font metrics.
 */
import type { ReactElement } from "react";

import { messagesFor } from "./i18n.ts";

/** Props of the trigger; the header slot injects the opener. */
export interface ChatSearchTriggerProps {
  readonly open: () => void;
}

/** Render the header trigger button. */
export function ChatSearchTrigger({ open }: ChatSearchTriggerProps): ReactElement {
  const doc = (globalThis as { document?: Document }).document;
  const msg = messagesFor(doc);
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const chord = /Mac|iPhone|iPad/u.test(ua) ? "⌘F" : "Ctrl+F";
  return (
    /* Header search trigger */
    <button
      type="button"
      data-chat-search-trigger=""
      data-testid="chat-search-trigger"
      aria-label={msg.searchLabel}
      aria-expanded="false"
      title={`${msg.searchLabel} (${chord})`}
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
