/**
 * The panel's stylesheet, injected once and reclaimed on dispose.
 *
 * Two constraints shaped this sheet.
 *
 * The panel is portalled to `document.body` because the conversation header
 * clips and fades its overflow after the utilities band; a panel mounted inside
 * the header would be cut off. Every rule is therefore scoped to the panel's own
 * root attribute rather than to a host container, and the tag is marked so
 * uninstall can remove exactly this node.
 *
 * The card is opaque. A skin may publish the raised-surface token as a
 * translucent ground colour so its own picture shows through the shell's panels;
 * that is right for a card sitting on the page and wrong for a search panel whose
 * rows must not compete with the transcript behind it. The card restates the
 * token at alpha 1 instead of naming a second colour, and the plain declaration
 * before it is the fallback for a browser without relative colour syntax.
 *
 * @module dsh-chat-search/styles
 */

import { HIGHLIGHT_ACTIVE, HIGHLIGHT_ALL, HIGHLIGHT_STYLE_VARS } from "./highlight.ts";

/** Value of the tag's marker attribute; also what the disposer looks for. */
export const STYLE_TAG = "dsh-chat-search";

/** Attribute carrying the marker. */
export const STYLE_ATTR = "data-plugin-css";

/** Root attribute every panel rule is scoped under. */
export const PANEL_ROOT_ATTR = "data-chat-search-panel";

/**
 * The colour of a match, and of the match the panel is pointing at.
 *
 * Both are derived from host state tokens rather than written as hex, so they
 * follow light/dark and any palette the reader installs. The all-layer is
 * deliberately weak: it marks every hit at once, and a strong colour there would
 * make the transcript unreadable while the reader steps through matches.
 */
const CSS = `
[data-chat-search-trigger] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #6b6b76);
  cursor: pointer;
}

[data-chat-search-trigger]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  color: var(--dsw-alias-label-primary, #1b1b1f);
}

[data-chat-search-trigger]:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4d6bfe);
  outline-offset: 1px;
}

[data-chat-search-trigger] > svg {
  display: block;
}

[${PANEL_ROOT_ATTR}] {
  position: fixed;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 360px;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: 12px;
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  font: var(--dsw-font-xs-13, 13px/20px system-ui, sans-serif);
  color: var(--dsw-alias-label-primary, #1b1b1f);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 8px;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 4px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, transparent);
  color: inherit;
  font: inherit;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-input]:focus {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-toggle] {
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  cursor: pointer;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-count] {
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-note] {
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${PANEL_ROOT_ATTR}] [data-chat-search-error] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-nav] {
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-nav]:disabled {
  opacity: 0.5;
  cursor: default;
}

/*
 * The landing flash. A data attribute rather than a class because the host owns
 * the row's class list and rewrites it on re-render. Reduced motion keeps a
 * static outline: the point is to show where the jump went, and that survives
 * without the animation.
 */
[data-chat-search-landed] {
  animation: dsh-chat-search-landed 600ms ease-out;
  outline: 2px solid var(--dsw-alias-state-warn-primary, #f59e0b);
  outline-offset: 2px;
  border-radius: 6px;
}

@keyframes dsh-chat-search-landed {
  from {
    background-color: color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 22%, transparent);
  }
  to {
    background-color: transparent;
  }
}

@media (prefers-reduced-motion: reduce) {
  [data-chat-search-landed] {
    animation: none;
  }
}

::highlight(${HIGHLIGHT_ALL}) {
  background-color: var(${HIGHLIGHT_STYLE_VARS.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

::highlight(${HIGHLIGHT_ACTIVE}) {
  background-color: var(${HIGHLIGHT_STYLE_VARS.active}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 72%, transparent));
}
`;

/**
 * Install the stylesheet once; a second call reuses the existing tag.
 *
 * Reuse rather than duplicate because the panel can be opened, closed and
 * reopened many times in one session, and a sheet per open would grow the head
 * without bound. The returned disposer removes only this plugin's tag, so
 * uninstalling leaves no residue and cannot disturb another plugin's sheet.
 * @param doc - the document that owns the tag.
 * @returns a disposer that removes this plugin's tag.
 */
export function installPanelStyles(doc: Document): () => void {
  const selector = `style[${STYLE_ATTR}="${STYLE_TAG}"]`;
  if (doc.querySelector(selector) !== null) return () => undefined;
  const tag = doc.createElement("style");
  tag.setAttribute(STYLE_ATTR, STYLE_TAG);
  tag.textContent = CSS;
  doc.head.append(tag);
  return () => tag.remove();
}
