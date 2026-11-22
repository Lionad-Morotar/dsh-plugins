/**
 * Stylesheet for the search panel and trigger, injected once and reclaimed on dispose.
 *
 * All interactive buttons reserve a 1px transparent border in their default
 * state so active/pressed borders never cause layout shift.
 *
 * @module dsh-chat-search/styles
 */
import { HIGHLIGHT_ACTIVE, HIGHLIGHT_ALL, HIGHLIGHT_STYLE_VARS } from "./highlight.ts";

export const STYLE_TAG = "dsh-chat-search";
export const STYLE_ATTR = "data-plugin-css";
export const PANEL_ROOT_ATTR = "data-chat-search-panel";

const CSS = `
[data-chat-search-trigger] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #6b6b76);
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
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
  width: min(420px, calc(100vw - 32px));
  padding: 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: 12px;
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  font: var(--dsw-font-xs-13, 13px/20px system-ui, sans-serif);
  color: var(--dsw-alias-label-primary, #1b1b1f);
  animation: dsh-chat-search-enter 120ms ease-out;
}

@keyframes dsh-chat-search-enter {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

[${PANEL_ROOT_ATTR}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 4px;
}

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
  transition: border-color 120ms ease;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-field]:focus-within {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  outline: 2px solid color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 22%, transparent);
  outline-offset: -1px;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-field]:has([aria-invalid="true"]) {
  border-color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-field]:has([aria-invalid="true"]):focus-within {
  outline-color: color-mix(in oklab, var(--dsw-alias-state-error-primary, #dc2626) 24%, transparent);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px 4px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-input]::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-input]:focus {
  outline: none;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-input][aria-invalid="true"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-clear] {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary, #6b6b76));
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-clear]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, inherit);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-toggle] {
  flex: none;
  min-width: 22px;
  height: 22px;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  font-size: 12px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-toggle]:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, inherit);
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
  min-width: 4.5ch;
  padding: 0 2px;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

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

[${PANEL_ROOT_ATTR}] [data-chat-search-divider] {
  flex: none;
  width: 1px;
  height: 16px;
  margin: 0 2px;
  background: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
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
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-nav]:hover:not(:disabled),
[${PANEL_ROOT_ATTR}] [data-chat-search-close]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, inherit);
}

[${PANEL_ROOT_ATTR}] [data-chat-search-nav]:focus-visible,
[${PANEL_ROOT_ATTR}] [data-chat-search-close]:focus-visible,
[${PANEL_ROOT_ATTR}] [data-chat-search-toggle]:focus-visible,
[${PANEL_ROOT_ATTR}] [data-chat-search-clear]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-nav]:disabled {
  opacity: 0.35;
  cursor: default;
}

[${PANEL_ROOT_ATTR}] [data-chat-search-nav] > svg,
[${PANEL_ROOT_ATTR}] [data-chat-search-close] > svg,
[${PANEL_ROOT_ATTR}] [data-chat-search-clear] > svg {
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

[data-chat-search-overlay] {
  position: fixed;
  pointer-events: none;
  z-index: 999;
  border-radius: 2px;
  outline: 2px solid var(--dsw-alias-state-warn-primary, #f59e0b);
  outline-offset: 1px;
  background: color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 25%, transparent);
}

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
  [${PANEL_ROOT_ATTR}],
  [data-chat-search-landed] {
    animation: none;
  }
  [data-chat-search-trigger],
  [${PANEL_ROOT_ATTR}] [data-chat-search-field],
  [${PANEL_ROOT_ATTR}] [data-chat-search-clear],
  [${PANEL_ROOT_ATTR}] [data-chat-search-toggle],
  [${PANEL_ROOT_ATTR}] [data-chat-search-nav],
  [${PANEL_ROOT_ATTR}] [data-chat-search-close] {
    transition: none;
  }
}

::highlight(${HIGHLIGHT_ALL}) {
  background-color: var(${HIGHLIGHT_STYLE_VARS.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

::highlight(${HIGHLIGHT_ACTIVE}) {
  background-color: var(${HIGHLIGHT_STYLE_VARS.active}, var(--dsw-alias-state-warn-primary, #f59e0b));
  color: var(--dsw-alias-label-inverse, #1b1b1f);
}
`;

/** Install the stylesheet once per document; returns a scoped disposer. */
export function installPanelStyles(doc: Document): () => void {
  const selector = `style[${STYLE_ATTR}="${STYLE_TAG}"]`;
  if (doc.querySelector(selector) !== null) return () => undefined;
  const tag = doc.createElement("style");
  tag.setAttribute(STYLE_ATTR, STYLE_TAG);
  tag.textContent = CSS;
  doc.head.append(tag);
  return () => tag.remove();
}
