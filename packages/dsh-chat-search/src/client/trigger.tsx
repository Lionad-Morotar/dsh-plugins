/**
 * The session-header trigger for in-conversation search.
 *
 * Why this is a React component and not a DOM node: the header utilities band is
 * a list slot, and the host renders every entry as a React child. Handing it an
 * `HTMLButtonElement` makes React reject the value ("Objects are not valid as a
 * React child") and the whole utilities band fails to paint, which is worse than
 * the button simply being absent. The sibling header action in `dsh-repo-tasks`
 * is registered the same way, for the same reason.
 *
 * React itself is never bundled: the loader seeds the page's copy for every
 * client bundle, and a second React would break hooks across the plugin
 * boundary. That is why `react` is a build external and stays out of
 * `package.json`'s dependencies.
 *
 * @module dsh-chat-search/trigger
 */

import type { ReactElement } from "react";

/** What the slot hands the component. */
export interface ChatSearchTriggerProps {
  /** Opens the search panel; the entry owns the panel instance. */
  readonly open: () => void;
}

/**
 * The button that opens the search panel.
 *
 * The glyph is a text character rather than an icon from the primitives kit: the
 * kit is a platform module the host seeds, and importing it would add a second
 * dependency surface to this bundle for one glyph. Colours come from the host's
 * alias tokens so the button matches the neighbouring header actions in either
 * theme instead of carrying a palette of its own.
 * @param props - the open callback.
 * @returns the trigger button.
 */
export function ChatSearchTrigger({ open }: ChatSearchTriggerProps): ReactElement {
  return (
    <button
      type="button"
      data-chat-search-trigger=""
      aria-label="Search this conversation"
      title="Search this conversation"
      onClick={open}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 28,
        height: 28,
        padding: 0,
        border: "none",
        borderRadius: 6,
        background: "transparent",
        color: "var(--dsw-alias-label-secondary, currentColor)",
        font: "inherit",
        lineHeight: 1,
        cursor: "pointer",
      }}
    >
      ⌕
    </button>
  );
}

export default ChatSearchTrigger;
