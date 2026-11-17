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
  gap: 6px;
  /* Wide enough for a finder, never wider than the window: a fixed 360px card
     ran its left edge off screen on a narrow pane. */
  width: min(360px, calc(100vw - 32px));
  padding: 8px;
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
  gap: 6px;
}

/* The input and its three toggles share one bordered box, so the row reads as a
   single field with controls inside it rather than four unrelated widgets. */
[${PANEL_ROOT_ATTR}] [data-chat-search-field] {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 2px;
  min-width: 0;
  padding: 2px 4px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, transparent);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-field]:focus-within {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  outline: 2px solid color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 22%, transparent);
  outline-offset: -1px;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px 2px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-input]:focus {
  outline: none;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-input][aria-invalid="true"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-toggle] {
  flex: none;
  min-width: 20px;
  height: 20px;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  line-height: 1;
  cursor: pointer;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-toggle]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.04));
}

[${PANEL_ROOT_ATTR}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 45%, transparent);
  background: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-toggle]:disabled {
  opacity: 0.4;
  cursor: default;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-count] {
  flex: none;
  min-width: 5ch;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Position first, total second: the reader is tracking a location, and the
   denominator is stable context. */
[${PANEL_ROOT_ATTR}] [data-chat-search-current] {
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-total] {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-count][data-pending] {
  opacity: 0.55;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-count][data-chat-search-empty-count] {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-nav],
[${PANEL_ROOT_ATTR}] [data-chat-search-close] {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  cursor: pointer;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-nav]:hover,
[${PANEL_ROOT_ATTR}] [data-chat-search-close]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, inherit);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-nav]:focus-visible,
[${PANEL_ROOT_ATTR}] [data-chat-search-close]:focus-visible,
[${PANEL_ROOT_ATTR}] [data-chat-search-toggle]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-nav]:disabled {
  opacity: 0.35;
  cursor: default;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-nav] > svg,
[${PANEL_ROOT_ATTR}] [data-chat-search-close] > svg {
  display: block;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-status] {
  padding: 0 2px;
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${PANEL_ROOT_ATTR}] [data-chat-search-status][data-tone="error"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

/* Fallback overlay for hosts without the Custom Highlight API: the rectangle is
   the only thing marking the current hit there, so it needs a visible fill and
   edge rather than geometry alone. */
[data-chat-search-overlay] {
  position: fixed;
  pointer-events: none;
  z-index: 999;
  border-radius: 2px;
  outline: 2px solid var(--dsw-alias-state-warn-primary, #f59e0b);
  outline-offset: 1px;
  background: color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 25%, transparent);
}
/*
 * The landing flash. A data attribute rather than a class because the host owns
 * the row's class list and rewrites it on re-render. Reduced motion keeps a
 * static outline: the point is to show where the jump went, and that survives
 * without the animation.
 */
/* A wash, not an outline. A 2px ring around the whole row read as "the match is
   this entire message", which is the opposite of what the text highlight is
   saying; the row only needs to say "you are here". */
[data-chat-search-landed] {
  animation: dsh-chat-search-landed 600ms ease-out;
  border-radius: 6px;
}

@keyframes dsh-chat-search-landed {
  from {
    background-color: color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 12%, transparent);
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

/* The current match is the one the reader is looking for, so it gets an opaque
   fill and an explicit text colour. A translucent amber over light body text
   made the active hit the hardest thing in the panel to read in a dark theme,
   and a 32%-vs-72% difference is too small to rank hits at this type size. */
::highlight(${HIGHLIGHT_ACTIVE}) {
  background-color: var(${HIGHLIGHT_STYLE_VARS.active}, var(--dsw-alias-state-warn-primary, #f59e0b));
  color: var(--dsw-alias-label-inverse, #1b1b1f);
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
