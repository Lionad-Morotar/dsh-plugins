/**
 * The PR review view's stylesheet, installed once per document.
 *
 * Every colour is a host semantic token (`--dsw-alias-*`) rather than a literal,
 * so the tab follows the host's light and dark palettes without a second block
 * of rules and without this package owning a palette it would have to keep in
 * sync. The preview page defines the same token names for its own themes, which
 * is why one stylesheet serves both.
 *
 * Type follows the host's two axes: prose on `--dsh-content-font-size`, anything
 * that is an identifier (a number, a branch, a login) on `--dsh-code-font-size`.
 *
 * The rules live in a template literal rather than a `.css` file imported as
 * text because this package has no build-time CSS step: a string literal is
 * shipped verbatim by the bundler, which is what a stylesheet this size needs.
 *
 * The diff rows, the syntax palette and the comment cards live in the detail
 * chunk's own sheet (`detail-styles.ts`): they are only read inside a selected
 * pull, and the startup bundle should not carry them. The `--rm-*` variables
 * defined here are the vocabulary that sheet spends.
 */
const STYLE_ATTRIBUTE = "data-dsh-pr-review";
/**
 * The startup sheet: the root sizing rule and the tab badge rule only.
 *
 * The root rule must be here because the host sizes the panel before any lazy
 * chunk lands, and it defines the `--rm-*` vocabulary the view and detail
 * sheets spend. The badge rule must be here because the tab strip shows the
 * unread count before the view is ever mounted. Everything else moved to
 * `styles-chunk.ts` (`client.styles.js`), fetched on first view mount.
 */
const STYLESHEET = `[data-testid="pr-review"] {
  position: relative;
  display: flex;
  flex-direction: column;
  /* The host only gives the conversation view a definite height when the panel
     declares itself a composer overlay (see the attribute in view.tsx). Without
     \`flex: 1 1 auto\` plus \`align-self: stretch\` the panel sits at its content
     height inside a column flex parent, and \`height: 100%\` then resolves
     against an auto parent. */
  flex: 1 1 auto;
  align-self: stretch;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  overflow: hidden;
  padding: 22px 26px calc(var(--dsh-composer-height, 140px) + 12px);
  color: var(--dsw-alias-label-primary, #14110d);
  background: var(--dsw-alias-bg-layer-1, #ffffff);
  font-family: var(--dsh-font-sans, ui-sans-serif, system-ui, sans-serif);
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 1.45;

  --rm-mono: var(--dsh-font-mono, ui-monospace, SFMono-Regular, monospace);
  --rm-code: var(--dsh-code-font-size, 11px);
  --rm-accent: var(--dsw-alias-accent-primary, #1a7f37);
  --rm-warn: var(--dsw-alias-state-warning-primary, #9a6700);
  --rm-add: var(--dsw-alias-state-success-primary, #1a7f37);
  --rm-del: var(--dsw-alias-state-error-primary, #cf222e);
}

/* The unread badge on the host tab strip: positioned by the injector, painted
   here. It lives outside the view root, so its rule is not scoped under it.
   The transform straddles the tab's top-right corner (50%, -50%) and then
   applies the reader's offset: one em left and down, em riding the badge's
   own font-size. The injector keeps only position/top/right inline, so this
   paint is never overridden by an inline transform. */
[data-testid="pr-unread-badge"] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 14px;
  height: 14px;
  padding: 0 3px;
  box-sizing: border-box;
  border-radius: 7px;
  background: var(--dsw-alias-state-error-primary, #cf222e);
  color: var(--dsw-alias-label-on-color, #ffffff);
  font-family: var(--dsh-font-sans, ui-sans-serif, system-ui, sans-serif);
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  pointer-events: none;
  user-select: none;
  transform: translate(calc(50% - 1em), calc(-50% + 1em));
}

/* The count inside the badge: a block so the lift moves only the number,
   1.5px above the box's vertical center while the box keeps its geometry. */
[data-testid="pr-unread-badge-num"] {
  display: block;
  transform: translateY(-1.5px);
}

/* Applied to the document body while a shared resize drag is live: no text
   selection under a moving pointer, and a stable cursor wherever it travels.
   These ride the startup sheet because the gesture must keep its discipline
   even when the lazy view sheet never lands; the handle's own paint is the
   chunk's. */
body.dsh-resize-dragging {
  user-select: none;
}
body.dsh-resize-dragging.dsh-resize-x {
  cursor: col-resize;
}
body.dsh-resize-dragging.dsh-resize-y {
  cursor: row-resize;
}
/* Identity chips and the summary readouts are one word each; a narrow review
   pane ellipsizes the elastic tracks instead of folding a label onto two lines. */
[data-testid="pr-review"] [data-rm="summary"] > span,
[data-testid="pr-review"] [data-rm="meta"] > span,
[data-testid="pr-review"] [data-rm="label"] {
  white-space: nowrap;
}

`;

/**
 * Install the stylesheet if this document does not have it yet.
 *
 * The desktop applies a client plugin twice on one host process, so a second
 * call meets the element this one appended and returns.
 * @param doc - document to install into; defaults to the global one.
 * @returns the style element, or undefined outside a browser.
 */
export function ensureStyles(
  doc: Document | undefined = typeof document === "undefined" ? undefined : document,
): HTMLStyleElement | undefined {
  if (doc === undefined) return undefined;
  const existing = doc.querySelector<HTMLStyleElement>(`style[${STYLE_ATTRIBUTE}]`);
  if (existing !== null) return existing;
  const style = doc.createElement("style");
  style.setAttribute(STYLE_ATTRIBUTE, "");
  style.textContent = STYLESHEET;
  doc.head.append(style);
  return style;
}