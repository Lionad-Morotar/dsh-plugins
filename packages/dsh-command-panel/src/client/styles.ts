/**
 * The panel's stylesheet, injected once and reclaimed on dispose.
 *
 * Every colour, radius, shadow, duration and font comes from the host's token
 * layer, so the panel follows light/dark and any theme the reader installs
 * without a second palette to maintain. Two constraints shaped the rest:
 *
 *   - The portal target must be `document.body`: the semantic `--dsw-alias-*`
 *     tokens are declared on body (dark mode is `body[data-ds-dark-theme]`), so a
 *     surface mounted on `documentElement` silently loses every alias colour.
 *   - Nothing global may be styled. The sheet is scoped to `[data-dcp-root]` and
 *     is tagged so uninstall can find and remove exactly this node. One exception:
 *     `code[data-dcp-commit]` stays unscoped. The hash it decorates is inline code
 *     in the conversation prose, which is never inside `[data-dcp-root]`, so a
 *     scoped selector would match nothing.
 *   - The card is opaque. A skin may publish the raised-surface token as a
 *     translucent ground colour so its picture shows through the shell's panels;
 *     that is right for a card on the page and wrong for a modal palette, whose
 *     rows must not compete with the transcript behind it. The card restates the
 *     token at alpha 1 instead of naming a second colour.
 */

import { ENTRY_MARK_STYLES } from "dsh-fs-explorer/src/client/entry-mark.tsx";

export const STYLE_TAG = "dsh-command-panel";
export const STYLE_ATTR = "data-plugin-css";

/** The attribute every rule is scoped under. */
export const ROOT_ATTR = "data-dcp-root";

const CSS = `
[${ROOT_ATTR}] {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: max(56px, var(--dsh-frame-overlay-top, 56px)) 16px 16px;
  font: var(--dsw-font-xs-13, 13px/20px system-ui, sans-serif);
  color: var(--dsw-alias-label-primary, #1b1b1f);
  /* The file tree's marks resolve against these. Declared here because the
     portal mounts on body, outside the tree's own root. */
  --fx-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
  --fx-fs: var(--dsh-content-font-size, 14px);
  --fx-fs-code: var(--dsh-code-font-size, 11px);
  --fx-row-h: max(22px, calc(var(--fx-fs) * 1.5714));
  --fx-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor));
  --fx-code: var(--dsw-alias-state-business-primary, currentColor);
  --fx-markdown: color-mix(in oklab, var(--dsw-alias-state-business-primary, currentColor) 52%, var(--dsw-alias-state-success-primary, currentColor));
  --fx-data: var(--dsw-alias-state-warn-primary, currentColor);
  --fx-image: color-mix(in oklab, var(--dsw-alias-state-business-primary, currentColor) 42%, var(--dsw-alias-state-error-primary, currentColor));
  --fx-style: var(--dsw-alias-state-error-primary, currentColor);
  --fx-config: var(--dsw-alias-label-secondary, currentColor);
  --fx-archive: color-mix(in oklab, var(--dsw-alias-state-warn-primary, currentColor) 55%, var(--dsw-alias-state-error-primary, currentColor));
  --fx-folder: var(--dsw-alias-state-business-primary, currentColor);
  --fx-file: var(--dsw-alias-label-tertiary, currentColor);
}

[${ROOT_ATTR}] [data-dcp-mask] {
  position: absolute;
  inset: 0;
  background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.24));
  backdrop-filter: var(--dsw-mask-blur, none);
  animation: dcp-fade var(--ds-transition-duration, 0.2s) var(--ds-ease-in-out, ease-out);
}

[${ROOT_ATTR}] [data-dcp-card] {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(720px, 100%);
  max-height: min(76vh, 760px);
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: var(--dsw-radius-panel, 14px);
  /* The palette is a dialog, not a card on the page: the transcript behind it
     must not read through the rows. The host's layer-2 is opaque, but a skin is
     free to publish it as a translucent ground colour so its picture shows
     through every panel — under that skin a stock declaration would turn the
     palette into a window. The relative-colour rule keeps the token's hue and
     forces its alpha to 1; a browser without the syntax drops the second line
     and keeps exactly what the panel had before. */
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  animation: dcp-rise var(--ds-transition-duration, 0.2s) var(--ds-ease-in-out, ease-out);
}

[${ROOT_ATTR}] [data-dcp-head] {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.06));
}

[${ROOT_ATTR}] [data-dcp-crumb] {
  padding: 3px 9px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #4a4a55);
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  max-width: 160px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

[${ROOT_ATTR}] [data-dcp-crumb]:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
}

[${ROOT_ATTR}] [data-dcp-query] {
  flex: 1;
  min-width: 0;
  padding: 2px 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  outline: none;
}

[${ROOT_ATTR}] [data-dcp-query]::placeholder {
  color: var(--dsw-alias-label-tertiary, #8a8a95);
}

[${ROOT_ATTR}] [data-dcp-list] {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 3px;
}

[${ROOT_ATTR}] [data-dcp-group] {
  padding: 4px 8px 1px;
  color: var(--dsw-alias-label-tertiary, #8a8a95);
  font-size: 10.5px;
  line-height: 13px;
  letter-spacing: 0.02em;
}

[${ROOT_ATTR}] [data-dcp-row] {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 24px;
  padding: 2px 8px;
  line-height: 18px;
  border-radius: 6px;
  cursor: pointer;
}

[${ROOT_ATTR}] [data-dcp-row]:hover,
[${ROOT_ATTR}] [data-dcp-row][data-active="true"] {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
}

${ENTRY_MARK_STYLES}
[${ROOT_ATTR}] [data-dcp-row][data-entry="file"],
[${ROOT_ATTR}] [data-dcp-row][data-entry="directory"] {
  gap: 6px;
  min-height: var(--fx-row-h, 22px);
  padding-top: 0;
  padding-bottom: 0;
}

/* A workspace row takes the sidebar header's measure: 34px, a 16px folder,
   and a 14/20 title. The folder colour is the sidebar's tertiary slot, and
   the keyboard row turns it the same blue the sidebar uses for the workspace
   that holds the open session. */
[${ROOT_ATTR}] [data-dcp-row][data-entry="workspace"] {
  gap: var(--dsh-sidebar-label-gap, 8px);
  height: 34px;
  min-height: 34px;
  border-radius: var(--dsw-radius-md, 8px);
}

[${ROOT_ATTR}] [data-dcp-folder] {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 20px;
  color: var(--dsw-alias-label-tertiary, #8a8a95);
}

[${ROOT_ATTR}] [data-dcp-row][data-active="true"] [data-dcp-folder] {
  color: var(--dsw-alias-state-business-primary, #2f6fed);
}

[${ROOT_ATTR}] [data-dcp-row][data-entry="workspace"] [data-dcp-label] {
  font-size: 14px;
  line-height: 20px;
}

[${ROOT_ATTR}] [data-dcp-label] {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

[${ROOT_ATTR}] [data-dcp-row][data-kind="command"] [data-dcp-label] {
  font-family: var(--ds-font-family-code, ui-monospace, monospace);
  font-size: 12px;
}

[${ROOT_ATTR}] [data-dcp-detail] {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 44%;
  overflow: hidden;
  color: var(--dsw-alias-label-tertiary, #8a8a95);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

[${ROOT_ATTR}] [data-dcp-label][data-tone="strong"] {
  color: var(--dsw-alias-state-business-primary, #2f6fed);
}

[${ROOT_ATTR}] [data-dcp-label][data-tone="mid"],
[${ROOT_ATTR}] [data-dcp-label][data-tone="faint"] {
  color: color-mix(in srgb, var(--dsw-alias-state-business-primary, #2f6fed) 55%, var(--dsw-alias-label-primary, #1b1b1f));
}

[${ROOT_ATTR}] [data-dcp-row][data-weight="bold"] [data-dcp-label] {
  font-weight: 600;
}

[${ROOT_ATTR}] [data-dcp-hint] {
  flex: none;
  padding: 0 4px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 3px;
  color: var(--dsw-alias-label-tertiary, #8a8a95);
  font-size: 10px;
  line-height: 14px;
  font-variant-numeric: tabular-nums;
}

[${ROOT_ATTR}] [data-dcp-hint][data-tone="running"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-success, #1f883d) 55%, transparent);
  color: var(--dsw-alias-state-success, #1f883d);
}

/*
 * The row menu is a popover, not a card on the page: it must keep the palette's
 * opaque ground so the conversation behind the dialog never reads through it.
 * The relative-colour rule is the same one the card uses, and a browser
 * without the syntax keeps the plain token.
 */
[${ROOT_ATTR}] [data-dcp-menu] {
  position: fixed;
  z-index: 1;
  min-width: 180px;
  max-width: calc(100vw - 16px);
  padding: 4px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: var(--dsw-radius-md, 8px);
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
}

[${ROOT_ATTR}] [data-dcp-menu-item] {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 26px;
  padding: 3px 9px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  text-align: left;
}

[${ROOT_ATTR}] [data-dcp-menu-item]:hover,
[${ROOT_ATTR}] [data-dcp-menu-item][data-active="true"] {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
}

[${ROOT_ATTR}] [data-dcp-status] {
  padding: 8px 10px;
  color: var(--dsw-alias-label-tertiary, #8a8a95);
  font-size: 11.5px;
}

[${ROOT_ATTR}] [data-dcp-notice] {
  padding: 6px 10px;
  border-top: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-secondary, #4a4a55);
  font-size: 11.5px;
}

[${ROOT_ATTR}] [data-dcp-status][data-tone="error"],
[${ROOT_ATTR}] [data-dcp-notice][data-tone="error"] {
  color: var(--dsw-alias-state-error, #c0392b);
}

[${ROOT_ATTR}] [data-dcp-foot] {
  display: flex;
  gap: 10px;
  padding: 4px 10px;
  border-top: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-tertiary, #8a8a95);
  font-size: 10.5px;
  line-height: 16px;
}

@keyframes dcp-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes dcp-rise {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}

/*
 * A commit hash written as inline code. Left unscoped on purpose: see the
 * file-header exception, scoping it under the panel root would miss the
 * prose. Dotted rather than solid so it stays distinguishable from a link,
 * and unbacked so the prose colour is untouched until the pointer is over it.
 */
code[data-dcp-commit] {
  text-decoration-line: underline;
  text-decoration-style: dotted;
  text-underline-offset: 3px;
  cursor: pointer;
}

code[data-dcp-commit]:hover {
  color: var(--dsw-alias-state-business-primary, #2f6fed);
}

/*
 * A workspace path in the prose that the host confirmed exists. Unscoped for
 * the same reason as the commit mark: the prose is outside the panel root.
 * Dotted so it reads as a reference rather than a link, and unbacked so the
 * paragraph keeps its own colour until the pointer arrives.
 */
[data-dcp-ref] {
  text-decoration-line: underline;
  text-decoration-style: dotted;
  text-underline-offset: 3px;
  cursor: pointer;
}

[data-dcp-ref]:hover {
  color: var(--dsw-alias-state-business-primary, #2f6fed);
  text-decoration-style: solid;
}

/*
 * A directory selects a row instead of opening a tab, so it is marked apart
 * from a file: the reader can tell what the click will do before making it.
 */
[data-dcp-ref="dir"] {
  text-decoration-color: var(--dsw-alias-state-warning-primary, #b7791f);
}

[data-dcp-ref="dir"]:hover {
  color: var(--dsw-alias-state-warning-primary, #b7791f);
}

@media (prefers-reduced-motion: reduce) {
  [${ROOT_ATTR}] [data-dcp-mask],
  [${ROOT_ATTR}] [data-dcp-card] {
    animation: none;
  }
}
`;

/**
 * Install the stylesheet once; a second call is a no-op.
 *
 * @param doc - the document to own the tag.
 * @returns a disposer that removes only this plugin's tag.
 */
export function insertPanelStyles(doc: Document): () => void {
  const selector = `style[${STYLE_ATTR}="${STYLE_TAG}"]`;
  if (doc.querySelector(selector) !== null) return () => undefined;
  const tag = doc.createElement("style");
  tag.setAttribute(STYLE_ATTR, STYLE_TAG);
  tag.textContent = CSS;
  doc.head.append(tag);
  return () => tag.remove();
}
